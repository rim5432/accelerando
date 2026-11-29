// Stage 5 · slot 12 · the beam-drawn plane figure. Clauses: stage5/A11 (Paper: flat ink on
// `void` — circles, a diameter, chords, secants, points A–P as staging, one letter a point; the
// beam is the pen, the ink is `wire`), stage5/A12 (no surface, solid or token but the line and
// the head; the figure floats in the star field, the labels on the plane not the screen band),
// stage5/A13 (the verb: the beam draws line by line, the points land as the figure resolves, the
// hold reads it, the figure enlarges and flies off up-left), stage5/A14 (ours stage A–P; the
// reference's A–Γ labels and the E flare are not carried over), stage5/A15 (the stance: a reader
// at a blackboard, frontal, no glide, no roll), stage5/A16 (the line is the beauty; the problem,
// the marks' names beyond A–P and the verdict stay withheld).
//
// The figure is authored in the station's frame: x across the picture, y up it, z toward
// the camera, the plane at z = 0; lengths are world units at the station's depth.
//
// The set stands whole from the window's first frame: the ink is present at t = 0,
// no empty lead-in, no fade-up. The points and their letters land in the opening beat,
// each after its parent element resolves; the staged order is the beam's own pen order.
//
// Seek purity: every label's landing and the beat's own transform are closed
// forms of the absolute time `t`. The seed LCG lays out the star field once at build;
// nothing is carried from the frame before, and no clock or unseeded chance is read at
// play time. A seek draws the frame from its time alone.
//
// The head glow here is the probe's own stand-in: the beam's real head waits for the mount.
// What this module parks at point A is an ember dot with a soft glow, not the mounted beam.
//
// Stand-in: figure layout coordinates, beat anchors, star count and seed are stand-in numbers
// owed to the mount batch, stage5/T11.
import { PALETTE, rgba } from "/film/systems/tokens.js";
import { FILM } from "/film/timing.js";

const CIRCLE_SEGMENTS = 96;
const LINE_SEGMENTS = 24;
const STAR_COUNT = 180;
const STAR_SEED = 20250712;

// Beat boundaries on the committed 144-frame / 4.800 s window:
// A punch 0 … 0.7758, B hold 0.7758 … 4.1697, C exit 4.1697 … 4.8000.
const A_END = 0.7758;
const C_START = 4.1697;
const C_END = 4.8;

// Rest scale the figure holds through the B read; the geometry reads slightly short at
// zoom 1, so the rest sits a hair over 1.
const REST_SCALE = 1.05;

// The mount hands `play` the frames since the arrival pulse (systems/world.html ·
// changeAt); the device's own beat clock is seconds from the window's first frame.
// The arrival pulse sits ARRIVE_FRAMES into the window, so the window-local second is
// recovered from that offset.
const ARRIVE_FRAMES = 16;

// Circles: centre [x, y], radius. `t1` is the parent's completion beat, when its
// stations land; the ink itself stands whole from the first frame.
const CIRCLES = [
  { id: "outer", c: [0, 0.1], r: 3.3, t1: 0.48 },
  { id: "medium", c: [-0.55, 0.02], r: 1.45, t1: 0.6 },
  { id: "small", c: [1.12, 0.08], r: 0.62, t1: 0.76 },
];

// Chords and secants: endpoints [x, y]; `t1` the landing beat for their stations.
const LINES = [
  { id: "diameter", a: [0, 3.4], b: [0, -3.19], t1: 0.78 },
  { id: "chord-main", a: [-1.85, 0.02], b: [1.72, 0.08], t1: 0.92 },
  { id: "chord-side", a: [-1.2, 1.27], b: [0.88, 0.05], t1: 1.02 },
  { id: "secant", a: [-1.58, -2.4], b: [1.72, 1.89], t1: 1.18 },
];

