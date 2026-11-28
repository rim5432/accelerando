// Headless eval for s15 mount: (1) planIsland facts for root vs probe island bodies;
// (2) probe path.js CR spline sampled at the mount beat keys, converted to film
// device-frame px per film/systems/camera.js · pathPose.
// Read-only wrt film/ and probes/; writes only stdout JSON.
import { readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../../../../../");

const PALETTE = {
  leaf: "#7CBF5A", loam: "#B98A63", water: "#4E7FA8", sky: "#B7C5D3",
};

function loadPlanIsland(file) {
  let src = readFileSync(file, "utf8");
  src = src.replace(/^import .*$/gm, "").replace(/^export /gm, "");
  const sandbox = { PALETTE, Math, console };
  vm.createContext(sandbox);
  return vm.runInContext(src + "\n; planIsland", sandbox);
}

const rootPlan = loadPlanIsland(path.join(ROOT, "film/devices/voxel-world.js"));
const probePlan = loadPlanIsland(path.join(ROOT, "stages/stage5/probes/s15/modules/island.js"));

const root = rootPlan();
const probe = probePlan();

function facts(f) {
  return {
    count: f.count,
    byToken: f.byToken,
    trees: f.trees.count,
    pond: f.facts.pond,
    corridor: f.facts.corridor,
    bbox: f.facts.bbox,
  };
}

// ---- constants copied from film/systems/camera.js ----
const DISTANCE = 15.5;
const FOV = 38;
const FRAME_HEIGHT = 2 * DISTANCE * Math.tan((FOV * Math.PI) / 360);
const FILM_HEIGHT = 1920;
const PIXEL = FRAME_HEIGHT / FILM_HEIGHT; // world units per px
const PROBE_DOLLY = 15.4008;

// ---- probe path.js (stages/stage5/probes/s15/path.js), verbatim math ----
const DEG = Math.PI / 180;
const clamp01 = (p) => Math.min(Math.max(p, 0), 1);

function crScalar(k0, k1, k2, k3, p) {
  const p2 = p * p;
  const p3 = p2 * p;
  return (
    0.5 *
    (2 * k1 +
      (-k0 + k2) * p +
      (2 * k0 - 5 * k1 + 4 * k2 - k3) * p2 +
      (-k0 + 3 * k1 - 3 * k2 + k3) * p3)
  );
}
function crVec(k0, k1, k2, k3, p) {
  const p2 = p * p;
  const p3 = p2 * p;
  const out = [2 * k1[0], 2 * k1[1], 2 * k1[2]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
  const r = [0, 0, 0];
  for (let c = 0; c < 3; c++) {
    r[c] = 0.5 * (
      2 * k1[c] +
      (k2[c] - k0[c]) * p +
      (2 * k0[c] - 5 * k1[c] + 4 * k2[c] - k3[c]) * p2 +
      (-k0[c] + 3 * k1[c] - 3 * k2[c] + k3[c]) * p3
    );
  }
  return r;
}

const d3 = PROBE_DOLLY / 0.67;
const keys = [
  { P: [-1.2, 5.3, -2.5], T: [0, 3.6, 2.0], zoom: 1.0, roll: 0, beat: "A" },
  { P: [1.2, 5.3, 7.0], T: [0, 3.8, 10.0], zoom: 1.0, roll: 0, beat: "A" },
  { P: [3.0, 19.0, 15.0], T: [0, 12.0, 0.0], zoom: 0.8, roll: 6, beat: "B" },
  { P: [0, d3, 0], T: [0, 0, 0], zoom: 0.67, roll: 1, beat: "C" },
];
const segments = [
  { from: 0, to: 2.4, beat: "A" },
  { from: 2.4, to: 4.3333333333, beat: "B" },
  { from: 4.3333333333, to: 160 / 30, beat: "C" },
];

function sample(t) {
  const duration = 160 / 30;
  const tc = clamp01(t / duration) * duration;
  let i = 0;
  while (i < segments.length - 1 && tc > segments[i].to) i++;
  const seg = segments[i];
  const p = clamp01((tc - seg.from) / (seg.to - seg.from));
  const k0 = keys[Math.max(i - 1, 0)];
  const k1 = keys[i];
  const k2 = keys[i + 1];
  const k3 = keys[Math.min(i + 2, keys.length - 1)];
  return {
    P: crVec(k0.P, k1.P, k2.P, k3.P, p),
    T: crVec(k0.T, k1.T, k2.T, k3.T, p),
    zoom: crScalar(k0.zoom, k1.zoom, k2.zoom, k3.zoom, p),
    roll: crScalar(k0.roll, k1.roll, k2.roll, k3.roll, p),
    beat: seg.beat,
  };
}

// Mount beat keys: film frame, local frame, local t, label. Hand-densified along the probe CR
// at the B/C turn and the nadir settle so the film Hermite (camera.js · keyed) tracks it.
const SLOT_START = 1728;
const beats = [
  { f: 1728, label: "fly-start", state: "飞越起" },
  { f: 1736, label: "fly-a1", state: "飞越" },
  { f: 1744, label: "fly-a2", state: "飞越" },
  { f: 1764, label: "fly-mid", state: "飞越中" },
  { f: 1784, label: "fly-a4", state: "飞越" },
  { f: 1792, label: "fly-a5", state: "飞越" },
  { f: 1800, label: "crane-start", state: "摇臂起点" },
  { f: 1807, label: "crane-b1", state: "摇臂" },
  { f: 1815, label: "crane-b2", state: "摇臂" },
  { f: 1829, label: "crane-mid", state: "摇臂中" },
  { f: 1837, label: "crane-b3", state: "摇臂" },
  { f: 1844, label: "pull-back", state: "回拉" },
  { f: 1851, label: "pull-back2", state: "回拉" },
  { f: 1856, label: "pull-back3", state: "回拉" },
  { f: 1858, label: "reveal", state: "揭示" },
  { f: 1861, label: "reveal2", state: "揭示" },
  { f: 1865, label: "hold-first", state: "hold首帧" },
  { f: 1869, label: "hold-mid0", state: "hold中" },
  { f: 1872, label: "hold-mid", state: "hold中" },
  { f: 1876, label: "hold-mid2", state: "hold中" },
  { f: 1883, label: "hold-mid3", state: "hold中" },
  { f: 1887, label: "hold-last", state: "hold末帧" },
];

const px = (u) => u / PIXEL;
const poseRows = beats.map((b) => {
  const local = b.f - SLOT_START;
  const t = local / 30;
  const s = sample(t);
  const d = Math.hypot(...s.P.map((v, i) => v - s.T[i]));
  const zoomProbe = PROBE_DOLLY / d;
  const zoomFilm = DISTANCE / d;
  return {
    filmFrame: b.f,
    localFrame: local,
    t: +t.toFixed(4),
    label: b.label,
    state: b.state,
    beat: s.beat,
    P_u: s.P.map((v) => +v.toFixed(4)),
    T_u: s.T.map((v) => +v.toFixed(4)),
    P_px: s.P.map((v) => +px(v).toFixed(2)),
    T_px: s.T.map((v) => +px(v).toFixed(2)),
    roll: +s.roll.toFixed(3),
    d_u: +d.toFixed(4),
    zoomProbe: +zoomProbe.toFixed(4),
    zoomFilm: +zoomFilm.toFixed(4),
    dLawGap_u: +(DISTANCE - PROBE_DOLLY).toFixed(4),
    zoomDelta: +(zoomFilm - zoomProbe).toFixed(5),
  };
});

// ---- film-side Hermite (camera.js · keyed) re-check vs probe CR across the 160 frames ----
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
  const m0 = slope(i);
  const m1 = slope(i + 1);
  const u2 = u * u;
  const u3 = u2 * u;
  return values[i].map(
    (v, c) =>
      (2 * u3 - 3 * u2 + 1) * v +
      (u3 - 2 * u2 + u) * m0[c] * span +
      (-2 * u3 + 3 * u2) * values[i + 1][c] +
      (u3 - u2) * m1[c] * span,
  );
}

const filmFrames = poseRows.map((r) => r.filmFrame);
const filmP = poseRows.map((r) => r.P_px);
const filmT = poseRows.map((r) => r.T_px);
const filmR = poseRows.map((r) => [r.roll]);

let maxP = 0, maxT = 0, maxR = 0, worstF = -1;
const rows = [];
for (let f = 0; f < 160; f++) {
  const at = SLOT_START + f;
  const s = sample(f / 30);
  const pF = keyed(filmP, filmFrames, at);
  const tF = keyed(filmT, filmFrames, at);
  const [rF] = keyed(filmR, filmFrames, at);
  const pP = s.P.map(px);
  const tP = s.T.map(px);
  const dP = Math.hypot(...pF.map((v, i) => v - pP[i]));
  const dT = Math.hypot(...tF.map((v, i) => v - tP[i]));
  const dR = Math.abs(rF - s.roll);
  rows.push({ at, dP: +dP.toFixed(2), dT: +dT.toFixed(2) });
  if (dP > maxP) { maxP = dP; worstF = at; }
  maxT = Math.max(maxT, dT);
  maxR = Math.max(maxR, dR);
}
const top = [...rows].sort((a, b) => b.dP - a.dP).slice(0, 8);

const poses = poseRows.map((r) => ({
  f: r.filmFrame,
  p: r.P_px,
  t: r.T_px,
  r: +r.roll.toFixed(2),
}));

const errorTable = poseRows.map((r) => ({
  f: r.filmFrame,
  state: r.state,
  d_u: r.d_u,
  zoomProbe: r.zoomProbe,
  zoomFilm: r.zoomFilm,
  zoomDelta: r.zoomDelta,
  lawGap_u: r.dLawGap_u,
  P_px: r.P_px,
  T_px: r.T_px,
}));

const out = {
  constants: { DISTANCE, PROBE_DOLLY, FRAME_HEIGHT: +FRAME_HEIGHT.toFixed(5), PIXEL: +PIXEL.toFixed(7), pxPerUnit: +(1 / PIXEL).toFixed(3) },
  island: { root: facts(root), probe: facts(probe) },
  poseCheck: { maxPosPx: +maxP.toFixed(3), maxAimPx: +maxT.toFixed(3), maxRollDeg: +maxR.toFixed(3), worstFrame: worstF, gate: "<=2 px", top },
  errorTable,
  poses,
};

// Deliverable: mount/poses/s15.json — pasteable camera.path literal for timing.js.
const poseDoc = { path: { x: 0, z: 0, poses } };
const poseDir = path.join(ROOT, "stages/stage5/mount/poses");
writeFileSync(path.join(poseDir, "s15.json"), JSON.stringify(poseDoc, null, 2) + "\n");

// Mirror rehearsal: poses.js ESM the film-path harness imports (same array, single source).
const mirrorDir = path.join(ROOT, "stages/stage5/mount/rehearsal/s15/film-mirror");
writeFileSync(
  path.join(mirrorDir, "poses.js"),
  "// Generated by tools/eval.mjs from the probe CR; do not edit by hand.\n" +
    `export const poses = ${JSON.stringify(poses, null, 2)};\n`,
);

console.log(JSON.stringify(out, null, 2));
