// Stage 5 · slot 18 · Navier–Stokes — the proof held at its weakest (stage5/A45–A50). One shot, four states handed
// off along the beam, with one beam line and one head through them (K16): an equation drawn as wire above the head,
// glyph by glyph along its strokes; its strokes breaking into dust; the dust gathering into a long loaf tilted up to
// the right; the loaf contracting onto the head into an orb that whitens and bursts radially; and the thinning field
// the film's island rises under as the camera is thrown back — the pixel island of slots 15–17, whole, from
// devices/one-world.js: there is no second terrain (world-seed.js). Nothing closes: no proof-complete line, no model
// label (A48).
//
// The equation is a drawn line, not type (frame.md · Palette: every drawn line that is not the beam is `wire`): a
// single-stroke math italic laid out along the beam, its strokes' own spans the dust's birthplaces, so the glyphs
// scatter into the very grains that drew them. The dust is square sprites in `dust`, additive and clamped, sized in
// pixels; the orb is `core`.
//
// An unwritten stroke, a grain not yet lit, writes no alpha either: its quad would otherwise stand opaque and black
// over the void's stars (film/layers/world.html · the shutter's target).
// Seek purity: every grain and streak is placed by its shader from the instant's uniforms alone (K8). The take-off,
// the contraction and the burst are staggered by seeded attributes laid out once at build; the drift is a closed form
// of the time. `play(since)` writes every uniform on every call, in any order. Every random value is seeded
// arithmetic on integers.
//
// The mount contract is film/layers/world.html: object, park, play, sharp, flat, soft, facts.
import { CHANGE, NODES } from "/film/timing.js";
import { PALETTE } from "/film/systems/tokens.js";

const NODE = NODES.find((n) => n.id === "s18");
const DOCK = NODE.f0 + CHANGE.arrive; // a window that takes no standard change opens on the synthesized one: the head parks here

// The beats, film frames. The head parks at the dock and the equation is written from there; it stands, brightens,
// breaks; the loaf drifts through the camera's sway; contracts; the orb whitens, bursts; the field thins as the camera
// is thrown back and the island rises under it (one-world.js · RETURN).
const BEAT = {
  write: DOCK,
  written: 2262,
  brighten: 2268,
  scatter: 2282,
  contract: 2336,
  whiten: 2352,
  burst: 2358,
  thin: 2368,
  gone: 2406,
};
const WRITE = 18; // frames the dust takes to leave the strokes
const CONTRACT = 20; // frames the cloud takes to draw onto the head
const BURST = 14; // frames of the burst

const TEXT = "ρ(∂u/∂t + (u·∇)u) = −∇p + μ∇²u"; // the momentum equation, its density and viscosity named
const EM = 0.31; // world units the em takes at the station: the line spans four fifths of the frame's width
const BASE = 1.04; // the baseline over the head's park
const HALF = 0.017; // the wire's half width, world units: six pixels at the station, a nib and not a hair
const LEAN = 0.2; // of the em: the italic's lean
const DUST = 60000; // grains: the strokes' length at a fixed density, to the budget
const STREAK_EVERY = 8; // a streak to a grain in eight: four washed the picture white
const LIGHT = 0.22; // a grain's light in the cloud: the loaf reads grey, and whitens as it draws onto itself
const WHITE = 6; // frames the orb's white disc takes to cover its share of the picture, and to leave

