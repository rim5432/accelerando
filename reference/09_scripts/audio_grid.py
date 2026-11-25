"""The soundtrack's pulse, on the capture's own clock: onsets, the pulse grid, where the accents fall.

Decodes the mix to mono 22.05 kHz and reads three things from it:

  onsets     moments whose spectrum rises sharply. Each is timed on the waveform: from the
             spectral peak, the largest sustained rise of the 4 ms level within -30..+45 ms
  the grid   the straight pulse that best explains the onsets. The period is scored by folding
             the onset envelope at every period (a comb) between 40 and 220 bpm; the pulse is the
             shortest period that still keeps 80 % of the best score, so subdivisions count as
             well as accents. Onsets within 80 ms of it are then regressed on it, which corrects
             both the period and the phase
  accents    how much onset strength, bass strength and tick strength lands on every 2nd, 3rd,
             4th, 6th, 8th and 16th pulse: where those means stand apart, the music has an accent
             of that length

  python -I audio_grid.py <mp4> <out_dir> [ffmpeg.exe]

Writes <out_dir>/onsets.csv, <out_dir>/beat.json (the grid, the pulses with their strengths, the
accent table) and <out_dir>/pulse.png (envelope, bass and grid over the whole film).

Limits. The mix is 50 kbps AAC and its high band is gone (../04_audio/README.md), so a tick that
was quiet may be missing. The window is 23 ms, so an onset is placed to about +-10 ms: a third of
a frame at 30 fps.
"""
import json
import subprocess
import sys
import numpy as np
from scipy.signal import stft

mp4, out_dir = sys.argv[1], sys.argv[2]
FFMPEG = sys.argv[3] if len(sys.argv) > 3 else "ffmpeg"

SR, N_FFT, HOP, N_MELS = 22050, 512, 64, 64
FPS = SR / HOP                       # spectrogram frames per second
BASS, TICK = 150, 4000               # Hz: the bands the onsets are split into
MIN_GAP = 0.06                       # s between two onsets
NEAR = 0.08                          # s: an onset farther than this from the grid is off it
KEEP = 0.8                           # share of the best score a subdivision must keep to count
LO, HI = 40.0, 220.0                 # bpm: the tempo search
ACCENTS = (2, 3, 4, 6, 8, 12, 16)    # pulses: the accent lengths tested


def hz2mel(f):
    return 2595.0 * np.log10(1.0 + f / 700.0)


def mel2hz(m):
    return 700.0 * (10.0 ** (m / 2595.0) - 1.0)