// Stations: [letter, x, y, label dx, label dy, parent element id]. The parent's
// completion is when the point lands; the letter lands a beat after the dot.
const STATIONS = [
  ["A", -1.85, 0.02, -0.24, -0.02, "medium"],
  ["B", 1.61, -0.29, 0.2, -0.12, "small"],
  ["C", 0, -3.19, 0.0, -0.24, "outer"],
  ["D", 0, 3.4, 0.0, 0.24, "outer"],
  ["E", -0.55, 0.02, 0.18, 0.18, "medium"],
  ["F", 1.72, 0.08, 0.22, 0.1, "small"],
  ["G", -1.88, 1.78, -0.22, 0.16, "outer"],
  ["H", 0.52, 0.05, -0.22, 0.18, "chord-main"],
  ["I", -1.2, 1.27, -0.2, 0.16, "medium"],
  ["J", -1.68, -1.85, -0.2, -0.16, "outer"],
  ["K", -1.28, 0.02, -0.2, 0.2, "chord-main"],
  ["L", 0.88, 0.05, 0.18, -0.18, "chord-main"],
  ["M", -0.99, -1.32, -0.2, -0.18, "medium"],
  ["N", -0.18, 1.5, 0.18, 0.16, "outer"],
  ["O", 1.72, 1.89, 0.2, 0.14, "secant"],
  ["P", -1.58, -2.4, -0.2, -0.16, "secant"],
];

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
const smooth = (p) => {
  const q = clamp01(p);
  return q * q * (3 - 2 * q);
};

function circleGeometry(THREE, c, r) {
  const pts = [];
  for (let i = 0; i <= CIRCLE_SEGMENTS; i++) {
    const a = (i / CIRCLE_SEGMENTS) * Math.PI * 2;
    pts.push(new THREE.Vector3(c[0] + r * Math.cos(a), c[1] + r * Math.sin(a), 0));
  }
  return new THREE.BufferGeometry().setFromPoints(pts);
}

