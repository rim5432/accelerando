// Stage 5 · probe s15-continent · the one line the water takes and the shuttle follows: a closed
// spline through the authored points, sampled a block apart, with the col, the lake and the gorge
// marked on it. The field carves the valley, the lake basin and the river along it; the camera
// flies it. Pure geometry: no grid, no clock.

import { LAYOUT } from "./config.js";

const smooth = (a, b, v) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
// Catmull-Rom through four values, 0.5 tension.
const cr = (p0, p1, p2, p3, t) =>
  0.5 *
  (2 * p1 +
    (-p0 + p2) * t +
    (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t +
    (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3);

export const ROUTE_PTS = LAYOUT.route;

export function makeRoute(R, K = 1) {
  const P = LAYOUT.route.map(([x, z, y]) => [x * R, z * R, y * K]);
  const dense = [];
  const DENSE = 60;
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(i - 1, 0)];
    const p1 = P[i];
    const p2 = P[i + 1];
    const p3 = P[Math.min(i + 2, P.length - 1)];
    for (let j = 0; j < DENSE; j++) {
      const t = j / DENSE;
      dense.push([
        cr(p0[0], p1[0], p2[0], p3[0], t),
        cr(p0[1], p1[1], p2[1], p3[1], t),
        cr(p0[2], p1[2], p2[2], p3[2], t),
      ]);
    }
  }
  dense.push([...P[P.length - 1]]);
  const arc = [0];
  for (let k = 1; k < dense.length; k++)
    arc[k] = arc[k - 1] + Math.hypot(dense[k][0] - dense[k - 1][0], dense[k][1] - dense[k - 1][1]);
  const total = arc[arc.length - 1];
  const controlU = P.map((p) => {
    let best = 0;
    for (let k = 0; k < dense.length; k++)
      if (
        Math.hypot(dense[k][0] - p[0], dense[k][1] - p[1]) <
        Math.hypot(dense[best][0] - p[0], dense[best][1] - p[1])
      )
        best = k;
    return arc[best] / total;
  });
  // one sample a block of horizontal travel
  const count = Math.max(2, Math.round(total));
  const pts = [];
  let k = 0;
  for (let n = 0; n <= count; n++) {
    const s = (n / count) * total;
    while (k < arc.length - 2 && arc[k + 1] < s) k++;
    const t = arc[k + 1] > arc[k] ? (s - arc[k]) / (arc[k + 1] - arc[k]) : 0;
    pts.push({
      x: dense[k][0] + (dense[k + 1][0] - dense[k][0]) * t,
      z: dense[k][1] + (dense[k + 1][1] - dense[k][1]) * t,
      y: dense[k][2] + (dense[k + 1][2] - dense[k][2]) * t,
      s,
      u: s / total,
    });
  }
  let kCol = 0;
  pts.forEach((p, i) => {
    if (p.y > pts[kCol].y) kCol = i;
  });
  const at = (u) => pts[Math.round(u * count)];
  const lakeFrom = at(controlU[LAYOUT.lake[0]]).s;
  const lakeTo = at(controlU[LAYOUT.lake[1]]).s;
  // 0 → 1 across the gorge, from the valley's head to the col; the lake's place along the line,
  // as 0 → 1 → 0 across its own length, -1 off it.
  const gorge = (u) => smooth(controlU[LAYOUT.gorge[0]], controlU[LAYOUT.gorge[1]], u);
  const lakeV = (s) => (s > lakeFrom && s < lakeTo ? (s - lakeFrom) / (lakeTo - lakeFrom) : -1);
  return { pts, total, count, kCol, controlU, lakeFrom, lakeTo, gorge, lakeV };
}
