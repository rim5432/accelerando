// Mount-batch pose translator: probe path.js -> film `node.camera.path` pose table.
//
// Runs headless in Node: a minimal THREE stub carries the probe's Vector3 math; the probe's own
// path.js analytic functions are imported unchanged, so every sampled pose is the probe's pose,
// not a re-derivation. The film rig's `keyed` / `pathPose` place math is replicated here to
// measure the translation error on the same instances.
//
// Usage:
//   node stages/stage5/mount/tools/pose-build.mjs s11
//   node stages/stage5/mount/tools/pose-build.mjs s12
//
// Output: stages/stage5/mount/poses/<slot>.json, and an error summary on stdout.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import * as pathMod from "node:path"; const pathJoin = pathMod.join;
import { dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = pathJoin(HERE, "..", "..", "..", "..");

// ---- Film rig constants (film/systems/camera.js; film/timing.js) ----
const DISTANCE = 15.5;
const FOV = 38;
const HEIGHT = 1920;
const WIDTH = 1080;
const FPS = 30;
const FRAME_HEIGHT = 2 * DISTANCE * Math.tan((FOV / 2 * Math.PI) / 180);
const PIXEL = FRAME_HEIGHT / HEIGHT;

// ---- Minimal THREE stub: only what path.js / the facts layout touch ----
class V3 {
  constructor(x = 0, y = 0, z = 0) {
    this.x = x; this.y = y; this.z = z;
  }
  clone() { return new V3(this.x, this.y, this.z); }
  copy(v) { this.x = v.x; this.y = v.y; this.z = v.z; return this; }
  set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; }
  add(v) { this.x += v.x; this.y += v.y; this.z += v.z; return this; }
  addScaledVector(v, s) { this.x += v.x * s; this.y += v.y * s; this.z += v.z * s; return this; }
  sub(v) { this.x -= v.x; this.y -= v.y; this.z -= v.z; return this; }
  lerp(v, k) { this.x += (v.x - this.x) * k; this.y += (v.y - this.y) * k; this.z += (v.z - this.z) * k; return this; }
  distanceTo(v) { return Math.hypot(this.x - v.x, this.y - v.y, this.z - v.z); }
  length() { return Math.hypot(this.x, this.y, this.z); }
  lengthSq() { return this.x ** 2 + this.y ** 2 + this.z ** 2; }
  normalize() { const l = this.length() || 1; this.x /= l; this.y /= l; this.z /= l; return this; }
  crossVectors(a, b) {
    this.x = a.y * b.z - a.z * b.y;
    this.y = a.z * b.x - a.x * b.z;
    this.z = a.x * b.y - a.y * b.x;
    return this;
  }
  applyAxisAngle() { return this; }
}
const THREE = { Vector3: V3, Color: class { constructor() { this.r = this.g = this.b = 0; } multiplyScalar() { return this; } } };

// ---- s11 facts layout, replicated from film/devices/search-tree.js planTree (pure layout) ----
const SEARCH_TREE_SEED = 1120;
const MAX_DEPTH = 8;
const LEN0 = 1.55;
const LEN_K = 0.88;
const GROW_SPREAD = 0.16;
const ROOT_PT = [0, -4.2, 0];

