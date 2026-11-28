// Headless read of the island's own facts (tuning harness). Run:
//   node --loader ./stills/film-alias-loader.mjs ./stills/island-facts.mjs
globalThis.document = { documentElement: { style: { setProperty() {} } } };
const { planIsland } = await import("../modules/island.js");
const r = planIsland();
console.log("count", r.count);
console.log("byToken", JSON.stringify(r.byToken));
console.log("disc", JSON.stringify(r.facts.disc));
console.log("bbox", JSON.stringify(r.facts.bbox));
console.log("groundY", r.facts.groundY);
console.log("voxel", r.facts.voxel);
console.log("hills", JSON.stringify(r.facts.hills));
console.log("pond", JSON.stringify(r.facts.pond));
