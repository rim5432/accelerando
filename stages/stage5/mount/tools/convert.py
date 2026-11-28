# Mount conversion: probe closed-form paths -> film `camera.path` pose tables, with an
# error table comparing the film `pathPose` (camera.js `keyed` cubic) against the probe
# `poseAt` closed form, frame by frame over the 160-frame window.
#
# Law reconciliation (C28): probes author against d = 15.4008 / 15.401; the film rig holds
# DISTANCE = 15.5. The radial dolly term is re-based to 15.5/zoom; lateral/vertical offsets,
# azimuth, elevation, roll and aim targets are carried unchanged.
#
# Run: python stages/stage5/mount/tools/convert.py
import json
import math
from pathlib import Path

REPO = Path(__file__).resolve().parents[4]
OUT = REPO / "stages" / "stage5" / "mount" / "poses"

# Film rig constants (film/systems/camera.js L15, L21, L25).
DISTANCE = 15.5
FOV_DEG = 38.0
FPS = 30
FRAME_H = 2 * DISTANCE * math.tan(math.radians(FOV_DEG / 2))
PIXEL = FRAME_H / 1920  # world units per film px
PROBE_D = 15.4008
PROBE_D14 = 15.401
FILM_RATIO = DISTANCE / PROBE_D14  # 1.00643, C28 stand-in

DEG = math.pi / 180


def vadd(a, b):
    return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]


def vsub(a, b):
    return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]


def vmul(a, s):
    return [a[0] * s, a[1] * s, a[2] * s]


def vdot(a, b):
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]


def vnorm(a):
    n = math.sqrt(vdot(a, a))
    return [a[0] / n, a[1] / n, a[2] / n]


def vangle(a, b):
    d = max(-1.0, min(1.0, vdot(vnorm(a), vnorm(b))))
    return math.acos(d) / DEG


# --- film `keyed` cubic (camera.js L378-403), replicated exactly -------------------------
def keyed(values, frames, at):
    n = len(frames)
    i = 0
    while i < n - 2 and at >= frames[i + 1]:
        i += 1
    span = frames[i + 1] - frames[i]
    u = max(0.0, min(1.0, (at - frames[i]) / span))

    def same(a, b):
        return all(abs(values[a][c] - values[b][c]) < 1e-12 for c in range(len(values[a])))

    def slope(k):
        if (k + 1 < n and same(k, k + 1)) or (k > 0 and same(k, k - 1)):
            return [0.0] * len(values[k])
        frm = max(k - 1, 0)
        to = min(k + 1, n - 1)
        return [
            (values[to][c] - values[frm][c]) / (frames[to] - frames[frm])
            for c in range(len(values[k]))
        ]

    m0 = slope(i)
    m1 = slope(i + 1)
    u2, u3 = u * u, u * u * u
    h00 = 2 * u3 - 3 * u2 + 1
    h10 = u3 - 2 * u2 + u
    h02 = -2 * u3 + 3 * u2
    h12 = u3 - u2
    return [
        h00 * values[i][c] + h10 * m0[c] * span + h02 * values[i + 1][c] + h12 * m1[c] * span
        for c in range(len(values[i]))
    ]


# --- s13: probe path.js closed form -------------------------------------------------------
AZ = 16 * DEG
EL = 9 * DEG
VIEW = [
    -math.sin(AZ) * math.cos(EL),
    math.sin(EL),
    math.cos(AZ) * math.cos(EL),
]
T0 = [0.0, 2.4, 0.0]

# Probe keys as authored: t (local s), zoom, roll deg, P(u), T(u).
s13_keys_probe = [
    {
        "t": 0.0, "zoom": 0.86, "roll": 0.0,
        "P": vadd(vadd(T0, vmul(VIEW, PROBE_D / 0.86)), [2.8, -2.4, 1.2]),
        "T": [0.5, 1.5, 0.0],
    },
    {
        "t": 0.8078, "zoom": 1.0, "roll": 0.0,
        "P": vadd(T0, vmul(VIEW, PROBE_D)),
        "T": T0[:],
    },
    {
        "t": 3.4909, "zoom": 1.01, "roll": 0.0,
        "P": vadd([0.18, 2.32, 0.0], vmul(VIEW, PROBE_D / 1.01)),
        "T": [0.18, 2.32, 0.0],
    },
    {
        "t": 4.4121, "zoom": 1.03, "roll": -3.4,
        "P": vadd(vadd([1.15, 2.2, 0.0], vmul(VIEW, PROBE_D / 1.03)), [1.6, 0.0, 0.0]),
        "T": [1.15, 2.2, 0.0],
    },
    {
        "t": 5.3333, "zoom": 1.05, "roll": 1.6,
        "P": vadd(T0, vmul(VIEW, PROBE_D / 1.05)),
        "T": T0[:],
    },
]


