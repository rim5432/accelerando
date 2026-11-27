// Transformer's device: a sentence as a column of words, and the attention a real Transformer gives it,
// drawn as arcs whose weight is their thickness (stage4/T2.1, second design). Authored in the station's
// frame (systems/camera.js): x across the picture, y up it, z toward the camera, the origin at the head's
// park — the node of the query word — and a length is in pixels of the film at the station's depth.
//
// It condenses, then it attends. Through the dash the sentence's dust gathers out of the air in front of
// the camera onto its eleven places, a word to a place and the first word first, and each word is wiped
// out of its node as the node fills; the head rides up the column and strikes the query's node on the
// arrival pulse, which is where the ember arc will end; then the verb begins. An arc runs from a query
// word's node to a key word's node, bowing left and toward the camera as far as its span. The weights are
// the table's (`transformer-attention.js`): an arc is drawn only where the model gave weight, as thick as
// the weight, and the query's one long-range binding is the node's one `ember`. A word's attention to
// itself is no arc: it shows as the word's brightness. A value leaves its key on a pulse and lands on the
// next. Every state is a function of the instant.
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
const TITLE = { text: "Attention Is All You Need", size: 38, x: -175, y: -400, tilt: -0.5 };

// The beats, frames after the arrival pulse, each on the grid's sixteen.
const ASK = [1, 8]; // the query's arcs go out to every other word, from where the head struck
const ANSWER = [8, 16]; // the weights land and most arcs fall away
const VALUE_LEAVE = 16; // the query's values leave their keys
const VALUE = 16; // a value's travel: it lands on the next pulse
const ALL_ASK = [48, 54]; // every word's arcs go out, in one frame
const ALL_ANSWER = [52, 64]; // the whole sentence resolves, and values run everywhere
const LEAVE = [84, 96];
const RING_FOR = 8;
const FAR = 3; // steps from the query a word must be for its link to read as long-range

// The condensation: the dust is still until the window opens, gathers from its first frame, and a node
// lands LAND_EVERY frames after the node above it, so the sentence fills from its first word down and is
// whole before the head strikes. A thing's streak is what it has swept in TRAIL_FOR frames — longer than
// the film's shutter, which is what lets the gathering be read as lines.
const LAND_FROM = -8;
const LAND_EVERY = 0.6;
const DUST = 26; // particles to a node
const TRAIL_FOR = 1.5;
const PASSERS = 28; // motes fixed in the air before the sentence, read only while the camera travels
const HEAD_FROM = [-420, -2300, 300]; // station px: the head rides up the column from below the frame
const HEAD_START = 0.12; // of its dash: the film's impulse — up to speed in a few frames, then even
// On the film, y down: the curve's tangent at the station, the head's direction at rest.
const TANGENT = [Math.cos((75.7 * Math.PI) / 180), -Math.sin((75.7 * Math.PI) / 180)];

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
const BEAM = 3;
const CORE = 4;
const MOTE = 5;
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
// The head's dash is the film's own (systems/journey.js): an impulse, up to speed within a few frames and
// at that speed onto the park.
const dash = (p) => {
  const q = clamp(p);
  const lag = HEAD_START * (1 - Math.exp(-q / HEAD_START));
  return (q - lag) / (1 - HEAD_START * (1 - Math.exp(-1 / HEAD_START)));
};
const headAt = (gap) => HEAD_FROM.map((c) => c * (1 - dash(gap)));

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

