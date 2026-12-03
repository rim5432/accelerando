// Stage 5 · slots 13/14 — the geodesic that builds itself.
//
// s13 (this round): two independent shells of the same family, anchored per frame to the REF
// per-frame table (film px), inverted to station units through the interpolated empirical affine.
// The old lineage stays lower-right and keeps growing; the new one appears upper-left, overtakes it
// by 51.4 s. Generation density: k0 = n=2 (80 faces / 120 edges), k1 = n=3 (180 faces / 270
// edges). Both cages carry billboard-style ribbon edge bands 2.3 film px wide; k2+ keep
// LineSegments. A fixed-seed fragment stream drifts along the diagonal between the two shells.
//
// s14 (makeGiantOrb) keeps the legacy five-generation residual law from the previous round; it is
// unmounted this round but must still satisfy the five-key contract headlessly.
//
// Seek-pure: no clock, no unseeded chance, no carried frame state.
import { PALETTE, rgba } from "/film/systems/tokens.js";
import { guideXAt } from "/film/systems/camera.js";

const FPS = 30;
const ARRIVE_OFFSET = 16; // CHANGE.arrive, frames (systems/change.js)
const S13_F0 = 1408;
const S14_F0 = 1568;

// Screen→station geometry (camera.js): frame height 2·15.5·tan19° ≈ 10.674 u over 1920 px; the
// dock origin projects to film (540, 1094.4). Local +x ≈ screen right, +y ≈ screen up. The
// empirical lower-shell anchors fit both axes at PIXEL (three REF points, x and y within 0.01 u),
// so the inverse is a single constant pixel scale on each axis.
const FILM_WIDTH = 1080;
const FILM_HEIGHT = 1920;
const PIXEL = 0.0055589; // u per film px (frame height / 1920)
const SCREEN_CX = 540;
const SCREEN_CY = 1094.4;

// Closed-form inverse of the station-plane → film map: film (X, Y) → local (x, y, 0).
function filmToLocal(X, Y) {
  return { x: (X - SCREEN_CX) * PIXEL, y: (SCREEN_CY - Y) * PIXEL };
}

// Guide-line x in film px: single source is camera.js guideXAt, shared with beam.html.
function guideX(t) {
  return guideXAt(t);
}

// Empirical station-plane -> film affine measured from debug axis sprites at each anchor instant
// (solve-empirical.py), interpolated linearly per frame: film (X, Y) -> dock local (x, y).
// X = OX + sx*x ; Y = OY - sy*y  (+x film right, +y film up). [t, OX, OY, sx, sy].
const AFF_EPOCHS = [
  [47.37, 456.5, 895.2, 181.2, 180.4],
  [48.0, 456.5, 895.2, 181.2, 180.4],
  [49.2, 502.2, 1076.8, 183.9, 183.5],
  [50.4, 424.5, 875.0, 188.3, 187.9],
  [51.4, 570.1, 1032.5, 191.9, 190.5],
  [52.267, 539.5, 1103.5, 173.6, 187.7],
];
function affAt(t) {
  const E = AFF_EPOCHS;
  if (t <= E[0][0]) return { OX: E[0][1], OY: E[0][2], sx: E[0][3], sy: E[0][4] };
  const last = E[E.length - 1];
  if (t >= last[0]) return { OX: last[1], OY: last[2], sx: last[3], sy: last[4] };
  let i = 0;
  while (i < E.length - 2 && t >= E[i + 1][0]) i++;
  const a = E[i];
  const b = E[i + 1];
  const u = clamp01((t - a[0]) / (b[0] - a[0]));
  const L = (k) => a[k] + (b[k] - a[k]) * u;
  return { OX: L(1), OY: L(2), sx: L(3), sy: L(4) };
}

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
const smooth = (u) => {
  const x = clamp01(u);
  return x * x * (3 - 2 * x);
};
const lerp = (a, b, u) => a + (b - a) * u;
// Deterministic [0,1) hash, index-seeded (replaces Math.random; seek-pure).
const hash = (i) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

// ── Geodesic: base ico, each face split into an n×n barycentric grid, projected back onto the unit
// sphere; edges deduplicated once. Returns unit-sphere points and deduplicated edge pairs.
const ICO_T = (1 + Math.sqrt(5)) / 2;

function icoBase() {
  const raw = [
    [-1, ICO_T, 0], [1, ICO_T, 0], [-1, -ICO_T, 0], [1, -ICO_T, 0],
    [0, -1, ICO_T], [0, 1, ICO_T], [0, -1, -ICO_T], [0, 1, -ICO_T],
    [ICO_T, 0, -1], [ICO_T, 0, 1], [-ICO_T, 0, -1], [-ICO_T, 0, 1],
  ];
  const verts = raw.map(([x, y, z]) => {
    const l = Math.hypot(x, y, z) || 1;
    return [x / l, y / l, z / l];
  });
  const faces = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];
  return { verts, faces };
}