def s13_probe_pose(t):
    keys = s13_keys_probe
    if t >= keys[-1]["t"]:
        last = keys[-1]
        return {"P": last["P"][:], "T": last["T"][:], "zoom": last["zoom"], "roll": last["roll"]}
    else:
        a, b = keys[0], keys[1]
        for pair in zip(keys, keys[1:]):
            if t <= pair[1]["t"]:
                a, b = pair
                break
    u = max(0.0, min(1.0, (t - a["t"]) / (b["t"] - a["t"])))
    e = u * u * (3 - 2 * u)

    def cr(k):
        return a[k] + (b[k] - a[k]) * e

    P = [
        a["P"][c] + (b["P"][c] - a["P"][c]) * e for c in range(3)
    ]
    T = [a["T"][c] + (b["T"][c] - a["T"][c]) * e for c in range(3)]
    zoom = cr("zoom")
    roll = cr("roll")
    return {"P": P, "T": T, "zoom": zoom, "roll": roll}


# groot-body planBody replication, for the park anchor (root device: park = (0, bbox[4]+0.18, 0)).
VOXEL = 0.24
CUBE = VOXEL * 1.04
PARTS = [
    {"box": [-0.9, 0.9, 1.3, 1.78, -0.5, 0.5]},
    {"box": [-0.95, 0.95, 1.78, 3.75, -0.5, 0.5]},
    {"box": [-0.75, -0.3, 0.0, 1.45, -0.45, 0.45]},
    {"box": [0.3, 0.75, 0.0, 1.45, -0.45, 0.45]},
    {"box": [-1.2, -0.72, 2.04, 3.48, -0.4, 0.4]},
    {"box": [0.72, 1.2, 2.04, 3.48, -0.4, 0.4]},
    {"box": [-0.55, 0.55, 3.93, 5.1, -0.5, 0.5]},
]


def groot_park_y():
    top = -1e9
    for part in PARTS:
        x0, x1, y0, y1, z0, z1 = part["box"]
        y = y0 + VOXEL / 2
        while y < y1:
            top = max(top, y)
            y += VOXEL
    return top + CUBE / 2 + 0.18


S13_PARK = [0.0, groot_park_y(), 0.0]

# --- s14: probe path.js spherical bearings --------------------------------------------------
def station_pos(az_deg, el_deg, d, target):
    az, el = az_deg * DEG, el_deg * DEG
    return [
        target[0] - d * math.sin(az) * math.cos(el),
        target[1] + d * math.sin(el),
        target[2] + d * math.cos(az) * math.cos(el),
    ]


s14_keys_probe = [
    {"t": 0.0, "az": -16.0, "el": 9.0, "d": PROBE_D14, "roll": 0.0, "T": [0.0, 0.25, 0.0]},
    {"t": 1.449, "az": -16.0, "el": 9.0, "d": PROBE_D14, "roll": 0.0, "T": [0.0, 0.25, 0.0]},
    {"t": 3.338, "az": -36.0, "el": 11.0, "d": 14.2, "roll": 12.0, "T": [0.0, 0.25, 0.0]},
    {"t": 5.3333, "az": -22.0, "el": 17.0, "d": 5.6, "roll": 14.0, "T": [0.0, 0.1, 0.0]},
]


def s14_probe_pose(t):
    keys = s14_keys_probe
    if t >= keys[-1]["t"]:
        seg = len(keys) - 2
    else:
        seg = 0
        for i in range(len(keys) - 1):
            if t <= keys[i + 1]["t"]:
                seg = i
                break
    a, b = keys[seg], keys[seg + 1]
    u = max(0.0, min(1.0, (t - a["t"]) / (b["t"] - a["t"])))
    p = u * u * (3 - 2 * u)

    def L(k):
        return a[k] + (b[k] - a[k]) * p

    T = [a["T"][c] + (b["T"][c] - a["T"][c]) * p for c in range(3)]
    P = station_pos(L("az"), L("el"), L("d"), T)
    return {"P": P, "T": T, "zoom": PROBE_D14 / L("d"), "roll": L("roll")}


