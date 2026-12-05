// Stage 5 · the block world drawn: one instanced mesh of cubes with Minecraft's tiles on their faces — grass green on
// top and dirt at the sides with a green rim, stone below, bark and rings on a log, banded rock — and water as its own
// translucent pass. Everything is lit in linear light: a sun and the sky, the block shadows the model baked
// (island-model.js · litFrom, under the film's one key), the sun's sheen sliding over a face as the camera passes, and a dark line where faces meet so
// every block counts. The water shows the ground through it, the sky's colour by the angle of view, and the sun's glint
// broken up by waves that run on the frame. Each block lifts into place at its birth (island-birth.js: column by
// column, each at its own time), a breath brighter while it moves; a newborn block carries the generation's light for
// its first frames — rings running out across its faces, white at the crests and never the whole block, gone before it
// is a sixth of the way up: a crest of light riding the growth front with an echo behind it as it runs out over the
// island, and on a block's own faces the same rings for its first four frames. The atlas is painted once, 16 px a tile
// in a 32 px cell whose margin repeats the edge (no mip bleeds one tile into its neighbour): nearest up close so the
// pixels stay, mipmapped and anisotropic far off, so a field is a colour and not a speckle.

import { LIFT, RISE } from "/film/devices/island-birth.js";
import { MATERIALS } from "/film/devices/island-model.js";
import { CHUNK } from "/film/systems/lit.js";

