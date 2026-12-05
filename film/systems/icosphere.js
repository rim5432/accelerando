// The film's icosphere, with one owner: a base ico, each face split into an n×n barycentric grid,
// projected back onto the unit sphere; vertices and edges deduplicated once. `up` stands a vertex at
// the top first, so the latitudes are rings and a wall rising from the bottom climbs them in order.
const ICO_T = (1 + Math.sqrt(5)) / 2;
const ICO_VERTS = [
  [-1, ICO_T, 0],
  [1, ICO_T, 0],
  [-1, -ICO_T, 0],
  [1, -ICO_T, 0],
  [0, -1, ICO_T],
  [0, 1, ICO_T],
  [0, -1, -ICO_T],
  [0, 1, -ICO_T],
  [ICO_T, 0, -1],
  [ICO_T, 0, 1],
  [-ICO_T, 0, -1],
  [-ICO_T, 0, 1],
];
const ICO_FACES = [
  [0, 11, 5],
  [0, 5, 1],
  [0, 1, 7],
  [0, 7, 10],
  [0, 10, 11],
  [1, 5, 9],
  [5, 11, 4],
  [11, 10, 2],
  [10, 7, 6],
  [7, 1, 8],
  [3, 9, 4],
  [3, 4, 2],
  [3, 2, 6],
  [3, 6, 8],
  [3, 8, 9],
  [4, 9, 5],
  [2, 4, 11],
  [6, 2, 10],
  [8, 6, 7],
  [9, 8, 1],
];
const unit = (v) => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};

// The rotation taking unit `v` to unit `w`, as a map on points (Rodrigues).
function rotor(v, w) {
  const k = [v[1] * w[2] - v[2] * w[1], v[2] * w[0] - v[0] * w[2], v[0] * w[1] - v[1] * w[0]];
  const s = Math.hypot(...k);
  const c = v[0] * w[0] + v[1] * w[1] + v[2] * w[2];
  if (s < 1e-9) return (p) => [...p];
  const [x, y, z] = k.map((e) => e / s);
  return ([px, py, pz]) => {
    const d = (x * px + y * py + z * pz) * (1 - c);
    return [
      px * c + (y * pz - z * py) * s + x * d,
      py * c + (z * px - x * pz) * s + y * d,
      pz * c + (x * py - y * px) * s + z * d,
    ];
  };
}

export function geodesic(n, up) {
  const stand = up ? rotor(unit(ICO_VERTS[0]), [0, 1, 0]) : (p) => p;
  const verts = ICO_VERTS.map((v) => stand(unit(v)));
  const byKey = new Map();
  const pts = [];
  const id = (v) => {
    const k = `${v[0].toFixed(5)},${v[1].toFixed(5)},${v[2].toFixed(5)}`;
    let i = byKey.get(k);
    if (i === undefined) {
      i = pts.length;
      byKey.set(k, i);
      pts.push(v);
    }
    return i;
  };
  const edges = new Map();
  const link = (a, b) => {
    const k = a < b ? `${a},${b}` : `${b},${a}`;
    if (!edges.has(k)) edges.set(k, [a, b]);
  };
  for (const [ai, bi, ci] of ICO_FACES) {
    const A = verts[ai];
    const B = verts[bi];
    const C = verts[ci];
    const grid = [];
    for (let i = 0; i <= n; i++) {
      grid[i] = [];
      for (let j = 0; j <= n - i; j++) {
        const k = n - i - j;
        grid[i][j] = id(
          unit([
            (A[0] * i + B[0] * j + C[0] * k) / n,
            (A[1] * i + B[1] * j + C[1] * k) / n,
            (A[2] * i + B[2] * j + C[2] * k) / n,
          ]),
        );
      }
    }
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n - i; j++) {
        const a = grid[i][j];
        const b = grid[i + 1][j];
        const c = grid[i][j + 1];
        link(a, b);
        link(b, c);
        link(c, a);
        if (i + j <= n - 2) {
          const d = grid[i + 1][j + 1];
          link(b, d);
          link(d, c);
        }
      }
    }
  }
  return { pts, edges: [...edges.values()] };
}
