// The film's small closed forms, each with one owner: a device or a system reads them from here and
// keeps no copy. `ease01` is the smoothstep of a clamped share — the one ease a window's segments
// take — and `progress` the share of a span an instant has reached.
export const clamp = (v, lo = 0, hi = 1) => Math.min(Math.max(v, lo), hi);
export const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
export const lerp = (a, b, u) => a + (b - a) * u;
export const progress = (s, from, to) => clamp01((s - from) / (to - from));
export const smoothstep = (p) => p * p * (3 - 2 * p);
export const ease01 = (p) => {
  const u = clamp01(p);
  return u * u * (3 - 2 * u);
};
export const easeRange = (a, b, v) => ease01((v - a) / (b - a));
