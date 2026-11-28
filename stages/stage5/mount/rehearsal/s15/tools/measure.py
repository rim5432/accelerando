# s15 rehearsal measure: luma/lit/white/green/black shares per the mount contract.
# luma = mean of RGB; lit = luma > 96 with share 0.25 handled by frame.py separately;
# white = all channels > 200; green = G > R+12 and G > B+12 and G > 40; black = luma < 40.
import sys, json, argparse
import numpy as np
from PIL import Image

def measure(path):
    im = Image.open(path).convert("RGB")
    a = np.asarray(im, dtype=np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    luma = (r + g + b) / 3.0
    n = luma.size
    white = ((r > 200) & (g > 200) & (b > 200)).sum() / n
    white245 = ((r > 245) & (g > 245) & (b > 245)).sum() / n
    green = ((g > r + 12) & (g > b + 12) & (g > 40)).sum() / n
    black = (luma < 40).sum() / n
    lit = (luma > 96).sum() / n
    # High-frequency energy: mean abs neighbour luma diff (x and y). DOF gather lowers this;
    # a sharp frame reads higher. Reported on the 0–255 luma scale.
    dx = np.abs(luma[:, 1:] - luma[:, :-1])
    dy = np.abs(luma[1:, :] - luma[:-1, :])
    sharp = float(dx.mean() + dy.mean()) / 2.0
    # Laplacian response (3×3 kernel), second-derivative detail; more blur-sensitive than the
    # first-diff HF above. Mean abs response on the 0–255 scale.
    lap = (
        -4 * luma[1:-1, 1:-1]
        + luma[:-2, 1:-1] + luma[2:, 1:-1]
        + luma[1:-1, :-2] + luma[1:-1, 2:]
    )
    sharp_lap = round(float(np.abs(lap).mean()), 2)
    return {
        "file": path.split("\\")[-1].split("/")[-1],
        "width": im.width,
        "height": im.height,
        "median_luma": round(float(np.median(luma)), 1),
        "mean_luma": round(float(luma.mean()), 1),
        "sharp_hf": round(sharp, 2),
        "sharp_lap": sharp_lap,
        "lit_pct": round(float(100 * lit), 2),
        "white200_pct": round(float(100 * white), 3),
        "white245_pct": round(float(100 * white245), 3),
        "green_pct": round(float(100 * green), 2),
        "black_pct": round(float(100 * black), 2),
        "white245_px": int(white245 * n),
    }

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--files", nargs="+", required=True)
    args = ap.parse_args()
    print(json.dumps([measure(f) for f in args.files], indent=2))