// A single-stroke math italic in the em — the baseline at 0, the caps at 1, a tail to −0.3. A stroke is its
// corner and inflection points, x and y, joined by a curve; a glyph marked `straight` is ruled.
const GLYPHS = {
  ρ: {
    w: 0.6,
    strokes: [
      [0.08, 0.46, 0.2, 0.62, 0.38, 0.6, 0.5, 0.44, 0.46, 0.22, 0.3, 0.1, 0.14, 0.14, 0.08, 0.3],
      [0.1, 0.36, 0.1, 0.08, 0.06, -0.3],
    ],
  },
  "(": { w: 0.34, strokes: [[0.5, 1.08, 0.3, 0.85, 0.2, 0.55, 0.2, 0.25, 0.3, -0.05, 0.5, -0.28]] },
  ")": {
    w: 0.34,
    strokes: [[0.02, 1.08, 0.22, 0.85, 0.32, 0.55, 0.32, 0.25, 0.22, -0.05, 0.02, -0.28]],
  },
  "∂": {
    w: 0.66,
    strokes: [
      [0.04, 0.7, 0.24, 0.74, 0.42, 0.84, 0.5, 0.98, 0.54, 1.1],
      [
        0.46, 0.9, 0.3, 0.8, 0.14, 0.6, 0.08, 0.38, 0.18, 0.14, 0.38, 0.04, 0.56, 0.12, 0.62, 0.3,
        0.56, 0.56, 0.46, 0.9,
      ],
    ],
  },
  u: {
    w: 0.7,
    strokes: [
      [0.16, 0.6, 0.1, 0.3, 0.12, 0.08, 0.26, 0.02, 0.4, 0.1, 0.48, 0.3],
      [0.5, 0.6, 0.46, 0.22, 0.48, 0.06, 0.56, 0.02, 0.64, 0.08],
    ],
  },
  "/": { w: 0.46, straight: true, strokes: [[0.5, 1.02, 0, -0.24]] },
  t: {
    w: 0.5,
    strokes: [
      [0.3, 0.96, 0.24, 0.5, 0.22, 0.18, 0.26, 0.04, 0.36, 0.02, 0.46, 0.1],
      [0.08, 0.6, 0.46, 0.6],
    ],
  },
  "+": {
    w: 0.66,
    straight: true,
    strokes: [
      [0.12, 0.36, 0.54, 0.36],
      [0.33, 0.15, 0.33, 0.57],
    ],
  },
  "·": { w: 0.3, straight: true, strokes: [[0.13, 0.36, 0.15, 0.36]] },
  "∇": { w: 0.68, straight: true, strokes: [[0.04, 0.98, 0.64, 0.98, 0.34, 0.04, 0.04, 0.98]] },
  "=": {
    w: 0.66,
    straight: true,
    strokes: [
      [0.1, 0.26, 0.56, 0.26],
      [0.1, 0.46, 0.56, 0.46],
    ],
  },
  "−": { w: 0.58, straight: true, strokes: [[0.06, 0.36, 0.52, 0.36]] },
  p: {
    w: 0.6,
    strokes: [
      [0.24, 0.6, 0.16, -0.28],
      [0.2, 0.5, 0.32, 0.62, 0.46, 0.6, 0.54, 0.46, 0.5, 0.26, 0.36, 0.14, 0.2, 0.16],
    ],
  },
  μ: {
    w: 0.72,
    strokes: [
      [0.14, 0.6, 0.1, 0.3, 0.12, 0.08, 0.24, 0.02, 0.38, 0.12, 0.46, 0.3],
      [0.48, 0.6, 0.44, 0.24, 0.46, 0.06, 0.56, 0.02, 0.66, 0.1],
      [0.44, 0.5, 0.4, 0.1, 0.36, -0.3],
    ],
  },
  "²": { w: 0.4, strokes: [[0.06, 1.2, 0.18, 1.26, 0.3, 1.2, 0.32, 1.1, 0.08, 0.9, 0.36, 0.9]] },
};

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
const smoother = (v) => {
  const u = clamp01(v);
  return u * u * u * (u * (u * 6 - 15) + 10);
};

