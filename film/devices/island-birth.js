// Stage 5 · the generation's order. The island rises column by column from one edge point — the rim column under
// the camera's stand — the front a line across the island that sets out from that corner and is past the far rim
// in under two seconds (island-model.js · START). The near columns come first, so the ground the camera lands on is
// in place before it arrives; the far ones rise from further down, each at its own height, the last of them in
// place before the camera lifts. Every column keeps its own time: each waits its own while after the front has
// passed — up to half its rise, so neighbours are always out of step and no ground comes up as a slab — then lifts
// into place, easing out, forty frames and ten blocks near the start, forty-four and sixteen at the far rim. A
// closed form of a block's birth and pace — the view asks for its frame and never counts.

// The front: blocks along the island's axis from the start, and the frames after first lift at which it is reached.
const FRONT = [
  [0, 0],
  [1, 2],
  [2, 4],
  [3, 6],
  [4, 9],
  [5.5, 12],
  [10, 14],
  [19, 19],
  [26, 24],
  [30, 28],
  [44, 33],
  [62, 38],
];
export const RISE = 40; // frames a block near the start takes from its lift to its place
export const LIFT = 10; // blocks it rises, from under its place
const FAR = [30, 0.125, 0.2, 60, 16]; // blocks along the axis past which the rise lengthens and deepens, by frames and blocks a block, and the caps
const WAIT = 0.5; // of its rise, the longest a column waits after the front has passed
const hash = (x, y, z) => {
  let h =
    (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(z | 0, 1274126177)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
// Piecewise-linear on the table, read by either column.
function walk(by, value) {
  if (value <= FRONT[0][by]) return FRONT[0][1 - by];
  for (let i = 0; i < FRONT.length - 1; i++) {
    const a = FRONT[i];
    const b = FRONT[i + 1];
    if (value <= b[by])
      return a[1 - by] + ((b[1 - by] - a[1 - by]) * (value - a[by])) / (b[by] - a[by]);
  }
  return FRONT[FRONT.length - 1][1 - by];
}
// The frames after the first lift at which the front reaches `along` blocks.
export const frontAge = (along) => walk(0, along);
// How far along the axis, in blocks, the front has reached `age` frames after the first lift.
export const frontAt = (age) => walk(1, age);

// The island's axis, from the start toward its middle; a column's place on it (a tree's with its trunk).
function along(b, model) {
  const [cx, cz] = b.at ?? [b.x, b.z];
  const foot = Math.hypot(model.start[0], model.start[2]);
  return ((cx - model.start[0]) * -model.start[0] + (cz - model.start[2]) * -model.start[2]) / foot;
}
// A block's pace: the frames it takes from its lift to its place, the blocks it rises, and how evenly it rises (0
// easing out, 1 an S-curve) — longer, from further down and more evenly the further it stands along the axis, so
// the far columns spend their time in sight, well below their place.
export function paceOf(b, model) {
  const far = Math.max(0, along(b, model) - FAR[0]);
  const rise = Math.min(FAR[3], RISE + far * FAR[1]);
  return [rise, Math.min(FAR[4], LIFT + far * FAR[2]), Math.min(1, (rise - RISE) / 120)];
}

// `start` is the frame the first block lifts; the columns within six blocks of it wait less, so the first lift is
// the start's own.
export function birthOf(b, model, { start = 0 } = {}) {
  const [cx, cz] = b.at ?? [b.x, b.z];
  const reach = along(b, model);
  return Math.max(
    start,
    start +
      frontAge(reach) +
      WAIT * paceOf(b, model)[0] * hash(cx, 7, cz) * Math.min(1, reach / 6) +
      (hash(b.x, b.y, b.z) - 0.5) * 0.6,
  );
}
export const birthSpan = (model, opts = {}) =>
  Math.max(...model.blocks.map((b) => birthOf(b, model, opts)));
export const settleSpan = (model, opts = {}) =>
  Math.max(...model.blocks.map((b) => birthOf(b, model, opts) + paceOf(b, model)[0]));
