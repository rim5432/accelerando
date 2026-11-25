"""The star dots' own drift, per frame, inside the gaps between devices, and across the loop's seam.

Phase correlation of consecutive frames on the world (the rows below the HUD) after a high-pass, so
that small bright points and their streaks dominate rather than the HUD or large soft shapes. It
tells a real camera move, where the dots themselves drift, from a warp between scenes, where the
dots hold still and a layer of streaks is drawn over them.

  python -I star_drift.py <mp4> <out.csv>

One row per window of WINDOWS, and one per pair at the two ends of the film:

  name         the window
  f0, f1, t0, t1   its frames and seconds; for a pair, the two frames compared
  n            frame pairs measured
  dx, dy       median shift of the dots per frame, capture pixels (positive: content moves right /
               down on screen)
  dx_pxs, dy_pxs   the same in pixels per second
  response     the phase correlation's response (0 to 1): how well the pair matched
  mad, mad_p10, mad_p90   mean absolute luma change of the world between the frames compared:
                          its median over the window, and the band that holds eight pairs in ten

The seam rows compare the film's last frames with its first: a clean loop keeps the shift and the
change of the seam pair inside the band of the ordinary pairs on either side of it.
"""
import csv
import sys
import cv2
import numpy as np

mp4, out = sys.argv[1], sys.argv[2]

Y0 = 230  # the world begins below the HUD
FPS = 30.0
HEAD, TAIL = 76, 9   # frames kept at each end for the seam: 0..75, and the last nine
WINDOWS = [
    ('Rewind>Perceptron', 107, 120), ('Perceptron>DeepBlue fan', 197, 214),
    ('DeepBlue>AlexNet', 300, 307), ('AlexNet>AlphaGo rain', 357, 371),
    ('AlphaGo>Transformer', 471, 492), ('Rise past dome', 534, 555), ('GPT-3 column', 564, 600),
    ('GPT-3>ChatGPT', 600, 621), ('Panel leaves', 733, 744), ('ChatGPT>Compute after', 749, 759),
    ('Compute>AlphaFold', 888, 897), ('AlphaFold>Reasoning', 1020, 1033),
    ('Reasoning>IMO', 1212, 1230), ('IMO>SelfBuild', 1413, 1428), ('Fall to black', 1940, 1950),
    ('Loop landing', 2712, 2738),
]


def prep(img):
    """The world's luma, and its high-pass: what is small and bright."""
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.float32)[Y0:]
    return g - cv2.GaussianBlur(g, (0, 0), 6), g


def pair(a_hp, a_g, b_hp, b_g):
    (sx, sy), r = cv2.phaseCorrelate(a_hp - a_hp.mean(), b_hp - b_hp.mean())
    return sx, sy, r, float(np.abs(b_g - a_g).mean())


def row(name, f0, f1, v):
    v = np.atleast_2d(np.asarray(v, dtype=float))
    sx, sy, r, mad = v[:, 0], v[:, 1], v[:, 2], v[:, 3]
    p10, p90 = np.percentile(mad, [10, 90]) if len(mad) > 1 else (mad[0], mad[0])
    return dict(name=name, f0=f0, f1=f1, t0=round(f0 / FPS, 3), t1=round(f1 / FPS, 3), n=len(v),
                dx=round(float(np.median(sx)), 2), dy=round(float(np.median(sy)), 2),
                dx_pxs=round(FPS * float(np.median(sx)), 1), dy_pxs=round(FPS * float(np.median(sy)), 1),
                response=round(float(np.median(r)), 3), mad=round(float(np.median(mad)), 1),
                mad_p10=round(float(p10), 1), mad_p90=round(float(p90), 1))


cap = cv2.VideoCapture(mp4)
last = max(b for _, a, b in WINDOWS)
res = {n: [] for n, a, b in WINDOWS}
head, tail = [], []
prev = None
f = 0
while f <= last:
    ok, img = cap.read()
    if not ok:
        break
    cur = prep(img)
    if f < HEAD:
        head.append((f,) + cur)
    if f > last - TAIL:
        tail.append((f,) + cur)
    if prev is not None:
        for name, a, b in WINDOWS:
            if a <= f <= b:   # the pair f-1 -> f, as the window was first read
                res[name].append(pair(prev[0], prev[1], cur[0], cur[1]))
    prev = cur
    f += 1
cap.release()

rows = [row(name, a, b, res[name]) for name, a, b in WINDOWS if res[name]]
rows.append(row('Opening adjacent pairs', head[0][0], head[-1][0],
                [pair(head[i][1], head[i][2], head[i + 1][1], head[i + 1][2]) for i in range(len(head) - 1)]))
for i in range(1, len(tail)):
    rows.append(row('Tail pair', tail[i - 1][0], tail[i][0], pair(tail[i - 1][1], tail[i - 1][2], tail[i][1], tail[i][2])))
rows.append(row('Seam: last frame to first', tail[-1][0], head[0][0], pair(tail[-1][1], tail[-1][2], head[0][1], head[0][2])))
for i in range(1, 7):
    rows.append(row('Head pair', head[i - 1][0], head[i][0], pair(head[i - 1][1], head[i - 1][2], head[i][1], head[i][2])))

with open(out, 'w', newline='') as fh:
    w = csv.DictWriter(fh, fieldnames=list(rows[0]))
    w.writeheader()
    w.writerows(rows)
print(f'{len(rows)} rows -> {out}')
