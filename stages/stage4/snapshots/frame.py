"""Stage 4's pictures, read by machine: a sheet of the frames of one line, and the numbers a still owes.

  python stages/stage4/snapshots/frame.py sheet --out <jpg> --files a.png,b.png --labels "f496","f522" [--cols 4] [--scale 0.25]
  python stages/stage4/snapshots/frame.py measure --files a.png[,b.png] [--threshold 24]
  python stages/stage4/snapshots/frame.py blur --src a.png --dst b.jpg --radius 24
  python stages/stage4/snapshots/frame.py diff --a x.png --b y.png

`measure` prints one JSON line a file: the frame's size, the bbox of everything above the void's
threshold, that bbox as a share of the frame's width and height, and the median and mean luma.
`diff` prints the largest channel difference between two same-sized frames and the count of pixels
that differ at all — the seek test's reading. `sheet` tiles the frames in order, each labelled.

The frames a probe keeps stay under `runtime/snapshots/` of this stage; every one of them is
named by a row of `runtime/log.md` (`tools/stage_check.py` · T).
"""
import argparse
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

VOID = (6, 7, 11)


def read(path):
    return np.asarray(Image.open(path).convert("RGB"), dtype=np.int16)


def measure(path, threshold, share):
    rgb = read(path)
    luma = rgb.mean(axis=2)
    lit = luma > threshold
    height, width = luma.shape

    def box(mask):
        rows = np.where(mask.any(axis=1))[0]
        cols = np.where(mask.any(axis=0))[0]
        if not rows.size:
            return None
        return [int(cols[0]), int(rows[0]), int(cols[-1]), int(rows[-1])]

    # The raw box takes every lit pixel, the sky's stars included; the extent takes only the
    # columns and rows the station fills, so a bokeh disc at the frame's rim does not set the
    # station's width. The cut is `share` of the profile's 99th percentile, at least six pixels.
    cols, rows = lit.sum(axis=0), lit.sum(axis=1)
    cut_x = max(6, int(share * np.percentile(cols, 99)))
    cut_y = max(6, int(share * np.percentile(rows, 99)))
    extent = box(np.repeat((cols >= cut_x)[None, :], height, 0)) if lit.any() else None
    if extent is None:
        pass
    else:
        dense_rows = np.where(rows >= cut_y)[0]
        if dense_rows.size:
            extent[1], extent[3] = int(dense_rows[0]), int(dense_rows[-1])
    bbox = box(lit)
    return {
        "file": Path(path).name,
        "width": width,
        "height": height,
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


def label_height(size):
    return max(22, int(size[1] * 0.03))


def sheet(files, labels, out, cols, scale, gap):
    images = [Image.open(f).convert("RGB") for f in files]
    cell = (int(images[0].width * scale), int(images[0].height * scale))
    lab = label_height(cell)
    font = ImageFont.load_default(size=max(12, int(lab * 0.55)))
    rows = (len(images) + cols - 1) // cols
    canvas = Image.new(
        "RGB",
        (cols * (cell[0] + gap) - gap, rows * (cell[1] + lab + gap) - gap),
        VOID,
    )
    draw = ImageDraw.Draw(canvas)
    for i, (image, text) in enumerate(zip(images, labels)):
        x = (i % cols) * (cell[0] + gap)
        y = (i // cols) * (cell[1] + lab + gap)
        canvas.paste(image.resize(cell), (x, y))
        draw.text((x, y + cell[1] + 4), text, fill=(172, 177, 187), font=font)
    canvas.save(out, quality=92, subsampling=0)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("action", choices=["sheet", "measure", "blur", "diff"])
    ap.add_argument("--files")
    ap.add_argument("--labels")
    ap.add_argument("--out")
    ap.add_argument("--cols", type=int, default=4)
    ap.add_argument("--scale", type=float, default=0.25)
    ap.add_argument("--gap", type=int, default=8)
    ap.add_argument("--threshold", type=float, default=96)
    ap.add_argument("--share", type=float, default=0.25)
    ap.add_argument("--src")
    ap.add_argument("--dst")
    ap.add_argument("--radius", type=float, default=24)
    ap.add_argument("--a")
    ap.add_argument("--b")
    args = ap.parse_args()

    if args.action == "sheet":
        files = args.files.split(",")
        labels = args.labels.split(",") if args.labels else [Path(f).stem for f in files]
        if len(labels) != len(files):
            raise SystemExit("one label to a frame")
        sheet(files, labels, args.out, args.cols, args.scale, args.gap)
        print(f"sheet: {args.out} · {len(files)} frames · {args.cols} cols")
    elif args.action == "measure":
        for f in args.files.split(","):
            print(json.dumps(measure(f, args.threshold, args.share)))
    elif args.action == "blur":
        from PIL import ImageFilter

        image = Image.open(args.src).convert("RGB")
        image.filter(ImageFilter.GaussianBlur(args.radius)).save(
            args.dst, quality=92, subsampling=0
        )
        print(f"blur: {args.dst} · radius {args.radius} px")
    elif args.action == "diff":
        a, b = read(args.a), read(args.b)
        if a.shape != b.shape:
            raise SystemExit(f"different sizes: {a.shape} · {b.shape}")
        d = np.abs(a - b).max(axis=2)
        print(
            json.dumps(
                {
                    "a": Path(args.a).name,
                    "b": Path(args.b).name,
                    "max_channel_difference": int(np.abs(a - b).max()),
                    "pixels_differing": int((d > 0).sum()),
                    "pixels_over_2": int((d > 2).sum()),
                    "size": [int(a.shape[1]), int(a.shape[0])],
                }
            )
        )


if __name__ == "__main__":
    main()
