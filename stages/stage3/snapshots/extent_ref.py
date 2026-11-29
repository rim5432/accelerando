"""The reference's own extent, at the beats `space.md` · Slot 5 names.

`frames.csv`'s `obj_*` columns gave slot 5's board box at 24,215–472,727 (448 / 480 = 93 %),
and the tan mask on the original's own frames reads 25,307–456,727 (432 = 90.0 %) — the same
width `camera.md` · Slot 5 · 3 quotes for the hold. This script is the read that disagrees, so
the page can cite a run and not a recollection: the board is its warm hue, thresholded in HSV,
opened once to drop the field's sparse stars, and the surviving mask's span is the box.

Run:  python stages/stage3/snapshots/extent_ref.py
      (the frames are the working copy's, work/re-board/ref/f00xxx.png, 480 x 852 — taken off the
      original and not carried in the tree)
"""

import cv2
import numpy as np

FRAMES = [
    ("12.400", "00372", "the arrival"),
    ("12.700", "00381", "the hold"),
    ("12.900", "00391", "the hold's last"),
    ("13.300", "00399", "the slow push"),
    ("13.500", "00405", "the dive"),
    ("14.000", "00420", "the dive's end"),
    ("14.233", "00427", "the skim"),
    ("14.500", "00435", "the macro hold"),
]
ROOT = "work/re-board/ref"


def box(im):
    """The board's box: hue 8–35, S >= 45, V >= 70 (OpenCV's H is 0–179), opened 3 x 3."""
    hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV)
    m = (
        (hsv[:, :, 0] >= 8)
        & (hsv[:, :, 0] <= 35)
        & (hsv[:, :, 1] >= 45)
        & (hsv[:, :, 2] >= 70)
    ).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    ys, xs = np.where(m > 0)
    if not len(xs):
        return None
    return xs.min(), ys.min(), xs.max(), ys.max()


def main():
    for sec, num, beat in FRAMES:
        tag = f"f{num}"
        im = cv2.imread(f"{ROOT}/f{num}.png")
        if im is None:
            print(f"{tag}: no frame")
            continue
        h, w = im.shape[:2]
        b = box(im)
        if b is None:
            print(f"{tag} ({sec} s, {beat}): no board")
            continue
        x0, y0, x1, y1 = b
        print(
            f"{tag} ({sec} s, {beat}): {x0},{y0}-{x1},{y1}  "
            f"w = {x1 - x0 + 1} = {(x1 - x0 + 1) / w * 100:.1f} %  "
            f"h = {y1 - y0 + 1} = {(y1 - y0 + 1) / h * 100:.1f} %  "
            f"(y {y0 / h * 100:.1f} → {y1 / h * 100:.1f} %)"
        )


if __name__ == "__main__":
    main()
