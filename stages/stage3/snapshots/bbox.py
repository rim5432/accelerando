"""Stage 3's device extent: the bounding box read in width and in height, against both bands.

  python stages/stage3/snapshots/bbox.py measure --files a.png[,b.png] --slot 4
  python stages/stage3/snapshots/bbox.py measure --files a.png --band-w 60,88 --band-h 25.2,85.1

The box is read on the device's own probe frame at the film's own pose and depth for the beat
(`probes/set4` at f345, `probes/set5` at f381). Threshold the frame against the void `#06070B`;
the non-void mask's horizontal and vertical span is the box. Two things are kept out of the
extent, or the box is the frame:

  - the HUD's three bands (year, title, subtitle) — the top strip through row 680 is zeroed
    before thresholding;
  - the star field — the stars light sparse columns and rows; the extent keeps only the rows and
    columns the station fills, at a cut of `--share` of the profile's 99th percentile, at least
    six pixels, the same dense-profile reading `stage4/snapshots/frame.py` uses.

Width and height are reported separately: pixels of the 1,080 × 1,920 frame, and a share of the
frame's width and its height. A pass needs both axes in band; a width inside its band does not
pass the row if the height is out. The slot presets carry the bands and the height's middle aim
from `design/space.md` · Slot 4 / Slot 5; the tool measures, it does not decide the design.

Needs Pillow and NumPy.
"""

import argparse
import json
from pathlib import Path

import numpy as np
from PIL import Image

VOID = (6, 7, 11)
HUD_PX = 680  # the subtitle's band ends at row 680 in the 1,920 frame (`stage2/snapshots/hud_rows.py`)

# The bands and the height's middle aim are `design/space.md` · Slot 4 / Slot 5. Slot 4's width
# is an aim value, not a band; slot 5's width is a band.
PRESETS = {
    4: {"band_w": None, "aim_w": 69.0, "band_h": (39.5, 99.6), "aim_h": 60.0},
    5: {"band_w": (60.0, 88.0), "aim_w": None, "band_h": (25.2, 85.1), "aim_h": 60.0},
}


def read(path):
    return np.asarray(Image.open(path).convert("RGB"), dtype=np.int16)


def box_of(mask):
    rows = np.where(mask.any(axis=1))[0]
    cols = np.where(mask.any(axis=0))[0]
    if not rows.size:
        return None
    return [int(cols[0]), int(rows[0]), int(cols[-1]), int(rows[-1])]


def measure(path, threshold, share, hud_px):
    rgb = read(path)
    diff = np.abs(rgb - np.array(VOID)).max(axis=2)
    lit = diff > threshold
    lit[:hud_px, :] = False  # the HUD's three bands are not part of the device
    height, width = lit.shape

    # The raw mask takes every lit pixel, the stars included; the extent takes only the columns
    # and rows the station fills, so a star or a rim bokeh does not set the box. The cut is
    # `share` of the profile's 99th percentile, at least six pixels.
    cols, rows = lit.sum(axis=0), lit.sum(axis=1)
    cut_x = max(6, int(share * np.percentile(cols, 99)))
    cut_y = max(6, int(share * np.percentile(rows, 99)))
    dense = np.zeros_like(lit)
    dense[:, cols >= cut_x] = True
    dense &= (rows >= cut_y)[:, None]

    box = box_of(dense)
    if box is None:
        return {"file": Path(path).name, "size": [int(width), int(height)], "bbox": None}
    x0, y0, x1, y1 = box
    w_px, h_px = x1 - x0 + 1, y1 - y0 + 1
    return {
        "file": Path(path).name,
        "size": [int(width), int(height)],
        "bbox": box,
        "width_px": int(w_px),
        "height_px": int(h_px),
        "width_pct": round(w_px * 100 / width, 1),
        "height_pct": round(h_px * 100 / height, 1),
    }


def in_band(pct, band):
    return None if band is None else bool(band[0] <= pct <= band[1])


def parse_band(raw):
    lo, hi = raw.split(",")
    return float(lo), float(hi)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("action", choices=["measure"])
    ap.add_argument("--files", required=True)
    ap.add_argument("--slot", type=int, choices=(4, 5))
    ap.add_argument("--band-w", help="lo,hi percent of frame width, overrides the slot preset")
    ap.add_argument("--band-h", help="lo,hi percent of frame height, overrides the slot preset")
    ap.add_argument("--aim-w", type=float, help="width the design aims at, percent")
    ap.add_argument("--aim-h", type=float, help="height the design aims at, percent")
    ap.add_argument("--threshold", type=float, default=18)
    ap.add_argument("--share", type=float, default=0.25)
    ap.add_argument("--hud-px", type=int, default=HUD_PX)
    args = ap.parse_args()

    preset = PRESETS[args.slot] if args.slot else {
        "band_w": None, "aim_w": None, "band_h": None, "aim_h": None,
    }
    band_w, band_h = preset["band_w"], preset["band_h"]
    aim_w, aim_h = preset["aim_w"], preset["aim_h"]
    if args.band_w:
        band_w = parse_band(args.band_w)
    if args.band_h:
        band_h = parse_band(args.band_h)
    if args.aim_w is not None:
        aim_w = args.aim_w
    if args.aim_h is not None:
        aim_h = args.aim_h

    failed = False
    for f in args.files.split(","):
        row = measure(f, args.threshold, args.share, args.hud_px)
        if row["bbox"] is None:
            row["check_w"] = "no mask"
            row["check_h"] = "no mask"
            row["pass"] = False
            failed = True
        else:
            row["band_w"] = None if band_w is None else list(band_w)
            row["band_h"] = None if band_h is None else list(band_h)
            row["aim_w"] = aim_w
            row["aim_h"] = aim_h
            row["check_w"] = in_band(row["width_pct"], band_w)
            row["check_h"] = in_band(row["height_pct"], band_h)
            row["pass"] = bool(row["check_w"] is not False and row["check_h"] is not False)
            if not row["pass"]:
                failed = True
        print(json.dumps(row))

    raise SystemExit(1 if failed else 0)


if __name__ == "__main__":
    main()
