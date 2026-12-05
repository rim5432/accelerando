// Stage 5 · probe s15-continent · the sun's verdict on every face, baked from the heightmap.
//
// `shadowTop` is, for each column of land, the highest point of it that still stands in the range's shadow: walking
// toward the sun, every ridge met is lowered by the sun's climb over that distance, and the highest of the results is
// where the shadow ends. A face at height y over a column is lit in proportion to how far it stands above that point —
// soft at the edge, where the sun's disc is half taken. `skyOpen` is how much sky a face sees straight up, a pit's
// floor less than a ridge's, for the cool light. No timer, no chance: the same heightmap bakes the same light.
// The sun is the film's one key (systems/lit.js), in this grid's own axes — the mount turns it once.

const NB4 = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
  [2, 0],
  [-2, 0],
  [0, 2],
  [0, -2],
];

export function bakeShade(world, sun) {
  const R = world.scale.R;
  const N = world.N;
  const { heights, inside } = world;
  const run = Math.hypot(sun[0], sun[2]);
  const dir = [sun[0] / run, sun[2] / run];
  const climb = sun[1] / run;
  const reach = Math.round((world.stats.peak + 24) / climb);
  const shadowTop = new Float32Array(N * N);
  const skyOpen = new Float32Array(N * N).fill(1);

  for (let x = -R; x <= R; x++)
    for (let z = -R; z <= R; z++) {
      const i = world.at(x, z);
      if (!inside[i]) continue;
      let top = -Infinity;
      // a block at a time near, where a wall's own shadow is read; every third block far out
      for (let s = 1; s <= reach; s += s > 40 ? 3 : 1) {
        const sx = Math.round(x + dir[0] * s);
        const sz = Math.round(z + dir[1] * s);
        if (sx < -R || sx > R || sz < -R || sz > R) break;
        const j = world.at(sx, sz);
        if (inside[j]) top = Math.max(top, heights[j] - s * climb);
      }
      shadowTop[i] = top;
      let walled = 0;
      for (const [dx, dz] of NB4) {
        if (Math.abs(x + dx) > R || Math.abs(z + dz) > R) continue;
        const j = world.at(x + dx, z + dz);
        if (inside[j] && heights[j] > heights[i] + 2) walled++;
      }
      skyOpen[i] = Math.max(0.5, 1 - 0.09 * walled);
    }
  return { shadowTop, skyOpen, climb, dir };
}

// The sun's share of a face at height y over column i, 0..1; 255 where the column is the open air.
export function sunAt(shade, world, i, y) {
  if (i < 0) return 255;
  return (255 * Math.min(1, Math.max(0, (y + 0.5 - shade.shadowTop[i]) / 1.5))) | 0;
}
