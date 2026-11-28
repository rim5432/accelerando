// Headless check: sharp point coords + soft ramp continuity (no one-frame radius jump).
import { pathToFileURL } from "node:url";

const mirror = process.env.MIRROR_ROOT;
const slot = process.argv[2];
globalThis.document = {
  documentElement: { style: { setProperty() {} } },
  createElement: () => ({
    width: 64, height: 64,
    getContext: () => ({
      fillStyle: "", font: "", textAlign: "", textBaseline: "",
      createRadialGradient: () => ({ addColorStop() {} }),
      measureText: () => ({ width: 120 }),
      fillText() {}, clearRect() {}, fillRect() {},
    }),
  }),
};
const u = (p) => pathToFileURL(`${mirror}/${p}`).href;
const THREE = await import(u("assets/lib/three.module.js"));
const mod = await import(
  u(`film/devices/${slot === "s13" ? "groot-body.js" : "site-dust.js"}`)
);
const dev = slot === "s13" ? mod.makeGrootBody(THREE) : mod.makeSiteDust(THREE);

console.log("sharp:", dev.sharp ? dev.sharp.toArray().map((x) => +x.toFixed(3)) : null);
console.log("soft:", typeof dev.soft, "undefined?", dev.soft == null);

if (dev.soft) {
  const rows = [];
  let prev = null;
  let maxJump = 0;
  for (let f = 1406; f <= 1549; f++) {
    const r = dev.soft(f);
    if (prev !== null) maxJump = Math.max(maxJump, Math.abs(r - prev));
    prev = r;
    if (f >= 1408 && f <= 1418 || f >= 1422 && f <= 1434 || f >= 1537 && f <= 1549) {
      rows.push(`${f}:${r.toFixed(2)}`);
    }
  }
  console.log("soft ramp sample:", rows.join("  "));
  console.log("max one-frame radius jump (px):", maxJump.toFixed(3));
}
