// Stage 5 · probe s15-continent · the world drawn as raw triangle data, no three.js.
//
// A column is solid from its bottom to its top, so the land and its keel are one skin: the top face, the bottom face
// under it, and to every neighbour a wall wherever the two columns stop overlapping. A wall is read downward — the
// surface's own side, then soil, then rock in bands that follow height: stone with andesite and tuff in it, chalk
// under that, stone again, shale at the keel's depth. Every quad carries its material's [top, side, bottom] tiles and
// two lights, a baked grain-and-openness and the sun's verdict; the shader picks the tile by the face's normal. The
// trees keep the cut island's silhouettes; water is a surface a block's top eighth low, with a face wherever it steps
// down; a fall is one sheet hung off the rim. Every vertex carries its column's birth byte (0 born at the first frame,
// 255 at BIRTH_SPAN or past it) read off `world.birth`, the array the caller sets from birth.js's law; the view opens
// the generation against it. Everything stays in block units; the view scales the lot by BLOCK.

import { BIRTH_SPAN } from "./birth.js";
import { FACE_TILES, MAT, TILE, TREE, TREE_KINDS, roll } from "./config.js";
import { NONE } from "./field.js";
import { hash2, makeNoise } from "./noise.js";
import { sunAt } from "./shade.js";

export const CH = 32; // columns a chunk, a side
export const chunkGrid = (R) => Math.ceil((2 * R + 1) / CH);

const TOP_UV = [0, 0, 0, 255, 255, 255, 255, 0];
const WATER = [0, 0, 0]; // water's tile triple is never read
const LOGS = new Set([MAT.oak_log, MAT.birch_log, MAT.spruce_log, MAT.cherry_log]);
const copy = (a, len) => {
  const b = new a.constructor(len);
  b.set(a);
  return b;
};

// Quads into growable typed arrays. A vertex is its place (three floats) and twelve bytes: its place in the tile, the
// three tiles, the two lights, a grass tint, a flag the water passes read, and its column's birth byte. `born(i)` sets
// the column the quads that follow belong to — a solid column's own index, a tree's trunk column, a fall's lip.
function makeBuilder(birth) {
  let cap = 4096;
  let pos = new Float32Array(cap * 3);
  let data = new Uint8Array(cap * 12);
  let idx = new Uint32Array(cap * 1.5);
  let n = 0;
  let ni = 0;
  let col = -1;
  const put = (p, u, v, t, k, s, tint, flag) => {
    if (n === cap) {
      cap *= 2;
      pos = copy(pos, cap * 3);
      data = copy(data, cap * 12);
      idx = copy(idx, cap * 1.5);
    }
    pos[n * 3] = p[0];
    pos[n * 3 + 1] = p[1];
    pos[n * 3 + 2] = p[2];
    const o = n * 12;
    data[o] = u;
    data[o + 1] = v;
    data[o + 2] = t[0];
    data[o + 3] = t[1];
    data[o + 4] = t[2];
    data[o + 5] = k;
    data[o + 6] = s;
    if (tint) data.set(tint, o + 7);
    data[o + 10] = flag;
    data[o + 11] = birth && col >= 0 ? byte(Math.min(1, Math.max(0, birth[col] / BIRTH_SPAN))) : 0;
    return n++;
  };
  return {
    born: (i) => (col = i),
    // a, b, c, d counter-clockwise seen from outside; `uvs` four [u, v] pairs in bytes
    quad(a, b, c, d, tiles, k, s, tint = null, uvs = TOP_UV, flag = 0) {
      const o = put(a, uvs[0], uvs[1], tiles, k, s, tint, flag);
      put(b, uvs[2], uvs[3], tiles, k, s, tint, flag);
      put(c, uvs[4], uvs[5], tiles, k, s, tint, flag);
      put(d, uvs[6], uvs[7], tiles, k, s, tint, flag);
      idx[ni++] = o;
      idx[ni++] = o + 1;
      idx[ni++] = o + 2;
      idx[ni++] = o;
      idx[ni++] = o + 2;
      idx[ni++] = o + 3;
    },
    out: () => ({
      positions: pos.subarray(0, n * 3),
      data: data.subarray(0, n * 12),
      indices: idx.subarray(0, ni),
      quads: ni / 6,
    }),
  };
}

// A seeded variance in [0.975, 1.025): a field of one material still has grain.
const grain = (x, y, z) => 250 + Math.floor(13 * hash2(x * 7 + y, z * 13 - y, 1728));
const byte = (v) => Math.max(0, Math.min(255, Math.round(v * 255)));
// A linear-light tint as its sRGB bytes: the shader decodes it again.
const srgb = (v) => byte(v ** (1 / 2.2));