def build_slot(slot, f0, park, probe_keys, probe_pose, s14=False):
    # Dense keys sampled off the probe closed form: the film `keyed` cubic interpolates
    # Cartesian p/t, while the probe bears az/el/d on a sphere; sparse keys let the two
    # interpolators diverge through the glide and dive. Sampling every 5 frames puts a key
    # on the probe curve itself, so the piecewise cubic tracks the closed form closely.
    # Dolly re-base (C28): the camera->target distance scales 15.5/15.401; the aim and
    # the lateral/vertical terms are carried unchanged.
    STEP = 2
    film_poses = []
    for k in range(0, 160, STEP):
        t = k / FPS
        f = f0 + k
        pr = probe_pose(t)
        P, T = pr["P"], pr["T"]
        d = math.sqrt(sum((P[c] - T[c]) ** 2 for c in range(3)))
        d_film = d * FILM_RATIO
        if d > 1e-9:
            P = [T[c] + (P[c] - T[c]) / d * d_film for c in range(3)]

        def px(L):
            return [
                round((L[0] - park[0]) / PIXEL, 1),
                round((L[1] - park[1]) / PIXEL, 1),
                round((L[2] - park[2]) / PIXEL, 1),
            ]

        film_poses.append({"f": f, "p": px(P), "t": px(T), "r": round(pr["roll"], 2)})
    # Endpoint key at the window's last frame (probe t = duration); skip if the grid
    # already lands on it.
    if film_poses[-1]["f"] != f0 + 159:
        pr = probe_pose(160 / FPS)
        d = math.sqrt(sum((pr["P"][c] - pr["T"][c]) ** 2 for c in range(3)))
        d_film = d * FILM_RATIO
        P = [pr["T"][c] + (pr["P"][c] - pr["T"][c]) / d * d_film for c in range(3)]
        film_poses.append({
            "f": f0 + 159, "p": px(P), "t": px(pr["T"]), "r": round(pr["roll"], 2),
        })

    path = {"x": 0, "z": 0, "poses": film_poses}

    # Error table: probe closed form vs film keyed cubic, every frame of the window.
    frames = [p["f"] for p in film_poses]
    pvals = [p["p"] for p in film_poses]
    tvals = [p["t"] for p in film_poses]
    rvals = [p["r"] for p in film_poses]

    worst = {"pos_px": 0.0, "tangent_px": 0.0, "radial_px": 0.0, "tgt_px": 0.0,
             "fwd_deg": 0.0, "roll_deg": 0.0, "zoom": 0.0}
    worst_at = {}
    rows = []
    for k in range(160):
        t = k / FPS
        f = f0 + k
        pr = probe_pose(t)
        fp = keyed(pvals, frames, f)
        ft = keyed(tvals, frames, f)
        fr = keyed([[r] for r in rvals], frames, f)[0]
        # film px -> u, dock-relative -> local
        fP = [fp[c] * PIXEL + park[c] for c in range(3)]
        fT = [ft[c] * PIXEL + park[c] for c in range(3)]
        delta = [fP[c] - pr["P"][c] for c in range(3)]
        dP = math.sqrt(sum(x * x for x in delta)) / PIXEL
        ray = vnorm(vsub(pr["P"], pr["T"]))
        radial_u = vdot(delta, ray)
        radial_px = radial_u / PIXEL
        tangent_px = math.sqrt(max(0.0, (dP * PIXEL) ** 2 - radial_u ** 2)) / PIXEL
        dT = math.sqrt(sum((fT[c] - pr["T"][c]) ** 2 for c in range(3))) / PIXEL
        fwd_p = vnorm(vsub(pr["T"], pr["P"]))
        fwd_f = vnorm(vsub(fT, fP))
        dF = vangle(fwd_p, fwd_f)
        dR = abs(fr - pr["roll"])
        fzoom = DISTANCE / math.sqrt(sum((fP[c] - fT[c]) ** 2 for c in range(3)))
        dZ = abs(fzoom - pr["zoom"])
        rows.append({"f": f, "pos_px": round(dP, 2), "tangent_px": round(tangent_px, 2),
                     "radial_px": round(radial_px, 2), "tgt_px": round(dT, 2),
                     "fwd_deg": round(dF, 2), "roll_deg": round(dR, 2),
                     "zoom": round(fzoom, 3), "zoom_probe": round(pr["zoom"], 3)})
        for metric, val in (("pos_px", dP), ("tangent_px", tangent_px), ("radial_px", abs(radial_px)),
                            ("tgt_px", dT), ("fwd_deg", dF), ("roll_deg", dR), ("zoom", dZ)):
            if val > worst[metric]:
                worst[metric] = val
                worst_at[metric] = f

    summary = {
        "pixel_per_unit": round(1 / PIXEL, 2),
        "frame_height_units": round(FRAME_H, 4),
        "c28_ratio": round(FILM_RATIO, 5),
        "note": "radial_px is the C28 stand-in: the film rig holds DISTANCE 15.5 against the "
                "probe's 15.4008/15.401, a 0.643% dolly re-base along the view ray; tangent_px "
                "is the residual after that radial component is removed.",
        "worst": {m: round(v, 3) for m, v in worst.items()},
        "worst_at": worst_at,
        "mean": {
            m: round(sum(r[m] for r in rows) / len(rows), 3)
            for m in ("pos_px", "tangent_px", "radial_px", "tgt_px", "fwd_deg", "roll_deg")
        },
    }
    return path, summary, rows


