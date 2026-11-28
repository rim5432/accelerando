// Headless framing sweep (tuning harness, not a film system): project the island silhouette onto
// candidate K3 poses and report where the world lands in the frame. No renderer.
//   node --loader ./stills/film-alias-loader.mjs ./stills/sweep.mjs
globalThis.document = { documentElement: { style: { setProperty() {} } } };
const THREE = await import("../assets/lib/three.module.js");
const { planIsland } = await import("../modules/island.js");

const TAN19 = Math.tan((38 * Math.PI) / 360);
const plan = planIsland();
const voxels = plan.voxels;

const SCALE = 0.88;
function project(P, T, up, zoom, islandY = 0) {
  const f = T.clone().sub(P).normalize();
  const r = new THREE.Vector3().crossVectors(up, f).normalize();
  const u = new THREE.Vector3().crossVectors(f, r).normalize();
  const rows = [];
  const colsN = [];
  let visible = 0;
  for (const v of voxels) {
    const rel = new THREE.Vector3(
      v.x * SCALE - P.x,
      v.y * SCALE + islandY - P.y,
      v.z * SCALE - P.z,
    );
    const depth = rel.dot(f);
    if (depth <= 0.1) continue;
    const xN = (rel.dot(r) / depth) / (TAN19 * zoom);
    const yN = (rel.dot(u) / depth) / (TAN19 * zoom);
    if (Math.abs(xN) > 1.15 || Math.abs(yN) > 1.15) continue;
    const sy = 0.5 - yN / 2;
    visible += 1;
    rows.push(sy);
    colsN.push(xN);
  }
  rows.sort((a, b) => a - b);
  colsN.sort((a, b) => a - b);
  if (!rows.length) return { visible: 0 };
  const below = rows.filter((s) => s >= 0.454).length / rows.length;
  return {
    visible,
    topEdge: +rows[0].toFixed(3),
    bottomEdge: +rows[rows.length - 1].toFixed(3),
    medianRow: +rows[Math.floor(rows.length / 2)].toFixed(3),
    belowTarget: +below.toFixed(2),
    x0: +colsN[0].toFixed(3),
    x1: +colsN[colsN.length - 1].toFixed(3),
  };
}

const up = new THREE.Vector3(0, 1, 0);
const candidates = [
  { name: "K0-nadir", P: [0, 34, 0], T: [0, 0, 0], zoom: 0.42, sink: 0 },
  { name: "K1-oblique", P: [0, 18, 10], T: [0, 1, 0], zoom: 0.58, sink: 0 },
  { name: "K2-oblique", P: [0, 13, 16], T: [0, 0, 0], zoom: 0.62, sink: 0 },
  { name: "K3-band", P: [0, 8, 30], T: [0, 2, 0], zoom: 0.6, sink: -3 },
  { name: "K4-sunk", P: [0, 8, 30], T: [0, 2, 0], zoom: 0.6, sink: -13 },
];
for (const c of candidates) {
  const P = new THREE.Vector3(...c.P).multiplyScalar(1);
  const T = new THREE.Vector3(...c.T);
  // group scale about origin: shrink voxel coords first.
  const r = project(P, T, up, c.zoom, c.sink);
  console.log(JSON.stringify({ name: c.name, ...r }));
}