const rock = makeNoise(1728 + 7);
// The rock of a wall at a height: bands that follow height and wander, blobs of andesite and tuff in the stone.
function rockTile(x, y, z) {
  const band = y - 5 * rock.fbm(x / 70 + 3.3, z / 70 - 9.1, 2);
  if (band < -44) return TILE.shale;
  if (band >= -16 && band < -2) return TILE.chalk;
  const v = rock.fbm((x + y * 0.6) / 13 + 50.3, (z - y * 0.5) / 13 + 20.7, 2);
  if (v > 0.34) return TILE.andesite;
  if (v < -0.38) return TILE.tuff;
  return TILE.stone;
}

// The side of a wall block `below` blocks under its column's surface (1 is the surface block itself).
function wallTile(m, below, x, y, z) {
  // Two to four blocks of soil at a cliff's lip, two on bare dirt: a six-block brown face at this scale read as a
  // monument rather than a cut. Below that the wall is the rock band.
  const soil = m === MAT.dirt ? 2 : 2 + Math.floor(2.99 * roll(x, z, 1728 + 51));
  if (below === 1) {
    if (m === MAT.grass) return TILE.grass_side;
    if (m === MAT.snow) return TILE.snow;
    if (m === MAT.snowy_stone) return TILE.snow_side;
  }
  if (m === MAT.sand && below <= 2 + Math.floor(2.99 * roll(x, z, 1728 + 53))) return TILE.sand;
  if (m === MAT.gravel && below <= 2) return TILE.gravel;
  if ((m === MAT.grass || m === MAT.snow || m === MAT.dirt) && below <= soil) return TILE.dirt;
  return rockTile(x, y, z);
}

// One 1×1 side block on a bearing, between y (lower) and y1 (upper).
function wallQuad(b, x, z, dir, y, y1, tile, k, s, uvs = TOP_UV, flag = 0) {
  const t = [tile, tile, tile];
  const X = x + 1;
  const Z = z + 1;
  if (dir === 0) b.quad([X, y, z], [X, y1, z], [X, y1, Z], [X, y, Z], t, k, s, null, uvs, flag);
  else if (dir === 1)
    b.quad([x, y, Z], [x, y1, Z], [x, y1, z], [x, y, z], t, k, s, null, uvs, flag);
  else if (dir === 2)
    b.quad([X, y, Z], [X, y1, Z], [x, y1, Z], [x, y, Z], t, k, s, null, uvs, flag);
  else b.quad([x, y, z], [x, y1, z], [X, y1, z], [X, y, z], t, k, s, null, uvs, flag);
}

// ---- the land and its keel ---------------------------------------------------------------------

export function buildSolidChunk(world, shade, cx, cz) {
  const R = world.scale.R;
  const { heights, bottom, mats, inside, tint } = world;
  const b = makeBuilder(world.birth);
  const ox = -R + cx * CH;
  const oz = -R + cz * CH;

  for (let lx = 0; lx < CH; lx++) {
    for (let lz = 0; lz < CH; lz++) {
      const x = ox + lx;
      const z = oz + lz;
      if (x > R || z > R) continue;
      const i = world.at(x, z);
      if (!inside[i]) continue;
      b.born(i);
      const h = heights[i];
      const lo = bottom[i];
      const m = mats[i];
      const tiles = FACE_TILES[m] ?? FACE_TILES[MAT.stone];
      const g = grain(x, 0, z) / 255;
      b.quad(
        [x, h, z],
        [x, h, z + 1],
        [x + 1, h, z + 1],
        [x + 1, h, z],
        tiles,
        byte(g * (0.86 + 0.14 * shade.skyOpen[i])),
        sunAt(shade, world, i, h),
        m === MAT.grass ? [srgb(tint[i * 3]), srgb(tint[i * 3 + 1]), srgb(tint[i * 3 + 2])] : null,
      );
      const low = rockTile(x, lo, z);
      b.quad(
        [x, lo, z],
        [x + 1, lo, z],
        [x + 1, lo, z + 1],
        [x, lo, z + 1],
        [low, low, low],
        byte(g * 0.62),
        0,
      );

      for (let d = 0; d < 4; d++) {
        const nx = x + (d === 0 ? 1 : d === 1 ? -1 : 0);
        const nz = z + (d === 2 ? 1 : d === 3 ? -1 : 0);
        const j = nx >= -R && nx <= R && nz >= -R && nz <= R ? world.at(nx, nz) : -1;
        const land = j >= 0 && inside[j];
        // A wall is born with the later of its two columns: a wall to land that has not risen yet is not
        // drawn, so the generation front reads as a sheet, not as a monolith standing in a gap.
        b.born(land && world.birth[j] > world.birth[i] ? j : i);
        // where the neighbour's ground ends, and where its keel begins: the wall shows outside both
        const from = land ? Math.max(lo, heights[j]) : lo;
        const under = land ? Math.min(h, bottom[j]) : h;
        const open = land ? shade.skyOpen[j] : 1;
        const over = land ? j : -1;
        for (let y = from; y < h; y++)
          wallQuad(
            b,
            x,
            z,
            d,
            y,
            y + 1,
            wallTile(m, h - y, x, y, z),
            byte((grain(x, y, z) / 255) * (0.8 + 0.2 * open)),
            sunAt(shade, world, over, y),
          );
        for (let y = lo; y < under; y++)
          wallQuad(
            b,
            x,
            z,
            d,
            y,
            y + 1,
            rockTile(x, y, z),
            byte((grain(x, y, z) / 255) * (0.72 + 0.2 * open)),
            sunAt(shade, world, over, y),
          );
      }
    }
  }
  return b.out();
}

