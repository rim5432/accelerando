"""Where each pulse's click lands in a render, to the sample.

    python stages/stage2/audio/measure_onsets.py <render.mp4> [--from SECOND]
    python stages/stage2/audio/measure_onsets.py --control

Decodes a render's sound to mono at 48 kHz and, for every pulse of the grid, finds the onset of its
click within two frames either side of the pulse's sample: the first sample at which the 1,200 Hz
component's envelope rises above a fifth of its local peak. Each offset is printed in frames; half a
frame is the test (stage2/K8), and every arrival pulse is named with its node. A span render begins
at the second `--from` names, and its sound with it.

--control lays the same clicks 25 ms late over silence in a throwaway file and runs the same
detector on it: a test that cannot see 25 ms cannot see a misplaced accent.
"""

from __future__ import annotations

import argparse
import io
import json
import shutil
import subprocess
import sys
import tempfile
import wave
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
TABLE = HERE.parents[2] / "tools" / "clock" / "timing.json"
RATE = 48000
CLICK_HZ = 1200.0
HALF_FRAME_SAMPLES = 800  # the test: an onset farther than this from its pulse is late or early
SEARCH_SAMPLES = 3200  # the search, two frames either side, so a late onset is measured and not merely missed


def decode(path: Path) -> np.ndarray:
    if not shutil.which("ffmpeg"):
        raise SystemExit("ffmpeg was not found on PATH; set the environment first: . ./tools/env.sh")
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", str(path), "-vn", "-ac", "1", "-ar", str(RATE), "-f", "f32le", "-"],
        capture_output=True,
    ).stdout
    return np.frombuffer(raw, dtype="<f4").astype(np.float64)


def onset_of(x: np.ndarray, centre: int, half_window: int) -> int | None:
    """The first sample around `centre` at which the click's envelope reaches a fifth of its peak."""
    lo, hi = max(centre - half_window, 0), min(centre + half_window, x.size)
    seg = x[lo:hi]
    if seg.size < 64:
        return None
    # The envelope of the click's own frequency: beat it down to DC, smooth over a millisecond —
    # which is what selects the band — and only then take the magnitude.
    beat = seg * np.exp(-2j * np.pi * CLICK_HZ * np.arange(lo, hi) / RATE)
    smooth = np.ones(48) / 48
    env = np.abs(np.convolve(beat, smooth, mode="same"))
    peak = int(env.argmax())
    if env[peak] < 1e-5:
        return None
    above = np.nonzero(env[: peak + 1] >= 0.2 * env[peak])[0]
    return lo + int(above[0])


def measure(x: np.ndarray, table: dict, start_frame: int = 0) -> list[tuple[int, int, int | None, str]]:
    """Every pulse the render covers: its frame, where the file puts it, its onset, and its node."""
    film, clock = table["film"], table["clock"]
    per_frame = RATE // film["fps"]
    arrivals = {n["change"]["arrive"]: n["id"] for n in table["nodes"] if n["change"]}
    rows = []
    for frame in range(0, film["frames"], clock["pulse"]):
        if frame < start_frame:
            continue
        centre = (frame - start_frame) * per_frame
        if centre + SEARCH_SAMPLES > x.size or centre - SEARCH_SAMPLES < 0:
            continue
        rows.append((frame, centre, onset_of(x, centre, SEARCH_SAMPLES), arrivals.get(frame, "")))
    return rows


def report(rows: list[tuple[int, int, int | None, str]], per_frame: int) -> bool:
    worst = 0.0
    for frame, centre, at, who in rows:
        if at is None:
            print(f"  frame {frame:4d}: no click found{' (' + who + ')' if who else ''}")
            worst = 999.0
            continue
        offset = at - centre
        worst = max(worst, abs(offset) / per_frame)
        if who or abs(offset) > per_frame // 8:
            print(f"  frame {frame:4d}: {offset:+5d} samples = {offset / per_frame:+.3f} frames{'  arrival of ' + who if who else ''}")
    ok = worst <= 0.5
    print(f"{len(rows)} pulses; worst offset {worst:.3f} frames of the half-frame test: {'PASS' if ok else 'FAIL'}")
    return ok


def control(table: dict) -> bool:
    film, clock = table["film"], table["clock"]
    per_frame = RATE // film["fps"]
    n = film["frames"] * per_frame
    late = np.zeros(n + RATE // 10)
    t = np.arange(int(0.03 * RATE)) / RATE
    click = np.sin(2 * np.pi * CLICK_HZ * t) * np.exp(-t / 0.008) * 0.3
    for frame in range(0, film["frames"], clock["pulse"]):
        at = frame * per_frame + RATE // 40  # 25 ms late
        late[at : at + click.size] += click
    with tempfile.TemporaryDirectory() as tmp:
        path = Path(tmp) / "late.wav"
        buf = io.BytesIO()
        with wave.open(buf, "wb") as out:
            out.setnchannels(1)
            out.setsampwidth(2)
            out.setframerate(RATE)
            out.writeframes(np.round(late * 32767).astype("<i2").tobytes())
        path.write_bytes(buf.getvalue())
        rows = measure(decode(path), table)
    print("control: every click laid 25 ms (0.750 frames) late — the detector must report it")
    ok = report(rows, per_frame)
    seen = all(r[2] is not None and abs((r[2] - r[1]) / per_frame - 0.75) < 0.02 for r in rows)
    print(f"control {'is seen' if seen and not ok else 'is NOT seen'}: {'every offset reads 0.750 frames' if seen else 'the offsets do not read 0.750'}")
    return seen and not ok


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("render", nargs="?")
    ap.add_argument("--control", action="store_true")
    ap.add_argument("--from", dest="start", type=float, default=0.0, help="the second a span render begins at; a whole render begins at 0")
    args = ap.parse_args()
    table = json.loads(TABLE.read_text(encoding="utf-8"))
    film = table["film"]
    if args.control:
        sys.exit(0 if control(table) else 1)
    if not args.render:
        ap.error("a render, or --control")
    start_frame = round(args.start * film["fps"])
    rows = measure(decode(Path(args.render)), table, start_frame)
    sys.exit(0 if report(rows, RATE // film["fps"]) else 1)


if __name__ == "__main__":
    main()
