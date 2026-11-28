# Mount builder · slot s18 (Navier–Stokes, f2208–2432, 224 f / 7.4667 s).
#
# Converts the probes/s18/path.js closed form into the film `camera.path` pose table,
# following the same law reconciliation as mount/tools/convert.py:
#   - probe dolly law d = 15.4008 / zoom; film rig DISTANCE = 15.5 (camera.js L15).
#   - radial dolly re-based to 15.5/zoom; azimuth, elevation, roll, aim target carried unchanged.
#   - pose triples are written in the device frame, dock-relative, in film px.
#
# This script owns s18 only; it does not edit the shared convert.py.
import json
import math
from pathlib import Path

REPO = Path(__file__).resolve().parents[4]
OUT = REPO / "stages" / "stage5" / "mount" / "poses"

DISTANCE = 15.5
FOV_DEG = 38.0
FPS = 30
F0 = 2208
FRAMES = 224
DURATION = FRAMES / FPS
FRAME_H = 2 * DISTANCE * math.tan(math.radians(FOV_DEG / 2))
PIXEL = FRAME_H / 1920  # world units per film px
PROBE_D = 15.4008
PROBE_D14 = 15.401
FILM_RATIO = DISTANCE / PROBE_D14  # 1.00643, C28 stand-in
DEG = math.pi / 180

# Device park dock (film/devices/equation-flow.js L258): head stand-in dot, device-local u.
PARK = [0.05, 1.5, 0.05]

# Probe authored keys (probes/s18/path.js L60-65), spherical bearings about the target.
# t local s; az/el deg; d u; roll deg; T aim u.
KEYS = [
    {"t": 0.0,    "az": -8.0,  "el": 9.0,  "d": 15.401, "roll": 0.0, "T": [0.0, 1.7, 0.0]},
    {"t": 1.5,    "az": -8.0,  "el": 9.0,  "d": 15.401, "roll": 0.0, "T": [0.0, 1.7, 0.0]},
    {"t": 3.3,    "az": -26.0, "el": 10.0, "d": 15.0,   "roll": 6.3, "T": [0.0, 0.2, 0.0]},
    {"t": 5.1,    "az": -10.0, "el": 8.0,  "d": 12.5,   "roll": 0.0, "T": [0.0, 0.2, 0.0]},
    {"t": 7.4667, "az": -10.0, "el": 12.0, "d": 36.67,  "roll": 0.0, "T": [0.0, 0.2, 0.0]},
]

SEGMENTS = [(0.0, 1.5), (1.5, 3.3), (3.3, 5.1), (5.1, 7.4667)]


def smooth(p):
    p = min(1.0, max(0.0, p))
    return p * p * (3 - 2 * p)


def station_pos(az_deg, el_deg, d, target):
    az, el = az_deg * DEG, el_deg * DEG
    return [
        target[0] - d * math.sin(az) * math.cos(el),
        target[1] + d * math.sin(el),
        target[2] + d * math.cos(az) * math.cos(el),
    ]


def probe_pose(t):
    """Replication of probes/s18/path.js sample(t)."""
    tc = min(DURATION, max(0.0, t))
    seg = 0
    for i, (a, b) in enumerate(SEGMENTS):
        if tc > b:
            seg = i + 1
        else:
            seg = i
            break
    a_t, b_t = SEGMENTS[seg]
    k0, k1 = KEYS[seg], KEYS[seg + 1]
    p = smooth((tc - a_t) / (b_t - a_t))

    def L(name):
        return k0[name] + (k1[name] - k0[name]) * p

    az, el, d, roll = L("az"), L("el"), L("d"), L("roll")
    T = [k0["T"][c] + (k1["T"][c] - k0["T"][c]) * p for c in range(3)]
    P = station_pos(az, el, d, T)
    zoom = PROBE_D14 / d
    return {"P": P, "T": T, "zoom": zoom, "roll": roll, "az": az, "el": el, "d": d}