const WATER = MATERIALS.indexOf("water");
const S = 16; // a tile's pixels
const CELL = 32; // its cell in the atlas: the margin repeats the edge
const TILES = [
  "grass_top",
  "grass_side",
  "dirt",
  "stone",
  "sand",
  "oak_log",
  "log_top",
  "oak_leaves",
  "birch_log",
  "birch_leaves",
  "spruce_log",
  "spruce_leaves",
  "snow",
  "chalk",
  "shale",
];
const SIDE = 4; // the atlas is square: 4 × 4 cells
const BASE = {
  grass_top: "#7CC84A",
  dirt: "#8A6242",
  stone: "#8A8A8A",
  sand: "#DED6A3",
  oak_log: "#6B5334",
  log_top: "#A98A55",
  oak_leaves: "#4C8A2A",
  birch_log: "#D9D6CE",
  birch_leaves: "#8DB356",
  spruce_log: "#4A3118",
  spruce_leaves: "#2F5A2C",
  snow: "#F3F6F6",
  chalk: "#E4E1DA",
  shale: "#4F5A66",
};
// A material's tiles: top, side, bottom. Water has none of its own.
const FACE_TILES = [
  [0, 1, 2],
  [2, 2, 2],
  [3, 3, 3],
  [4, 4, 4],
  null,
  [5, 6, 5],
  [7, 7, 7],
  [6, 8, 6],
  [9, 9, 9],
  [10, 10, 10],
  [6, 11, 6],
  [12, 12, 12],
  [13, 13, 13],
  [14, 14, 14],
];

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
// Hashes of integers in [0, 1): seeded arithmetic, so a tile never changes between loads.
const rnd = (a, b, c, d) => {
  let h =
    (Math.imul(a | 0, 374761393) +
      Math.imul(b | 0, 668265263) +
      Math.imul(c | 0, 1274126177) +
      Math.imul(d | 0, 1013904223)) |
    0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
// Value noise over a tile on a lattice of `cx × cy` cells, wrapping at the tile's edge: clumps of shade, where
// pixel-wide noise fuzzed every block into a haze once a field was small on the screen.
function clump(tile, x, y, cx, cy, seed) {
  const [u, v] = [(x * cx) / S, (y * cy) / S];
  const [i, j] = [Math.floor(u), Math.floor(v)];
  const [fx, fy] = [u - i, v - j];
  const [ax, ay] = [fx * fx * (3 - 2 * fx), fy * fy * (3 - 2 * fy)];
  const at = (a, b) => rnd(tile, (i + a) % cx, (j + b) % cy, seed);
  const [p, q, r, s] = [at(0, 0), at(1, 0), at(0, 1), at(1, 1)];
  return p + (q - p) * ax + (r - p) * ay + (p - q - r + s) * ax * ay;
}
// A tile's 256 colours, [r, g, b] a pixel.
function tilePixels(name, tile) {
  const base = hex(BASE[name === "grass_side" ? "dirt" : name]);
  const pixels = [];
  for (let y = 0; y < S; y++)
    for (let x = 0; x < S; x++) {
      const fine = rnd(tile, x, y, 0) - 0.5;
      const c4 = clump(tile, x, y, 4, 4, 1);
      const c8 = clump(tile, x, y, 8, 8, 2);
      const speck = rnd(tile, x, y, 3);
      let rgb = base;
      let k = 1;
      if (name === "grass_top") k = 0.8 + 0.26 * c4 + 0.12 * c8 + 0.06 * fine;
      else if (name === "grass_side" || name === "dirt") {
        k = 0.86 + 0.18 * c4 + 0.1 * c8 + 0.08 * fine;
        if (speck < 0.08) k *= 0.8;
        // the rim of grass over the dirt, its lower edge ragged
        if (
          name === "grass_side" &&
          (y < 3 || (y === 3 && rnd(tile, x, 9, 4) < 0.5) || (y === 4 && speck < 0.12))
        )
          rgb = hex(BASE.grass_top);
      } else if (name === "stone") {
        k = 0.9 + 0.12 * c4 + 0.08 * c8 + 0.06 * fine;
        if (speck < 0.05) k *= 0.86;
      } else if (name === "sand") k = 0.94 + 0.05 * c8 + 0.08 * fine;
      else if (name === "oak_log" || name === "spruce_log")
        k =
          0.82 +
          0.22 * clump(tile, x, y, 8, 2, 1) +
          0.08 * clump(tile, x, y, 8, 4, 2) +
          0.05 * fine; // bark runs along
      else if (name === "log_top") {
        const ring = Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5));
        k = 1 + 0.06 * fine;
        if (ring >= 7) rgb = hex(BASE.oak_log);
        else if (ring % 2.6 < 1.1) k *= 0.8;
      } else if (name.endsWith("leaves")) {
        k = 0.78 + 0.34 * c4 + 0.14 * c8;
        if (speck < 0.12) k *= 0.62; // the gaps between leaves
      } else if (name === "birch_log") {
        k = 0.94 + 0.06 * clump(tile, x, y, 2, 8, 1);
        if (rnd(tile, x >> 2, y >> 2, 3) < 0.28 && (x & 3) < 3 && (y & 3) === 1) rgb = [43, 43, 40]; // the dark dashes
      } else if (name === "snow") k = 0.95 + 0.05 * c8 + 0.04 * fine;
      else k = 0.86 + 0.2 * clump(tile, x, y, 2, 8, 1) + 0.06 * fine; // banded rock: the grain lies across
      pixels.push(rgb.map((v) => Math.round(Math.min(255, v * k))));
    }
  return pixels;
}
function paintAtlas() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = CELL * SIDE;
  const ctx = canvas.getContext("2d");
  const image = ctx.createImageData(canvas.width, canvas.height);
  TILES.forEach((name, tile) => {
    const pixels = tilePixels(name, tile);
    const [ox, oy] = [(tile % SIDE) * CELL, Math.floor(tile / SIDE) * CELL];
    for (let y = 0; y < CELL; y++)
      for (let x = 0; x < CELL; x++) {
        const rgb =
          pixels[Math.max(0, Math.min(S - 1, y - 8)) * S + Math.max(0, Math.min(S - 1, x - 8))];
        image.data.set([...rgb, 255], ((oy + y) * canvas.width + ox + x) * 4);
      }
  });
  ctx.putImageData(image, 0, 0);
  return canvas;
}

