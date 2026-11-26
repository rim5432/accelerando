"""K11's check: the HUD's three bands — the date, the title, the subtitle — are in the same place on
every still they are looked for in.

  python stages/stage2/snapshots/hud_rows.py <folder or stills> [--lines T12]

A band is a run of rows that carry the HUD's own ink: `paper` in the date and the title, `smoke` in the
subtitle, each to within eight codes a channel, and enough of it in the middle columns that a star or
the beam cannot pass for it. The bands the stills agree on are the reference; a still passes when it has
exactly three bands, each inside the box `film/layers/hud.html` gives its field and where the reference's
do, to two rows. A still of a change under way — a title half decoded — fails by design: give it holds.
Needs OpenCV: run it with the Python `tools/env.sh` names (`$PY`).
"""

import sys
from pathlib import Path

import cv2
import numpy as np

PAPER = (0xEC, 0xF2, 0xF5)  # BGR
SMOKE = (0xBB, 0xB1, 0xAC)
NEAR = 8  # codes a channel
LEAST = 6  # inked pixels a row needs, across columns 150 to 930
BOXES = [(340, 460), (500, 580), (628, 680)]  # the fields' rows in the HUD's own styles
GAP = 3  # rows of white inside a band that are still the band


def bands_of(still):
    img = cv2.imread(str(still)).astype(int)
    ink = np.zeros(img.shape[0], bool)
    for (y0, y1), colour in zip(BOXES, (PAPER, PAPER, SMOKE)):
        rows = img[y0:y1, 150:930]
        near = (np.abs(rows - np.array(colour)) <= NEAR).all(axis=2).sum(axis=1)
        ink[y0:y1] = near >= LEAST
    bands = []
    for y in np.nonzero(ink)[0]:
        if bands and y - bands[-1][1] <= GAP:
            bands[-1][1] = y
        else:
            bands.append([y, y])
    return bands


args = [a for a in sys.argv[1:] if not a.startswith("--")]
stills = sorted(Path(args[0]).glob("frame-*-at-*.png")) if Path(args[0]).is_dir() else [Path(a) for a in args]
found = {still: bands_of(still) for still in stills}
# The bands the stills agree on: the most common set that is three bands, each inside its box.
complete = [tuple(map(tuple, b)) for b in found.values() if len(b) == 3 and all(y0 <= x[0] and x[1] <= y1 for x, (y0, y1) in zip(b, BOXES))]
common = max(set(complete), key=complete.count) if complete else ()
faults = [
    f"{still.name}: bands {[[int(a), int(b)] for a, b in bands]}"
    for still, bands in found.items()
    if len(bands) != 3
    or not common
    or any(abs(band[0] - ref[0]) > 2 or abs(band[1] - ref[1]) > 2 for band, ref in zip(bands, common))
]

shown = " · ".join(f"{a}-{b}" for a, b in common) if common else "none"
print(
    f"K11 {'fails' if faults else 'holds'}: {len(stills)} stills, the bands at rows {shown}"
    + ("" if not faults else "\n  " + "\n  ".join(faults))
)
sys.exit(1 if faults else 0)
