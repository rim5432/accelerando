// Stage 5 · slot 13 — the sphere that builds itself, as a lineage conveyor.
//
// On the owner's correction of 2026-11-30 and that night's frame-by-frame read of the original: one
// polyhedron approximating a sphere builds at a working position. Each self's crown throws pieces of
// lattice and small code tokens upward; the cloud condenses into an upright bowl above it — a sphere
// whose wall grows up from its bottom, the edges clipped at the wall's height, the steep ones standing
// a moment as a jagged crown — the leftovers fall back onto the ball, and the wall closes over into the
// next, denser self. Two bell pulses step the whole column down-right and the older self leaves through
// the bottom edge. At the seam an open bowl hangs over the newest ball, the self before it is still
// leaving, and an earlier self's crown is coming up through the edge. Every solid turns about its own
// tilted axis — slowly through a hold, faster through a pulse — the owner's reading of the original.
// The camera holds still: the motion is the world's. The sky and its rain are the void layer's, keyed
// by slot there. The red head is not in the shot (the window's row says the head is away); this module
// takes no pen. Labels: the reference names each solid with a model name; our wording is not this
// module's to choose, so each self exports a label anchor in `facts.labels`, and no text of ours is
// drawn but the code tokens' — ours, not the original's.
//
// The look, from the original at 3x and by the luma of its discs: lines about 0.8 capture px across at
// a mid grey, with lit vertices; and its "yarn" is no material — it is a wire ball smeared along its own
// slide by the exposure (f1490–1498, f1538–1546): a doubled lattice at the pulse's first frames, its box
// stretched in height, its lattice combed into strands along the slide over a body of even grey — mean 55
// for the second self and 83 for the third, none brighter than 135, where the still ball carries 39 with
// strands at 174. The smear holds more light than its still frame: light that meets light adds. So the
// exposure is four copies a quarter-frame apart, each dimmer than the last and itself an exposure over its
// span (its tiles add), the copies screened in linear space — coincident, they are the still's strand at
// its own tone; spread, their light sums — before the film's transfer (stacked in display space they
// saturate: 170 against 83). So the device draws its exposure apart: sixteen tiles, the whole lineage
// each, posed over the last three quarters of a frame into four half-float targets, and the targets laid
// over the frame (`pass`, called by the world layer once the pose stands). The lines stay thin: where the
// copies land on one another — along the slide — they are the strand, and across it a fog; a piece's
// streak is its travel between two copies. The world's shutter (systems/post.js) tiers by the camera's
// slide, nil under this still camera, and four or eight copies of a thin line do not read as a ribbon.
//
// Frame 14 keeps the lineage (its device, devices/world-seed.js, mounts `makeLineage(THREE, "s14")` on the same
// machinery): the column steps twice more, the fourth self is thrown past its place, and the fifth — the seed —
// lights, swells and draws in on its core. The seam is one object: the same tiles, the same programme clock.
//
// Authored in the station frame (systems/camera.js): x across the picture, y up it, z toward the camera, the
// dock at the origin; the rig stands at zoom 1, aim 0 through the window, so station units are film px / 180
// and the reference's capture px map at ×2.25. Seek-pure: every pose is a closed form of the absolute time; the
// only chance is a fixed-seed hash. No clock, no carried frame state. s14's device starts from `EXIT`.

import { FILM, NODES } from "/film/timing.js";
import { PIXEL } from "/film/systems/camera.js";

// The seam state at f1568, screen units (u = film px / 180 from the dock, y up). `bowl` is the sphere the open
// bowl is the lower part of: its centre, the radius of its rim, and the rim's height above the equator as a
// share of that radius. `tip` is an earlier self, its crown coming up through the bottom edge. No core:
// s14's ignites at f1616–1619 and is not this module's.
export const EXIT = {
  ball: { centre: [0.125, -0.97, 0], radius: 0.975, subdiv: 3 },
  bowl: { centre: [-0.19, 1.95, 0], rimRadius: 1.02, open: 0.5 },
  tip: { centre: [1.575, -4.66, 0], radius: 0.35, subdiv: 1 },
  falling: { from: [-0.19, 0.77, 0], to: [0.1, 0, 0] },
};

// Life on the film's clock, absolute frames: the reference's own beats.
const TL = {
  weave1: [1430, 1433], // self 1 weaves in whole, a sphere's width above its place
  drop1: [1437, 1443], // and drops into it, already turning
  emitA: [1446, 1458], // round A: pieces and tokens rise off the crown
  wallA: [1456, 1480], // bowl #1: its wall grows up from the bottom and closes over — ball #2, the denser self
  takeA: [1464, 1481], // the cloud's pieces are taken into the wall as it rises — nothing falls back
  pulse1: [1489.6, 1498.8], // sink pulse 1, bell ease, peak f1494→1495: the column steps down-right
  emitB: [1504, 1514], // round B: the cloud gathers up-left of ball #2
  wallB: [1512, 1533], // bowl #2 knits to the upper left and closes over — ball #3
  takeB: [1513, 1529], // taken into bowl #2's near side
  pulse2: [1538.7, 1547.7], // sink pulse 2, peak f1543→1544: ball #3 lands, ball #2 is gone below
  emitC: [1550, 1562], // round C: ball #3's crown throws up the finest bowl
  wallC: [1555, 1577], // bowl #3 grows over ball #3 and closes through the seam
  takeC: [1562, 1576], // taken into bowl #3's near side
  tip: [1553, 1566], // an earlier self's crown comes up through the bottom edge
  pulse3: [1580, 1588], // sink pulse 3, peak f1584: the column steps down-right once more
  leave3: [1586, 1606], // ball 3, landed at the bottom edge, sinks out through the next round
  emitD: [1590, 1600], // round D: ball 4's crown throws up the next bowl
  wallD: [1598, 1614], // bowl 4 grows a sphere's width over ball 4 and closes over — the seed
  takeD: [1602, 1612], // taken into the seed's near side
  pulse4: [1614, 1621], // sink pulse 4, peak f1617.5
  leave4: [1616, 1630], // ball 4, landed at the bottom edge, sinks out as the seed swells
  ignite: [1616, 1622], // the seed's core lights; the seed alone swells to f1646 and draws in to f1666
  tip2: [1600, 1616], // an earlier self's crown comes up through the bottom edge again
  spiral: [1670, 1674.5], // the seed implodes on its core in four frames and is a dot
};

