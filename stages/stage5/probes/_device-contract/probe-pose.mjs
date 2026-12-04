// Headless pose probe: instantiate self-build/giant-orb, play each target absolute second, and
// dump facts.current plus every child's position/scale/visibility/opacity. Run from repo root:
//   node --loader ./stages/stage5/probes/_device-contract/alias-loader.mjs \
//        ./stages/stage5/probes/_device-contract/probe-pose.mjs
import { pathToFileURL, fileURLToPath } from "node:url";
import { join, dirname } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "..");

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
  normalize() {
    const l = Math.hypot(this.x, this.y, this.z) || 1;
    this.x /= l;
    this.y /= l;
    this.z /= l;
    return this;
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
class Quaternion {
  constructor(x = 0, y = 0, z = 0, w = 1) {
    Object.assign(this, { x, y, z, w });
  }
  copy() {
    return this;
  }
  clone() {
    return this;
  }
}
class Matrix4 {
  constructor() {
    this.elements = new Array(16).fill(0);
  }
  makeBasis() {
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
  add(...k) {
    this.children.push(...k);
    return this;
  }
  getWorldPosition(t) {
    return t ?? new Vector3();
  }
}
class Group extends Object3D {}
class Mesh extends Object3D {
  constructor(g, m) {
    super();
    this.geometry = g;
    this.material = m;
  }
}
class Sprite extends Object3D {
  constructor(m) {
    super();
    this.material = m;
  }
}
class Line extends Object3D {
  constructor(g, m) {
    super();
    this.geometry = g;
    this.material = m;
  }
}
class BufferGeometry {
  setAttribute(n, a) {
    this[n] = a;
    return this;
  }
}
class BufferAttribute {
  constructor(a, s) {
    this.array = a;
    this.itemSize = s;
  }
}
class SphereGeometry {}
class PlaneGeometry {}
class Material {
  constructor(o = {}) {
    Object.assign(this, o);
  }
}
class MeshBasicMaterial extends Material {}
class SpriteMaterial extends Material {}
class LineBasicMaterial extends Material {}
class CanvasTexture {
  constructor() {
    this.colorSpace = "";
  }
}

const THREE = {
  Vector3,
  Quaternion,
  Matrix4,
  Color,
  Group,
  Mesh,
  Sprite,
  Line,
  BufferGeometry,
  BufferAttribute,
  SphereGeometry,
  PlaneGeometry,
  MeshBasicMaterial,
  SpriteMaterial,
  LineBasicMaterial,
  CanvasTexture,
  AdditiveBlending: 2,
  NormalBlending: 1,
  SRGBColorSpace: "srgb",
};

function ctxStub() {
  return {
    createRadialGradient: () => ({ addColorStop() {} }),
    measureText: () => ({ width: 120 }),
    fillText() {},
    clearRect() {},
    fillRect() {},
    fillStyle: "",
    font: "",
    textBaseline: "",
  };
}
globalThis.document = {
  documentElement: { style: { setProperty() {} } },
  createElement: () => ({ width: 0, height: 0, getContext: ctxStub }),
};

const mod = await import(pathToFileURL(join(ROOT, "film/devices/self-build.js")).href);

const NAMES = [
  "shell0",
  "shell1",
  "shell2",
  "shell3",
  "shell4",
  "inner",
  "halo",
  "fogBack",
  "fogFront",
  "marker",
  "label0",
  "label1",
];

function dump(label, device, t) {
  const f0 = device.facts.slot === "s13" ? 1408 : 1568;
  const fAbs = Math.round(t * 30);
  const since = fAbs - f0 - 16;
  device.play(since);
  console.log(
    `\n== ${label} t=${t} fAbs=${fAbs} since=${since} facts.current=${JSON.stringify(device.facts.current)}`,
  );
  device.object.children.forEach((c, i) => {
    const m = c.material || {};
    console.log(
      `  ${(NAMES[i] || "#" + i).padEnd(9)} vis=${c.visible} pos=(${c.position.x.toFixed(3)},${c.position.y.toFixed(3)},${c.position.z.toFixed(3)}) scale=(${c.scale.x.toFixed(3)},${c.scale.y.toFixed(3)},${c.scale.z.toFixed(3)}) op=${m.opacity ?? "-"} color=${m.color ? "#" + (((m.color.r * 255) << 16) | ((m.color.g * 255) << 8) | (m.color.b * 255)).toString(16).padStart(6, "0") : "-"}`,
    );
  });
}

const s13 = mod.makeSelfBuild(THREE, {});
const s14 = mod.makeGiantOrb(THREE, {});
for (const [tag, dev] of [
  ["s13", s13],
  ["s14", s14],
]) {
  dev.object.children.forEach((c, i) => {
    const attr = c.geometry && (c.geometry.attributes?.position || c.geometry.position);
    if (attr) {
      const a = attr.array;
      let mn = 1e9,
        mx = -1e9;
      for (let k = 0; k < a.length; k++) {
        mn = Math.min(mn, a[k]);
        mx = Math.max(mx, a[k]);
      }
      console.log(
        `${tag} ${NAMES[i] || "#" + i} verts=${a.length / 3} min=${mn.toFixed(3)} max=${mx.toFixed(3)}`,
      );
    }
  });
}
for (const t of [48.0, 50.4, 51.4]) dump("s13", s13, t);
for (const t of [53.7, 55.4, 56.0]) dump("s14", s14, t);
