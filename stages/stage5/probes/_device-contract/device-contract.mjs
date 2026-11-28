// Headless contract check for the film device modules (tuning harness, not a film system).
//
// Run from the repo root:
//   node --loader ./stages/stage5/probes/_device-contract/alias-loader.mjs \
//        ./stages/stage5/probes/_device-contract/device-contract.mjs
//
// Each factory is called twice against a minimal stub THREE: once with no options, once with
// `(THREE, options, seed)`. The mount contract world.html reads is:
//   (a) the return carries the five keys `object, park, play, sharp, flat`;
//   (b) `park.clone()` survives `applyQuaternion` (world.html L121 / L233);
//   (c) omitting `options` does not throw;
//   (d) `(THREE, options, seed)` keeps the same five-key shape.
//
// The stub covers only what the four devices touch at build and at one `play` call; it is not a
// three.js replacement. No renderer, canvas pixel or clock is involved.
/* global process */
import { pathToFileURL, fileURLToPath } from "node:url";
import { join, dirname } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "..");

// ── Minimal stub THREE ──────────────────────────────────────────────────────────────────────

class Vector3 {
  constructor(x = 0, y = 0, z = 0) {
    this.x = x;
    this.y = y;
    this.z = z;
  }
  set(x, y, z) {
    this.x = x;
    this.y = y;
    this.z = z;
    return this;
  }
  copy(v) {
    this.x = v.x;
    this.y = v.y;
    this.z = v.z;
    return this;
  }
  clone() {
    return new Vector3(this.x, this.y, this.z);
  }
  add(v) {
    this.x += v.x;
    this.y += v.y;
    this.z += v.z;
    return this;
  }
  addScaledVector(v, s) {
    this.x += v.x * s;
    this.y += v.y * s;
    this.z += v.z * s;
    return this;
  }
  sub(v) {
    this.x -= v.x;
    this.y -= v.y;
    this.z -= v.z;
    return this;
  }
  subVectors(a, b) {
    this.x = a.x - b.x;
    this.y = a.y - b.y;
    this.z = a.z - b.z;
    return this;
  }
  multiplyScalar(s) {
    this.x *= s;
    this.y *= s;
    this.z *= s;
    return this;
  }
  lerp(v, u) {
    this.x += (v.x - this.x) * u;
    this.y += (v.y - this.y) * u;
    this.z += (v.z - this.z) * u;
    return this;
  }
  crossVectors(a, b) {
    this.x = a.y * b.z - a.z * b.y;
    this.y = a.z * b.x - a.x * b.z;
    this.z = a.x * b.y - a.y * b.x;
    return this;
  }
  normalize() {
    const l = Math.hypot(this.x, this.y, this.z) || 1;
    this.x /= l;
    this.y /= l;
    this.z /= l;
    return this;
  }
  distanceTo(v) {
    return Math.hypot(this.x - v.x, this.y - v.y, this.z - v.z);
  }
  applyQuaternion() {
    return this;
  }
  setScalar(s) {
    this.x = s;
    this.y = s;
    this.z = s;
    return this;
  }
}

class Vector4 {
  constructor(x = 0, y = 0, z = 0, w = 1) {
    this.x = x;
    this.y = y;
    this.z = z;
    this.w = w;
  }
  set(x, y, z, w) {
    this.x = x;
    this.y = y;
    this.z = z;
    this.w = w;
    return this;
  }
  copy(v) {
    this.x = v.x;
    this.y = v.y;
    this.z = v.z;
    this.w = v.w;
    return this;
  }
  clone() {
    return new Vector4(this.x, this.y, this.z, this.w);
  }
}

class Quaternion {
  constructor(x = 0, y = 0, z = 0, w = 1) {
    this.x = x;
    this.y = y;
    this.z = z;
    this.w = w;
  }
  copy(q) {
    this.x = q.x;
    this.y = q.y;
    this.z = q.z;
    this.w = q.w;
    return this;
  }
  clone() {
    return new Quaternion(this.x, this.y, this.z, this.w);
  }
  setFromAxisAngle() {
    return this;
  }
  setFromUnitVectors() {
    return this;
  }
  premultiply() {
    return this;
  }
  multiply() {
    return this;
  }
  normalize() {
    return this;
  }
}

class Matrix4 {
  constructor() {
    this.elements = new Array(16).fill(0);
  }
  compose() {
    return this;
  }
  makeBasis() {
    return this;
  }
  setFromRotationMatrix() {
    return this;
  }
  identity() {
    return this;
  }
}