def mel_fb(fmin=30.0, fmax=SR / 2):
    """Triangle filters, one per mel band, on the FFT bins, and each band's centre frequency."""
    m = np.linspace(hz2mel(fmin), hz2mel(fmax), N_MELS + 2)
    bins = np.floor((N_FFT + 1) * mel2hz(m) / SR).astype(int)
    fb = np.zeros((N_MELS, 1 + N_FFT // 2))
    for i in range(N_MELS):
        lo, mid, hi = bins[i], bins[i + 1], bins[i + 2]
        if mid > lo:
            fb[i, lo:mid] = (np.arange(lo, mid) - lo) / (mid - lo)
        if hi > mid:
            fb[i, mid:hi] = (hi - np.arange(mid, hi)) / (hi - mid)
    return fb, mel2hz(m[1:-1])


def onset_env(mel_db):
    """Mean rise, over bands, of the level from one spectrogram frame to the next."""
    flux = np.concatenate([[0.0], np.maximum(0.0, np.diff(mel_db, axis=1)).mean(axis=0)])
    w = int(FPS * 0.5)                       # remove the slow drift, so a loud passage does not drown a quiet one
    return np.maximum(0.0, flux - np.convolve(flux, np.ones(w) / w, mode="same"))


def pick(env):
    """Local maxima that stand out of their neighbourhood, as spectrogram frame numbers."""
    near, span = int(FPS * MIN_GAP), int(FPS * 0.3)
    out = []
    for i in np.nonzero(env)[0]:
        a, b = max(0, i - near), min(len(env), i + near + 1)
        if i != a + int(np.argmax(env[a:b])):
            continue
        c, d = max(0, i - span), min(len(env), i + span + 1)
        if env[i] > env[c:d].mean() + 0.5 * env[c:d].std():
            out.append(i)
    return np.array(out, int)


def fold(env, period):
    """Best phase of a pulse at this period, and the mean onset strength it collects."""
    n = len(env)
    axis = np.arange(n)

    def at(phase):
        return float(np.interp(phase + period * np.arange(0, int((n - phase) / period)), axis, env).mean())

    coarse = np.arange(0, period, 1.0)
    c = float(coarse[np.argmax([at(p) for p in coarse])])
    fine = np.arange(c - 1.0, c + 1.0, 0.1) % period
    best = float(fine[np.argmax([at(p) for p in fine])])
    return at(best), best


raw = subprocess.run([FFMPEG, "-v", "error", "-i", mp4, "-vn", "-ac", "1", "-ar", str(SR),
                      "-f", "f32le", "-"], capture_output=True, check=True).stdout
x = np.frombuffer(raw, np.float32).astype(np.float64)
_, t, Z = stft(x, fs=SR, window="hann", nperseg=N_FFT, noverlap=N_FFT - HOP, boundary=None, padded=False)
fb, freqs = mel_fb()
mel = 10.0 * np.log10(fb @ (np.abs(Z) ** 2) + 1e-10)

env, env_lo, env_hi = onset_env(mel), onset_env(mel[freqs < BASS]), onset_env(mel[freqs > TICK])
scale = np.percentile(env, 99.5)
env, env_lo, env_hi = env / scale, env_lo / scale, env_hi / scale

# --- onsets, each timed on the waveform
w = int(0.004 * SR)
level = 10.0 * np.log10(np.array([np.mean(x[i:i + w] ** 2) for i in range(0, len(x) - w)]) + 1e-12)   # 1 ms grid


def on_wave(tp):
    """The largest sustained rise of the level near a spectral peak, in seconds."""
    a = max(0, int((tp - 0.030) * SR))
    seg = level[a:a + 75]
    rises = seg[12:] - seg[:-12]                                    # next 6 ms against the previous 6 ms
    j = 6 + int(np.argmax(rises))
    return (a + j) / SR, float(rises[j - 6])


idx = pick(env)
onsets = []
for j in idx:
    tw, rise = on_wave(t[j])
    onsets.append((round(tw, 3), round(float(env[j]), 3), round(float(env_lo[j]), 3), round(float(env_hi[j]), 3), round(rise, 1)))

# --- the grid: period by folding
periods = 60.0 * FPS / np.arange(LO, HI + 0.001, 0.05)
scores = np.array([fold(env, p)[0] for p in periods])
order = np.argsort(scores)[::-1]
candidates, seen = [], []
for k in order:
    bpm = 60.0 * FPS / periods[k]
    if all(abs(bpm - c) > 1.0 for c in seen):
        candidates.append((round(float(bpm), 2), round(float(scores[k]), 4)))
        seen.append(bpm)
    if len(candidates) == 6:
        break
best_bpm, best_score = candidates[0]
bpm = max(b for b, s in candidates if s >= KEEP * best_score)   # the fastest pulse that still scores
_, ph = fold(env, 60.0 * FPS / bpm)
phase = ph / FPS                 # seconds from the first frame

# --- onsets against the grid: correct period and phase by regression, twice
strong = [o[0] for o in onsets if o[1] >= 0.5]
fit = {"strong_onsets": len(strong)}
for _ in range(2):
    period = 60.0 / bpm
    ks = np.round((np.array(strong) - phase) / period)
    offs = np.array(strong) - (phase + ks * period)
    keep = np.abs(offs) < NEAR
    slope, intercept = np.polyfit(ks[keep], offs[keep], 1)
    phase += intercept
    period += slope
    bpm = 60.0 / period
    fit = {"strong_onsets": len(strong), "on_grid": int(keep.sum()),
           "residual_sd_ms": round(float(offs[keep].std() * 1000), 1),
           "residual_mean_ms": round(float(offs[keep].mean() * 1000), 1)}
first = int(np.ceil((-phase) / period))
last = int(np.floor((t[-1] - phase) / period))
pulses = []
for k in range(first, last + 1):
    tp = phase + k * period
    a, b = int(max(0, (tp - 0.03) * FPS)), int(min(len(env), (tp + 0.03) * FPS))
    pulses.append({"k": k, "t": round(float(tp), 4), "strength": round(float(env[a:b].max()), 3),
                   "bass": round(float(env_lo[a:b].max()), 3), "tick": round(float(env_hi[a:b].max()), 3),
                   "onsets": [o[0] for o in onsets if abs(o[0] - tp) < NEAR]})

# --- accents: mean strength on every n-th pulse, for each place in the group
accents = {}
for n in ACCENTS:
    row = {}
    for name in ("strength", "bass", "tick"):
        groups = [np.mean([p[name] for i, p in enumerate(pulses) if i % n == r]) for r in range(n)]
        row[name] = [round(float(v), 3) for v in groups]
    accents[str(n)] = row

with open(f"{out_dir}/onsets.csv", "w", encoding="utf-8", newline="") as fh:
    fh.write("t,strength,bass,tick,rise_db\n")
    for o in onsets:
        fh.write(",".join(str(v) for v in o) + "\n")
with open(f"{out_dir}/beat.json", "w", encoding="utf-8") as fh:
    json.dump({"duration_s": round(float(len(x) / SR), 3), "tempo_bpm": round(float(bpm), 4),
               "pulse_s": round(float(period), 5), "phase_s": round(float(phase), 4),
               "tempo_candidates": [{"bpm": b, "score": s} for b, s in candidates],
               "onsets": len(onsets), "fit": fit, "accents": accents,
               "grid": "t = phase_s + k * pulse_s; k counts pulses from the first one after the film begins",
               "pulses": pulses}, fh, indent=1)

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(36, 6))
ax.plot(t, env, lw=0.5, color="#888")
ax.plot(t, env_lo, lw=0.4, color="#c33")
for p in pulses:
    ax.axvline(p["t"], color="#08c" if p["k"] % 8 == 0 else "#000", lw=0.6, alpha=0.5)
ax.set_xlim(0, t[-1]), ax.set_ylim(0, 1.6), ax.set_xticks(np.arange(0, 92, 2)), ax.set_xlabel("s from the first frame")
ax.set_title(f"onset envelope (grey) and bass (red); pulse {bpm:.2f} bpm, phase {phase:.3f} s")
fig.tight_layout()
fig.savefig(f"{out_dir}/pulse.png", dpi=60)
print(f"{len(x) / SR:.3f} s; onsets {len(onsets)}; candidates {candidates}")
print(f"pulse {bpm:.4f} bpm = {period:.4f} s, phase {phase:.3f} s; fit {fit}")
for n, row in accents.items():
    print(f"  every {n:>2}: strength {row['strength']}  bass {row['bass']}  tick {row['tick']}")
