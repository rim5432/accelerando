"""s17 probe · proxy shares and luma readings for a still (tuning harness, not a film system).

  python stills/proxy.py <png> [<png> ...]

One JSON line per file. Luma = RGB mean; lit = luma > threshold (frame.py's measure cut).
Proxy shares (directional JPEG proxy, not a design measurement):
  green  = G > R+12 and G > B+12 and G > 40
  white  = all channels > 200
  black  = luma < 40
The extent box follows frame.py's share cut on the column/row lit profile.
"""
import json
import sys

import numpy as np
from PIL import Image

THRESHOLD = 96
SHARE = 0.25


def read(path):
    return np.asarray(Image.open(path).convert("RGB"), dtype=np.int16)


def profile(path):
    rgb = read(path)
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    luma = rgb.mean(axis=2)
    h, w = luma.shape
    lit = luma > THRESHOLD

    def box(mask):
        rows = np.where(mask.any(axis=1))[0]
        cols = np.where(mask.any(axis=0))[0]
        if not rows.size:
            return None
        return [int(cols[0]), int(rows[0]), int(cols[-1]), int(rows[-1])]

    cols, rows = lit.sum(axis=0), lit.sum(axis=1)
    cut_x = max(6, int(SHARE * np.percentile(cols, 99)))
    cut_y = max(6, int(SHARE * np.percentile(rows, 99)))
    extent = None
    if lit.any():
        extent = box(np.repeat((cols >= cut_x)[None, :], h, 0))
        if extent is not None:
            dense = np.where(rows >= cut_y)[0]
            if dense.size:
                extent[1], extent[3] = int(dense[0]), int(dense[-1])

    green = (g > r + 12) & (g > b + 12) & (g > 40)
    white = (r > 200) & (g > 200) & (b > 200)
    black = luma < 40

    out = {
        "file": path.replace("\\", "/").split("/")[-1],
        "width": w,
        "height": h,
        "median_luma": round(float(np.median(luma)), 1),
        "mean_luma": round(float(luma.mean()), 1),
        "lit_pct_96": round(float(lit.mean()) * 100, 2),
        "green_pct": round(float(green.mean()) * 100, 1),
        "white_pct": round(float(white.mean()) * 100, 1),
        "black_pct": round(float(black.mean()) * 100, 1),
    }
    if extent is not None:
        out["extent"] = extent
        out["width_pct"] = round((extent[2] - extent[0] + 1) * 100 / w, 1)
        out["height_pct"] = round((extent[3] - extent[1] + 1) * 100 / h, 1)
    else:
        out["extent"] = None
        out["width_pct"] = None
        out["height_pct"] = None
    return out


if __name__ == "__main__":
    for f in sys.argv[1:]:
        print(json.dumps(profile(f)))
