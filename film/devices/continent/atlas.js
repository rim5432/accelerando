// Stage 5 · probe s15-continent · the block atlas, painted once from config's tile list.
//
// The tiles the cut island carried are copied bit for bit from `film/devices/island-view.js`
// (`rnd`/`clump`/`tilePixels`): the same seeded hashes, clump weights and `BASE` colours, on the original's own hash
// slot. The new blocks — gravel, andesite, tuff, cherry leaves, snow over stone — are painted in the same clump
// language. Grass alone is tinted per column by its region's colour (Minecraft's own way), so `grass_top` is painted
// as light alone and the grass rim of `grass_side` with it: a texel whose alpha is 64 takes the tint, the rest is its
// own colour.
//
// Layout: 8 columns × 3 rows, 32 px a cell, a 16 px picture with an 8 px margin that repeats the edge, so a mip never
// bleeds one tile into its neighbour.

import { BASE, CELL_PX, TILE_COLS, TILE_PX, TILES } from "./config.js";

// The cut island's tile slot, so a copied tile's hash (`rnd(slot, x, y, seed)`) lands on the same numbers.
const ORIG_SLOT = {
  grass_top: 0,
  grass_side: 1,
  dirt: 2,
  stone: 3,
  sand: 4,
  oak_log: 5,
  log_top: 6,
  oak_leaves: 7,
  birch_log: 8,
  birch_leaves: 9,
  spruce_log: 10,
  spruce_leaves: 11,
  snow: 12,
  chalk: 13,
  shale: 14,
};

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

