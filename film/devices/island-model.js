// Stage 5 · the block world as data: a floating island of Minecraft's own make — a rough block of terrain torn
// out of the ground, built once from a seed. Pure: no three.js, no frame. island-birth.js times its blocks,
// island-view.js draws them. The outline is lobed and stair-stepped, never a disc. Inside, written with the
// landing side at +z (the island is turned half about on the way out, so the film's camera, standing at −z,
// looks across it from that rim): an open plain along that side; a pond just past its middle with a river
// running east off the rim; a birch wood north; a snowy mountain west, oak east along
// the river, spruce round the mountain; dirt under the grass, and below it a curtain of banded columns with gaps
// between them, tapering to a jagged root with caves in its side. The island is generated from one corner
// (island-birth.js): the rim column `start`, the block the seed came down on, which stands on the film's curve;
// the model is turned about it at the mount so its body lies toward the camera's upper right. Each block carries
// the sun's verdict on its faces (SUN, litFrom): block shadows are baked here, where the whole solid is known.

export const MATERIALS = [
  "grass",
  "dirt",
  "stone",
  "sand",
  "water",
  "oak_log",
  "oak_leaves",
  "birch_log",
  "birch_leaves",
  "spruce_log",
  "spruce_leaves",
  "snow",
  "chalk",
  "shale",
];
export const WOODY = new Set([5, 6, 7, 8, 9, 10]);
// The way to the sun, in this frame: high, ahead of the gliding camera and to its right, so the fronts the camera
// meets are in shade and the tops lit.
export const SUN = [0.42, 0.76, -0.5];
const [
  GRASS,
  DIRT,
  STONE,
  SAND,
  WATER,
  OAK_LOG,
  OAK_LEAVES,
  BIRCH_LOG,
  BIRCH_LEAVES,
  SPRUCE_LOG,
  SPRUCE_LEAVES,
  SNOW,
  CHALK,
  SHALE,
] = MATERIALS.map((_, i) => i);