const VERTEX = /* glsl */ `
  attribute vec3 aTile;
  attribute float aBirth;
  attribute vec3 aPace;
  attribute float aShade;
  attribute vec3 aSun;
  uniform float uF;
  uniform vec3 uCam; // the eye in the island's frame, set as the mesh is drawn
  // five varyings, packed: the program has eight to spare and a ninth drops the mesh without a word
  varying vec2 vUv;
  varying vec4 vN; // the normal in the island's frame, and how far the block has risen
  varying vec4 vA; // shade, the sun's verdict on this face, the front's rings, age
  varying vec4 vP; // the place in the island's frame, and the face's tile
  varying vec3 vV; // the way to the eye
  void main() {
    vec3 n = normalize(normal);
    float age = uF - aBirth;
    float u = clamp(age / aPace.x, 0.0, 1.0);
    // near the start a block shoots up and settles; further out it rises evenly, an S-curve, and stays in sight
    float risen = mix(1.0 - pow(1.0 - u, 2.0), u * u * (3.0 - 2.0 * u), aPace.z);
    // the generation's rings in frames of age, on the rise's clock: a crest at the front, an echo behind
    float r1 = age - 0.05 * aPace.x;
    float r2 = age - 0.15 * aPace.x;
    float ring = step(0.0, age) * (exp(-(r1 * r1) / 4.0) + 0.12 * exp(-(r2 * r2) / 12.0));
    vUv = uv;
    vN = vec4(n, risen);
    vA = vec4(aShade, n.y > 0.5 ? aSun.x : n.x < -0.5 ? aSun.y : n.z > 0.5 ? aSun.z : 1.0, ring, age);
    vP = vec4(0.0, 0.0, 0.0, n.y > 0.5 ? aTile.x : n.y < -0.5 ? aTile.z : aTile.y);
    // a block is born lifting: nothing before its birth, grown over three frames aPace.y blocks down, then up
    // into its place, easing out — grown, not popped: the far columns start far below and move slowly
    vec3 p = position * smoothstep(0.0, 3.0, age) + vec3(0.0, -aPace.y * (1.0 - risen), 0.0);
    #ifdef WATER
    p.y = p.y * 0.875 - 0.0625; // still water stands a block's top eighth low, as the game's does
    #endif
    vec4 local = instanceMatrix * vec4(p, 1.0);
    vP.xyz = local.xyz;
    vV = uCam - local.xyz;
    gl_Position = projectionMatrix * modelViewMatrix * local;
  }
`;

