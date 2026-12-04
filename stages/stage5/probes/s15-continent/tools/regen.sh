#!/bin/sh
# Slots 15, 16 and 17's camera lines, from the generator through the clock table to the seam check: the keys are written
# under work/stage5/s15-continent/keys/, patched into STORYBOARD.md, and tools/clock/generate.py rebuilds the table.
# line15.mjs's variables (HEIGHT, BACKOFF, ...) go in the environment.
# usage: sh stages/stage5/probes/s15-continent/tools/regen.sh      (from the worktree's root, after . ./tools/env.sh)
set -u
HERE=$(dirname "$0")
WT=$(cd "$HERE/../../../../.." && pwd)
ROOT="file://$(cd "$HERE/../../../../.." && (pwd -W 2>/dev/null || pwd))/"
OUT="$WT/work/stage5/s15-continent/keys"
mkdir -p "$OUT"
for mode in poses poses16 poses17; do
  node "$HERE/line15.mjs" "$ROOT" "$HERE/.." "$mode" > "$OUT/$mode.txt" || {
    echo "line15.mjs $mode failed"
    exit 1
  }
done
python "$HERE/patch15.py" "$WT" "$OUT/poses.txt" "$OUT/poses16.txt" "$OUT/poses17.txt" || exit 1
(cd "$WT" && python tools/clock/generate.py) || exit 1
node "$HERE/seams.mjs" "$ROOT" 1728 1888 2048 2208
