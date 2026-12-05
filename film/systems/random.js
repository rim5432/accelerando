// The film's seeded generators, each with one owner: a place is drawn from a seed, never from
// chance, so a frame sought alone finds it where a run would. The two steps give different
// sequences from the same seed — a call site keeps the one it was written for.
export function seeded(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const lcg = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
