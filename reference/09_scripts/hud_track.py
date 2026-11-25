"""The HUD, frame by frame: where each line sits, how much of it is on screen, and what the year reads.

The HUD is screen-space text in three lines. This instrument reads all three from every capture
frame and classifies the year's glyphs, so the odometer's roll can be read as a string per frame
instead of being guessed from stills.

  python -I hud_track.py <mp4> <out_dir>

Writes <out_dir>/hud.csv, one row per capture frame:
  f, t
  year            the year the odometer shows once every glyph is recognised; "?" while a reel is
                  turning, the world behind is too bright to trust, or nothing is there
  year_score      worst glyph match of the row (1.0 is exact)
  year_x0, year_y0, year_x1, year_y1    ink box of the year line, capture pixels
  year_ink        its bright pixels
  year_chg        share of the line's box that changed from the frame before
  title_x0 .. sub_chg                    the same measures for the title and the subtitle line
  low_y0, low_y1, low_x0, low_x1         the year line while it sits below its settled place
                                          (searched down to y 330, reported for the first 130 frames)

How the year is read. Settled, the year is one row of equally pitched cells centred on the frame:
17 px cells at a 22.3 px pitch, digits 28 px tall (measured on clean frames, see PITCH, CELL_W,
ROWS). Every cell of a 4-, 7- or 10-glyph string is compared with one template per glyph, cut
from frames whose year 02_ocr/ocr_text.csv had already read. A reel that is still turning matches
nothing, which is the "?".

Ink is what stands bright against its neighbourhood (a white top-hat), so the measures survive
the bright scenes where the HUD sits on sky.
"""
import os
import re
import sys
import cv2
import numpy as np

mp4, out_dir = sys.argv[1], sys.argv[2]

FPS = 30.0
YEAR, TITLE, SUB = (70, 128), (132, 172), (174, 210)     # settled HUD lines, (y0, y1)
LOW = (130, 330)                                         # below the settled year, for the opening
X0, X1 = 40, 440                                         # across the frame, clear of the watermark
INK = 55                                                 # top-hat response that counts as ink
GAP = 4                                                  # columns of empty space between glyphs
TRUST = 0.6                                              # glyph match below which the year is not read
DATE = re.compile(r"^\d{4}(\.\d{2}(\.\d{2})?)?$")
CENTRE, PITCH, CELL_W = 240.0, 22.3, 17                  # the year row's layout, capture pixels
ROWS = (90, 123)                                         # digits stand in rows 93-120
NORM = (20, 28)                                          # a glyph is compared at this size
KERNEL = cv2.getStructuringElement(cv2.MORPH_RECT, (25, 25))
# settled years already read by OCR, with a frame in the middle of their settled run: the glyph
# templates. Each glyph needs only one frame; together they cover 0-9 and the point.
FRAME_OF = {"1958": 150, "1997": 250, "2012": 330, "2016": 460, "2017": 530, "2022.11": 680,
            "2023.08": 811, "2024.10": 950, "2025.01": 1100, "2025.07": 1300, "2026.02": 1435,
            "2026.03": 1470, "2026.04": 1550, "2026.06": 1670, "2026.09": 2050,
            "2026.09.27": 2430}


def cells(n, dx=0):
    """Left edges of the n cells of a centred year string, shifted by dx."""
    left = CENTRE - (CELL_W + (n - 1) * PITCH) / 2 + dx
    return [int(round(left + k * PITCH)) for k in range(n)]


def glyph(gray, x):
    """One cell of the year row, at comparison size."""
    return cv2.resize(gray[ROWS[0]:ROWS[1], x:x + CELL_W].astype(np.float32), NORM,
                      interpolation=cv2.INTER_AREA).ravel()


def ncc(a, b):
    a, b = a - a.mean(), b - b.mean()
    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b) + 1e-6))


def groups(idx, gap):
    """Split a sorted index into runs, allowing small gaps inside a run."""
    out, a, prev = [], 0, None
    for i in idx:
        if prev is not None and i - prev > gap:
            out.append((a, prev + 1))
            a = i
        prev = i
    if prev is not None:
        out.append((a, prev + 1))
    return out


def line_ink(gray, band):
    """Ink of the tallest run of inked rows in a band, that run's first row, and its height."""
    ink = cv2.morphologyEx(gray[band[0]:band[1], X0:X1], cv2.MORPH_TOPHAT, KERNEL) > INK
    rows = np.nonzero(ink.sum(axis=1) >= 4)[0]
    if len(rows) == 0:
        return ink, band[0], 0
    y0, y1 = max(groups(rows, 2), key=lambda g: g[1] - g[0])
    return ink[y0:y1], y0 + band[0], y1 - y0


