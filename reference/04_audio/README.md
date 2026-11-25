# Audio — measurement and bed/SFX split

## Why it exists

The film's sound is part of the argument: the bed never stops (no cut breathing) and the
effects land exactly on segment changes. To rebuild the rhythm you need both, separated.

## What was done

`09_scripts/audio_split.py`:

1. decode the capture to `mix.wav` (44.1 kHz, stereo, PCM16, from a 49.7 kbps AAC stream);
2. STFT (win 1024, hop 256) → magnitude → **temporal median filter** (41 frames ≈ 0.24 s)
   → inverse STFT = `stems/bed.wav`;
3. residual `mix − bed` = `stems/transient.wav`;
4. per-0.1 s profile → `audio_profile.csv` (`rms_db`, `low_db` <300 Hz, `mid_db` 300–2000 Hz,
   `high_db` >2 kHz, `bed_db`, `transient_db`, `transient_ratio`);
5. onset envelope autocorrelation → tempo estimate; silence and transient events →
   `events.json`.

Run from this folder: `python ../09_scripts/audio_split.py "../00_source/original.mp4" "." <ffmpeg.exe>`

## What it measures

| quantity | value |
|---|---|
| duration | 91.2 s |
| RMS (mean / p90) | −16.7 / −10.3 dBFS |
| bed level (mean / p90) | −19.0 / −14.0 dBFS |
| transient share of energy (mean) | 0.30 (p90 0.50) |
| low band dominance | `low_db` −17.9 vs `mid_db` −25.6 — the bed is **bass-led**, not bright |
| silence | only 90.7–91.2 s (the last half second) |
| tempo estimate | 55 BPM (half-time reading of a ~110 BPM pattern) |
| loud transients | 12.1, 14.3, 16.5, 20.3, 24.1/24.7/25.2, 37.2/38.3, 46.5, 55.2, 59.0/60.1/61.2/63.4/64.5, 69.4/72.1/73.2/74.3 s |

Every cluster above sits on a segment boundary or a typed-character beat — that is the
sound design's whole trick: **the transitions are announced by a transient, not by a musical
change.**

## Limits (read before trusting the stems)

1. **This is a persistence filter, not a source separator.** A held note that outlives 0.24 s
   stays in the bed; a sustained sound effect gets caught in the bed too. There is no
   learned model here (no Demucs/UVR weights available in this environment).
2. **The source is 49.7 kbps AAC.** Whatever the original was, the high band is already gone
   (`high_db` p10 = −50.7). Any stem derived from it is lossy on lossy — usable for rhythm
   analysis, not for reuse in a master.
3. `bed.wav` and `transient.wav` were reconstructed from smoothed magnitudes, so they do not
   sum back to bit-identical `mix.wav`; they sum to it within one STFT round-trip.
4. If a real stem split is needed later: run Demucs on `mix.wav` (vocals are absent, so
   `other` ≈ the bed) and compare against these stems before switching pipelines.