# Extra emitted keys at the four-state boundaries (probe curve sampled, not re-authored).
SAMPLE_TIMES = [
    0.0, 0.75, 1.5, 1.75, 1.875, 2.0, 2.4, 2.6, 2.8, 3.0, 3.15, 3.3, 3.7, 4.2, 4.567,
    4.8, 5.1, 5.25, 5.4, 5.5, 5.6, 5.75, 6.0, 6.15, 6.25, 6.4, 6.9, 6.95, 7.0, 7.05, 7.1, 7.25, 7.4667,
]
# Beat labels for the report (C17: A hold/track · B locked centre · C pull-back).
BEAT = {
    0.0: "A · hold", 0.75: "A · hold", 1.5: "A · track", 1.75: "A · track",
    1.875: "A · track", 2.0: "A · track",
    2.4: "A · track", 2.6: "A · track", 2.8: "A · track", 3.0: "A · track",
    3.15: "B · locked centre", 3.3: "B · locked centre", 3.7: "B · orb",
    4.2: "B · orb", 4.567: "B · burst", 4.8: "B · burst",
    5.1: "C · pull-back", 5.25: "C · pull-back", 5.4: "C · pull-back",
    5.5: "C · pull-back", 5.6: "C · pull-back", 5.75: "C · pull-back", 6.0: "C · terrain",
    6.15: "C · terrain", 6.25: "C · terrain", 6.95: "C · terrain", 7.0: "C · terrain", 7.05: "C · terrain",
    6.4: "C · terrain", 6.9: "C · terrain", 7.1: "C · terrain", 7.25: "C · terrain",
    7.4667: "C · hold endpoint",
}


def keyed(values, frames, at):
    """film/systems/camera.js `keyed` cubic, replicated exactly."""
    n = len(frames)
    i = 0
    while i < n - 2 and at >= frames[i + 1]:
        i += 1
    span = frames[i + 1] - frames[i]
    u = max(0.0, min(1.0, (at - frames[i]) / span))

    def same(a, b):
        if a >= n or b >= n:
            return False
        return all(abs(values[a][c] - values[b][c]) < 1e-12 for c in range(len(values[a])))

    def slope(k):
        if same(k, k + 1) or (k > 0 and same(k, k - 1)):
            return [0.0] * len(values[k])
        frm = max(k - 1, 0)
        to = min(k + 1, n - 1)
        return [
            (values[to][c] - values[frm][c]) / (frames[to] - frames[frm])
            for c in range(len(values[k]))
        ]

    m0, m1 = slope(i), slope(i + 1)
    u2, u3 = u * u, u * u * u
    h00 = 2 * u3 - 3 * u2 + 1
    h10 = u3 - 2 * u2 + u
    h02 = -2 * u3 + 3 * u2
    h12 = u3 - u2
    return [
        h00 * values[i][c] + h10 * m0[c] * span + h02 * values[i + 1][c] + h12 * m1[c] * span
        for c in range(len(values[i]))
    ]


def px(u):
    # Device-frame px, scene-origin relative (the park dock moves the device's own head inside
    # this frame; the mount re-homes the whole device against the station, C23).
    return [round(u[0] / PIXEL, 1), round(u[1] / PIXEL, 1), round(u[2] / PIXEL, 1)]


def vsub(a, b):
    return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]


def vdot(a, b):
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]


def vnorm(a):
    n = math.sqrt(vdot(a, a))
    return [a[0] / n, a[1] / n, a[2] / n]


def vangle(a, b):
    d = max(-1.0, min(1.0, vdot(vnorm(a), vnorm(b))))
    return math.acos(d) / DEG


film_poses = []
for t in SAMPLE_TIMES:
    pr = probe_pose(t)
    d_film = pr["d"] * FILM_RATIO
    P_film = station_pos(pr["az"], pr["el"], d_film, pr["T"])
    f = F0 + int(math.floor(FPS * t + 0.5))
    film_poses.append({
        "f": f,
        "p": px(P_film),
        "t": px(pr["T"]),
        "r": round(pr["roll"], 2),
        "beat": BEAT[t],
    })

path = {"x": 0, "z": 0, "poses": [{k: v for k, v in pose.items() if k != "beat"} for pose in film_poses]}

