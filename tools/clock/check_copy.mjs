// stage1/K13's check: the table's strings and the windows STORYBOARD.md states are the same, node
// for node. It reads the storyboard its own way, so it is a second reading and not the generator's.
//
//   node tools/clock/check_copy.mjs

import { readFileSync } from "node:fs";

import { FILM, NODES } from "../../film/timing.js";

const text = readFileSync(new URL("../../STORYBOARD.md", import.meta.url), "utf8").replace(
  /\r\n/g,
  "\n",
);
const blocks = text.split(/^## Frame /m).slice(1);
const faults = [];
const CAMERA = ["burst", "close", "creep", "push", "slide"];
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

if (blocks.length !== NODES.length) faults.push(`${blocks.length} blocks, ${NODES.length} nodes`);

let held = "";
NODES.forEach((n, i) => {
  const block = blocks[i];
  if (!block) return;
  const lines = block.split("\n");
  if (!lines[0].startsWith(`${i} `))
    faults.push(`block ${i + 1} is numbered ${lines[0].split(" ")[0]}`);
  const claim = (lines.find((l) => l.startsWith("- claim:")) ?? "").slice("- claim:".length).trim();
  const own = /^(No copy\.|No date\.)/.test(claim) ? "" : (claim.split(" · ")[0]?.trim() ?? "");
  const quoted = [...claim.matchAll(/"([^"]*)"/g)].map((m) => m[1]);
  const shown = claim.match(
    /The year (?:holds|rolls) (\d{4}(?:\.\d+)?)(?: → (\d+))?\.|The HUD reads (\d{4}) from ([\d.]+) s\./,
  );
  const typed = claim.startsWith("No date. Two lines, typed.")
    ? lines.map((l) => l.match(/^"([^"]+)" \/ "([^"]+)"/)).find(Boolean)
    : null;
  const exits = claim.match(/The HUD leaves in the first (\d+) frames\./);
  const copy = {
    date: shown ? (shown[3] ?? shown[1]) : typed ? held : own,
    dateTo: shown?.[2]
      ? shown[1].includes(".")
        ? `${shown[1].slice(0, 4)}.${shown[2]}`
        : shown[2]
      : null,
    dateAt: shown?.[4] ? Math.round(+shown[4] * FILM.fps) : null,
    title: own ? quoted[0] : "",
    sub: own ? quoted[1] : "",
    lines: typed ? [typed[1], typed[2]] : null,
  };
  held = copy.date;
  // What the camera does: the forms the generator reads, read again here.
  const cameraLine = (lines.find((l) => l.startsWith("- camera:")) ?? "")
    .slice("- camera:".length)
    .trim();
  const rate = cameraLine.match(/(?:push|creep) of ([−-]\d+(?:\.\d+)?) %\/s/);
  const push = cameraLine.match(/push (?:of|to) ×(\d+(?:\.\d+)?)(?!\d)/);
  const close = cameraLine.match(/close-up at ×(\d+(?:\.\d+)?)(?!\d)/);
  Object.assign(copy, {
    burst: /\bhead bursts\b/.test(cameraLine) || null,
    close: close ? +close[1] : null,
    creep: rate ? +rate[1].replace("−", "-") : null,
    push: push ? +push[1] : null,
    slide: /\bslide\b/.test(cameraLine) || null,
  });
  const camera = n.camera ?? {};
  const table = Object.fromEntries(
    Object.keys(copy).map((k) => [k, CAMERA.includes(k) ? (camera[k] ?? null) : n[k]]),
  );
  const differs = Object.keys(copy).filter((k) => !same(copy[k], table[k]));
  if (differs.length)
    faults.push(
      `${n.id}: ` +
        differs
          .map(
            (k) =>
              `the storyboard's ${k} is ${JSON.stringify(copy[k])}, the table's ${JSON.stringify(table[k])}`,
          )
          .join("; "),
    );
  if (
    !own &&
    !shown &&
    !typed &&
    !exits &&
    /year|HUD|date|lines/.test(claim.replace(/^No (?:copy|date)\.\s*/, ""))
  )
    faults.push(`${n.id}: its claim says something of the HUD in a form not read: ${claim}`);
  if (+NODES.at(-1).f1 !== FILM.frames) faults.push("the last window does not end the film");
  const window = (lines.find((l) => l.startsWith("- window:")) ?? "").match(
    /window: (\d+)–(\d+) \((\d+) f,/,
  );
  if (!window || +window[1] !== n.f0 || +window[2] !== n.f1 || +window[3] !== n.f1 - n.f0)
    faults.push(
      `${n.id}: the storyboard's window is ${window?.[0] ?? "missing"}, the table's ${n.f0}–${n.f1}`,
    );
});

console.log(
  `${NODES.length} nodes: what the HUD reads, and the windows, against STORYBOARD.md, ${faults.length} faults`,
);
for (const f of faults) console.log("  " + f);
if (faults.length) globalThis.process.exitCode = 1;