def box_of(ink):
    xs = np.nonzero(ink.any(axis=0))[0]
    return (int(xs[0]) + X0, -1, int(xs[-1]) + X0 + 1, -1) if len(xs) else (-1, -1, -1, -1)


def change(ink, prev):
    """Share of the inked area of two frames that differs."""
    if prev is None:
        return 0.0
    h = max(ink.shape[0], prev.shape[0])
    a = np.zeros((h, ink.shape[1]), bool)
    b = np.zeros((h, prev.shape[1]), bool)
    a[:ink.shape[0]] = ink
    b[:prev.shape[0]] = prev
    both = a | b
    return float((a ^ b).sum()) / float(both.sum()) if both.any() else 0.0


# --- pass 1: glyph templates from frames with a settled year
cut = {}
cap = cv2.VideoCapture(mp4)
f = 0
while len(cut) < len(FRAME_OF):
    ok, bgr = cap.read()
    if not ok:
        break
    for s, fr in FRAME_OF.items():
        if fr == f:
            cut[s] = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    f += 1
cap.release()


def templates(skip):
    """Mean glyph per character, from every labelled frame but the one named in skip."""
    tpl = {}
    for s, g in cut.items():
        if s != skip:
            for ch, x in zip(s, cells(len(s))):
                tpl.setdefault(ch, []).append(glyph(g, x))
    return {ch: np.mean(v, axis=0) for ch, v in tpl.items()}


TPL = templates(None)
print("templates:", "".join(sorted(TPL)))


def read_year(gray, tpl):
    """Best-centred 4-, 7- or 10-glyph reading: the string, its worst and mean glyph match, its box."""
    best = ("", 0.0, 0.0, (-1, -1, -1, -1))
    for n in (4, 7, 10):
        for dx in (-2, -1, 0, 1, 2):
            xs = cells(n, dx)
            text, worst, total = "", 1.0, 0.0
            for x in xs:
                g = glyph(gray, x)
                ch, s = max(((c, ncc(g, t)) for c, t in tpl.items()), key=lambda z: z[1])
                text, worst, total = text + ch, min(worst, s), total + s
            if total / n > best[2]:
                best = (text, worst, total / n, (xs[0], ROWS[0], xs[-1] + CELL_W, ROWS[1]))
    return best


# check each labelled frame against templates cut without it
for s, g in cut.items():
    text, worst, mean, _ = read_year(g, templates(s))
    print(f"  check {s:>10} -> {text:>10} worst {worst:.2f} mean {mean:.2f}",
          "" if text == s else "  <- MISMATCH")


# --- pass 2: every frame
rows = []
prev = {}
cap = cv2.VideoCapture(mp4)
f = 0
while True:
    ok, bgr = cap.read()
    if not ok:
        break
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    dark = float(gray[215:].mean()) < 120
    r = [f, round(f / FPS, 4)]
    for name, band in (("year", YEAR), ("title", TITLE), ("sub", SUB)):
        ink, y0, h = line_ink(gray, band)
        x0, _, x1, _ = box_of(ink)
        n, chg = int(ink.sum()), round(change(ink, prev.get(name)), 3)
        prev[name] = ink
        if name == "year":
            text, worst, mean, (tx0, ty0, tx1, ty1) = read_year(gray, TPL)
            if not (dark and DATE.match(text) and worst >= TRUST):
                text = "?" * len(text)
            r += [text, round(worst, 2), tx0, y0 if h else -1, tx1, y0 + h if h else -1, n, chg]
        else:
            r += [x0, y0 if h else -1, x1, y0 + h if h else -1, n, chg]
    if f < 130:
        ink, y0, h = line_ink(gray, LOW)
        x0, _, x1, _ = box_of(ink)
        r += [y0 if h else -1, y0 + h if h else -1, x0, x1]
    else:
        r += [-1, -1, -1, -1]
    rows.append(r)
    f += 1
cap.release()

os.makedirs(out_dir, exist_ok=True)
head = ("f,t,year,year_score,year_x0,year_y0,year_x1,year_y1,year_ink,year_chg,"
        "title_x0,title_y0,title_x1,title_y1,title_ink,title_chg,sub_x0,sub_y0,sub_x1,sub_y1,sub_ink,sub_chg,"
        "low_y0,low_y1,low_x0,low_x1")
with open(os.path.join(out_dir, "hud.csv"), "w", encoding="utf-8", newline="") as fh:
    fh.write(head + "\n")
    for r_ in rows:
        fh.write(",".join(str(v) for v in r_) + "\n")
print(f"{len(rows)} frames -> {os.path.join(out_dir, 'hud.csv')}")
