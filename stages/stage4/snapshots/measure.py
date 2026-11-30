"""Stage 4 · slot 9 · what only a still can say, in px of 1080 x 1920: that the wall reads as lit racks and
not as a wireframe, that its light is the reference's weight, and that the dust is there. Each measure
names its region; the reference's own figures are computed the same way from a frame of its capture, scaled.

  wallMean   mean luma of the band y 1560-1900: below the opening at the hold, wall only
  faceLuma   median luma of that band's lit, unsaturated px (luma > 20)
  lineShare  of that band: the px brighter than 110, the lit wires
  dots       the px brighter than 60 in a 360 x 440 window to the head's right, from 280 px above it
             to 160 px under: where the comet of dust hangs (the reference's core is under its head's right)
  trail      the px brighter than 100 in a 320 x 500 box under the head's left, 60 px under it: the curve's
             tube running down toward the lens — this slot keeps it through the hold, where every other
             hold lets its stub go; bound on its own (from 240 px), the reference's line runs another way
  opening    the black's (luma < 14, dots of 10 px closed over) run along y = 1260 and along x = 800 —
             read for the composition, bound by nothing: where the wall turns dark the run cannot tell
             the rim from a face the key never reaches

Usage:
  python stages/stage4/snapshots/measure.py <still> [<still> ...] --ref <a frame of the capture>
Exit 0 when every still stands inside the reference's bands, 1 otherwise."""
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as ndi

argv = sys.argv[1:]
at = argv.index("--ref") if "--ref" in argv else len(argv)
paths, ref = [Path(p) for p in argv[:at]], (Path(argv[at + 1]) if at < len(argv) else None)
BAND = slice(1560, 1900)
TRAIL = 240


def run(line, at):
    """The black's length along a line through one of its points; 0 when the point is not black."""
    if not line[at]:
        return 0
    lo = hi = at
    while lo > 0 and line[lo - 1]:
        lo -= 1
    while hi < len(line) - 1 and line[hi + 1]:
        hi += 1
    return hi - lo + 1


def measure(path):
    im = Image.open(path).convert("RGB")
    if im.size != (1080, 1920):
        im = im.resize((1080, 1920), Image.LANCZOS)
    a = np.asarray(im).astype(np.float32)
    lum = a.mean(axis=2)
    sat = a.max(axis=2) - a.min(axis=2)
    band = lum[BAND]
    black = ndi.binary_closing(lum < 14, iterations=5)
    red = (a[..., 0] - np.maximum(a[..., 1], a[..., 2]) > 60) & (a[..., 0] > 150)
    hy, hx = (int(v) for v in ndi.center_of_mass(ndi.binary_erosion(red, iterations=3))) if red.any() else (1094, 540)
    return {
        "still": str(path),
        "wallMean": float(band.mean()),
        "faceLuma": float(np.median(band[(band > 20) & (sat[BAND] < 40)])),
        "lineShare": float((band > 110).mean()),
        "dots": int((lum[hy - 280 : hy + 160, hx + 90 : hx + 490] > 60).sum()),
        "trail": int((lum[hy + 60 : hy + 560, max(hx - 280, 0) : hx + 40] > 100).sum()),
        "opening": (run(black[1260], 540), run(black[:, 800], 960)),
    }


def show(m):
    print(
        f"{m['still']}: wallMean {m['wallMean']:5.1f}  faceLuma {m['faceLuma']:5.1f}  lineShare {m['lineShare']:.3f}"
        f"  dots {m['dots']:>5}  trail {m['trail']:>5}  opening {m['opening'][0]}x{m['opening'][1]}"
    )


failed = []
r = measure(ref) if ref else None
if r:
    print("the reference, the same measures:")
    show(r)
for p in paths:
    m = measure(p)
    show(m)
    if not r:
        continue
    verdict = []
    if abs(m["wallMean"] - r["wallMean"]) > 10:
        verdict.append(f"wallMean {m['wallMean']:.1f} against the reference's {r['wallMean']:.1f} ± 10")
    if abs(m["faceLuma"] - r["faceLuma"]) > 8:
        verdict.append(f"faceLuma {m['faceLuma']:.1f} against {r['faceLuma']:.1f} ± 8")
    if m["lineShare"] > r["lineShare"] * 3:
        verdict.append(f"lineShare {m['lineShare']:.3f} over three times the reference's {r['lineShare']:.3f}")
    if m["dots"] < r["dots"] / 2:
        verdict.append(f"dots {m['dots']} under half the reference's {r['dots']}")
    if m["trail"] < TRAIL:
        verdict.append(f"trail {m['trail']} px of the curve's tube under the head (from {TRAIL})")
    if verdict:
        failed.append(f"{p}: " + "; ".join(verdict))
    else:
        print("ok · inside the reference's bands")
if failed:
    print("the still · FAIL")
    for line in failed:
        print("  " + line)
    sys.exit(1)
if r:
    print("the still · PASS")