function geodesic(n) {
  const { verts, faces } = icoBase();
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
  for (const [ai, bi, ci] of faces) {
    const A = verts[ai];
    const B = verts[bi];
    const C = verts[ci];
    const grid = [];
    for (let i = 0; i <= n; i++) {
      grid[i] = [];
      for (let j = 0; j <= n - i; j++) {
        const k = n - i - j;
        const v = [
          (A[0] * i + B[0] * j + C[0] * k) / n,
          (A[1] * i + B[1] * j + C[1] * k) / n,
          (A[2] * i + B[2] * j + C[2] * k) / n,
        ];
        const l = Math.hypot(v[0], v[1], v[2]) || 1;
        grid[i][j] = id([v[0] / l, v[1] / l, v[2] / l]);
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

// LineSegments position array (unit sphere), one 3-float endpoint pair per edge.
function linePositions(pts, edges) {
  const positions = new Float32Array(edges.length * 6);
  let e = 0;
  for (const [a, b] of edges) {
    positions[e++] = pts[a][0]; positions[e++] = pts[a][1]; positions[e++] = pts[a][2];
    positions[e++] = pts[b][0]; positions[e++] = pts[b][1]; positions[e++] = pts[b][2];
  }
  return positions;
}

// Fixed-axis ribbon: one double-sided quad per edge. The band's width axis is a world-up projection
// into the edge's perpendicular plane (falling back to world z, then x) — a constant local-space
// direction, recomputed once at build, never re-aimed at the camera. This removes the grazing-angle
// width fan-out that read as thick vertical bars; the material is DoubleSide so either face shows.
// Half-width is in unit-sphere space; the mesh's R scale carries it to world.
function ribbonPositions(pts, edges, halfWidth) {
  // Per edge: 2 triangles × 3 verts × 3 floats = 18 floats.
  const pos = new Float32Array(edges.length * 18);
  const hw = halfWidth;
  let e = 0;
  for (const [a, b] of edges) {
    const A = pts[a];
    const B = pts[b];
    let tx = B[0] - A[0], ty = B[1] - A[1], tz = B[2] - A[2];
    const tl = Math.hypot(tx, ty, tz) || 1;
    tx /= tl; ty /= tl; tz /= tl;
    // Project a fixed reference axis onto the plane perpendicular to the edge.
    let rx = 0, ry = 1, rz = 0;
    let dot = ry * ty;
    let sx = ry - tx * dot, sy = ry - ty * dot, sz = rz - tz * dot;
    let sl = Math.hypot(sx, sy, sz);
    if (sl < 1e-4) {
      rx = 0; ry = 0; rz = 1;
      dot = rz * tz;
      sx = rx - tx * dot; sy = ry - ty * dot; sz = rz - tz * dot;
      sl = Math.hypot(sx, sy, sz);
    }
    if (sl < 1e-4) {
      rx = 1; ry = 0; rz = 0;
      dot = rx * tx;
      sx = rx - tx * dot; sy = ry - ty * dot; sz = rz - tz * dot;
      sl = Math.hypot(sx, sy, sz);
    }
    if (sl < 1e-6) {
      e += 18; // degenerate: leave blank
      continue;
    }
    sx /= sl; sy /= sl; sz /= sl;
    const am = [A[0] - sx * hw, A[1] - sy * hw, A[2] - sz * hw];
    const ap = [A[0] + sx * hw, A[1] + sy * hw, A[2] + sz * hw];
    const bm = [B[0] - sx * hw, B[1] - sy * hw, B[2] - sz * hw];
    const bp = [B[0] + sx * hw, B[1] + sy * hw, B[2] + sz * hw];
    for (const v of [am, ap, bp, am, bp, bm]) {
      pos[e++] = v[0]; pos[e++] = v[1]; pos[e++] = v[2];
    }
  }
  return pos;
}

function radialTexture(THREE, stops) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function labelTexture(THREE, text) {
  const probe = document.createElement("canvas").getContext("2d");
  probe.font = "300 22px 'Helvetica Neue', Arial, sans-serif";
  const w = Math.ceil(probe.measureText(text).width);
  const canvas = document.createElement("canvas");
  canvas.width = w + 8;
  canvas.height = 38;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = "300 22px 'Helvetica Neue', Arial, sans-serif";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#e2e2e2";
  ctx.fillText(text, 4, canvas.height / 2);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return { tex, aspect: canvas.width / canvas.height };
}

// ── s13 REF per-frame anchors (film px, from ref-measure; 3-frame median, missing filled) ──────
// Row: [n, ux, uy, ur, lx, ly, lr, headY]. n = absolute film frame − 1391. Film px already
// scaled by 2.2535 from the 480×852 REF frame.
const REF_ROWS = [
  [17,297.69,1498.24,34.24,281.69,1789.85,43.52,1198.53],
  [18,324.73,1533.73,29.09,305.12,1809.79,37.5,1263.54],
  [19,375.66,1683.82,20.37,358.31,1841.11,24.97,1486.18],
  [20,423.66,1683.82,14.56,418.25,1841.11,17.53,1667.36],
  [21,525.4,1406.53,8.84,444.05,1850.91,12.42,1766.18],
  [22,627.15,1099.26,3.11,469.85,1834.8,7.3,1865.0],
  [23,null,null,null,null,null,null,1870.9],
  [24,null,null,null,null,null,null,1876.81],
  [25,650.36,543.99,12.39,653.74,568.33,10.79,1882.71],
  [26,651.83,626.92,15.92,653.97,662.53,15.62,1888.62],
  [27,650.36,709.85,19.45,653.74,756.73,10.79,1894.52],
  [28,646.75,881.12,34.28,654.19,963.37,19.02,1828.49],
  [29,645.85,972.84,35.29,671.54,1701.39,19.02,1762.46],
  [30,634.81,972.84,35.29,684.61,1701.39,20.42,1598.41],
  [31,609.8,972.84,34.23,671.54,1667.14,26.43,1429.85],
  [32,609.35,988.16,34.23,676.95,1667.14,26.79,1296.66],
  [33,600.33,1000.1,34.32,669.51,1654.29,28.06,1189.17],
  [34,600.33,1011.37,36.71,672.67,1657.0,26.79,1103.76],
  [35,667.26,1026.24,46.65,672.67,1657.0,27.27,1067.03],
  [36,670.64,1031.88,48.59,673.8,1657.0,27.27,1043.6],
  [37,667.26,1032.1,49.35,675.15,1655.2,27.33,1018.58],
  [38,634.81,1031.88,54.4,675.37,1655.2,27.33,988.84],
  [39,634.81,1030.98,54.4,675.6,1657.45,27.24,960.44],
  [40,634.81,1029.62,54.4,675.6,1657.9,26.66,939.03],
  [41,626.7,1020.16,55.73,674.25,1666.24,26.66,917.63],
  [42,624.44,1015.2,55.98,673.8,1667.14,26.57,883.82],
  [43,611.37,1000.78,60.06,669.74,1667.14,26.48,861.06],
  [44,600.56,1000.78,67.22,669.74,1667.14,26.48,838.98],
  [45,594.92,1007.77,78.71,669.74,1670.52,26.93,820.05],
  [46,594.92,1028.27,88.68,678.75,1666.24,26.93,820.05],
  [47,602.14,1066.13,92.82,669.06,1642.35,26.93,827.49],
  [48,621.74,1103.09,96.07,669.06,1642.35,26.3,851.15],
  [49,621.74,1164.38,96.07,669.06,1642.35,27.97,892.39],
  [50,600.33,1194.13,87.68,667.26,1657.67,26.3,913.57],
  [51,580.05,1194.13,86.13,670.42,1421.96,43.2,913.57],
  [52,580.05,1176.55,65.6,670.42,1456.66,42.37,908.84],
  [53,567.21,1176.33,59.63,706.02,1456.66,42.37,890.58],
  [54,567.21,1176.33,59.63,706.02,1456.66,42.37,872.56],
  [55,565.4,1149.51,59.63,701.74,1447.42,46.81,849.12],
  [56,571.71,1146.58,61.27,696.33,1445.62,47.5,829.96],
  [57,579.37,1107.37,60.55,673.12,1423.76,52.12,809.23],
  [58,579.37,1084.16,60.55,658.7,1410.01,54.78,804.5],
  [59,580.95,1060.95,59.9,642.47,1391.99,54.94,771.15],
  [60,574.64,1032.33,59.9,641.35,1391.99,56.2,752.22],
  [61,580.95,1016.33,64.11,638.64,1384.55,57.1,733.51],
  [62,574.64,1017.68,64.11,640.9,1384.55,57.1,718.64],
  [63,580.95,1014.53,64.0,638.64,1375.31,60.91,693.85],
  [64,567.43,1007.77,64.0,639.99,1375.31,62.47,671.32],
  [65,565.4,993.79,67.45,639.54,1375.54,62.47,656.9],
  [66,565.4,993.79,67.45,639.54,1375.54,62.47,648.33],
  [67,566.53,992.44,68.06,636.84,1372.16,62.13,647.43],
  [68,566.53,984.1,68.69,628.5,1369.23,63.84,619.49],
  [69,563.83,985.23,68.78,636.16,1372.16,62.94,585.01],
  [70,560.9,978.92,68.69,628.5,1366.52,63.84,577.57],
  [71,560.45,967.88,70.02,625.8,1353.68,65.53,551.88],
  [72,560.9,938.81,70.02,623.77,1349.17,65.53,539.49],
  [73,559.77,908.16,70.49,618.14,1331.14,65.58,517.18],
  [74,560.9,886.98,72.65,614.98,1321.0,69.75,507.94],
  [75,559.77,885.85,72.68,614.98,1321.0,71.62,497.8],
  [76,559.32,845.96,72.72,611.37,1314.02,71.64,472.11],
  [77,559.32,836.95,74.05,611.37,1311.76,71.64,450.47],
  [78,568.11,827.49,76.89,610.02,1308.16,71.59,436.73],
  [79,568.11,832.44,78.9,615.88,1298.47,69.61,420.5],
  [80,568.78,825.01,80.25,612.95,1287.65,69.61,406.53],
  [81,567.88,825.01,80.25,615.88,1251.59,69.68,391.66],
  [82,569.01,825.01,80.25,616.11,1251.59,72.18,378.14],
  [83,569.01,811.03,83.88,616.11,1254.75,72.18,369.12],
  [84,569.23,811.03,83.88,614.53,1306.8,71.32,366.19],
  [85,569.23,799.32,84.12,614.53,1306.8,70.56,331.26],
  [86,564.73,795.49,83.45,618.36,1306.8,71.32,319.55],
  [87,564.73,793.01,87.46,620.61,1312.89,70.49,309.86],
  [88,566.98,774.98,88.38,620.61,1307.48,66.05,303.55],
  [89,566.98,780.61,91.13,620.61,1312.89,64.99,285.97],
  [90,563.83,774.98,91.56,624.22,1324.83,64.07,273.57],
  [91,562.02,772.05,93.59,629.63,1346.47,64.02,262.53],
  [92,562.47,754.02,93.59,631.66,1346.47,64.07,250.36],
  [93,561.8,751.32,91.13,640.22,1346.47,66.41,240.22],
  [94,546.7,717.29,90.5,652.84,1328.89,67.56,235.27],
  [95,546.7,717.29,90.5,652.84,1328.89,67.56,215.21],
  [96,562.02,721.57,91.22,638.87,1350.75,62.76,201.01],
  [97,562.02,721.57,92.19,637.06,1350.75,62.76,187.72],
  [98,556.61,717.97,100.12,635.04,1322.8,71.95,184.56],
  [99,556.61,717.97,119.84,635.04,1322.8,90.25,184.56],
  [100,560.9,746.13,132.93,656.44,1351.2,107.94,250.81],
  [101,581.63,796.84,141.84,695.2,1393.79,111.44,285.07],
  [102,625.57,868.95,151.95,742.08,1456.66,113.44,346.59],
  [103,675.82,976.44,154.55,782.42,1546.13,113.44,421.63],
  [104,719.77,1096.78,154.55,812.61,1631.31,103.71,507.71],
  [105,748.84,1182.19,150.08,830.87,1703.2,91.33,597.18],
  [106,758.53,1243.71,140.06,835.15,1752.55,82.12,635.94],
  [107,768.67,1271.42,127.48,839.65,1777.34,75.15,635.94],
  [108,770.25,1271.42,109.57,841.68,1777.56,62.17,610.47],
  [109,770.25,1269.85,96.47,857.46,1777.56,53.36,594.02],
  [110,767.09,1261.96,96.47,872.56,1768.77,50.93,589.29],
  [111,760.78,1261.28,96.52,874.36,1767.19,50.23,589.29],
  [112,749.96,1251.37,96.52,874.36,1753.9,50.23,589.29],
  [113,732.39,1209.9,93.66,857.91,1639.65,61.05,582.3],
  [114,721.57,1191.43,91.2,854.75,1590.52,64.56,547.6],
  [115,711.2,1170.69,90.55,840.78,1576.55,68.33,538.14],
  [116,700.61,1163.48,89.49,835.82,1556.94,70.08,538.14],
  [117,681.46,1149.28,88.18,835.82,1534.86,74.41,528.0],
  [118,653.06,1110.75,83.24,831.09,1487.76,80.13,512.0],
  [119,613.63,1066.36,78.96,820.5,1450.13,86.87,507.26],
  [120,581.85,1031.88,72.92,811.71,1413.17,91.2,507.26],
  [121,514.7,969.46,68.01,799.77,1382.07,97.82,496.67],
  [122,475.71,930.02,68.01,791.88,1365.62,100.69,479.09],
  [123,459.94,921.01,70.67,791.2,1363.82,101.5,474.81],
  [124,447.55,911.54,71.23,789.4,1359.31,102.96,474.81],
  [125,428.62,894.86,75.58,785.8,1358.41,103.23,468.5],
  [126,421.18,884.5,78.22,784.89,1353.45,104.0,456.33],
  [127,411.71,867.37,82.52,779.03,1349.4,103.8,452.73],
  [128,403.6,861.29,85.72,775.43,1346.69,104.09,452.73],
  [129,402.25,859.48,86.38,773.18,1345.11,104.16,441.91],
  [130,397.07,840.1,90.34,767.54,1337.68,104.29,429.74],
  [131,393.69,826.81,91.99,765.29,1337.45,104.29,418.25],
  [132,393.69,820.05,96.04,765.29,1331.37,103.86,411.04],
  [133,393.69,819.6,99.27,766.87,1330.24,103.84,400.67],
  [134,391.43,816.44,103.03,766.87,1330.02,103.59,394.81],
  [135,387.83,805.85,106.39,763.26,1327.99,103.84,394.59],
  [136,387.83,802.92,107.6,763.26,1330.02,103.57,387.15],
  [137,380.62,793.01,111.44,770.25,1340.61,101.68,385.35],
  [138,383.55,781.74,113.89,770.25,1340.61,97.98,363.94],
  [139,380.62,776.11,113.96,769.8,1340.61,97.98,362.36],
  [140,382.64,761.46,114.59,769.8,1342.64,98.23,351.55],
  [141,380.84,758.75,118.53,778.13,1342.86,98.23,343.43],
  [142,381.97,737.35,120.9,778.13,1344.44,95.86,340.28],
  [143,380.84,729.91,120.9,777.46,1345.56,94.76,333.07],
  [144,381.97,724.27,119.75,776.33,1355.71,93.93,329.24],
  [145,385.12,722.7,119.75,774.3,1360.66,93.93,325.86],
  [146,393.69,720.44,120.47,766.42,1360.66,93.93,323.38],
  [147,395.49,720.44,127.98,763.94,1366.97,102.24,323.38],
  [148,395.49,727.43,149.27,763.94,1370.13,125.59,343.66],
  [149,400.45,751.99,163.58,782.19,1382.52,145.82,376.33],
  [150,408.33,796.16,172.17,808.56,1412.72,147.67,386.02],
  [151,429.74,865.79,178.25,809.01,1512.77,147.67,376.33],
  [152,462.64,967.88,181.93,814.87,1609.9,138.73,376.33],
  [153,499.6,1083.48,181.93,857.23,1737.67,126.47,376.33],
  [154,526.64,1168.21,177.78,888.56,1787.03,102.69,376.33],
  [155,548.28,1224.78,167.01,903.2,1826.01,87.21,376.33],
  [156,559.54,1256.78,153.22,914.92,1851.48,70.76,376.33],
  [157,564.73,1269.62,135.01,918.08,1863.64,58.07,376.33],
  [158,566.98,1269.62,121.67,921.46,1865.45,44.89,376.33],
  [159,566.98,1264.89,120.04,921.46,1865.9,43.49,376.33],
  [160,566.76,1258.81,120.04,919.88,1865.9,42.86,376.33],
  [161,564.28,1252.72,121.6,919.43,1866.57,42.79,376.33],
  [162,564.28,1251.37,121.82,918.75,1863.87,42.86,376.33],
  [163,555.49,1224.1,121.6,807.88,1707.25,50.5,376.33],
  [164,549.4,1189.4,114.07,711.88,1556.49,66.28,376.33],
  [165,543.09,1150.41,110.62,675.37,1501.28,78.87,376.33],
  [166,536.56,1100.38,99.58,633.01,1425.56,92.44,376.33],
  [167,532.05,1045.17,94.38,612.95,1388.16,101.77,376.33],
  [168,527.77,1025.57,94.38,610.47,1375.31,103.84,376.33],
  [169,522.36,989.96,93.2,609.12,1372.38,107.54,376.33],
  [170,511.32,923.93,93.16,596.73,1334.07,115.74,376.33],
  [171,509.52,899.37,93.16,593.8,1325.28,119.86,376.33],
  [172,509.52,874.36,101.34,590.42,1311.31,121.49,376.33],
  [173,510.19,855.2,105.78,587.71,1309.51,122.25,376.33],
  [174,511.32,842.13,110.51,587.71,1304.55,123.72,376.33],
  [175,510.19,838.53,119.84,587.71,1304.55,123.72,376.33],
  [176,507.04,823.2,125.57,587.71,1308.83,124.87,376.33],
  [177,506.59,815.09,128.27,587.93,1309.51,123.66,376.33]
];

const REF_BY_N = new Map(REF_ROWS.map((r) => [r[0], r]));
function refRow(n) {
  if (n <= 17) return REF_ROWS[0];
  if (n >= 177) return REF_ROWS[REF_ROWS.length - 1];
  return REF_BY_N.get(n) || REF_ROWS[0];
}
// row slots: upper [1,2,3], lower [4,5,6], headY [7].
function shellBlob(row, role) {
  const i = role === "lower" ? 4 : 1;
  return row[i] == null ? null : [row[i], row[i + 1], row[i + 2]];
}
// Resolve a shell anchor in dock local units from the REF film blob of the given role. The k0
// lineage falls back to the upper blob while the lower cage is still an unresolved residual
// (pre-split); 1.13 compensates the wireframe silhouette vs the filled REF ball.
function shellTarget(t, n, role) {
  const row = refRow(n);
  const aff = affAt(t);
  let blob = shellBlob(row, role);
  if (role === "lower" && (!blob || blob[2] < 35)) blob = shellBlob(row, "upper");
  if (!blob) return { x: 0, y: 0, R: 0.001 };
  const R = Math.max(0.001, (blob[2] / ((aff.sx + aff.sy) / 2)) * 1.0);
  return { x: (blob[0] - aff.OX) / aff.sx, y: (aff.OY - blob[1]) / aff.sy, R };
}
// Head: x on the guide-line pixel law, y from the REF per-frame headY; inverse-mapped through the
// current frame's affine (no cached local anchor table).
function headTarget(t, n) {
  const row = refRow(n);
  const aff = affAt(t);
  const X = guideXAt(t);
  const Y = row[7] == null ? 1000 : row[7];
  return { x: (X - aff.OX) / aff.sx, y: (aff.OY - Y) / aff.sy };
}

const COL_ACTIVE = "#dfe8ff";
const COL_OLD = "#ccd6e8";
const COL_FRAG = "#cdd8ee";

const LABELS = [
  { text: "Gemini 3.1 Pro", off: [0, -0.30, 0], enter: 1426 / FPS, leave: 1544 / FPS },
  { text: "Claude Opus 4.6 · GPT-5.3-Codex", off: [0, -0.56, 0], enter: 1426 / FPS, leave: 1544 / FPS },
];

const PEN_WINDOWS = {
  s13: [[47.37, 51.37]],
  s14: [[55.17, 55.7]],
};
const SLOT_END = { s13: 52.267, s14: 57.6 };

// ── s13 builder: two anchored coarse shells, ribbon edges, fragment stream ────────────────────
function buildSelfOrb(THREE, materials) {
  const group = new THREE.Group();
  const matLine = materials && typeof materials.line === "function" ? materials.line : null;
  const Seg = THREE.LineSegments ?? THREE.Line;
  const DoubleSide = THREE.DoubleSide ?? 2;

  const shellMat = (color, opacity) => {
    const m = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color),
      transparent: true,
      opacity,
      side: DoubleSide,
      depthWrite: false,
    });
    m.blending = THREE.AdditiveBlending;
    return m;
  };

  // One anchored coarse cage. `n` sets the generation density; `halfPx` is the target ribbon
  // half-width in film px, held constant as the cage grows (the unit-space half-width is rebuilt
  // each frame from the live R so the band does not thicken with radius).
  function makeShell(n, halfPx, color, orient) {
    const geo = geodesic(n);
    const arr = new Float32Array(geo.edges.length * 18);
    const geometry = new THREE.BufferGeometry();
    const attr = new THREE.BufferAttribute(arr, 3);
    geometry.setAttribute("position", attr);
    const mesh = new THREE.Mesh(geometry, shellMat(color, 0));
    mesh.visible = false;
    mesh.frustumCulled = false;
    if (orient) mesh.rotation.set(orient[0], orient[1], orient[2]);
    group.add(mesh);
    const shell = { mesh, geo, attr, halfPx, edges: geo.edges.length, verts: geo.pts.length };
    refreshRibbon(shell, 1);
    return shell;
  }

  function refreshRibbon(shell, R) {
    const hwUnit = Math.max(0.004, (shell.halfPx * PIXEL) / Math.max(0.001, R));
    const pos = ribbonPositions(shell.geo.pts, shell.geo.edges, hwUnit);
    shell.attr.array.set(pos);
    if (shell.attr.needsUpdate !== undefined) shell.attr.needsUpdate = true;
  }

  const lower = makeShell(2, 2.3, COL_OLD); // k0: 80 faces / 120 edges
  const upper = makeShell(3, 2.3, COL_ACTIVE); // k1: 180 faces / 270 edges

  // Fragment stream: fixed-seed sprites along the diagonal between the two cages.
  const FRAG_N = 48;
  const FRAG_SIZES = [0.06, 0.09, 0.13]; // three size tiers: sparse mixed-size glow, not a dashed line
  const fragTex = radialTexture(THREE, [
    [0, rgba("#e8efff", 0.9)],
    [0.4, rgba("#cdd8ee", 0.35)],
    [1, rgba("#cdd8ee", 0)],
  ]);
  const frags = [];
  for (let i = 0; i < FRAG_N; i++) {
    const mat = new THREE.SpriteMaterial({
      map: fragTex, transparent: true, depthWrite: false, opacity: 0,
      blending: THREE.AdditiveBlending,
    });
    const s = new THREE.Sprite(mat);
    s.frustumCulled = false;
    s.visible = false;
    group.add(s);
    frags.push({
      mesh: s,
      p: 0.12 + 0.76 * (i / (FRAG_N - 1)),
      jx: (hash(i * 2 + 1) - 0.5) * 0.5,
      jy: (hash(i * 2 + 2) - 0.5) * 0.5,
      size: FRAG_SIZES[i % 3] * (0.85 + 0.3 * hash(i * 3 + 5)),
      phase: hash(i * 7 + 3) * Math.PI * 2,
    });
  }

  // Model labels: stacked under the lower cage, centred, never on its face.
  const labelMeshes = LABELS.map((label) => {
    const { tex, aspect } = labelTexture(THREE, label.text);
    const h = 22 * PIXEL;
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(h * aspect, h),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0 }),
    );
    mesh.frustumCulled = false;
    mesh.visible = false;
    group.add(mesh);
    return { mesh, label };
  });

  const marker = new THREE.Mesh(
    new THREE.SphereGeometry(0.06, 12, 8),
    new THREE.MeshBasicMaterial({ color: PALETTE.core }),
  );
  marker.visible = false;
  group.add(marker);

  const lowerC = new THREE.Vector3();
  const upperC = new THREE.Vector3();
  const fragPos = new THREE.Vector3();
  const penPoint = new THREE.Vector3();

  // Red head on the guide line: x from the line law, y from the REF per-frame headY, inverse-mapped
  // through the current frame's affine. No cached local anchor table, no rim offset.
  function placePen(t, n) {
    const hd = headTarget(t, n);
    penPoint.set(hd.x, hd.y, 0);
  }

  function placeShell(shell, anchor, opacity, color) {
    shell.mesh.visible = opacity > 0.01;
    if (!shell.mesh.visible) return;
    shell.mesh.position.set(anchor.x, anchor.y, 0);
    shell.mesh.scale.setScalar(Math.max(0.001, anchor.R));
    refreshRibbon(shell, anchor.R);
    shell.mesh.material.color.set(color);
    shell.mesh.material.opacity = opacity;
  }

  function pose(t) {
    const n = Math.round(t * FPS) - 1391;
    const lo = shellTarget(t, n, "lower");
    const up = shellTarget(t, n, "upper");
    lowerC.set(lo.x, lo.y, 0);
    upperC.set(up.x, up.y, 0);

    const lowerOn = t >= 47.37 ? 1 : 0;
    const upperOn = t >= 49.2 ? 1 : 0;
    const lowerA = 1.0 * lowerOn;
    const upperA = 0.9 * upperOn;
    placeShell(lower, lo, lowerA, COL_OLD);
    placeShell(upper, up, upperA, COL_ACTIVE);

    // Fragment stream along lower → upper, only while both are on.
    const bothOn = lowerOn && upperOn;
    for (const f of frags) {
      if (!bothOn) { f.mesh.visible = false; continue; }
      const drift = 0.03 * Math.sin(t * 1.3 + f.phase);
      const p = clamp01(f.p + drift);
      fragPos.set(lerp(lowerC.x, upperC.x, p), lerp(lowerC.y, upperC.y, p), 0);
      fragPos.x += f.jx * 0.4;
      fragPos.y += f.jy * 0.4;
      f.mesh.position.copy(fragPos);
      const tw = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.1 + f.phase));
      f.mesh.material.opacity = 0.95 * tw;
      const sz = f.size * (0.7 + 0.3 * tw);
      f.mesh.scale.set(sz, sz, 1);
      f.mesh.visible = true;
    }

    // Labels: beside and below the lower cage, off its face.
    for (const { mesh, label } of labelMeshes) {
      const a = smooth((t - label.enter) / 0.25);
      const b = 1 - smooth((t - (label.leave - 0.25)) / 0.25);
      const on = Math.max(0, Math.min(a, b));
      mesh.visible = on > 0.01;
      mesh.material.opacity = on;
      mesh.position.set(lowerC.x + label.off[0], lowerC.y - lo.R - 0.18 + label.off[1], label.off[2]);
    }

    // Pen marker: the s13 comet is painted by the beam layer in film space (2D), so this device does
    // not take over the world head; the 3D marker stays hidden and pen() returns null in-window.
    const activePen = PEN_WINDOWS.s13.some(([a, b]) => t >= a && t <= b);
    marker.visible = false;

    facts.current.k = upperOn ? 1 : 0;
    facts.current.R = Math.max(lo.R, up.R);
    facts.current.visible = lowerOn > 0;
  }

  function play(since) {
    const fAbs = S13_F0 + since + ARRIVE_OFFSET;
    pose(fAbs / FPS);
  }

  function pen(since) {
    const fAbs = S13_F0 + since + ARRIVE_OFFSET;
    const t = fAbs / FPS;
    const active = PEN_WINDOWS.s13.some(([a, b]) => t >= a && t <= b);
    if (!active) return null;
    // s13 comet lives in the beam 2D layer; do not hand the world layer a pen point.
    marker.visible = false;
    return null;
  }

  const RAMP = 8;
  const ramp = (u) => smooth(u);
  function soft(frame) {
    if (frame < S13_F0 + 8) return 12 * ramp((frame - S13_F0) / RAMP);
    if (frame < S13_F0 + 16) return 12;
    if (frame < 1539) return 0;
    if (frame < 1547) return 12 * ramp((frame - 1539) / RAMP);
    return 26;
  }

  const sharp = new THREE.Vector3(0, 0, 0);
  const park = new THREE.Vector3(0, 0, 0);

  const facts = {
    slot: "s13",
    generations: [
      { k: 0, n: 2, edges: lower.edges, verts: lower.verts, residual: null },
      { k: 1, n: 3, edges: upper.edges, verts: upper.verts, residual: null },
    ],
    totalEdges: lower.edges + upper.edges,
    worstFrameEdges: lower.edges + upper.edges,
    coreFromGeneration: 3,
    innerRadius: 0.26,
    haloRadius: 0.18,
    drawCalls: 2 + frags.length + labelMeshes.length + 1,
    current: { k: -1, R: 0, visible: false },
  };

  return { object: group, park, play, pen, sharp, flat: false, soft, facts };
}