function lcg(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
function normalize(v) {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
}
function planTree(seed) {
  const chance = lcg(seed);
  const nodes = [{ p: [...ROOT_PT], dir: [0, 1, 0], depth: 0, parent: -1, children: [], lit: false, birth: 0 }];
  const queue = [0];
  while (queue.length) {
    const pi = queue.shift();
    const parent = nodes[pi];
    if (parent.depth >= MAX_DEPTH) continue;
    const kids = parent.depth === 0 ? 3 : chance() < 0.12 ? 1 : chance() < 0.62 ? 2 : 3;
    for (let k = 0; k < kids; k++) {
      const L = LEN0 * Math.pow(LEN_K, parent.depth);
      const spread = 0.3 + chance() * 0.3;
      const az = chance() * Math.PI * 2;
      const lat = [Math.cos(az), 0, Math.sin(az)];
      const dir = normalize([
        parent.dir[0] + lat[0] * Math.sin(spread) + 0.12,
        parent.dir[1] + Math.cos(spread) * 0.5 + 0.1,
        parent.dir[2] + lat[2] * Math.sin(spread),
      ]);
      const p = [
        parent.p[0] + dir[0] * L,
        parent.p[1] + dir[1] * L,
        parent.p[2] + dir[2] * L + (chance() - 0.5) * 0.5,
      ];
      const child = { p, dir, depth: parent.depth + 1, parent: pi, children: [], lit: false, birth: Math.max(0, parent.depth + 1 - 2) * GROW_SPREAD };
      nodes.push(child);
      parent.children.push(nodes.length - 1);
      queue.push(nodes.length - 1);
    }
  }
  const aim = normalize([0.5, 1, 0]);
  const litChain = [0];
  nodes[0].lit = true;
  let cur = 0;
  while (nodes[cur].children.length) {
    let best = nodes[cur].children[0];
    let bestScore = -Infinity;
    for (const c of nodes[cur].children) {
      const d = nodes[c].dir;
      const score = d[0] * aim[0] + d[1] * aim[1] + d[2] * aim[2];
      if (score > bestScore) { bestScore = score; best = c; }
    }
    cur = best;
    nodes[cur].lit = true;
    litChain.push(cur);
  }
  return { nodes, litChain };
}

function s11Facts() {
  const { nodes, litChain } = planTree(SEARCH_TREE_SEED);
  let minX = Infinity, minY = Infinity, minZ = Infinity, maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
  for (const n of nodes) {
    minX = Math.min(minX, n.p[0]); minY = Math.min(minY, n.p[1]); minZ = Math.min(minZ, n.p[2]);
    maxX = Math.max(maxX, n.p[0]); maxY = Math.max(maxY, n.p[1]); maxZ = Math.max(maxZ, n.p[2]);
  }
  const tip = nodes[litChain[litChain.length - 1]].p;
  return {
    root: [...ROOT_PT],
    park: [...tip],
    centre: [(minX + maxX) / 2, (minY + maxY) / 2, (minZ + maxZ) / 2],
    bbox: { min: [minX, minY, minZ], max: [maxX, maxY, maxZ] },
  };
}

// ---- Film keyed() replica (camera.js L378-403) ----
function keyed(values, frames, at) {
  let i = 0;
  while (i < frames.length - 2 && at >= frames[i + 1]) i++;
  const span = frames[i + 1] - frames[i];
  const u = Math.min(Math.max((at - frames[i]) / span, 0), 1);
  const same = (a, b) =>
    values[a] && values[b] && values[a].every((v, c) => v === values[b][c]);
  const slope = (k) => {
    if (same(k, k + 1) || (k > 0 && same(k, k - 1))) return values[k].map(() => 0);
    const from = Math.max(k - 1, 0);
    const to = Math.min(k + 1, frames.length - 1);
    return values[k].map((v, c) => (values[to][c] - values[from][c]) / (frames[to] - frames[from]));
  };
  const m0 = slope(i), m1 = slope(i + 1);
  const u2 = u * u, u3 = u2 * u;
  return values[i].map(
    (v, c) =>
      (2 * u3 - 3 * u2 + 1) * v +
      (u3 - 2 * u2 + u) * m0[c] * span +
      (-2 * u3 + 3 * u2) * values[i + 1][c] +
      (u3 - u2) * m1[c] * span,
  );
}

const SLOTS = {
  s11: {
    f0: 1120, f1: 1264, arrive: 1136,
    probePath: "stages/stage5/probes/s11/path.js",
    facts: s11Facts(),
    cadence: { A: 1, B: 1, C: 1, D: 3, E: 2 },
  },
  s12: {
    f0: 1264, f1: 1408, arrive: 1280,
    probePath: "stages/stage5/probes/s12/path.js",
    facts: null,
    cadence: { A: 1, B: 2, C: 1 },
  },
};

const slot = process.argv[2];
const cfg = SLOTS[slot];
if (!cfg) throw new Error(`unknown slot ${slot}`);

const { makePath } = await import(pathToFileURL(pathJoin(ROOT, cfg.probePath)).href);
const path = makePath(THREE, cfg.facts ?? undefined);

const DURATION = (cfg.f1 - cfg.f0) / FPS;

// Sample the probe at every frame of the window.
const probe = [];
for (let f = cfg.f0; f < cfg.f1; f++) {
  const t = (f - cfg.f0) / FPS;
  const p = path.poseAt(t);
  probe.push({
    f, t,
    P: [p.position.x, p.position.y, p.position.z],
    T: [p.target.x, p.target.y, p.target.z],
    roll: p.rollDeg ?? 0,
    zoom: p.zoom,
    beat: p.beat,
  });
}

// Park-relative, in device-frame px (path.x / path.z stay 0; the y convention subtracts park too).
const park = cfg.facts ? cfg.facts.park : [-1.85, 0.02, 0];
const toPx = (v) => [
  +((v[0] - park[0]) / PIXEL).toFixed(3),
  +((v[1] - park[1]) / PIXEL).toFixed(3),
  +((v[2] - park[2]) / PIXEL).toFixed(3),
];

// ---- Key selection: beat boundaries + a per-beat cadence; fast beats get a key every frame ----
function buildKeys() {
  const keyF = new Set();
  for (const p of probe) {
    const cad = cfg.cadence[p.beat] ?? 2;
    if ((p.f - cfg.f0) % cad === 0) keyF.add(p.f);
  }
  // beat boundaries: first frame of each beat and last frame of each beat
  let lastBeat = probe[0].beat;
  for (let i = 1; i < probe.length; i++) {
    if (probe[i].beat !== lastBeat) {
      keyF.add(probe[i - 1].f); keyF.add(probe[i].f);
      lastBeat = probe[i].beat;
    }
  }
  keyF.add(probe[0].f); keyF.add(probe[probe.length - 1].f);
  return [...keyF].sort((a, b) => a - b).map((f) => {
    const p = probe.find((q) => q.f === f);
    return { f, p: toPx(p.P), t: toPx(p.T), r: +p.roll.toFixed(3) };
  });
}

// Replicate film pathPose in device-frame px (origin/basis cancel out in the comparison).
function filmPose(keys, f) {
  const frames = keys.map((k) => k.f);
  const p = keyed(keys.map((k) => k.p), frames, f);
  const aim = keyed(keys.map((k) => k.t), frames, f);
  const [roll] = keyed(keys.map((k) => [k.r]), frames, f);
  const forward = new V3(aim[0] - p[0], aim[1] - p[1], aim[2] - p[2]).normalize();
  return { p, aim, roll, forward };
}

function compare(keys) {
  let maxPos = 0, maxTgt = 0, maxRoll = 0, maxAng = 0;
  let worstPos = null, worstTgt = null, worstAng = null;
  for (const q of probe) {
    const fp = filmPose(keys, q.f);
    const pp = toPx(q.P), tt = toPx(q.T);
    const dPos = Math.hypot(fp.p[0] - pp[0], fp.p[1] - pp[1], fp.p[2] - pp[2]);
    const dTgt = Math.hypot(fp.aim[0] - tt[0], fp.aim[1] - tt[1], fp.aim[2] - tt[2]);
    const dRoll = Math.abs(fp.roll - q.roll);
    const pf = new V3(q.T[0] - q.P[0], q.T[1] - q.P[1], q.T[2] - q.P[2]).normalize();
    const dot = Math.max(-1, Math.min(1, fp.forward.x * pf.x + fp.forward.y * pf.y + fp.forward.z * pf.z));
    const ang = (Math.acos(dot) * 180) / Math.PI;
    if (dPos > maxPos) { maxPos = dPos; worstPos = q; }
    if (dTgt > maxTgt) { maxTgt = dTgt; worstTgt = q; }
    if (dRoll > maxRoll) maxRoll = dRoll;
    if (ang > maxAng) { maxAng = ang; worstAng = q; }
  }
  return { maxPos, maxTgt, maxRoll, maxAng, worstPos, worstTgt, worstAng };
}

let keys = buildKeys();
let err = compare(keys);

// Dolly-law residual: probe d = 15.4008/zoom, film d = DISTANCE/zoom.
const DOLLY_PROBE = 15.4008;
const residual = (zoom) => (DISTANCE - DOLLY_PROBE) / zoom;
const residualU = { zoom1: residual(1), zoom113: residual(1.13) };
const residualPx = { zoom1: residualU.zoom1 / PIXEL, zoom113: residualU.zoom113 / PIXEL };

const out = {
  node: slot,
  window: { f0: cfg.f0, f1: cfg.f1, arrive: cfg.arrive, duration: +DURATION.toFixed(4), fps: FPS },
  path: { x: 0, z: 0, poses: keys },
  notes: {
    pixel: +PIXEL.toFixed(7),
    frameHeight: +FRAME_HEIGHT.toFixed(4),
    park,
    camera: "film deviceFrame (world axes); p/t in park-relative device px; r roll degrees",
    dollyProbe: DOLLY_PROBE,
    dollyFilm: DISTANCE,
    dollyResidualU: residualU,
    dollyResidualPx: residualPx,
    dollyResidualPctOfDistance: +((100 * (DISTANCE - DOLLY_PROBE)) / DISTANCE).toFixed(3),
  },
};

mkdirSync(pathJoin(HERE, "..", "poses"), { recursive: true });
writeFileSync(pathJoin(HERE, "..", "poses", `${slot}.json`), JSON.stringify(out, null, 2) + "\n", "utf8");

console.log(`\n=== ${slot} ===`);
console.log(`keys: ${keys.length} (per-beat cadence ${JSON.stringify(cfg.cadence)}), window f${cfg.f0}–${cfg.f1}, arrive f${cfg.arrive}`);
console.log(`park: [${park.map((v) => v.toFixed(3)).join(", ")}]`);
console.log(`PIXEL ${PIXEL.toFixed(7)} u/px · FRAME_HEIGHT ${FRAME_HEIGHT.toFixed(4)} u`);
console.log(`max position diff : ${err.maxPos.toFixed(3)} px ${err.worstPos ? `@ f${err.worstPos.f} ${err.worstPos.beat}` : ""}`);
console.log(`max target diff   : ${err.maxTgt.toFixed(3)} px ${err.worstTgt ? `@ f${err.worstTgt.f} ${err.worstTgt.beat}` : ""}`);
console.log(`max roll diff     : ${err.maxRoll.toFixed(3)} deg`);
console.log(`max aim angle     : ${err.maxAng.toFixed(4)} deg ${err.worstAng ? `@ f${err.worstAng.f} ${err.worstAng.beat}` : ""}`);
console.log(`dolly residual    : ${residualU.zoom1.toFixed(4)} u @zoom1 (${residualPx.zoom1.toFixed(2)} px), ${residualU.zoom113.toFixed(4)} u @zoom1.13 (${residualPx.zoom113.toFixed(2)} px) = ${out.notes.dollyResidualPctOfDistance}% of DISTANCE`);
// per-beat position error
for (const b of [...new Set(probe.map((p) => p.beat))]) {
  const sub = probe.filter((q) => q.beat === b);
  let m = 0;
  for (const q of sub) {
    const fp = filmPose(keys, q.f);
    const pp = toPx(q.P);
    m = Math.max(m, Math.hypot(fp.p[0] - pp[0], fp.p[1] - pp[1], fp.p[2] - pp[2]));
  }
  console.log(`  beat ${b}: max ${m.toFixed(3)} px over ${sub.length} f`);
}