const BLOCK = /* glsl */ `
  ${CHUNK}
  uniform sampler2D uAtlas;
  uniform vec3 uSun;
  uniform vec3 uSky;
  uniform float uBloom;
  uniform float uFlood;
  uniform vec3 uPaper;
  varying vec2 vUv;
  varying vec4 vN;
  varying vec4 vA;
  varying vec4 vP;
  varying vec3 vV;
  void main() {
    vec3 n = normalize(vN.xyz);
    // the atlas is stored unflipped: a face's top row reads the tile's top row
    vec2 cell = vec2(mod(vP.w, 4.0), floor(vP.w / 4.0));
    vec3 tex = texture2D(uAtlas, (cell * 32.0 + 8.0 + vec2(vUv.x, 1.0 - vUv.y) * 16.0) / 128.0).rgb;
    // the sky's cool light from above and the sun's warm light where a face looks to it and nothing stands between
    float lit = litDay(n, uSun) * vA.y;
    vec3 col = tex * vA.x * (0.42 * (0.62 + 0.38 * n.y) * vec3(0.8, 0.87, 1.0) + 0.7 * lit * vec3(1.0, 0.96, 0.88));
    // the sheen: the sun's broad glint where a face's mirror takes it to the eye, and the sky's on a top seen flat
    vec3 V = normalize(vV);
    float lustre = 0.4 + 0.6 * dot(tex, vec3(0.3, 0.5, 0.2)); // a bright texel glints more: the tile shimmers in it
    float sun = pow(max(dot(n, normalize(uSun + V)), 0.0), 10.0) * 0.3 * vA.y;
    float sky = pow(1.0 - max(dot(n, V), 0.0), 3.0) * 0.3 * max(n.y, 0.0);
    col += (sun * vec3(1.0, 0.96, 0.9) + sky * uSky) * lustre;
    // a dark line where faces meet, gone before a block is too small on the screen to hold one
    float e = min(min(vUv.x, vUv.y), min(1.0 - vUv.x, 1.0 - vUv.y));
    float w = fwidth(vUv.x) + fwidth(vUv.y);
    col *= 1.0 - 0.2 * (1.0 - smoothstep(0.0, 0.07, e)) * (1.0 - smoothstep(0.15, 0.4, w));
    col *= 1.0 + 0.15 * (1.0 - vN.w);
    // the generation's light, never the whole block white: the front's rings across the island, and on a
    // newborn block's own faces the same rings for its first four frames. Up close the rings pull back so
    // newborn blocks read as blocks, not snow; the crest stays on the tops, the walls carry less.
    float g = (1.0 - smoothstep(0.0, 4.0, vA.w)) * step(0.0, vA.w);
    float rings = 0.5 + 0.5 * cos(9.0 * length(vUv - 0.5) - 2.2 * vA.w);
    float near = mix(0.3, 1.0, smoothstep(4.0, 50.0, length(vV)));
    float upright = 1.0 - min(abs(n.y), 1.0);
    float light = max(vA.z, 0.6 * g * rings) * (1.0 - 0.55 * upright) * near;
    col = mix(col, vec3(1.0), 0.55 * light) + 0.08 * light;
    // the island's own light: added, so the blocks flood to white from the middle out and never grey into a veil
    col += uBloom * uBloom * (0.9 - 0.45 * smoothstep(0.0, 16.0, length(vP.xz))) * vec3(1.0, 0.98, 0.94);
    // the wash to the gate (stage5/A35): the rim's blocks bleach first and the middle last, each to the gate's own paper
    float from = 0.6 * (1.0 - smoothstep(10.0, 28.0, length(vP.xz)));
    col = mix(col, uPaper, smoothstep(from, from + 0.4, uFlood));
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

const WATER_SHADER = /* glsl */ `
  ${CHUNK}
  uniform float uF;
  uniform vec3 uSun;
  uniform vec3 uTop;
  uniform vec3 uMid;
  uniform vec3 uBot;
  uniform vec3 uDeep;
  uniform float uBloom;
  uniform float uFlood;
  uniform vec3 uPaper;
  varying vec4 vN;
  varying vec4 vP;
  varying vec3 vV;
  void main() {
    vec3 V = normalize(vV);
    vec3 top = vec3(step(0.5, vN.y));
    // three trains of waves crossing on the frame's clock, closed in the frame alone; a block is the unit
    float t = uF * 0.13;
    vec3 c = vec3(
      cos(dot(vP.xz, vec2(0.9, 0.44)) * 3.7 + t * 1.3),
      cos(dot(vP.xz, vec2(-0.6, 0.8)) * 5.6 - t * 1.9),
      cos(dot(vP.xz, vec2(0.2, -1.0)) * 8.5 + t * 2.6)
    );
    vec3 tilt = vec3(0.9 * c.x - 0.6 * c.y + 0.2 * c.z, 0.0, 0.44 * c.x + 0.8 * c.y - c.z);
    // the surface leans gently for the sky it shows and steeply for the sun it throws back: the glint breaks
    // into sparkles that travel
    vec3 n = normalize(vN.xyz + top * tilt * 0.12);
    vec3 ns = normalize(vN.xyz + top * tilt * 0.45);
    float fres = 0.2 + 0.8 * pow(1.0 - max(dot(n, V), 0.0), 2.5); // read as water before it is physical
    vec3 R = reflect(-V, n);
    float up = clamp(R.y, 0.0, 1.0);
    vec3 sky = mix(uBot, uMid, smoothstep(0.0, 0.3, up));
    sky = mix(sky, uTop, smoothstep(0.3, 1.0, up));
    float towards = max(dot(reflect(-V, ns), uSun), 0.0);
    float glint = 1.8 * pow(towards, 160.0) + 0.16 * pow(towards, 24.0);
    vec3 col = mix(uDeep * (0.85 + 0.15 * c.x * c.y), sky, fres) + glint * vec3(1.0, 0.97, 0.9);
    col += uBloom * uBloom * 0.9 * vec3(1.0, 0.98, 0.94);
    col = mix(col, uPaper, uFlood);
    gl_FragColor = vec4(col, clamp(mix(0.72, 1.0, fres) + glint, 0.0, 1.0));
    #include <colorspace_fragment>
  }