// Places, station units (180 px each), in the column's own frame — the reference's measured screen position
// minus the column's travel at its measuring frame — so the pulses carry every part.
const PULSE1 = [1.225, -3.244]; // u: the column's first step, the reference's measured (+98, +259.5) px
const PULSE2 = [1.019, -3.075]; // u: the second, (+81.5, +246) px
const G1 = [-0.02, -1.06, 0]; // the first icosahedron: (238, 571) at capture
const BALL2 = [-0.02, 2.1, 0]; // ball #2 before pulse 1; bowl #1 is the lower wall of this sphere
const BALL3 = [-2.125, 5.344, 0]; // ball #3 before pulse 2; bowl #2 is the lower wall of this sphere
const BOWL3 = [
  EXIT.bowl.centre[0] - PULSE1[0] - PULSE2[0],
  EXIT.bowl.centre[1] - PULSE1[1] - PULSE2[1],
  0,
]; // bowl #3's sphere, over ball #3 at the seam
const TIP = [EXIT.tip.centre[0] - PULSE1[0] - PULSE2[0], 1.55, 0]; // the earlier self at the bottom edge, rising 0.11 u
const SETTLE2 = [-0.1425, -0.0735]; // u: ball #2's drift at its station, f1500–1537
const R1 = 0.67; // the first icosahedron
const BOWL1_R = [0.2, 0.86]; // bowl #1's radius while its wall grows; ball #2 then fills out to R2
const R2 = [0.86, 0.89]; // ball #2
const BOWL2_R = [0.39, 0.94]; // bowl #2's radius while its wall grows
const R3 = [0.94, 0.975]; // ball #3
const BOWL3_R = [0.42, 1.18]; // bowl #3's radius
const R_TIP = 0.35;
const PULSE3 = [0.4, -3.225]; // u: the column's third step, the reference's measured (+32, +258) px
const PULSE4 = [0.5, -1.46]; // u: the fourth, (+40, +117) px
const BALL4 = BOWL3; // bowl 3's sphere, closed over ball 3 — ball 4
const SEED4 = [-3.1065, 11.6815, 0]; // bowl 4's sphere, a sphere's width over ball 4: the seed, before its last step
// A second earlier self at the bottom edge once pulse 3 has landed (column frame).
const TIP2 = [0.2 - PULSE1[0] - PULSE2[0] - PULSE3[0], -5.1 - PULSE1[1] - PULSE2[1] - PULSE3[1], 0];
// The seed's radius, u, by frame: its bowl's growth, then the swelling and the drawing in.
const SEED_R = [
  [1598, 0.5],
  [1614, 1.35],
  [1621, 1.35],
  [1628, 1.63],
  [1646, 1.84],
  [1656, 1.14],
  [1670, 1.06],
  [1671, 0.94],
  [1672, 0.72],
  [1673, 0.44],
  [1674, 0.18],
];
const SEED_LIGHT = 0.6; // how much more the seed shines once its core has lit, against a ball's lattice
const WORDS = ["forward()", "grad", "epoch", "step()", "weights", "logits", "sample", "attn"];
const COL_EDGE = "#DAD5D6";
const COL_OLD = "#8E898B";
const COL_DOT = "#F6F1F1";
const COL_PIECE = "#E6E0E1";
const STRUT_PX = 1.6; // film px across a line's core; with its halo the original's read 1.6 capture px, soft
const HALO_PX = 5.5; // film px across the halo
const LINE = 0.06; // a line's core before its copies screen together: the original's still reads 70–100, 174 at most
const HALO = 0.0025; // the halo's: the original's still reads 22 between its lines
const DOT_PX = 6.5; // film px across a vertex
const DOT = 0.15; // a vertex's light before its copies screen together: the original's 174
const COPIES = 4; // the exposure's copies
const SUB = 4; // the tiles a copy is drawn by, over its own quarter-frame
const TILES = COPIES * SUB;
const EXPOSURE = { step: 0.25, damp: 0.85 }; // frames between copies; a copy's light against the one newer
const SLIDE_LIGHT = 0.7; // the slide lights the lattice: this much more at a pulse's steepest — the original's smear holds four times its still's light

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
const within = (p) => {
  const u = clamp01(p);
  return u * u * (3 - 2 * u);
};
const lerp = (a, b, u) => a + (b - a) * u;
const phase = (w, t) => clamp01((t - w[0]) / (w[1] - w[0]));
// A table of [frame, value] read with a smooth step between neighbours, flat outside.
const ramp = (f, keys) => {
  const i = keys.findIndex(([k]) => f < k);
  if (i < 0) return keys[keys.length - 1][1];
  if (i === 0) return keys[0][1];
  const [a, va] = keys[i - 1];
  const [b, vb] = keys[i];
  return lerp(va, vb, within((f - a) / (b - a)));
};
// The pulses' ease: a smootherstep displacement, whose peak rate is 1.875× the mean — the reference's bell
// (peak 51–56 capture px a frame on a 262 px step over 9 f).
const bell = (w, f) => {
  const u = clamp01((f - w[0]) / (w[1] - w[0]));
  return u * u * u * (u * (6 * u - 15) + 10);
};
// Deterministic [0,1) hash, index-seeded (replaces Math.random; seek-pure).
const hash = (i) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const DEG = Math.PI / 180;

