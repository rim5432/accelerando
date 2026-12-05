// Stage 5 · probe s15-continent · the frames a column is born at.
//
// Pure: no three.js, no clock, no view. The law paves the land from one start column along one axis, the
// way the cut island rises (`island-birth.js`): `start` is the first-born column, `axis` a unit vector the
// paving direction, and a column's paving distance is the projection of (column − start) on it. `front` is
// the table of frames by distance, read smoothstep between neighbouring keys — monotone in each span, flat
// at the keys. Each column adds a seeded out-of-step noise of `jitter` frames, so neighbours never rise
// together and no ground comes up as a slab; the sum clamps at 0, so nothing is born before the front's
// first frame. Columns outside the land keep the value of their position: void is read as a column too and
// never drawn. `world.birth` is this array; the mesh bakes it to a byte over BIRTH_SPAN frames.

import { makeNoise } from "./noise.js";

export const BIRTH_SPAN = 256; // frames the birth byte spans

// The front's frames at `d` blocks: read straight between the keys that bracket it, clamped to the ends. The front
// is keyed to the camera's own distance (place.js · BIRTH.front), so it has to run at the camera's speed; a smoothstep
// between the keys would stop it dead at every key and the world would come up in pulses.
function frontAt(front, d) {
  const last = front[front.length - 1];
  if (d <= front[0][0]) return front[0][1];
  if (d >= last[0]) return last[1];
  for (let k = 0; k < front.length - 1; k++) {
    const [d0, f0] = front[k];
    const [d1, f1] = front[k + 1];
    if (d <= d1) return f0 + ((f1 - f0) * (d - d0)) / (d1 - d0);
  }
  return last[1];
}

// birthTimes(world, law) → Float32Array(world.N · world.N), frames since the first column, indexed by
// world.at. The law carries { start, axis, front, jitter, seed }; `view.js` reads the same law's start,
// axis, rise, lift and far for its uniforms.
export function birthTimes(world, law) {
  const N = world.N;
  const R = world.scale.R;
  const out = new Float32Array(N * N);
  const noise = makeNoise(law.seed);
  const [sx, sz] = law.start;
  const [ax, az] = law.axis;
  for (let x = -R; x <= R; x++)
    for (let z = -R; z <= R; z++) {
      const j = law.jitter ? law.jitter * noise.fbm(x / 2.4 + 71.1, z / 2.4 - 33.7, 2) : 0;
      // `radial`: the world grows out of the site in every direction; otherwise it is paved along one axis
      const d = law.radial ? Math.hypot(x - sx, z - sz) : (x - sx) * ax + (z - sz) * az;
      out[world.at(x, z)] = Math.max(0, frontAt(law.front, d) + j);
    }
  // A column waits for the latest land within one block: the front is a sheet, not a comb of single
  // columns a shelf above their neighbours. Void neighbours do not vote; an islet keeps its own time.
  if (law.smooth !== false) {
    const src = new Float32Array(out);
    for (let x = -R; x <= R; x++)
      for (let z = -R; z <= R; z++) {
        const i = world.at(x, z);
        let t = src[i];
        for (let dx = -1; dx <= 1; dx++)
          for (let dz = -1; dz <= 1; dz++) {
            if (dx === 0 && dz === 0) continue;
            const nx = x + dx;
            const nz = z + dz;
            if (nx < -R || nx > R || nz < -R || nz > R) continue;
            const j = world.at(nx, nz);
            if (world.inside[j]) t = Math.max(t, src[j]);
          }
        out[i] = t;
      }
  }
  // The front's leading edge is a checkerboard of blocks, the way the reference's island arrives: odd columns come a
  // few frames after their even neighbours, so the edge reads as a dither and not as a line. Applied after the sheet
  // filter, so the two do not fight.
  if (law.checker) {
    for (let x = -R; x <= R; x++)
      for (let z = -R; z <= R; z++) {
        const i = world.at(x, z);
        if (world.inside[i] && (x + z) & 1) out[i] += law.checker;
      }
  }
  return out;
}
