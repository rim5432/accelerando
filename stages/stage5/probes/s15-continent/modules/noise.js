// Stage 5 · probe s15-continent · seeded gradient noise and the octaves built on it.
//
// Coordinates are blocks, so a wavelength is said in blocks and a field reads the same in the page
// and in the tools. One permutation comes from the seed: the same world every load.

export function makeNoise(seed = 1728) {
  let s = seed | 0 || 1;
  const next = () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 4294967296;
  };
  const base = new Uint8Array(256);
  for (let i = 0; i < 256; i++) base[i] = i;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [base[i], base[j]] = [base[j], base[i]];
  }
  const p = new Uint8Array(512);
  for (let i = 0; i < 512; i++) p[i] = base[i & 255];
  const GX = [1, -1, 1, -1, 1, -1, 0, 0];
  const GY = [1, 1, -1, -1, 0, 0, 1, -1];

  // Perlin field in about [-1, 1].
  const n2 = (x, y) => {
    const X = Math.floor(x);
    const Y = Math.floor(y);
    const fx = x - X;
    const fy = y - Y;
    const xi = X & 255;
    const yi = Y & 255;
    const u = fx * fx * fx * (fx * (fx * 6 - 15) + 10);
    const v = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
    const a = p[xi] + yi;
    const b = p[xi + 1] + yi;
    const g00 = p[a] & 7;
    const g10 = p[b] & 7;
    const g01 = p[a + 1] & 7;
    const g11 = p[b + 1] & 7;
    const x0 =
      GX[g00] * fx +
      GY[g00] * fy +
      u * (GX[g10] * (fx - 1) + GY[g10] * fy - (GX[g00] * fx + GY[g00] * fy));
    const x1 =
      GX[g01] * fx +
      GY[g01] * (fy - 1) +
      u * (GX[g11] * (fx - 1) + GY[g11] * (fy - 1) - (GX[g01] * fx + GY[g01] * (fy - 1)));
    return (x0 + v * (x1 - x0)) * 1.414;
  };

  // Fractal sum, [-1, 1]; each octave is turned off the axes so no ridge of the lattice shows.
  const fbm = (x, y, oct = 4) => {
    let sum = 0;
    let amp = 1;
    let norm = 0;
    for (let o = 0; o < oct; o++) {
      sum += amp * n2(x, y);
      norm += amp;
      x = x * 2.03 + 31.7;
      y = y * 2.03 - 17.3;
      amp *= 0.5;
    }
    return sum / norm;
  };

  // Ridged multifractal, [0, 1]: crest lines sharp, the ground between them long.
  const ridged = (x, y, oct = 4) => {
    let sum = 0;
    let amp = 0.5;
    let norm = 0;
    let weight = 1;
    for (let o = 0; o < oct; o++) {
      let r = 1 - Math.abs(n2(x, y));
      r *= r * weight;
      weight = Math.min(1, r * 2);
      sum += r * amp;
      norm += amp;
      x = x * 2.07 + 11.1;
      y = y * 2.07 + 5.7;
      amp *= 0.5;
    }
    return sum / norm;
  };

  return { n2, fbm, ridged };
}

// Hash of two integers in [0, 1): seeded arithmetic, no state.
export const hash2 = (x, z, seed = 1728) => {
  let h =
    (Math.imul(x | 0, 374761393) + Math.imul(z | 0, 668265263) + Math.imul(seed | 0, 1013904223)) |
    0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