// Hashes of integers in [0, 1): seeded arithmetic, so a tile never changes between loads. Copied verbatim.
const rnd = (a, b, c, d) => {
  let h =
    (Math.imul(a | 0, 374761393) +
      Math.imul(b | 0, 668265263) +
      Math.imul(c | 0, 1274126177) +
      Math.imul(d | 0, 1013904223)) |
    0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

// Value noise over a tile on a lattice of `cx × cy` cells, wrapping at the tile's edge. Copied verbatim.
function clump(tile, x, y, cx, cy, seed) {
  const [u, v] = [(x * cx) / TILE_PX, (y * cy) / TILE_PX];
  const [i, j] = [Math.floor(u), Math.floor(v)];
  const [fx, fy] = [u - i, v - j];
  const [ax, ay] = [fx * fx * (3 - 2 * fx), fy * fy * (3 - 2 * fy)];
  const at = (a, b) => rnd(tile, (i + a) % cx, (j + b) % cy, seed);
  const [p, q, r, s] = [at(0, 0), at(1, 0), at(0, 1), at(1, 1)];
  return p + (q - p) * ax + (r - p) * ay + (p - q - r + s) * ax * ay;
}

const grain = (tile, x, y) => ({
  fine: rnd(tile, x, y, 0) - 0.5,
  c4: clump(tile, x, y, 4, 4, 1),
  c8: clump(tile, x, y, 8, 8, 2),
  speck: rnd(tile, x, y, 3),
});

// Grass as light alone: the cut's own multiplier, over its top of 1.24, stored as sRGB so the sampler gives back k/1.24.
const TINT = 64;
const grassLight = (k) => Math.round(255 * (k / 1.24) ** (1 / 2.2));

// One opaque tile's 256 colours, [r, g, b, a] a pixel.
function tilePixels(name, tile) {
  const base = hex(BASE[name === "grass_side" ? "dirt" : name] ?? BASE.stone);
  const pixels = [];
  for (let y = 0; y < TILE_PX; y++) {
    for (let x = 0; x < TILE_PX; x++) {
      const { fine, c4, c8, speck } = grain(tile, x, y);
      let rgb = base;
      let k = 1;
      let a = 255;
      if (name === "grass_top") {
        k = 0.8 + 0.26 * c4 + 0.12 * c8 + 0.06 * fine;
        rgb = [255, 255, 255];
        a = TINT;
      } else if (name === "grass_side" || name === "dirt") {
        k = 0.86 + 0.18 * c4 + 0.1 * c8 + 0.08 * fine;
        if (speck < 0.08) k *= 0.8;
        // the rim of grass over the dirt, its lower edge ragged
        if (
          name === "grass_side" &&
          (y < 3 || (y === 3 && rnd(tile, x, 9, 4) < 0.5) || (y === 4 && speck < 0.12))
        ) {
          k = 0.8 + 0.26 * c4 + 0.12 * c8 + 0.06 * fine;
          rgb = [255, 255, 255];
          a = TINT;
        }
      } else if (name === "stone") {
        k = 0.9 + 0.12 * c4 + 0.08 * c8 + 0.06 * fine;
        if (speck < 0.05) k *= 0.86;
      } else if (name === "sand") k = 0.94 + 0.05 * c8 + 0.08 * fine;
      else if (name === "oak_log" || name === "spruce_log")
        k =
          0.82 +
          0.22 * clump(tile, x, y, 8, 2, 1) +
          0.08 * clump(tile, x, y, 8, 4, 2) +
          0.05 * fine; // bark runs along
      else if (name === "log_top") {
        const ring = Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5));
        k = 1 + 0.06 * fine;
        if (ring >= 7) rgb = hex(BASE.oak_log);
        else if (ring % 2.6 < 1.1) k *= 0.8;
      } else if (name.endsWith("leaves")) {
        k = 0.78 + 0.34 * c4 + 0.14 * c8;
        if (speck < 0.12) k *= 0.62; // the gaps between leaves
        if (name === "cherry_leaves" && speck < 0.2) {
          rgb = hex(BASE.cherry_dark); // the darker sprays among the blossom
          k = 0.86 + 0.2 * c4 + 0.08 * fine;
        }
      } else if (name === "birch_log") {
        k = 0.94 + 0.06 * clump(tile, x, y, 2, 8, 1);
        if (rnd(tile, x >> 2, y >> 2, 3) < 0.28 && (x & 3) < 3 && (y & 3) === 1) rgb = [43, 43, 40]; // the dark dashes
      } else if (name === "snow") k = 0.95 + 0.05 * c8 + 0.04 * fine;
      else if (name === "chalk" || name === "shale")
        k = 0.86 + 0.2 * clump(tile, x, y, 2, 8, 1) + 0.06 * fine; // banded rock: the grain lies across
      // — below this line the new blocks, the same clump language —
      else if (name === "gravel") {
        k = 0.9 + 0.1 * c4 + 0.06 * fine;
        if (clump(tile, x, y, 2, 2, 4) > 0.66) rgb = hex(BASE.gravel_dark); // the 6 px dark stones
      } else if (name === "snow_side") {
        if (y < 5) k = 0.95 + 0.05 * c8 + 0.04 * fine;
        else {
          rgb = hex(BASE.stone);
          k = 0.9 + 0.12 * c4 + 0.08 * c8 + 0.06 * fine;
          if (speck < 0.05) k *= 0.86;
        }
      } else if (name === "andesite") {
        k = 0.9 + 0.12 * c4 + 0.08 * c8 + 0.08 * fine;
        if (speck < 0.08) k *= 0.86;
        else if (speck > 0.92) k *= 1.08;
      } else if (name === "tuff") {
        k = 0.88 + 0.16 * c4 + 0.1 * c8 + 0.06 * fine;
        if (speck < 0.07) k *= 0.84;
      }
      const light = a === TINT ? grassLight(k) : null;
      pixels.push(
        light ? [light, light, light, a] : [...rgb.map((v) => Math.round(Math.min(255, v * k))), a],
      );
    }
  }
  return pixels;
}

export const ATLAS_COLS = TILE_COLS;
export const ATLAS_ROWS = Math.ceil(TILES.length / TILE_COLS);
export const ATLAS_WIDTH = ATLAS_COLS * CELL_PX;
export const ATLAS_HEIGHT = ATLAS_ROWS * CELL_PX;

// Paint the whole atlas once: RGBA bytes, edge margin repeated. Pure, no canvas — a dump tool and the browser view
// read the same array.
export function buildAtlas() {
  const data = new Uint8Array(ATLAS_WIDTH * ATLAS_HEIGHT * 4);
  TILES.forEach((name, tile) => {
    const px = tilePixels(name, ORIG_SLOT[name] ?? tile);
    const ox = (tile % ATLAS_COLS) * CELL_PX;
    const oy = Math.floor(tile / ATLAS_COLS) * CELL_PX;
    const off = (CELL_PX - TILE_PX) / 2;
    const clamp = (v) => Math.max(0, Math.min(TILE_PX - 1, v));
    for (let y = 0; y < CELL_PX; y++) {
      for (let x = 0; x < CELL_PX; x++) {
        const c = px[clamp(y - off) * TILE_PX + clamp(x - off)];
        const o = ((oy + y) * ATLAS_WIDTH + ox + x) * 4;
        data[o] = c[0];
        data[o + 1] = c[1];
        data[o + 2] = c[2];
        data[o + 3] = c[3];
      }
    }
  });
  return { width: ATLAS_WIDTH, height: ATLAS_HEIGHT, data };
}
