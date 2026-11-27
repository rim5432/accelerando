"""Stage 6 · probe s20 · hold stillness, hold extent, label places and arrival line, measured off
the draft span. Reads `renders/s6-s20-draft.mp4` (1080 × 1920, 30 fps, 160 frames, t = i/30,
film f = 2528 + i) and the pose numbers this probe's own `modules/pose.js` poses, replicated in the
same arithmetic for the report.

Hold window, against evidence.md row 20 / reference f2589–2649 (61 frames, 0,−1 px/s, zoom −1 %/s):
our frames i = 61 … 121 inclusive (film f2589 … f2649), 60 neighbour pairs.
"""
import json
import math
import subprocess
from pathlib import Path

import cv2
import numpy as np

ROOT = Path(__file__).resolve().parents[4]
VIDEO = ROOT / "renders" / "s6-s20-draft.mp4"

W, H, FPS = 1080, 1920, 30
F0 = 2528
HOLD_I0, HOLD_I1 = 61, 121  # f2589 … f2649, inclusive

# ---- the pose, replicated from modules/pose.js -----------------------------------------------
RUN, RISE, SCALE = 160, 240, 0.55
STEEPNESS = 12
BASE, SPAN = 1950.0, 76.75
FOCAL_FOV = 38

T_TURN = 24 / FPS
T_HOLD = 61 / FPS
D_ARR, D_MID, D_HOLD = 15.4, 80.0, 380.0


def height_at(s):
    return (math.exp(STEEPNESS * s) - 1) / (math.exp(STEEPNESS) - 1)


def point_at(s):
    return np.array([s * RUN * SCALE, height_at(s) * RISE * SCALE, 0.0])


def smooth(p):
    k = min(max(p, 0.0), 1.0)
    return k * k * (3 - 2 * k)


END = point_at(1.0)
CENTRE = np.array([RUN / 2 * SCALE, RISE / 2 * SCALE, 0.0])
RAY_EDGE = np.array([-1.0, 0.0, 0.0])
RAY_FACE = np.array([0.0, 0.0, 1.0])


def pose_at(t):
    if t <= T_TURN:
        u = smooth(t / T_TURN)
        d = D_ARR * (D_MID / D_ARR) ** u
        pos = END + RAY_EDGE * d
        target = END.copy()
    elif t <= T_HOLD:
        u = smooth((t - T_TURN) / (T_HOLD - T_TURN))
        d = D_MID * (D_HOLD / D_MID) ** u
        ray = RAY_EDGE + (RAY_FACE - RAY_EDGE) * u
        ray = ray / np.linalg.norm(ray)
        target = END + (CENTRE - END) * u
        pos = target + ray * d
    else:
        pos = CENTRE + RAY_FACE * D_HOLD
        target = CENTRE.copy()
    return pos, target


def project(pos, target, p):
    """Three.js perspective projection, same basis as rig.js · projectorAt."""
    up = np.array([0.0, 1.0, 0.0])
    forward = target - pos
    forward = forward / np.linalg.norm(forward)
    right = np.cross(forward, up)
    right = right / np.linalg.norm(right)
    up_cam = np.cross(right, forward)
    rel = p - pos
    depth = float(np.dot(rel, forward))
    x = float(np.dot(rel, right))
    y = float(np.dot(rel, up_cam))
    half_h = math.tan(math.radians(FOCAL_FOV / 2))
    half_w = half_h * (W / H)
    ndc_x = x / (half_w * depth)
    ndc_y = y / (half_h * depth)
    return ((ndc_x + 1) / 2) * W, ((1 - ndc_y) / 2) * H, depth > 0


LABELS = [1950, 1970, 1990, 2010, 2026]


def label_s(year):
    return (year - BASE) / SPAN


# ---- video decode ----------------------------------------------------------------------------
cap = cv2.VideoCapture(str(VIDEO))
frames = []
while True:
    ok, frame = cap.read()
    if not ok:
        break
    frames.append(frame)
cap.release()
print(f"video: {len(frames)} frames, {frames[0].shape[1]} × {frames[0].shape[0]}")

# ---- 1. still-hold measure -------------------------------------------------------------------
def luma(img):
    return cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.float64)


hold = [luma(frames[i]) for i in range(HOLD_I0, HOLD_I1 + 1)]
diffs = [np.abs(hold[k + 1] - hold[k]) for k in range(len(hold) - 1)]
mad = float(np.mean(np.concatenate([d.ravel() for d in diffs])))
mad_by_frame = [float(d.mean()) for d in diffs]
print(f"\nhold: frames i={HOLD_I0}..{HOLD_I1} (film f{F0+HOLD_I0}..{F0+HOLD_I1}), {len(diffs)} neighbour pairs")
print(f"  mean absolute neighbour luma diff (0–255): {mad:.4f}")
print(f"  per-pair MAD min/median/max: {min(mad_by_frame):.4f} / {np.median(mad_by_frame):.4f} / {max(mad_by_frame):.4f}")

