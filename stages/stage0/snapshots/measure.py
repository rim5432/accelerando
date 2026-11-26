"""Stage 0's cost lane: one act, one worker, two numbers the log can compare.

  python stages/stage0/snapshots/measure.py --manifest stages/stage0/snapshots/measure-manifest.json
                                             [--only <id,id>] [--dry] [--out runtime/costs.json]

The method is choices.md C29, and it is fixed here rather than in prose: every span is rendered
with `--workers 1`, `--browser-gpu`, the composition's own frame rate, `--format mp4`, over a
2.000 s span that covers exactly one act of one probe. One warm-up run per (project, quality) is
discarded; then `repeat` runs are kept and the median reported, with both raw values beside it.
`--out` is cumulative: a run replaces its own (id, quality, run) and leaves the rest of the record
standing, so a probe added later is priced on the same lane without re-running the earlier ones.

Two numbers, because they answer different questions:
  capture  s/frame — the sum of the CLI's `capture_chunk` durations ÷ the frames. Browser boot,
           the plan stages and the encoder are outside it, so two loads are compared on the part
           the layer's own design can change.
  wall     s/frame — the whole process ÷ the frames. This is what the film costs to render at
           that quality, and it is the number the gate's "cost at draft and delivery" means.

The lane runs alone. Any other snapshot, preview or render running at the same time corrupts the
second number, and nothing else can make it right afterwards.
"""
import argparse
import json
import re
import shutil
import statistics
import subprocess
import time
from pathlib import Path

from proc import executable

STAGE = Path(__file__).resolve().parents[1]
PROJECT = STAGE.parents[1]
OUT = PROJECT / ".hyperframes" / "measure"

CHUNK = re.compile(r'"phase":"capture_chunk","status":"end","elapsedMs":\d+,"durationMs":([\d.]+)')
PLAN = re.compile(r'\[plan\] stage \{"stage":"(\w+)","ms":([\d.]+)\}')
TOTAL = re.compile(r"rendered in ([\d.]+)s")

ap = argparse.ArgumentParser()
ap.add_argument("--manifest", required=True)
ap.add_argument("--only", default="")
ap.add_argument("--dry", action="store_true")
ap.add_argument("--out", default=str(STAGE / "runtime" / "costs.json"))
a = ap.parse_args()

if not shutil.which("ffmpeg") or not __import__("os").environ.get("HYPERFRAMES_BROWSER_PATH"):
    print("[!] The environment looks unset. Dot-source tools/env.ps1 first (AGENTS.md, Commands).")

pin = re.search(r"hyperframes@([\d.]+)", (PROJECT / "package.json").read_text(encoding="utf-8")).group(1)
npx = executable("npx")
rows = json.loads(Path(a.manifest).read_text(encoding="utf-8"))
only = {s for s in a.only.split(",") if s}
if only:
    rows = [r for r in rows if r["id"] in only]

OUT.mkdir(parents=True, exist_ok=True)
warm = set()
results = []


def run(row, tag):
    """One span render; returns (capture s/frame, wall s/frame, seconds, plan ms, frames)."""
    span = row["span"]
    frames = round((span[1] - span[0]) * row.get("fps", 30))
    out = OUT / f'{row["id"]}-{row["quality"]}-{tag}.mp4'
    cmd = [npx, "--yes", f"hyperframes@{pin}", "render", str(PROJECT / row["project"]),
           "--composition", row["composition"],
           "--start", f"{span[0]:.3f}", "--end", f"{span[1]:.3f}",
           "--quality", row["quality"], "--workers", "1", "--browser-gpu",
           "--format", "mp4", "-o", str(out), "--fps", str(row.get("fps", 30))]
    if a.dry:
        print(" ".join(cmd))
        return None
    started = time.perf_counter()
    proc = subprocess.run(cmd, cwd=PROJECT, capture_output=True, text=True, encoding="utf-8", errors="replace")
    wall = time.perf_counter() - started
    log = proc.stdout + proc.stderr
    if proc.returncode != 0 or '"ok": false' in log or "✖" in log:
        raise SystemExit(f'{row["id"]} {row["quality"]} failed (exit {proc.returncode}):\n' + log[-1600:])
    chunks = [float(m) for m in CHUNK.findall(log)]
    if not chunks:  # a chunk that streams instead of screenshots reports no capture_chunk line
        raise SystemExit(f'{row["id"]}: no capture_chunk in the trace; the method cannot be applied:\n{log[-1600:]}')
    plan = sum(float(ms) for _, ms in PLAN.findall(log))
    return sum(chunks) / 1000 / frames, wall / frames, wall, plan, frames


for row in rows:
    group = (row["project"], row["quality"])
    for tag in ("warm", "a", "b") if row.get("repeat", 2) == 2 else ("warm", "a"):
        if tag == "warm" and group in warm:
            continue
        if tag == "warm":
            warm.add(group)
        got = run(row, tag)
        if got is None:
            continue
        capture, wall_s, wall, plan, frames = got
        results.append({"id": row["id"], "line": row["line"], "label": row["label"],
                        "quality": row["quality"], "span": row["span"], "frames": frames,
                        "run": tag, "capture_spf": round(capture, 4), "wall_spf": round(wall_s, 4),
                        "wall_s": round(wall, 2), "plan_ms": round(plan)})

kept = [r for r in results if r["run"] != "warm"]
by = {}
for r in kept:
    by.setdefault((r["id"], r["quality"]), []).append(r)

print(f"\n{'id':22} {'line':6} {'quality':9} {'frames':>6} {'capture s/f':>12} {'raw':>16} {'wall s/f':>9} {'raw':>14}")
for (id_, quality), runs in by.items():
    c = [r["capture_spf"] for r in runs]
    w = [r["wall_spf"] for r in runs]
    print(f"{id_:22} {runs[0]['line']:6} {quality:9} {runs[0]['frames']:6} "
          f"{statistics.median(c):12.3f} {'/'.join(f'{x:.3f}' for x in c):>16} "
          f"{statistics.median(w):9.3f} {'/'.join(f'{x:.3f}' for x in w):>14}")

Path(a.out).parent.mkdir(parents=True, exist_ok=True)
# The record is cumulative: a new run replaces its own (id, quality, run) and leaves the others
# standing, so a later probe is priced without re-running the lane for every earlier one.
kept_ids = {(r["id"], r["quality"], r["run"]) for r in results}
out_path = Path(a.out)
merged = []
if out_path.is_file():
    try:
        merged = [r for r in json.loads(out_path.read_text(encoding="utf-8"))["runs"]
                  if (r["id"], r["quality"], r["run"]) not in kept_ids]
    except (json.JSONDecodeError, KeyError):
        merged = []
merged += results
out_path.write_text(json.dumps({"method": "choices.md C29", "hyperframes": pin,
                                "runs": merged}, indent=2) + "\n", encoding="utf-8")
try:
    shown = out_path.resolve().relative_to(PROJECT.resolve()).as_posix()
except ValueError:
    shown = out_path.as_posix()
print(f"\ncosts: {shown}, {len(merged)} records "
      f"— name it in the row it pays for.")