// ── Icosphere: base ico, each face split into an n×n barycentric grid, projected back onto the unit sphere;
// vertices and edges deduplicated once. `up` stands a vertex at the top first, so the latitudes are rings and
// a wall rising from the bottom climbs them in order.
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

function geodesic(n, up) {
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

// A sphere's edges by the height of their lower end, and its vertices by the lowest end of the edges they join: a
// wall of height `h` is the edges whose lower end it has passed, each whole — so the band it is climbing stands as a
// crown of up-pointing triangles, the rest of the band open, as the original's bowls do — and a vertex lights with
// its first edge.
function cupped(THREE, geo) {
  const { pts, edges } = geo;
  const sorted = edges
    .map(([a, b]) => (pts[a][1] <= pts[b][1] ? [a, b] : [b, a]))
    .sort((p, q) => pts[p[0]][1] - pts[q[0]][1]);
  const low = pts.map(() => Infinity);
  for (const [a, b] of edges) {
    low[a] = Math.min(low[a], pts[b][1]);
    low[b] = Math.min(low[b], pts[a][1]);
  }
  const order = pts.map((v, i) => [Math.min(v[1], low[i]), v]).sort((p, q) => p[0] - q[0]);
  const positions = new Float32Array(order.length * 3);
  order.forEach(([, v], k) => positions.set(v, k * 3));
  const dots = new THREE.BufferGeometry();
  dots.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return {
    pts,
    edges: sorted,
    minY: sorted.map(([a]) => pts[a][1]),
    dots,
    vertY: order.map(([y]) => y),
  };
}

const below = (ys, h) => {
  let k = 0;
  while (k < ys.length && ys[k] <= h) k++;
  return k;
};

function discTexture(THREE) {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.4, "rgba(250,246,246,0.85)");
  g.addColorStop(1, "rgba(250,246,246,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// A line's soft edge across a strut: light at the core, out to nothing at the edge's width.
function edgeTexture(THREE) {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 1;
  const img = canvas.getContext("2d").createImageData(64, 1);
  for (let i = 0; i < 64; i++)
    img.data.set([255, 255, 255, Math.round(255 * Math.sin((Math.PI * (i + 0.5)) / 64))], i * 4);
  canvas.getContext("2d").putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// A code token, small: the reference's read four to five capture px of cap height, light grey, soft with motion.
function wordTexture(THREE, text) {
  if (typeof document === "undefined") return { tex: null, aspect: 4 };
  const font = "300 22px 'Helvetica Neue', Arial, sans-serif";
  const probe = document.createElement("canvas").getContext("2d");
  probe.font = font;
  const w = Math.ceil(probe.measureText(text).width);
  const canvas = document.createElement("canvas");
  canvas.width = w + 8;
  canvas.height = 30;
  const ctx = canvas.getContext("2d");
  ctx.font = font;
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#D9D4D5";
  ctx.fillText(text, 4, canvas.height / 2 + 1);
  ctx.fillText(text, 4, canvas.height / 2 - 1); // drawn twice a little apart: the blur of a token in motion
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return { tex, aspect: canvas.width / canvas.height };
}

// The column's travel: the bell pulses, the whole column sliding together, no parallax; the rig never moves.
const PULSES = [PULSE1, PULSE2, PULSE3, PULSE4];
function travel(f) {
  return PULSES.reduce(
    (g, d, i) => {
      const b = bell(TL[`pulse${i + 1}`], f);
      return [g[0] + d[0] * b, g[1] + d[1] * b, 0];
    },
    [0, 0, 0],
  );
}

// A pulse's rate, 1 at its bell's steepest; the slide lights the column's lattice.
const slideRate = (w, f) => {
  const u = clamp01((f - w[0]) / (w[1] - w[0]));
  return 16 * u * u * (1 - u) * (1 - u);
};
const slideLight = (f) =>
  1 +
  SLIDE_LIGHT *
    Math.max(...[TL.pulse1, TL.pulse2, TL.pulse3, TL.pulse4].map((w) => slideRate(w, f)));

// The integral of a raised cosine of speed over a window: 0 before it, 1/2 after it, closed form inside.
const bump = (u) => (u <= 0 ? 0 : u >= 1 ? 0.5 : u / 2 - Math.sin(2 * Math.PI * u) / (4 * Math.PI));

// The liveliness: a shell breathes once as it closes and again as a pulse lands it — a radial thump over nine
// frames — and every self hangs on a slow bob of its own phase.
const thump = (f, t0, amp = 0.06) => (f < t0 ? 0 : amp * Math.sin(Math.PI * clamp01((f - t0) / 9)));
const bob = (f, k) => 0.03 * Math.sin((f * 2 * Math.PI) / 47 + k * 2.4);

// The spill, a round at a time, in the column's frame: pieces rise off `from` by the old ball's crown, hang
// about `to` (and `span` above it) — the new self's place — and are taken into `self`'s lattice over `take`.
const ROUNDS = [
  {
    n: 16,
    emit: TL.emitA,
    wall: TL.wallA,
    take: TL.takeA,
    self: "two",
    from: [G1[0], G1[1] + R1 * 0.85],
    to: [BALL2[0], G1[1] + 1.7],
    span: 1.0,
  },
  {
    n: 24,
    emit: TL.emitB,
    wall: TL.wallB,
    take: TL.takeB,
    self: "three",
    from: [BALL2[0] - 0.35, BALL2[1] + 0.6],
    to: [BALL3[0] + 0.5, BALL3[1] - 0.75],
    span: 0,
  },
  {
    n: 18,
    emit: TL.emitC,
    wall: TL.wallC,
    take: TL.takeC,
    self: "bowl",
    from: [BALL3[0], BALL3[1] + 0.8],
    to: [BOWL3[0], BOWL3[1] + 0.3],
    span: 0.6,
  },
  {
    n: 18,
    emit: TL.emitD,
    wall: TL.wallD,
    take: TL.takeD,
    self: "seed",
    from: [BALL4[0], BALL4[1] + 1.18],
    to: [SEED4[0] + 0.3, SEED4[1] - 1.3],
    span: 0.8,
  },
];
const PIECE_N = ROUNDS.reduce((s, r) => s + r.n, 0);

// The selves a slot's tiles draw: a geodesic's subdivisions, where it stands in the column's frame, its radius.
const SELVES = {
  s13: {
    ico: { subdiv: 1, at: G1, radius: R1, dim: 0.6 },
    two: { subdiv: 2, at: BALL2, radius: R2, dim: 0.75 },
    three: { subdiv: 3, at: BALL3, radius: R3, dim: 1 },
    bowl: { subdiv: 4, at: BOWL3, radius: BOWL3_R, dim: 1 },
    tip: { subdiv: 1, at: TIP, radius: R_TIP, dim: 0.7, old: true },
  },
  s14: {
    three: { subdiv: 3, at: BALL3, radius: R3, dim: 1 },
    four: { subdiv: 5, at: BALL4, radius: BOWL3_R, dim: 1 },
    seed: { subdiv: 5, at: SEED4, radius: SEED_R, dim: 1 },
    tip: { subdiv: 1, at: TIP, radius: R_TIP, dim: 0.7, old: true },
    tip2: { subdiv: 1, at: TIP2, radius: R_TIP, dim: 0.7, old: true },
  },
};

// A quad across the whole picture, whatever the camera.
const SCREEN_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export function makeLineage(THREE, slot) {
  const group = new THREE.Group();
  // The exposure is drawn apart: its tiles are posed in the dock's local units under `inner`, the root of
  // a scene of their own, and `pass` sets that root where the mount has put `group`. The lineage's own
  // travel — the two pulses — moves each tile's own group, never the root.
  const inner = new THREE.Group();
  inner.matrixAutoUpdate = false;
  const exposureScene = new THREE.Scene();
  exposureScene.add(inner);
  // The exposure's light is summed in linear space and shown through the film's own transfer. Only a copy's
  // own drawing has edges, so the copy targets are multisampled and the picture, which takes them in as
  // quads, is not.
  const copies = Array.from(
    { length: COPIES },
    () =>
      new THREE.WebGLRenderTarget(FILM.width, FILM.height, {
        type: THREE.HalfFloatType,
        depthBuffer: false,
        samples: 4,
      }),
  );
  // A sampler array takes a constant index only, so the copies are named one by one.
  const picture = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      uniforms: Object.fromEntries(
        copies.map((target, i) => [`copy${i}`, { value: target.texture }]),
      ),
      vertexShader: SCREEN_VERTEX,
      fragmentShader: /* glsl */ `
        ${copies.map((_, i) => `uniform sampler2D copy${i};`).join(" ")}
        varying vec2 vUv;
        void main() {
          vec3 unlit = vec3(1.0);
          ${copies.map((_, i) => `unlit *= vec3(1.0) - texture2D(copy${i}, vUv).rgb;`).join(" ")}
          gl_FragColor = vec4(vec3(1.0) - unlit, 1.0);
          #include <colorspace_fragment>
        }
      `,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.CustomBlending,
      // Light added: the picture's own transparency is not its to fill.
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneFactor,
      blendSrcAlpha: THREE.ZeroFactor,
      blendDstAlpha: THREE.OneFactor,
    }),
  );
  picture.frustumCulled = false;
  picture.renderOrder = 1e6;
  group.add(picture);
  const node = NODES.find((n) => n.id === slot);
  const t0 = node.change.arrive / FILM.fps; // the arrival pulse, s; play adds `since` to it

  const UP = new THREE.Vector3(0, 1, 0);
  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const dotTex = discTexture(THREE);
  const edgeTex = edgeTexture(THREE);
  const STRUT = STRUT_PX * PIXEL;
  const HALO_W = HALO_PX * PIXEL;
  const m4 = new THREE.Matrix4();
  const at = new THREE.Vector3();
  const scale = new THREE.Vector3();
  const dir = new THREE.Vector3();
  const quat = new THREE.Quaternion();
  const tint = new THREE.Color();
  // A copy's tiles add — they are one exposure over its span; the copies are kept as a trail keeps them
  // (`pass`): where lines cross or a copy meets the next, the picture keeps the tone, as the original's does.
  const ink = (color, map = null) =>
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(color),
      map,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

  // A solid: its lattice as struts of the film's own width, one instanced box an edge, each behind its soft
  // edge; its vertices as points.
  function solid(parent, n, up, color, dim = 1) {
    const c = cupped(THREE, geodesic(n, up));
    const roots = [];
    const ways = [];
    const quats = [];
    const lens = [];
    for (const [a, b] of c.edges) {
      at.set(...c.pts[a]);
      dir.set(...c.pts[b]).sub(at);
      lens.push(dir.length());
      roots.push(at.clone());
      quats.push(new THREE.Quaternion().setFromUnitVectors(UP, dir.clone().normalize()));
      ways.push(dir.clone().normalize());
    }
    const mesh = new THREE.InstancedMesh(unitBox, ink(color), c.edges.length);
    const halo = new THREE.InstancedMesh(unitBox, ink(color, edgeTex), c.edges.length);
    for (const m of [mesh, halo]) m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    const dots = new THREE.Points(
      c.dots,
      new THREE.PointsMaterial({
        color: new THREE.Color(COL_DOT),
        size: DOT_PX,
        sizeAttenuation: false,
        map: dotTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    for (const m of [halo, mesh, dots]) {
      m.visible = false;
      m.frustumCulled = false;
      parent.add(m);
    }
    return {
      mesh,
      halo,
      dots,
      roots,
      ways,
      quats,
      lens,
      minY: c.minY,
      vertY: c.vertY,
      dim,
    };
  }

  // Each solid's turn: an axis tilted `tau` degrees from up toward the azimuth `psi` — 90 is the camera, so a
  // cup's lean shows the picture into it — a spin in degrees a frame, the windows it spins up in (`peak` extra
  // degrees a frame at the window's middle), and a slow nod of the axis about its perpendicular.
  const axisOf = (tau, psi) =>
    new THREE.Vector3(
      Math.sin(tau * DEG) * Math.cos(psi * DEG),
      Math.cos(tau * DEG),
      Math.sin(tau * DEG) * Math.sin(psi * DEG),
    );
  const turnSpec = (tau, psi, spin, boosts, nod, period, phase0) => ({
    axis: axisOf(tau, psi),
    spin,
    boosts,
    nodAxis: axisOf(90, psi + 90),
    nod,
    period,
    phase: phase0,
  });
  const SPIN_UP = [TL.pulse1, TL.pulse2, TL.pulse3, TL.pulse4].map((w) => [...w, 3.6]);
  const TURNS = {
    ico: turnSpec(24, 60, 1.4, [[1430, 1444, 3], ...SPIN_UP], 0.08, 84, 0),
    two: turnSpec(20, 90, 1.4, SPIN_UP, 0.07, 92, 0.37),
    three: turnSpec(20, 75, 1.4, SPIN_UP, 0.07, 88, 0.61),
    bowl: turnSpec(20, 90, 1.1, [], 0.05, 80, 0.2),
    four: turnSpec(20, 75, 1.4, SPIN_UP, 0.07, 88, 0.2),
    seed: turnSpec(15, 60, 1.2, SPIN_UP, 0.05, 80, 0.5),
    tip: turnSpec(30, 120, 1.2, [], 0.06, 76, 0.5),
  };
  const q = new THREE.Quaternion();
  const qNod = new THREE.Quaternion();
  function turn(o, f) {
    const angle =
      o.spin * (f - 1408) +
      o.boosts.reduce((s, [a, b, peak]) => s + peak * (b - a) * bump((f - a) / (b - a)), 0);
    q.setFromAxisAngle(o.axis, angle * DEG);
    return q.premultiply(
      qNod.setFromAxisAngle(
        o.nodAxis,
        o.nod * Math.sin(((f - 1408) / o.period + o.phase) * 2 * Math.PI),
      ),
    );
  }

  // A solid at an instant: its centre, radius, wall height (`h` on the unit sphere: -1 none, 1 closed), its
  // light, its turn, and its copy's share of the exposure's light.
  function wall(f, s, x, y, r, h, lit, turnQ, weight) {
    const light = lit * slideLight(f);
    s.place = [x, y, 0];
    s.radius = r;
    const n = below(s.minY, h);
    const on = n > 0 && light > 0.01;
    s.mesh.visible = s.halo.visible = s.dots.visible = on;
    if (!on) return;
    s.mesh.count = s.halo.count = n;
    for (let i = 0; i < n; i++) {
      const len = s.lens[i] * r;
      at.copy(s.roots[i])
        .multiplyScalar(r)
        .addScaledVector(s.ways[i], len / 2);
      m4.compose(at, s.quats[i], scale.set(STRUT, len, STRUT));
      s.mesh.setMatrixAt(i, m4);
      m4.compose(at, s.quats[i], scale.set(HALO_W, len, HALO_W));
      s.halo.setMatrixAt(i, m4);
    }
    for (const m of [s.mesh, s.halo, s.dots]) {
      m.position.set(x, y, 0);
      m.quaternion.copy(turnQ);
    }
    s.mesh.instanceMatrix.needsUpdate = true;
    s.halo.instanceMatrix.needsUpdate = true;
    s.mesh.material.opacity = LINE * s.dim * light * weight;
    s.halo.material.opacity = HALO * light * weight;
    s.dots.geometry.setDrawRange(0, below(s.vertY, h));
    s.dots.material.opacity = DOT * light * weight;
  }

  // One tile of the exposure: the whole lineage, posed at its own instant.
  const tiles = Array.from({ length: TILES }, () => {
    const own = new THREE.Group();
    inner.add(own);
    const solids = Object.fromEntries(
      Object.entries(SELVES[slot]).map(([name, s]) => [
        name,
        solid(own, s.subdiv, s.subdiv > 1, s.old ? COL_OLD : COL_EDGE, s.dim),
      ]),
    );
    const pieces = new THREE.InstancedMesh(unitBox, ink(COL_PIECE), PIECE_N * 2);
    pieces.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    pieces.frustumCulled = false;
    pieces.visible = false;
    own.add(pieces);
    const tokens = ROUNDS.map(() =>
      WORDS.map((text) => {
        const { tex, aspect } = wordTexture(THREE, text);
        const m = new THREE.Mesh(
          new THREE.PlaneGeometry(0.075 * aspect, 0.075),
          new THREE.MeshBasicMaterial({
            map: tex,
            transparent: true,
            opacity: 0,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          }),
        );
        m.visible = false;
        m.frustumCulled = false;
        own.add(m);
        return m;
      }),
    );
    return { own, solids, pieces, tokens };
  });

  // A piece at an instant: where the tile's exposure found it and leaves it, the lattice it is a piece of and
  // its tumble, and its light. Thrown off the old ball's crown — fastest leaving it, bowing to one side as it
  // climbs — it wanders in the cloud over the new self's place, then is taken into that self's near side and
  // goes out as the lattice takes it. Nothing falls back: the lineage's flow is toward the self being built.
  function piece(i, f, exposure, solids) {
    let k = i;
    const round = ROUNDS.find((r) => (k -= r.n) < 0);
    const spawn =
      round.emit[0] + (k / round.n) * (round.emit[1] - round.emit[0]) + hash(i * 2 + 1) * 1.5;
    const age = f - spawn;
    if (age < 0) return null;
    const rise = 3 + hash(i * 2 + 2) * 6; // frames the climb to the cloud takes
    const takeAt = round.take[0] + hash(i + 3) * (round.take[1] - round.take[0]);
    const feed = 5 + hash(i + 41) * 5;
    const light = within(age / 3) * (1 - within((f - takeAt - feed * 0.55) / (feed * 0.45)));
    if (light <= 0.01) return null;
    const from = [
      round.from[0] + (hash(i + 17) - 0.5) * 0.9,
      round.from[1] + (hash(i + 23) - 0.5) * 0.2,
      (hash(i + 29) - 0.5) * 0.5,
    ];
    const cloud = [
      round.to[0] + (hash(i + 31) - 0.5) * 1.3,
      round.to[1] + hash(i + 7) * round.span,
      (hash(i + 13) - 0.5) * 0.6,
    ];
    const dx = cloud[0] - from[0];
    const dy = cloud[1] - from[1];
    const len = Math.hypot(dx, dy) || 1;
    const pos = (time) => {
      const w = time - spawn;
      const e = 1 - (1 - clamp01(w / rise)) ** 2;
      const bow = (hash(i + 37) - 0.5) * 0.7 * Math.sin(Math.PI * e);
      const hang = [
        lerp(from[0], cloud[0], e) -
          (dy / len) * bow +
          0.05 * Math.sin(w * 0.55 + hash(i + 5) * 6.28),
        lerp(from[1], cloud[1], e) +
          (dx / len) * bow +
          0.04 * Math.sin(w * 0.47 + hash(i + 11) * 6.28),
        lerp(from[2], cloud[2], e),
      ];
      if (time < takeAt) return hang;
      // slot 14 has no lattice called bowl: bowl 3 closed is ball 4 there
      const s = solids[slot === "s14" && round.self === "bowl" ? "four" : round.self];
      if (!s?.place) return hang;
      // the way in: spread about the side of the shell that faces the old ball
      const bx = round.from[0] - s.place[0];
      const by = round.from[1] - s.place[1];
      const bl = Math.hypot(bx, by) || 1;
      const a = (hash(i + 47) - 0.5) * 1.9;
      const into = [
        (bx / bl) * Math.cos(a) - (by / bl) * Math.sin(a),
        (bx / bl) * Math.sin(a) + (by / bl) * Math.cos(a),
        (hash(i + 59) - 0.5) * 0.9,
      ];
      const il = Math.hypot(...into);
      const u = clamp01((time - takeAt) / feed) ** 1.6; // gathers speed as the lattice takes it
      return [
        lerp(hang[0], s.place[0] + (into[0] / il) * s.radius, u),
        lerp(hang[1], s.place[1] + (into[1] / il) * s.radius, u),
        lerp(hang[2], s.place[2] + (into[2] / il) * s.radius, u),
      ];
    };
    return {
      head: pos(f),
      tail: pos(Math.max(f - exposure, spawn)),
      angle: 90 + (hash(i + 71) - 0.5) * 70 + (hash(i + 73) - 0.5) * 30 * Math.sin(age * 0.3), // steep, swaying
      depth: Math.sin(hash(i + 79) * 6.28 + age * 0.4),
      rest: 0.1 + hash(i + 83) * 0.14, // u of lattice it is a piece of
      light: light * (1 - 0.3 * within(phase(round.wall, f))),
    };
  }

  const head = new THREE.Vector3();
  const tail = new THREE.Vector3();
  const way = new THREE.Vector3();
  // One strut of an instanced mesh from `tail` to `head`, `STRUT` across, at the light `lit`.
  function strut(mesh, k, a, b, lit) {
    const len = a.distanceTo(b);
    m4.compose(
      at.addVectors(a, b).multiplyScalar(0.5),
      quat.setFromUnitVectors(UP, way.subVectors(a, b).divideScalar(len || 1)),
      scale.set(STRUT, len, STRUT),
    );
    mesh.setMatrixAt(k, m4);
    mesh.setColorAt(k, tint.setScalar(lit));
  }

  function pose13(tile, f, weight, exposure) {
    const { solids } = tile;
    const [gx, gy] = travel(f);
    tile.own.position.set(gx, gy, 0);

    // ── self 1: weaves in whole a sphere's width above its place and drops into it already turning; after
    // pulse 1 it sits at the bottom edge as a crown — flickering a moment — until pulse 2 carries it under
    const gone1 = within(phase([1502, 1528], f));
    wall(
      f,
      solids.ico,
      G1[0],
      G1[1] + 1.5 * (1 - within(phase(TL.drop1, f))) - 0.25 * gone1 + bob(f, 1),
      R1 * lerp(0.4, 1, within(phase(TL.weave1, f))),
      lerp(-1, 1.01, phase(TL.weave1, f)),
      within((f - TL.weave1[0]) / 2) *
        (1 - within(phase([1544, 1552], f))) *
        (f >= 1502 && f < 1512 ? 0.55 + 0.45 * (hash(Math.floor(f) * 3.7) > 0.45 ? 1 : 0.15) : 1),
      turn(TURNS.ico, f),
      weight,
    );
    wall(
      f,
      solids.tip,
      TIP[0],
      TIP[1] + 0.11 * within(phase(TL.tip, f)),
      R_TIP,
      1,
      0.8 * within(phase(TL.tip, f)),
      turn(TURNS.tip, f),
      weight,
    );

    // ── self 2: bowl #1's wall rises from the bottom of the sphere above the icosahedron and closes over — a
    // thump — and pulse 1 lands it at the working place with another; it settles there until pulse 2 carries it on
    const settled = within(phase([1500, 1537], f));
    wall(
      f,
      solids.two,
      BALL2[0] + SETTLE2[0] * settled,
      BALL2[1] + SETTLE2[1] * settled + bob(f, 2),
      lerp(
        lerp(BOWL1_R[0], BOWL1_R[1], within(phase([1456, 1468], f))),
        R2[1],
        within(phase([1484, 1492], f)),
      ) *
        (1 + thump(f, TL.wallA[1], 0.05) + thump(f, 1494.2)),
      lerp(-1, 1.01, phase(TL.wallA, f)),
      within((f - TL.wallA[0]) / 4) * (1 - within(phase([1547, 1549.5], f))),
      turn(TURNS.two, f),
      weight,
    );

    // ── self 3: bowl #2 knits to the upper left of ball #2 and closes over; pulse 2 lands ball #3 at the
    // working place, where it fills out
    wall(
      f,
      solids.three,
      BALL3[0],
      BALL3[1] + bob(f, 3),
      lerp(
        lerp(BOWL2_R[0], BOWL2_R[1], within(phase([1512, 1521], f))),
        R3[1],
        within(phase([1540, 1552], f)),
      ) *
        (1 + thump(f, TL.wallB[1], 0.05) + thump(f, 1543.2)),
      f < 1518
        ? lerp(-1, -0.48, phase([1511, 1518], f))
        : f < 1520
          ? lerp(-0.48, 0, phase([1518, 1520], f))
          : lerp(0, 1.01, phase([1520, 1533], f)),
      within((f - 1511) / 4),
      turn(TURNS.three, f),
      weight,
    );

    // ── bowl 3: the finest weave, growing over ball #3 through the seam and closing over it after
    wall(
      f,
      solids.bowl,
      BOWL3[0],
      BOWL3[1] + bob(f, 4),
      lerp(BOWL3_R[0], BOWL3_R[1], phase([1556, 1566], f)) * (1 + thump(f, 1577, 0.05)),
      lerp(-1, 1.01, phase([1555, 1577], f)),
      within((f - 1555) / 4),
      turn(TURNS.bowl, f),
      weight,
    );

    spill(tile, f, exposure, weight);
  }

  // ── Frame 14's programme: the lineage's last two cycles. The column steps twice more; the third and fourth
  // selves, landed at the bottom edge by their pulses, sink out through the round that follows; the fifth — the
  // seed — lights, swells, and implodes on its core.
  function pose14(tile, f, weight, exposure) {
    const { solids } = tile;
    tile.own.position.set(...travel(f));
    const sunk3 = phase(TL.leave3, f);
    wall(
      f,
      solids.three,
      BALL3[0] + 0.1 * sunk3,
      BALL3[1] - 0.9 * sunk3,
      R3[1] * (1 + thump(f, 1584)),
      1.01,
      1 - within(phase([1596, 1606], f)),
      turn(TURNS.three, f),
      weight,
    );
    const sunk4 = phase(TL.leave4, f);
    wall(
      f,
      solids.four,
      BALL4[0] + 0.15 * sunk4,
      BALL4[1] - sunk4 + bob(f, 4) * (1 - sunk4),
      BOWL3_R[1] * (1 + thump(f, TL.wallC[1], 0.05) + thump(f, 1617.5)),
      lerp(-1, 1.01, phase(TL.wallC, f)),
      within((f - TL.wallC[0]) / 4) * (1 - within(phase([1622, 1636], f))),
      turn(TURNS.four, f),
      weight,
    );
    // the seed: its bowl grows over ball 4 and closes; pulse 4 lands it at the working place; its core lights
    const lit = (1 + SEED_LIGHT * within(phase(TL.ignite, f))) * (1 - within(phase(TL.spiral, f)));
    wall(
      f,
      solids.seed,
      SEED4[0],
      SEED4[1] + bob(f, 5),
      ramp(f, SEED_R) * (1 + thump(f, TL.wallD[1], 0.05)),
      lerp(-1, 1.01, phase(TL.wallD, f)),
      within((f - TL.wallD[0]) / 4) * lit,
      turn(TURNS.seed, f),
      weight,
    );
    // the earlier selves at the bottom edge: Frame 13's, carried out by pulse 3, and another rising behind it
    wall(
      f,
      solids.tip,
      TIP[0],
      TIP[1] + 0.11 * within(phase(TL.tip, f)),
      R_TIP,
      1,
      0.8 * within(phase(TL.tip, f)),
      turn(TURNS.tip, f),
      weight,
    );
    const thrown5 = phase(TL.pulse4, f) ** 2;
    wall(
      f,
      solids.tip2,
      TIP2[0] + 0.3 * thrown5,
      TIP2[1] - 1.4 * thrown5,
      R_TIP,
      1,
      0.8 * within(phase(TL.tip2, f)) * (1 - within(phase([1620, 1626], f))),
      turn(TURNS.tip, f),
      weight,
    );
    spill(tile, f, exposure, weight);
  }

  // The spill: a piece's travel over the tile's share of the exposure, and the lattice it is a piece of; the
  // tokens ride the pieces
  function spill(tile, f, exposure, weight) {
    const states = new Array(PIECE_N);
    let count = 0;
    for (let i = 0; i < PIECE_N; i++) {
      const s = (states[i] = piece(i, f, exposure, tile.solids));
      if (!s) continue;
      head.set(...s.head);
      tail.set(...s.tail);
      const run = head.distanceTo(tail);
      if (run > 1e-4) strut(tile.pieces, count++, head, tail, s.light);
      way
        .set(Math.cos(s.angle * DEG), Math.sin(s.angle * DEG), 0.35 * s.depth)
        .normalize()
        .multiplyScalar(s.rest);
      strut(tile.pieces, count++, head, tail.copy(head).sub(way), s.light);
    }
    tile.pieces.visible = count > 0;
    tile.pieces.count = count;
    if (count) {
      tile.pieces.instanceMatrix.needsUpdate = true;
      tile.pieces.instanceColor.needsUpdate = true;
    }
    tile.pieces.material.opacity = 0.9 * weight;

    tile.tokens.forEach((words, r) => {
      const base = ROUNDS.slice(0, r).reduce((s, ro) => s + ro.n, 0);
      words.forEach((m, j) => {
        const s = states[base + Math.floor((j * ROUNDS[r].n) / WORDS.length)];
        if (!s || s.light <= 0.02) {
          m.visible = false;
          return;
        }
        m.visible = true;
        m.position.set(s.head[0] + (hash(j + r * 13 + 51) - 0.5) * 0.2, s.head[1] - 0.05, 0.05);
        m.rotation.z = (hash(j + r * 13 + 43) - 0.5) * 0.3;
        m.material.opacity = 0.85 * s.light * weight;
      });
    });
  }

  const programme = slot === "s13" ? pose13 : pose14;
  const facts = {
    slot,
    lineage: {
      generations: Object.entries(tiles[0].solids).map(([name, s]) => ({
        name,
        edges: s.minY.length,
        ...SELVES[slot][name],
      })),
      pulses: PULSES.map((delta, i) => ({ window: TL[`pulse${i + 1}`], delta })),
      exposure: { copies: COPIES, sub: SUB, step: EXPOSURE.step, damp: EXPOSURE.damp },
    },
    exit: EXIT,
    words: WORDS,
    // Where a label hangs, one per self, in the column's units. The reference names each solid with a tiny
    // model label beside it, still in the holds and riding the pulses; our wording is not this module's.
    labels: [
      { self: 1, anchor: [0.84, G1[1] - 0.2, 0] },
      { self: 2, anchor: [BALL2[0] + 0.9, BALL2[1] - 1.5, 0] },
      { self: 3, anchor: [BALL3[0] + 1.0, BALL3[1] - 1.5, 0] },
    ],
    edges: [],
    current: {},
  };

  function play(since) {
    const f = (t0 + since / FILM.fps) * FILM.fps;
    // The exposure: the frame's copy and three behind it, a quarter-frame apart, each dimmer than the last and
    // itself tiled over its span.
    tiles.forEach((tile, i) => {
      const c = Math.floor(i / SUB);
      tile.own.visible = true;
      programme(
        tile,
        f - EXPOSURE.step * (c + ((i % SUB) + 0.5) / SUB),
        EXPOSURE.damp ** c / SUB,
        EXPOSURE.step / SUB,
      );
    });
    facts.current = { frame: f, tiles: TILES, group: travel(f) };
    facts.edges = Object.entries(tiles[0].solids).map(([n, s]) => ({
      n,
      edges: s.minY.length,
      verts: s.vertY.length,
    }));
  }

  function soft(frame) {
    if (frame < node.f0 + 8) return 12 * within((frame - node.f0) / 8);
    if (frame < node.change.arrive) return 12;
    return 12 * (1 - within((frame - node.change.arrive) / 8));
  }

  const park = new THREE.Vector3(0, 0, 0);
  const sharp = new THREE.Vector3(...BALL3);
  const clearColor = new THREE.Color();
  // The exposure into its targets: the tiles where the mount and the knock have put the device, drawn with
  // the frame's own camera, a copy at a time; the renderer left as it was found.
  function pass(renderer, camera) {
    group.updateWorldMatrix(true, false);
    inner.matrix.copy(group.matrixWorld);
    inner.matrixWorldNeedsUpdate = true;
    const was = renderer.getRenderTarget();
    const alpha = renderer.getClearAlpha();
    renderer.getClearColor(clearColor);
    renderer.setClearColor(0x000000, 0);
    for (let c = 0; c < COPIES; c++) {
      tiles.forEach((tile, i) => (tile.own.visible = Math.floor(i / SUB) === c));
      renderer.setRenderTarget(copies[c]);
      renderer.clear(true, true, false);
      renderer.render(exposureScene, camera);
    }
    renderer.setRenderTarget(was);
    renderer.setClearColor(clearColor, alpha);
  }
  return { object: group, park, play, pass, sharp, flat: false, soft, facts };
}

export const makeSelfBuild = (THREE) => makeLineage(THREE, "s13");