# Pose-side stillness at the hold: neighbour displacement of position and target (world u).
for i in (HOLD_I0, HOLD_I1):
    t = i / FPS
    p, tg = pose_at(t)
    print(f"  pose at i={i} t={t:.3f}: pos={np.round(p,3).tolist()} target={np.round(tg,3).tolist()}")

# ---- 2. hold frame: curve extent (analytic projection + pixel threshold) --------------------
HOLD_I = 82  # f2610, the reference's own still (87.000 s)
hold_img = frames[HOLD_I]
hp, ht = pose_at(HOLD_I / FPS)
pts = [point_at(i / 160) for i in range(161)]
screen = [project(hp, ht, p) for p in pts]
front = [q for q in screen if q[2]]
x0 = min(q[0] for q in front); x1 = max(q[0] for q in front)
y0 = min(q[1] for q in front); y1 = max(q[1] for q in front)
print(f"\nhold analytic curve bbox: x {x0:.1f}→{x1:.1f}, y {y0:.1f}→{y1:.1f}")
print(f"  extent: width {(x1-x0)/W*100:.1f} % of frame width, height {(y1-y0)/H*100:.1f} % of frame height")

# Pixel threshold: warm pink tube only (labels are paper/white; stars are grey).
b, g, r = hold_img[:, :, 0].astype(int), hold_img[:, :, 1].astype(int), hold_img[:, :, 2].astype(int)
pink = (r > 120) & (r - g > 25) & (r - b > 10)
ys, xs = np.where(pink)
if len(xs):
    print(f"  pixel tube bbox: x {xs.min()}→{xs.max()}, y {ys.min()}→{ys.max()} "
          f"({(xs.max()-xs.min())/W*100:.1f} % w, {(ys.max()-ys.min())/H*100:.1f} % h), px={len(xs)}")

# ---- 3. label s and screen places at the hold ------------------------------------------------
print("\nlabel places at the hold (analytic projection):")
for year in LABELS:
    s = label_s(year)
    p = point_at(s)
    x, y, front = project(hp, ht, p)
    print(f"  {year}: s={s:.6f}  world=({p[0]:.2f},{p[1]:.2f},{p[2]:.2f})  screen=({x:.1f},{y:.1f}) front={front}")

# ---- 4. poses at arrival / turn / hold / end -------------------------------------------------
print("\nposes:")
for name, i in (("arrival", 0), ("turn", round(T_TURN * FPS)), ("hold", HOLD_I), ("end", len(frames) - 1)):
    t = i / FPS
    p, tg = pose_at(t)
    print(f"  {name:8s} t={t:.3f} f={F0+i}  position={np.round(p,3).tolist()}  target={np.round(tg,3).tolist()}")

# ---- 5. first frame: line place, angle, glow -------------------------------------------------
first = frames[0]
fb, fg, fr = first[:, :, 0].astype(int), first[:, :, 1].astype(int), first[:, :, 2].astype(int)
line_mask = (fr > 90) & (fr - fg > 20)
ys, xs = np.where(line_mask)
if len(xs) > 2:
    angle = math.degrees(math.atan2(ys.max() - ys.min(), xs.max() - xs.min()))
    # PCA orientation on the bright pixels.
    coords = np.column_stack([xs, ys]).astype(np.float64)
    coords -= coords.mean(axis=0)
    cov = np.cov(coords.T)
    eigvals, eigvecs = np.linalg.eigh(cov)
    v = eigvecs[:, -1]
    pca_angle = math.degrees(math.atan2(v[1], v[0]))
    luma0 = luma(first)
    print(f"\nfirst frame line: bbox x {xs.min()}→{xs.max()}, y {ys.min()}→{ys.max()}, px={len(xs)}")
    print(f"  bbox angle (atan2 Δy/Δx)={angle:.1f}°; PCA axis={pca_angle:.1f}°")
    print(f"  glow: peak luma={luma0[line_mask].max():.1f}, mean luma on line={luma0[line_mask].mean():.1f}, "
          f"frame mean luma={luma0.mean():.2f}")
else:
    print("\nfirst frame: no line pixels thresholded")

# Dump the machine-readable row for the report.
report = {
    "video": str(VIDEO.relative_to(ROOT)),
    "frames": len(frames),
    "size": [W, H],
    "fps": FPS,
    "duration": len(frames) / FPS,
    "hold": {
        "frames": [HOLD_I0, HOLD_I1],
        "film": [F0 + HOLD_I0, F0 + HOLD_I1],
        "pairs": len(diffs),
        "mad_luma": round(mad, 4),
        "mad_min": round(min(mad_by_frame), 4),
        "mad_median": round(float(np.median(mad_by_frame)), 4),
        "mad_max": round(max(mad_by_frame), 4),
    },
    "hold_bbox_analytic": [round(x0, 1), round(y0, 1), round(x1, 1), round(y1, 1)],
    "hold_extent_pct": [round((x1 - x0) / W * 100, 1), round((y1 - y0) / H * 100, 1)],
}
(Path(__file__).parent / "measure-report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
print("\nreport: measure-report.json")
