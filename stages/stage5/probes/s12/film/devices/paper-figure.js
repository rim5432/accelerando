// Stage 5 · slot 12 · the beam-drawn plane figure. Clauses: stage5/A11 (Paper: flat ink on
// `void` — the problem's own construction: two circles, the line of centres, the chords, the
// two bisectors, the line AP, the altitudes; points A–P, one letter a point; the beam is the
// pen, the ink is `wire`), stage5/A12 (no surface, solid or token but the line and the head;
// the figure floats in the star field, the labels on the plane not the screen band), stage5/A13
// (the verb: the beam draws line by line, the points land as the figure resolves, the hold
// reads it, the figure enlarges and flies off up-left), stage5/A14 (ours stage the problem's
// own marks, all inside A–P; the reference's circle-name labels and the E flare are not
// carried over), stage5/A15 (the stance: a reader at a blackboard, frontal, one slow one-way
// drift, no roll), stage5/A16 (the line is the beauty; the problem, the marks' names beyond
// A–P and the verdict stay withheld).
//
// The figure is IMO 2025 P2's construction, set on a vertical line of centres: Omega (centre
// M, the smaller, lower) and Gamma (centre N, the larger, upper) meet at A and B; the line
// MN meets Omega at C (bottom) and Gamma at D (top), with C, M, N, D in that order; P is the
// circumcentre of ACD; line AP meets Omega again at E and Gamma again at F; H is the
// orthocentre of PMN. Every point is where its construction puts it — the layout is solved,
// not drawn by eye (stage5/design/space.md · Slot 12).
//
// The figure is authored in the station's frame: x across the picture, y up it, z toward
// the camera, the plane at z = 0; lengths are world units at the station's depth. `SCALE`
// seats the solved layout in the Slot 12 band; every station below is the solved coordinate.
//
// The pen starts at A on the window's first frame — the transition node is the drawing node —
// and the ink arrives in the problem's own construction order: A, Omega, Gamma, B, MN with C
// and D, the triangle ACD, the bisectors that put P, the line AP with E and F, the triangle
// PMN, the altitudes that put H. Nothing is carried from the frame before: the draw range of
// every stroke is a closed form of the absolute time `t`, and a seek draws the frame from its
// time alone.
//
// The head glow here is the probe's own stand-in: the beam's real head waits for the mount.
// What this module parks at point A is an ember dot with a soft glow, not the mounted beam.
//
// Stand-in: figure layout coordinates, beat anchors, star count and seed are stand-in numbers
// owed to the mount batch, stage5/T11.
import { PALETTE, rgba } from "/film/systems/tokens.js";
import { FILM } from "/film/timing.js";

const CIRCLE_SEGMENTS = 144;
const LINE_SEGMENTS = 32;
const STAR_COUNT = 180;
const STAR_SEED = 20250712;

// Beat boundaries on the committed 144-frame / 4.800 s window:
// A punch 0 … 0.7758, B hold 0.7758 … 4.1697, C exit 4.1697 … 4.8000.
const A_END = 0.7758;
const C_START = 4.1697;
const C_END = 4.8;

// The solved layout's seat in the station frame: the point bbox lands centred at the origin,
// at the width the Slot 12 band reads (space.md · Slot 12 · Extent).
const SCALE = 0.8;
const LABEL = 0.26; // a letter's height in world units, after SCALE

// The mount hands `play` the frames since the arrival pulse (systems/world.html ·
// changeAt); the device's own beat clock is seconds from the window's first frame.
const ARRIVE_FRAMES = 16;

// The solved construction, raw units: Omega r 2.0 at M, Gamma r 2.6 at N, MN 2.5.
// A/B are the circles' intersections, C/D the line of centres' cuts, P/E/F/H the derived
// points (space.md · Slot 12 · What stands). The numbers are the solver's, to three places.
const M = [0, 0];
const N = [0, 2.5];
const A = [-1.874, 0.698];
const B = [1.874, 0.698];
const C = [0, -2];
const D = [0, 5.1];
const P = [2.231, 1.55];
const E = [1.442, 1.386];
const F = [2.437, 1.593];
const H = [0.66, 1.55];