`;

// The island's light as it swells toward the gate: every block's cube grown into a shell, seen from inside (its far
// side drawn), whitening by how far the eye's line runs through the shell — so the glow hugs the silhouette and
// thins to nothing at its edge: a gradient about the blocks, never a veil over them.
const AURA_VERTEX = /* glsl */ `
  uniform float uGrow;
  uniform vec3 uCam;
  varying vec3 vLocal;
  varying vec3 vCam;
  void main() {
    vec3 p = position + normal * uGrow;
    vCam = uCam - instanceMatrix[3].xyz;
    vLocal = p;
    gl_Position = projectionMatrix * modelViewMatrix * (instanceMatrix * vec4(p, 1.0));
  }
`;
const AURA_FRAGMENT = /* glsl */ `
  uniform float uGrow;
  uniform float uAlpha;
  uniform vec3 uColor;
  varying vec3 vLocal;
  varying vec3 vCam;
  void main() {
    vec3 ray = vLocal - vCam;
    float hit = length(ray);
    vec3 rd = normalize(ray) + 1e-5;
    vec3 h = vec3(0.5 + uGrow);
    vec3 t0 = (-h - vCam) / rd;
    vec3 t1 = (h - vCam) / rd;
    vec3 lo = min(t0, t1);
    vec3 hi = max(t0, t1);
    float enter = max(max(lo.x, lo.y), lo.z);
    float leave = min(min(hi.x, hi.y), hi.z);
    float through = enter < leave ? max(hit - enter, 0.0) : 0.0;
    float a = uAlpha * (1.0 - exp(-2.2 * through));
    gl_FragColor = vec4(uColor, a);
    #include <colorspace_fragment>
  }