// A hash of integers in [0, 1): seeded arithmetic, never chance.
const hash = (x, y, z, seed) => {
  let h =
    (Math.imul(x | 0, 374761393) +
      Math.imul(y | 0, 668265263) +
      Math.imul(z | 0, 1274126177) +
      Math.imul(seed | 0, 1013904223)) |
    0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
// Value noise on the integer lattice, smooth between its nodes.
const noise = (x, z, seed) => {
  const [ix, iz] = [Math.floor(x), Math.floor(z)];
  const [fx, fz] = [x - ix, z - iz];
  const [ax, az] = [fx * fx * (3 - 2 * fx), fz * fz * (3 - 2 * fz)];
  const a = hash(ix, 0, iz, seed);
  const b = hash(ix + 1, 0, iz, seed);
  const c = hash(ix, 0, iz + 1, seed);
  const d = hash(ix + 1, 0, iz + 1, seed);
  return a + (b - a) * ax + (c - a) * az + (a - b - c + d) * ax * az;
};

export function islandModel({ seed = 1728, radius = 30 } = {}) {
  const R = radius;
  const solid = new Map(); // "x,y,z" → material
  const trunkOf = new Map(); // a wood block's key → its trunk's xz, so a tree rises with one birth
  const put = (x, y, z, m, trunk) => {
    solid.set(`${x},${y},${z}`, m);
    if (trunk) trunkOf.set(`${x},${y},${z}`, trunk);
  };
  const cut = (x, y, z) => solid.delete(`${x},${y},${z}`);
  const has = (x, y, z) => solid.has(`${x},${y},${z}`);
  const n2 = (x, z, k) => noise(x, z, seed + k);
  // Whether the sky is open along the sun from the centre of a block's face: a walk cell by cell. Water shades nothing.
  const litFrom = (x, y, z, n) => {
    const p = [x + 0.5 + 0.5 * n[0], y + 0.5 + 0.5 * n[1], z + 0.5 + 0.5 * n[2]];
    const c = p.map(Math.floor);
    const step = SUN.map(Math.sign);
    const delta = SUN.map((v) => Math.abs(1 / v));
    const tMax = SUN.map((v, i) => ((v > 0 ? c[i] + 1 : c[i]) - p[i]) / v);
    for (let i = 0; i < 80; i++) {
      const a = tMax[0] < tMax[1] ? (tMax[0] < tMax[2] ? 0 : 2) : tMax[1] < tMax[2] ? 1 : 2;
      c[a] += step[a];
      tMax[a] += delta[a];
      if (c[1] > 16) return 1;
      const m = solid.get(c.join(","));
      if (m !== undefined && m !== WATER) return 0;
    }
    return 1;
  };

  // The footprint: a lobed edge that swells and draws in, a bite out of the south-east, and teeth where
  // columns at the rim drop out on their own — a staircase with gaps, not a curve.
  const inside = (x, z) => {
    const r = Math.hypot(x, z);
    const edge = R * (0.8 + 0.2 * n2(x * 0.07, z * 0.07, 1));
    if (r > edge) return false;
    if (Math.hypot(x + 0.6 * R, z - 0.7 * R) < 0.36 * R) return false;
    return !(r > edge - 1.5 && hash(x, 0, z, seed + 3) < 0.38);
  };
  // The generation's edge point: the last column in from the void on the line from the centre through where the
  // camera's stand hangs over the rim (world-seed.js's stand, doubled and turned about like every block).
  const FOOT = [-9.3, 29.4];
  const foot = Math.hypot(FOOT[0], FOOT[1]);
  const toward = [FOOT[0] / foot, FOOT[1] / foot];
  let reach = R + 2;
  while (reach > 0 && !inside(Math.round(toward[0] * reach), Math.round(toward[1] * reach)))
    reach--;
  const START = [Math.round(toward[0] * reach), Math.round(toward[1] * reach)];
  // The mountain: a peak to the west-south-west, its lower slopes under spruce, rock above them and snow on top.
  // A rocky knoll stands north-west of the start at the wood's edge, a cave in its south face.
  const MOUNT = { x: -22, z: -8, h: 14, s: 6 };
  const mountain = (x, z) =>
    MOUNT.h * Math.exp(-((x - MOUNT.x) ** 2 + (z - MOUNT.z) ** 2) / (2 * MOUNT.s ** 2));
  const KNOLL = { x: -7, z: -21, h: 5, s: 2.6 };
  // The waters: a pond just north of the start, a river out of it eastward on a slow bend,
  // off the rim at the end.
  const POND = { x: -2, z: -7, r: 3.2 };
  const POND_BANK = 2; // the level ground round the pond
  const basin = (x, z) => Math.hypot(x - POND.x, z - POND.z) < POND.r + 2.2;
  const riverZ = (x) => POND.z + 2.6 * Math.sin((x - POND.x) / 5.5);
  const pond = (x, z) =>
    Math.hypot(x - POND.x, z - POND.z) < POND.r + 0.9 * (hash(x, 2, z, seed + 8) - 0.5);
  const river = (x, z) =>
    x > POND.x + 1 && x < R && Math.abs(z - riverZ(x)) < 1.3 + 0.7 * hash(x, 4, z, seed + 8);
  const water = (x, z) => pond(x, z) || river(x, z);
  const shore = (x, z) =>
    !water(x, z) &&
    (Math.hypot(x - POND.x, z - POND.z) < POND.r + 1.5 ||
      (x > POND.x && Math.abs(z - riverZ(x)) < 2.7));
  // The biomes: the mountain's slope — spruce up to the rock line, bare above — then woods by sector with a warp
  // on their borders: birch across the north;
  // oak east along the river; spruce west and south-west round the mountain; plain between — open under the
  // curl's line — and all along the south, the side the camera lands on.
  const biome = (x, z) => {
    const m = mountain(x, z);
    if (m > 7) return "mountain";
    if (m > 2.5) return "spruce";
    if (Math.hypot(x, z) < 10) return "plains"; // the clearing round the start
    const a = Math.atan2(z, x) + 0.25 * (n2(x * 0.12 + 7, z * 0.12, 9) - 0.5);
    if (a > -0.3 && a < 0.9) return "oak";
    if (a >= -2.35 && a < -0.9) return "birch";
    if (a >= 2.2 || a < -2.35) return "spruce";
    return "plains";
  };
  const RISE = { plains: 0, oak: 1, birch: 0, spruce: 2, mountain: 0 };
  const LANDING = { x: 4, z0: 5, z1: 22 }; // the corridor the camera lands along, kept low and treeless
  const FLIGHT = { x0: -6, x1: 2, z0: -18, z1: -4 }; // a corridor north, kept treeless
  const CURL = [
    [-2, -9],
    [3, -12],
    [9, -11],
    [13, -7],
    [15, -1],
  ]; // a curl east over the north meadow, no trunk within reach of its crowns
  const nearCurl = (x, z) =>
    CURL.slice(1).some(([bx, bz], i) => {
      const [ax, az] = CURL[i];
      const u = Math.max(
        0,
        Math.min(
          1,
          ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2),
        ),
      );
      return Math.hypot(x - ax - u * (bx - ax), z - az - u * (bz - az)) < 5;
    });
  const raw = (x, z) => {
    const rolling =
      1 + Math.round(2.2 * n2(x * 0.11, z * 0.11, 4) + 1.3 * n2(x * 0.33 + 3, z * 0.33, 5) - 1);
    const crag =
      mountain(x, z) * (1 - 0.3 * n2(x * 0.3, z * 0.3, 6)) +
      3 * (n2(x * 0.28 + 11, z * 0.28, 7) - 0.5) * Math.min(1, mountain(x, z) / 6) + // the peak is ridged, not a cone
      KNOLL.h * Math.exp(-((x - KNOLL.x) ** 2 + (z - KNOLL.z) ** 2) / (2 * KNOLL.s ** 2));
    return Math.max(0, Math.round(rolling + RISE[biome(x, z)] + crag));
  };
  // The river's bed along its run: the lowest ground the water touches in a column, and never higher than the
  // column before it, so the river only falls; the land within reach of it is brought down to a bank one block above
  // the water. The pond lies in a basin of its own, its ground level one block above the water. A surface meets its
  // bank, is seen from above, and never stands over the ground next to it.
  const bed = new Map();
  for (let x = Math.ceil(POND.x + 1); x < R; x++) {
    let l = POND_BANK - 1;
    for (let z = -R; z <= R; z++)
      if (river(x, z))
        for (const [dx, dz] of [
          [0, 0],
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ])
          l = Math.min(l, raw(x + dx, z + dz));
    bed.set(x, Math.min(l, bed.get(x - 1) ?? l));
  }
  const top = (x, z) => {
    if (basin(x, z)) return POND_BANK;
    const b = bed.get(x);
    const h =
      b !== undefined && Math.abs(z - riverZ(x)) < 3.2 ? Math.min(raw(x, z), b + 1) : raw(x, z);
    return Math.abs(x) < LANDING.x && z > LANDING.z0 && z < LANDING.z1 ? Math.min(h, 2) : h;
  };
  const level = (x, z) => (basin(x, z) ? POND_BANK - 1 : bed.get(x));
  // The root: deepest under the centre, torn to points at the rim, a few columns drawn out into stalactites.
  const depth = (x, z) => {
    const r = Math.hypot(x, z) / R;
    const d =
      R * 0.9 * (1 - Math.min(1, r * r) ** 1.6) * (0.72 + 0.55 * n2(x * 0.11 + 5, z * 0.11, 6)) +
      4 * (n2(x * 0.45 + 1, z * 0.45, 10) - 0.5); // torn block by block, not turned on a wheel
    return Math.round(d + (hash(x, 1, z, seed + 7) < 0.08 ? 2 + 5 * hash(x, 3, z, seed + 7) : 0));
  };

  const columns = [];
  for (let x = -R; x <= R; x++)
    for (let z = -R; z <= R; z++) {
      if (!inside(x, z)) continue;
      const wet = water(x, z);
      const h = top(x, z);
      const ground = wet ? level(x, z) - 1 : h; // a water column's ground is one below its surface
      columns.push([x, z, h]);
      // Below the soil the ground hangs as a curtain of separate columns, banded four blocks deep — chalk,
      // stone, tan, shale — with gaps between them, the way the original's island hangs (its opening, f57–66).
      const hung = hash(x, 9, z, seed + 16) < 0.3;
      const band = 4 * Math.floor(n2(x * 0.3 + 11, z * 0.3, 11) * 2); // the layers lie level, warping slowly
      for (let y = -depth(x, z); y <= ground; y++) {
        if (hung && y < ground - 3) continue;
        let m = STONE;
        if (y === ground)
          m = wet ? SAND : shore(x, z) ? SAND : h >= 11 ? SNOW : h >= 6 ? STONE : GRASS;
        else if (y >= ground - 2 && h < 6)
          m = wet ? SAND : DIRT; // the pond's floor is sand, seen through its water
        else if (y < ground - 2) {
          const o = hash(x, Math.floor((y + band) / 4), z, seed + 9);
          m = o < 0.5 ? CHALK : o < 0.8 ? STONE : o < 0.9 ? DIRT : SHALE;
        }
        put(x, y, z, m);
      }
      if (wet) put(x, ground + 1, z, WATER);
    }

  // The trees, by wood: an oak with a broad crown, a slimmer birch, a spruce in a cone. Each stands on grass
  // apart from its neighbours; the woods are where the biome says, at its own density.
  const trunk = (x, z, h, t, m) => {
    for (let y = h + 1; y <= h + t; y++) put(x, y, z, m, [x, z]);
  };
  const crown = (x, z, topY, m, layers) => {
    for (const [dy, r] of layers)
      for (let dx = -r; dx <= r; dx++)
        for (let dz = -r; dz <= r; dz++) {
          const corner = r > 0 && Math.abs(dx) === r && Math.abs(dz) === r;
          if (corner && (r === 1 || hash(x + dx, dy, z + dz, seed + 13) < 0.5)) continue;
          if (!has(x + dx, topY + dy, z + dz)) put(x + dx, topY + dy, z + dz, m, [x, z]);
        }
  };
  const TREE = {
    oak: {
      m: OAK_LOG,
      leaf: OAK_LEAVES,
      t: 4,
      crown: [
        [-2, 2],
        [-1, 2],
        [0, 1],
        [1, 1],
      ],
      density: 0.06,
      limit: 6,
    },
    birch: {
      m: BIRCH_LOG,
      leaf: BIRCH_LEAVES,
      t: 5,
      crown: [
        [-2, 1],
        [-1, 2],
        [0, 1],
        [1, 1],
      ],
      density: 0.14,
      limit: 6,
    },
    spruce: {
      m: SPRUCE_LOG,
      leaf: SPRUCE_LEAVES,
      t: 7,
      crown: [
        [-4, 2],
        [-3, 1],
        [-2, 2],
        [-1, 1],
        [0, 1],
        [1, 0],
      ],
      density: 0.12,
      limit: 12,
    },
  };
  const placed = [];
  const woods = { oak: 0, birch: 0, spruce: 0, lone: 0 };
  for (const [x, z, h] of columns) {
    const b = biome(x, z);
    const lone = b === "plains" && z > 0 && Math.abs(x) >= 9; // out on the south plain only; the north meadow is open // a lone oak out on the plain, never in the corridor
    const spec = TREE[b === "plains" ? "oak" : b];
    const inFlight = x > FLIGHT.x0 && x < FLIGHT.x1 && z > FLIGHT.z0 && z < FLIGHT.z1;
    const byKnoll = Math.hypot(x - KNOLL.x, z - KNOLL.z) < 3.5;
    const byStart = Math.hypot(x - START[0], z - START[1]) < 4; // the edge point rises bare, seen from the stand
    if (
      !spec ||
      (b === "plains" && !lone) ||
      inFlight ||
      nearCurl(x, z) ||
      byKnoll ||
      byStart ||
      water(x, z) ||
      shore(x, z) ||
      h >= spec.limit ||
      hash(x, 5, z, seed + 11) > (lone ? 0.004 : spec.density)
    )
      continue;
    if (placed.some(([px, pz]) => Math.hypot(px - x, pz - z) < (b === "birch" ? 3.8 : 4.5)))
      continue;
    placed.push([x, z]);
    woods[lone ? "lone" : b]++;
    const t = spec.t + Math.round(hash(x, 6, z, seed + 12) * (b === "spruce" ? 2 : 1));
    trunk(x, z, h, t, spec.m);
    crown(x, z, h + t, spec.leaf, spec.crown);
  }

  // A cave in the knoll's south face, toward the camera as it lands: three wide and three high at the mouth,
  // running north under a roof that thickens toward the mountain and bending west after five blocks.
  {
    const floor = top(KNOLL.x, KNOLL.z + 4) - 1;
    for (let i = 0; i < 9; i++)
      for (let l = -1; l <= 1; l++) {
        if (i > 5 && l === 1) continue;
        for (let y = floor; y <= floor + 2; y++)
          cut(KNOLL.x + l - (i > 5 ? 1 : 0), y, KNOLL.z + 3 - i);
      }
  }
  // Two caves in the root's side: a mouth on the cliff, running inward under a roof.
  for (const a of [2.35, 3.75]) {
    const [cx, cz] = [Math.cos(a), Math.sin(a)];
    const [lx, lz] = [-Math.sin(a), Math.cos(a)];
    let r = R;
    while (r > 0 && !inside(Math.round(cx * r), Math.round(cz * r))) r--;
    for (let i = 0; i < 8; i++)
      for (let l = -1; l <= 1; l++)
        for (let y = -5; y <= -2; y++) {
          if (i > 4 && (Math.abs(l) === 1 || y === -2) && hash(i, l, y, seed + 15) < 0.6) continue;
          cut(Math.round(cx * (r - i) + lx * l), y, Math.round(cz * (r - i) + lz * l));
        }
  }
  // The river's fall: its last blocks go over the rim and hang in the air three down.
  {
    let x = Math.ceil(POND.x + 1);
    while (inside(x + 1, Math.round(riverZ(x + 1)))) x++;
    const z = Math.round(riverZ(x));
    const y = level(x, z);
    for (let dx = 1; dx <= 2; dx++) put(x + dx, y, z, WATER);
    for (let d = 1; d <= 3; d++) put(x + 1, y - d, z, WATER);
  }
  // Two small broken-off chunks floating below, stone with a skin of dirt and grass.
  for (const [cx, cy, cz, r] of [
    [Math.round(R * 0.95), -13, -Math.round(R * 0.45), 2],
    [-Math.round(R * 0.8), -7, Math.round(R * 0.75), 1],
  ])
    for (let x = -r; x <= r; x++)
      for (let z = -r; z <= r; z++)
        for (let y = -r; y <= r; y++) {
          if (Math.hypot(x, y * 1.3, z) > r + 0.3 || hash(x + cx, y + cy, z + cz, seed + 14) < 0.12)
            continue;
          put(cx + x, cy + y, cz + z, y === r ? GRASS : y === r - 1 ? DIRT : STONE);
        }

  // Only the skin is drawn: a block with all six neighbours is never seen — water hides none, so the pond's floor is
  // drawn. Each block keeps the sun's verdict on its top and on the two faces that look toward the sun. The top of
  // every column, trees included, is kept for the camera's clearance.
  const blocks = [];
  const height = new Map();
  const opaque = (x, y, z) => {
    const m = solid.get(`${x},${y},${z}`);
    return m !== undefined && m !== WATER;
  };
  for (const key of solid.keys()) {
    const [x, y, z] = key.split(",").map(Number);
    const m = solid.get(key);
    const mk = `${-x},${-z}`;
    if (y > (height.get(mk) ?? -1e9)) height.set(mk, y);
    if (
      [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1],
      ].every(([dx, dy, dz]) => opaque(x + dx, y + dy, z + dz))
    )
      continue;
    // turned half about on the way out: the design is written with the landing side at +z, and the film's camera
    // stands at the island's −z (world-seed's stand) and lands from there, looking +z
    const at = trunkOf.get(key);
    const faces = [
      [0, 1, 0],
      [1, 0, 0],
      [0, 0, -1],
    ];
    blocks.push({
      x: -x,
      y,
      z: -z,
      m,
      sun: faces.map((n) => (m === WATER ? 1 : litFrom(x, y, z, n))),
      at: at ? [-at[0], -at[1]] : undefined,
    });
  }
  return {
    blocks,
    radius: R,
    start: [-START[0], top(START[0], START[1]), -START[1]], // where the generation begins, the rim under the stand
    top: Math.max(...columns.map(([, , h]) => h)),
    bottom: Math.min(...blocks.map((b) => b.y)),
    heightAt: (x, z) => height.get(`${x},${z}`) ?? null, // the highest solid block of a column, null off the island
    stats: {
      blocks: blocks.length,
      columns: columns.length,
      trees: woods,
      materials: MATERIALS.map((name, i) => ({ name, n: blocks.filter((b) => b.m === i).length })),
    },
  };
}
