"""Split a film's mixed audio into a steady bed (BGM estimate) and transients (SFX estimate),
then profile the mix.

Method: STFT magnitude -> temporal median filter (keeps sustained harmonics, drops short events)
-> inverse STFT = bed. Residual (mix - bed) = transients. This is a persistence filter, NOT a
learned source separator: a sustained sound effect leaks into the bed, a held musical note stays
in the bed only if it outlives the median window.

Usage: python audio_split.py <input.mp4> <out_dir> [ffmpeg.exe]
"""
import json
import os
import subprocess
import sys

import numpy as np
import scipy.io.wavfile as wav
from scipy.ndimage import median_filter

FFMPEG = sys.argv[3] if len(sys.argv) > 3 else "ffmpeg"
WIN, HOP = 1024, 256
MED = 41          # ~0.24 s at 44.1 kHz / hop 256
HANN = np.hanning(WIN)


def decode(mp4, wav_path):
    subprocess.run([FFMPEG, "-v", "error", "-i", mp4, "-vn", "-ac", "2",
                    "-ar", "44100", "-c:a", "pcm_s16le", wav_path, "-y"], check=True)


def stft(x):
    n_pad = WIN
    xp = np.concatenate([np.zeros(n_pad, np.float32), x, np.zeros(2 * WIN, np.float32)])
    frames = np.lib.stride_tricks.sliding_window_view(xp, WIN)[::HOP].astype(np.float32)
    return np.fft.rfft(frames * HANN, axis=1), n_pad


def istft(S, n_pad, out_len):
    frames = np.fft.irfft(S, n=WIN, axis=1).astype(np.float32) * HANN
    total = HOP * (len(frames) - 1) + WIN
    out = np.zeros(total, np.float32)
    wsum = np.zeros(total, np.float32)
    w2 = HANN * HANN
    for i in range(len(frames)):
        s = i * HOP
        out[s:s + WIN] += frames[i]
        wsum[s:s + WIN] += w2
    out /= np.maximum(wsum, 1e-8)
    return out[n_pad:n_pad + out_len]


def band(x, sr, lo=None, hi=None):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / sr)
    mask = np.ones_like(f, bool)
    if lo is not None:
        mask &= f >= lo
    if hi is not None:
        mask &= f < hi
    X[~mask] = 0
    return np.fft.irfft(X, n=len(x)).astype(np.float32)


def main():
    mp4, out = sys.argv[1], sys.argv[2]
    os.makedirs(os.path.join(out, "stems"), exist_ok=True)
    mix_path = os.path.join(out, "mix.wav")
    decode(mp4, mix_path)

    sr, mix = wav.read(mix_path)
    mix = mix.astype(np.float32) / 32768.0
    if mix.ndim == 1:
        mix = mix[:, None]
    ch = mix.shape[1]
    n = mix.shape[0]

    bed = np.zeros_like(mix)
    for c in range(ch):
        S, n_pad = stft(mix[:, c])
        mag = np.abs(S)
        med = median_filter(mag, size=(MED, 1), mode="nearest")
        bedS = med * np.exp(1j * np.angle(S))
        bed[:, c] = istft(bedS, n_pad, n)
    resid = mix - bed

    wav.write(os.path.join(out, "stems", "bed.wav"),
              sr, np.clip(bed * 32768, -32768, 32767).astype(np.int16))
    wav.write(os.path.join(out, "stems", "transient.wav"),
              sr, np.clip(resid * 32768, -32768, 32767).astype(np.int16))

    # ---- profile, 0.1 s grid on the mono downmix
    mono = mix.mean(axis=1)
    mono_bed = bed.mean(axis=1)
    mono_res = resid.mean(axis=1)
    step = int(sr * 0.1)
    low = band(mono, sr, hi=300)
    mid = band(mono, sr, 300, 2000)
    high = band(mono, sr, 2000, None)
    db = lambda v: 20 * np.log10(max(float(np.sqrt(np.mean(v * v))), 1e-7))
    rows = []
    for i in range(0, n - step + 1, step):
        sl = slice(i, i + step)
        rows.append([round(i / sr, 2), round(db(mono[sl]), 1),
                     round(db(low[sl]), 1), round(db(mid[sl]), 1), round(db(high[sl]), 1),
                     round(db(mono_bed[sl]), 1), round(db(mono_res[sl]), 1),
                     round(float(np.mean(np.abs(mono_res[sl])) / (np.mean(np.abs(mono[sl])) + 1e-9)), 3)])
    with open(os.path.join(out, "audio_profile.csv"), "w", newline="", encoding="utf-8") as f:
        f.write("t,rms_db,low_db,mid_db,high_db,bed_db,transient_db,transient_ratio\n")
        f.writelines(",".join(str(v) for v in r) + "\n" for r in rows)

    # ---- tempo estimate from spectral flux onsets of the bed channel
    S, _ = stft(mono)
    flux = np.diff(np.abs(S).sum(axis=1), prepend=0)
    env = np.maximum(flux, 0)
    env = np.convolve(env, np.ones(8) / 8, mode="same")
    env -= env.mean()
    fps = sr / HOP
    ac = np.correlate(env, env, mode="full")[len(env) - 1:]
    lag_min, lag_max = int(fps * 60 / 200), int(fps * 60 / 40)
    lag = lag_min + int(np.argmax(ac[lag_min:lag_max]))
    tempo = round(60 * fps / lag, 1)
    io = np.argsort(env)[::-1][:600]
    hit_times = sorted({round(float(t) / fps, 2) for t in io if env[t] > env.mean() + env.std()})

    # ---- silences and transients
    silences, cur = [], None
    for r in rows:
        quiet = r[1] < -45
        if quiet and cur is None:
            cur = r[0]
        elif not quiet and cur is not None:
            if r[0] - cur >= 0.5:
                silences.append([cur, r[0]])
            cur = None
    if cur is not None and rows[-1][0] - cur >= 0.5:
        silences.append([cur, rows[-1][0]])

    tr = [(r[0], r[6]) for r in rows if r[6] > -30 and r[7] > 0.35]
    events = {"tempo_bpm_estimate": tempo, "onset_hits": hit_times[:80],
              "silences": silences,
              "transient_events": [{"t": t, "db": d} for t, d in tr],
              "grid": "0.1 s; stems are mono-summed only for profiling, bed/transient wav are stereo"}
    with open(os.path.join(out, "events.json"), "w", encoding="utf-8") as f:
        json.dump(events, f, indent=1)

    print("bed/transient written:", f"{n/sr:.3f}s", "channels", ch, "tempo~", tempo, "bpm")
    print("silences", silences)
    print("transient events", len(tr), "onsets", len(hit_times))


if __name__ == "__main__":
    main()