`;

// makeIslandView(THREE, model, { births, pace, scale, sun }) → { object, mesh, setFrame(f), setSky(top, mid, bot),
// setBloom(u), setFlood(u) }. `births` a block's birth frame; `pace` its [frames to rise, blocks it rises, how evenly];
// `scale` the world units a block takes; `sun` the film's key in this frame's own axes (the mount turns it once).
export function makeIslandView(THREE, model, { births, pace, scale = 1, sun } = {}) {
  const solid = model.blocks.filter((b) => b.m !== WATER);
  const wet = model.blocks.filter((b) => b.m === WATER);
  const texture = new THREE.CanvasTexture(paintAtlas());
  texture.colorSpace = THREE.SRGBColorSpace; // decoded on sample: the island is lit in the scene's one linear light
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestMipmapLinearFilter;
  texture.anisotropy = 8;
  texture.flipY = false;
  const shared = {
    uF: { value: -1e3 },
    uSun: { value: new THREE.Vector3(...sun).normalize() },
    uCam: { value: new THREE.Vector3() },
    uSky: { value: new THREE.Color("#8FA0B8") },
    uTop: { value: new THREE.Color("#7690B4") },
    uMid: { value: new THREE.Color("#8FA0B8") },
    uBot: { value: new THREE.Color("#96A8BC") },
    uDeep: { value: new THREE.Color("#1D55C8") },
    uBloom: { value: 0 },
    uFlood: { value: 0 },
    uPaper: { value: new THREE.Color("#F5F2EC") }, // the gate's paper: the wash lands where the gate takes over
  };
  const material = (fragmentShader, rest = {}, uniforms = {}) =>
    new THREE.ShaderMaterial({
      ...rest,
      uniforms: { ...shared, ...uniforms },
      vertexShader: VERTEX,
      fragmentShader,
    });
  function build(list, mat) {
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const out = new THREE.InstancedMesh(geometry, mat, list.length);
    const n = list.length;
    const attrs = {
      aTile: [new Float32Array(n * 3), 3],
      aBirth: [new Float32Array(n), 1],
      aPace: [new Float32Array(n * 3), 3],
      aShade: [new Float32Array(n), 1],
      aSun: [new Float32Array(n * 3), 3],
    };
    const m = new THREE.Matrix4();
    list.forEach((b, i) => {
      out.setMatrixAt(i, m.makeTranslation(b.x, b.y, b.z));
      attrs.aTile[0].set(FACE_TILES[b.m] ?? [0, 0, 0], i * 3);
      attrs.aBirth[0][i] = births ? births(b) : 0;
      attrs.aPace[0].set(pace ? pace(b) : [RISE, LIFT, 0], i * 3);
      attrs.aShade[0][i] =
        0.95 + 0.1 * ((Math.imul(b.x * 31 + b.y * 7, b.z * 17 + 3) >>> 0) / 4294967296);
      attrs.aSun[0].set(b.sun ?? [1, 1, 1], i * 3);
    });
    for (const [name, [array, size]] of Object.entries(attrs))
      geometry.setAttribute(name, new THREE.InstancedBufferAttribute(array, size));
    out.instanceMatrix.needsUpdate = true;
    out.frustumCulled = false;
    return out;
  }
  const mesh = build(solid, material(BLOCK, {}, { uAtlas: { value: texture } }));
  const water = build(
    wet,
    material(WATER_SHADER, { defines: { WATER: 1 }, transparent: true, depthWrite: false }),
  );
  water.renderOrder = 1;
  const AURA = new THREE.Color("#F2F5F1");
  const aura = new THREE.InstancedMesh(
    mesh.geometry,
    new THREE.ShaderMaterial({
      uniforms: {
        uCam: shared.uCam,
        uGrow: { value: 0 },
        uAlpha: { value: 0 },
        uColor: { value: AURA.clone() },
      },
      vertexShader: AURA_VERTEX,
      fragmentShader: AURA_FRAGMENT,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
    }),
    solid.length,
  );
  aura.instanceMatrix = mesh.instanceMatrix;
  aura.frustumCulled = false;
  aura.visible = false;
  aura.renderOrder = 5;

  // The eye in the island's frame, read as the mesh is drawn: its world matrix stands then, knock included.
  const into = new THREE.Vector3();
  mesh.onBeforeRender = (renderer, scene, camera) => {
    shared.uCam.value.copy(mesh.worldToLocal(into.copy(camera.position)));
  };

  const object = new THREE.Group();
  object.add(mesh, water, aura);
  object.scale.setScalar(scale);
  const u = (name) => shared[name].value;
  return {
    object,
    mesh,
    setFrame: (f) => (shared.uF.value = f),
    setSky: (top, mid, bot) => {
      u("uTop").set(top);
      u("uMid").set(mid);
      u("uBot").set(bot);
      u("uSky").set(mid);
    },
    setBloom: (b) => {
      shared.uBloom.value = b;
      aura.material.uniforms.uGrow.value = b;
      aura.material.uniforms.uAlpha.value = b * b * 0.8;
      aura.visible = b > 0.001;
    },
    // The wash (0–1): the blocks bleach to the gate's paper, and the aura takes the same colour as they do.
    setFlood: (wash) => {
      shared.uFlood.value = wash;
      aura.material.uniforms.uColor.value.copy(AURA).lerp(u("uPaper"), wash);
    },
  };
}
