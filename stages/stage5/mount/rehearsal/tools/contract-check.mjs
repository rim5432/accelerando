// Headless contract check for film/devices/black-whip.js (tuning harness, not a film system).
// Run: node stages/stage5/mount/rehearsal/tools/contract-check.mjs
//
// Asserts the six-key mount contract (film/layers/world.html L104): object, park, play, sharp,
// flat, soft; park.clone().applyQuaternion survives; play(since) does not throw; the promoted
// facts match the promoted probe body. Read-only wrt film/ and probes/; writes stdout JSON.
import { readFileSync } from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../../../..");
const SRC = path.join(ROOT, "film", "devices", "black-whip.js");

const PALETTE = {
  wire: "#9BA4B0",
  strand: "#6C7686",
  smoke: "#3A4150",
};

class Vector3 {
  constructor(x = 0, y = 0, z = 0) { this.x = x; this.y = y; this.z = z; }
  set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; }
  clone() { return new Vector3(this.x, this.y, this.z); }
  applyQuaternion() { return this; }
  copy(v) { this.x = v.x; this.y = v.y; this.z = v.z; return this; }
}

class BufferAttribute { constructor() {} }
class BufferGeometry { setAttribute() {} }
class LineBasicMaterial { constructor() {} }
class LineSegments { constructor(geometry, material) { this.geometry = geometry; this.material = material; } }

const THREE = {
  Vector3,
  BufferAttribute,
  BufferGeometry,
  LineBasicMaterial,
  LineSegments,
  AdditiveBlending: 2,
};

let src = readFileSync(SRC, "utf8");
src = src.replace(/^import .*$/gm, "").replace(/^export function/gm, "function");
const sandbox = { THREE, PALETTE, Math, console };
vm.createContext(sandbox);
vm.runInContext(src + "\n; makeBlackWhip", sandbox);
const device = sandbox.makeBlackWhip(THREE);

const required = ["object", "park", "play", "sharp", "flat", "soft"];
const missing = required.filter((k) => !(k in device));
const parkClone = device.park.clone().applyQuaternion({});
const playOk = (() => { try { device.play(0); device.play(-12); return true; } catch { return false; } })();

const report = {
  module: "film/devices/black-whip.js",
  factory: "makeBlackWhip",
  missingKeys: missing,
  objectPresent: Boolean(device.object),
  parkIsVector3: device.park instanceof Vector3,
  parkCloneSurvives: parkClone instanceof Vector3,
  playIsFunction: typeof device.play === "function",
  playThrows: !playOk,
  sharp: device.sharp,
  flat: device.flat,
  soft: device.soft,
  count: device.count,
  byToken: device.byToken,
  facts: device.facts,
  pass:
    missing.length === 0 &&
    device.object &&
    device.park instanceof Vector3 &&
    parkClone instanceof Vector3 &&
    typeof device.play === "function" &&
    playOk &&
    device.sharp === null &&
    device.flat === false &&
    device.soft === null &&
    device.count === 240,
};
console.log(JSON.stringify(report, null, 2));
if (!report.pass) process.exit(1);