def phase_rows(rows, bounds):
    out = {}
    for name, (lo, hi) in bounds.items():
        sub = [r for r in rows if lo <= r["f"] <= hi]
        out[name] = {
            "frames": f"{sub[0]['f']}–{sub[-1]['f']}",
            "worst_tangent_px": round(max(r["tangent_px"] for r in sub), 2),
            "mean_tangent_px": round(sum(r["tangent_px"] for r in sub) / len(sub), 2),
            "worst_radial_px": round(max(abs(r["radial_px"]) for r in sub), 2),
            "worst_tgt_px": round(max(r["tgt_px"] for r in sub), 2),
            "worst_fwd_deg": round(max(r["fwd_deg"] for r in sub), 2),
        }
    return out


s13_path, s13_summary, s13_rows = build_slot("s13", 1408, S13_PARK, s13_keys_probe, s13_probe_pose)
S14_PARK = [0.0, 0.9, 0.0]
s14_path, s14_summary, s14_rows = build_slot("s14", 1568, S14_PARK, s14_keys_probe, s14_probe_pose, s14=True)

OUT.mkdir(parents=True, exist_ok=True)
s13_phases = phase_rows(s13_rows, {
    "A_fling": (1408, 1431), "B_hold": (1432, 1539), "C_leave": (1540, 1567),
})
s14_phases = phase_rows(s14_rows, {
    "A_fill": (1568, 1610), "B_glide": (1611, 1667), "C_dive": (1668, 1727),
})

NOTES = {
    "pixel": round(PIXEL, 7),
    "frameHeight": round(FRAME_H, 4),
    "park": None,
    "camera": "film deviceFrame (world axes); p/t in park-relative device px; r roll degrees",
    "dollyProbe": PROBE_D,
    "dollyFilm": DISTANCE,
    "dollyResidualU": {
        "zoom1": round(DISTANCE - PROBE_D, 4),
        "zoom113": round((DISTANCE - PROBE_D) / 1.13, 4),
    },
    "dollyResidualPx": {
        "zoom1": round((DISTANCE - PROBE_D) / PIXEL, 2),
        "zoom113": round((DISTANCE - PROBE_D) / 1.13 / PIXEL, 2),
    },
    "dollyResidualPctOfDistance": 0.64,
}

def emit(slot, f0, f1, arrive, park, path, summary, phases, rows):
    notes = dict(NOTES)
    notes["park"] = [round(x, 4) for x in park]
    return {
        "node": slot,
        "window": {"f0": f0, "f1": f1, "arrive": arrive,
                   "frames": f1 - f0, "duration": round((f1 - f0) / FPS, 4), "fps": FPS},
        "path": path,
        "error": {"summary": summary, "phases": phases, "rows": rows},
        "notes": notes,
    }

(OUT / "s13.json").write_text(json.dumps(
    emit("s13", 1408, 1568, 1424, S13_PARK, s13_path, s13_summary, s13_phases, s13_rows),
    indent=2), encoding="utf-8")
(OUT / "s14.json").write_text(json.dumps(
    emit("s14", 1568, 1728, 1584, S14_PARK, s14_path, s14_summary, s14_phases, s14_rows),
    indent=2), encoding="utf-8")

print("PIXEL =", round(PIXEL, 6), " u/px ·", round(1 / PIXEL, 2), " px/u")
print("groot park y =", round(S13_PARK[1], 4))
print("\n=== s13 error ===")
print(json.dumps(s13_summary, indent=2))
print("\n=== s14 error ===")
print(json.dumps(s14_summary, indent=2))
print("\n=== s13 path ===")
print(json.dumps(s13_path, indent=2))
print("\n=== s14 path ===")
print(json.dumps(s14_path, indent=2))