// A seeded LCG (stage0/film convention): the layout is reproducible from the seed, never from Math.random.
function seeded(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

// Catmull–Rom through a stroke's points, eight to a span.
function curve(points, straight) {
  if (straight || points.length === 2) return points;
  const out = [];
  for (let i = 0; i + 1 < points.length; i++) {
    const p0 = points[Math.max(i - 1, 0)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(i + 2, points.length - 1)];
    for (let k = 0; k < 8; k++) {
      const t = k / 8;
      out.push(
        [0, 1].map(
          (c) =>
            0.5 *
            (2 * p1[c] +
              (-p0[c] + p2[c]) * t +
              (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t * t +
              (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t * t * t),
        ),
      );
    }
  }
  out.push(points.at(-1));
  return out;
}
const lengthOf = (pts) => {
  const along = [0];
  for (let i = 1; i < pts.length; i++)
    along.push(along[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return along;
};

// The equation in the device's units, centred on the head's park and leaned as an italic: each glyph's strokes as
// polylines with their arc lengths, and each stroke's share of the glyph's writing order.
function layout() {
  const glyphs = [];
  let pen = 0;
  for (const char of TEXT) {
    if (char === " ") {
      pen += 0.1;
      continue;
    }
    const { w, straight, strokes } = GLYPHS[char];
    glyphs.push({
      char,
      at: pen,
      w,
      strokes: strokes.map((flat) => {
        const pts = [];
        for (let i = 0; i < flat.length; i += 2) pts.push([flat[i], flat[i + 1]]);
        return pts;
      }),
      straight,
    });
    pen += w + 0.06;
  }
  const span = pen - 0.06;
  return glyphs.map((glyph) => {
    const x0 = (glyph.at - span / 2) * EM;
    const pts = glyph.strokes.map((stroke) =>
      curve(stroke, glyph.straight).map(([x, y]) => [x0 + (x + LEAN * y) * EM, BASE + y * EM]),
    );
    const along = pts.map(lengthOf);
    const total = along.reduce((sum, a) => sum + a.at(-1), 0);
    let from = 0;
    const strokes = pts.map((p, i) => {
      const to = from + along[i].at(-1) / total;
      const stroke = { pts: p, along: along[i], from, to };
      from = to;
      return stroke;
    });
    return { ...glyph, strokes };
  });
}

const WIRE_VERTEX = /* glsl */ `
  attribute float aGlyph;
  attribute float aAlong;
  attribute float aSeed;
  uniform float uWritten;
  uniform float uScatter;
  varying float vAlpha;
  varying float vGlow;
  void main() {
    // written along its strokes: a span is on the paper once the writing order has passed it
    float on = clamp((uWritten - aGlyph - aAlong) * 40.0, 0.0, 1.0);
    // the break: each span leaves along its own way as the scatter comes, gone by its seed's turn
    float s = smoothstep(aSeed * 0.6, aSeed * 0.6 + 0.4, uScatter);
    vec3 way = vec3(aSeed - 0.5, 0.5 + fract(aSeed * 7.31), 0.5 - fract(aSeed * 3.17));
    gl_Position =
      projectionMatrix * modelViewMatrix * vec4(position + way * s * s * 0.9, 1.0);
    vAlpha = on * (1.0 - s);
    vGlow = 1.0 - s;
  }
`;
const WIRE_FRAGMENT = /* glsl */ `
  uniform vec3 uWire;
  uniform vec3 uCore;
  uniform float uGlow;
  varying float vAlpha;
  varying float vGlow;
  void main() {
    gl_FragColor = vec4(mix(uWire, uCore, uGlow) * (1.0 + 1.2 * uGlow) * vAlpha, vAlpha);
    #include <colorspace_fragment>
  }
`;

// The wire's geometry: every span of every stroke a quad of the wire's width, lengthened half a width at each end so
// the joints close; each vertex carries its glyph, its place in the glyph's writing order and the span's seed.
function wireOf(THREE, glyphs, seed) {
  const chance = seeded(seed);
  const position = [];
  const glyph = [];
  const along = [];
  const seeds = [];
  const index = [];
  const at = (x, y, g, a, s) => {
    position.push(x, y, 0.02);
    glyph.push(g);
    along.push(a);
    seeds.push(s);
  };
  glyphs.forEach((g, gi) => {
    g.strokes.forEach((stroke) => {
      const reach = stroke.along.at(-1);
      for (let i = 0; i + 1 < stroke.pts.length; i++) {
        const [ax, ay] = stroke.pts[i];
        const [bx, by] = stroke.pts[i + 1];
        const len = Math.hypot(bx - ax, by - ay);
        if (len < 1e-6) continue;
        const dx = ((bx - ax) / len) * HALF;
        const dy = ((by - ay) / len) * HALF;
        const share =
          stroke.from +
          ((stroke.to - stroke.from) * (stroke.along[i] + stroke.along[i + 1])) / 2 / reach;
        const seedv = chance();
        const first = position.length / 3;
        at(ax - dx - dy, ay - dy + dx, gi, share, seedv);
        at(ax - dx + dy, ay - dy - dx, gi, share, seedv);
        at(bx + dx - dy, by + dy + dx, gi, share, seedv);
        at(bx + dx + dy, by + dy - dx, gi, share, seedv);
        index.push(first, first + 1, first + 2, first + 1, first + 3, first + 2);
      }
    });
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute("aGlyph", new THREE.Float32BufferAttribute(glyph, 1));
  geometry.setAttribute("aAlong", new THREE.Float32BufferAttribute(along, 1));
  geometry.setAttribute("aSeed", new THREE.Float32BufferAttribute(seeds, 1));
  geometry.setIndex(index);
  return geometry;
}

// The dust's layout: a grain to every so much of the strokes' length, at even arc spacing with a jitter, each with its
// seed and the ray it will burst along — tilted to the picture's plane, so the burst reads as rays from the front.
function dustOf(glyphs, seed) {
  const chance = seeded(seed);
  const total = glyphs.reduce(
    (sum, g) => sum + g.strokes.reduce((s, stroke) => s + stroke.along.at(-1), 0),
    0,
  );
  const spot = [];
  const seeds = [];
  const ray = [];
  for (const g of glyphs)
    g.strokes.forEach((stroke) => {
      const reach = stroke.along.at(-1);
      const count = Math.round((reach * DUST) / total);
      let i = 0;
      for (let k = 0; k < count; k++) {
        const arc = ((k + chance()) / count) * reach;
        while (i + 2 < stroke.along.length && stroke.along[i + 1] < arc) i++;
        const t = (arc - stroke.along[i]) / Math.max(1e-9, stroke.along[i + 1] - stroke.along[i]);
        const [ax, ay] = stroke.pts[i];
        const [bx, by] = stroke.pts[i + 1];
        spot.push(
          ax + (bx - ax) * t + (chance() - 0.5) * 0.012,
          ay + (by - ay) * t + (chance() - 0.5) * 0.012,
          0.02 + (chance() - 0.5) * 0.012,
        );
        seeds.push(chance(), chance(), chance(), chance());
        const phi = chance() * 2 * Math.PI;
        const z = chance() - 0.5;
        const norm = Math.hypot(Math.cos(phi), Math.sin(phi), z);
        ray.push(Math.cos(phi) / norm, Math.sin(phi) / norm, z / norm);
      }
    });
  return { count: spot.length / 3, spot, seeds, ray };
}

// A grain's place through the states, from its birthplace on a stroke: the cloud it gathers into — two lobes of a loaf
// tilted up to the right, each grain's place in its lobe seeded, under three trains of a slow swirl —, the shell it
// draws onto about the head, and the ray it bursts along.
// The burst as closed forms, shared by the grains and their streaks: a grain's reach along its ray, its own clock
// (started within the burst's first two frames), and its place on that clock — the shell it drew onto, then an ease in
// and out, so the front is slow to leave the orb, fast across the picture and at rest where it ends. Half the grains
// reach less than four units and stay in the picture as the field the burst leaves.
const REACH = /* glsl */ `
  uniform float uBurst;
  float reachOf(float seed) { return mix(0.2, 10.0, pow(seed, 1.6)); }
  float shellOf(float seed) { return 0.1 + 0.25 * fract(seed * 9.17); }
  float burstOf(float seed) { return clamp((uBurst - 0.15 * seed) / (1.0 - 0.15 * seed), 0.0, 1.0); }
  float travelled(float b) { return b * b * b * (b * (b * 6.0 - 15.0) + 10.0); }
  float alongRay(float seed, float b) { return mix(shellOf(seed), reachOf(seed), travelled(b)); }
`;

// A grain's place through the states, from its birthplace on a stroke: the cloud it gathers into — two lobes of a loaf
// tilted up to the right, each grain's place in its lobe seeded, under three trains of a slow swirl —, and the ray it
// draws onto, on which the burst then carries it out.
const DUST_VERTEX = /* glsl */ `${REACH}
  const vec3 AXIS = vec3(0.770, 0.342, -0.539);
  const vec3 ACROSS = vec3(-0.342, 0.940, 0.0);
  const vec3 DEPTH = vec3(0.507, 0.184, 0.841);
  attribute vec4 aSeed;
  attribute vec3 aRay;
  uniform float uScatter;
  uniform float uContract;
  uniform float uThin;
  uniform float uWhite;
  uniform float uTime;
  uniform float uSize;
  varying float vLight;
  float smoother(float v) {
    float u = clamp(v, 0.0, 1.0);
    return u * u * u * (u * (u * 6.0 - 15.0) + 10.0);
  }
  void main() {
    float wait = 0.45 * aSeed.w;
    float e = smoother((uScatter - wait) / (1.0 - wait));
    // the loaf: a pill tilted twenty degrees up to the right and turned thirty-five into the depth — so a sideways
    // camera swings its near end against its far one —, a core to each lobe along its axis, its section closing at the ends
    float side = step(0.5, aSeed.x) * 2.0 - 1.0;
    float s = clamp(0.5 + (fract(aSeed.y * 5.53) - fract(aSeed.z * 3.71)) * 1.1, -1.0, 1.0) * side;
    float taper = sqrt(max(1.0 - s * s, 0.0));
    float phi = 6.2831853 * fract(aSeed.x * 13.17);
    float rho = sqrt(fract(aSeed.y * 9.17));
    vec3 home = vec3(0.0, 0.95, 0.0) + AXIS * (s * 2.5)
      + ACROSS * (cos(phi) * rho * (0.15 + 0.7 * taper))
      + DEPTH * (sin(phi) * rho * (0.15 + 0.85 * taper));
    float t = uTime;
    vec3 swirl = vec3(
      sin(home.y * 4.1 + t * 1.9 + aSeed.x * 6.2831853),
      0.7 * sin(home.x * 3.3 - t * 1.4 + aSeed.z * 6.2831853),
      sin(home.x * 5.2 + home.z * 3.7 + t * 2.3 + aSeed.y * 6.2831853)
    ) * (0.16 + 0.08 * aSeed.w);
    vec3 p = mix(position, home + swirl, e);
    p += vec3(0.5 * (aSeed.z - 0.5), 1.0, 0.4 * (aSeed.y - 0.5)) * e * (1.0 - e) * 3.0;
    float k = smoother((uContract - 0.35 * fract(aSeed.w * 3.7)) / 0.65);
    p = mix(p, aRay * alongRay(aSeed.y, burstOf(aSeed.x)), k);
    p.y -= 0.6 * uThin * uThin * (0.3 + aSeed.x);
    vLight = e * ${LIGHT} * (0.4 + 1.2 * aSeed.z) * (1.0 + 1.6 * uWhite) *
      (1.0 - clamp(uThin * (0.8 + 0.6 * aSeed.z), 0.0, 1.0));
    gl_PointSize = uSize;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;
const DUST_FRAGMENT = /* glsl */ `
  uniform vec3 uDust;
  uniform vec3 uCore;
  uniform float uWhite;
  varying float vLight;
  void main() {
    gl_FragColor = vec4(mix(uDust, uCore, uWhite) * vLight, clamp(vLight, 0.0, 1.0));
    #include <colorspace_fragment>
  }
`;

// The burst's streaks, one grain in eight: a line from where the grain was a moment ago to where it is, so the rays
// are long while the front is fast and short as it settles.
const STREAK_VERTEX = /* glsl */ `${REACH}
  attribute vec3 aRay;
  attribute vec4 aSeed;
  attribute float aTip;
  varying float vLight;
  void main() {
    float b = burstOf(aSeed.x);
    gl_Position = projectionMatrix * modelViewMatrix *
      vec4(aRay * mix(alongRay(aSeed.y, max(b - 0.09, 0.0)), alongRay(aSeed.y, b), aTip), 1.0);
    vLight = smoothstep(0.0, 0.1, uBurst) * (1.0 - smoothstep(0.5, 0.95, b)) * (0.25 + 0.6 * aSeed.z);
  }
`;
const STREAK_FRAGMENT = /* glsl */ `
  uniform vec3 uCore;
  varying float vLight;
  void main() {
    gl_FragColor = vec4(uCore * vLight, clamp(vLight, 0.0, 1.0));
    #include <colorspace_fragment>
  }
`;

// A soft disc on a canvas: the orb's ball and its glow, `core` at the middle out to nothing.
function halo(THREE, stops) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d");
  const glow = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [at, alpha] of stops) glow.addColorStop(at, `rgba(255, 241, 238, ${alpha})`);
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function makeEquationFlow(THREE) {
  const object = new THREE.Group();
  const glyphs = layout();
  const dust = dustOf(glyphs, 2208);

  const wire = new THREE.Mesh(
    wireOf(THREE, glyphs, 2218),
    new THREE.ShaderMaterial({
      uniforms: {
        uWritten: { value: 0 },
        uScatter: { value: 0 },
        uGlow: { value: 0 },
        uWire: { value: new THREE.Color(PALETTE.wire) },
        uCore: { value: new THREE.Color(PALETTE.core) },
      },
      vertexShader: WIRE_VERTEX,
      fragmentShader: WIRE_FRAGMENT,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  wire.frustumCulled = false;

  const grain = {
    uScatter: { value: 0 },
    uContract: { value: 0 },
    uBurst: { value: 0 },
    uThin: { value: 0 },
    uWhite: { value: 0 },
    uTime: { value: 0 },
    uSize: { value: 3.2 }, // px: a grain reads at every zoom
    uDust: { value: new THREE.Color(PALETTE.dust) },
    uCore: { value: new THREE.Color(PALETTE.core) },
  };
  const points = new THREE.Points(
    new THREE.BufferGeometry()
      .setAttribute("position", new THREE.Float32BufferAttribute(dust.spot, 3))
      .setAttribute("aSeed", new THREE.Float32BufferAttribute(dust.seeds, 4))
      .setAttribute("aRay", new THREE.Float32BufferAttribute(dust.ray, 3)),
    new THREE.ShaderMaterial({
      uniforms: grain,
      vertexShader: DUST_VERTEX,
      fragmentShader: DUST_FRAGMENT,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  points.frustumCulled = false;

  // The streaks share the grains' rays and seeds, two vertices to a grain: its tail and its head.
  const ray = [];
  const seed = [];
  const tip = [];
  for (let i = 0; i < dust.count; i += STREAK_EVERY)
    for (const end of [0, 1]) {
      ray.push(...dust.ray.slice(i * 3, i * 3 + 3));
      seed.push(...dust.seeds.slice(i * 4, i * 4 + 4));
      tip.push(end);
    }
  const streaks = new THREE.LineSegments(
    new THREE.BufferGeometry()
      .setAttribute(
        "position",
        new THREE.Float32BufferAttribute(
          new Float32Array(Math.ceil(dust.count / STREAK_EVERY) * 6),
          3,
        ),
      )
      .setAttribute("aRay", new THREE.Float32BufferAttribute(ray, 3))
      .setAttribute("aSeed", new THREE.Float32BufferAttribute(seed, 4))
      .setAttribute("aTip", new THREE.Float32BufferAttribute(tip, 1)),
    new THREE.ShaderMaterial({
      uniforms: { uBurst: grain.uBurst, uCore: grain.uCore },
      vertexShader: STREAK_VERTEX,
      fragmentShader: STREAK_FRAGMENT,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  streaks.frustumCulled = false;

  const ball = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: halo(THREE, [
        [0, 1],
        [0.7, 1],
        [0.86, 0.5],
        [1, 0],
      ]),
      transparent: true,
      depthWrite: false,
    }),
  );
  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: halo(THREE, [
        [0, 1],
        [0.25, 0.55],
        [0.6, 0.12],
        [1, 0],
      ]),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );

  object.add(glow, ball, points, streaks, wire);

  function play(since) {
    const frame = since + DOCK;
    const over = (from, span) => clamp01((frame - from) / span);
    const c = smoother(over(BEAT.contract, CONTRACT));
    const w = over(BEAT.whiten, WHITE) * (1 - over(BEAT.burst, WHITE));
    const b = over(BEAT.burst, BURST);
    const scatter = smoother(over(BEAT.scatter, WRITE));
    wire.material.uniforms.uWritten.value =
      (glyphs.length * (frame - BEAT.write)) / (BEAT.written - BEAT.write);
    wire.material.uniforms.uScatter.value = scatter;
    wire.material.uniforms.uGlow.value = smoother(
      over(BEAT.brighten, BEAT.scatter - BEAT.brighten),
    );
    wire.visible = frame < BEAT.scatter + WRITE + 2;
    grain.uScatter.value = scatter;
    grain.uContract.value = c;
    grain.uWhite.value = w;
    grain.uBurst.value = b;
    grain.uThin.value = over(BEAT.thin, BEAT.gone - BEAT.thin);
    grain.uTime.value = (frame - NODE.f0) / 30;
    points.visible = frame >= BEAT.scatter && frame < BEAT.gone + 2;
    streaks.visible = frame >= BEAT.burst && frame < BEAT.burst + BURST + 2;
    // The orb: a ball grown out of the contraction, whitening to the burst, and collapsing with it.
    ball.visible = glow.visible = c > 0 && b < 1;
    const grown = c ** 0.7;
    ball.scale.setScalar(1.1 * grown * (1 + 5.6 * w) * (1 - b));
    glow.scale.setScalar((2.6 * grown + 3.4 * w) * (1 - 0.7 * b));
    glow.material.opacity = (0.75 + 0.25 * w) * (1 - b) ** 1.5;
  }

  return {
    object,
    park: new THREE.Vector3(),
    play,
    sharp: null,
    flat: true,
    soft: () => 0,
    facts: {
      glyphs: glyphs.length,
      grains: dust.count,
      beats: BEAT,
    },
  };
}
