# Sharpness proxy on the central body band: Laplacian variance and |gradient| mean, on vs off.
# Usage: python proxy.py <on.png> <off.png> [label]
import sys
import numpy as np
from PIL import Image, ImageFilter


def band(arr):
    h, w = arr.shape[:2]
    return arr[int(h * 0.16) : int(h * 0.78), int(w * 0.22) : int(w * 0.78)]


def metrics(path):
    img = Image.open(path).convert("L")
    a = np.asarray(img, dtype=np.float64)
    b = band(a)
    lap = -4 * a[1:-1, 1:-1] + a[:-2, 1:-1] + a[2:, 1:-1] + a[1:-1, :-2] + a[1:-1, 2:]
    lb = band(lap)
    gx = np.abs(np.diff(b, axis=1)).mean()
    gy = np.abs(np.diff(b, axis=0)).mean()
    return {
        "lap_var": round(float(lb.var()), 2),
        "grad_mean": round(float((gx + gy) / 2), 3),
        "mean": round(float(b.mean()), 2),
    }


on, off = sys.argv[1], sys.argv[2]
label = sys.argv[3] if len(sys.argv) > 3 else ""
mo, mf = metrics(on), metrics(off)
print(label, "on=", mo, "off=", mf)
print(
    "lap_var ratio on/off=",
    round(mo["lap_var"] / max(mf["lap_var"], 1e-9), 3),
    " grad ratio=",
    round(mo["grad_mean"] / max(mf["grad_mean"], 1e-9), 3),
)
