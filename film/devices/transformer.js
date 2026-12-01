// Stage 4 · slot 6 · Transformer: the sentence's places, and the attention drawn over them
// (stage4/T2.1). Clauses: stage4/A6–A12. Authored flat, in the frame `world.html` · stand sets,
// the origin at the query word's node; a length is in film px at the station's depth.
// Every state is a function of the instant.
import { FILM } from "/film/timing.js";
import { PIXEL } from "/film/systems/camera.js";
import { PALETTE } from "/film/systems/tokens.js";
import {
  DISC,
  EMBER,
  MOTE,
  PAPER,
  RING as HOOP,
  SQUARE,
  WIRE,
  breathOf,
  inksOf,
  makeSprites,
  seeded,
  tailOf,
} from "/film/systems/sprites.js";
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
const SHOW = [-17, 112]; // `since` between which the device is in the world: its window, the fling that follows, and no other

// The return (C46). A node leaves its star RETURN frames before it lands and lands between the frame
// before the pulse and SEAT[1], the first word first; a row's dot hangs about its seat and lands
// between the half-frame before the pulse and ROW_LAND[1]. They land once the camera is still: the
// crossing's last pan smears whatever is seated under it. A node runs PAST px beyond its seat and is
// drawn back.
const RETURN = [9, 12];
const SEAT = [-1, 1.5];
const ROW_LAND = [-0.5, 2.5];
const PAST = 22;
const TAIL = 40; // px: the longest streak a thing in flight draws
// The air the arcs feed on: FEED stars about the shell, those within REACH px of its centre are
// taken from the frame their arc stands — the nearest first, and faster as the take spreads, the
// volume taken growing as the square of the time — the last of them FEED_FOR frames after.
const FEED = 720;
const REACH = 1250;
const FEED_FOR = 70;
const FEED_TRAVEL = [6, 11];
const FLARES = 64; // the swallowings drawn at once, beside the values' own places
const FLARE_FOR = 2;
// A47: when a word asks it takes STARS_A_WORD of the air's own stars to its strongest link; each
// crosses to that arc's crown over CROSS frames as a CROSS_HEAD px paper comet with a CROSS_TAIL px
// streak, and sits there while the arc stands — the compute travels, it does not vanish.
const STARS_A_WORD = 24; // stars one querying word takes from the air (A47)
const CROSS = 14; // frames the crossing to the crown takes (A47)
const CROSS_HEAD = 3; // px: the comet's lit head (A47)
const CROSS_TAIL = 18; // px: the streak the comet leaves behind (A47)
const CROWN = 0.5; // the crown on the arc's quadratic, its halfway point

// A56: as the query lands, three motes of the air cross the lens. Each is given a path across the
// frame and a depth of its own — `k` is the plane's distance against the mote's, so two is half the
// way to the lens and six is a sixth of it. Its px and its offset from the camera's axis both grow by
// k, and its place is solved back from the path, so the crossing is composed and not left to a
// straight line in depth. The near air parts round the read and never read as one sheet.
const NEAR_AIM = [-80, 134]; // the camera's axis, in the device's px, at the station's stand
const NEAR_MOTES = [
  { from: [20, 790], to: [1060, 900], k: [2.2, 6.5], leave: -1, for: 16, size: 1.6, alpha: 1.0 },
  { from: [1150, 1480], to: [-30, 1210], k: [3.0, 11.0], leave: 3, for: 11, size: 2.4, alpha: 0.95 },
  { from: [260, 560], to: [120, 1300], k: [2.0, 5.5], leave: 7, for: 15, size: 1.7, alpha: 0.9 },
];

// The read, `since` frames: RUN is when each of the model's six layers is passed while the query asks,
// the bottom layer first, and again as the weave goes round.
const RUN = [1, 3.6, 6.2, 8.8, 11.4, 14];

