"""The temp track: a click on every pulse of the film's grid and a placeholder bed, generated.

    python stages/stage2/audio/make_track.py            write assets/audio/temp/track.wav
    python stages/stage2/audio/make_track.py --check    write nothing; exit 0 if the file is what would be written

Reads the grid and the arrival pulses from the table (stages/stage2/clock/timing.json) and lays
every sound at its sample: a frame is 1,600 samples at 48 kHz and a pulse 16 frames, so nothing
here is timed by a second. The bed is the placeholder stage 9 replaces (stage1/C41); what the file
proves is the means (stage2/C14): one generated file, mounted once at 0, puts each accent where the
grid says. Every sound is a formula of the sample count — no noise, no clock, no recorded material.
"""

from __future__ import annotations

import argparse
import io
import json
import sys
import wave
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
TABLE = HERE.parent / "clock" / "timing.json"
OUT = HERE.parents[2] / "assets" / "audio" / "temp" / "track.wav"
RATE = 48000

BED = [(110.0, 0.5), (165.0, 0.3), (220.0, 0.2)]  # Hz, weight: a quiet organ of three sines
BED_LEVEL = 0.05
CLICK_HZ, CLICK_S, CLICK_TAU, CLICK_LEVEL = 1200.0, 0.03, 0.008, 0.12
ACCENT_HZ, ACCENT_S, ACCENT_TAU, ACCENT_LEVEL = 90.0, 0.2, 0.05, 0.3
BED_FADE_FRAMES = 15  # the bed leaves under the loop's landing; the clicks stay to the last pulse


def tone(hz: float, seconds: float, tau: float) -> np.ndarray:
    """A sine that starts at zero and decays, as a struck thing does."""
    t = np.arange(int(seconds * RATE)) / RATE
    return np.sin(2 * np.pi * hz * t) * np.exp(-t / tau)


def build(table: dict) -> np.ndarray:
    film, clock = table["film"], table["clock"]
    per_frame = RATE // film["fps"]
    n = film["frames"] * per_frame
    track = np.zeros(n)

    t = np.arange(n) / RATE
    bed = sum(w * np.sin(2 * np.pi * hz * t) for hz, w in BED) * BED_LEVEL
    fade = np.ones(n)
    fade_start = n - BED_FADE_FRAMES * per_frame
    fade[fade_start:] = np.linspace(1, 0, n - fade_start)
    track += bed * fade

    click = tone(CLICK_HZ, CLICK_S, CLICK_TAU) * CLICK_LEVEL
    accent = tone(ACCENT_HZ, ACCENT_S, ACCENT_TAU) * ACCENT_LEVEL
    pulses = range(0, film["frames"], clock["pulse"])
    for frame in pulses:
        at = frame * per_frame
        track[at : at + click.size] += click
    for node in table["nodes"]:
        if node["change"]:
            at = node["change"]["arrive"] * per_frame
            track[at : at + accent.size] += accent
            track[at : at + click.size] += 2 * click
    peak = float(np.abs(track).max())
    return track / peak * 0.7


def wav_bytes(mono: np.ndarray) -> bytes:
    pcm = np.round(np.clip(mono, -1, 1) * 32767).astype("<i2")
    buf = io.BytesIO()
    with wave.open(buf, "wb") as out:
        out.setnchannels(2)
        out.setsampwidth(2)
        out.setframerate(RATE)
        out.writeframes(np.column_stack([pcm, pcm]).tobytes())
    return buf.getvalue()


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--check", action="store_true", help="write nothing; exit 1 if the file differs from what would be written")
    args = ap.parse_args()
    data = wav_bytes(build(json.loads(TABLE.read_text(encoding="utf-8"))))
    if args.check:
        same = OUT.exists() and OUT.read_bytes() == data
        print(f"{'ok' if same else 'FAIL'}: {OUT.as_posix()} {'is' if same else 'is not'} what the generator writes")
        sys.exit(0 if same else 1)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_bytes(data)
    print(f"wrote {OUT.as_posix()}: {len(data):,} bytes, {(len(data) - 44) / 4 / RATE:.3f} s")


if __name__ == "__main__":
    main()
