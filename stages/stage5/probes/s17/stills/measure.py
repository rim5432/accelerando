"""s17 probe · derived luma readings the stage frame.py does not print.

  python stills/measure.py <png> [<png> ...]

One JSON line per file: mean / median / max luma, lit share at thresholds 24 and 96, the centre
window (the head's park, 240×240 about 540,960) mean and max, the dip coverage (luma ≤ 2, the
black gate's token) and the count of anomalous pixels in a gate frame (anything above that floor).

Reads RGB as int16 like frame.py; no render, no clock.
"""
import json
import sys

import numpy as np
from PIL import Image

VOID = (6, 7, 11)
DIP = (0, 0, 0)
CX, CY, WIN = 540, 960, 120


def read(path):
    return np.asarray(Image.open(path).convert("RGB"), dtype=np.int16)


def profile(path):
    rgb = read(path)
    luma = rgb.mean(axis=2)
    h, w = luma.shape
    x0, x1 = CX - WIN, CX + WIN
    y0, y1 = CY - WIN, CY + WIN
    centre = luma[y0:y1, x0:x1]
    dip = luma <= 2
    return {
        "file": path.split("/")[-1].split("\\")[-1],
        "width": w,
        "height": h,
        "mean_luma": round(float(luma.mean()), 2),
        "median_luma": round(float(np.median(luma)), 1),
        "max_luma": int(luma.max()),
        "lit_pct_24": round(float((luma > 24).mean()) * 100, 2),
        "lit_pct_96": round(float((luma > 96).mean()) * 100, 2),
        "centre_mean": round(float(centre.mean()), 2),
        "centre_max": int(centre.max()),
        "centre_lit_pct_24": round(float((centre > 24).mean()) * 100, 2),
        "dip_pct": round(float(dip.mean()) * 100, 2),
        "anomalous_pixels": int((~dip).sum()),
        "exception_pct": round(float((~dip).mean()) * 100, 3),
        "void_token": VOID,
        "dip_token": DIP,
    }


if __name__ == "__main__":
    for f in sys.argv[1:]:
        print(json.dumps(profile(f)))
