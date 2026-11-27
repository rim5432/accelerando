"""Gate-frame picture read for slot 16 (T7.3).

  python stills/gate-measure.py --files a.png,b.png --labels f150,f151,... --paper F5F2EC

For each still, one JSON line: frame size, paper coverage at exact match and at tolerance 2,
the four corner patches, brightest/darkest luma, and the count of non-paper pixels. A white
gate frame must read paper everywhere: non-paper 0, corners paper, no vignette or residue.
The pre-gate frame must read paper 0: no white before g01's window (K14).
"""
import argparse
import json
from pathlib import Path

import numpy as np
from PIL import Image


def read(path):
    return np.asarray(Image.open(path).convert("RGB"), dtype=np.int16)


def patch_mean(rgb, y0, y1, x0, x1):
    patch = rgb[y0:y1, x0:x1].reshape(-1, 3)
    return [int(v) for v in patch.mean(axis=0).round()]


def measure(path, label, paper, tol):
    rgb = read(path)
    h, w = rgb.shape[:2]
    luma = rgb.mean(axis=2)
    diff = np.abs(rgb - np.array(paper, dtype=np.int16)).max(axis=2)
    exact = diff == 0
    near = diff <= tol
    corner = max(4, min(h, w) // 100)
    corners = {
        "TL": patch_mean(rgb, 0, corner, 0, corner),
        "TR": patch_mean(rgb, 0, corner, w - corner, w),
        "BL": patch_mean(rgb, h - corner, h, 0, corner),
        "BR": patch_mean(rgb, h - corner, h, w - corner, w),
    }
    non_paper_exact = int((~exact).sum())
    non_paper_near = int((~near).sum())
    return {
        "file": Path(path).name,
        "label": label,
        "width": w,
        "height": h,
        "paper": list(paper),
        "paper_coverage_exact_pct": round(float(exact.mean()) * 100, 3),
        "paper_coverage_tol2_pct": round(float(near.mean()) * 100, 3),
        "non_paper_pixels_exact": non_paper_exact,
        "non_paper_pixels_tol2": non_paper_near,
        "corners_rgb": corners,
        "brightest_luma": round(float(luma.max()), 1),
        "darkest_luma": round(float(luma.min()), 1),
        "mean_luma": round(float(luma.mean()), 1),
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--files", required=True)
    ap.add_argument("--labels", required=True)
    ap.add_argument("--paper", default="F5F2EC")
    ap.add_argument("--tol", type=int, default=2)
    a = ap.parse_args()
    paper = tuple(int(a.paper[i:i + 2], 16) for i in (0, 2, 4))
    files = a.files.split(",")
    labels = a.labels.split(",")
    if len(files) != len(labels):
        raise SystemExit("one label to a frame")
    for f, label in zip(files, labels):
        print(json.dumps(measure(f, label, paper, a.tol)))


if __name__ == "__main__":
    main()
