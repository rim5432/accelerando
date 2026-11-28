"""Stage 0's snapshots: the frames of one line in one sheet, and the row they owe the log.

  python stages/stage0/snapshots/snapshot.py --line T1.3 --at 0.5,1 [--composition <id>]
                                                                   [--project <dir>] [--cols 4] [--scale 0.25]

--line          the plan line the frames are for
--at            comma-separated seconds, each captured at that instant
--composition   a data-composition-id; without it, the root
--project       the folder the CLI reads; a probe's own, to reach a probe the film does not mount

Set the environment first (. ./tools/env.sh): this calls the hyperframes CLI, at the version package.json pins.
The stills stay where the CLI puts them, under .hyperframes/. The stage keeps the sheet, tiled and labelled, at
stages/stage0/runtime/snapshots/<line>.jpg.

The last line printed is the row to add to stages/stage0/runtime/log.md, its Result left to fill in. The run is
not traced until that row is in the log; tools/stage_check.py reports a sheet without one.
"""
import argparse
import datetime
import json
import os
import re
import shutil
import subprocess
from pathlib import Path

from proc import executable


import cv2
import numpy as np

STAGE = Path(__file__).resolve().parents[1]   # stages/stage0
PROJECT = STAGE.parents[1]                    # the repository
LOG = STAGE / "runtime" / "log.md"

ap = argparse.ArgumentParser()
ap.add_argument("--line", required=True)
ap.add_argument("--at", required=True)
ap.add_argument("--composition")
ap.add_argument("--project", default=str(PROJECT))
ap.add_argument("--cols", type=int, default=4)
ap.add_argument("--scale", type=float, default=0.25)
a = ap.parse_args()

if not os.environ.get("HYPERFRAMES_BROWSER_PATH") or not shutil.which("ffmpeg"):
    print("[!] The environment looks unset. Run `. ./tools/env.sh` first (AGENTS.md, Commands).")

npx = executable("npx")
pin = re.search(r"hyperframes@([\d.]+)", (PROJECT / "package.json").read_text(encoding="utf-8")).group(1)
cmd = [npx, "--yes", f"hyperframes@{pin}", "snapshot", a.project,
       "--at", a.at, "--no-end", "--json"]
if a.composition:
    cmd += ["--composition", a.composition]
run = subprocess.run(cmd, cwd=PROJECT, capture_output=True, text=True, encoding="utf-8", errors="replace")
# A second clone of the project under the workspace root (it declares workspaces "*") breaks npm's
# resolver with EDUPLICATEWORKSPACE before the CLI is reached. The CLI is installed once at the
# root; run its entry with node, which is the same version the pin names. (2026-11-28, a parallel
# session's worktree.)
if "EDUPLICATEWORKSPACE" in (run.stdout + run.stderr):
    root = PROJECT.parent
    entry = root / "node_modules" / "hyperframes" / "bin" / "hyperframes.mjs"
    cmd = [executable("node"), str(entry), "snapshot", a.project,
           "--at", a.at, "--no-end", "--json"]
    if a.composition:
        cmd += ["--composition", a.composition]
    run = subprocess.run(cmd, cwd=PROJECT, capture_output=True, text=True, encoding="utf-8", errors="replace")
out = run.stdout + run.stderr
gpu = re.search(r"browserGpuMode probe → (\S+) \((.*)\)", out)
if gpu:
    print(f"browser GPU: {gpu.group(1)} ({gpu.group(2)})")
def envelope_of(text):
    """The CLI's JSON envelope: stdout when it is captured apart, else after its progress lines."""
    start = text.find("{")
    while start != -1:
        try:
            return json.loads(text[start:])
        except ValueError:
            start = text.find("{", start + 1)
    return {}


envelope = envelope_of(run.stdout)
if run.returncode != 0 or not envelope.get("ok"):
    raise SystemExit(f"snapshot failed (exit {run.returncode}):\n{out[-1500:]}")

tiles = []
for frame in envelope["frames"]:
    img = cv2.imread(frame["path"])
    img = cv2.resize(img, None, fx=a.scale, fy=a.scale, interpolation=cv2.INTER_AREA)
    label = f"t={frame['time']:g}s"
    cv2.rectangle(img, (0, 0), (12 + 9 * len(label), 16), (0, 0, 0), -1)
    cv2.putText(img, label, (3, 12), cv2.FONT_HERSHEY_SIMPLEX, 0.4, (0, 255, 255), 1, cv2.LINE_AA)
    tiles.append(img)
h, w = tiles[0].shape[:2]
cols = min(a.cols, len(tiles))
rows = (len(tiles) + cols - 1) // cols
sheet = np.zeros((rows * h, cols * w, 3), np.uint8)
for i, im in enumerate(tiles):
    sheet[(i // cols) * h:(i // cols + 1) * h, (i % cols) * w:(i % cols + 1) * w] = im
sheet_path = STAGE / "runtime" / "snapshots" / f"{a.line}.jpg"
sheet_path.parent.mkdir(parents=True, exist_ok=True)
cv2.imwrite(str(sheet_path), sheet, [cv2.IMWRITE_JPEG_QUALITY, 86])

used = [int(n) for n in re.findall(r"^\|\s*L(\d+)\s*\|", LOG.read_text(encoding="utf-8"), re.M)] if LOG.exists() else []
what = f"`npx hyperframes snapshot --at {a.at} --no-end`" + (f" --composition {a.composition}" if a.composition else "")
folder = Path(a.project).resolve()
where_on = "on the root composition" if folder == PROJECT else f"in `{folder}`"
print(f"sheet:   {sheet_path.relative_to(PROJECT).as_posix()}  {sheet.shape[1]} x {sheet.shape[0]}, {len(tiles)} tiles")
print(f"stills:  {envelope['outputDir']}")
print()
print(f"The run is not traced until this row is in {LOG.relative_to(PROJECT).as_posix()}. Its Result is yours to write:")
print(f"| L{max(used, default=0) + 1} | {datetime.date.today().isoformat()} | {a.line} | {what} {where_on} | RESULT | "
      f"[`snapshots/{a.line}.jpg`](snapshots/{a.line}.jpg) |")
