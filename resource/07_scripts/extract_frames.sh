#!/usr/bin/env bash
# 1 fps full-video frames + per-frame stale-safe naming
set -euo pipefail
IN="${1:?usage: extract_frames.sh <input.mp4>}"
OUT="${2:-./frames/1fps}"
mkdir -p "$OUT"
ffmpeg -v error -i "$IN" -vf fps=1 -q:v 3 "$OUT/%03d.jpg" -y
# keyframes at exact seconds: ffmpeg -ss T -i IN -frames:v 1 out.png
