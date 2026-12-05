// Stage 5 · probe s15-continent · the world's one contract (v3, natural continent).
//
// v2 failed the owner's read: terraces round a crater, a comb of columns under the rim, biomes as
// speckle. v3 grows a natural continent — noise relief drained by rivers, a keel of rock under
// the range, air beyond the rim — in the cut island's own art: the tiles, tree silhouettes, day
// sky and linear light of `film/devices/island-view.js`, `island-model.js` and `one-world.js`.
// Only where Minecraft itself has the block does the atlas gain one (andesite, tuff, cherry).
//
// There is no sea. Beyond the rim the world is air. Blocks stay 0.5 world units, so a larger
// world is a larger radius in blocks, never a smaller block. `x5` (R = 150) proves the pipeline,
// `x10` (R = 300, 601 × 601) is the delivery world.

import { hash2 } from "./noise.js";

export const SEED = 1728;

export const BLOCK = 0.5; // world units a block takes — never changes as the world grows
export const X10 = 300; // the delivery radius, in blocks
export const PRESETS = { x5: 150, x10: 300 };

export function scaleOf(R = X10) {
  const k = R / X10;
  return {
    preset: Object.keys(PRESETS).find((n) => PRESETS[n] === R) ?? `r${R}`,
    R,
    k,
    N: 2 * R + 1,
    BLOCK,
    RIM_R: R * BLOCK,
  };
}

// What a column's surface is, decided by height, slope, water and climate.
export const BIOME = {
  MEADOW: 0,
  FOREST: 1,
  BIRCH: 2,
  TAIGA: 3,
  SNOW: 4,
  DRY: 5,
  CHERRY: 6,
  ROCK: 7,
};
export const BIOME_NAMES = ["meadow", "forest", "birch", "taiga", "snow", "dry", "cherry", "rock"];

// The surface and wall materials, ids frozen: field, mesh and atlas all read this list.
export const MATERIALS = [
  "grass",
  "dirt",
  "stone",
  "sand",
  "gravel",
  "snow",
  "snowy_stone",
  "andesite",
  "tuff",
  "chalk",
  "shale",
  "oak_log",
  "oak_leaves",
  "birch_log",
  "birch_leaves",
  "spruce_log",
  "spruce_leaves",
  "cherry_log",
  "cherry_leaves",
  "water",
];
export const MAT = Object.fromEntries(MATERIALS.map((n, i) => [n, i]));

// A tile's pixels, and its cell in the atlas. Copy of `island-view.js`: 16 px a tile inside a
// 32 px cell whose margin repeats the edge, so no mip bleeds one tile into its neighbour.
export const TILE_PX = 16;
export const CELL_PX = 32;
export const TILE_COLS = 8;

export const TILES = [
  "grass_top", // 0   tinted per column by its grass colour
  "grass_side", // 1  its grass rim tinted
  "dirt", // 2
  "stone", // 3
  "sand", // 4
  "gravel", // 5
  "snow", // 6
  "snow_side", // 7  snow above, stone below
  "andesite", // 8
  "tuff", // 9
  "chalk", // 10
  "shale", // 11
  "oak_log", // 12
  "log_top", // 13
  "oak_leaves", // 14
  "birch_log", // 15
  "birch_leaves", // 16
  "spruce_log", // 17
  "spruce_leaves", // 18
  "cherry_leaves", // 19
];
export const TILE = Object.fromEntries(TILES.map((n, i) => [n, i]));

// A material's tiles: [top, side, bottom]. Water is its own pass and has none.
export const FACE_TILES = [
  [0, 1, 2], // grass
  [2, 2, 2], // dirt
  [3, 3, 3], // stone
  [4, 4, 4], // sand
  [5, 5, 5], // gravel
  [6, 6, 6], // snow
  [6, 7, 3], // snowy_stone
  [8, 8, 8], // andesite
  [9, 9, 9], // tuff
  [10, 10, 10], // chalk
  [11, 11, 11], // shale
  [13, 12, 13], // oak_log
  [14, 14, 14], // oak_leaves
  [13, 15, 13], // birch_log
  [16, 16, 16], // birch_leaves
  [13, 17, 13], // spruce_log
  [18, 18, 18], // spruce_leaves
  [13, 12, 13], // cherry_log
  [19, 19, 19], // cherry_leaves
  null, // water
];

// The painters' base colours: the cut island's own, then the new blocks at Minecraft's values.
export const BASE = {
  grass_top: "#7CC84A",
  dirt: "#8A6242",
  stone: "#8A8A8A",
  sand: "#DED6A3",
  gravel: "#9A9488",
  gravel_dark: "#75706A",
  snow: "#D6E0E6", // the world's snow stays clear of `paper`, the film's only white
  andesite: "#7D807D",
  tuff: "#6C6D62",
  chalk: "#E4E1DA",
  shale: "#6B7076",
  oak_log: "#6B5334",
  log_top: "#A98A55",
  oak_leaves: "#4C8A2A",
  birch_log: "#D9D6CE",
  birch_leaves: "#8DB356",
  spruce_log: "#4A3118",
  spruce_leaves: "#2F5A2C",
  cherry_leaves: "#F0A9CF",
  cherry_dark: "#D27FB2",
};

// The grass of each region, sRGB — Minecraft's own biome colours, the meadow being the cut's
// grass. The field blends them into one continuous tint; no biome edge shows as a line.
export const GRASS = {
  meadow: "#7CC84A",
  forest: "#6FBE45",
  birch: "#8AC45A",
  taiga: "#7FB37B",
  dry: "#C6BC5E",
  cold: "#86B783",
};

