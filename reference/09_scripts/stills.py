"""Exact-frame stills, tiled and labelled: the instrument for reading a moment of the film.

Decodes the capture in order and lays the frames asked for on a grid. Every tile is labelled with
its capture frame and its time, so a still can be quoted without any clock conversion.

  python -I stills.py <mp4> <out.jpg> --from F0 --step S --count N
                 [--cols 6] [--scale 0.5] [--crop x0,y0,x1,y1]

--from / --step / --count   frames F0, F0 + S, ... N of them
--scale                     tile scale; 0.5 gives 240 x 426 tiles
--crop                      a region of the frame, in capture pixels, shown at native size

The same frame list can be read from a file (one frame number per line) with --list <file>.
"""
import argparse
import cv2
import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument("mp4")
ap.add_argument("out")
ap.add_argument("--from", dest="f0", type=int)
ap.add_argument("--step", type=int, default=30)
ap.add_argument("--count", type=int, default=12)
ap.add_argument("--list")
ap.add_argument("--cols", type=int, default=6)
ap.add_argument("--scale", type=float, default=0.5)
ap.add_argument("--crop")
a = ap.parse_args()

frames = sorted({int(x) for x in open(a.list).read().split()}) if a.list else list(range(a.f0, a.f0 + a.step * a.count, a.step))
fps = 30.0
want = set(frames)
tiles = {}
cap = cv2.VideoCapture(a.mp4)
f = 0
while want:
    ok, img = cap.read()
    if not ok:
        break
    if f in want:
        if a.crop:
            x0, y0, x1, y1 = (int(v) for v in a.crop.split(","))
            img = img[y0:y1, x0:x1]
        if a.scale != 1.0:
            img = cv2.resize(img, None, fx=a.scale, fy=a.scale, interpolation=cv2.INTER_AREA)
        cv2.rectangle(img, (0, 0), (92, 15), (0, 0, 0), -1)
        cv2.putText(img, f"f{f} {f / fps:.2f}s", (3, 11), cv2.FONT_HERSHEY_SIMPLEX, 0.36, (0, 255, 255), 1, cv2.LINE_AA)
        tiles[f] = img
        want.discard(f)
    f += 1
cap.release()

ts = [tiles[k] for k in frames if k in tiles]
h, w = ts[0].shape[:2]
cols = a.cols
rows = (len(ts) + cols - 1) // cols
sheet = np.zeros((rows * h, cols * w, 3), np.uint8)
for i, im in enumerate(ts):
    sheet[(i // cols) * h:(i // cols + 1) * h, (i % cols) * w:(i % cols + 1) * w] = im
cv2.imwrite(a.out, sheet, [cv2.IMWRITE_JPEG_QUALITY, 86])
print(a.out, sheet.shape[1], "x", sheet.shape[0], len(ts), "tiles")
