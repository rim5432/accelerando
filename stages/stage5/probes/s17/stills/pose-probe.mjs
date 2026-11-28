// Headless framing probe (tuning harness, not a film system): project the island's column
// silhouette onto candidate poses and report where the world lands in the frame. No renderer.
//   node --loader ./stills/film-alias-loader.mjs ./stills/pose-probe.mjs
globalThis.document = { documentElement: { style: { setProperty() {} } } };
const THREE = await import("../assets/lib/three.module.js");
const { planIsland } = await import("../modules/island.js");

const TAN19 = Math.tan((38 * Math.PI) / 360);
const plan = planIsland();
const voxels = plan.voxels;

function project(P, T, up, zoom) {
  const f = T.clone().sub(P).normalize();
  const r = new THREE.Vector3().crossVectors(up, f).normalize();
  const u = new THREE.Vector3().crossVectors(f, r).normalize();
  let visible = 0;
  let upper = 0;
  const rows = [];
  for (const v of voxels) {
    const rel = new THREE.Vector3(v.x - P.x, v.y - P.y, v.z - P.z);
    const depth = rel.dot(f);
    if (depth <= 0.1) continue;
    const xN = (rel.dot(r) / depth) / (TAN19 * zoom);
    const yN = (rel.dot(u) / depth) / (TAN19 * zoom);
    if (Math.abs(xN) > 1.1 || Math.abs(yN) > 1.1) continue;
    const sy = 0.5 - yN / 2;
    visible += 1;
    if (sy < 0.5) upper += 1;
    rows.push(sy);
  }
  rows.sort((a, b) => a - b);
  return {
    visible,
    upperShare: visible ? +(upper / visible).toFixed(3) : 0,
    topEdge: rows.length ? +rows[0].toFixed(3) : null,
    bottomEdge: rows.length ? +rows[rows.length - 1].toFixed(3) : null,
    centroidRow: rows.length ? +(rows.reduce((a, b) => a + b, 0) / rows.length).toFixed(3) : null,
    medianRow: rows.length ? +rows[Math.floor(rows.length / 2)].toFixed(3) : null,
  };
}

const up = new THREE.Vector3(0, 1, 0);
const candidates = [
  ["K3 h16 z24 aim-2", [0, 16.0, 24.0], [0, -2.0, 0], 0.7],
  ["K3 h18 z26 aim-3", [0, 18.0, 26.0], [0, -3.0, 0], 0.68],
  ["K3 h15 z22 aim-2", [0, 15.0, 22.0], [0, -2.0, 0], 0.72],
  ["K3 h14 z20 aim-2", [0, 14.0, 20.0], [0, -2.0, 0], 0.72],
  ["K3 h17 z28 aim-2", [0, 17.0, 28.0], [0, -2.0, 0], 0.66],
];
for (const [name, p, t, z] of candidates) {
  const P = new THREE.Vector3(...p);
  const T = new THREE.Vector3(...t);
  console.log(name, JSON.stringify({ ...project(P, T, up, z), P: p, T: t, zoom: z }));
}
