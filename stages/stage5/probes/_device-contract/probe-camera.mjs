// Runtime-free camera probe: load camera.js with a stub THREE, pose at target seconds, and report
// camera position/target/standoff plus where the device dock and the board-plane point land in the
// camera view (front/behind, lateral offset). Run from repo root:
//   node --loader ./stages/stage5/probes/_device-contract/alias-loader.mjs ./stages/stage5/probes/_device-contract/probe-camera.mjs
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
  length() {
    return Math.hypot(this.x, this.y, this.z);
  }
  distanceTo(v) {
    return Math.hypot(this.x - v.x, this.y - v.y, this.z - v.z);
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  dot(v) {
    return this.x * v.x + this.y * v.y + this.z * v.z;
  }
  cross(v) {
    const x = this.y * v.z - this.z * v.y,
      y = this.z * v.x - this.x * v.z,
      z = this.x * v.y - this.y * v.x;
    this.x = x;
    this.y = y;
    this.z = z;
    return this;
  }
  applyQuaternion() {
    return this;
  }
  static crossVectors(a, b) {
    return new Vector3().cross(a, b);
  }
  crossVectors(a, b) {
    return this.copy(a).cross(b);
  }
  setScalar(s) {
    this.x = s;
    this.y = s;
    this.z = s;
    return this;
  }
  applyAxisAngle() {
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
  makeBasis(x, y, z) {
    const e = this.elements;
    e[0] = x.x;
    e[1] = x.y;
    e[2] = x.z;
    e[4] = y.x;
    e[5] = y.y;
    e[6] = y.z;
    e[8] = z.x;
    e[9] = z.y;
    e[10] = z.z;
    e[15] = 1;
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
class PerspectiveCamera {
  constructor() {
    this.position = new Vector3();
    this.up = new Vector3(0, 1, 0);
    this.matrixWorldInverse = new Matrix4();
    this.projectionMatrix = new Matrix4();
  }
  lookAt() {}
  updateMatrixWorld() {}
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
  PerspectiveCamera,
  AdditiveBlending: 2,
  NormalBlending: 1,
  SRGBColorSpace: "srgb",
};
globalThis.document = {
  documentElement: { style: { setProperty() {} } },
  createElement: () => ({ width: 0, height: 0, getContext: () => ({}) }),
};

const cam = await import(
  pathToFileURL(join(ROOT, "stages/stage5/films/wt1/film/systems/camera.js")).href
);
const rig = cam.makeCameraSystem(THREE);

const PIXEL = cam.PIXEL;
console.log("PIXEL", PIXEL.toFixed(6));

import { nodeAtFrame } from "/film/timing.js";
function report(t, localDx, localDy) {
  const fNo = Math.round(t * 30);
  const node = nodeAtFrame(fNo);
  const mv = rig.moveAt(t);
  console.log(
    `  [diag] frame=${fNo} node=${node?.id} kind=${mv.kind} zoom=${mv.zoom?.toFixed?.(3)} path=${node?.camera?.path ? `z=${node.camera.path.z} poses=${node.camera.path.poses.length}` : "none"}`,
  );
  const pose = rig.poseAt(t);
  const pos = pose.position,
    tgt = pose.target;
  const stand = pos.distanceTo(tgt);
  const fwd = tgt.clone().sub(pos).normalize();
  const frame = rig.deviceFrame(node);
  // Device world point: dock origin + WORLD basis * local offset (flat mount)
  const e = frame.basis.elements;
  const ex = new Vector3(e[0], e[1], e[2]),
    ey = new Vector3(e[4], e[5], e[6]),
    ez = new Vector3(e[8], e[9], e[10]);
  const dock = frame.origin.clone();
  const pDock = dock.clone();
  const pBody = dock.clone().addScaledVector(ex, localDx).addScaledVector(ey, localDy);
  // Board-plane hypothesis: push body along WORLD +z by 15.5u
  const pBoard = pBody.clone().addScaledVector(ez, 15.5);
  const probe = (name, p) => {
    const rel = p.clone().sub(pos);
    const depth = rel.dot(fwd);
    const right = fwd.clone().cross(pose.up).normalize();
    const up = fwd.clone().cross(right).normalize();
    const rx = rel.dot(right),
      ry = rel.dot(up);
    console.log(
      `  ${name.padEnd(7)} depth=${depth.toFixed(2)} front=${depth > 0 ? "YES" : "NO"} rel=(${rx.toFixed(2)},${ry.toFixed(2)}) world=(${p.x.toFixed(2)},${p.y.toFixed(2)},${p.z.toFixed(2)})`,
    );
  };
  console.log(
    `\n== t=${t}s standoff(cam-target)=${stand.toFixed(2)}u  cam=(${pos.x.toFixed(2)},${pos.y.toFixed(2)},${pos.z.toFixed(2)}) tgt=(${tgt.x.toFixed(2)},${tgt.y.toFixed(2)},${tgt.z.toFixed(2)})`,
  );
  probe("dock", pDock);
  probe("body z0", pBody);
  probe("body +15.5z", pBoard);
}

report(48.0, 0.556, -0.381);
report(50.4, 1.437, -1.588);
report(53.7, 0.632, -1.795);
report(55.4, -0.097, 0.223);
report(56.0, 0.143, 0.05);