class Color {
  constructor(hex) {
    this.r = 0;
    this.g = 0;
    this.b = 0;
    if (hex !== undefined) this.set(hex);
  }
  set(hex) {
    if (typeof hex === "string") {
      const n = parseInt(hex.slice(1), 16);
      this.r = ((n >> 16) & 255) / 255;
      this.g = ((n >> 8) & 255) / 255;
      this.b = (n & 255) / 255;
    }
    return this;
  }
  copy(c) {
    this.r = c.r;
    this.g = c.g;
    this.b = c.b;
    return this;
  }
  multiplyScalar(s) {
    this.r *= s;
    this.g *= s;
    this.b *= s;
    return this;
  }
  lerp(c, u) {
    this.r += (c.r - this.r) * u;
    this.g += (c.g - this.g) * u;
    this.b += (c.b - this.b) * u;
    return this;
  }
  clone() {
    const c = new Color();
    c.r = this.r;
    c.g = this.g;
    c.b = this.b;
    return c;
  }
}

class Object3D {
  constructor() {
    this.position = new Vector3();
    this.quaternion = new Quaternion();
    this.scale = new Vector3(1, 1, 1);
    this.rotation = { set() {} };
    this.visible = true;
    this.children = [];
    this.frustumCulled = false;
  }
  add(...kids) {
    this.children.push(...kids);
    return this;
  }
  localToWorld(v) {
    return v;
  }
  updateMatrixWorld() {}
  rotateX() {}
  getWorldPosition(target) {
    return target ?? new Vector3();
  }
}

class Group extends Object3D {}

class Mesh extends Object3D {
  constructor(geometry, material) {
    super();
    this.geometry = geometry;
    this.material = material;
  }
}

class Sprite extends Object3D {
  constructor(material) {
    super();
    this.material = material;
  }
}

class Points extends Object3D {
  constructor(geometry, material) {
    super();
    this.geometry = geometry;
    this.material = material;
  }
}

class Line extends Object3D {
  constructor(geometry, material) {
    super();
    this.geometry = geometry;
    this.material = material;
  }
}

class LineLoop extends Line {}

class InstancedMesh extends Object3D {
  constructor(geometry, material, count) {
    super();
    this.geometry = geometry;
    this.material = material;
    this.count = count;
    this.instanceMatrix = { setUsage() {}, needsUpdate: false };
    this.instanceColor = { needsUpdate: false };
  }
  setMatrixAt() {}
  setColorAt() {}
}

class BufferGeometry {
  constructor() {
    this.attributes = {};
  }
  setAttribute(name, attr) {
    this.attributes[name] = attr;
    return this;
  }
  setFromPoints() {
    return this;
  }
}

class BufferAttribute {
  constructor(array, itemSize) {
    this.array = array;
    this.itemSize = itemSize;
    this.needsUpdate = false;
  }
}

class BoxGeometry {
  clone() {
    return new BoxGeometry();
  }
}
class SphereGeometry {}
class PlaneGeometry {}
class EdgesGeometry {}

class Material {
  constructor(opts = {}) {
    Object.assign(this, opts);
  }
}
class ShaderMaterial extends Material {}
class MeshBasicMaterial extends Material {}
class SpriteMaterial extends Material {}
class LineBasicMaterial extends Material {}
class PointsMaterial extends Material {}

class CanvasTexture {
  constructor() {
    this.colorSpace = "";
  }
}

class Scene extends Object3D {}
class OrthographicCamera extends Object3D {}
class WebGLRenderTarget {
  constructor() {
    this.texture = {};
  }
}

const stubTHREE = {
  Vector3,
  Vector4,
  Quaternion,
  Matrix4,
  Color,
  Group,
  Mesh,
  Sprite,
  Points,
  Line,
  LineLoop,
  InstancedMesh,
  BufferGeometry,
  BufferAttribute,
  BoxGeometry,
  SphereGeometry,
  PlaneGeometry,
  EdgesGeometry,
  ShaderMaterial,
  MeshBasicMaterial,
  SpriteMaterial,
  LineBasicMaterial,
  PointsMaterial,
  CanvasTexture,
  Scene,
  OrthographicCamera,
  WebGLRenderTarget,
  AdditiveBlending: 2,
  NormalBlending: 1,
  HalfFloatType: 1016,
  DynamicDrawUsage: 3,
  SRGBColorSpace: "srgb",
  MathUtils: { degToRad: (deg) => (deg * Math.PI) / 180 },
};

