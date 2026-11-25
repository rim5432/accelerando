"""Which fonts could have made the film's type: each sample from the capture, set beside candidates.

  python -I font_match.py <mp4> <out_dir>

Two kinds of sample:

  cells   the year's glyphs, one at a time. The year is a row of equally pitched cells (the layout
          hud_track.py measures), so every digit is cut from a frame whose year is known and
          compared alone: a glyph match that no letter-spacing can spoil. Each candidate is also
          reported with its pitch-to-height ratio, to be set against the film's 0.80.
  text    a line of the film, compared whole: the title, the subtitle, a paper title. A candidate's
          score is the best correlation between the two, blurred (sigma 1.2 px) so that stroke
          weight counts for less than letter shape, over a +-2 px shift.

Blur is why a score is a shape match, not a pixel match: it separates families (a dotted zero, a
serif foot, a flat-topped three), and it does not separate weights.

Candidates are whatever this machine has: the DejaVu, STIX and Computer Modern faces that ship
with matplotlib, and the fonts in the Windows font folder. A candidate that is missing is skipped
and named in the output, so a score table never silently omits a font.

Writes <out_dir>/type_match.png (each sample above its candidates, with their scores) and
<out_dir>/type_match.csv (sample, candidate, size_px, score).
"""
import os
import sys
import cv2
import numpy as np
import matplotlib
from PIL import Image, ImageDraw, ImageFont

mp4, out_dir = sys.argv[1], sys.argv[2]

MPL = os.path.join(os.path.dirname(matplotlib.__file__), "mpl-data", "fonts", "ttf")
WIN = os.path.join(os.environ.get("WINDIR", r"C:\Windows"), "Fonts")
USER_FONTS = os.path.join(os.environ.get("LOCALAPPDATA", ""), r"Microsoft\Windows\Fonts")


def f(name, axes=None, index=0):
    """A candidate: (label, path, variation axes or None, face index in a collection)."""
    root = MPL if name.startswith(("DejaVu", "STIX", "cm")) else WIN
    path = name if os.path.isabs(name) else os.path.join(root, name)
    return (os.path.basename(path).rsplit(".", 1)[0] + (f" wght={axes[0]}" if axes else ""), path, axes, index)


MONO = [f("DejaVuSansMono.ttf"), f("DejaVuSansMono-Bold.ttf"), f("DejaVuSans.ttf"), f("DejaVuSans-Bold.ttf"),
        f("consola.ttf"), f("consolab.ttf"), f("cour.ttf"), f("courbd.ttf"),
        f(os.path.join(USER_FONTS, "UbuntuMono[wght].ttf"), [400]), f("cmtt10.ttf")]
SANS = [f("NotoSansSC-VF.ttf", [300]), f("NotoSansSC-VF.ttf", [400]), f("Noto Sans SC Medium (TrueType).otf"),
        f("msyhl.ttc"), f("msyh.ttc"), f("Dengl.ttf"), f("Deng.ttf"), f("SourceHanSansJP-Normal.otf"),
        f("DejaVuSans.ttf"), f("segoeuil.ttf")]
SERIF_ITALIC = [f("DejaVuSerif-Italic.ttf"), f("DejaVuSerif-BoldItalic.ttf"), f("timesi.ttf"), f("timesbi.ttf"),
                f("georgiai.ttf"), f("georgiaz.ttf"), f("trebucbi.ttf"), f("cambriai.ttf"), f("STIXGeneralItalic.ttf")]

CENTRE, PITCH, CELL_W = 240.0, 22.3, 17      # the year row's layout, capture pixels (hud_track.py)
ROWS = (90, 123)                            # digits stand in rows 93-120
# frame, year it shows: together the frames carry every digit and the point, on a dark background
YEARS = {150: "1958", 950: "2024.10", 1470: "2026.03", 1550: "2026.04", 2400: "2026.09.27"}
# frame, box (x0, y0, x1, y1), text, candidates, (smallest, largest) pixel size
TEXTS = [
    ("title Transformer", 530, (150, 136, 330, 172), "Transformer", SANS, (20, 32)),
    ("title AlphaFold", 950, (150, 136, 330, 172), "AlphaFold", SANS, (20, 32)),
    ("title 深蓝", 230, (200, 136, 280, 172), "深蓝", SANS, (18, 30)),
    ("subtitle 计算机首次击败国际象棋世界冠军", 230, (100, 176, 380, 206), "计算机首次击败国际象棋世界冠军", SANS, (12, 22)),
    ("paper title Attention Is All You Need", 540, (40, 625, 340, 665), "Attention Is All You Need", SERIF_ITALIC, (14, 28)),
]