function lineGeometry(THREE, a, b) {
  const pts = [];
  for (let i = 0; i <= LINE_SEGMENTS; i++) {
    const q = i / LINE_SEGMENTS;
    pts.push(new THREE.Vector3(a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, 0));
  }
  return new THREE.BufferGeometry().setFromPoints(pts);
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
  object.add(figure);

  const inkMat = new THREE.LineBasicMaterial({
    color: PALETTE.wire,
    transparent: true,
    opacity: 0.85,
  });
  const dotMat = new THREE.MeshBasicMaterial({ color: PALETTE.dust });

  const elements = [];
  const byParent = {};

  for (const circle of CIRCLES) {
    const line = new THREE.Line(circleGeometry(THREE, circle.c, circle.r), inkMat);
    line.frustumCulled = false;
    figure.add(line);
    const el = { ...circle, kind: "circle", line, segments: CIRCLE_SEGMENTS };
    elements.push(el);
    byParent[circle.id] = el;
  }

  for (const lineDef of LINES) {
    const line = new THREE.Line(lineGeometry(THREE, lineDef.a, lineDef.b), inkMat);
    line.frustumCulled = false;
    figure.add(line);
    const el = { ...lineDef, kind: "line", line, segments: LINE_SEGMENTS };
    elements.push(el);
    byParent[lineDef.id] = el;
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
      size: 0.055,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  stars.frustumCulled = false;
  object.add(stars);

  const stations = [];
  const dotGeo = new THREE.CircleGeometry(0.06, 20);
  for (const [letter, x, y, dx, dy, parent] of STATIONS) {
    const dot = new THREE.Mesh(dotGeo, dotMat);
    dot.position.set(x, y, 0.04);
    dot.visible = false;
    figure.add(dot);

    const label = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: labelTexture(THREE, letter),
        transparent: true,
        opacity: 0,
        depthWrite: false,
      }),
    );
    label.position.set(x + dx, y + dy, 0.06);
    label.scale.setScalar(0.46);
    label.visible = false;
    figure.add(label);

    stations.push({ letter, x, y, parent, dot, label });
  }

  // The head stand-in: an ember dot at point A with a soft glow. The mounted beam's
  // head replaces this at the mount; the glow is not the film's device head.
  const head = new THREE.Group();
  const headDot = new THREE.Mesh(
    new THREE.CircleGeometry(0.1, 20),
    new THREE.MeshBasicMaterial({ color: PALETTE.ember }),
  );
  const headGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture(THREE, PALETTE.ember),
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  headGlow.scale.setScalar(0.7);
  head.add(headDot, headGlow);
  const first = STATIONS[0];
  head.position.set(first[1], first[2], 0.08);
  figure.add(head);

  // Station bbox in the frame's own units, for the hold-extent read against the band.
  const xs = STATIONS.map((s) => s[1]);
  const ys = STATIONS.map((s) => s[2]);
  const facts = {
    stations: STATIONS.map(([letter, x, y]) => ({ letter, x, y })),
    bbox: {
      min: [Math.min(...xs), Math.min(...ys)],
      max: [Math.max(...xs), Math.max(...ys)],
    },
    targetExtent: { widthPct: 74.4, heightPct: 70.3 },
    referenceObjN: 914,
    stars: STAR_COUNT,
  };

  const count = {
    ink: CIRCLES.length + LINES.length,
    stations: STATIONS.length,
    labels: STATIONS.length,
    stars: STAR_COUNT,
  };

  // Pose the figure at a window-local time. Pure function of secs: the label landings
  // and the beat transform all read the time alone. `seg` names the beat for the entrance
  // settle and the exit flight.
  function pose(secs, seg = "B") {
    for (const st of stations) {
      const parent = byParent[st.parent];
      const land = parent.t1;
      const dotP = smooth((secs - land) / 0.1);
      const labelP = smooth((secs - land - 0.06) / 0.16);
      st.dot.visible = dotP > 0;
      st.dot.scale.setScalar(0.5 + 0.5 * dotP);
      st.label.visible = labelP > 0;
      st.label.material.opacity = 0.85 * labelP;
    }

    // Entrance settle (beat A): the figure knocks in from a hair large, then rests at
    // the station framing. Exit (beat C): the figure enlarges and slides off; the stars
    // do not follow. No roll, no slide across the labels (stage5/A15).
    if (seg === "A") {
      const q = smooth(secs / A_END);
      figure.scale.setScalar(REST_SCALE + 0.05 * (1 - q));
      figure.position.set(0, 0, 0);
    } else if (seg === "C") {
      const q = smooth((secs - C_START) / (C_END - C_START));
      figure.scale.setScalar(REST_SCALE * (1 + 0.15 * q));
      figure.position.set(-0.6 * q, 0, 0);
    } else {
      figure.scale.setScalar(REST_SCALE);
      figure.position.set(0, 0, 0);
    }
  }

  // Mount contract (layers/world.html): `play(since)` receives frames since the arrival
  // pulse. A second argument names the probe-style call, where the first argument is
  // already window-local seconds; the beat defaults to the span the local second falls in.
  function play(since, beat) {
    const secs = beat !== undefined ? since : (since + ARRIVE_FRAMES) / FILM.fps;
    const seg = beat ?? (secs < A_END ? "A" : secs > C_START ? "C" : "B");
    pose(secs, seg);
  }

  // Mount contract (layers/world.html · six keys): `park` docks the head on station A;
  // `sharp` is the hold's focus point — that same station A; `flat` is true so the mount
  // seats the figure in the rig's world-axis deviceFrame, which is the frame the camera
  // path (`node.camera.path`) is written in. `soft` names no device-owned blur curve: the
  // window holds sharp, so depth-of-field stays off.
  const park = new THREE.Vector3(first[1], first[2], 0);
  const sharp = park.clone();

  return {
    object,
    figure,
    head,
    park,
    play,
    sharp,
    flat: true,
    soft: undefined,
    count,
    facts,
    width,
    height,
  };
}