// ---- trees ---------------------------------------------------------------------------------------

// Every tree's blocks and one occupancy set over them, built once per world. A tree's trunk stands on the ground
// (its first log is the block above the surface) and its crown is the cut's: a disc a layer, the corners culled.
const treeCache = new WeakMap();
function treeData(world) {
  let cached = treeCache.get(world);
  if (cached) return cached;
  const R = world.scale.R;
  const N = world.N;
  const occ = new Set();
  const key = (x, y, z) => ((x + R) * N + (z + R)) * 256 + (y + 64);
  const trees = [];
  const all = world.trees;
  for (let t = 0; t < all.length; t += 5) {
    const x = Math.round(all[t]);
    const z = Math.round(all[t + 1]);
    const g = all[t + 2];
    const spec = TREE[TREE_KINDS[all[t + 3]]];
    const trunk = all[t + 4];
    const log = MAT[spec.log];
    const leaf = MAT[spec.leaf];
    const blocks = [];
    const put = (bx, by, bz, m) => {
      occ.add(key(bx, by, bz));
      blocks.push(bx, by, bz, m);
    };
    for (let y = g; y < g + trunk; y++) put(x, y, z, log);
    const top = g + trunk - 1;
    for (const [dy, r] of spec.crown)
      for (let dx = -r; dx <= r; dx++)
        for (let dz = -r; dz <= r; dz++) {
          if (
            r > 0 &&
            Math.abs(dx) === r &&
            Math.abs(dz) === r &&
            (r === 1 || hash2(x + dx, top + dy, z + dz, world.seed + 13) < 0.5)
          )
            continue;
          if (world.heightAt(x + dx, z + dz) > top + dy) continue;
          put(x + dx, top + dy, z + dz, leaf);
        }
    trees.push({ x, z, g, blocks });
  }
  cached = { occ, key, trees };
  treeCache.set(world, cached);
  return cached;
}

// The six faces of one block: where each looks.
const FACES = [
  [1, 0, 0],
  [-1, 0, 0],
  [0, 0, 1],
  [0, 0, -1],
  [0, 1, 0],
  [0, -1, 0],
];
function blockQuad(b, x, y, z, face, tiles, k, s) {
  const X = x + 1;
  const Y = y + 1;
  const Z = z + 1;
  if (face === 0) b.quad([X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z], tiles, k, s);
  else if (face === 1) b.quad([x, y, Z], [x, Y, Z], [x, Y, z], [x, y, z], tiles, k, s);
  else if (face === 2) b.quad([X, y, Z], [X, Y, Z], [x, Y, Z], [x, y, Z], tiles, k, s);
  else if (face === 3) b.quad([x, y, z], [x, Y, z], [X, Y, z], [X, y, z], tiles, k, s);
  else if (face === 4) b.quad([x, Y, z], [x, Y, Z], [X, Y, Z], [X, Y, z], tiles, k, s);
  else b.quad([x, y, z], [X, y, z], [X, y, Z], [x, y, Z], tiles, k, Math.round(s * 0.7));
}