// ── Legacy five-generation residual law, retained for s14 (unmounted this round) ─────────────
const GENERATIONS = [
  { k: 0, n: 1, R: 1.0, active: [47.37, 48.0], tau: 49.0, residual: { ratio: 0.118, offset: [-0.356, -1.223, 2.1], opacity: 0.22 } },
  { k: 1, n: 6, R: 1.32, active: [49.0, 50.03], tau: 51.33, residual: { ratio: 0.159, offset: [-0.341, -0.337, 1.7], opacity: 0.3 } },
  { k: 2, n: 7, R: 1.72, active: [50.07, 51.33], tau: 52.33, residual: { ratio: 0.174, offset: [-0.348, -0.7, 1.3], opacity: 0.4 } },
  { k: 3, n: 15, R: 2.28, active: [52.37, 53.83], tau: 53.87, residual: { ratio: 0.687, offset: [-0.458, -0.379, 0.7], opacity: 0.55 } },
  { k: 4, n: 24, R: 3.05, active: [53.87, 56.33], tau: Infinity, residual: null },
];
const BLOOM = { splitBefore: 2.4, liftBefore: 1.8, detachBefore: 1.2, closeBefore: 0.4, residualShrinkT: 2.2, residualFreshOpacity: 0.65 };
const CORE = { minGeneration: 3, innerRadius: 0.26, haloRadius: 0.18, innerOpacity: 0.95, haloOpacity: 0.25, ellX: 1.15, ellY: 0.95, colorInner: "#FFF6E2", colorHalo: "#FFE0B0", offX: -0.12, offY: 0.22, offFrom: 53.7, offTo: 56.0 };
const POSE_TABLE = [
  [48.0, 0.5559, -0.3814, 0.4320],
  [50.4, 1.4371, -1.5878, 0.5432],
  [51.4, 1.4860, -2.3127, 0.8195],
  [53.7, 0.6316, -1.7951, 1.1547],
  [55.4, -0.0967, 0.2229, 1.5511],
  [56.0, 0.1434, 0.0495, 1.2286],
];
const ALPHA_PER_K = [0.9, 0.7, 0.6, 0.6, 0.55];
const ALPHA_MASTER = 0.9;
const COL_RESIDUAL = "#9aa3b5";
const LEGACY_LABELS = [
  { text: "Gemini 3.1 Pro", off: [0.95, 0.62, 0], enter: 1426 / FPS, leave: 1544 / FPS },
  { text: "Claude Opus 4.6 · GPT-5.3-Codex", off: [0.95, -0.18, 0], enter: 1426 / FPS, leave: 1544 / FPS },
];

