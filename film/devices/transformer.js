// Transformer's device: a sentence as a column of words, and the attention a real Transformer gives it,
// drawn as arcs whose weight is their thickness (stage4/T2.1, second design). Authored in the station's
// frame (systems/camera.js): x across the picture, y up it, z toward the camera, the origin at the
// query word's node, and a length is in pixels of the film at the station's depth.
//
// It condenses, then it attends. Through the dash the sentence's dust gathers out of the air in front of
// the camera onto its eleven places, a word to a place and the first word first, and each word is wiped
// out of its node as the node fills; the arrival pulse is where the ember arc will end; then the verb
// begins. An arc runs from a query word's node to a key word's node, bowing left and toward the camera
// as far as its span. The weights are the table's (`transformer-attention.js`): an arc is drawn only
// where the model gave weight, as thick as the weight, and the query's one long-range binding is the
// node's one `ember`. A word's attention to itself is no arc: it shows as the word's brightness. A value
// leaves its key on a pulse and lands on the next. Every state is a function of the instant.
//
// The tail: in the last frames of the lift the arcs gather toward the column's core and the eleven word
// ticks press into one thin wafer — about the sentence column's width, with no thickness to read. The
// wafer then replicates into six identical slices: the model's six layers, same outline, only the gap
// between layers. The `it → animal` ember stays on the head slice alone; the five copies carry the
// bright white seam, the model's one accent kept on the held wafer. The stack is still drawn through
// the next slot's opening — the camera dash carries it off, the device does not fade it out early.
// The attention part itself is unchanged through the hold.
import { CHANGE, FILM } from "/film/timing.js";
import { PIXEL } from "/film/systems/camera.js";
import { PALETTE } from "/film/systems/tokens.js";
import { ATTENTION } from "./transformer-attention.js";

// Layout, px of the station frame.
const STEP = 80; // one word to the next, up the column
const SIZE = 64; // a word's size: the HUD title's (frame.md · Type, three sizes)
const TEXT_X = 28; // where a word's ink starts, right of its node
const BOW = [0.78, 0.8]; // an arc's reach left and toward the camera, per px of its span
const SAMPLES = 28;

// The beats, frames after the arrival pulse, each on the grid's sixteen.
const ASK = [1, 8]; // the query's arcs go out to every other word, from where the pulse struck
const ANSWER = [8, 16]; // the weights land and most arcs fall away
const VALUE_LEAVE = 16; // the query's values leave their keys
const VALUE = 16; // a value's travel: it lands on the next pulse
const ALL_ASK = [48, 54]; // every word's arcs go out, in one frame
const ALL_ANSWER = [52, 64]; // the whole sentence resolves, and values run everywhere
const RING_FOR = 8;
const FAR = 3; // steps from the query a word must be for its link to read as long-range

// The tail's beats, `since` frames (window k = since + 16): the column presses into one wafer over
// PRESS, the wafer replicates into the six-layer stack over COPY, and the whole stack rides out on
// EXIT. The attention read is untouched before PRESS[0].
const PRESS = [90, 92]; // k106–k108: sentence column → one wafer
const COPY = [92, 95]; // k108–k111: wafer → the six-slice stack
// The stack stays drawn through the next slot's opening: f608 = since 96, f620 = since 108. It is the
// camera dash that carries it off; the device keeps the stack lit and mounted, and only rides it down
// after f620. Nothing hides the stack at the slot's own f1.
const EXIT = [108, 112]; // k124–k128: the stack's ride out, after the s07 opening

// The wafer: one thin plate the sentence column condenses into. Every later slice is a copy of this
// same wafer — one outline, one ember seam, only the gap between layers.
const WAFER_W = 260; // the wafer's fixed width; slot 7 repeats this exact width
const WAFER_H = 20; // thin: the plate reads almost no height
const WAFER_T = 3; // near-zero thickness; it must not read as a block or a wall
const WAFER_X = 120; // wafer centre x, station px
const WAFER_Y = 160; // wafer centre y: the column's vertical midpoint
const SEAM_W = WAFER_W - 24; // the ember seam's run on the face
const SEAM_H = 5; // held at five px, the accent's own width