# Error table: film keyed cubic vs probe closed form, every frame of the 224-frame window.
frames = [p["f"] for p in film_poses]
pvals = [p["p"] for p in film_poses]
tvals = [p["t"] for p in film_poses]
rvals = [p["r"] for p in film_poses]

worst = {"pos_px": 0.0, "radial_px": 0.0, "tang_px": 0.0, "tgt_px": 0.0,
         "fwd_deg": 0.0, "roll_deg": 0.0, "zoom_gap": 0.0}
worst_at = {}
rows = []
for k in range(FRAMES):
    t = k / FPS
    f = F0 + k
    pr = probe_pose(t)
    fp = keyed(pvals, frames, f)
    ft = keyed(tvals, frames, f)
    fr = keyed([[r] for r in rvals], frames, f)[0]
    fP = [fp[c] * PIXEL for c in range(3)]
    fT = [ft[c] * PIXEL for c in range(3)]
    dP_u = [fP[c] - pr["P"][c] for c in range(3)]
    dP = math.sqrt(sum(v * v for v in dP_u)) / PIXEL
    dT = math.sqrt(sum((fT[c] - pr["T"][c]) ** 2 for c in range(3))) / PIXEL
    fwd_p = vnorm(vsub(pr["T"], pr["P"]))
    fwd_f = vnorm(vsub(fT, fP))
    dF = vangle(fwd_p, fwd_f)
    dR = abs(fr - pr["roll"])
    fdist = math.sqrt(sum((fP[c] - fT[c]) ** 2 for c in range(3)))
    fzoom = DISTANCE / fdist
    dZ = abs(fzoom - pr["zoom"])
    # Booked C28 radial dolly gap: film d = probe d * FILM_RATIO, difference along the view dir.
    radial_u = pr["d"] * (FILM_RATIO - 1)
    radial_px = radial_u / PIXEL
    tang_px = math.sqrt(max(0.0, dP * dP - radial_px * radial_px))
    rows.append({"f": f, "pos_px": round(dP, 2), "radial_px": round(radial_px, 2),
                 "tang_px": round(tang_px, 2), "tgt_px": round(dT, 2),
                 "fwd_deg": round(dF, 2), "roll_deg": round(dR, 2),
                 "zoom": round(fzoom, 3), "zoom_probe": round(pr["zoom"], 3)})
    for metric, val in (("pos_px", dP), ("radial_px", radial_px), ("tang_px", tang_px),
                        ("tgt_px", dT), ("fwd_deg", dF), ("roll_deg", dR), ("zoom_gap", dZ)):
        if val > worst[metric]:
            worst[metric] = val
            worst_at[metric] = f

summary = {
    "pixel_per_unit": round(1 / PIXEL, 2),
    "frame_height_units": round(FRAME_H, 4),
    "c28_ratio": round(FILM_RATIO, 5),
    "c28_dolly_gap_u_at_zoom1": round(DISTANCE - PROBE_D, 4),
    "c28_dolly_gap_px_at_zoom1": round((DISTANCE - PROBE_D) / PIXEL, 2),
    "park_u": PARK,
    "worst": {m: round(v, 3) for m, v in worst.items()},
    "worst_at": worst_at,
    "mean": {m: round(sum(r[m] for r in rows) / len(rows), 3)
             for m in ("pos_px", "radial_px", "tang_px", "tgt_px", "fwd_deg", "roll_deg")},
}

doc = {
    "slot": "s18",
    "f0": F0,
    "f1": F0 + FRAMES,
    "frames": FRAMES,
    "duration": round(DURATION, 4),
    "park": PARK,
    "path": path,
    "error": summary,
    "error_rows": rows,
}

OUT.mkdir(parents=True, exist_ok=True)
(OUT / "s18.json").write_text(json.dumps(doc, indent=2), encoding="utf-8")

print("PIXEL =", round(PIXEL, 6), "u/px ·", round(1 / PIXEL, 2), "px/u")
print("keys:", len(film_poses))
print(json.dumps(summary, indent=2))
print("\nposes:")
for p in film_poses:
    print(p["f"], p["beat"], "p=", p["p"], "t=", p["t"], "r=", p["r"])
