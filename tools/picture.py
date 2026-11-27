"""The picture AlexNet reads, from the photo to a grid of cells on the palette's inks.

  python tools/picture.py assets/img/alexnet-cat.jpg film/devices/alexnet-picture.js [--cols 54 --rows 60]

Each cell is the photo's mean colour over it, in the working (linear) space, written as the nearest
mix of the palette's tokens (`film/systems/tokens.js`): no colour the palette does not name reaches
the film, and the cat is still the photograph. A cell's tone — how much of it prints — is its light:
the shadows of the photo are where the picture is seen through. The module holds three bytes an ink
in sRGB order and a byte a tone, row by row from the top left, as base64: the device reads it
synchronously, so a frame never waits on a texture.
"""
import argparse
import base64
import re
from pathlib import Path

import cv2
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
# The beam's reds, the dip and the leaf are not inks: nothing but the beam wears the film's reds.
NOT_INK = {"dip", "core", "beamPink", "ember", "leaf"}

ap = argparse.ArgumentParser()
ap.add_argument("photo")
ap.add_argument("out")
ap.add_argument("--cols", type=int, default=54)
ap.add_argument("--rows", type=int, default=60)
args = ap.parse_args()

tokens = dict(
    re.findall(
        r'(\w+):\s*"(#[0-9A-Fa-f]{6})"', (ROOT / "film/systems/tokens.js").read_text(encoding="utf-8")
    )
)
names = [n for n in tokens if n not in NOT_INK]
def linear(hex_):
    out = []
    for i in (1, 3, 5):
        c = int(hex_[i : i + 2], 16) / 255
        out.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return np.array(out)
palette = np.array([linear(tokens[n]) for n in names])  # tokens by channel

img = cv2.imread(str(ROOT / args.photo))[:, :, ::-1].astype(np.float64) / 255
img = img[: img.shape[0] // args.rows * args.rows, : img.shape[1] // args.cols * args.cols]
cells = (
    img.reshape(args.rows, img.shape[0] // args.rows, args.cols, img.shape[1] // args.cols, 3)
    .mean(axis=(1, 3))
    .reshape(-1, 3)
)
cells = np.where(cells <= 0.04045, cells / 12.92, ((cells + 0.055) / 1.055) ** 2.4)
# Warmed and lifted toward the reference's print — an orange ground, a light kitten — as a print
# is balanced before it is separated; the inks still come from the palette alone.
cells = cells * np.array([1.75, 1.45, 0.95])

# The nearest mix of tokens: least squares over weights that are not negative. The tokens are many
# close greys, so the descent is carried by its momentum or it would stall short of the ink.
gram = palette @ palette.T
step = 1.0 / np.abs(gram).sum(axis=1).max()
weights = np.full((len(cells), len(palette)), 1.0 / len(palette))
carry = weights.copy()
for k in range(1, 3001):
    ahead = np.maximum(0.0, carry - step * (carry @ gram - cells @ palette.T))
    carry = ahead + (k - 1) / (k + 2) * (ahead - weights)
    weights = ahead
ink = np.clip(weights @ palette, 0.0, 1.0) ** 0.65
srgb = np.where(ink <= 0.0031308, ink * 12.92, 1.055 * ink ** (1 / 2.4) - 0.055)
light = cells @ np.array([0.2126, 0.7152, 0.0722])
tone = np.clip(0.5 + 0.8 * np.sqrt(light), 0.0, 1.0)
data = np.concatenate([np.round(srgb * 255), np.round(tone[:, None] * 255)], axis=1).astype(np.uint8)

target = ROOT / args.out
target.write_text(
    "// The picture AlexNet reads: `assets/img/alexnet-cat.jpg` on a grid of "
    f"{args.cols} × {args.rows} cells, each\n"
    "// cell's ink the nearest mix of the palette's tokens and its tone the cell's light — written by\n"
    "// `tools/picture.py`. Three bytes an ink in sRGB order, a byte a tone, then the next cell, row\n"
    '// by row from the top left.\n'
    "export const PICTURE = {\n"
    f"  cols: {args.cols},\n"
    f"  rows: {args.rows},\n"
    f'  data: "{base64.b64encode(data.tobytes()).decode()}",\n'
    "};\n",
    encoding="utf-8",
    newline="\n",
)
print(f"{target}: {args.cols} × {args.rows} cells, inks {', '.join(names)}")
print(f"the inks land {np.abs(weights @ palette - cells).mean():.4f} from the photo on average (linear)")