// The six slices' gaps, the same stack language slot 7 inherits: 44 to start, then 39 / 36 / 34 / 34
// down (wafer height ~20, so a pitch is 2–2.4× the plate, not three widths). Slice 0 is the wafer
// itself; the rest hang below it.
const SLICE_COUNT = 6;
const GAPS = [44, 39, 36, 34, 34];
const sliceOffset = (j) => -GAPS.slice(0, j).reduce((a, g) => a + g, 0);
const COPY_STAGGER = 0.3; // frames between each copy dropping in
const COPY_EASE = 0.6; // frames a copy takes to slide to its layer slot

// The condensation: the dust is still until the window opens, gathers from its first frame, and a node
// lands LAND_EVERY frames after the node above it, so the sentence fills from its first word down and is
// whole before the pulse.
const LAND_FROM = -8;
const LAND_EVERY = 0.6;
const DUST = 26; // particles to a node
const PASSERS = 28; // motes fixed in the air before the sentence, read only while the camera travels

// How a weight is drawn. Below SHOWN — a thirty-second of all a query's heads give a key — the link is
// not drawn: the softmax has all but removed it, and the few that stand are the sentence to be read.
const SHOWN = 0.25;
const alphaOf = (w) => clamp((w - SHOWN) / 0.45);
// The ember is held at five px whatever its weight: the node's one accent is the long-range link itself.
const widthOf = (a) => Math.max(a === HERO ? 5 : 0, 1.2 + 4.8 * (Math.min(a.w, 2) / 2) ** 0.7);
const paperOf = (w) => 0.5 * clamp((w - 0.4) / 1.2);

const clamp = (v) => Math.min(Math.max(v, 0), 1);
const within = (p) => {
  const q = clamp(p);
  return q * q * (3 - 2 * q);
};
const ramp = (s, [from, to]) => within((s - from) / (to - from));
const between = (s, [from, to]) => (s - from) / (to - from);
// A triangular pulse: nothing at `at`, full at `at + for / 2`, nothing at `at + for`.
const bump = (s, at, forFrames) =>
  Math.max(0, 1 - (2 * Math.abs(s - at - forFrames / 2)) / forFrames);
const frac = (v) => v - Math.floor(v);
const mix = (a, b, u) => a + (b - a) * u;

const { A, words, query } = ATTENTION;
const yAt = (i) => (query - i) * STEP;

// Every ordered pair of words. `w` is what the query's heads together give the key, `top` the most one
// head gives it; the query's strongest link to a word FAR or more steps away is the node's ember.
const arcs = [];
for (let q = 0; q < words.length; q++) {
  for (let k = 0; k < words.length; k++) {
    if (k === q) continue;
    const byHead = A.map((head) => head[q][k] / 1000);
    arcs.push({
      q,
      k,
      index: arcs.length,
      w: byHead.reduce((a, b) => a + b, 0),
      top: Math.max(...byHead),
    });
  }
}
const HERO = arcs
  .filter((a) => a.q === query && Math.abs(a.k - query) >= FAR)
  .reduce((best, a) => (a.top > best.top ? a : best));
const WIRE = 0;
const PAPER = 1;
const EMBER = 2;
const MOTE = 3;
const inkOf = (a) => (a === HERO ? EMBER : a.w >= 0.6 ? PAPER : WIRE);

// An arc is a cubic bow: it leaves each node toward the left and the camera and meets its apex between.
function bow(a) {
  const y0 = yAt(a.q);
  const y1 = yAt(a.k);
  const h = Math.abs(y1 - y0);
  return [
    [0, y0, 0],
    [-BOW[0] * h, y0, BOW[1] * h],
    [-BOW[0] * h, y1, BOW[1] * h],
    [0, y1, 0],
  ];
}
function cubic(p, t) {
  const u = 1 - t;
  return [0, 1, 2].map(
    (c) => u ** 3 * p[0][c] + 3 * u * u * t * p[1][c] + 3 * u * t * t * p[2][c] + t ** 3 * p[3][c],
  );
}
const PATHS = arcs.map(bow);

