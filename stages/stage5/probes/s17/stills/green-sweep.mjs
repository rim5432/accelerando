// Headless framing + token-mix estimator (tuning harness, not a film system).
// Projects the island voxels per candidate K3 pose, keeps the front-most token per coarse
// screen cell, and reports extent / leaf share / empty share. Approximates the GPU proxy;
// the GPU still remains the measurement of record.
//   node --loader ./stills/film-alias-loader.mjs ./stills/green-sweep.mjs
globalThis.document = { documentElement: { style: { setProperty() {} } } };
const THREE = await import("../assets/lib/three.module.js");
const { planIsland } = await import("../modules/island.js");

const TAN19 = Math.tan((38 * Math.PI) / 360);
const W = 1080;
const H = 1920;
// coarse cell: one cell per 18 px keeps the sweep cheap and tracks share trends
const CW = 60;
const CH = 108;
const plan = planIsland();

function project(P, T, up, zoom, sink, sx, sy, sz) {
  const f = T.clone().sub(P).normalize();
  const r = new THREE.Vector3().crossVectors(up, f).normalize();
  const u = new THREE.Vector3().crossVectors(f, r).normalize();
  const cells = new Map();
  for (const v of plan.voxels) {
    const rel = new THREE.Vector3(
      v.x * sx - P.x,
      v.y * sy + sink - P.y,
      v.z * sz - P.z,
    );
    const depth = rel.dot(f);
    if (depth <= 0.1) continue;
    const xN = (rel.dot(r) / depth) / (TAN19 * zoom);
    const yN = (rel.dot(u) / depth) / (TAN19 * zoom);
    if (Math.abs(xN) > 1.15 || Math.abs(yN) > 1.15) continue;
    const cx = Math.min(CW - 1, Math.max(0, Math.round(((xN + 1) / 2) * (CW - 1))));
    const cy = Math.min(CH - 1, Math.max(0, Math.round((0.5 - yN / 2) * (CH - 1))));
    const key = cx + "," + cy;
    const prev = cells.get(key);
    if (!prev || depth < prev.depth) cells.set(key, { depth, token: v.token });
  }
  const total = CW * CH;
  let leaf = 0, loam = 0, water = 0, filled = 0;
  let minX = CW, maxX = -1, minY = CH, maxY = -1;
  for (const [key, c] of cells) {
    const [cx, cy] = key.split(",").map(Number);
    filled++;
    if (c.token === "leaf") leaf++;
    else if (c.token === "water") water++;
    else loam++;
    minX = Math.min(minX, cx); maxX = Math.max(maxX, cx);
    minY = Math.min(minY, cy); maxY = Math.max(maxY, cy);
  }
  const empty = total - filled;
  const wPct = filled ? ((maxX - minX + 1) / CW) * 100 : 0;
  const hPct = filled ? ((maxY - minY + 1) / CH) * 100 : 0;
  return {
    filled: Math.round((filled / total) * 100, 1),
    green: +((leaf / total) * 100).toFixed(1),
    loam: +((loam / total) * 100).toFixed(1),
    water: +((water / total) * 100).toFixed(1),
    empty: +((empty / total) * 100).toFixed(1),
    extent: `${wPct.toFixed(1)} × ${hPct.toFixed(1)}`,
    top: +(minY / CH).toFixed(2),
  };
}

const up = new THREE.Vector3(0, 1, 0);
const candidates = [
  { name: "v8-K3", P: [0, 4, 33], T: [0, 0, 0], zoom: 0.55, sink: -8, s: [0.88, 0.88, 0.88] },
  { name: "v8-nadir-ish", P: [0, 16, 12], T: [0, 1, 0], zoom: 0.55, sink: 0, s: [0.88, 0.88, 0.88] },
  { name: "high-10-z26", P: [0, 10, 26], T: [0, 1, 0], zoom: 0.55, sink: -4, s: [0.92, 0.82, 0.92] },
  { name: "high-12-z24", P: [0, 12, 24], T: [0, 1, 0], zoom: 0.55, sink: -4, s: [0.92, 0.82, 0.92] },
  { name: "high-14-z22", P: [0, 14, 22], T: [0, 0, 0], zoom: 0.58, sink: -2, s: [0.95, 0.78, 0.95] },
  { name: "elev-8-z28-squash", P: [0, 8, 28], T: [0, 1, 0], zoom: 0.55, sink: -3, s: [0.95, 0.72, 0.95] },
  { name: "elev-6-z30-squash", P: [0, 6, 30], T: [0, 1, 0], zoom: 0.55, sink: -5, s: [0.95, 0.72, 0.95] },
  { name: "topdown-18-z10", P: [0, 18, 10], T: [0, 0, 0], zoom: 0.5, sink: 0, s: [0.9, 0.9, 0.9] },
];

for (const c of candidates) {
  const P = new THREE.Vector3(...c.P);
  const T = new THREE.Vector3(...c.T);
  const r = project(P, T, up, c.zoom, c.sink, c.s[0], c.s[1], c.s[2]);
  console.log(JSON.stringify({ name: c.name, ...r }));
}
