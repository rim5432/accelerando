"""The horn read on a still, as the reference's tube is read on its own: is the body solid, is the
mouth as open, how wide, how light. A still is read in px of 1080 x 1920; the reference's capture
(480 x 852) is read at its own size and named in the same px.

    python stages/stage4/snapshots/pipe.py <a still of ours> [--hud 0.35] [<another still> [--hud 0.18] ...]

The first still is held to the bands; each later one is only read, for the record. Exit 0 when the
first still is inside every band, 1 otherwise. The bands are the reference's own reading at its hang
(stage4/C47: f586, f588 and f590 of the capture, read by this script and by hand on the frame): a
body 99 % solid under its mouth, a mouth 412-487 px across and 0.77-0.92 as high as wide, a body of
luma 17-37 with 0.6-0.9 % of it lit by the rain over it, a rim at 107-156.
"""
import sys

import numpy as np
from PIL import Image
from scipy import ndimage as ndi

BANDS = {
    "solid": (0.95, "of the body's width is lit, row by row under the mouth: a body, not a cage"),
    "open": (0.7, "the mouth's height over its width: turned to the viewer"),
    "wide": (380, 540, "the mouth's width in px"),
    "body": (12, 45, "the body's luma, where no light rides it"),
    "lit": (0.0025, "of the body's px lit above 110: the rain over it"),
    "rim": (90, "the rim's luma"),
}


def read(path, hud):
    im = np.asarray(Image.open(path).convert("RGB")).astype(np.float32)
    h, w = im.shape[:2]
    k = w / 1080
    lum = im.mean(axis=2)
    sat = im.max(axis=2) - im.min(axis=2)
    plain = (sat < 40) & (lum > 14)
    plain[: int(hud * h)] = False
    shut = ndi.binary_closing(plain, iterations=max(1, int(3 * k)))
    labels, count = ndi.label(shut)
    sizes = ndi.sum(shut, labels, range(1, count + 1)) if count else []
    if not len(sizes) or max(sizes) < 0.02 * w * h:
        return {"tube": None}
    tube = labels == (int(np.argmax(sizes)) + 1)
    ys, xs = np.where(tube)

    # The mouth: the widest closed band of light on the tube — a ring, not a streak or the rain's.
    rim = ndi.binary_closing((lum > 75) & plain & tube, iterations=max(3, int(3 * k)))
    labels, count = ndi.label(rim)
    mouth = None
    ring = None
    order = np.argsort(ndi.sum(rim, labels, range(1, count + 1)))[::-1] if count else []
    for i in order:
        part = labels == (i + 1)
        py, px = np.where(part)
        bw, bh = px.max() - px.min() + 1, py.max() - py.min() + 1
        if bw / k >= 200 and 0.1 <= len(py) / (bw * bh) <= 0.6 and bh / bw >= 0.4:
            mouth = {"wide": bw / k, "open": bh / bw, "top": py.min() / k, "bottom": py.max() / k}
            ring = part
            break

    # The body: under the mouth (or under the tube's first quarter), row by row, the lit share of its
    # densest stretch — nothing where no stretch is half lit, as in a cage of lines.
    dense = ndi.uniform_filter(plain.astype(np.float32), max(3, int(15 * k))) > 0.5
    under = mouth["bottom"] if mouth else ys.min() / k + 0.25 * (ys.max() - ys.min()) / k
    solid = []
    for y in range(int((under + 20) * k), min(h - int(20 * k), ys.max()), max(1, int(6 * k))):
        edges = np.diff(np.concatenate(([0], dense[y].astype(np.int8), [0])))
        starts, ends = np.where(edges == 1)[0], np.where(edges == -1)[0]
        if not len(starts):
            solid.append(0.0)
            continue
        i = int(np.argmax(ends - starts))
        solid.append(float(np.mean(plain[y, starts[i] : ends[i]])))
    body = lum[tube & (lum <= 75)]
    return {
        "tube": {"top": ys.min() / k, "bottom": ys.max() / k, "left": xs.min() / k, "right": xs.max() / k},
        "solid": float(np.mean(solid)) if solid else 0.0,
        "mouth": mouth,
        "rim": float(np.median(lum[ring])) if ring is not None else 0.0,
        "body": float(np.median(body)) if len(body) else 0.0,
        "lit": float(np.mean(lum[tube] > 110)),
    }


args = sys.argv[1:]
first = True
failed = []
while args:
    path, args = args[0], args[1:]
    hud = 0.35
    if args[:1] == ["--hud"]:
        hud, args = float(args[1]), args[2:]
    r = read(path, hud)
    name = path.replace("\\", "/").split("/")[-1]
    if r["tube"] is None:
        print(f"FAIL · {name}: no tube found below the HUD's band")
        failed.append(name)
        continue
    m = r["mouth"] or {"wide": 0, "open": 0, "top": 0}
    line = (
        f"tube y {r['tube']['top']:.0f}-{r['tube']['bottom']:.0f}, x {r['tube']['left']:.0f}-{r['tube']['right']:.0f}; "
        f"solid {r['solid']:.3f}; mouth {m['wide']:.0f} px across, {m['open']:.2f} as high, its top at y {m['top']:.0f}; "
        f"rim luma {r['rim']:.0f}; body luma {r['body']:.0f}; lit {r['lit'] * 100:.2f} %"
    )
    if not first:
        print(f"     {name}: {line}")
        continue
    first = False
    print(f"{name}: {line}")
    checks = [
        ("solid", r["solid"] >= BANDS["solid"][0], f"solid {r['solid']:.3f} (from {BANDS['solid'][0]})"),
        ("open", m["open"] >= BANDS["open"][0], f"open {m['open']:.2f} (from {BANDS['open'][0]})"),
        ("wide", BANDS["wide"][0] <= m["wide"] <= BANDS["wide"][1], f"wide {m['wide']:.0f} px (within {BANDS['wide'][:2]})"),
        ("body", BANDS["body"][0] <= r["body"] <= BANDS["body"][1], f"body luma {r['body']:.0f} (within {BANDS['body'][:2]})"),
        ("lit", r["lit"] >= BANDS["lit"][0], f"lit {r['lit'] * 100:.2f} % (from {BANDS['lit'][0] * 100:.2f})"),
        ("rim", r["rim"] >= BANDS["rim"][0], f"rim luma {r['rim']:.0f} (from {BANDS['rim'][0]})"),
    ]
    for key, ok, text in checks:
        print(f"{'ok' if ok else 'FAIL'} · {key} · {text}")
        if not ok:
            failed.append(key)
if failed:
    print(f"the horn on the still · FAIL, {len(failed)}: {', '.join(failed)}")
    sys.exit(1)
print("the horn on the still · PASS")