// The pen's order. `from` is a circle's angle at A (it starts where the last stroke left the
// pen); each stroke is drawn between `t0` and `t1`, and the head travels the gap before it.
const STROKES = [
  { id: "omega", kind: "circle", c: M, r: 2.0, from: 2.786, t0: 0.02, t1: 0.56, given: true },
  {
    id: "gamma",
    kind: "circle",
    c: N,
    r: 2.6,
    from: -2.375,
    dir: -1,
    t0: 0.56,
    t1: 1.1,
    given: true,
  },
  { id: "axis", kind: "line", a: C, b: D, t0: 1.14, t1: 1.4, given: true },
  { id: "ac", kind: "line", a: A, b: C, t0: 1.44, t1: 1.58 },
  { id: "ad", kind: "line", a: A, b: D, t0: 1.62, t1: 1.78 },
  { id: "bis-cd", kind: "line", a: [-1.3, 1.55], b: P, t0: 1.82, t1: 1.92 },
  { id: "bis-ac", kind: "line", a: M, b: P, t0: 1.96, t1: 2.06 },
  { id: "ap", kind: "line", a: A, b: F, t0: 2.12, t1: 2.42, given: true },
  { id: "pm", kind: "line", a: P, b: M, t0: 2.46, t1: 2.54 },
  { id: "pn", kind: "line", a: P, b: N, t0: 2.58, t1: 2.66 },
  { id: "alt-m", kind: "line", a: M, b: H, t0: 2.7, t1: 2.82 },
  // The circumcircle of △ACD — centre P, through A, C and D. Dashed: it is the line the proof
  // reads, not one the pen has to ink solid. It closes the figure after H lands, and it is the
  // circle that explains why P stands on the page at all.
  {
    id: "circ-acd",
    kind: "circle",
    c: P,
    r: Math.hypot(A[0] - P[0], A[1] - P[1]),
    from: 3.346,
    t0: 2.86,
    t1: 3.16,
    dashed: true,
  },
];

// Stations: [letter, x, y, label dx, label dy, land]. The dot lands when its construction
// resolves; the letter follows a beat after it (A is the seed and lands with the window).
const STATIONS = [
  ["A", -1.874, 0.698, -0.24, -0.12, -0.3],
  ["B", 1.874, 0.698, 0.22, -0.12, 1.12],
  ["C", 0, -2, 0.02, -0.26, 1.14],
  ["D", 0, 5.1, 0.02, 0.26, 1.4],
  ["E", 1.442, 1.386, -0.06, 0.2, 2.35],
  ["F", 2.437, 1.593, 0.1, -0.24, 2.42],
  ["H", 0.66, 1.55, -0.16, 0.22, 2.84],
  ["M", 0, 0, -0.22, -0.02, 0.56],
  ["N", 0, 2.5, 0.2, 0.02, 1.1],
  ["P", 2.231, 1.55, 0.02, 0.24, 2.4],
];

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
const smooth = (p) => {
  const q = clamp01(p);
  return q * q * (3 - 2 * q);
};

// The ink is a ribbon, not a one-pixel line: a stroke is a strip of quads on the plane, `width`
// world units wide and easing to `TAPER` of it by its end (a hand letting off as it finishes).
// The pen still reveals it a quad at a time — the draw range is a prefix of the strip — and the
// width is what gives the plate its body, the plane's own perspective doing the rest.
const TAPER = 0.84;

function ribbonGeometry(THREE, pts, width) {
  const positions = [];
  const indices = [];
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const q = n > 1 ? i / (n - 1) : 0;
    const [x, y] = pts[i];
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(n - 1, i + 1)];
    let tx = b[0] - a[0];
    let ty = b[1] - a[1];
    const len = Math.hypot(tx, ty) || 1;
    tx /= len;
    ty /= len;
    const h = 0.5 * width * (1 - (1 - TAPER) * q);
    positions.push(x - ty * h, y + tx * h, 0.002);
    positions.push(x + ty * h, y - tx * h, 0.002);
  }
  for (let i = 0; i < n - 1; i++) {
    const v = 2 * i;
    indices.push(v, v + 1, v + 2, v + 1, v + 3, v + 2);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  return geo;
}

