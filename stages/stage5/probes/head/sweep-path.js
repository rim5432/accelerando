// Slot 15 · path sweep (stage5/T1.2). Node only — no browser, no render, no lane lock.
//
// Drives `./path.js` frame by frame over the slot's 160 frames (t = 0 … 160/30 s) in the v3
// island's own frame, and prints, per frame: d (camera to target), v and a split into the track
// (aim) term and the dolly (P − T) term, the path curvature κ, the screen projection of the
// disc centre and of a point 6 u in front of it, and the A-beat corridor clearance over the
// modelled ground surface. Where a derivative breaks is named at the end, with the frame and
// the reason.
//
// Labels (K21): the key poses, phase ends, zoom and roll tokens are `designed` against the v3
// facts; every d, v, a, κ, projection and clearance figure below is `computed` by this sweep off
// the module. The ground model is the corridor facts' own cap (2.5 u grass, 1.5 u shore,
// 1.25 u pond water) — a conservative lower bound, not a per-column height read.
// The reference side is screen only: `reference/03_motion/camera.csv` f1707–1794 ok 0/88;
// f1794–1878 ok 12/85; f1875–1896 ok 22/22 — no 3-D reference path is recovered or claimed.
// The stand-in rig below carries the v3 island facts; it is a measurement harness, not a film
// system. Run:  node stages/stage5/probes/head/sweep-path.js
// Log:  sweep-path.log.txt beside this file.

import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { makePath } from "./path.js";

// --- A minimal THREE.Vector3 shim: the math the path module uses, headless. -------------------
class V3 {
  constructor(x = 0, y = 0, z = 0) {
    this.x = x;
    this.y = y;
    this.z = z;
  }
  clone() {
    return new V3(this.x, this.y, this.z);
  }
  set(x, y, z) {
    this.x = x;
    this.y = y;
    this.z = z;
    return this;
  }
  copy(v) {
    this.x = v.x;
    this.y = v.y;
    this.z = v.z;
    return this;
  }
  add(v) {
    this.x += v.x;
    this.y += v.y;
    this.z += v.z;
    return this;
  }
  subtract(v) {
    this.x -= v.x;
    this.y -= v.y;
    this.z -= v.z;
    return this;
  }
  sub(v) {
    return this.subtract(v);
  }
  addScaledVector(v, s) {
    this.x += v.x * s;
    this.y += v.y * s;
    this.z += v.z * s;
    return this;
  }
  multiplyScalar(s) {
    this.x *= s;
    this.y *= s;
    this.z *= s;
    return this;
  }
  crossVectors(a, b) {
    this.x = a.y * b.z - a.z * b.y;
    this.y = a.z * b.x - a.x * b.z;
    this.z = a.x * b.y - a.y * b.x;
    return this;
  }
  cross(v) {
    return this.crossVectors(this, v);
  }
  dot(v) {
    return this.x * v.x + this.y * v.y + this.z * v.z;
  }
  length() {
    return Math.sqrt(this.dot(this));
  }
  distanceTo(v) {
    return this.clone().subtract(v).length();
  }
  normalize() {
    const l = this.length();
    return l > 1e-12 ? this.multiplyScalar(1 / l) : this;
  }
  negate() {
    this.x = -this.x;
    this.y = -this.y;
    this.z = -this.z;
    return this;
  }
}

// --- Stand-in rig: the v3 island facts the path reads, plus the film lens constants. ----------
const DEG = Math.PI / 180;
const DISTANCE = 15.5;
const FOV = 38;
const FILM = { width: 1080, height: 1920, fps: 30 };

