# One-off still audit for slice-s12. Reads stills/layers/*.png, prints JSON metrics.
# Metrics follow the brief's proxy definition: green = G>R+12 and G>B+12 and G>40;
# white = all channels >200; black = luma <40; lit = luma >96; luma = RGB mean.
import numpy as np
from PIL import Image
from scipy import ndimage
from pathlib import Path

BASE = Path(__file__).parent / "stills" / "layers"
NAMES = [
    "void-hold", "world-hold", "beam-hold", "gate-hold", "hud-hold",
    "full-hold", "full-arrive", "void-arrive", "world-arrive",
    "beam-arrive", "gate-arrive", "hud-arrive",
]

def load(name):
    img = Image.open(BASE / f"{name}.png").convert("RGB")
    return np.asarray(img, dtype=np.float32)

def metrics(name):
    rgb = load(name)
    h, w = rgb.shape[:2]
    luma = rgb.mean(axis=2)
    lit = luma > 96
    white = (rgb > 200).all(axis=2)
    black = luma < 40
    green = (rgb[..., 1] > rgb[..., 0] + 12) & (rgb[..., 1] > rgb[..., 2] + 12) & (rgb[..., 1] > 40)
    out = {
        "file": f"{name}.png",
        "width": w,
        "height": h,
        "mean_luma": round(float(luma.mean()), 2),
        "median_luma": round(float(np.median(luma)), 2),
        "lit_pct": round(float(lit.mean() * 100), 2),
        "white_pct": round(float(white.mean() * 100), 2),
        "black_pct": round(float(black.mean() * 100), 2),
        "green_pct": round(float(green.mean() * 100), 3),
        "lit_px": int(lit.sum()),
    }
    if name.startswith("void"):
        lab, ncomp = ndimage.label(lit)
        areas = ndimage.sum(lit, lab, index=range(1, ncomp + 1))
        out["bright_components"] = int(ncomp)
        out["largest_component_px"] = int(areas.max()) if ncomp else 0
    return out

for r in (metrics(n) for n in NAMES):
    print(r)

# HUD field boxes and text heights on hud-hold.
hud = load("hud-hold")
hluma = hud.mean(axis=2)
bands = {"date": (300, 480), "title": (480, 600), "sub": (600, 700)}
print("\nHUD field boxes (hud-hold.png):")
for label, (y0, y1) in bands.items():
    band = hluma[y0:y1]
    mask = band > 96
    ys, xs = np.where(mask)
    if len(xs) == 0:
        print(label, "empty")
        continue
    bx = [int(xs.min()), int(ys.min() + y0), int(xs.max()), int(ys.max() + y0)]
    text_l = band[mask].mean()
    bg_l = band[~mask].mean()
    def rel(v):
        c = v / 255
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    contrast = (rel(text_l) + 0.05) / (rel(bg_l) + 0.05)
    print({
        "field": label,
        "bbox": bx,
        "text_height_px": bx[3] - bx[1] + 1,
        "text_mean_luma": round(float(text_l), 1),
        "bg_mean_luma": round(float(bg_l), 1),
        "wcag_contrast": round(float(contrast), 2),
    })

# Overlap: world lit pixels that sit under HUD lit pixels (full-hold coordinate frame).
world = load("world-hold").mean(axis=2) > 96
hudm = load("hud-hold").mean(axis=2) > 96
overlap = world & hudm
ys, xs = np.where(overlap)
print("\nWorld/HUD overlap (world-hold ∩ hud-hold, full-hold frame):")
print({
    "overlap_px": int(overlap.sum()),
    "rows": [int(ys.min()), int(ys.max())] if len(ys) else None,
    "cols": [int(xs.min()), int(xs.max())] if len(xs) else None,
})