function circlePoints(c, r, from, dir = 1) {
  const pts = [];
  for (let i = 0; i <= CIRCLE_SEGMENTS; i++) {
    const a = from + dir * (i / CIRCLE_SEGMENTS) * Math.PI * 2;
    pts.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]);
  }
  return pts;
}

function linePoints(a, b) {
  const pts = [];
  for (let i = 0; i <= LINE_SEGMENTS; i++) {
    const q = i / LINE_SEGMENTS;
    pts.push([a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]);
  }
  return pts;
}

// A dashed circle: `DASHES` short quads of `DUTY` of each step, so the pen reveals it a dash at
// a time and the ring keeps the ribbon's width.
const DASHES = 72;
const DUTY = 0.52;
function dashedCircleGeometry(THREE, c, r, from, dir = 1, width = 0.03) {
  const positions = [];
  const indices = [];
  const step = (Math.PI * 2) / DASHES;
  const h = 0.5 * width;
  for (let i = 0; i < DASHES; i++) {
    const a0 = from + dir * i * step;
    const a1 = a0 + dir * step * DUTY;
    const p0 = [c[0] + r * Math.cos(a0), c[1] + r * Math.sin(a0)];
    const p1 = [c[0] + r * Math.cos(a1), c[1] + r * Math.sin(a1)];
    const tx = p1[0] - p0[0];
    const ty = p1[1] - p0[1];
    const len = Math.hypot(tx, ty) || 1;
    const nx = (-ty / len) * h;
    const ny = (tx / len) * h;
    const v = positions.length / 3;
    positions.push(p0[0] - nx, p0[1] - ny, 0.002);
    positions.push(p0[0] + nx, p0[1] + ny, 0.002);
    positions.push(p1[0] - nx, p1[1] - ny, 0.002);
    positions.push(p1[0] + nx, p1[1] + ny, 0.002);
    indices.push(v, v + 1, v + 2, v + 1, v + 3, v + 2);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  return geo;
}

function labelTexture(THREE, letter) {
  const cv = document.createElement("canvas");
  cv.width = 128;
  cv.height = 128;
  const ctx = cv.getContext("2d");
  ctx.clearRect(0, 0, 128, 128);
  ctx.fillStyle = PALETTE.strand;
  ctx.font = "600 62px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(letter, 64, 68);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function glowTexture(THREE, color) {
  const cv = document.createElement("canvas");
  cv.width = 128;
  cv.height = 128;
  const ctx = cv.getContext("2d");
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
  g.addColorStop(0, rgba(color, 0.9));
  g.addColorStop(0.4, rgba(color, 0.32));
  g.addColorStop(1, rgba(color, 0));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makePaperFigure(THREE, { width = 1080, height = 1920 } = {}) {
  const object = new THREE.Group();
  // The figure rides out together on the exit; the star field stays behind.
  const figure = new THREE.Group();
  const frame = new THREE.Group();
  figure.add(frame);
  object.add(figure);

  // The seat: the raw solve's point bbox centre goes to the origin, at SCALE.
  const ox = -SCALE * ((A[0] + F[0]) / 2);
  const oy = -SCALE * ((C[1] + D[1]) / 2);
  frame.scale.setScalar(SCALE);
  frame.position.set(ox, oy, 0);

  // Two weights of the one ink (`wire`): the problem's given lines read brighter than the
  // construction that puts the derived points (stage5/A11: one ink, one face). The colour is
  // per vertex and starts `wire`; the pen writes its heat into it as each stroke is drawn, so
  // the line cools behind the ember (stage5/C56).
  const given = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const built = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    vertexColors: true,
    transparent: true,
    opacity: 0.6,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const dotMat = new THREE.MeshBasicMaterial({ color: PALETTE.dust });

  // Widths in world units at the stand: the given ink ~6 px on the film, the construction's
  // ~4.5 — a chalk line's body, not a hairline.
  const W_GIVEN = 0.042;
  const W_BUILT = 0.031;

  const elements = [];
  for (const stroke of STROKES) {
    const width = stroke.given ? W_GIVEN : W_BUILT;
    const geometry =
      stroke.kind === "circle"
        ? stroke.dashed
          ? dashedCircleGeometry(THREE, stroke.c, stroke.r, stroke.from, stroke.dir ?? 1, width)
          : ribbonGeometry(
              THREE,
              circlePoints(stroke.c, stroke.r, stroke.from, stroke.dir ?? 1),
              width,
            )
        : ribbonGeometry(THREE, linePoints(stroke.a, stroke.b), width);
    const line = new THREE.Mesh(geometry, stroke.given ? given : built);
    line.frustumCulled = false;
    line.geometry.setDrawRange(0, 0);
    // Every vertex carries the ink's colour, so the heat can be written along the stroke.
    const count = geometry.getAttribute("position").count;
    const colors = new Float32Array(count * 3);
    const ink = new THREE.Color(PALETTE.wire);
    for (let i = 0; i < count; i++) {
      colors[3 * i] = ink.r;
      colors[3 * i + 1] = ink.g;
      colors[3 * i + 2] = ink.b;
    }
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    frame.add(line);
    elements.push({
      ...stroke,
      line,
      // The vertices a step of the schedule owns: two per sample of a strip, four per dash.
      vps: stroke.dashed ? 4 : 2,
      segments:
        stroke.kind === "circle" ? (stroke.dashed ? DASHES : CIRCLE_SEGMENTS) : LINE_SEGMENTS,
    });
  }

  // Star field behind the ink: the void band behind the figure. Seeded
  // LCG, laid out once; the points do not move with the figure.
  let seed = STAR_SEED;
  const chance = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const starPos = new Float32Array(STAR_COUNT * 3);
  for (let k = 0; k < STAR_COUNT; k++) {
    starPos[3 * k] = (chance() - 0.5) * 14;
    starPos[3 * k + 1] = (chance() - 0.5) * 18;
    starPos[3 * k + 2] = -4 - chance() * 4;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({
      color: PALETTE.smoke,
      size: 0.088,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  stars.frustumCulled = false;
  object.add(stars);

  const stations = [];
  const dotGeo = new THREE.CircleGeometry(0.055, 20);
  for (const [letter, x, y, dx, dy, land] of STATIONS) {
    const dot = new THREE.Mesh(dotGeo, dotMat);
    dot.position.set(x, y, 0.04);
    dot.visible = false;
    frame.add(dot);

    const label = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: labelTexture(THREE, letter),
        transparent: true,
        opacity: 0,
        depthWrite: false,
      }),
    );
    label.position.set(x + dx, y + dy, 0.06);
    label.scale.setScalar(LABEL / SCALE);
    label.visible = false;
    frame.add(label);

    stations.push({ letter, x, y, land, dot, label });
  }

  // The head stand-in: an ember dot at point A with a soft glow. The mounted beam's
  // head replaces this at the mount; the glow is not the film's device head.
  const head = new THREE.Group();
  const headDot = new THREE.Mesh(
    new THREE.CircleGeometry(0.08, 20),
    new THREE.MeshBasicMaterial({ color: PALETTE.ember }),
  );
  const headGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture(THREE, PALETTE.ember),
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  headGlow.scale.setScalar(0.42);
  head.add(headDot, headGlow);
  head.position.set(A[0], A[1], 0.08);
  frame.add(head);

  // The head's spray: while the pen travels it throws a few sparks that die inside half a
  // second — the head's own material, not a second effect on top of it (stage5/C56). Each
  // spark is a closed form of the instant it was born, so the device stays a pure function of
  // the time and a re-render is frame-identical.
  const SPARKS = 380;
  const SPARK_SPAWN = 0.003; // s between births
  const SPARK_LIFE = 0.28;
  const SPARK_SPEED_MIN = 0.5; // world units a second the pen must carry to throw any
  const sparkPos = new Float32Array(SPARKS * 3);
  const sparkCol = new Float32Array(SPARKS * 3);
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3));
  sparkGeo.setAttribute("color", new THREE.BufferAttribute(sparkCol, 3));
  const sparks = new THREE.Points(
    sparkGeo,
    new THREE.PointsMaterial({
      color: 0xffffff,
      vertexColors: true,
      size: 0.088,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  sparks.frustumCulled = false;
  frame.add(sparks);

  // The pen: where the head is at a window-local second, from the stroke schedule alone.
  const pointOn = (stroke, p) => {
    if (stroke.kind === "circle") {
      const a = stroke.from + (stroke.dir ?? 1) * Math.PI * 2 * p;
      return [stroke.c[0] + stroke.r * Math.cos(a), stroke.c[1] + stroke.r * Math.sin(a)];
    }
    return [
      stroke.a[0] + (stroke.b[0] - stroke.a[0]) * p,
      stroke.a[1] + (stroke.b[1] - stroke.a[1]) * p,
    ];
  };
  const PEN = elements.map((el) => ({
    el,
    start: pointOn(el, 0),
    end: pointOn(el, 1),
  }));

  // Where the head is at `secs`: the active stroke's point, a smooth travel across the gap
  // before each stroke, and the return to A after the last one.
  function headAt(secs) {
    const RETURN = 0.28; // s back to A after the last stroke
    let prev = null;
    let next = null;
    for (const pen of PEN) {
      if (secs >= pen.el.t0 && secs <= pen.el.t1) {
        return pointOn(pen.el, (secs - pen.el.t0) / (pen.el.t1 - pen.el.t0));
      }
      if (secs < pen.el.t0 && next === null) next = pen;
      if (secs > pen.el.t1) prev = pen;
    }
    if (next === null) {
      // after the last stroke: back to A, then rest there
      const last = PEN[PEN.length - 1];
      const q = smooth((secs - last.el.t1) / RETURN);
      return [last.end[0] + (A[0] - last.end[0]) * q, last.end[1] + (A[1] - last.end[1]) * q];
    }
    if (prev === null) return [A[0], A[1]];
    const q = smooth((secs - prev.el.t1) / Math.max(next.el.t0 - prev.el.t1, 0.001));
    return [
      prev.end[0] + (next.start[0] - prev.end[0]) * q,
      prev.end[1] + (next.start[1] - prev.end[1]) * q,
    ];
  }

  // The pen's heat and its spray. `COOL` is the seconds a vertex takes to fall from the ember
  // back to `wire`; the spray's birth index is its whole clock — one birth every `SPARK_SPAWN`
  // — so nothing accumulates between frames and the picture is the same on every render.
  const COOL = 0.42; // s behind the pen that still reads as the ember
  const C_HOT = new THREE.Color(PALETTE.ember);
  const C_INK = new THREE.Color(PALETTE.wire);
  const hash = (i) => {
    let x = (i * 2654435761) >>> 0;
    x ^= x >>> 13;
    x = (x * 1274126177) >>> 0;
    return ((x >>> 8) & 0xffffff) / 0xffffff;
  };

  // The page's resonance (stage5/C58): once the last stroke closes the figure is quiet, then
  // it rings — every vertex of every stroke takes the ember at once, two swells, and cools
  // back to the page's own ink before the exit takes the page. Uniform on purpose: a wave
  // travelling from A would read as another stroke being drawn, and the ring is the figure
  // answering as one body.
  // Two swells, timed inside the hold: the last stroke closes at 3.16 and the exit takes the
  // page at 4.17, so the ring has to be cold before the page leaves or the cut carries a red
  // sheet. `RES_T` is the whole envelope — the first swell carries the flash, the second is
  // the resonance dying.
  const RES_T = [
    { at: 3.26, rise: 0.13, hold: 0.1, fall: 0.26, amp: 1 },
    { at: 3.7, rise: 0.09, hold: 0.06, fall: 0.2, amp: 0.6 },
  ];
  const RES_CAP = 0.97;

  function resonanceAt(secs) {
    let h = 0;
    for (const p of RES_T) {
      const t = secs - p.at;
      const end = p.rise + p.hold + p.fall;
      if (t <= 0 || t >= end) continue;
      const e =
        t < p.rise
          ? smooth(t / p.rise)
          : t < p.rise + p.hold
            ? 1
            : 1 - smooth((t - p.rise - p.hold) / p.fall);
      h = Math.max(h, p.amp * RES_CAP * e);
    }
    return h;
  }

  function inkAt(secs, res = 0) {
    for (const el of elements) {
      const attr = el.line.geometry.getAttribute("color");
      const span = el.t1 - el.t0;
      for (let vi = 0; vi < attr.count; vi++) {
        const idx = Math.min(el.segments - 1, Math.floor(vi / el.vps));
        const age = secs - (el.t0 + (idx / el.segments) * span);
        const cool = 1 - smooth(Math.min(1, Math.max(0, age / COOL)));
        const h = Math.max(res, cool);
        // The freshest ink and the ring's crest go white-hot before they settle.
        const lift = Math.max(0, h - 0.72) / 0.28;
        attr.setXYZ(
          vi,
          Math.min(1, C_INK.r + (C_HOT.r - C_INK.r) * h + lift * 0.05),
          Math.min(1, C_INK.g + (C_HOT.g - C_INK.g) * h + lift * 0.1),
          Math.min(1, C_INK.b + (C_HOT.b - C_INK.b) * h + lift * 0.09),
        );
      }
      attr.needsUpdate = true;
    }
  }

  // A spark is born at the pen, thrown behind it and a little aside, and burns out inside
  // `SPARK_LIFE`. A parked pen throws nothing: the gate is the pen's own speed at the birth.
  function sparkAt(secs) {
    const pos = sparkGeo.getAttribute("position");
    const col = sparkGeo.getAttribute("color");
    const newest = Math.floor(secs / SPARK_SPAWN);
    for (let j = 0; j < SPARKS; j++) {
      const birth = (newest - j) * SPARK_SPAWN;
      const age = secs - birth;
      let lit = age >= 0 && age <= SPARK_LIFE;
      if (lit) {
        const p = headAt(birth);
        const q = headAt(birth - 0.04);
        const dx = p[0] - q[0];
        const dy = p[1] - q[1];
        const len = Math.hypot(dx, dy);
        lit = len / 0.04 >= SPARK_SPEED_MIN;
        if (lit) {
          const ux = dx / len;
          const uy = dy / len;
          const u = hash(newest - j);
          const v = hash((newest - j) * 31 + 7);
          const back = 0.3 + 0.62 * u;
          const side = (v - 0.5) * 1.5;
          pos.setXYZ(
            j,
            p[0] - ux * back * age - uy * side * age,
            p[1] - uy * back * age + ux * side * age - 0.3 * age * age,
            0.09,
          );
          const k = Math.min(1, (1 - age / SPARK_LIFE) * 1.5); // additive: black is the same as gone
          const core = Math.max(0, 1 - age / 0.16) * 0.9; // the birth flash, hotter than the ember
          col.setXYZ(
            j,
            Math.min(1, C_HOT.r * k + core),
            Math.min(1, C_HOT.g * k + core * 0.82),
            Math.min(1, C_HOT.b * k + core * 0.68),
          );
        }
      }
      if (!lit) {
        pos.setXYZ(j, A[0], A[1], -2);
        col.setXYZ(j, 0, 0, 0);
      }
    }
    pos.needsUpdate = true;
    col.needsUpdate = true;
  }

  // Station bbox in world units, for the hold-extent read against the band.
  const xs = stations.map((s) => s.x * SCALE + ox);
  const ys = stations.map((s) => s.y * SCALE + oy);
  const facts = {
    stations: stations.map((s) => ({ letter: s.letter, x: s.x * SCALE + ox, y: s.y * SCALE + oy })),
    bbox: {
      min: [Math.min(...xs), Math.min(...ys)],
      max: [Math.max(...xs), Math.max(...ys)],
    },
    targetExtent: { widthPct: 74.4, heightPct: 70.3 },
    referenceObjN: 914,
    stars: STAR_COUNT,
  };

  const count = {
    ink: STROKES.length,
    stations: STATIONS.length,
    labels: STATIONS.length,
    stars: STAR_COUNT,
  };

  // Pose the figure at a window-local time. Pure function of secs: the draw ranges, the
  // landings and the beat transform all read the time alone. `seg` names the beat for the
  // entrance settle and the exit flight.
  function pose(secs, seg = "B") {
    for (const el of elements) {
      const p = (secs - el.t0) / (el.t1 - el.t0);
      const k = p <= 0 ? -1 : Math.min(el.segments, Math.floor(clamp01(p) * el.segments));
      // The strip is indexed: six indices a quad, one quad a step of the schedule.
      el.line.geometry.setDrawRange(0, k < 0 ? 0 : 6 * Math.min(el.segments, k + 1));
    }
    const res = resonanceAt(secs);
    inkAt(secs, res);
    // The ring is the whole page: the construction's dim weight lifts with it, so the flash
    // reads as one sheet of ink and not as the given lines alone.
    given.opacity = 0.9 + 0.1 * res;
    built.opacity = 0.6 + 0.38 * res;

    for (const st of stations) {
      const dotP = smooth((secs - st.land) / 0.1);
      const labelP = smooth((secs - st.land - 0.08) / 0.16);
      st.dot.visible = dotP > 0;
      st.dot.scale.setScalar(0.5 + 0.5 * dotP);
      st.label.visible = labelP > 0;
      st.label.material.opacity = 0.85 * labelP;
    }

    const [hx, hy] = headAt(secs);
    head.position.set(hx, hy, 0.08);
    sparkAt(secs);

    // Entrance settle (beat A): the figure knocks in from a hair large, then rests at
    // the station framing. Exit (beat C): the figure enlarges and slides off up-left;
    // the stars do not follow. No roll (stage5/A15).
    if (seg === "A") {
      const q = smooth(secs / A_END);
      figure.scale.setScalar(1 + 0.05 * (1 - q));
      figure.position.set(0, 0, 0);
    } else if (seg === "C") {
      const q = smooth((secs - C_START) / (C_END - C_START));
      figure.scale.setScalar(1 + 0.3 * q);
      figure.position.set(-0.55 * q, 0.35 * q, 0);
    } else {
      figure.scale.setScalar(1);
      figure.position.set(0, 0, 0);
    }
  }

  // Mount contract (layers/world.html): `play(since, ride)` receives frames since the arrival
  // pulse and the head's ride offset, a number. A string second argument names the probe-style
  // call, where the first argument is already window-local seconds and the beat is named; the
  // beat otherwise defaults to the span the local second falls in. The ride offset is not read:
  // this device's pen is its own clock (the clamp above), not the head's travel.
  function play(since, rideOrBeat) {
    const beat = typeof rideOrBeat === "string" ? rideOrBeat : undefined;
    // Mounted, the film's own beam head is the one ember: the device's stand-in glow is the
    // probe's, and a second one beside the parked head reads as a second head.
    if (beat === undefined) head.visible = false;
    const secs = beat !== undefined ? since : (since + ARRIVE_FRAMES) / FILM.fps;
    const seg = beat ?? (secs < A_END ? "A" : secs > C_START ? "C" : "B");
    pose(secs, seg);
  }

  // The pen's world point at an instant, in frames since the arrival pulse — the mount lets the
  // beam's head draw with this device's pen (layers/world.html), so the ember travels the strokes
  // instead of waiting on A. Null once the leave starts: the head belongs to the transition then.
  function penAt(since) {
    // The travel is the rig's until the pulse: the pen must not pull the head off its dash before it
    // lands (the arrival is what the window's tail carries), so the pen starts on the arrival frame.
    if (since < 0) return null;
    const secs = (since + ARRIVE_FRAMES) / FILM.fps;
    if (secs > C_START) return null;
    head.updateWorldMatrix(true, false);
    return head.getWorldPosition(new THREE.Vector3());
  }

  // Mount contract (layers/world.html · six keys): `park` docks the head on station A;
  // `sharp` is the hold's focus point — that same station A; `flat` is true so the mount
  // seats the figure in the rig's world-axis deviceFrame, which is the frame the camera
  // path (`node.camera.path`) is written in. `soft` names no device-owned blur curve: the
  // window holds sharp, so depth-of-field stays off.
  const park = new THREE.Vector3(A[0] * SCALE + ox, A[1] * SCALE + oy, 0);
  const sharp = park.clone();

  return {
    object,
    figure,
    head,
    park,
    play,
    sharp,
    // The mount's own head takes this pen's point while the figure is drawn (C50).
    pen: penAt,
    flat: true,
    soft: undefined,
    count,
    facts,
    width,
    height,
  };
}
