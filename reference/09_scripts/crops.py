"""Details at native size, from named frames: the instrument for reading type, colour or a texture.

  python -I crops.py <mp4> <out.png> <spec.txt>

Each line of the spec file is one detail:
    frame  x0 y0 x1 y1  scale  label
and the details are stacked top to bottom, each upscaled by `scale` with no smoothing beyond a
plain resize, and captioned with its frame and label. Useful for identifying a font, a colour or
a line weight without downloading anything.

  python -I crops.py <mp4> <out.png> --cells "f:x0,y0,x1,y1:scale:label" "..."     (same, inline)
"""
import sys
import cv2
import numpy as np

mp4, out, spec = sys.argv[1], sys.argv[2], sys.argv[3]
if spec == "--cells":
    cells = sys.argv[4:]
else:
    cells = [ln.strip() for ln in open(spec, encoding="utf-8") if ln.strip() and not ln.startswith("#")]
items = []
for c in cells:
    if spec == "--cells":
        f, box, scale, label = c.split(":")
        x0, y0, x1, y1 = (int(v) for v in box.split(","))
        items.append((int(f[1:]) if f.startswith("f") else int(f), x0, y0, x1, y1, int(scale), label))
    else:
        p = c.split()
        f, x0, y0, x1, y1, scale = (int(v) for v in p[:6])
        items.append((f, x0, y0, x1, y1, scale, " ".join(p[6:])))

want = {it[0] for it in items}
cap = cv2.VideoCapture(mp4)
got = {}
f = 0
while want:
    ok, img = cap.read()
    if not ok:
        break
    if f in want:
        got[f] = img.copy()
        want.discard(f)
    f += 1
cap.release()

width = max((x1 - x0) * s for _, x0, _, x1, _, s, _ in items) + 20
tiles = []
for f, x0, y0, x1, y1, s, label in items:
    crop = got[f][y0:y1, x0:x1]
    big = cv2.resize(crop, (crop.shape[1] * s, crop.shape[0] * s), interpolation=cv2.INTER_NEAREST)
    pad = np.full((big.shape[0] + 22, width, 3), 28, np.uint8)
    pad[22:22 + big.shape[0], 10:10 + big.shape[1]] = big
    cv2.putText(pad, f"f{f} ({x0},{y0})-({x1},{y1}) x{s}  {label}", (10, 15), cv2.FONT_HERSHEY_SIMPLEX, 0.45,
                (0, 255, 255), 1, cv2.LINE_AA)
    tiles.append(pad)
sheet = np.vstack(tiles)
cv2.imwrite(out, sheet, [cv2.IMWRITE_PNG_COMPRESSION, 3])
print(out, sheet.shape[1], "x", sheet.shape[0], len(tiles), "details")