// How a weight is drawn. To its own question a word's arcs thin to what the model weights: below
// SHOWN — a thirty-second of all a query's heads give a key — the link falls away, and the few that
// stand are the sentence to be read. When every word asks the shell is whole: each pair's arc is held
// at no less than a floor of ink, so the weave has no holes, and is as bright as the weight.
const SHOWN = 0.25;
const alphaOf = (w) => clamp((w - SHOWN) / 0.45);
const weaveOf = (w) => 0.24 + 0.76 * clamp(w / 1.1) ** 0.7;
// The ember is held at five px whatever its weight: the node's one accent is the long-range link itself.
// An arc's half-width at the 1080 frame runs HALF by its weight, floor to crown, the weight read as
// thickness (A48, A7); the heaviest crown carries a BLOOM px wash of the arc's own ink, no second colour.
const HALF = [1, 6]; // px half-width at 1080, floor to crown by weight (A48, A7)
const BLOOM = [1, 2]; // px: extra ink at the heaviest crown, same ink (A48)
const widthOf = (a) => (a === HERO ? 5 : mix(HALF[0], HALF[1], (Math.min(a.w, 2) / 2) ** 0.7));
const ribOf = (w) => mix(HALF[0], HALF[1], clamp(w / 2) ** 0.7);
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
const mixAt = (a, b, u) => a.map((c, k) => mix(c, b[k], u));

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
const inkOf = (a) => (a === HERO ? EMBER : a.w >= 0.6 ? PAPER : WIRE);
// The heaviest pair is the crown that carries the bloom; its weight is the held weight of the pair.
const HEAVY = arcs.reduce((best, a) => (a.held > best.held ? a : best));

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
// The frame an arc has reached `part` of its length: it is drawn out from its query.
const reaches = (a, part) => (a.q === query ? mix(ASK[0], ASK[1], part) : asks[a.q] + 5 * part);

// The stars are seeded, so their places are the film's from the first frame and never chance's.
const chance = seeded(20170612); // the paper's
const between = ([low, high]) => low + (high - low) * chance();
// A star: where it hangs, how it reads, how it breathes — and, for one with a seat, when it leaves
// and lands.
const STAR = {
  room: [
    [-760, 610],
    [140, 980],
    [-420, 420],
  ], // px: the frame's air above the row
  size: [1.4, 2.6],
  alpha: [0.16, 0.45],
  rate: [0.55, 1.7],
};
const star = (from) => ({
  from,
  size: between(STAR.size),
  alpha: between(STAR.alpha),
  rate: between(STAR.rate),
  phase: chance(),
});
// A place in that air at least `least` px from `seat`.
const aloft = (seat, least) => {
  let from;
  for (let tries = 0; tries < 12; tries++) {
    from = STAR.room.map(between);
    if (Math.hypot(...from.map((c, k) => c - seat[k])) >= least) break;
  }
  return from;
};
const nodes = words.map((_, i) => {
  const land = mix(SEAT[0], SEAT[1], i / (words.length - 1));
  return { ...star(aloft(at(i), 240)), land, leave: land - between(RETURN) };
});
const SPREAD = [90, 110, 200]; // px: how loosely a row's dot hangs about its seat
const dots = Array.from({ length: DOTS }, (_, j) => {
  const seat = at(query + (j / (DOTS - 1)) * words.length);
  const land = mix(ROW_LAND[0], ROW_LAND[1], chance() ** 2);
  return {
    ...star(seat.map((c, k) => c + (chance() - 0.5) * SPREAD[k])),
    seat,
    land,
    leave: land - between(RETURN),
  };
});
const shell = [CENTRE[0], HEIGHT / 2, CENTRE[2]]; // the middle of the cap the arcs take the air about
const feed = Array.from({ length: FEED }, () => {
  const arc = arcs[Math.floor(chance() * arcs.length)];
  const part = between([0.12, 0.88]);
  const from = [
    CENTRE[0] + between([-1500, 1500]),
    between([-300, 1150]),
    CENTRE[2] + between([-1250, 1250]),
  ];
  const far = Math.hypot(...from.map((c, k) => c - shell[k]));
  const forFrames = between(FEED_TRAVEL);
  // One out of REACH is never taken: it is the air the shell does not reach.
  const arrive =
    far < REACH
      ? reaches(arc, part) + FEED_FOR * (far / REACH) ** 2 + 1.5 * chance() + forFrames
      : Infinity;
  return {
    ...star(from),
    arc,
    part,
    bow: (chance() - 0.5) * 160,
    for: forFrames,
    arrive,
    leave: arrive - forFrames,
  };
});
// A node's way home: in and out, and past its seat and back over the last third.
const homing = (m, seat, p) => {
  const far = seat.map((c, k) => c - m.from[k]);
  const past = (PAST * bump(p, 0.72, 0.28)) / Math.max(1, Math.hypot(...far));
  return far.map((c, k) => m.from[k] + c * (within(p) + past));
};
// A star's way into its arc: it hangs, then falls the faster the nearer it comes.
const falling = (m, u) =>
  mixAt(m.from, quad(PATHS[m.arc.index], m.part), u ** 3).map((c, k) =>
    k === 1 ? c + m.bow * Math.sin(Math.PI * u) : c,
  );
