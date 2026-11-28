// Scratch: tune the s11 search-tree layout headlessly. Read-only.
const SEED = 1120;
const MAX_DEPTH = 6;
const LEN0 = 1.9;
const LEN_K = 0.85;
const ROOT = [0, -4.2, 0];

function lcg(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
function normalize(v) {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
}

function planTree(seed) {
  const chance = lcg(seed);
  const nodes = [
    { p: [...ROOT], dir: [0, 1, 0], depth: 0, parent: -1, children: [], lit: false },
  ];
  const queue = [0];
  while (queue.length) {
    const pi = queue.shift();
    const parent = nodes[pi];
    if (parent.depth >= MAX_DEPTH) continue;
    let kids;
    if (parent.depth === 0) kids = 2;
    else {
      const r = chance();
      kids = r < 0.15 ? 1 : r < 0.8 ? 2 : 3;
    }
    for (let k = 0; k < kids; k++) {
      const L = LEN0 * Math.pow(LEN_K, parent.depth);
      const spread = 0.22 + chance() * 0.2;
      const side = k % 2 === 0 ? 1 : -1;
      const dir = normalize([
        parent.dir[0] + side * Math.sin(spread) * 0.75,
        parent.dir[1] + Math.cos(spread) * 0.3 + 0.1,
        (chance() - 0.5) * 0.1,
      ]);
      const p = [
        parent.p[0] + dir[0] * L,
        parent.p[1] + dir[1] * L,
        parent.p[2] + dir[2] * L + (chance() - 0.5) * 0.12,
      ];
      const child = { p, dir, depth: parent.depth + 1, parent: pi, children: [], lit: false };
      nodes.push(child);
      parent.children.push(nodes.length - 1);
      queue.push(nodes.length - 1);
    }
  }
  const aim = normalize([0.15, 1, 0]);
  const litChain = [0];
  nodes[0].lit = true;
  let cur = 0;
  while (nodes[cur].children.length) {
    let best = nodes[cur].children[0];
    let bestScore = -Infinity;
    for (const c of nodes[cur].children) {
      const d = nodes[c].dir;
      const score = d[0] * aim[0] + d[1] * aim[1] + d[2] * aim[2];
      if (score > bestScore) { bestScore = score; best = c; }
    }
    cur = best; nodes[cur].lit = true; litChain.push(cur);
  }
  return { nodes, litChain };
}

const { nodes, litChain } = planTree(SEED);

const byDepth = new Map();
for (const n of nodes) byDepth.set(n.depth, (byDepth.get(n.depth) || 0) + 1);
console.log("total nodes:", nodes.length, "lit chain:", litChain.length);
console.log("per depth:", [...byDepth.entries()].map(([d, c]) => `${d}:${c}`).join(" "));

let min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
for (const n of nodes) for (let i = 0; i < 3; i++) {
  min[i] = Math.min(min[i], n.p[i]); max[i] = Math.max(max[i], n.p[i]);
}
const ext = [max[0]-min[0], max[1]-min[1], max[2]-min[2]];
console.log("bbox min:", min.map((v) => v.toFixed(2)), "max:", max.map((v) => v.toFixed(2)));
console.log("extent u:", ext.map((v) => v.toFixed(2)), "| frame %: w", (ext[0]/6.004*100).toFixed(1), "h", (ext[1]/10.6742*100).toFixed(1), "z", (ext[2]/6.004*100).toFixed(1));

for (let d = 0; d <= MAX_DEPTH; d++) {
  const kids = nodes.filter((n) => n.depth === d);
  if (!kids.length) continue;
  const L = LEN0 * Math.pow(LEN_K, d);
  const dy = kids.reduce((s, n) => s + n.dir[1], 0) / kids.length;
  const dx = kids.reduce((s, n) => s + Math.hypot(n.dir[0], n.dir[2]), 0) / kids.length;
  console.log(`depth ${d}: n=${kids.length} segLen=${L.toFixed(3)}u meanDirY=${dy.toFixed(3)} meanHoriz=${dx.toFixed(3)}`);
}
const tip = nodes[litChain[litChain.length - 1]].p;
console.log("lit tip:", tip.map((v) => v.toFixed(2)));
console.log("rel-tip bbox x:", (min[0]-tip[0]).toFixed(2), "..", (max[0]-tip[0]).toFixed(2),
  " y:", (min[1]-tip[1]).toFixed(2), "..", (max[1]-tip[1]).toFixed(2));
