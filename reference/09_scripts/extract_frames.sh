#!/usr/bin/env bash
# 1 fps full-video frames + per-frame stale-safe naming.
# Run from reference/: NNN.jpg is sequence number N, which is capture frame 30*(N-1)+14 (see README).
set -euo pipefail
IN="${1:?usage: extract_frames.sh <input.mp4> [out_dir]}"
OUT="${2:-01_frames/1fps}"
mkdir -p "$OUT"
ffmpeg -v error -i "$IN" -vf fps=1 -q:v 3 "$OUT/%03d.jpg" -y
# keyframes at exact seconds: ffmpeg -ss T -i IN -frames:v 1 out.png
