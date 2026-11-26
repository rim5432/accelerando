// stage2/K10's check: the node change plays its five steps from its own row and from nothing else. The
// systems are read twice — through the table, and through a copy of it in which one row's change is
// moved by eight frames: every step of that row's change moves with it, and no other row's does.
//
//   node film/systems/check_change.mjs

import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";

const COPY = "?copy";
const SHIFT = 8;
const ROW = "s03";
const url = (path) => new URL(`../..${path}`, import.meta.url).href;
const { NODES } = await import(url("/film/timing.js"));
const copySource = readFileSync(new URL("../timing.js", import.meta.url), "utf8").replace(
  /export const NODES = \[[\s\S]*?\n\];/,
  () =>
    `export const NODES = ${JSON.stringify(
      NODES.map((node) =>
        node.id === ROW
          ? {
              ...node,
              change: Object.fromEntries(
                Object.entries(node.change).map(([k, v]) => [k, v + SHIFT]),
              ),
            }
          : node,
      ),
    )};`,
);

// The film's modules import from the server's root, and its palette writes to the document: here the
// first resolves to the tree, and the second stands in as bare data. A module read as part of the copy
// reads its own imports as the copy's.
const standIn = (source) => ({ format: "module", source, shortCircuit: true });
registerHooks({
  resolve(specifier, context, next) {
    const target = specifier.startsWith("/film/") ? url(specifier) : specifier;
    const copy = context.parentURL?.endsWith(COPY) && !target.endsWith(COPY);
    return next(copy ? target + COPY : target, context);
  },
  load(name, context, next) {
    const real = name.endsWith(COPY) ? name.slice(0, -COPY.length) : name;
    if (real === url("/film/systems/tokens.js"))
      return standIn("export const PALETTE = {}; export const rgba = () => '';");
    if (name.endsWith(COPY) && real === url("/film/timing.js")) return standIn(copySource);
    return next(real, context);
  },
});

const read = async (suffix) => ({
  table: await import(url("/film/timing.js") + suffix),
  change: await import(url("/film/systems/change.js") + suffix),
  hud: await import(url("/film/systems/hud.js") + suffix),
  journey: await import(url("/film/systems/journey.js") + suffix),
});
const real = await read("");
const copy = await read(COPY);
const { FILM, nodeAtFrame } = real.table;
const row = NODES.find((node) => node.id === ROW);

const faults = [];
// Equal to a millionth: an instant written (f + 8) / 30 is not f / 30 + 8 / 30 to the last bit.
const rounded = (v) =>
  JSON.parse(JSON.stringify(v, (_, x) => (typeof x === "number" ? Math.round(x * 1e6) / 1e6 : x)));
const same = (a, b) => JSON.stringify(rounded(a)) === JSON.stringify(rounded(b));
// What a field lets be read: the glyphs shown so far, and a number's digits at the instant — read
// here a second way.
const readable = (line) => {
  if (line.shown !== undefined) return [...line.text].filter((_, i) => i < line.shown).join("");
  const digits = line.text.replace(/\D/g, "").length;
  const value =
    line.from +
    (Number(line.text.replace(/\D/g, "")) - line.from) * line.roll ** 2 * (3 - 2 * line.roll);
  let k = 0;
  return [...line.text]
    .map((char) => (/\d/.test(char) ? Math.floor(value / 10 ** (digits - 1 - k++)) % 10 : char))
    .join("");
};
const readably = (hud) =>
  JSON.stringify(
    [hud.date, hud.title, hud.sub, hud.lines].map((lines) =>
      lines
        .filter((l) => l.opacity > 0)
        .map(readable)
        .filter(Boolean),
    ),
  );
const at = (sys, frame) => {
  const time = frame / sys.table.FILM.fps;
  const move = sys.journey.journeyAt(time);
  return {
    step: sys.change.changeAt(sys.table.nodeAtFrame(frame), time),
    hud: sys.hud.hudAt(time),
    journey: [move.progress, move.from, move.s],
  };
};

if (!row?.change) faults.push(`${ROW} takes no standard change`);
for (const [key, value] of Object.entries(row.change))
  if (copy.table.NODES.find((node) => node.id === ROW).change[key] !== value + SHIFT)
    faults.push(`the copy's ${key} is not ${value + SHIFT}`);
for (let f = 0; f < FILM.frames; f++) {
  if (nodeAtFrame(f).id !== ROW) {
    if (!same(at(copy, f), at(real, f)))
      faults.push(`f${f}: ${nodeAtFrame(f).id} moves in the copy`);
  } else if (f + SHIFT < row.f1 && !same(at(copy, f + SHIFT), at(real, f)))
    faults.push(`f${f}: ${ROW}'s change did not move by ${SHIFT} frames`);
}
// Before its moved change begins, the row still shows what the window before it showed.
const frozen = readably(real.hud.hudAt((row.f0 - 1) / FILM.fps));
for (let f = row.f0; f < row.f0 + SHIFT; f++)
  if (readably(copy.hud.hudAt(f / FILM.fps)) !== frozen)
    faults.push(`f${f}: the copy shows ${ROW}'s change before its row begins it`);

console.log(
  faults.length
    ? faults.slice(0, 12).join("\n") + `\n${faults.length} fault(s)`
    : `K10 holds: ${ROW}'s five steps move by ${SHIFT} frames with its row, over all ${FILM.frames} frames; no other row's moves`,
);
if (faults.length) globalThis.process.exitCode = 1;
