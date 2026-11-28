// Transformer's device: a row of words under a woven dome of attention (stage4/T2.1, fourth design).
// Authored flat, in a frame that stands on the world's horizontal (world.html · stand): x along the
// picture's right, y the world's up, z across both, the origin where the query word's node is, and a
// length is in pixels of the film at the station's depth.
//
// It condenses, then it attends. Through the crossing the ring is drawn and the sentence's dust
// gathers out of the air in front of the camera onto its eleven places, a word to a place and the
// first word first, and each word is wiped out of its node as the node fills; the arrival pulse is
// where the ember arc will end; then the verb begins. The words stand on a shallow oval lying on the
// world, wider than the frame and seen from its edge — the sentence as a row of nodes, not a line of
// type — and an arc runs from a query word's node to a key word's node, bowing up over the oval as
// high as the shell stands above its chord: the query's ten arcs are the ribs of a fan, and when every
// word asks, the ribs weave a dome, a cap five times as wide as it is tall, as the reference's is. The
// weights are the table's (`transformer-attention.js`): an arc is as thick and as bright as the
// weight, and the query's one long-range binding is the node's one `ember`. A word's attention to
// itself is no arc: it shows as the word's brightness. A value leaves its key on a pulse and lands on
// the next. Every state is a function of the instant.
//
// The work is in the weaving, as the reference's is: while the query is answered the model's six
// layers are run once, and each run is a run of light round the ring from the query, the words a shade
// brighter for it; when every word asks, the six run again in one wave. Nothing else stands in the
// frame. The device does not leave by itself: the camera rises past the dome (the slot's `rise`
// beat) and the next window's crossing flings it out of the frame (devices/column.js,
// systems/camera.js · crossing). The attention part is C23's, C25's and C40's.
import { CHANGE, FILM } from "/film/timing.js";
import { PIXEL } from "/film/systems/camera.js";
import { PALETTE } from "/film/systems/tokens.js";
import { ATTENTION } from "./transformer-attention.js";

// Layout, px of the device's frame.
const RING = 744; // the oval's half-width: the dome is wider than the frame, as the reference's is
const DEPTH = 260; // the oval's half-depth: shallow, so the row of nodes reads as one line from the camera's edge
const HEIGHT = 300; // the shell's crown above the oval's centre
const PHI = (12 * Math.PI) / 180; // where on the oval the query stands: its near side, a little right of its front
const SIZE = 24; // a word's size: a tick at its node, legible at a stand; the query's is the subtitle's
const QUERY_SIZE = 38;
const PAD = 22; // between the query's node and its word
const DROP = 26; // a word's baseline under its node
const SAMPLES = 28;
const DOTS = 200; // the row's dots round the oval, seventeen px apart: a dotted line, as the reference's is

// The beats, frames after the arrival pulse, each on the grid's sixteen.
const ASK = [1, 8]; // the query's arcs go out to every other word, from where the pulse struck
const ANSWER = [8, 16]; // the weights land and most arcs fall away
const VALUE_LEAVE = 16; // the query's values leave their keys
const VALUE = 16; // a value's travel: it lands on the next pulse
const ALL_ASK = [14, 36]; // every other word asks in its turn, the first word first: the shell weaves across the row
const RESOLVE = 14; // frames from a word's question to its answer
const RING_FOR = 8;
const FAR = 3; // steps from the query a word must be for its link to read as long-range
const DRAW = [-12, -2]; // the ring is drawn round, from the query, through the crossing

// The read, `since` frames: RUN is when each of the model's six layers is passed while the query asks,
// the bottom layer first, and again as the weave goes round.
const RUN = [1, 3.6, 6.2, 8.8, 11.4, 14];