def cells(n):
    """Left edges of the n cells of a centred year string."""
    left = CENTRE - (CELL_W + (n - 1) * PITCH) / 2
    return [int(round(left + k * PITCH)) for k in range(n)]


want = set(YEARS) | {s[1] for s in TEXTS}
cap = cv2.VideoCapture(mp4)
got = {}
i = 0
while want:
    ok, img = cap.read()
    if not ok:
        break
    if i in want:
        got[i] = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        want.discard(i)
    i += 1
cap.release()


def ink(gray):
    """How far each pixel stands above its neighbourhood, 0..1: the text without its background."""
    top = cv2.morphologyEx(gray, cv2.MORPH_TOPHAT, cv2.getStructuringElement(cv2.MORPH_RECT, (15, 15)))
    return np.clip(cv2.GaussianBlur(top.astype(np.float32) / 160.0, (0, 0), 1.2), 0, 1)


def speck_free(gray):
    """Top-hat ink without specks shorter than 10 px: stars are not type."""
    top = cv2.morphologyEx(gray, cv2.MORPH_TOPHAT, cv2.getStructuringElement(cv2.MORPH_RECT, (15, 15)))
    keep = np.zeros(top.shape, bool)
    n, lab, stats, _ = cv2.connectedComponentsWithStats((top > 60).astype(np.uint8))
    for k in range(1, n):
        if stats[k, cv2.CC_STAT_HEIGHT] >= 10:
            keep |= lab == k
    top[~keep] = 0
    return np.clip(cv2.GaussianBlur(top.astype(np.float32) / 160.0, (0, 0), 1.2), 0, 1)


def trimmed(a):
    """An ink image cut to its ink."""
    ys, xs = np.nonzero(a > 0.25)
    return a[ys.min():ys.max() + 1, xs.min():xs.max() + 1]


def ncc(a, b):
    a, b = a - a.mean(), b - b.mean()
    return float((a * b).sum() / (np.linalg.norm(a) * np.linalg.norm(b) + 1e-6))


def best_shift(film, ren):
    """Correlation of two same-sized ink images over +-2 px shifts."""
    h, w = film.shape
    pad = np.pad(ren, 2)
    return max(ncc(film, pad[2 + dy:2 + dy + h, 2 + dx:2 + dx + w]) for dy in range(-2, 3) for dx in range(-2, 3))


def load(cand, size):
    label, path, axes, index = cand
    font = ImageFont.truetype(path, size, index=index)
    if axes:
        try:
            font.set_variation_by_axes(axes)
        except Exception:
            pass
    return font


