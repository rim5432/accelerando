"""The column read on a still of ours, for the person's design of it (stage4/C54): a helix of separate
dots, never a wall. A still is read in px of 1080 x 1920.

    python stages/stage4/snapshots/pipe.py <a still of ours, the column docked> [<another still> ...]

The first still is held to the bands; each later one is only read, for the record. Exit 0 when the first
still is inside every band, 1 otherwise. The tube is the body where its matter is dense; a row of it is
read for its runs of matter — a wall is one run across, a cloud
dozens, threads a handful. The readings start UNDER the mouth, clear of the ring and of what sits in it.
"""
import sys

import numpy as np
from PIL import Image
from scipy import ndimage as ndi

DOCKED = {
    "wall": ("upto", 0.5, "of the tube's width lit in its widest run, row by row: threads, not a wall"),
    "runs": ("within", (3, 60), "runs of matter across the tube's rows: its threads, near side and far"),
    "grain": ("within", (0.04, 0.6), "of the tube's px lit over 60: the threads' bright"),
    "wide": ("within", (380, 900), "the tube's width in px"),
    "rooted": ("from", 1700, "px: the tube reaches the bottom of the picture"),
}
HUD = 0.4  # of the picture's height: nothing of the tube is read above the HUD's band
UNDER = 300  # px below the tube's top: where its rows are read
GATHER = 36  # px: the radius over which matter is counted, to tell the column's body from a dash's


def read(path):
    im = np.asarray(Image.open(path).convert("RGB")).astype(np.float32)
    h, w = im.shape[:2]
    k = w / 1080
    lum = im.mean(axis=2)
    sat = im.max(axis=2) - im.min(axis=2)
    lit = (sat < 110) & (lum > 60)
    matter = ndi.binary_closing((sat < 110) & (lum > 24), iterations=max(1, int(3 * k)))
    lit[: int(HUD * h)] = False
    matter[: int(HUD * h)] = False
    # The body: where matter is dense over tens of px — the column's, not a rain dash's nor a dust dot's.
    body = ndi.binary_fill_holes(ndi.gaussian_filter(matter.astype(np.float32), GATHER * k) > 0.02)
    labels, count = ndi.label(body)
    sizes = ndi.sum(body, labels, range(1, count + 1)) if count else []
    if not len(sizes) or max(sizes) < 0.02 * h * w:
        return None
    tube = labels == (int(np.argmax(sizes)) + 1)
    top = int(np.argmax(tube.any(axis=1)))
    widths, runs, walls = [], [], []
    for y in range(top + int(UNDER * k), h - int(20 * k), max(1, int(12 * k))):
        xs = np.where(tube[y])[0]
        if not len(xs):
            continue
        left, right = int(xs.min()), int(xs.max())
        row = np.concatenate(([0], matter[y, left : right + 1].astype(np.int8), [0]))
        starts, ends = np.where(np.diff(row) == 1)[0], np.where(np.diff(row) == -1)[0]
        widths.append(right + 1 - left)
        runs.append(len(starts))
        walls.append(float(np.max(ends - starts) / (right + 1 - left)) if len(starts) else 0.0)
    under = tube.copy()
    under[: top + int(UNDER * k)] = False
    ys = np.where(tube.any(axis=1))[0]
    return {
        "lum": lum,
        "lit": lit,
        "tube": tube,
        "box": (int(ys.min()), int(ys.max()), int(np.where(tube.any(axis=0))[0].min()), int(np.where(tube.any(axis=0))[0].max())),
        "under": under,
        "k": k,
        "wall": float(np.mean(walls)) if walls else 0.0,
        "runs": float(np.median(runs)) if runs else 0.0,
        "wide": float(np.median(widths)) if widths else 0.0,
        "grain": float(np.mean(lit[under])) if under.any() else 0.0,
        "rooted": float(ys.max() / k),
    }


stills = sys.argv[1:]
failed = []
first = True
for path in stills:
    r = read(path)
    name = path.replace("\\", "/").split("/")[-1]
    if r is None:
        print(f"FAIL · {name}: no tube found below the HUD's band")
        failed.append(name)
        continue
    top, bottom, left, right = (v / r["k"] for v in r["box"])
    line = (
        f"tube y {top:.0f}-{bottom:.0f}, x {left:.0f}-{right:.0f}; wall {r['wall']:.2f}; runs {r['runs']:.0f}; "
        f"grain {r['grain'] * 100:.1f} %; wide {r['wide']:.0f} px"
    )
    if not first:
        print(f"     {name}: {line}")
        continue
    first = False
    print(f"{name}: {line}")
    for key, (kind, bound, text) in DOCKED.items():
        v = r[key]
        shown = f"{v * 100:.1f} %" if key == "grain" else f"{v:.2f}" if key == "wall" else f"{v:.0f}"
        if kind == "from":
            ok, limits = v >= bound, f"(from {bound:g})"
        elif kind == "upto":
            ok, limits = v <= bound, f"(up to {bound:g})"
        else:
            ok, limits = bound[0] <= v <= bound[1], f"(within {bound[0]:g}-{bound[1]:g})"
        print(f"{'ok' if ok else 'FAIL'} · {key} {shown} {limits}: {text}")
        if not ok:
            failed.append(key)
if failed:
    print(f"the column on the still · FAIL, {len(failed)}: {', '.join(failed)}")
    sys.exit(1)
print("the column on the still · PASS")