// The trees: the cut island's silhouettes block for block. `t` is the trunk's height in blocks;
// `crown` is [dy below the trunk's top, radius], and `crown()` culls every corner block at a
// radius above 1 unless the hash says otherwise — that culling is what makes an oak an oak and a
// spruce a cone. `tall` is a second, taller trunk the kind may take by hash.
export const TREE = {
  oak: {
    log: "oak_log",
    leaf: "oak_leaves",
    t: 4,
    tall: 5,
    crown: [
      [-2, 2],
      [-1, 2],
      [0, 1],
      [1, 1],
    ],
  },
  birch: {
    log: "birch_log",
    leaf: "birch_leaves",
    t: 5,
    tall: 6,
    crown: [
      [-2, 1],
      [-1, 2],
      [0, 1],
      [1, 1],
    ],
  },
  spruce: {
    log: "spruce_log",
    leaf: "spruce_leaves",
    t: 7,
    tall: 9,
    crown: [
      [-4, 2],
      [-3, 1],
      [-2, 2],
      [-1, 1],
      [0, 1],
      [1, 0],
    ],
  },
  cherry: {
    log: "cherry_log",
    leaf: "cherry_leaves",
    t: 4,
    tall: 5,
    crown: [
      [-2, 1],
      [-1, 2],
      [0, 1],
      [1, 1],
    ],
  },
};
export const TREE_KINDS = ["oak", "birch", "spruce", "cherry"];
// A tree's chance on a grass column of each biome, and the kind it takes.
export const FOREST = {
  [BIOME.MEADOW]: { p: 0.005, kinds: [1, 0, 0, 0] },
  [BIOME.FOREST]: { p: 0.06, kinds: [0.78, 0.2, 0, 0.02] },
  [BIOME.BIRCH]: { p: 0.055, kinds: [0.14, 0.86, 0, 0] },
  [BIOME.TAIGA]: { p: 0.07, kinds: [0.04, 0.04, 0.92, 0] },
  [BIOME.SNOW]: { p: 0.006, kinds: [0, 0, 1, 0] },
  [BIOME.DRY]: { p: 0.005, kinds: [1, 0, 0, 0] },
  [BIOME.CHERRY]: { p: 0.045, kinds: [0.12, 0, 0, 0.88] },
  [BIOME.ROCK]: { p: 0, kinds: [1, 0, 0, 0] },
};

// The day sky of `one-world.js` at s15's f1762, the instant the island is whole: zenith, horizon,
// and below the horizon. The air beyond the rim is this sky and nothing else: no haze ring, no
// sea, no horizon line.
export const SKY = { top: "#5E8AC6", mid: "#84A6D0", bot: "#A6BEDC" };
// The sun, in the world's frame (x east, y up, z south): in the east-south-east, high enough that a
// hillside is lit on its west face too and only the range and the cliffs throw shadows.
export const SUN = [0.68, 0.83, 0.3];

// The macro-layout, in radii (heights in blocks at x10): the range's lobes, the rim's headlands
// and bays by bearing (degrees: 0 south, 90 east, 180 north), the islets in the air about the rim
// (radii in blocks), the spires that hang from the keel under the range, and the route — the one
// line from the south shore over the lake and the col to the north rim that the river takes and
// the shuttle follows. Points 4–6 are the lake (its floor level); 7–9 climb into the gorge.
export const LAYOUT = {
  // one mass, standing across the route: the gorge is the notch cut through it, summits on both sides
  massif: [
    { x: 0.02, z: -0.52, sx: 0.4, sz: 0.27, w: 1 },
    { x: 0.4, z: -0.5, sx: 0.2, sz: 0.18, w: 0.7 },
  ],
  lobes: [
    { deg: 250, sigma: 24, push: 0.13 },
    { deg: 120, sigma: 20, push: 0.1 },
    { deg: 60, sigma: 28, push: -0.24 },
    { deg: 150, sigma: 22, push: -0.08 },
  ],
  islets: [
    { x: 0.66, z: 0.62, r: 21 },
    { x: -0.86, z: 0.36, r: 14 },
    { x: -0.3, z: -1.0, r: 14 },
    { x: 0.3, z: -1.12, r: 24 },
  ],
  spires: [
    { x: -0.1, z: -0.5, r: 16, drop: 34 },
    { x: 0.16, z: -0.58, r: 11, drop: 24 },
    { x: 0.0, z: -0.38, r: 12, drop: 26 },
    { x: 0.4, z: -0.5, r: 10, drop: 18 },
  ],
  route: [
    [0.17, 0.8, 11],
    [0.14, 0.66, 5],
    [0.05, 0.46, 7],
    [0.07, 0.32, 10],
    [0.03, 0.24, 13],
    [0.0, 0.13, 13],
    [0.02, 0.02, 13],
    [0.01, -0.1, 30],
    [0.02, -0.24, 48],
    [0.03, -0.38, 66],
    [0.02, -0.52, 50],
    [0.05, -0.68, 38],
    [0.04, -0.84, 26],
    [0.05, -0.95, 18],
    [0.05, -1.06, 14],
  ],
  lake: [4, 6],
  lakeDepth: 7,
  gorge: [7, 9],
};

// The rivers: a channel opens where the ground drains this many columns, and widens by class.
export const RIVER = {
  start: 260,
  classes: [1400, 6000, 20000],
  depth: [2.4, 3.2, 4.2, 5.2],
  bank: 1.2,
};

// The seed's one hash, for anything that needs a roll outside the noise fields.
export const roll = (x, z, seed) => hash2(x, z, seed);