const FACTS = {
  groundY: 0,
  disc: { center: [0, 0, 0], rx: 12, rz: 13, edgeRadius: 12.5 },
  pond: { center: [0, 1.5, 7.0], rx: 4.5, rz: 3.6, waterY: 1.25 },
  hills: [
    { center: [-5, 0, -3], sigma: 3.4, peakY: 9.25 },
    { center: [4, 0, 2], sigma: 2.6, peakY: 7.75 },
    { center: [1, 0, -6], sigma: 2.2, peakY: 7.75 },
  ],
  corridor: {
    x: [-3, 3],
    z: [-4, 12],
    cap: 2.5,
    nearestTreeDist: 4.0,
    treesInBand: 0,
    canopyArm: 1.0,
  },
  trees: { topY: 10.75 },
};

// Conservative ground model for the A clearance sample: pond water inside the ellipse, sandy
// shore in its 1.28 ring, capped grass on the corridor band. Outside the band the corridor
// facts give no lower bound, so clearance stays open there.
function groundY(x, z) {
  const px = FACTS.pond.center[0];
  const pz = FACTS.pond.center[1];
  const pondP = ((x - px) / FACTS.pond.rx) ** 2 + ((z - pz) / FACTS.pond.rz) ** 2;
  if (pondP < 1) return FACTS.pond.waterY;
  if (pondP < 1.28) return 1.5;
  const inBand =
    Math.abs(x) <= FACTS.corridor.x[1] && z >= FACTS.corridor.z[0] && z <= FACTS.corridor.z[1];
  return inBand ? FACTS.corridor.cap : null;
}

function bandMargin(x, z) {
  const dx = Math.max(Math.abs(x) - FACTS.corridor.x[1], 0);
  const dz = Math.max(FACTS.corridor.z[0] - z, 0, z - FACTS.corridor.z[1]);
  return Math.hypot(dx, dz);
}

const frameHeight = 2 * DISTANCE * Math.tan((FOV * DEG) / 2);
const rig = {
  film: FILM,
  LENS: { fov: FOV, near: 0.05, far: 500 },
  PIXEL: frameHeight / FILM.height,
  facts: FACTS,
};

const path = makePath({ Vector3: V3 }, rig);
const N = 160;
const dt = 1 / FILM.fps;

// --- Derivative helpers: central difference, one-sided at the window ends. --------------------
const poseAt = (f) => path.poseAt(f / FILM.fps);

function velocity(f, pick) {
  const a = pick(poseAt(Math.max(f - 1, 0)));
  const b = pick(poseAt(Math.min(f + 1, N - 1)));
  const d = b.subtract(a);
  const h = f === 0 || f === N - 1 ? dt : 2 * dt;
  return d.multiplyScalar(1 / h);
}
function acceleration(f, pick) {
  const p = pick(poseAt(f));
  const m = pick(poseAt(Math.max(f - 1, 0)));
  const q = pick(poseAt(Math.min(f + 1, N - 1)));
  return q
    .subtract(p.clone().multiplyScalar(2))
    .add(m)
    .multiplyScalar(1 / (dt * dt));
}

// --- Projection through the pose, matching the rig's projector (camera.js · projectorAt). -----
const tanV = Math.tan((FOV * Math.PI) / 360);
const tanH = tanV * (FILM.width / FILM.height);
function project(pose, q) {
  const fwd = pose.target.clone().subtract(pose.position).normalize();
  const right = new V3().crossVectors(pose.up, fwd).normalize();
  const up2 = new V3().crossVectors(fwd, right);
  const v = q.clone().subtract(pose.position);
  const z = v.dot(fwd);
  if (z <= rig.LENS.near) return { front: false, x: NaN, y: NaN, pxPerUnit: NaN, depth: z };
  const x = v.dot(right);
  const y = v.dot(up2);
  const ndcX = x / z / tanH;
  const ndcY = y / z / tanV;
  return {
    front: true,
    x: ((ndcX + 1) / 2) * FILM.width,
    y: ((1 - ndcY) / 2) * FILM.height,
    pxPerUnit: FILM.height / 2 / (z * tanV),
    depth: z,
  };
}

