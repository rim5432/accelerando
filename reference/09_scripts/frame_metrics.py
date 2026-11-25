"""Per-frame picture metrics, one row per capture frame, on the capture's own clock.

Reads the capture from end to end and writes a CSV: brightness, change from the frame before, the
red beam and its tip, the streak texture of the world, and the state of the three HUD lines.

What each column is:
  f, t            capture frame and seconds from the first frame (t = f / fps)
  lum, lum_world  mean luma of the frame, and of the part below the HUD
  flash           share of pixels above 235 (white flash)
  black           share of world pixels below 10 (black dip)
  diff            mean absolute luma change from the previous frame, whole frame
  diff_world      the same below the HUD
  diff_hud        the same in the HUD strip (y < HUD)
  red_n           pixels of the red mask
  red_cx, red_cy   centroid of the red mask: the middle of the beam
  tip_x, tip_y     brightest knot of the red mask: the beam's glowing head
  beam_x0, beam_y0, beam_x1, beam_y1   bounding box of the red mask
  coh, ori_deg    how line-like the world is (0 dots, 1 parallel streaks) and the streak angle
  obj_n, obj_cx, obj_cy   the device: bright pixels of the world after stars are opened away
  obj_x0, obj_y0, obj_x1, obj_y1            and the box they occupy
  year_n, year_chg   bright pixels in the year line, and the share of them that changed
  title_n, title_chg the same for the title line
  sub_n, sub_chg     the same for the subtitle line

Usage: python -I frame_metrics.py <mp4> <out.csv>
"""
import sys
import cv2
import numpy as np

mp4, out = sys.argv[1], sys.argv[2]

HUD = 215                       # the HUD and the watermark live above this row
YEAR, TITLE, SUB = (70, 128), (132, 172), (174, 210)   # settled HUD lines, as (y0, y1)
TEXT = 140                      # luma above which a HUD pixel counts as text
CELL = 4                        # streak coherence is averaged over a CELL x CELL grid


def region(gray, band):
    return gray[band[0]:band[1]]


def line_state(gray, band, prev):
    """Bright-pixel count in a HUD line, and how much the line changed from the frame before."""
    m = region(gray, band) > TEXT
    n = int(m.sum())
    chg = float(np.mean(m != prev)) if prev is not None else 0.0
    return n, chg, m


cap = cv2.VideoCapture(mp4)
fps = cap.get(cv2.CAP_PROP_FPS)
rows = []
prev_gray = None
prev = {}
f = 0
while True:
    ok, bgr = cap.read()
    if not ok:
        break
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    b, g, r = (bgr[:, :, i].astype(np.int16) for i in range(3))
    fl = int((gray > 235).sum()) / gray.size
    bl = int((gray[HUD:] < 10).sum()) / gray[HUD:].size
    if prev_gray is None:
        d = dw = dh = 0.0
    else:
        dd = np.abs(gray.astype(np.int16) - prev_gray)
        d, dh = float(dd.mean()) / 255, float(dd[:HUD].mean()) / 255
        dw = float(dd[HUD:].mean()) / 255

    # --- the beam
    mask = (r > 140) & (r - g > 70) & (r - b > 70)
    red_n = int(mask.sum())
    if red_n >= 15:
        ys, xs = np.nonzero(mask)
        red_cx, red_cy = xs.mean(), ys.mean()
        knot = cv2.boxFilter((mask * (r / 255.0) ** 2).astype(np.float32), -1, (21, 21))
        tip_y, tip_x = np.unravel_index(int(knot.argmax()), knot.shape)
        box = (xs.min(), ys.min(), xs.max(), ys.max())
    else:
        red_cx = red_cy = tip_x = tip_y = -1
        box = (-1, -1, -1, -1)

    # --- streak texture of the world
    small = cv2.resize(gray[HUD:], None, fx=0.5, fy=0.5, interpolation=cv2.INTER_AREA)
    gx = cv2.Sobel(small, cv2.CV_32F, 1, 0), cv2.Sobel(small, cv2.CV_32F, 0, 1)
    mag = np.hypot(*gx)
    sel = mag > 60
    if sel.sum() > 50:
        jxx, jyy, jxy = float((gx[0][sel] ** 2).sum()), float((gx[1][sel] ** 2).sum()), float((gx[0][sel] * gx[1][sel]).sum())
        coh = ((jxx - jyy) ** 2 + 4 * jxy * jxy) ** 0.5 / (jxx + jyy)
        ori = (np.degrees(np.arctan2(2 * jxy, jxx - jyy)) / 2 + 90.0) % 180.0
    else:
        coh = ori = 0.0

    # --- the device: everything bright below the HUD once single stars are opened away
    obj = cv2.morphologyEx((gray[HUD:] > 70).astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    obj_n = int(obj.sum())
    if obj_n:
        oy, ox = np.nonzero(obj)
        obj_cx, obj_cy, obj_box = ox.mean(), oy.mean() + HUD, (ox.min(), oy.min() + HUD, ox.max(), oy.max() + HUD)
    else:
        obj_cx = obj_cy = -1
        obj_box = (-1, -1, -1, -1)

    # --- HUD lines
    st = {}
    for name, band in (("year", YEAR), ("title", TITLE), ("sub", SUB)):
        n, chg, m = line_state(gray, band, prev.get(name))
        st[name] = (n, chg)
        prev[name] = m

    rows.append([f, round(f / fps, 4), round(float(gray.mean()), 1), round(float(gray[HUD:].mean()), 1),
                 round(fl, 4), round(bl, 4), round(d, 4), round(dw, 4), round(dh, 4),
                 red_n, round(red_cx, 1), round(red_cy, 1), int(tip_x), int(tip_y), *box,
                 round(coh, 3), round(ori, 1),
                 obj_n, round(float(obj_cx), 1), round(float(obj_cy), 1), *obj_box,
                 st["year"][0], round(st["year"][1], 3), st["title"][0], round(st["title"][1], 3),
                 st["sub"][0], round(st["sub"][1], 3)])
    prev_gray = gray.astype(np.int16)
    f += 1
cap.release()

head = ("f,t,lum,lum_world,flash,black,diff,diff_world,diff_hud,red_n,red_cx,red_cy,tip_x,tip_y,"
        "beam_x0,beam_y0,beam_x1,beam_y1,coh,ori_deg,"
        "obj_n,obj_cx,obj_cy,obj_x0,obj_y0,obj_x1,obj_y1,"
        "year_n,year_chg,title_n,title_chg,sub_n,sub_chg")
with open(out, "w", encoding="utf-8", newline="") as fh:
    fh.write(head + "\n")
    for r_ in rows:
        fh.write(",".join(str(v) for v in r_) + "\n")
print(f"{len(rows)} frames at {fps:g} fps -> {out}")