// The condensation: the dust is still until the window opens, gathers from its first frame, and a node
// lands LAND_EVERY frames after the node above it, so the sentence fills from its first word and is
// whole before the pulse.
const LAND_FROM = -8;
const LAND_EVERY = 0.6;
const DUST = 26; // particles to a node
const PASSERS = 28; // motes fixed in the air before the sentence, read only while the camera travels
const SHOW = [-17, 112]; // `since` between which the device is in the world: its window, the fling that follows, and no other

// How a weight is drawn. To its own question a word's arcs thin to what the model weights: below
// SHOWN — a thirty-second of all a query's heads give a key — the link falls away, and the few that
// stand are the sentence to be read. When every word asks the shell is whole: each pair's arc is held
// at no less than a floor of ink, so the weave has no holes, and is as bright as the weight.
const SHOWN = 0.25;
const alphaOf = (w) => clamp((w - SHOWN) / 0.45);
const weaveOf = (w) => 0.24 + 0.76 * clamp(w / 1.1) ** 0.7;
// The ember is held at five px whatever its weight: the node's one accent is the long-range link itself.
const widthOf = (a) => Math.max(a === HERO ? 5 : 0, 1.2 + 4.8 * (Math.min(a.w, 2) / 2) ** 0.7);
const ribOf = (w) => 1.1 + 2.3 * clamp(w / 2) ** 0.7;
const paperOf = (w) => 0.5 * clamp((w - 0.4) / 1.2);

const clamp = (v) => Math.min(Math.max(v, 0), 1);
const within = (p) => {
  const q = clamp(p);
  return q * q * (3 - 2 * q);
};
const ramp = (s, [from, to]) => within((s - from) / (to - from));
// A triangular pulse: nothing at `at`, full at `at + for / 2`, nothing at `at + for`.
const bump = (s, at, forFrames) =>
  Math.max(0, 1 - (2 * Math.abs(s - at - forFrames / 2)) / forFrames);
const frac = (v) => v - Math.floor(v);
const mix = (a, b, u) => a + (b - a) * u;

const { A, words, query } = ATTENTION;
const asks = words.map((_, i) => mix(ALL_ASK[0], ALL_ASK[1], i / (words.length - 1)));
const RESOLVED = asks[words.length - 1] + RESOLVE; // the frame the whole sentence has resolved
// The oval's centre stands so the query is the origin: a node is (sin θ, 0, cos θ) on the unit circle
// about it, carried to the oval's axes, and the shell above is the half-ellipsoid on the oval.
const CENTRE = [-RING * Math.sin(PHI), 0, -DEPTH * Math.cos(PHI)];
const angleOf = (i) => PHI + ((i - query) * 2 * Math.PI) / words.length;
const at = (i) => {
  const th = angleOf(i);
  return [CENTRE[0] + RING * Math.sin(th), 0, CENTRE[2] + DEPTH * Math.cos(th)];
};

// Every ordered pair of words. `w` is what the query's heads together give the key, `top` the most one
// head gives it; the query's strongest link to a word FAR or more steps away is the node's ember. A
// pair's `held` is what the model gives it in its better direction: the arc that stands for both.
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
for (const a of arcs) a.held = Math.max(a.w, arcs.find((b) => b.q === a.k && b.k === a.q).w);
const HERO = arcs
  .filter((a) => a.q === query && Math.abs(a.k - query) >= FAR)
  .reduce((best, a) => (a.top > best.top ? a : best));
const WIRE = 0;
const PAPER = 1;
const EMBER = 2;
const MOTE = 3;
const inkOf = (a) => (a === HERO ? EMBER : a.w >= 0.6 ? PAPER : WIRE);