// A thing facing the film: a square, a disc or a ring of a half-width in px, or a capsule along `axis`
// (a direction on the film and a half-length) moved by `shift` px — a streak is the capsule between where
// a thing was and where it is, so it is drawn about the middle of that and shifted off its point.
const SPRITE_VERTEX = `
  attribute vec2 corner;
  attribute vec4 look;
  attribute vec4 axis;
  attribute vec2 shift;
  uniform vec2 frame;
  uniform vec3 wire;
  uniform vec3 paper;
  uniform vec3 ember;
  uniform vec3 beam;
  uniform vec3 core;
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
    if (look.z > 2.5) ink = beam;
    if (look.z > 3.5) ink = core;
    if (look.z > 4.5) ink = mote;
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
  // The inks: `wire` for a line, `paper` for what is lit, `ember` for the node's one accent, the beam's
  // own two for the head's stand-in, `dust` for the vapour the sentence condenses from.
  const inks = {
    wire: { value: new THREE.Color(PALETTE.wire) },
    paper: { value: new THREE.Color(PALETTE.paper) },
    ember: { value: new THREE.Color(PALETTE.ember) },
    beam: { value: new THREE.Color(PALETTE.beamPink) },
    core: { value: new THREE.Color(PALETTE.core) },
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
  // from the left: a word is wiped out of its node; the paper's title is decoded glyph by glyph with the
  // HUD's title, on a plane tilted toward the viewer under the sentence.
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
    mesh.position.set(px(TEXT_X + ink.w / 2), px(yAt(i)), 0);
    return mesh;
  });
  const titleInk = bake(TITLE.text, TITLE.size);
  const titlePlane = sheet(titleInk);
  titlePlane.position.set(px(TITLE.x), px(TITLE.y), 0);
  titlePlane.rotation.x = TITLE.tilt;
  let titleShown = -1;
  const decodeTitle = (decoded) => {
    const count = Math.max(0, decoded | 0);
    if (count === titleShown) return;
    titleShown = count;
    titleInk.draw(TITLE.text.slice(0, count));
  };

  const values = arcs.filter((a) => a.w >= 0.25);
  const NODE = 0;
  const DISC = 1;
  const RING = 2;
  const RIGHT = [1, 0];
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
  // The nodes, the rings and the head go under the words; the dust over them, being nearer; light last.
  const HEAD = words.length * 2;
  const IMPACT = HEAD + 1;
  const flat = sprites(IMPACT + 1, THREE.NormalBlending, 3);
  const motes = sprites(dust.length * 2 + passers.length, THREE.NormalBlending, 5);
  const lit = sprites(values.length + 2, THREE.AdditiveBlending, 6);
  const TRAIL = values.length;
  const GLOW = TRAIL + 1;

  const here = [0, 0];
  const there = [0, 0];
  const world = new THREE.Vector3();
  // A station-frame point on the film, through a camera's view-projection matrix.
  const film = (camera, point, out) => {
    world
      .set(point[0] * PIXEL, point[1] * PIXEL, point[2] * PIXEL)
      .applyMatrix4(object.matrixWorld)
      .applyMatrix4(camera);
    out[0] = ((world.x + 1) / 2) * FILM.width;
    out[1] = ((1 - world.y) / 2) * FILM.height;
    return out;
  };

  // The frame a word's node blooms: the query's key as the weight lands, the query as its value lands,
  // every other word as its question goes out.
  const bloomAt = (i) =>
    i === HERO.k ? ANSWER[0] : i === query ? VALUE_LEAVE + VALUE : ALL_ASK[0];
  const landed = (i) => LAND_FROM + LAND_EVERY * i;

  // `view` carries what the instant's camera gives: `at(tFilm)` the head's place on its dash and the
  // camera's view-projection at that instant. Without it nothing streaks and the head stands on its park.
  function play(since, view = {}) {
    const s = since;
    decodeTitle(view.decoded);
    object.updateMatrixWorld();
    const now = view.at?.(view.tFilm);
    const ago = now && view.at(view.tFilm - TRAIL_FOR / FILM.fps);
    // A thing at a point of the station frame: a shape of half-width `size`; given where it was TRAIL_FOR
    // frames ago, the capsule it has swept from there to here; else a capsule along `dir`, `length` long.
    const put = (
      set,
      i,
      point,
      size,
      alpha,
      ink,
      shape,
      was = null,
      dir = RIGHT,
      length = size,
    ) => {
      const moved = [0, 0];
      if (was && now) {
        film(now.camera, point, here);
        film(ago.camera, was, there);
        const dx = here[0] - there[0];
        const dy = here[1] - there[1];
        const run = Math.hypot(dx, dy);
        if (run > 0.5) {
          dir = [dx / run, dy / run];
          length = run / 2 + size;
          moved[0] = -dx / 2;
          moved[1] = -dy / 2;
        }
      }
      for (let j = 0; j < 4; j++) {
        const v = i * 4 + j;
        set.place.set([point[0] * PIXEL, point[1] * PIXEL, point[2] * PIXEL], v * 3);
        set.look.set([size, alpha, ink, shape], v * 4);
        set.axis.set([dir[0], -dir[1], Math.max(length, size), 0], v * 4);
        set.shift.set([moved[0], -moved[1]], v * 2);
      }
    };

    // The leave: the assembly stretches down after its lowest words and is gone by the window's end.
    const left = clamp((s - LEAVE[0]) / (LEAVE[1] - LEAVE[0]));
    const drop = left * left;
    assembly.scale.set(1, 1 + 2.4 * drop, 1);
    assembly.position.y = px(-1100 * drop);
    const fade = (1 - left) ** 1.5;
    for (const mesh of [arcUnder, arcLine, flat.mesh, motes.mesh, lit.mesh])
      mesh.material.uniforms.fade.value = fade;
    chain.material.opacity = 0.26 * fade;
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
      const at = (when) => {
        const u = within((when - m.start) / (m.land - m.start));
        return [
          mix(m.from[0], 0, u) + Math.sin(Math.PI * u) * m.bow,
          mix(m.from[1], yAt(m.i), u),
          mix(m.from[2], 0, u),
        ];
      };
      const alpha = m.alpha * (1 - clamp(gone / 2)) * fade;
      put(motes, 2 * i, at(s), m.size * 0.7, alpha * 0.55, MOTE, DISC, at(s - TRAIL_FOR));
      put(motes, 2 * i + 1, at(s), m.size, alpha, PAPER, DISC);
    });
    const travelling = s < 0 ? -s / CHANGE.arrive : 0;
    passers.forEach((m, i) => {
      if (travelling > 0)
        put(
          motes,
          dust.length * 2 + i,
          m.at,
          m.size,
          m.alpha * travelling * fade,
          MOTE,
          DISC,
          m.at,
        );
    });
    motes.sync();

    // The query's arcs go out to every word at once and thin to what the model weights; every other
    // word asks the same question in one frame and resolves the same way.
    const ask = ramp(s, ASK);
    const answer = ramp(s, ANSWER);
    const allAsk = ramp(s, ALL_ASK);
    const allAnswer = ramp(s, ALL_ANSWER);
    arcs.forEach((a) => {
      const own = a.q === query;
      arcStyle.set(a.index, {
        alpha: mix(own ? 0.45 * ask : 0.2 * allAsk, alphaOf(a.w), own ? answer : allAnswer),
        paper: paperOf(a.w) * (own ? answer : allAnswer),
        ember: a === HERO ? answer : 0,
        reveal: own ? ask : allAsk,
        width: own ? mix(1.6, widthOf(a), answer) : mix(1.2, widthOf(a), allAnswer),
      });
    });
    arcStyle.flush();

    // Words: wiped out of their nodes as the dust fills them, solid ink, `smoke` at rest and `paper`
    // once lit — the query as it asks, its key as the weight lands, all of them once the sentence has
    // resolved. Solid, so the sky does not read through a glyph.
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
      opacity.value = fade;
      reveal.value = mix(-0.05, 1.05, ramp(s, [born, born + 3])); // past the plane either way: the wipe's soft edge never eats a glyph
      plane.scale.set(scale, scale, 1);
    });
    titlePlane.material.uniforms.opacity.value = fade;

    // The head: the film's own capsule along the beam, a stand-in here for the beam's layer. Through the
    // dash it is turned along its travel with the beam-pink band behind it; at rest along the curve's
    // tangent on the query's node, which it covers. Its impact: a band of ember leaves the node.
    const head = headAt(now?.gap ?? 1);
    const struck = s >= 0 || Math.hypot(head[0], head[1]) < 40;
    flat.clear();
    words.forEach((_, i) => {
      const born = landed(i);
      const fills = ramp(s, [born, born + 2]);
      if (!(i === query && struck))
        put(
          flat,
          i,
          [0, yAt(i), 0],
          i === query ? 7 : 5,
          ((i === query ? 0.95 : 0.7) + 0.5 * bump(s, born, 5)) * fills * fade,
          i === query || allLit > 0 ? PAPER : WIRE,
          NODE,
        );
      const age = (s - bloomAt(i)) / RING_FOR;
      put(
        flat,
        words.length + i,
        [-26, yAt(i), 0],
        mix(14, i === query ? 110 : 96, within(age)),
        age > 0 && age < 1 ? (1 - within(age)) * fade : 0,
        i === query ? EMBER : PAPER,
        RING,
      );
    });
    const open = within(s / RING_FOR);
    const hit = s >= 0 && s < RING_FOR;
    put(
      flat,
      IMPACT,
      [0, 0, 0],
      mix(16, 120, open),
      hit ? (1 - open) * 0.8 * fade : 0,
      EMBER,
      RING,
    );
    const rushing = s < 0 && ago;
    put(flat, HEAD, head, 8, fade, CORE, DISC, rushing ? headAt(ago.gap) : null, TANGENT, 11);
    flat.sync();

    // Values: the query's leave on the pulse after their weights land; from ALL_ANSWER a value runs on
    // every standing arc, a pulse behind each other, so they all land together. Under them the head's
    // band and its glow.
    lit.clear();
    put(
      lit,
      TRAIL,
      head,
      9,
      (rushing ? 0.55 : 0) * fade,
      BEAM,
      DISC,
      rushing ? headAt(ago.gap) : null,
    );
    put(lit, GLOW, head, 44, 0.42 * fade, EMBER, DISC);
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
        edge * fade,
        inkOf(a),
        DISC,
      );
    });
    lit.sync();
  }

  play(-100);
  return { object, park: new THREE.Vector3(), offset: new THREE.Vector3(), play };
}
