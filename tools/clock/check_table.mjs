// K1's own check: every frame of the film, through the table's lookups, lands in the row the table
// gives it however the instant is written, and every window, gate and change is well formed.
//
//   node tools/clock/check_table.mjs

import {
  CHANGE,
  CLOCK,
  FILM,
  GATES,
  HUD_EXIT,
  NODES,
  frameOf,
  gateAt,
  gateAtFrame,
  nodeAt,
  nodeAtFrame,
} from "../../film/timing.js";

const rowOf = (f) => NODES.find((n) => n.f0 <= f && n.f1 > f) ?? null;
const gateRowOf = (f) => GATES.find((g) => g.f0 <= f && g.f1 > f) ?? null;
const writings = [
  (f) => f / FILM.fps,
  (f) => f * (1 / FILM.fps),
  (f) => Number((f / FILM.fps).toFixed(6)),
  (f) => Number((f / FILM.fps).toFixed(4)),
];

const faults = [];
const note = (what) => faults.push(what);

for (let f = 0; f < FILM.frames; f++) {
  const row = rowOf(f);
  if (!row) note(`frame ${f} is in no window`);
  for (const [i, write] of writings.entries()) {
    const t = write(f);
    if (frameOf(t) !== f) note(`frameOf(${t}) is ${frameOf(t)}, not ${f} (writing ${i})`);
    if (nodeAt(t)?.slot !== row?.slot)
      note(`nodeAt(${t}) is ${nodeAt(t)?.id}, not ${row?.id} (writing ${i})`);
    if (nodeAtFrame(f)?.slot !== row?.slot) note(`nodeAtFrame(${f}) is not ${row?.id}`);
    if ((gateAt(t)?.id ?? null) !== (gateRowOf(f)?.id ?? null))
      note(`gateAt(${t}) disagrees with the row`);
    if ((gateAtFrame(f)?.id ?? null) !== (gateRowOf(f)?.id ?? null))
      note(`gateAtFrame(${f}) disagrees with the row`);
  }
}

if (NODES[0].f0 !== 0) note("the first window does not start at 0");
if (NODES.at(-1).f1 !== FILM.frames)
  note(`the last window ends at ${NODES.at(-1).f1}, not ${FILM.frames}`);
NODES.forEach((n, i) => {
  if (n.slot !== i || n.id !== `s${String(i).padStart(2, "0")}`)
    note(`${n.id}: slot ${n.slot} is not its place ${i}`);
  const before = NODES[i - 1];
  if (before && (before.f1 !== n.f0 || before.f0 >= n.f1))
    note(`${n.id}: its window does not follow ${before.id}`);
  const size = n.f1 - n.f0;
  if (i < NODES.length - 1 && size % CLOCK.pulse !== 0)
    note(`${n.id}: ${size} frames is not whole pulses`);
  if (n.kind === "free" && size < CLOCK.floor * CLOCK.pulse)
    note(`${n.id}: a free window under the floor`);
  if (before && i > 1 && n.u < before.u)
    note(`${n.id}: its u ${n.u} is below ${before.id}'s ${before.u}`);
  if (n.u < 0 || n.u > 1) note(`${n.id}: u ${n.u} is off the curve`);
  const c = n.change;
  if (c) {
    if (!(
      n.f0 <= c.clear &&
      c.clear < c.clearEnd &&
      c.clearEnd < c.decode &&
      c.decode < c.arrive &&
      c.arrive < c.focusEnd &&
      c.focusEnd < n.f1
    ))
      note(`${n.id}: its change is out of order`);
    if (
      c.clear - n.f0 !== CHANGE.clear ||
      c.decode - n.f0 !== CHANGE.decode ||
      c.arrive - n.f0 !== CHANGE.arrive
    )
      note(`${n.id}: its change is not the grammar's`);
  }
});
for (const g of [...GATES, { id: "HUD_EXIT", ...HUD_EXIT }]) {
  const n = rowOf(g.f0);
  if (!n || rowOf(g.f1 - 1)?.id !== n.id) note(`${g.id}: not inside one window`);
}

const changed = NODES.filter((n) => n.change).length;
console.log(
  `${FILM.frames} frames x ${writings.length} writings of the instant; ${NODES.length} windows, ${changed} with a change; ` +
    `${GATES.length} gates and the HUD's exit: ${faults.length} faults`,
);
for (const f of faults.slice(0, 20)) console.log("  " + f);
if (faults.length) globalThis.process.exitCode = 1;
