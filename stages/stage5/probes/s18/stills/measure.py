"""s18 pass · self-contained still measurement (probe-local helper).

Mirrors `stages/stage5/snapshots/frame.py measure` (threshold 96, share 0.25,
1080x1920) and adds the numbers frame.py does not emit:
  - top% / bottom%: dense-cut extent box, top and bottom rows as a share of frame height
  - centroid x/y: lit-pixel (luma > threshold) weighted centroid, percent

Usage:
  python measure.py --files a.png,b.png [--threshold 96] [--share 0.25]

One JSON object per file on stdout.
"""
import argparse
import json
from pathlib import Path

import numpy as np
from PIL import Image


def measure(path, threshold, share):
    rgb = np.asarray(Image.open(path).convert("RGB"), dtype=np.int16)
    luma = rgb.mean(axis=2)
    lit = luma > threshold
    height, width = luma.shape

    def box(mask):
        rows = np.where(mask.any(axis=1))[0]
        cols = np.where(mask.any(axis=0))[0]
        if not rows.size:
            return None
        return [int(cols[0]), int(rows[0]), int(cols[-1]), int(rows[-1])]

    cols_sum, rows_sum = lit.sum(axis=0), lit.sum(axis=1)
    cut_x = max(6, int(share * np.percentile(cols_sum, 99)))
    cut_y = max(6, int(share * np.percentile(rows_sum, 99)))
    extent = box(np.repeat((cols_sum >= cut_x)[None, :], height, 0)) if lit.any() else None
    if extent is not None:
        dense_rows = np.where(rows_sum >= cut_y)[0]
        if dense_rows.size:
            extent[1], extent[3] = int(dense_rows[0]), int(dense_rows[-1])
    bbox = box(lit)

    out = {
        "file": Path(path).name,
        "width": int(width),
        "height": int(height),
        "bbox": bbox,
        "bbox_pct": None if bbox is None else round((bbox[2] - bbox[0] + 1) * 100 / width, 1),
        "extent": extent,
        "width_pct": None if extent is None else round((extent[2] - extent[0] + 1) * 100 / width, 1),
        "height_pct": None if extent is None else round((extent[3] - extent[1] + 1) * 100 / height, 1),
        "median_luma": round(float(np.median(luma)), 1),
        "mean_luma": round(float(luma.mean()), 1),
        "lit_pct": round(float(lit.mean()) * 100, 2),
        "threshold": threshold,
        "share": share,
    }

    if extent is not None:
        out["top_pct"] = round(extent[1] * 100 / height, 1)
        out["bottom_pct"] = round(extent[3] * 100 / height, 1)
    else:
        out["top_pct"] = None
        out["bottom_pct"] = None

    if lit.any():
        ys, xs = np.where(lit)
        out["centroid_x"] = round(float(xs.mean()) * 100 / width, 1)
        out["centroid_y"] = round(float(ys.mean()) * 100 / height, 1)
    else:
        out["centroid_x"] = None
        out["centroid_y"] = None
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--files", required=True)
    ap.add_argument("--threshold", type=float, default=96)
    ap.add_argument("--share", type=float, default=0.25)
    args = ap.parse_args()
    for f in args.files.split(","):
        print(json.dumps(measure(f, args.threshold, args.share)))


if __name__ == "__main__":
    main()
