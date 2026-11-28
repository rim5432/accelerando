# Emit the rehearsal's film/systems/s18-path.js from poses/s18.json.
# The adapter replicates camera.js `keyed` cubic + device-frame placement; the pose table is the
# single source of numbers. Run after build-s18.py.
import json
from pathlib import Path

REPO = Path(__file__).resolve().parents[4]
DOC = json.loads((REPO / "stages/stage5/mount/poses/s18.json").read_text(encoding="utf-8"))
OUT = REPO / "stages/stage5/mount/rehearsal/s18/film/systems/s18-path.js"

poses = DOC["path"]["poses"]
# Carry the beat label onto each pose for the readout.
beat_by_f = {p["f"]: p.get("beat", "") for p in poses}

body = f"""// AUTO-GENERATED from stages/stage5/mount/poses/s18.json · do not edit by hand.
// Rehearsal adapter for slot s18: the film `camera.path` pose table, posed through the same
// `keyed` cubic and device-frame placement as film/systems/camera.js. Self-contained on purpose:
// importing timing.js here would make a circular module graph and read FILM/NODES in TDZ.
const F0 = {DOC["f0"]};
const FPS = 30;
const HEIGHT = 1920;

const DISTANCE = 15.5;
const FOV_DEG = 38.0;
const FRAME_H = 2 * DISTANCE * Math.tan((FOV_DEG * Math.PI) / 360);
const PIXEL = FRAME_H / HEIGHT;
const DEG = Math.PI / 180;

export const PATH = {{
  x: {DOC["path"]["x"]},
  z: {DOC["path"]["z"]},
  poses: {json.dumps(poses, indent=2)},
}};

const FRAMES = PATH.poses.map((q) => q.f);

function keyed(values, frames, at) {{
  const n = frames.length;
  let i = 0;
  while (i < n - 2 && at >= frames[i + 1]) i += 1;
  const span = frames[i + 1] - frames[i];
  const u = Math.max(0, Math.min(1, (at - frames[i]) / span));

  const same = (a, b) =>
    a < n && b < n && values[a].every((v, c) => Math.abs(v - values[b][c]) < 1e-12);

  const slope = (k) => {{
    if (same(k, k + 1) || (k > 0 && same(k, k - 1))) return values[k].map(() => 0);
    const frm = Math.max(k - 1, 0);
    const to = Math.min(k + 1, n - 1);
    return values[to].map((v, c) => (v - values[frm][c]) / (frames[to] - frames[frm]));
  }};

  const m0 = slope(i);
  const m1 = slope(i + 1);
  const u2 = u * u;
  const u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1;
  const h10 = u3 - 2 * u2 + u;
  const h02 = -2 * u3 + 3 * u2;
  const h12 = u3 - u2;
  return values[i].map(
    (_, c) =>
      h00 * values[i][c] + h10 * m0[c] * span + h02 * values[i + 1][c] + h12 * m1[c] * span,
  );
}}

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const norm = (a) => {{
  const n = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / n, a[1] / n, a[2] / n];
}};
const cross = (a, b) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
function rotateAxis(v, axis, ang) {{
  const c = Math.cos(ang);
  const s = Math.sin(ang);
  const d = axis[0] * v[0] + axis[1] * v[1] + axis[2] * v[2];
  return [
    v[0] * c + cross(axis, v)[0] * s + axis[0] * d * (1 - c),
    v[1] * c + cross(axis, v)[1] * s + axis[1] * d * (1 - c),
    v[2] * c + cross(axis, v)[2] * s + axis[2] * d * (1 - c),
  ];
}}

function beatAt(frame) {{
  let label = "";
  for (const q of PATH.poses) {{
    if (frame >= q.f) label = q.beat || label;
  }}
  return label;
}}

export function poseAt(t) {{
  const frame = F0 + Math.round(FPS * t);
  const p = keyed(PATH.poses.map((q) => q.p), FRAMES, frame);
  const aim = keyed(PATH.poses.map((q) => q.t), FRAMES, frame);
  const roll = keyed(PATH.poses.map((q) => [q.r]), FRAMES, frame)[0];

  // Device frame, dock-relative px → world units around the rehearsal origin (no journey curve).
  const P = [p[0] * PIXEL, p[1] * PIXEL, p[2] * PIXEL];
  const T = [aim[0] * PIXEL, aim[1] * PIXEL, aim[2] * PIXEL];
  const z = norm(sub(T, P));
  const up = rotateAxis([0, 1, 0], z, roll * DEG);
  const dist = Math.hypot(...sub(T, P));
  return {{
    position: {{ x: P[0], y: P[1], z: P[2] }},
    target: {{ x: T[0], y: T[1], z: T[2] }},
    up: {{ x: up[0], y: up[1], z: up[2] }},
    zoom: DISTANCE / dist,
    rollDeg: roll,
    samples: 1,
    beat: beatAt(frame),
  }};
}}
"""

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(body, encoding="utf-8")
print("wrote", OUT.relative_to(REPO))