// An arc is a bow in the upright plane on its chord, a quadratic from each node over a control twice
// the shell's height above the chord's middle — so its crown lies on the shell: the longest arcs are
// the dome's crown and the shortest the teeth along the row.
const PATHS = arcs.map((a) => {
  const from = at(a.q);
  const to = at(a.k);
  const mid = from.map((c, k) => (c + to[k]) / 2);
  const r = Math.hypot((mid[0] - CENTRE[0]) / RING, (mid[2] - CENTRE[2]) / DEPTH);
  return [from, [mid[0], 2 * HEIGHT * Math.sqrt(Math.max(0, 1 - r * r)), mid[2]], to];
});
const quad = (p, t) => {
  const u = 1 - t;
  return [0, 1, 2].map((c) => u * u * p[0][c] + 2 * u * t * p[1][c] + t * t * p[2][c]);
};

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
    const node = at(i);
    dust.push({
      i,
      land: LAND_FROM + LAND_EVERY * i + 1.6 * chance(),
      start: -0.5 + 3 * chance() - CHANGE.arrive,
      from: [Math.cos(around) * reach, node[1] + (chance() - 0.5) * 500, 400 + 2000 * chance()],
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

export function makeTransformer(THREE) {
  const px = (n) => n * PIXEL;
  const object = new THREE.Group();
  const assembly = new THREE.Group();
  object.add(assembly);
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
    const points = Array.from({ length: ring }, (_, i) => quad(path, i / (ring - 1)));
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
  arcPass(3.4, 0.1, THREE.AdditiveBlending, 1);
  arcPass(1, 1, THREE.NormalBlending, 2);

  // The ring: the sentence's own order, a line through the nodes, drawn round from the query through
  // the crossing behind the landing dust. A layer's pass is a run of light round it from the query;
  // the run is a vertex colour, rewritten each frame.
  const RIM = 96;
  const rim = new THREE.Line(
    new THREE.BufferGeometry()
      .setAttribute(
        "position",
        new THREE.Float32BufferAttribute(
          Array.from({ length: RIM }, (_, j) =>
            at(query + (j / RIM) * words.length).map(px),
          ).flat(),
          3,
        ),
      )
      .setAttribute("color", new THREE.BufferAttribute(new Float32Array(RIM * 3), 3)),
    new THREE.LineBasicMaterial({
      color: PALETTE.paper,
      vertexColors: true,
      transparent: true,
      opacity: 0.4,
    }),
  );
  rim.frustumCulled = false;
  rim.renderOrder = 0;
  assembly.add(rim);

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
  // A word is a tick centred under its node, in the picture; the query's stands left of its node,
  // clear of the head.
  const wordAt = (i, inkW) => (i === query ? [-PAD - inkW / 2, 0, 0] : [at(i)[0], -DROP, at(i)[2]]);
  const wordPlanes = words.map((word, i) => {
    const ink = bake(word, i === query ? QUERY_SIZE : SIZE);
    ink.draw(word);
    const mesh = sheet(ink);
    mesh.userData.inkW = ink.w;
    return mesh;
  });

  const values = arcs.filter((a) => a.w >= 0.25);
  const NODE = 0;
  const DISC = 1;
  const RING_SPRITE = 2;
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
  // The nodes and their rings go under the words; the dust over them, being nearer; light last. The
  // row's dots go under everything, on the oval itself.
  const flat = sprites(words.length * 2, THREE.NormalBlending, 3);
  const motes = sprites(dust.length * 2 + passers.length, THREE.NormalBlending, 5);
  const lit = sprites(values.length, THREE.AdditiveBlending, 6);
  const row = sprites(DOTS, THREE.NormalBlending, 0);

  // The frame a word's node blooms: the query's key as the weight lands, the query as its value lands,
  // every other word as its question goes out.
  const bloomAt = (i) => (i === HERO.k ? ANSWER[0] : i === query ? VALUE_LEAVE + VALUE : asks[i]);
  const landed = (i) => LAND_FROM + LAND_EVERY * i;
  // A run round the ring between two places over a beat: where the bright point is, or off the ring.
  const run = (s, from, to, t0, t1) =>
    s < t0 || s > t1 ? -1e4 : mix(from, to, (s - t0) / (t1 - t0));
  // Every pass the model makes, bottom to top: the query's read, then the weave's.
  const passes = [
    ...RUN.map((at) => [at + 1.5, at + 6.5]),
    ...RUN.map((_, j) => {
      const at = mix(ALL_ASK[0], ALL_ASK[1], j / (RUN.length - 1));
      return [at, at + 3];
    }),
  ];
  const ticks = [...RUN, ...passes.slice(RUN.length).map(([at]) => at)];

  // `since` is the frames after the arrival pulse; every state is a function of it alone.
  function play(since) {
    const s = since;
    object.visible = s > SHOW[0] && s < SHOW[1];
    if (!object.visible) return;

    rim.geometry.setDrawRange(
      0,
      Math.max(2, Math.round(2 + (RIM - 1) * clamp((s - DRAW[0]) / (DRAW[1] - DRAW[0])))),
    );
    // A pass's light on the oval at `u` of the way round from the query: a bright point, or none.
    const glowAt = (u) =>
      passes.reduce(
        (g, [t0, t1]) =>
          g + Math.exp(-((((u - run(s, 0, 1, t0, t1)) * RING * 2 * Math.PI) / 55) ** 2)),
        0,
      );
    const rimGlow = rim.geometry.attributes.color.array;
    for (let j = 0; j < RIM; j++)
      rimGlow.set(
        [1, 1, 1].map((c) => c * (1 + Math.min(2.4, 1.9 * glowAt(j / RIM)))),
        j * 3,
      );
    rim.geometry.attributes.color.needsUpdate = true;

    // The row reads as a dotted line, as the reference's does: a dot every seventeen px of the oval,
    // drawn round with the rim and taking each pass's light.
    const drawn = clamp((s - DRAW[0]) / (DRAW[1] - DRAW[0]));
    for (let j = 0; j < DOTS; j++) {
      const u = j / (DOTS - 1);
      put(
        row,
        j,
        at(query + u * words.length),
        3,
        u <= drawn ? 0.8 * (1 + Math.min(1.5, glowAt(u))) : 0,
        PAPER,
        NODE,
      );
    }
    row.sync();

    // The dust: each particle bows to one side of its path and is sunk into its node, a bright head on the
    // line it has swept. The passers are fixed in the air before the sentence and read only while the
    // camera travels: they skim the lens and are gone.
    motes.clear();
    dust.forEach((m, i) => {
      const gone = s - m.land;
      if (gone > 2) return;
      const node = at(m.i);
      const u = within((s - m.start) / (m.land - m.start));
      const place = [
        mix(m.from[0], node[0], u) + Math.sin(Math.PI * u) * m.bow,
        mix(m.from[1], node[1], u),
        mix(m.from[2], node[2], u),
      ];
      const alpha = m.alpha * (1 - clamp(gone / 2));
      put(motes, 2 * i, place, m.size * 0.7, alpha * 0.55, MOTE, DISC);
      put(motes, 2 * i + 1, place, m.size, alpha, PAPER, DISC);
    });
    const travelling = s < 0 ? -s / CHANGE.arrive : 0;
    passers.forEach((m, i) => {
      if (travelling > 0)
        put(motes, dust.length * 2 + i, m.at, m.size, m.alpha * travelling, MOTE, DISC);
    });
    motes.sync();

    // The query's arcs go out to every word at once and thin to what the model weights; then every
    // other word asks in its turn and its arcs resolve the same way, so the shell weaves across the
    // row word by word: the ribs of the dome.
    arcs.forEach((a) => {
      const own = a.q === query;
      const ask = own ? ramp(s, ASK) : ramp(s, [asks[a.q], asks[a.q] + 5]);
      const answer = own ? ramp(s, ANSWER) : ramp(s, [asks[a.q] + 4, asks[a.q] + RESOLVE]);
      const stands = a.w === a.held; // a pair's better direction is the rib; the other underlights it
      arcStyle.set(a.index, {
        alpha: own
          ? mix(0.45 * ask, alphaOf(a.w), answer)
          : mix(0.2 * ask, weaveOf(a.held) * (stands ? 1 : 0.3), answer),
        paper: paperOf(own ? a.w : a.held) * answer,
        ember: a === HERO ? answer : 0,
        reveal: ask,
        width: own ? mix(1.6, widthOf(a), answer) : mix(1.2, ribOf(a.held), answer),
      });
    });
    arcStyle.flush();

    // Words: wiped out of their nodes as the dust fills them, solid ink, `smoke` at rest and `paper`
    // once lit — the query as it asks, its key as the weight lands, all of them once the sentence has
    // resolved, and every one a shade brighter as each layer is run.
    const allLit = ramp(s, [asks[words.length - 1] + 4, RESOLVED]);
    const tick = 0.35 * ticks.reduce((g, at) => g + bump(s, at + 1.5, 5), 0);
    wordPlanes.forEach((plane, i) => {
      const born = landed(i);
      const lit =
        tick +
        (i === query
          ? ramp(s, [ASK[0], ASK[0] + 4])
          : allLit +
            0.5 * bump(s, born, 4) +
            0.45 * bump(s, ASK[1], 6) +
            0.6 * ramp(s, [asks[i], asks[i] + 4]) + // a shade brighter as its question goes out
            (i === HERO.k ? ramp(s, ANSWER) : 0));
      const scale = i === query ? 1 + 0.12 * bump(s, VALUE_LEAVE + VALUE, RING_FOR) : 1;
      const { color, opacity, reveal } = plane.material.uniforms;
      color.value.copy(rest).lerp(inks.paper.value, Math.min(1, lit));
      opacity.value = 1;
      reveal.value = mix(-0.05, 1.05, ramp(s, [born, born + 3]));
      plane.scale.set(scale, scale, 1);
      plane.position.set(...wordAt(i, plane.userData.inkW).map(px));
    });

    // Nodes and bloom rings, on the ring: the row is the sentence's order, and reads bright from the
    // camera's edge, as the reference's does.
    flat.clear();
    words.forEach((_, i) => {
      const born = landed(i);
      const fills = ramp(s, [born, born + 2]);
      const node = at(i);
      put(
        flat,
        i,
        node,
        i === query ? 8 : 6,
        ((i === query ? 0.95 : 0.85) + 0.5 * bump(s, born, 5)) * fills,
        PAPER,
        NODE,
      );
      const age = (s - bloomAt(i)) / RING_FOR;
      put(
        flat,
        words.length + i,
        node,
        mix(14, i === query ? 110 : 96, within(age)),
        age > 0 && age < 1 ? 1 - within(age) : 0,
        i === query ? EMBER : PAPER,
        RING_SPRITE,
      );
    });
    flat.sync();

    // Values: the query's leave on the pulse after their weights land; once the sentence has resolved
    // a value runs on every standing arc, a pulse behind each other, so they all land together.
    lit.clear();
    values.forEach((a, i) => {
      let u = -1;
      if (a.q === query && s >= VALUE_LEAVE && s < VALUE_LEAVE + VALUE)
        u = (s - VALUE_LEAVE) / VALUE;
      if (s >= RESOLVED) u = frac((s - RESOLVED) / VALUE);
      if (u < 0) return;
      const edge = Math.min(1, u / 0.12, (1 - u) / 0.12);
      put(lit, i, quad(PATHS[a.index], 1 - u), 10 + 14 * clamp(a.w / 1.2), edge, inkOf(a), DISC);
    });
    lit.sync();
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
  return {
    object,
    park: new THREE.Vector3(),
    play,
    // The shell's crown is what is held sharp; the row lies on the world's horizontal.
    sharp: new THREE.Vector3(...[CENTRE[0], HEIGHT * 0.4, CENTRE[2]].map(px)),
    flat: true,
  };
}
