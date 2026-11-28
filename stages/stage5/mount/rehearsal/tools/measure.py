"""Rehearsal frame readings for s16/s17, per the mount brief's token rules.

  python stages/stage5/mount/rehearsal/tools/measure.py <png> [<png> ...]

One JSON line per file:
  size, median/mean luma, lit share (luma > 96), white / black / green shares,
  green rule: G > R+12 and G > B+12 and G > 40; white: all channels > 200;
  black: luma < 40; luma = RGB mean.
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image


def profile(path):
    rgb = np.asarray(Image.open(path).convert("RGB"), dtype=np.int16)
    h, w = rgb.shape[:2]
    r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]
    luma = rgb.mean(axis=2)
    white = (r > 200) & (g > 200) & (b > 200)
    black = luma < 40
    green = (g > r + 12) & (g > b + 12) & (g > 40)
    lit = luma > 96
    return {
        "file": Path(path).name,
        "width": w,
        "height": h,
        "median_luma": round(float(np.median(luma)), 1),
        "mean_luma": round(float(luma.mean()), 1),
        "lit_pct_96": round(float(lit.mean()) * 100, 2),
        "white_pct": round(float(white.mean()) * 100, 2),
        "black_pct": round(float(black.mean()) * 100, 2),
        "green_pct": round(float(green.mean()) * 100, 2),
    }


if __name__ == "__main__":
    for f in sys.argv[1:]:
        print(json.dumps(profile(f)))
