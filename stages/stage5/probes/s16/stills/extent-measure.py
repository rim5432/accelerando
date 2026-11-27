"""Station/disc extent on the held pose: background = the top strip's median colour; station
mask = pixels differing from that background. Reports the mask bbox as a share of frame
width/height, plus the background RGB and the top colours, for the T7.1 band read.
"""
import argparse
import json
from collections import Counter
from pathlib import Path

import numpy as np
from PIL import Image


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--files", required=True)
    ap.add_argument("--dist", type=int, default=18)
    a = ap.parse_args()
    for f in a.files.split(","):
        rgb = np.asarray(Image.open(f).convert("RGB"), dtype=np.int16)
        h, w = rgb.shape[:2]
        strip = rgb[: int(h * 0.06)].reshape(-1, 3)
        bg = np.median(strip, axis=0).round().astype(int)
        diff = np.abs(rgb - bg).max(axis=2)
        mask = diff > a.dist
        cols_prof, rows_prof = mask.sum(axis=0), mask.sum(axis=1)
        cut_x = max(6, int(0.25 * np.percentile(cols_prof, 99)))
        cut_y = max(6, int(0.25 * np.percentile(rows_prof, 99)))
        dense_cols = np.where(cols_prof >= cut_x)[0]
        dense_rows = np.where(rows_prof >= cut_y)[0]
        if dense_rows.size:
            bbox = [int(dense_cols[0]), int(dense_rows[0]), int(dense_cols[-1]), int(dense_rows[-1])]
            width_pct = round((bbox[2] - bbox[0] + 1) * 100 / w, 1)
            height_pct = round((bbox[3] - bbox[1] + 1) * 100 / h, 1)
        else:
            bbox, width_pct, height_pct = None, None, None
        top = Counter(tuple(int(x) for x in c) for c in rgb.reshape(-1, 3)[::37]).most_common(5)
        print(json.dumps({
            "file": Path(f).name,
            "width": w, "height": h,
            "background_rgb": [int(x) for x in bg],
            "bbox": bbox,
            "width_pct": width_pct,
            "height_pct": height_pct,
            "mask_pct": round(float(mask.mean()) * 100, 1),
            "top_colors": [{"rgb": list(k), "n": v} for k, v in top],
        }))


if __name__ == "__main__":
    main()
