// Slot 16 · path sweep (stage5/T7.2). Node only — no browser, no render, no lane lock.
//
// Drives `./path.js` frame by frame over the slot's 160 frames (t = 0 … 160/30 s) in the v3
// island's own frame, and prints per frame: d (camera to target), v and a split into the track
// (aim) term and the dolly (P − T) term, zoom and roll. The slot is a stop: the pose is the
// inherited slot-15 reveal endpoint held for the whole window, so track 0, dolly 0, v = a = 0.
//
// Labels (K21): the stop pose, zoom and roll tokens are `designed` against slot 15's endpoint
// (C25); every d, v, a and arc figure below is `computed` by this sweep off the module.
// Run:  node stages/stage5/probes/s16/sweep-path.js
// Log:  stills/sweep-path.log.txt beside this file.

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
const FILM = { width: 1080, height: 1920, fps: 30 };
const FACTS = {
  groundY: 0,
  disc: { center: [0, 0, 0], rx: 12, rz: 13, edgeRadius: 12.5 },
};

const rig = { film: FILM, facts: FACTS };
const path = makePath({ Vector3: V3 }, rig);
const N = 160;
const dt = 1 / FILM.fps;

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

// --- Sweep. -------------------------------------------------------------------------------------
const rows = [];
let arcTrack = 0;
let arcDolly = 0;
let peakV = 0;
let peakA = 0;
let dMin = Infinity;
let dMax = -Infinity;
let rollMin = Infinity;
let rollMax = -Infinity;
let zoomMin = Infinity;
let zoomMax = -Infinity;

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

  arcTrack += vTrack * dt;
  arcDolly += vDolly * dt;
  peakV = Math.max(peakV, vP.length());
  peakA = Math.max(peakA, aP.length());
  dMin = Math.min(dMin, d);
  dMax = Math.max(dMax, d);
  rollMin = Math.min(rollMin, pose.rollDeg);
  rollMax = Math.max(rollMax, pose.rollDeg);
  zoomMin = Math.min(zoomMin, pose.zoom);
  zoomMax = Math.max(zoomMax, pose.zoom);

  rows.push({
    f,
    t: f / FILM.fps,
    zoom: pose.zoom,
    roll: pose.rollDeg,
    d,
    vP: vP.length(),
    vTrack,
    vDolly,
    aP: aP.length(),
    aTrack,
    aDolly,
    P: [P.x, P.y, P.z],
    T: [T.x, T.y, T.z],
  });
}

// --- Reconciliation against slot 15's reveal endpoint (C25 hand-off). ----------------------------
const end = rows[N - 1];
const target = poseAt(N - 1).target;
const EXPECTED = {
  zoom: 0.67,
  d: 15.4008 / 0.67,
  rollDeg: 1,
  target: FACTS.disc.center,
};
const checks = [
  ["zoom ×", end.zoom, EXPECTED.zoom, (x) => x.toFixed(2)],
  ["d (u)", end.d, EXPECTED.d, (x) => x.toFixed(3)],
  ["roll (°)", end.roll, EXPECTED.rollDeg, (x) => x.toFixed(2)],
  ["target x", target.x, EXPECTED.target[0], (x) => x.toFixed(3)],
  ["target y", target.y, EXPECTED.target[1], (x) => x.toFixed(3)],
  ["target z", target.z, EXPECTED.target[2], (x) => x.toFixed(3)],
];

// --- Report. ------------------------------------------------------------------------------------
const lines = [];
const say = (line = "") => lines.push(line);
say("Slot 16 · white-gate path sweep — 160 frames, 30 fps, t 0 … 5.333 s, v3 island frame");
say(
  "Labels: stop pose / zoom / roll = designed (inherited from slot 15's reveal endpoint, C25); d, v, a, arc = computed off the module.",
);
say(
  `Facts: disc centre (${FACTS.disc.center.join(", ")}) · rx ${FACTS.disc.rx} · rz ${FACTS.disc.rz}`,
);
say("");
const head =
  " f  |   t(s) | beat | zoom | roll° |    d(u) |  |vP|  |vTrk| |vDol| |  |aP|  |aTrk| |aDol|";
say(head);
say("-".repeat(head.length));
for (const r of rows) {
  say(
    `${String(r.f).padStart(3)} | ${r.t.toFixed(3)} | hold | ${r.zoom.toFixed(2)} | ${r.roll.toFixed(2)} | ${r.d.toFixed(3)} | ${r.vP.toFixed(3)} | ${r.vTrack.toFixed(3)} | ${r.vDolly.toFixed(3)} | ${r.aP.toFixed(3)} | ${r.aTrack.toFixed(3)} | ${r.aDolly.toFixed(3)}`,
  );
}
say("");
say("Summary [computed off the module]");
say(`  d: ${dMin.toFixed(3)} … ${dMax.toFixed(3)} u (constant ${path.d.toFixed(3)} u)`);
say(
  `  zoom: ×${zoomMin.toFixed(2)} … ×${zoomMax.toFixed(2)} · roll: ${rollMin.toFixed(2)}° … ${rollMax.toFixed(2)}°`,
);
say(
  `  track (aim) arc: ${arcTrack.toFixed(4)} u · dolly arc: ${arcDolly.toFixed(4)} u · total ${(arcTrack + arcDolly).toFixed(4)} u over ${path.duration.toFixed(3)} s`,
);
say(`  peak |vP| ${peakV.toFixed(6)} u/s · peak |aP| ${peakA.toFixed(6)} u/s²`);
say("");
say("Reconciliation vs slot 15 reveal endpoint (C25)");
for (const [name, got, want, fmt] of checks) {
  const ok = Math.abs(got - want) < 1e-9;
  say(`  ${name.padEnd(11)} got ${fmt(got)} · expected ${fmt(want)} · ${ok ? "OK" : "MISMATCH"}`);
}

const report = lines.join("\n");
console.log(report);
const out = join(dirname(fileURLToPath(import.meta.url)), "stills", "sweep-path.log.txt");
writeFileSync(out, report + "\n", "utf8");
console.error(`\nlog: ${out}`);