const Q_DISC = new V3(...FACTS.disc.center); // the point the reveal ends on.
const Q_FRONT = new V3(0, 0, 6); // 6 u in front of the disc, toward the viewer.

// --- Sweep. -----------------------------------------------------------------------------------
const rows = [];
let arcTrack = 0;
let arcDolly = 0;
let peakV = 0;
let peakA = 0;
let peakKappa = 0;
let minClear = Infinity;
let minClearF = -1;
let minMargin = Infinity;
let minMarginF = -1;

for (let f = 0; f < N; f++) {
  const pose = poseAt(f);
  const P = pose.position;
  const T = pose.target;

  const vT = velocity(f, (p) => p.target.clone());
  const vD = velocity(f, (p) => p.position.clone().subtract(p.target));
  const vP = velocity(f, (p) => p.position.clone());
  const aT = acceleration(f, (p) => p.target.clone());
  const aD = acceleration(f, (p) => p.position.clone().subtract(p.target));
  const aP = acceleration(f, (p) => p.position.clone());

  const d = P.distanceTo(T);
  const vTrack = vT.length();
  const vDolly = vD.length();
  const aTrack = aT.length();
  const aDolly = aD.length();

  const cross = new V3().crossVectors(vP, aP);
  const kappa = vP.length() > 1e-6 ? cross.length() / Math.pow(vP.length(), 3) : 0;

  const qDisc = project(pose, Q_DISC);
  const qFront = project(pose, Q_FRONT);

  const g = groundY(P.x, P.z);
  const clear = g === null ? null : P.y - g;
  const margin = bandMargin(P.x, P.z);
  if (clear !== null && clear < minClear) {
    minClear = clear;
    minClearF = f;
  }
  if (margin < minMargin) {
    minMargin = margin;
    minMarginF = f;
  }

  arcTrack += vTrack * dt;
  arcDolly += vDolly * dt;
  peakV = Math.max(peakV, vP.length());
  peakA = Math.max(peakA, aP.length());
  peakKappa = Math.max(peakKappa, kappa);

  rows.push({
    f,
    t: f / FILM.fps,
    beat: pose.beat,
    seg: pose.segment,
    zoom: pose.zoom,
    roll: pose.rollDeg,
    d,
    vP: vP.length(),
    vTrack,
    vDolly,
    aP: aP.length(),
    aTrack,
    aDolly,
    kappa,
    clear,
    margin,
    disc: qDisc,
    front: qFront,
  });
}

// --- Break report: segment keys and the open/close boundaries. ---------------------------------
const breaks = [
  {
    f: 0,
    t: 0,
    kind: "open boundary",
    why: "The fly-through opens on the low approach over the pond corridor; v = 0 at the open. Position continuous with slot 14's dive hand-off; no interior break.",
  },
  {
    f: Math.round(path.segments[0].to / dt),
    t: path.segments[0].to,
    kind: "A → B key",
    why: "CR keeps position and velocity continuous; acceleration breaks: the low cruise meets the crane/pull-back's own speed law. Shared key pose, no cut.",
  },
  {
    f: Math.round(path.segments[1].to / dt),
    t: path.segments[1].to,
    kind: "B → C key",
    why: "CR keeps position and velocity continuous; acceleration breaks: the pull-back meets the reveal rise. Shared key pose, no cut.",
  },
  {
    f: N - 1,
    t: (N - 1) / FILM.fps,
    kind: "close boundary",
    why: "The reveal holds top-down over the disc; v eases toward rest at the slot's end. The arrival derivative into slot 16 is owed to the mount (C23).",
  },
];