def render(font, text, room):
    im = Image.new("L", (room, room), 0)
    ImageDraw.Draw(im).text((room // 2, room // 2), text, font=font, fill=255, anchor="mm")
    return np.asarray(im, np.float32) / 255.0


rows, panels, missing = [], [], []


def panel(name, frame, film, results, k=4):
    """One sample's strip: the film, then its candidates, best first."""
    fh, fw = film.shape
    tiles = [cv2.copyMakeBorder(cv2.cvtColor(cv2.resize((film * 255).astype(np.uint8), (fw * k, fh * k), interpolation=cv2.INTER_NEAREST), cv2.COLOR_GRAY2BGR),
                                26, 4, 4, 4, cv2.BORDER_CONSTANT, value=(60, 60, 60))]
    cv2.putText(tiles[0], f"FILM f{frame} {name}", (6, 16), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 1, cv2.LINE_AA)
    for s, label, size, img in results[:6]:
        im = cv2.resize((img * 255).astype(np.uint8), (fw * k, fh * k), interpolation=cv2.INTER_NEAREST)
        im = cv2.copyMakeBorder(cv2.cvtColor(im, cv2.COLOR_GRAY2BGR), 18, 4, 4, 4, cv2.BORDER_CONSTANT, value=(40, 40, 40))
        cv2.putText(im, f"{label} {size}px  {s:.2f}", (6, 13), cv2.FONT_HERSHEY_SIMPLEX, 0.42, (0, 255, 255), 1, cv2.LINE_AA)
        tiles.append(im)
    panels.append(np.vstack(tiles))


# --- the year's glyphs, one at a time
film_glyphs = {}                         # character -> (frame, ink image of its cell)
for frame, year in YEARS.items():
    gray = got[frame]
    for ch, x in zip(year, cells(len(year))):
        cell = ink(gray[ROWS[0]:ROWS[1], x - 1:x + CELL_W + 1])      # a cell is 19 px wide: no star is looked for
        if ch not in film_glyphs and (cell > 0.25).any():
            film_glyphs[ch] = (frame, trimmed(cell))
mono_results = []
for cand in MONO:
    if not os.path.exists(cand[1]):
        missing.append(cand[0])
        continue
    probe = load(cand, 100)
    pitch, cap_h = probe.getlength("0"), probe.getbbox("0")[3] - probe.getbbox("0")[1]
    scores = []
    for ch, (frame, fg) in sorted(film_glyphs.items()):
        best = (-1.0, None, None)
        for size in range(14, 46):
            g = trimmed(render(load(cand, size), ch, 120))
            h, w = max(fg.shape[0], g.shape[0]), max(fg.shape[1], g.shape[1])
            if abs(g.shape[0] - fg.shape[0]) > 2 or g.shape[1] > fg.shape[1] + 6:
                continue                      # a size whose glyph stands off the film's is not in the running
            a, b = np.zeros((h, w), np.float32), np.zeros((h, w), np.float32)
            a[:fg.shape[0], :fg.shape[1]], b[:g.shape[0], :g.shape[1]] = fg, g
            s = best_shift(a, b)
            if s > best[0]:
                best = (s, size, g)
        if best[1] is not None:
            scores.append((ch, best))
    if scores:
        mean = float(np.mean([b[0] for _, b in scores]))
        mono_results.append((mean, cand[0], round(pitch / cap_h, 3), scores))
mono_results.sort(reverse=True)
film_pitch_ratio = PITCH / 28.0
for mean, label, ratio, scores in mono_results:
    rows.append(("year glyphs", label, "various", round(mean, 3)))
    print(f"year glyphs: {label:<28} mean {mean:.3f}   pitch/height {ratio:.3f} (film {film_pitch_ratio:.3f})   "
          + " ".join(f"{ch}:{s:.2f}" for ch, (s, _, _) in scores))
for ch, (frame, fg) in sorted(film_glyphs.items()):
    per_glyph = [(s, label, size, g) for _, label, _, scores in mono_results for c, (s, size, g) in scores if c == ch]
    per_glyph.sort(key=lambda z: -z[0])
    panel(f"glyph '{ch}'", frame, fg, per_glyph[:6], k=6)

# --- whole lines
for name, frame, box, text, cands, (smin, smax) in TEXTS:
    x0, y0, x1, y1 = box
    ink_img = speck_free(got[frame][y0:y1, x0:x1])
    if not (ink_img > 0.25).any():
        print(f"{name}: no ink found in the box - check the box")
        continue
    film = trimmed(ink_img)
    fh, fw = film.shape
    if min(fh, fw) < 4:
        print(f"{name}: only a {fw}x{fh} patch of ink - check the box")
        continue
    results = []
    for cand in cands:
        if not os.path.exists(cand[1]):
            missing.append(cand[0])
            continue
        best = (-1.0, None, None)
        for size in range(smin, smax + 1):
            g = trimmed(render(load(cand, size), text, fw + 160))
            h, w = max(fh, g.shape[0]), max(fw, g.shape[1])
            if abs(g.shape[0] - fh) > 3 or g.shape[1] < fw:
                continue
            a, b = np.zeros((h, w), np.float32), np.zeros((h, w), np.float32)
            a[:fh, :fw], b[:g.shape[0], :g.shape[1]] = film, g
            s = best_shift(a, b)
            if s > best[0]:
                best = (s, size, g[:fh + 6, :fw + 6])
        if best[1] is not None:
            results.append((best[0], cand[0], best[1], best[2]))
    results.sort(reverse=True)
    for s, label, size, _ in results:
        rows.append((name, label, size, round(s, 3)))
    panel(name, frame, film, results)
    print(f"{name}: " + " | ".join(f"{label} {size}px {s:.2f}" for s, label, size, _ in results[:4]))

os.makedirs(out_dir, exist_ok=True)
width = max(p.shape[1] for p in panels)
sheet = np.vstack([np.pad(p, ((0, 0), (0, width - p.shape[1]), (0, 0))) for p in panels])
cv2.imwrite(os.path.join(out_dir, "type_match.png"), sheet, [cv2.IMWRITE_PNG_COMPRESSION, 3])
with open(os.path.join(out_dir, "type_match.csv"), "w", encoding="utf-8", newline="") as fh:
    fh.write("sample,candidate,size_px,score\n")
    for r in rows:
        fh.write(",".join(str(v) for v in r) + "\n")
if missing:
    print("missing candidates (skipped):", sorted(set(missing)))
print(sheet.shape[1], "x", sheet.shape[0], "->", os.path.join(out_dir, "type_match.png"))