// The dust is seeded, so its places are the film's from the first frame and never chance's.
function seeded(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const chance = seeded(20170612);
// A particle of a node's dust: where it waits in the air — round the node and deep in front of it — when
// it starts, within the window's first frames, how far it bows to one side of its path, when it lands,
// and how it reads.
const dust = [];
words.forEach((_, i) => {
  for (let j = 0; j < DUST; j++) {
    const reach = 350 + 750 * chance() ** 1.4;
    const around = chance() * Math.PI * 2;
    dust.push({
      i,
      land: LAND_FROM + LAND_EVERY * i + 1.6 * chance(),
      start: -0.5 + 3 * chance() - CHANGE.arrive,
      from: [Math.cos(around) * reach, yAt(i) + (chance() - 0.5) * 500, 400 + 2000 * chance()],
      bow: (chance() - 0.5) * 400,
      size: 3 + 3 * chance(),
      alpha: 0.5 + 0.45 * chance(),
    });
  }
});
const passers = Array.from({ length: PASSERS }, () => ({
  at: [-1900 + 2800 * chance(), -900 + 2000 * chance(), 900 + 1600 * chance() ** 0.5],
  size: 5 + 8 * chance(),
  alpha: 0.12 + 0.2 * chance(),
}));

// A style is a texture of two rows, a texel a thing: row 0 (alpha, toward paper, ember, —), row 1
// (reveal, half the width in eighths of a px, —, —). A thing's whole style is rewritten each frame from
// the instant, never carried.
function makeStyle(THREE, count) {
  const data = new Uint8Array(count * 8);
  const texture = new THREE.DataTexture(data, count, 2, THREE.RGBAFormat);
  texture.minFilter = texture.magFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  return {
    texture,
    set(i, { alpha = 0, paper = 0, ember = 0, reveal = 0, width = 0 }) {
      data.set([255 * alpha, 255 * paper, 255 * ember, 0], i * 4);
      data.set([255 * reveal, 4 * width, 0, 0], count * 4 + i * 4);
    },
    flush() {
      texture.needsUpdate = true;
    },
  };
}

// A ribbon of a width in px: two vertices a sample, pushed across the arc's own screen direction. The
// part of the arc past its `reveal` leaves the clip, so an arc is drawn out from its query.
const RIBBON_VERTEX = `
  attribute vec3 along;
  attribute float side;
  attribute float param;
  attribute float thing;
  uniform sampler2D style;
  uniform float things;
  uniform vec2 frame;
  uniform float widthMul;
  uniform float alphaMul;
  uniform float fade;
  uniform vec3 wire;
  uniform vec3 paper;
  uniform vec3 ember;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    // Row 0 of the style is what the arc is — its alpha, how far it has gone from wire toward paper, and
    // whether it is the ember; row 1 is how much of it is drawn and how wide, in px.
    vec4 is = texture2D(style, vec2((thing + 0.5) / things, 0.25));
    vec4 draw = texture2D(style, vec2((thing + 0.5) / things, 0.75));
    if (param > draw.x) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
    vec4 c = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    vec4 a = projectionMatrix * modelViewMatrix * vec4(position + along, 1.0);
    vec2 toPx = 0.5 * frame;
    vec2 d = normalize((a.xy / a.w - c.xy / c.w) * toPx);
    c.xy += vec2(-d.y, d.x) * side * draw.y * (255.0 / 8.0) * widthMul / toPx * c.w;
    vColor = mix(mix(wire, paper, is.y), ember, is.z);
    vAlpha = is.x * alphaMul * fade;
    gl_Position = c;
  }`;
const FLAT_FRAGMENT = `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    gl_FragColor = vec4(vColor, vAlpha);
    #include <colorspace_fragment>
  }`;

// A thing facing the film: a square, a disc or a ring of a half-width in px.
const SPRITE_VERTEX = `
  attribute vec2 corner;
  attribute vec4 look;
  attribute vec4 axis;
  attribute vec2 shift;
  uniform vec2 frame;
  uniform vec3 wire;
  uniform vec3 paper;
  uniform vec3 ember;
  uniform vec3 mote;
  varying vec2 vCorner;
  varying vec3 vColor;
  varying vec4 vLook;
  varying vec4 vAxis;
  void main() {
    vec4 c = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    vec2 along = axis.xy * axis.z;
    vec2 across = vec2(-axis.y, axis.x) * look.x;
    c.xy += (corner.x * along + corner.y * across + shift) / (0.5 * frame) * c.w;
    vCorner = corner;
    vec3 ink = wire;
    if (look.z > 0.5) ink = paper;
    if (look.z > 1.5) ink = ember;
    if (look.z > 2.5) ink = mote;
    vColor = ink;
    vLook = look;
    vAxis = axis;
    gl_Position = c;
  }`;
const SPRITE_FRAGMENT = `
  uniform float fade;
  varying vec2 vCorner;
  varying vec3 vColor;
  varying vec4 vLook;
  varying vec4 vAxis;
  void main() {
    // In px of the thing, along its axis and across it: a capsule is a disc swept along a segment.
    float w = max(vLook.x, 0.001);
    vec2 q = vec2(vCorner.x * vAxis.z, vCorner.y * w);
    float d = length(vec2(max(abs(q.x) - (vAxis.z - w), 0.0), q.y)) / w;
    float shape;
    if (vLook.w < 0.5) {
      shape = smoothstep(1.0, 0.8, max(abs(vCorner.x), abs(vCorner.y)));
    } else if (vLook.w < 1.5) {
      shape = 0.35 * smoothstep(1.0, 0.0, d) + 0.65 * smoothstep(0.45, 0.0, d);
    } else {
      shape = smoothstep(0.8, 0.94, d) * smoothstep(1.0, 0.94, d);
    }
    gl_FragColor = vec4(vColor, vLook.y * shape * fade);
    #include <colorspace_fragment>
  }`;

export function makeTransformer(THREE, materials = {}) {
  const px = (n) => n * PIXEL;
  const object = new THREE.Group();
  const assembly = new THREE.Group();
  object.add(assembly);
  const line =
    materials.line ??
    ((opacity) =>
      new THREE.LineBasicMaterial({
        color: PALETTE.wire,
        transparent: true,
        opacity,
        depthWrite: false,
      }));
  // The inks: `wire` for a line, `paper` for what is lit, `ember` for the node's one accent, `dust` for
  // the vapour the sentence condenses from. The device draws no beam head, trail or impact stand-in.
  const inks = {
    wire: { value: new THREE.Color(PALETTE.wire) },
    paper: { value: new THREE.Color(PALETTE.paper) },
    ember: { value: new THREE.Color(PALETTE.ember) },
    mote: { value: new THREE.Color(PALETTE.dust) },
  };
  const rest = new THREE.Color(PALETTE.smoke);

  // The arcs: one geometry and one style, drawn twice — a wide faint pass under each arc, then the arc.
  const arcStyle = makeStyle(THREE, arcs.length);
  const ring = SAMPLES;
  const count = arcs.length * ring * 2;
  const position = new Float32Array(count * 3);
  const along = new Float32Array(count * 3);
  const side = new Float32Array(count);
  const param = new Float32Array(count);
  const thing = new Float32Array(count);
  const index = [];
  PATHS.forEach((path, m) => {
    const points = Array.from({ length: ring }, (_, i) => cubic(path, i / (ring - 1)));
    points.forEach((c, i) => {
      const ahead = points[Math.min(i + 1, ring - 1)];
      const behind = points[Math.max(i - 1, 0)];
      [-1, 1].forEach((s, j) => {
        const v = m * ring * 2 + i * 2 + j;
        position.set(c.map(px), v * 3);
        along.set(
          ahead.map((x, k) => px(x - behind[k])),
          v * 3,
        );
        side[v] = s;
        param[v] = i / (ring - 1);
        thing[v] = m;
      });
      if (i > 0) {
        const b = m * ring * 2 + (i - 1) * 2;
        index.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
    });
  });
  const arcGeometry = new THREE.BufferGeometry();
  arcGeometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
  arcGeometry.setAttribute("along", new THREE.BufferAttribute(along, 3));
  arcGeometry.setAttribute("side", new THREE.BufferAttribute(side, 1));
  arcGeometry.setAttribute("param", new THREE.BufferAttribute(param, 1));
  arcGeometry.setAttribute("thing", new THREE.BufferAttribute(thing, 1));
  arcGeometry.setIndex(index);
  const arcPass = (widthMul, alphaMul, blending, order) => {
    const mesh = new THREE.Mesh(
      arcGeometry,
      new THREE.ShaderMaterial({
        uniforms: {
          style: { value: arcStyle.texture },
          things: { value: arcs.length },
          frame: { value: [FILM.width, FILM.height] },
          widthMul: { value: widthMul },
          alphaMul: { value: alphaMul },
          fade: { value: 1 },
          ...inks,
        },
        vertexShader: RIBBON_VERTEX,
        fragmentShader: FLAT_FRAGMENT,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        side: THREE.DoubleSide,
        blending,
      }),
    );
    mesh.frustumCulled = false;
    mesh.renderOrder = order;
    assembly.add(mesh);
    return mesh;
  };
  const arcUnder = arcPass(3.4, 0.1, THREE.AdditiveBlending, 1);
  const arcLine = arcPass(1, 1, THREE.NormalBlending, 2);

  // The sentence's own order: a line through the nodes, drawn down behind the landing dust.
  const CHAIN = 81;
  const chain = new THREE.Line(
    new THREE.BufferGeometry().setAttribute(
      "position",
      new THREE.Float32BufferAttribute(
        Array.from({ length: CHAIN }, (_, i) => [
          0,
          mix(yAt(0), yAt(words.length - 1), i / (CHAIN - 1)),
          0,
        ])
          .flat()
          .map(px),
        3,
      ),
    ),
    new THREE.LineBasicMaterial({ color: PALETTE.wire, transparent: true, opacity: 0.26 }),
  );
  chain.frustumCulled = false;
  chain.renderOrder = 0;
  assembly.add(chain);

  // Ink, baked in the film's face at twice its size, on a plane that shows it up to `reveal` of its width
  // from the left: a word is wiped out of its node.
  const sheet = (ink) => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(px(ink.w), px(ink.h)),
      new THREE.ShaderMaterial({
        uniforms: {
          map: { value: ink.texture },
          color: { value: new THREE.Color(PALETTE.smoke) },
          opacity: { value: 1 },
          reveal: { value: 1 },
        },
        vertexShader: `
          varying vec2 vTex;
          void main() {
            vTex = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,
        fragmentShader: `
          uniform sampler2D map;
          uniform vec3 color;
          uniform float opacity;
          uniform float reveal;
          varying vec2 vTex;
          void main() {
            float edge = smoothstep(reveal, reveal - 0.04, vTex.x);
            gl_FragColor = vec4(color, texture2D(map, vTex).a * opacity * edge);
            #include <colorspace_fragment>
          }`,
        transparent: true,
        depthWrite: false,
        depthTest: false,
      }),
    );
    mesh.frustumCulled = false;
    mesh.renderOrder = 4;
    assembly.add(mesh);
    return mesh;
  };
  function bake(text, size) {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const font = `${2 * size}px "Film Latin"`;
    ctx.font = font;
    canvas.width = Math.ceil(ctx.measureText(text).width) + 8;
    canvas.height = Math.ceil(2.5 * size);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.generateMipmaps = false;
    texture.minFilter = THREE.LinearFilter;
    return {
      texture,
      w: canvas.width / 2,
      h: canvas.height / 2,
      draw(show) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.font = font;
        ctx.fillStyle = "#fff";
        ctx.textBaseline = "middle";
        ctx.fillText(show, 4, canvas.height / 2);
        texture.needsUpdate = true;
      },
    };
  }
  const wordPlanes = words.map((word, i) => {
    const ink = bake(word, SIZE);
    ink.draw(word);
    const mesh = sheet(ink);
    mesh.userData.inkW = ink.w;
    mesh.position.set(px(TEXT_X + ink.w / 2), px(yAt(i)), 0);
    return mesh;
  });

  // The six-slice stack: slice 0 is the wafer the column presses into; slices 1–5 are identical
  // copies of it — same outline, same white seam; only the head slice keeps the ember seam. No opaque
  // face: the device reads as bright wire on black, the seam the one light on the plate.
  const waferGroup = new THREE.Group();
  assembly.add(waferGroup);
  const waferGeo = new THREE.BoxGeometry(px(WAFER_W), px(WAFER_H), px(WAFER_T));
  const waferEdges = new THREE.EdgesGeometry(waferGeo);
  const slices = [];
  for (let j = 0; j < SLICE_COUNT; j++) {
    const group = new THREE.Group();
    const edgeMat = line(0.55);
    const edge = new THREE.LineSegments(waferEdges, edgeMat);
    // Only the head wafer (slice 0, the one copied from) keeps the ember binding. The five copies
    // carry the bright white seam: full-bright paper, additive, drawn in front of the outline.
    const isHead = j === 0;
    const seamMat = new THREE.MeshBasicMaterial({
      color: isHead ? PALETTE.ember : PALETTE.paper,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
    });
    const seam = new THREE.Mesh(new THREE.PlaneGeometry(px(SEAM_W), px(SEAM_H)), seamMat);
    seam.position.z = px(WAFER_T / 2 + 1);
    seam.renderOrder = isHead ? 5 : 6;
    group.add(edge, seam);
    group.visible = false;
    waferGroup.add(group);
    slices.push({ group, edgeMat, seamMat, isHead, slotY: WAFER_Y + sliceOffset(j) });
  }

  const values = arcs.filter((a) => a.w >= 0.25);
  const NODE = 0;
  const DISC = 1;
  const RING = 2;
  // Four corners a thing of one geometry; its place and its look are rewritten a frame.
  const sprites = (total, blending, order) => {
    const place = new Float32Array(total * 4 * 3);
    const look = new Float32Array(total * 4 * 4);
    const axis = new Float32Array(total * 4 * 4);
    const shift = new Float32Array(total * 4 * 2);
    const corner = new Float32Array(total * 4 * 2);
    const indices = [];
    for (let i = 0; i < total; i++) {
      [-1, -1, 1, -1, -1, 1, 1, 1].forEach((c, j) => (corner[i * 8 + j] = c));
      indices.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 1, i * 4 + 3, i * 4 + 2);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(place, 3).setUsage(THREE.DynamicDrawUsage),
    );
    geometry.setAttribute(
      "look",
      new THREE.BufferAttribute(look, 4).setUsage(THREE.DynamicDrawUsage),
    );
    geometry.setAttribute(
      "axis",
      new THREE.BufferAttribute(axis, 4).setUsage(THREE.DynamicDrawUsage),
    );
    geometry.setAttribute(
      "shift",
      new THREE.BufferAttribute(shift, 2).setUsage(THREE.DynamicDrawUsage),
    );
    geometry.setAttribute("corner", new THREE.BufferAttribute(corner, 2));
    geometry.setIndex(indices);
    const mesh = new THREE.Mesh(
      geometry,
      new THREE.ShaderMaterial({
        uniforms: { frame: { value: [FILM.width, FILM.height] }, fade: { value: 1 }, ...inks },
        vertexShader: SPRITE_VERTEX,
        fragmentShader: SPRITE_FRAGMENT,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        blending,
      }),
    );
    mesh.frustumCulled = false;
    mesh.renderOrder = order;
    assembly.add(mesh);
    const attributes = geometry.attributes;
    return {
      mesh,
      place: attributes.position.array,
      look: attributes.look.array,
      axis: attributes.axis.array,
      shift: attributes.shift.array,
      clear() {
        this.look.fill(0);
        this.axis.fill(0);
      },
      sync() {
        for (const name of ["position", "look", "axis", "shift"])
          attributes[name].needsUpdate = true;
      },
    };
  };
  // The nodes and their rings go under the words; the dust over them, being nearer; light last.
  const flat = sprites(words.length * 2, THREE.NormalBlending, 3);
  const motes = sprites(dust.length * 2 + passers.length, THREE.NormalBlending, 5);
  const lit = sprites(values.length, THREE.AdditiveBlending, 6);

  // The frame a word's node blooms: the query's key as the weight lands, the query as its value lands,
  // every other word as its question goes out.
  const bloomAt = (i) =>
    i === HERO.k ? ANSWER[0] : i === query ? VALUE_LEAVE + VALUE : ALL_ASK[0];
  const landed = (i) => LAND_FROM + LAND_EVERY * i;

  // `since` is the frames after the arrival pulse; every state is a function of it alone.
  function play(since) {
    const s = since;
    object.updateMatrixWorld();

    // The tail: press the column into the wafer, replicate the stack, then ride the stack out.
    const press = within(between(s, PRESS));
    const copy = within(between(s, COPY));
    const leave = within(between(s, EXIT));
    const fade = 1 - leave;
    assembly.position.y = px(-1100 * leave);
    for (const mesh of [arcUnder, arcLine, flat.mesh, motes.mesh, lit.mesh])
      mesh.material.uniforms.fade.value = fade;
    chain.material.opacity = 0.26 * fade * (1 - press);
    chain.geometry.setDrawRange(
      0,
      2 + (CHAIN - 2) * clamp((s - LAND_FROM) / (LAND_EVERY * (words.length - 1))),
    );

    // The dust: each particle bows to one side of its path and is sunk into its node, a bright head on the
    // line it has swept. The passers are fixed in the air before the sentence and read only while the
    // camera swoops: they skim the lens and are gone.
    motes.clear();
    dust.forEach((m, i) => {
      const gone = s - m.land;
      if (gone > 2) return;
      const u = within((s - m.start) / (m.land - m.start));
      const at = [
        mix(m.from[0], 0, u) + Math.sin(Math.PI * u) * m.bow,
        mix(m.from[1], yAt(m.i), u),
        mix(m.from[2], 0, u),
      ];
      const alpha = m.alpha * (1 - clamp(gone / 2)) * fade * (1 - press);
      put(motes, 2 * i, at, m.size * 0.7, alpha * 0.55, MOTE, DISC);
      put(motes, 2 * i + 1, at, m.size, alpha, PAPER, DISC);
    });
    const travelling = s < 0 ? -s / CHANGE.arrive : 0;
    passers.forEach((m, i) => {
      if (travelling > 0)
        put(
          motes,
          dust.length * 2 + i,
          m.at,
          m.size,
          m.alpha * travelling * fade * (1 - press),
          MOTE,
          DISC,
        );
    });
    motes.sync();

    // The query's arcs go out to every word at once and thin to what the model weights; every other
    // word asks the same question in one frame and resolves the same way. As the press gathers, every
    // arc falls away but the ember binding, which hands its line over to the slab's seam.
    const ask = ramp(s, ASK);
    const answer = ramp(s, ANSWER);
    const allAsk = ramp(s, ALL_ASK);
    const allAnswer = ramp(s, ALL_ANSWER);
    arcs.forEach((a) => {
      const own = a.q === query;
      arcStyle.set(a.index, {
        alpha:
          mix(own ? 0.45 * ask : 0.2 * allAsk, alphaOf(a.w), own ? answer : allAnswer) *
          (1 - press),
        paper: paperOf(a.w) * (own ? answer : allAnswer) * (1 - press),
        ember: a === HERO ? answer * (1 - press) : 0,
        reveal: own ? ask : allAsk,
        width: own ? mix(1.6, widthOf(a), answer) : mix(1.2, widthOf(a), allAnswer),
      });
    });
    arcStyle.flush();

    // Words: wiped out of their nodes as the dust fills them, solid ink, `smoke` at rest and `paper`
    // once lit — the query as it asks, its key as the weight lands, all of them once the sentence has
    // resolved. In the press the glyphs slide onto the slab's place and fade out as the plate forms.
    const allLit = ramp(s, ALL_ANSWER);
    wordPlanes.forEach((plane, i) => {
      const born = landed(i);
      let lit = 0.5 * bump(s, born, 4) + 0.45 * bump(s, ASK[1], 6) + allLit;
      let scale = 1;
      if (i === query) {
        lit = ramp(s, [ASK[0], ASK[0] + 4]);
        scale = 1 + 0.12 * bump(s, VALUE_LEAVE + VALUE, RING_FOR);
      } else if (i === HERO.k) {
        lit = answer;
      }
      const { color, opacity, reveal } = plane.material.uniforms;
      color.value.copy(rest).lerp(inks.paper.value, Math.min(1, lit));
      opacity.value = fade * (1 - press);
      reveal.value = mix(-0.05, 1.05, ramp(s, [born, born + 3]));
      plane.scale.set(scale, scale, 1);
      plane.position.set(
        px(mix(TEXT_X + plane.userData.inkW / 2, WAFER_X, press)),
        px(mix(yAt(i), WAFER_Y, press)),
        0,
      );
    });

    // Nodes and bloom rings: through the press the ticks gather onto the slab's centre line.
    flat.clear();
    words.forEach((_, i) => {
      const born = landed(i);
      const fills = ramp(s, [born, born + 2]);
      const nodeY = mix(yAt(i), WAFER_Y, press);
      put(
        flat,
        i,
        [0, nodeY, 0],
        i === query ? 7 : 5,
        ((i === query ? 0.95 : 0.7) + 0.5 * bump(s, born, 5)) * fills * fade * (1 - press),
        i === query || allLit > 0 ? PAPER : WIRE,
        NODE,
      );
      const age = (s - bloomAt(i)) / RING_FOR;
      put(
        flat,
        words.length + i,
        [-26, nodeY, 0],
        mix(14, i === query ? 110 : 96, within(age)),
        age > 0 && age < 1 ? (1 - within(age)) * fade * (1 - press) : 0,
        i === query ? EMBER : PAPER,
        RING,
      );
    });
    flat.sync();

    // Values: the query's leave on the pulse after their weights land; from ALL_ANSWER a value runs on
    // every standing arc, a pulse behind each other, so they all land together.
    lit.clear();
    values.forEach((a, i) => {
      let u = -1;
      if (a.q === query && s >= VALUE_LEAVE && s < VALUE_LEAVE + VALUE)
        u = (s - VALUE_LEAVE) / VALUE;
      if (s >= ALL_ANSWER[0]) u = frac((s - ALL_ANSWER[0]) / VALUE);
      if (u < 0) return;
      const edge = Math.min(1, u / 0.12, (1 - u) / 0.12);
      put(
        lit,
        i,
        cubic(PATHS[a.index], 1 - u),
        10 + 14 * clamp(a.w / 1.2),
        edge * fade * (1 - press),
        inkOf(a),
        DISC,
      );
    });
    lit.sync();

    // The stack: the wafer shows at the column's centre on the press; each copy slides out to its
    // layer slot on the copy beat, its own seam ramping with it. The whole stack rides out on leave.
    slices.forEach((slice, j) => {
      const start = COPY[0] + COPY_STAGGER * j;
      const uj = within((s - start) / COPY_EASE);
      const born = j === 0 ? press : Math.max(press, copy * uj);
      slice.group.visible = born > 0.01 || leave > 0.01;
      slice.group.position.y = px(mix(WAFER_Y, slice.slotY, uj));
      slice.edgeMat.opacity = 0.55 * born * fade;
      slice.seamMat.opacity = (slice.isHead ? 0.9 : 1.0) * born * fade;
    });
  }

  // A thing at a point of the station frame: a disc or a ring of half-width `size`.
  const put = (set, i, point, size, alpha, ink, shape) => {
    for (let j = 0; j < 4; j++) {
      const v = i * 4 + j;
      set.place.set([point[0] * PIXEL, point[1] * PIXEL, point[2] * PIXEL], v * 3);
      set.look.set([size, alpha, ink, shape], v * 4);
      set.axis.set([1, 0, Math.max(size, 1), 0], v * 4);
      set.shift.set([0, 0], v * 2);
    }
  };

  play(-100);
  return { object, park: new THREE.Vector3(), play, sharp: new THREE.Vector3(0, yAt(query), 0) };
}
