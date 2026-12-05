// Stage 5 · the block atlas, painted once from config's tile list.
//
// Flat (stage5/C77): a tile is one tone, so a face is one tone and the planes of a block differ only by the light —
// frame.md's lit solid, "flat faces, one tone step per plane, no specular, no texture". Grass is painted as light
// alone and tinted per column by its region's colour (Minecraft's own way): a texel whose alpha is 64 takes the tint.
// A block is one material, so the side of a grass block is grass and the end of a log is the log.
//
// Layout: 8 columns × 3 rows, 32 px a cell, a 16 px picture with an 8 px margin that repeats the edge, so a mip never
// bleeds one tile into its neighbour.

import { BASE, CELL_PX, TILE_COLS, TILE_PX, TILES } from "./config.js";

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

// Grass as light alone: the cut's own multiplier, over its top of 1.24, stored as sRGB so the sampler gives back k/1.24.
const TINT = 64;
const grassLight = (k) => Math.round(255 * (k / 1.24) ** (1 / 2.2));

// A tile's tone when it is not its own material's: the side of a snowy stone is the stone under its cap, and the end
// of a log is the log. Everything else is its own `BASE` colour.
const FLAT = { snow_side: "stone", log_top: "oak_log" };

// One opaque tile's 256 colours, [r, g, b, a] a pixel — all the same.
function tilePixels(name) {
  const tint = name === "grass_top" || name === "grass_side";
  const rgb = hex(tint ? BASE.grass_top : (BASE[FLAT[name] ?? name] ?? BASE.stone));
  const light = grassLight(1);
  const pixel = tint ? [light, light, light, TINT] : [rgb[0], rgb[1], rgb[2], 255];
  return new Array(TILE_PX * TILE_PX).fill(pixel);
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
    const px = tilePixels(name);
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