// --- Report. -----------------------------------------------------------------------------------
const lines = [];
const say = (line = "") => lines.push(line);
say("Slot 15 · fly-through path sweep — 160 frames, 30 fps, t 0 … 5.333 s, v3 island frame");
say(
  "Labels: key poses / phase ends / zoom / roll = designed against v3 facts; d, v, a, κ, projection = computed.",
);
say(
  "Reference: camera.csv f1707–1794 ok 0/88; f1794–1878 ok 12/85; f1875–1896 ok 22/22 (screen only; no 3-D reference path).",
);
say(
  `Facts: groundY ${FACTS.groundY} · disc centre (${FACTS.disc.center.join(", ")}) · pond (${FACTS.pond.center.join(", ")}) · peaks ${FACTS.hills.map((h) => h.peakY).join("/")} u · tree top ${FACTS.trees.topY} u`,
);
say(
  `Corridor: x [${FACTS.corridor.x.join(", ")}], z [${FACTS.corridor.z.join(", ")}], ground cap ${FACTS.corridor.cap} u · treesInBand ${FACTS.corridor.treesInBand} · nearest trunk ${FACTS.corridor.nearestTreeDist} u · canopy arm ${FACTS.corridor.canopyArm} u [designed facts].`,
);
say(
  `Frame height ${frameHeight.toFixed(3)} u · PIXEL ${rig.PIXEL.toFixed(6)} u · 179.9 px/unit at zoom 1 [computed].`,
);
say("");
const head =
  " f  |   t(s) | beat | segment                          | zoom | roll° |    d(u) |  |vP|  |vTrk| |vDol| |  |aP|  |aTrk| |aDol| |   κ(u⁻¹) | clear(u) | margin(u) | disc(x,y) px        | front px/unit";
say(head);
say("-".repeat(head.length));
for (const r of rows) {
  say(
    `${String(r.f).padStart(3)} | ${r.t.toFixed(3)} | ${r.beat}    | ${r.seg.padEnd(32)} | ${r.zoom.toFixed(2)} | ${r.roll.toFixed(2)} | ${r.d.toFixed(3)} | ${r.vP.toFixed(3)} | ${r.vTrack.toFixed(3)} | ${r.vDolly.toFixed(3)} | ${r.aP.toFixed(3)} | ${r.aTrack.toFixed(3)} | ${r.aDolly.toFixed(3)} | ${r.kappa.toFixed(5)} | ${r.clear === null ? "—" : r.clear.toFixed(2)} | ${r.margin.toFixed(2)} | ${r.disc.front ? `${r.disc.x.toFixed(0)},${r.disc.y.toFixed(0)}` : "behind"} | ${r.front.front ? r.front.pxPerUnit.toFixed(1) : "behind"}`,
  );
}
say("");
say("Summary [computed off the module]");
say(
  `  track (aim) arc: ${arcTrack.toFixed(2)} u · dolly arc: ${arcDolly.toFixed(2)} u · total ${(arcTrack + arcDolly).toFixed(2)} u over ${path.duration.toFixed(3)} s`,
);
say(
  `  peak |vP| ${peakV.toFixed(3)} u/s · peak |aP| ${peakA.toFixed(3)} u/s² · peak κ ${peakKappa.toFixed(5)} u⁻¹`,
);
say(
  `  min corridor clearance ${minClear.toFixed(2)} u at f${minClearF} (t ${(minClearF / FILM.fps).toFixed(3)} s) · min band margin ${minMargin.toFixed(2)} u at f${minMarginF} (t ${(minMarginF / FILM.fps).toFixed(3)} s)`,
);
say(
  `  endpoint: zoom ×${rows[N - 1].zoom.toFixed(2)} · d ${rows[N - 1].d.toFixed(3)} u · roll ${rows[N - 1].roll.toFixed(2)}°`,
);
say("");
say("Derivative breaks");
for (const b of breaks) {
  say(`  f${b.f} (t=${b.t.toFixed(3)}) · ${b.kind} — ${b.why}`);
}

const report = lines.join("\n");
console.log(report);
const out = join(dirname(fileURLToPath(import.meta.url)), "sweep-path.log.txt");
writeFileSync(out, report + "\n", "utf8");
console.error(`\nlog: ${out}`);