// The device modules read the palette off the document at import time; the canvas 2D context is
// only probed for a gradient and text measure, so the stub needs no pixel buffer.
function canvasContextStub() {
  return {
    fillStyle: "",
    font: "",
    textAlign: "",
    textBaseline: "",
    createRadialGradient: () => ({ addColorStop() {} }),
    measureText: () => ({ width: 120 }),
    fillText() {},
    clearRect() {},
    fillRect() {},
  };
}
globalThis.document = {
  documentElement: { style: { setProperty() {} } },
  createElement: () => ({ width: 0, height: 0, getContext: canvasContextStub }),
};

// ── Contract table ─────────────────────────────────────────────────────────────────────────

const CONTRACT_KEYS = ["object", "park", "play", "sharp", "flat"];

const DEVICES = [
  {
    name: "groot-body",
    module: "film/devices/groot-body.js",
    maker: (mod) => mod.makeGrootBody,
    options: {},
    seed: 13013,
  },
  {
    name: "site-dust",
    module: "film/devices/site-dust.js",
    maker: (mod) => mod.makeSiteDust,
    options: { count: 4096, width: 1080, height: 1920 },
    seed: 1774,
  },
  {
    name: "equation-flow",
    module: "film/devices/equation-flow.js",
    maker: (mod) => mod.makeEquationFlow,
    options: { width: 1080, height: 1920 },
    seed: 2208,
  },
  {
    name: "voxel-world",
    module: "film/devices/voxel-world.js",
    maker: (mod) => mod.buildIsland,
    options: {},
    seed: 1728,
  },
];

function checkContract(result, label, failures) {
  for (const key of CONTRACT_KEYS) {
    if (!(key in result)) failures.push(`${label}: missing contract key \`${key}\``);
  }
  if (result.object == null) failures.push(`${label}: \`object\` is null or undefined`);
  if (typeof result.play !== "function") failures.push(`${label}: \`play\` is not a function`);
  if (result.park == null) {
    failures.push(`${label}: \`park\` is null or undefined`);
    return;
  }
  let cloned;
  try {
    cloned = result.park.clone();
  } catch (err) {
    failures.push(`${label}: park.clone() threw: ${err.message}`);
    return;
  }
  try {
    cloned.applyQuaternion(new Quaternion());
  } catch (err) {
    failures.push(`${label}: park.clone().applyQuaternion threw: ${err.message}`);
  }
}

function playEntry(result, label, failures) {
  for (const since of [0, 24]) {
    try {
      result.play(since);
    } catch (err) {
      failures.push(`${label}: play(${since}) threw: ${err.message}`);
    }
  }
}

const failures = [];
const rows = [];

for (const device of DEVICES) {
  const mod = await import(pathToFileURL(join(ROOT, device.module)).href);
  const make = device.maker(mod);
  if (typeof make !== "function") {
    failures.push(`${device.name}: factory export is not a function`);
    continue;
  }

  // (c) options omitted; (d) options + seed supplied. The probe call forms stay untouched:
  // groot/voxel-world take no options, site-dust/equation-flow take an options object.
  let bare;
  let withOptions;
  try {
    bare = make(stubTHREE);
  } catch (err) {
    failures.push(`${device.name} [bare]: factory threw: ${err.message}`);
    continue;
  }
  try {
    withOptions = make(stubTHREE, device.options, device.seed);
  } catch (err) {
    failures.push(`${device.name} [options+seed]: factory threw: ${err.message}`);
    continue;
  }

  checkContract(bare, `${device.name} [bare]`, failures);
  checkContract(withOptions, `${device.name} [options+seed]`, failures);
  playEntry(bare, `${device.name} [bare]`, failures);
  playEntry(withOptions, `${device.name} [options+seed]`, failures);

  const bareKeys = CONTRACT_KEYS.filter((k) => k in bare).join(",");
  const optionKeys = CONTRACT_KEYS.filter((k) => k in withOptions).join(",");
  const count = typeof bare.count === "number" ? bare.count : "n/a";
  rows.push({ name: device.name, bareKeys, optionKeys, count });
}

console.log("device contract check");
for (const row of rows) {
  const sameShape = row.bareKeys === row.optionKeys;
  console.log(
    `  ${sameShape ? "ok  " : "DIFF"} ${row.name.padEnd(14)} keys=[${row.bareKeys}] count=${row.count}`,
  );
}

if (failures.length) {
  console.error(`\n${failures.length} failure(s):`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}
console.log("\nall four devices satisfy the five-key mount contract.");
