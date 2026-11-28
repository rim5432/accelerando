// Scratch: read the s11 layout as the device actually builds it, by loading the real module with
// its two absolute imports stubbed. Read-only; the temp module is deleted after the read.
import { readFileSync, writeFileSync, unlinkSync } from "node:fs";
import { pathToFileURL } from "node:url";

const SRC = "D:/myhyperframes/accelerando/film/devices/search-tree.js";
const TMP = "D:/myhyperframes/accelerando/stages/stage5/mount/tools/_s11_tmp.mjs";

let src = readFileSync(SRC, "utf8");
src = src.replace(/\r\n/g, "\n");
src = src.replace(
  /import \{ PALETTE \}[\s\S]*?from "\/film\/timing\.js";/,
  'const PALETTE = { wire: "#aab2c0", smoke: "#c8cdd6", beamPink: "#f2a7c3" };\nconst FILM = { fps: 30 };',
);
writeFileSync(TMP, src);

const mod = await import(pathToFileURL(TMP).href + "?v=geom");
unlinkSync(TMP);

// A stand-in THREE: only the shapes the module touches, so `count` and `facts` are real.
const THREE = {
  BufferGeometry: class {
    setAttribute() {}
    get attributes() {
      return { position: { needsUpdate: false } };
    }
  },
  BufferAttribute: class {
    constructor(a, n) {
      this.array = a;
      this.itemSize = n;
    }
  },
  Color: class {
    constructor(v) {
      this.v = v;
    }
    multiplyScalar() {
      return this;
    }
    getHex() {
      return 0;
    }
  },
  MeshBasicMaterial: class {},
  PointsMaterial: class {},
  Mesh: class {
    constructor(g) {
      this.geometry = g;
    }
  },
  Points: class {
    constructor(g) {
      this.geometry = g;
    }
  },
  Group: class {
    add() {}
  },
  Vector3: class {
    constructor(x, y, z) {
      this.x = x;
      this.y = y;
      this.z = z;
    }
    set(x, y, z) {
      this.x = x;
      this.y = y;
      this.z = z;
    }
    clone() {
      return new THREE.Vector3(this.x, this.y, this.z);
    }
  },
  DoubleSide: 2,
  AdditiveBlending: 2,
};

const t = mod.makeSearchTree(THREE, {});
const f = t.facts;
const wired = t.byKind;
console.log(
  JSON.stringify(
    {
      nodes: wired.dots,
      wire: wired.wire,
      lit: wired.lit,
      litDepth: f.litDepth,
      extent: f.bbox.extent.map((v) => +v.toFixed(2)),
      min: f.bbox.min.map((v) => +v.toFixed(2)),
      max: f.bbox.max.map((v) => +v.toFixed(2)),
      rightBound: +f.rightBound.toFixed(2),
      leftBound: +f.leftBound.toFixed(2),
      park: f.park.map((v) => +v.toFixed(2)),
    },
    null,
    0,
  ),
);