// The cohort: each querying word's stars, the air's own places, carried to its strongest link's crown.
const crownOf = (a) => quad(PATHS[a.index], CROWN);
const cross = [];
for (let q = 0; q < words.length; q++) {
  const link = arcs.filter((a) => a.q === q).reduce((b, a) => (a.w > b.w ? a : b));
  for (let n = 0; n < STARS_A_WORD; n++) {
    cross.push({
      ...star(aloft(at(q), 240)),
      arc: link,
      bow: (chance() - 0.5) * 160,
      leave: asks[q] + between([0, 2]),
      for: CROSS,
    });
  }
}
const crownAt = (m, u) =>
  mixAt(m.from, crownOf(m.arc), u ** 3).map((c, k) =>
    k === 1 ? c + m.bow * Math.sin(Math.PI * u) : c,
  );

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
    vAlpha = is.x * alphaMul;
    gl_Position = c;
  }`;
const FLAT_FRAGMENT = `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    gl_FragColor = vec4(vColor, vAlpha);
    #include <colorspace_fragment>
  }`;

export function makeTransformer(THREE) {
  const px = (n) => n * PIXEL;
  const object = new THREE.Group();
  const assembly = new THREE.Group();
  object.add(assembly);
  // The inks: `wire` for a line, `paper` for what is lit, `ember` for the node's one accent, `mote`
  // for the stars the sentence returns from and the arcs feed on. The device draws no beam head, trail
  // or impact stand-in.
  const inks = inksOf(THREE);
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
  // The stars hang under everything, on the sky's side of the dome; what returns or falls is in flight
  // over it; the nodes over the row; light last.
  const THINGS = nodes.length + dots.length + feed.length;
  const CROWD = cross.length;
  const stars = makeSprites(THREE, inks, THINGS + CROWD, THREE.NormalBlending, 0);
  const flies = makeSprites(THREE, inks, 3 * (THINGS + CROWD), THREE.AdditiveBlending, 5);
  const flat = makeSprites(THREE, inks, words.length * 2, THREE.NormalBlending, 3);
  const lit = makeSprites(THREE, inks, values.length + FLARES + 1, THREE.AdditiveBlending, 6);
  const near = makeSprites(
    THREE,
    inks,
    NEAR_MOTES.length * 2,
    THREE.AdditiveBlending,
    7,
    false,
    true,
  );
  assembly.add(stars.mesh, flies.mesh, flat.mesh, lit.mesh, near.mesh);

  // The frame a word's node blooms: the query's key as the weight lands, the query as its value lands,
  // every other word as its question goes out.
  const bloomAt = (i) => (i === HERO.k ? ANSWER[0] : i === query ? VALUE_LEAVE + VALUE : asks[i]);
  // A run round the row between two places over a beat: where the bright point is, or off the row.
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

  // `since` is the frames after the arrival pulse; every state is a function of it alone. The window
  // is gated on the assembly: the mount loop enters `play` only while the outer object is visible.
  function play(since) {
    const s = since;
    assembly.visible = s > SHOW[0] && s < SHOW[1];
    if (!assembly.visible) return;

    // A pass's light on the oval at `u` of the way round from the query: a bright point, or none.
    const glowAt = (u) =>
      passes.reduce(
        (g, [t0, t1]) =>
          g + Math.exp(-((((u - run(s, 0, 1, t0, t1)) * RING * 2 * Math.PI) / 55) ** 2)),
        0,
      );

    // The stars: each thing is a star until it returns, in flight while it does, and what it is
    // after — a node, a dot of the row, or gone into its arc. The device comes into its window as
    // sky, a breath at a time, and goes as it came.
    stars.clear();
    flies.clear();
    lit.clear();
    near.clear();
    const sky = ramp(s, [SHOW[0], SHOW[0] + 1]) * (1 - ramp(s, [SHOW[1] - 6, SHOW[1]]));
    const hung = (j, m) =>
      stars.put(j, m.from, m.size, m.alpha * sky * (0.35 + 0.65 * breathOf(m, s)), MOTE);
    // A thing in flight is a comet: the streak it has left, no longer than TAIL, its head alight and
    // a glow about it.
    const flight = (j, at, was, alpha) => {
      flies.streak(j, at, tailOf(at, was, TAIL), 2, alpha * sky, PAPER);
      flies.put(THINGS + j, at, 3.2, alpha * sky, PAPER);
      flies.put(2 * THINGS + j, at, 9, alpha * sky * 0.22, PAPER);
    };
    const point = (j, at, alpha) => {
      flies.put(j, at, 2.2, alpha * sky, PAPER);
      flies.put(2 * THINGS + j, at, 6, alpha * sky * 0.22, PAPER);
    };
    nodes.forEach((m, i) => {
      const p = (s - m.leave) / (m.land - m.leave);
      if (p < 0) hung(i, m);
      else if (p < 1)
        flight(
          i,
          homing(m, at(i), p),
          homing(m, at(i), Math.max(p - 0.06, 0)),
          mix(m.alpha, 0.95, within(p)),
        );
    });
    dots.forEach((m, j) => {
      const v = nodes.length + j;
      const p = (s - m.leave) / (m.land - m.leave);
      if (p < 0) hung(v, m);
      // A dot of the row goes home as a point of light: two hundred streaks at once would be a band.
      else if (p < 1) point(v, mixAt(m.from, m.seat, within(p)), 0.85);
      // The row reads as a dotted line, as the reference's does: a dot every seventeen px of the oval,
      // taking each pass's light.
      else
        stars.put(v, m.seat, 3, 0.8 * (1 + Math.min(1.5, glowAt(j / (DOTS - 1)))), PAPER, SQUARE);
    });
    feed.forEach((m, j) => {
      const v = nodes.length + dots.length + j;
      const u = (s - m.leave) / m.for;
      if (u < 0) hung(v, m);
      else if (u < 1) {
        const w = clamp(u - 0.3 / m.for);
        flight(v, falling(m, u), falling(m, w), mix(m.alpha, 0.95, u * u));
      } else if (s < m.arrive + FLARE_FOR) {
        const age = (s - m.arrive) / FLARE_FOR; // 0 to 1: the swallowing's flare
        lit.put(
          values.length + (j % FLARES),
          quad(PATHS[m.arc.index], m.part),
          2 + 6 * (1 - age),
          0.9 * (1 - age),
          inkOf(m.arc),
        );
      }
    });
    // The cohort's stars: hang in the air, cross to their crown over CROSS frames, then stay there
    // while the arc stands. Their flight slots sit after the feed's own three tiers.
    cross.forEach((m, j) => {
      const v = nodes.length + dots.length + feed.length + j;
      const u = (s - m.leave) / m.for;
      if (u < 0) hung(v, m);
      else {
        const head = crownAt(m, Math.min(u, 1));
        const was = crownAt(m, Math.max(u - 0.06, 0));
        const alpha = mix(m.alpha, 0.95, within(Math.min(u, 1)));
        if (u < 1) {
          flies.streak(
            3 * THINGS + j,
            head,
            tailOf(head, was, CROSS_TAIL),
            CROSS_HEAD,
            alpha * sky,
            PAPER,
          );
          flies.put(3 * THINGS + CROWD + j, head, CROSS_HEAD, alpha * sky, PAPER);
          flies.put(3 * THINGS + 2 * CROWD + j, head, 9, alpha * sky * 0.22, PAPER);
        } else {
          flies.put(3 * THINGS + CROWD + j, head, CROSS_HEAD, 0.85 * sky, PAPER);
        }
      }
    });
    // The near air (A56): three motes cross the lens as the query lands, each on a path of its own
    // and at a depth of its own — the film's only things in front of the arcs. Their place is solved
    // back from the path, so the px they take and the way they part from the axis are the same law.
    const nearAt = (m, v) => {
      const w = clamp(v);
      const k = mix(m.k[0], m.k[1], w ** 1.4);
      const e = w * w * (3 - 2 * w);
      const sx = mix(m.from[0], m.to[0], e);
      const sy = mix(m.from[1], m.to[1], e);
      return {
        k,
        f: 1 / k,
        p: [NEAR_AIM[0] + (sx - FILM.width / 2) / k, NEAR_AIM[1] - (sy - FILM.height / 2) / k, 0],
      };
    };
    NEAR_MOTES.forEach((m, j) => {
      const u = (s - m.leave) / m.for;
      if (u <= 0 || u >= 1) return;
      const head = nearAt(m, u);
      const was = nearAt(m, u - 0.5 / m.for);
      const fade = Math.min(1, u * 6, (1 - u) * 9) * sky;
      near.streak(2 * j, head.p, was.p, m.size, m.alpha * fade, PAPER, head.f);
      near.put(2 * j + 1, head.p, m.size * 4.6, m.alpha * 0.22 * fade, PAPER, DISC, head.f);
    });
    near.sync();
    stars.sync();
    flies.sync();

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

    // Words: wiped out of their nodes as the nodes fill, solid ink, `smoke` at rest and `paper` once
    // lit — the query as it asks, its key as the weight lands, all of them once the sentence has
    // resolved, and every one a shade brighter as each layer is run.
    const allLit = ramp(s, [asks[words.length - 1] + 4, RESOLVED]);
    const tick = 0.35 * ticks.reduce((g, at) => g + bump(s, at + 1.5, 5), 0);
    wordPlanes.forEach((plane, i) => {
      const born = nodes[i].land;
      const light =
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
      color.value.copy(rest).lerp(inks.paper.value, Math.min(1, light));
      opacity.value = 1;
      reveal.value = mix(-0.05, 1.05, ramp(s, [born, born + 3]));
      plane.scale.set(scale, scale, 1);
      plane.position.set(...wordAt(i, plane.userData.inkW).map(px));
    });

    // Nodes and bloom rings, on the row: the row is the sentence's order, and reads bright from the
    // camera's edge, as the reference's does. A node fills as its star lands, and the query's flares
    // once more on the pulse, under the head.
    flat.clear();
    words.forEach((_, i) => {
      const born = nodes[i].land;
      const fills = ramp(s, [born, born + 2]);
      const node = at(i);
      flat.put(
        i,
        node,
        i === query ? 8 : 6,
        ((i === query ? 0.95 : 0.85) +
          0.5 * bump(s, born, 5) +
          0.5 * (i === query ? bump(s, 0, 5) : 0)) *
          fills,
        PAPER,
      );
      const age = (s - bloomAt(i)) / RING_FOR;
      flat.put(
        words.length + i,
        node,
        mix(14, i === query ? 110 : 96, within(age)),
        age > 0 && age < 1 ? 1 - within(age) : 0,
        i === query ? EMBER : PAPER,
        HOOP,
      );
    });
    flat.sync();

    // Values: the query's leave on the pulse after their weights land; once the sentence has resolved
    // a value runs on every standing arc, a pulse behind each other, so they all land together.
    values.forEach((a, i) => {
      let u = -1;
      if (a.q === query && s >= VALUE_LEAVE && s < VALUE_LEAVE + VALUE)
        u = (s - VALUE_LEAVE) / VALUE;
      if (s >= RESOLVED) u = frac((s - RESOLVED) / VALUE);
      if (u < 0) return;
      const edge = Math.min(1, u / 0.12, (1 - u) / 0.12);
      lit.put(i, quad(PATHS[a.index], 1 - u), 10 + 14 * clamp(a.w / 1.2), edge, inkOf(a));
    });
    // The heaviest crown carries the bloom: BLOOM px of the arc's own ink, where that pair's answer
    // stands — a wash on the crown, no second colour (A48).
    const heavyAnswer =
      HEAVY.q === query ? ramp(s, ANSWER) : ramp(s, [asks[HEAVY.q] + 4, asks[HEAVY.q] + RESOLVE]);
    if (heavyAnswer > 0)
      lit.put(
        values.length + FLARES,
        crownOf(HEAVY),
        mix(BLOOM[0], BLOOM[1], clamp(HEAVY.held / 2)),
        0.5 * heavyAnswer,
        inkOf(HEAVY),
      );
    lit.sync();
  }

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