// The trees whose trunks stand in one chunk. A face is left out where another tree block or the ground sits against
// it; the leaves shade their own depth — a crown's rim is bright, its heart and underside are not.
export function buildTreeChunk(world, shade, cx, cz) {
  const R = world.scale.R;
  const ox = -R + cx * CH;
  const oz = -R + cz * CH;
  const { occ, key, trees } = treeData(world);
  const b = makeBuilder(world.birth);
  for (const tree of trees) {
    if (tree.x < ox || tree.z < oz || tree.x >= ox + CH || tree.z >= oz + CH) continue;
    const i = world.at(tree.x, tree.z);
    b.born(i);
    const blocks = tree.blocks;
    for (let k = 0; k < blocks.length; k += 4) {
      const x = blocks[k];
      const y = blocks[k + 1];
      const z = blocks[k + 2];
      const m = blocks[k + 3];
      const depth = byte(
        (LOGS.has(m) ? 1 : 0.74 + 0.26 * Math.min(1, (y - tree.g) / 7)) * (grain(x, y, z) / 255),
      );
      const sun = sunAt(shade, world, i, y);
      for (let f = 0; f < 6; f++) {
        const [dx, dy, dz] = FACES[f];
        const nx = x + dx;
        const ny = y + dy;
        const nz = z + dz;
        if (occ.has(key(nx, ny, nz))) continue;
        // the ground fills its column up to its surface block
        if (dy !== 1 && world.heightAt(nx, nz) > ny) continue;
        blockQuad(b, x, y, z, f, FACE_TILES[m], depth, sun);
      }
    }
  }
  return b.out();
}

// ---- water and the falls ---------------------------------------------------------------------------

// A water top, and a face wherever the neighbour's water or ground stands lower: a river's steps read as rapids. The
// first light is the depth, for the colour; the flag says a step (1) or a fall's sheet (2).
export function buildWater(world, shade) {
  const b = makeBuilder(world.birth);
  const R = world.scale.R;
  const { heights, waterY, inside } = world;
  for (let x = -R; x <= R; x++)
    for (let z = -R; z <= R; z++) {
      const i = world.at(x, z);
      const wy = waterY[i];
      if (!inside[i] || wy === NONE) continue;
      b.born(i);
      const y = wy - 0.125;
      const deep = byte(Math.min(1, (wy - heights[i]) / 6));
      b.quad(
        [x, y, z],
        [x, y, z + 1],
        [x + 1, y, z + 1],
        [x + 1, y, z],
        WATER,
        deep,
        sunAt(shade, world, i, wy),
      );
      for (let d = 0; d < 4; d++) {
        const nx = x + (d === 0 ? 1 : d === 1 ? -1 : 0);
        const nz = z + (d === 2 ? 1 : d === 3 ? -1 : 0);
        if (nx < -R || nx > R || nz < -R || nz > R) continue;
        const j = world.at(nx, nz);
        if (!inside[j]) continue;
        const lower = waterY[j] === NONE ? heights[j] : waterY[j] - 0.125;
        if (lower >= y - 0.62) continue;
        wallQuad(b, x, z, d, lower, y, 0, deep, sunAt(shade, world, j, wy), TOP_UV, 1);
      }
    }
  return b.out();
}

// A fall is two sheets crossed — one along the rim face as wide as its river at the lip, one out from the wall — each
// narrowing as it drops and leaning out, so it has a body from every side and not an edge from one. Its length is in
// proportion to the river; its v is that fall in blocks, four to a byte, so the streaks keep their scale.
export function buildFalls(world) {
  const b = makeBuilder(world.birth);
  for (const f of world.falls) {
    b.born(world.at(f.x, f.z));
    const len = 22 + 6 * f.w;
    const lip = f.w + 1.5;
    const foot = f.w * 0.5;
    const l = Math.hypot(f.fx, f.fz) || 1;
    const ox = (f.fx / l) * 2;
    const oz = (f.fz / l) * 2;
    const px = -f.fz / l;
    const pz = f.fx / l;
    const cx = f.x + 0.5 + (f.fx / l) * 0.7;
    const cz = f.z + 0.5 + (f.fz / l) * 0.7;
    const top = f.top - 0.125;
    const v = Math.min(255, Math.round(len * 4));
    for (const [sx, sz, w0, w1] of [
      [px, pz, lip, foot],
      [(f.fx / l) * 0.5, (f.fz / l) * 0.5, lip * 0.8, foot * 0.6],
    ])
      b.quad(
        [cx - sx * w0, top, cz - sz * w0],
        [cx + ox - sx * w1, top - len, cz + oz - sz * w1],
        [cx + ox + sx * w1, top - len, cz + oz + sz * w1],
        [cx + sx * w0, top, cz + sz * w0],
        WATER,
        255,
        255,
        null,
        [0, 0, 0, v, 255, v, 255, 0],
        2,
      );
  }
  return b.out();
}
