# -*- coding: utf-8 -*-
"""Print the chemistry medal's face onto the film's metal.

The film does not load a photograph: `tools/picture.py` prints one onto the palette, and this is
the same move for the one object the film names. `assets/img/nobel-medal.jpg` is cropped to the
coin's disc, resized, quantised to an eleven-step gold ramp taken off the medal itself and dithered
on a 4 x 4 Bayer, then written as three bytes an ink into `film/devices/nobel-medal-face.js`, so
`film/layers/world.html` can read it with `atob` and `putImageData` and the face is there on the
first frame, with no loader and no wait.

    python tools/nobel_face.py assets/img/nobel-medal.jpg film/devices/nobel-medal-face.js
"""

import base64
import math
import sys

from PIL import Image

SIZE = 256
# the coin in the 1024-px reference: its gold run measured 962 px of radius on the 2048 original
CENTER = (512, 510)
RADIUS = 480

RAMP = [
    (46, 28, 9), (70, 44, 14), (95, 62, 19), (120, 81, 27),
    (146, 101, 37), (170, 122, 50), (194, 145, 68), (216, 169, 92),
    (234, 194, 124), (248, 216, 160), (255, 237, 199),
]
BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]


def face(path):
    im = Image.open(path).convert("RGB")
    cx, cy = CENTER
    box = (cx - RADIUS, cy - RADIUS, cx + RADIUS, cy + RADIUS)
    src = im.crop(box).resize((SIZE, SIZE), Image.LANCZOS)

    out = Image.new("RGB", (SIZE, SIZE))
    fp, op = src.load(), out.load()
    for y in range(SIZE):
        for x in range(SIZE):
            r, g, b = fp[x, y]
            t = (r * 0.30 + g * 0.59 + b * 0.11) / 255.0 * (len(RAMP) - 1)
            i = int(math.floor(t))
            if (t - i) > (BAYER[y % 4][x % 4] + 0.5) / 16.0:
                i += 1
            op[x, y] = RAMP[max(0, min(len(RAMP) - 1, i))]

    # a hard round mask: nothing of the photograph's corners may ride the coin's edge
    mask = Image.new("L", (SIZE, SIZE), 0)
    mp = mask.load()
    c = (SIZE - 1) / 2
    for y in range(SIZE):
        for x in range(SIZE):
            if (x - c) ** 2 + (y - c) ** 2 <= c * c:
                mp[x, y] = 255
    return Image.composite(out, Image.new("RGB", (SIZE, SIZE), (24, 15, 5)), mask)


def module(img):
    data = base64.b64encode(img.tobytes()).decode("ascii")
    head = (
        "// The medal's face: the strike the film names, printed once onto the medal's own metal ramp\n"
        "// (tools/nobel_face.py) as 256 x 256 pixels, three bytes an ink in sRGB order, row by row from\n"
        "// the top left. A photograph cannot ride the world as itself; a print of it onto the metal can -\n"
        "// and at a thumb's width a hand-drawn engraving is a smudge where a printed strike still reads\n"
        "// (stage4/C87).\n"
        "export const NOBEL_FACE = {\n"
        "  size: 256,\n"
        '  data: "' + data + '",\n'
        "};\n"
    )
    return head


def main():
    src = sys.argv[1] if len(sys.argv) > 1 else "assets/img/nobel-medal.jpg"
    dst = sys.argv[2] if len(sys.argv) > 2 else "film/devices/nobel-medal-face.js"
    img = face(src)
    text = module(img)
    with open(dst, "w", encoding="utf-8", newline="\n") as f:
        f.write(text)
    print(dst, len(text), "chars")


if __name__ == "__main__":
    main()
