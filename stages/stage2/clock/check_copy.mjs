// stage1/K13's check: the table's strings and the windows STORYBOARD.md states are the same, node
// for node. It reads the storyboard its own way, so it is a second reading and not the generator's.
//
//   node stages/stage2/clock/check_copy.mjs

import { readFileSync } from "node:fs";

import { NODES } from "../timing.js";

const text = readFileSync(new URL("../../../STORYBOARD.md", import.meta.url), "utf8").replace(
  /\r\n/g,
  "\n",
);
const blocks = text.split(/^## Frame /m).slice(1);
const faults = [];

if (blocks.length !== NODES.length) faults.push(`${blocks.length} blocks, ${NODES.length} nodes`);

NODES.forEach((n, i) => {
  const block = blocks[i];
  if (!block) return;
  const lines = block.split("\n");
  if (!lines[0].startsWith(`${i} `))
    faults.push(`block ${i + 1} is numbered ${lines[0].split(" ")[0]}`);
  const claim = (lines.find((l) => l.startsWith("- claim:")) ?? "").slice("- claim:".length).trim();
  const date = claim.split(" · ")[0]?.trim() ?? "";
  const quoted = [...claim.matchAll(/"([^"]*)"/g)].map((m) => m[1]);
  const copy = /^(No copy\.|No date\.)/.test(claim) ? ["", "", ""] : [date, quoted[0], quoted[1]];
  if (copy.join("\u0000") !== [n.date, n.title, n.sub].join("\u0000"))
    faults.push(
      `${n.id}: the storyboard's claim is ${JSON.stringify(copy)}, the table's ${JSON.stringify([n.date, n.title, n.sub])}`,
    );
  const window = (lines.find((l) => l.startsWith("- window:")) ?? "").match(
    /window: (\d+)–(\d+) \((\d+) f,/,
  );
  if (!window || +window[1] !== n.f0 || +window[2] !== n.f1 || +window[3] !== n.f1 - n.f0)
    faults.push(
      `${n.id}: the storyboard's window is ${window?.[0] ?? "missing"}, the table's ${n.f0}–${n.f1}`,
    );
});

console.log(
  `${NODES.length} nodes: strings and windows against STORYBOARD.md, ${faults.length} faults`,
);
for (const f of faults) console.log("  " + f);
if (faults.length) globalThis.process.exitCode = 1;