function legacyKeyed(t, col) {
  const frames = POSE_TABLE.map((r) => r[0]);
  const values = POSE_TABLE.map((r) => r[col]);
  if (t <= frames[0]) return values[0];
  if (t >= frames[frames.length - 1]) return values[values.length - 1];
  let i = 0;
  while (i < frames.length - 2 && t >= frames[i + 1]) i++;
  const span = frames[i + 1] - frames[i];
  const u = clamp01((t - frames[i]) / span);
  const slope = (k) => {
    const a = Math.max(0, k - 1);
    const b = Math.min(frames.length - 1, k + 1);
    return (values[b] - values[a]) / (frames[b] - frames[a]);
  };
  const m0 = slope(i);
  const m1 = slope(i + 1);
  const u2 = u * u;
  const u3 = u2 * u;
  return (
    (2 * u3 - 3 * u2 + 1) * values[i] +
    (u3 - 2 * u2 + u) * m0 * span +
    (-2 * u3 + 3 * u2) * values[i + 1] +
    (u3 - u2) * m1 * span
  );
}

function buildLegacyOrb(THREE, materials, slot) {
  const f0 = slot === "s13" ? S13_F0 : S14_F0;
  const group = new THREE.Group();
  const matLine = materials && typeof materials.line === "function" ? materials.line : null;
  const Seg = THREE.LineSegments ?? THREE.Line;
  const wireMaterial = (color, opacity) => {
    const m = matLine ? matLine(opacity) : new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false });
    m.blending = THREE.AdditiveBlending;
    m.depthWrite = false;
    return m;
  };
  const shells = GENERATIONS.map((gen) => {
    const geo = geodesic(gen.n);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(linePositions(geo.pts, geo.edges), 3));
    const mesh = new Seg(geometry, wireMaterial(new THREE.Color(COL_ACTIVE), 0));
    mesh.visible = false;
    mesh.frustumCulled = false;
    group.add(mesh);
    return { gen, mesh, edges: geo.edges.length, verts: geo.pts.length };
  });

  const innerTex = radialTexture(THREE, [
    [0, rgba(CORE.colorInner, CORE.innerOpacity)],
    [0.45, rgba(CORE.colorHalo, 0.55)],
    [1, rgba(CORE.colorHalo, 0)],
  ]);
  const haloTex = radialTexture(THREE, [
    [0, rgba(CORE.colorHalo, CORE.haloOpacity)],
    [0.55, rgba(CORE.colorHalo, 0.1)],
    [1, rgba(CORE.colorHalo, 0)],
  ]);
  const inner = new THREE.Sprite(new THREE.SpriteMaterial({ map: innerTex, transparent: true, depthWrite: false, opacity: 0, blending: THREE.NormalBlending ?? 1 }));
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, transparent: true, depthWrite: false, opacity: 0, blending: THREE.AdditiveBlending }));
  const fogBack = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshBasicMaterial({ color: COL_ACTIVE, transparent: true, opacity: 0, side: THREE.BackSide ?? 1, depthWrite: false }));
  const fogFront = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshBasicMaterial({ color: COL_ACTIVE, transparent: true, opacity: 0, side: THREE.FrontSide ?? 0, depthWrite: false }));
  group.add(inner, halo, fogBack, fogFront);

  const marker = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), new THREE.MeshBasicMaterial({ color: PALETTE.core }));
  marker.visible = false;
  group.add(marker);

  const labelMeshes = LEGACY_LABELS.map((label) => {
    const { tex, aspect } = labelTexture(THREE, label.text);
    const h = 36 * PIXEL;
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(h * aspect, h),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0 }),
    );
    mesh.position.set(...label.off);
    mesh.frustumCulled = false;
    mesh.visible = false;
    group.add(mesh);
    return { mesh, label };
  });

  const rimDir = new THREE.Vector3(0.62, 0.78, 0.18).normalize();
  const activeC = new THREE.Vector3();
  const shellC = new THREE.Vector3();
  const coreOff = new THREE.Vector3();
  const penPoint = new THREE.Vector3();

  function activeIndex(t) {
    let k = -1;
    for (const g of GENERATIONS) if (t >= g.active[0]) k = g.k;
    return k;
  }
  function shellState(gen, t, activeR) {
    const [a0, a1] = gen.active;
    if (t < a0) return { role: "hidden" };
    const split = gen.tau - BLOOM.splitBefore;
    const close = gen.tau - BLOOM.closeBefore;
    if (t < split) {
      const grow = smooth((t - a0) / (a1 - a0));
      return { role: "active", radius: activeR * (0.35 + 0.65 * grow), opacity: 1, offset: null };
    }
    if (t < close) return { role: "blooming", radius: activeR, opacity: 1, offset: null };
    const res = gen.residual;
    if (!res) return { role: "active", radius: activeR, opacity: 1, offset: null };
    const age = Math.max(0, t - close);
    const shrink = smooth(age / BLOOM.residualShrinkT);
    const targetR = res.ratio * activeR;
    const radius = targetR * (1 - 0.15 * (1 - shrink));
    const opacity = BLOOM.residualFreshOpacity * (1 - shrink) + res.opacity * shrink;
    const offset = res.offset.map((v) => v * activeR);
    return { role: "residual", radius, opacity, offset };
  }
  function edgeAlpha(genK, shellOpacity) {
    return clamp01(ALPHA_PER_K[genK] * shellOpacity * ALPHA_MASTER);
  }
  function place(mesh, center, radius, opacity, color) {
    mesh.visible = opacity > 0.01;
    if (!mesh.visible) return;
    mesh.position.copy(center);
    mesh.scale.setScalar(Math.max(0.001, radius));
    mesh.material.color.set(color);
    mesh.material.opacity = opacity;
  }

  function pose(t) {
    const activeIdx = activeIndex(t);
    const activeR = activeIdx >= 0 ? legacyKeyed(t, 3) : 0;
    activeC.set(legacyKeyed(t, 1), legacyKeyed(t, 2), 0);
    for (const shell of shells) shell.mesh.visible = false;
    let activeShell = null;
    for (const shell of shells) {
      const st = shellState(shell.gen, t, activeR);
      if (st.role === "hidden") continue;
      const isActive = shell.gen.k === activeIdx;
      if (isActive) activeShell = shell;
      shellC.copy(activeC);
      if (st.offset) shellC.add(new THREE.Vector3(...st.offset));
      const color = st.role === "residual" ? COL_RESIDUAL : COL_ACTIVE;
      place(shell.mesh, shellC, st.radius, edgeAlpha(shell.gen.k, st.opacity), color);
    }
    fogBack.visible = false;
    fogFront.visible = false;
    const coreOn = activeIdx >= CORE.minGeneration ? 1 : 0;
    inner.visible = coreOn > 0.01;
    halo.visible = coreOn > 0.01;
    const coreU = smooth((t - CORE.offFrom) / (CORE.offTo - CORE.offFrom));
    coreOff.set(CORE.offX * coreU * activeR, CORE.offY * coreU * activeR, 0);
    inner.position.copy(activeC).add(coreOff);
    halo.position.copy(activeC).add(coreOff);
    inner.scale.set(CORE.innerRadius * activeR * CORE.ellX, CORE.innerRadius * activeR * CORE.ellY, 1);
    halo.scale.setScalar(Math.max(0.001, CORE.haloRadius * activeR));
    inner.material.opacity = CORE.innerOpacity * coreOn;
    halo.material.opacity = CORE.haloOpacity * coreOn;
    for (const { mesh, label } of labelMeshes) {
      const a = smooth((t - label.enter) / 0.25);
      const b = 1 - smooth((t - (label.leave - 0.25)) / 0.25);
      const on = Math.max(0, Math.min(a, b));
      mesh.visible = on > 0.01;
      mesh.material.opacity = on;
      mesh.position.set(activeC.x + label.off[0], activeC.y + label.off[1], label.off[2]);
    }
    const activePen = PEN_WINDOWS[slot].some(([a, b]) => t >= a && t <= b);
    if (activePen) {
      penPoint.set((guideX(t) - SCREEN_CX) * PIXEL, activeC.y + activeR * rimDir.y, 0);
      marker.position.copy(penPoint);
      marker.visible = true;
    } else {
      marker.visible = false;
    }
    facts.current.k = activeIdx;
    facts.current.R = activeR;
    facts.current.visible = activeShell !== null;
  }

  function play(since) {
    pose((f0 + since + ARRIVE_OFFSET) / FPS);
  }
  function pen(since) {
    const fAbs = f0 + since + ARRIVE_OFFSET;
    const t = fAbs / FPS;
    const R = legacyKeyed(t, 3);
    const cy = legacyKeyed(t, 2);
    const active = PEN_WINDOWS[slot].some(([a, b]) => t >= a && t <= b);
    if (active) {
      penPoint.set((guideX(t) - SCREEN_CX) * PIXEL, cy + R * rimDir.y, 0);
    } else if (t < SLOT_END[slot]) {
      penPoint.set((guideX(t) - SCREEN_CX) * PIXEL, cy + 6 * R, 0);
    } else {
      return null;
    }
    marker.position.copy(penPoint);
    marker.visible = active;
    if (typeof group.updateWorldMatrix === "function") group.updateWorldMatrix(true, false);
    if (group.matrixWorld) return penPoint.clone().applyMatrix4(group.matrixWorld);
    return penPoint.clone();
  }

  const RAMP = 8;
  const ramp = (u) => smooth(u);
  function soft(frame) {
    if (frame < S13_F0 + 8) return 12 * ramp((frame - S13_F0) / RAMP);
    if (frame < S13_F0 + 16) return 12;
    if (frame < 1539) return 0;
    if (frame < 1547) return 12 * ramp((frame - 1539) / RAMP);
    if (frame < S14_F0) return 26;
    if (frame < 1616) return 16;
    if (frame < 1649) return 0;
    if (frame < 1657) return 12 * ramp((frame - 1649) / RAMP);
    return 12;
  }

  const sharp = new THREE.Vector3(0, 0, 0);
  const park = new THREE.Vector3(0, 0, 0);
  const totalEdges = shells.reduce((sum, s) => sum + s.edges, 0);
  const facts = {
    slot,
    generations: shells.map((s) => ({
      k: s.gen.k, n: s.gen.n, chordR: Math.round((1.0515 / s.gen.n) * 1000) / 1000,
      edges: s.edges, verts: s.verts,
      residual: s.gen.residual ? { ratio: s.gen.residual.ratio, opacity: s.gen.residual.opacity } : null,
    })),
    totalEdges, worstFrameEdges: totalEdges,
    coreFromGeneration: CORE.minGeneration, innerRadius: CORE.innerRadius, haloRadius: CORE.haloRadius,
    drawCalls: shells.length + 1 + 1 + 2 + 1 + labelMeshes.length,
    current: { k: -1, R: 0, visible: false },
  };
  return { object: group, park, play, pen, sharp, flat: false, soft, facts };
}

export function makeSelfBuild(THREE, materials = {}) {
  return buildSelfOrb(THREE, materials);
}

export function makeGiantOrb(THREE, materials = {}) {
  return buildLegacyOrb(THREE, materials, "s14");
}
