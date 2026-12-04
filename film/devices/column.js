// Stage 4 · slot 7 · GPT-3: the spiral column (stage4/T3.1–T3.3). Clauses: stage4/A13–A18. Authored in
// the device's frame (`systems/camera.js` · deviceFrame), the origin at the head's park; a length is in
// film px at the park's depth. Every state is a function of the instant.
import { NODES } from "/film/timing.js";
import { PIXEL, kick } from "/film/systems/camera.js";
import {
  DISC,
  EMBER,
  PAPER,
  RING,
  inksOf,
  makeSprites,
  seeded,
  tailOf,
} from "/film/systems/sprites.js";

const SLOT = NODES.find((n) => n.id === "s07");
const [CLIMB, , FALL] = SLOT.camera.beats; // the head's climb, and its firing
const ARRIVE = SLOT.change.arrive;
const RUN = Math.hypot(CLIMB.headX, CLIMB.headY);
const LINE = [CLIMB.headX / RUN, CLIMB.headY / RUN]; // the trail's line through the park: the column's axis, straight
const SIDE = [LINE[1], -LINE[0]]; // across it, in the picture
const TAU = 2 * Math.PI;
const within = (p) => {
  const u = Math.min(Math.max(p, 0), 1);
  return u * u * (3 - 2 * u);
};
const clamp = (p) => Math.min(Math.max(p, 0), 1);
const SHOW = CLIMB.f0 - ARRIVE - 21; // window frame the column swirls in round the head from: its window's first
const LIFT = CLIMB.f0 - ARRIVE; // the head takes off
const LAUNCH = FALL.f0 - ARRIVE; // the head is fired: the column is blown apart and the head bursts
const SCATTER = 12; // frames the blown column takes to thin to nothing
const STRANDS = 18; // helical threads of dots round the axis
const PITCH = 560; // px along the axis a thread takes to wind once round it
const STEP = 14; // px along the axis, one row of dots to the next
const ROWS = 190;
const DOTS = STRANDS * ROWS;
const SPAN = ROWS * STEP;
const MOUTH = 250; // px: the column's radius at its mouth, before its funnel
const FOOT = 330; // px: its radius 2,400 px below the mouth
const STAND = 150; // px above the park the mouth stands while the head is seated
const GAP = [640, 64]; // px the mouth trails the head as the chase opens, and as it docks
const CHASE = 12; // frames the chase takes to close them
const FLOW = [0.022, 0.09, 0.03]; // turns a frame the threads flow up the axis: seated, chasing, docked
const COMETS = 480; // lights that run up the threads, staggered across the eighteen — stage4/A49
const COMET_PX = [90, 160]; // px a frame a light rises along its thread, standing — stage4/A49
const COMET_W = [3, 5]; // px a light is across — stage4/A49
const PAPER_SHARE = 0.3; // of the lights that read paper; the rest the ember core — stage4/A49
const LIGHT_PHASE = 1.35; // the lights' thread phase offset, grown 35 % so the texture's 0.022 revolution a frame reads as flow — stage4/A50
const PASSES = 60; // streaks that sweep past the lens through the chase's end
const PASS = [LIFT + 6, 16, 3]; // window frames: the first of them, the span of their starts, one's length
const STORMS = 48; // and as the column is blown, tearing past the lens with the fired head
const STORM = [LAUNCH, 8, 4]; // window frames: the first of them, the span of their starts, one's length
const FLARES = 48;
const COLLAR = 180; // short streaks the mouth's collar adds to the weave — stage4/A51
const COLLAR_PITCH = 10; // px apart along the collar's threads, against the field's STEP of 14 — stage4/A51
const COLLAR_DEPTH = 420; // px of weave toward the mouth the collar wraps — stage4/A51
const QUICK = 24; // px a frame: past it a dot is drawn as its run, as a bead on its thread under it
const OUT = [30, 110]; // px a frame a blown dot leaves the axis
const DOWN = [30, 110]; // px a frame it is carried down the axis
const TRAIL = { foot: -2600, top: 1900, light: 0.9 };
const SURGE = 96; // sparks that ride the bands' leading edges — stage4/A59
const BANDS = 2; // currents in flight at once, half a climb apart, so the red never leaves the weave
const RIBS = STRANDS * 3 * BANDS; // ribbons: three runs of a strand, per band
const HOT = STRANDS * BANDS; // pale filaments at the crest of each band, so the current runs white-hot
const ARCS = 34; // strokes that jump thread to thread inside the bands
const SURGE_W = [20, 22, 78]; // window frames: the first climb's, one climb's length, its last
const SURGE_H = 620; // px of the axis a band is deep
const GLOW = 24; // soft discs that carry the bands' bloom across their fronts
const WORD = "Scaling Law"; // the storm's one piece of lettering — stage4/A60
const WORD_SIZE = 50; // px, in the film's own face
const WORD_W = [40, 8, 74]; // window frames: its first, its reveal, its last
const WORD_S = 840; // px down the axis from the mouth the plane hangs
const WORD_ACROSS = -170; // px off the axis, to keep it clear of the bright core

// The head's place on the line, px from the park, as the table moves it: the climb's kick out, the
// firing's back. The mouth stands round the seated head, then trails the head as the column chases it.
const alongAt = (k) =>
  RUN *
  (k < LAUNCH
    ? kick((k - LIFT) / (CLIMB.f1 - CLIMB.f0))
    : 1 - kick((k - LAUNCH) / (FALL.f1 - FALL.f0)));
const topAt = (k) =>
  k < LIFT
    ? STAND
    : Math.max(STAND, alongAt(k) - GAP[1] - (GAP[0] - GAP[1]) * (1 - within((k - LIFT) / CHASE)));
const swirlAt = (k) => within((k - SHOW) / 6); // the column spirals in from a wide scatter round the head
const gatherAt = (k) => within(k / 3.5) * (1 - within((k - LIFT) / 2)); // the pulse: every dot runs onto the axis, then lets go
const flowAt = (k) => (k < LIFT ? FLOW[0] : k < LIFT + CHASE ? FLOW[1] : FLOW[2]);
const spreadAt = (k) => (1 + 1.6 * (1 - swirlAt(k))) * (1 - 0.94 * gatherAt(k));
const radiusAt = (under, spread) =>
  (MOUTH + (FOOT - MOUTH) * within(under / 2400)) * (0.5 + 0.5 * within(under / 420)) * spread;

export function makeColumn(THREE) {
  const inks = inksOf(THREE);
  const dots = makeSprites(THREE, inks, DOTS + COLLAR, THREE.NormalBlending, 3);
  const runs = makeSprites(
    THREE,
    inks,
    COMETS + PASSES + STORMS + 4 + FLARES + RIBS + HOT + ARCS + SURGE + GLOW,
    THREE.AdditiveBlending,
    4,
  );
  const trail = makeSprites(THREE, inks, 2, THREE.AdditiveBlending, 2);
  const sets = [dots, runs, trail];
  const parts = sets.map((set) => set.mesh);
  const object = new THREE.Group();
  for (const part of parts) object.add(part);
  const chance = seeded(707);
  const thread = Array.from({ length: DOTS }, () => [chance(), chance(), chance(), chance()]); // a dot's speed out, its fall, its light
  const comet = Array.from({ length: COMETS }, () => [chance(), chance(), chance()]);
  const collar = Array.from({ length: COLLAR }, () => [chance(), chance(), chance()]); // a collar streak's speed out, its fall, its light
  const pass = Array.from({ length: PASSES }, () => Array.from({ length: 6 }, () => chance()));
  const storm = Array.from({ length: STORMS }, () => Array.from({ length: 6 }, () => chance()));
  const flare = Array.from({ length: FLARES }, () => {
    const th = TAU * chance();
    const v = [Math.cos(th), Math.sin(th), 1.2 * (chance() - 0.6)]; // off the mouth's plane, leaning down the axis
    const n = Math.hypot(...v);
    return { v: v.map((c) => c / n), reach: chance(), ember: chance() < 0.4 };
  });
  const surge = Array.from({ length: SURGE }, () => [chance(), chance(), chance()]); // a spark's offset, tail, size
  const hot = Array.from({ length: HOT }, () => [chance(), chance(), chance()]); // a filament's crest, width, light
  const slat = Array.from({ length: RIBS }, () => [chance(), chance(), chance()]); // a run's strength, height, reach
  const arc = Array.from({ length: ARCS }, () => [chance(), chance(), chance()]); // a jump's height, reach, width
  const glow = Array.from({ length: GLOW }, () => [chance(), chance(), chance()]); // a bloom disc's place, size, flash
  const STORM_AT = COMETS + PASSES; // where the storm's streaks sit in `runs`
  const BURST = STORM_AT + STORMS;
  const SURGE_AT = BURST + 4 + FLARES; // where the bands' runs sit in `runs`
  const HOT_AT = SURGE_AT + RIBS; // the filaments', the jumps', the sparks', and the bloom's
  const ARC_AT = HOT_AT + HOT;
  const SPARK_AT = ARC_AT + ARCS;
  const GLOW_AT = SPARK_AT + SURGE;
  const lens_ = new THREE.Vector3(); // the camera's place in this frame, as the mount gives it
  const point = (s, r, th) => [
    LINE[0] * s + SIDE[0] * r * Math.cos(th),
    LINE[1] * s + SIDE[1] * r * Math.cos(th),
    r * Math.sin(th),
  ];

  // `k` is a window frame; `travel` the head's own travel in the hold, px of the film, as the rig gives
  // it; `eye(out)` the camera's place in this frame, in px, for the passes that come close to the lens.
  // The storm’s one piece of lettering (A60): the law the column is, set in the ember’s red on a plane
  // that faces the plate. The ink is baked in the film’s own face at twice its size, as every word of the
  // act is, so the type holds the device’s frame and trembles with it.
  const bake = (text, size, tint) => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const font = `${2 * size}px "Film Latin"`;
    ctx.font = font;
    const chars = [...text];
    const track = 2 * size * 0.14; // the name is set with a little air between its letters
    const width =
      chars.reduce((sum, c) => sum + ctx.measureText(c).width, 0) + track * chars.length;
    canvas.width = Math.ceil(width) + 32;
    canvas.height = Math.ceil(2.8 * size) + 16;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.generateMipmaps = false;
    texture.minFilter = THREE.LinearFilter;
    ctx.font = font;
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    ctx.lineWidth = 2 * size * 0.14;
    ctx.strokeStyle = "rgba(0,0,0,0.5)"; // a dark edge holds the red off the threads it lies on
    ctx.fillStyle = tint;
    // The name glows before it is written: an ember halo stroked wide under a dark edge, so the red reads
    // as light coming up through the weave rather than type pasted on it.
    let x = 16;
    for (const c of chars) {
      const w = ctx.measureText(c).width;
      ctx.strokeStyle = "rgba(236,64,42,0.18)";
      ctx.lineWidth = 2 * size * 0.18;
      ctx.strokeText(c, x, canvas.height / 2);
      ctx.strokeStyle = "rgba(0,0,0,0.6)";
      ctx.lineWidth = 2 * size * 0.14;
      ctx.strokeText(c, x, canvas.height / 2);
      ctx.fillStyle = tint;
      ctx.fillText(c, x, canvas.height / 2);
      x += w + track;
    }
    texture.needsUpdate = true;
    return { texture, w: canvas.width / 2, h: canvas.height / 2 };
  };
  const wordInk = bake(WORD, WORD_SIZE, inks.ember.value.getStyle());
  const wordPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(wordInk.w * PIXEL, wordInk.h * PIXEL),
    new THREE.MeshBasicMaterial({
      map: wordInk.texture,
      color: 0xffffff,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      opacity: 0,
    }),
  );
  wordPlane.frustumCulled = false;
  wordPlane.renderOrder = 6;
  object.add(wordPlane);

  function play(k, _ride, travel, eye) {
    const blown = clamp((k - LAUNCH) / SCATTER);
    const shown = k >= SHOW && k < LAUNCH + SCATTER;
    for (const part of parts) part.visible = shown;
    for (const set of sets) set.clear();
    if (!shown) return;
    const live = Math.min(k, LAUNCH);
    const top = topAt(live);
    // The words land on a pulse of the whole weave (A60): the column brightens for the frames it takes
    // the name to come up, then settles back under its own light.
    const wordPulse = within((k - WORD_W[0]) / 3) * (1 - within((k - WORD_W[0] - 3) / 5));
    const light = 0.85 + 0.45 * gatherAt(k) + 0.2 * wordPulse;
    const fade = (1 - blown) ** 2;

    // The threads: a dot to each thread and row, its angle turning with its height and with the frame,
    // so the texture flows up the axis. On the pulse every dot runs onto the axis over the head; blown,
    // each leaves it its own way and is carried down it, a comet to its last frame.
    for (let i = 0; i < DOTS; i++) {
      const j = thread[i];
      const under = ((i / STRANDS) | 0) * STEP;
      const dot = (at, u, lead = 0) => {
        const g = gatherAt(at);
        const rest = topAt(at) - under + lead;
        const th = TAU * ((i % STRANDS) / STRANDS + rest / PITCH - at * flowAt(at));
        const s =
          rest + 0.97 * g * (120 - rest) - (DOWN[0] + (DOWN[1] - DOWN[0]) * j[1]) * u * u * SCATTER;
        const r = radiusAt(under, spreadAt(at)) + (OUT[0] + (OUT[1] - OUT[0]) * j[0]) * u * SCATTER;
        return { p: point(s, r, th), facing: 0.5 + 0.5 * Math.sin(th) };
      };
      const now = dot(k, blown);
      const size = (1.4 + 1.4 * now.facing) * (0.8 + 0.4 * j[2]);
      const alpha = (0.22 + 0.78 * now.facing * now.facing) * swirlAt(k) * light;
      const ink = j[2] < 0.14 ? EMBER : PAPER;
      if (blown > 0)
        dots.streak(
          i,
          now.p,
          dot(LAUNCH, Math.max(0, blown - 1 / SCATTER)).p,
          size,
          alpha * fade,
          ink,
        );
      else {
        // Still, a dot is a bead on its thread, a streak along it to the next row, so the thread reads as
        // a line; quick, it is the run it has made this frame, which holds through the shutter where a
        // dot would smear out of sight.
        const was = dot(k - 1, 0).p;
        const run = Math.hypot(now.p[0] - was[0], now.p[1] - was[1], now.p[2] - was[2]);
        const open = Math.min(1, run / 150); // how far the shutter is open on it: the quicker, the broader and brighter
        run > QUICK
          ? dots.streak(
              i,
              now.p,
              was,
              size * (1 + 0.5 * open),
              Math.min(1, alpha * (1 + 0.7 * open)),
              ink,
            )
          : dots.streak(i, now.p, dot(k, 0, STEP * 0.6).p, size, alpha, ink);
      }
    }

    // The collar: the last COLLAR_DEPTH px of the weave toward the mouth carries COLLAR short streaks on a
    // COLLAR_PITCH px pitch, denser than the field's STEP of 14, so the lip reads as an edge — stage4/A51.
    for (let j = 0; j < COLLAR; j++) {
      const m = collar[j];
      const t = j % STRANDS;
      const under = Math.min(((j / STRANDS) | 0) * COLLAR_PITCH, COLLAR_DEPTH - COLLAR_PITCH);
      const dot = (at, u, lead = 0) => {
        const g = gatherAt(at);
        const rest = topAt(at) - under + lead;
        const th = TAU * (t / STRANDS + rest / PITCH - at * flowAt(at));
        const s =
          rest + 0.97 * g * (120 - rest) - (DOWN[0] + (DOWN[1] - DOWN[0]) * m[1]) * u * u * SCATTER;
        const r = radiusAt(under, spreadAt(at)) + (OUT[0] + (OUT[1] - OUT[0]) * m[0]) * u * SCATTER;
        return { p: point(s, r, th), facing: 0.5 + 0.5 * Math.sin(th) };
      };
      const now = dot(k, blown);
      const size = (1.4 + 1.4 * now.facing) * (0.8 + 0.4 * m[2]);
      const alpha = (0.22 + 0.78 * now.facing * now.facing) * swirlAt(k) * light;
      const ink = m[2] < 0.14 ? EMBER : PAPER;
      if (blown > 0)
        dots.streak(
          DOTS + j,
          now.p,
          dot(LAUNCH, Math.max(0, blown - 1 / SCATTER)).p,
          size,
          alpha * fade,
          ink,
        );
      else {
        const was = dot(k - 1, 0).p;
        const run = Math.hypot(now.p[0] - was[0], now.p[1] - was[1], now.p[2] - was[2]);
        run > QUICK
          ? dots.streak(
              DOTS + j,
              now.p,
              was,
              size,
              Math.min(1, alpha * (1 + 0.7 * (run / 150))),
              ink,
            )
          : dots.streak(DOTS + j, now.p, dot(k, 0, COLLAR_PITCH * 0.6).p, size, alpha, ink);
      }
    }

    // The lights on the threads, running up them with a short tail; two and a half times as fast through the chase.
    for (let i = 0; i < COMETS; i++) {
      const c = comet[i];
      const px = COMET_PX[0] + (COMET_PX[1] - COMET_PX[0]) * c[0]; // px a frame up the thread, standing
      const v = (px / SPAN) * (k >= LIFT && k < LIFT + CHASE ? 2.5 : 1); // of the span a frame
      const at = (frame) => {
        const mouth = topAt(frame);
        const s0 = mouth - SPAN * ((((c[1] - frame * v) % 1) + 1) % 1);
        const th =
          TAU * (LIGHT_PHASE * ((i % STRANDS) / STRANDS) + s0 / PITCH - frame * flowAt(frame));
        return {
          p: point(
            s0 + 0.97 * gatherAt(frame) * (120 - s0),
            radiusAt(mouth - s0, spreadAt(frame)),
            th,
          ),
          facing: 0.5 + 0.5 * Math.sin(th),
        };
      };
      runs.streak(
        i,
        at(live).p,
        at(live - 0.5).p,
        COMET_W[0] + (COMET_W[1] - COMET_W[0]) * c[2],
        (0.3 + 0.35 * c[2]) * light * fade * swirlAt(k) * (0.15 + 0.85 * at(live).facing ** 2),
        c[2] < PAPER_SHARE ? PAPER : EMBER,
      );
    }

    // The storm's charge (A59): two currents, half a climb apart, so the red is never off the weave —
    // while the column stands there is always a band coming up the threads, and each band's own height
    // runs the foot to the mouth. The runs are drawn on the strands the column already is; between them
    // a few strokes jump thread to thread, and a soft bloom sits over the bands' front faces.
    if (k >= SURGE_W[0] && k <= SURGE_W[2]) {
      const climb = (k - SURGE_W[0]) / SURGE_W[1]; // climbs past the foot
      const rib = SURGE_H / 3; // a run of a thread is a third of a band
      const at = (frame, strand, sv, shell = 1.04) => {
        const th = TAU * (strand / STRANDS + sv / PITCH - frame * flowAt(frame));
        return point(sv, radiusAt(top - sv, spreadAt(frame)) * shell, th);
      };
      for (let d = 0; d < BANDS; d++) {
        const pass = (climb + d / BANDS) % 1;
        // The band does not climb smoothly: it stutters and wobbles up the weave, so the current reads
        // as a discharge fighting its way along the threads rather than as a painted stripe.
        const band =
          top -
          SPAN -
          SURGE_H * 0.5 +
          pass * (SPAN + SURGE_H) +
          26 * Math.sin(k * 1.9 + d * 2.4) +
          13 * Math.sin(k * 3.7 + d * 1.1);
        const fade =
          within((k - SURGE_W[0]) / 4) *
          within((SURGE_W[2] - k) / 5) *
          within(pass * 6) *
          within((1 - pass) * 6);
        for (let b = 0; b < STRANDS; b++) {
          // Each thread sits a little off the same shell and each run keeps its own strength and reach:
          // the band is a ragged tongue of discharge, bright in patches, never a painted stripe.
          const shell = 1.04 + 0.08 * Math.sin(b * 1.7 + d * 2.1);
          for (let j = 0; j < 3; j++) {
            const q = slat[d * STRANDS * 3 + b * 3 + j];
            const sHi = band + SURGE_H * 0.5 - j * rib + (q[1] - 0.5) * 54;
            const mid = Math.max(0, 1 - Math.abs(sHi - band) / (SURGE_H * 0.62));
            const shimmer = 0.5 + 0.5 * Math.sin(k * 3.2 + b * 1.9 + j * 0.8 + d * 2.1);
            const wave = 0.64 + 0.36 * Math.sin(b * 1.9 - k * 2.6 + j * 0.7 + d * 2.2);
            runs.streak(
              SURGE_AT + (d * STRANDS + b) * 3 + j,
              at(k, b, sHi, shell),
              at(k, b, sHi - rib * (0.66 + 0.72 * q[2]), shell),
              7.6 + 3.6 * ((b + j) % 3) * (0.7 + 0.6 * q[1]),
              Math.min(1, 2.1 * mid ** 0.4 * shimmer * wave * (0.5 + 0.85 * q[0])) * fade * light,
              EMBER,
            );
          }
        }
        // The hot heart: a pale filament down each thread's crest, laid inside the red, so the band runs
        // white where it is strongest and the eye reads current, not pigment.
        for (let b = 0; b < STRANDS; b++) {
          const h = hot[d * STRANDS + b];
          const flick =
            0.28 +
            0.34 * Math.max(0, Math.sin(k * 4.1 + b * 1.3 + d * 2.7)) +
            0.26 * Math.max(0, Math.sin(b * 1.6 + d * 2.4));
          runs.streak(
            HOT_AT + d * STRANDS + b,
            at(k, b, band + SURGE_H * 0.5 - 4 + 8 * h[0]),
            at(k, b, band + SURGE_H * 0.5 - rib * 0.92),
            2.8 + 1.4 * h[1],
            (0.24 + 0.16 * h[2]) * flick * fade * light,
            PAPER,
          );
        }
        // The jump: a stroke across the weave, from one thread to another, lit for a frame or two.
        for (let i = 0; i < ARCS / BANDS; i++) {
          const a = (i * 3 + d) % STRANDS;
          const c = (a + 5 + (i % 3)) % STRANDS;
          const s = arc[d * (ARCS / BANDS) + i];
          const sa = band + clamp(0.7 - 1.4 * s[0], -0.62, 0.62) * SURGE_H * 0.5;
          const sb =
            band +
            clamp((sa - band) / (SURGE_H * 0.5) + (s[1] - 0.5) * 0.5, -0.7, 0.7) * SURGE_H * 0.5;
          const flash = Math.max(0, Math.sin(k * (0.45 + 0.5 * s[1]) + i * 2.3 + d * 1.7)) ** 8;
          runs.streak(
            ARC_AT + d * (ARCS / BANDS) + i,
            at(k, a, sa),
            at(k, c, sb),
            3.4 + 2.8 * s[2],
            Math.min(1, 1.15 * flash) * fade * light,
            EMBER,
          );
        }
        for (let i = 0; i < SURGE / BANDS; i++) {
          const w = surge[d * (SURGE / BANDS) + i];
          const sv = band + SURGE_H * 0.5 + 24 + 36 * w[0];
          const flash = Math.max(0, Math.sin(k * 6.4 + i * 1.9 + d * 3.1)) ** 2;
          runs.streak(
            SPARK_AT + d * (SURGE / BANDS) + i,
            at(k, i % STRANDS, sv),
            at(k, i % STRANDS, sv - 30 - 34 * w[1]),
            4.2 + 3.4 * w[2],
            (0.4 + 0.6 * flash) * fade * light,
            EMBER,
          );
        }
        for (let i = 0; i < GLOW / BANDS; i++) {
          const g = glow[d * (GLOW / BANDS) + i];
          const rest = band + (2 * g[0] - 1) * SURGE_H * 0.55;
          const th = Math.PI * (0.12 + 0.76 * ((i + 0.5) / (GLOW / BANDS))); // across its front face, the near half
          const flash = Math.max(0, Math.sin(k * 5.1 + i * 2.6 + d)) ** 2;
          runs.put(
            GLOW_AT + d * (GLOW / BANDS) + i,
            point(rest, radiusAt(top - rest, spreadAt(k)) * 0.92, th),
            90 + 110 * g[1],
            (0.2 + 0.26 * flash) * (0.5 + 0.5 * g[2]) * fade * light,
            EMBER,
            DISC,
          );
        }
      }
    }

    // A sweep: a streak that comes from ahead, up the line, and rushes past the lens — hurried as it
    // nears it, broadened by its nearness, gone before it crosses the lens's plane. Through the chase's
    // end they fall down the column; as the column is blown, the storm's own tear past with the fired
    // head, and the camera is swept down with them.
    const sweep = (i, s, u, far, wide) => {
      const lens = eye(lens_);
      const from = [
        LINE[0] * far + SIDE[0] * (2 * wide * s[2] - wide),
        LINE[1] * far + SIDE[1] * (2 * wide * s[2] - wide),
        1.45 * wide * s[3] - 0.73 * wide,
      ];
      const to = [
        lens.x + SIDE[0] * (60 * s[4] - 30) + LINE[0] * (70 * s[5] - 35),
        lens.y + SIDE[1] * (60 * s[4] - 30) + LINE[1] * (70 * s[5] - 35),
        lens.z - 30,
      ];
      const at = (e) => from.map((f, c) => f + (to[c] - f) * e);
      const e = u ** 1.3;
      const head = at(e);
      const near = Math.hypot(head[0] - lens.x, head[1] - lens.y, head[2] - lens.z);
      runs.streak(
        i,
        head,
        at(Math.max(0, e - 0.12)),
        (3 + 3 * s[1]) * (1 + 3000 / (near + 120)), // the nearer the lens, the broader
        0.9 * within(u * 5) * (1 - u ** 16), // up at once, held to the last
        s[5] < 0.25 ? EMBER : PAPER,
      );
    };
    if (eye) {
      const over = (s, i, first, at, far, wide, long) => {
        const u = (k - at) / long;
        if (u > 0 && u < 1) sweep(first + i, s, u, far, wide);
      };
      if (k >= PASS[0] && k <= PASS[0] + PASS[1] + PASS[2])
        pass.forEach((s, i) =>
          over(s, i, COMETS, PASS[0] + PASS[1] * s[0], top + 500 + 900 * s[1], 220, PASS[2]),
        );
      if (k >= STORM[0] && k <= STORM[0] + STORM[1] + STORM[2])
        storm.forEach((s, i) =>
          over(s, i, STORM_AT, STORM[0] + STORM[1] * s[0], RUN - 400 + 900 * s[1], 350, STORM[2]),
        );
    }

    // The firing: the head bursts where the column let go of it - a flare, a ring, streaks outward - and
    // keeps a red tail over the first frames of its run to its seat.
    if (k >= LAUNCH) {
      const far = 1 - (1 - blown) ** 2;
      const at = point(RUN, 0, 0);
      runs.put(BURST, at, 120 + 520 * far, 0.85 * (1 - blown) ** 1.5, EMBER);
      runs.put(BURST + 1, at, 50 + 130 * far, 0.9 * (1 - blown) ** 2, PAPER);
      runs.put(BURST + 2, at, 220 + 760 * far, 0.35 * (1 - blown), EMBER, RING);
      const flung = (f, d) => [
        at[0] + (SIDE[0] * f.v[0] + LINE[0] * f.v[2]) * d,
        at[1] + (SIDE[1] * f.v[0] + LINE[1] * f.v[2]) * d,
        at[2] + f.v[1] * d,
      ];
      flare.forEach((f, i) => {
        const reach = (420 + 520 * f.reach) * far;
        runs.streak(
          BURST + 4 + i,
          flung(f, reach),
          flung(f, Math.max(0, reach - 90 - 160 * (1 - blown))),
          2.6 + 2 * f.reach,
          0.85 * (1 - blown) ** 2,
          f.ember ? EMBER : PAPER,
        );
      });
      const now = travel ? [travel.x, travel.y, 0] : point(alongAt(k), 0, 0);
      runs.streak(
        BURST + 3,
        now,
        tailOf(now, point(alongAt(k - 1.5), 0, 0), 420),
        20,
        0.55 * (1 - blown),
        EMBER,
      );
    }

    // The trail's own line, drawn through the column from the top of the picture to its foot.
    // The law’s name, held on the storm’s own body: it comes up as the storm settles, and is gone
    // before the head is fired (A60).
    const show = within((k - WORD_W[0]) / WORD_W[1]) * (1 - within((k - WORD_W[2]) / 6));
    const rise = 30 * (1 - within((k - WORD_W[0]) / WORD_W[1]));
    wordPlane.visible = show > 0.002;
    wordPlane.material.opacity = show;
    const sWord = top - WORD_S - rise;
    wordPlane.position.set(
      (LINE[0] * sWord + SIDE[0] * WORD_ACROSS) * PIXEL,
      (LINE[1] * sWord + SIDE[1] * WORD_ACROSS) * PIXEL,
      120 * PIXEL,
    );

    const lit = TRAIL.light * within((k - SHOW) / 6) * (1 - within((k - LAUNCH) / (SCATTER * 0.6)));
    trail.streak(0, point(TRAIL.top, 0, 0), point(TRAIL.foot, 0, 0), 5, 0.3 * lit, EMBER);
    trail.streak(1, point(TRAIL.top, 0, 0), point(TRAIL.foot, 0, 0), 2.2, lit, PAPER);
    for (const set of sets) set.sync();
  }

  play(-100, null, null, null);
  return {
    object,
    park: new THREE.Vector3(),
    play,
    sets: { dots, runs, trail }, // the check reads the dots back: threads, axis, what is alight
    thread: { count: STRANDS, pitch: PITCH },
    passing: { first: COMETS, count: PASSES }, // where the passes sit in `runs`
    storm: { first: STORM_AT, count: STORMS, at: STORM }, // and the storm's
    collar: { first: DOTS, count: COLLAR, pitch: COLLAR_PITCH, depth: COLLAR_DEPTH }, // the mouth's collar in `dots`
    burst: LAUNCH, // window frame the column is blown apart and the head bursts on
    until: LAUNCH + SCATTER, // window frame after which nothing of the column is in the world
    passes: PASS, // its window frames, first to last
    // A device that travels under a still camera names its slide in station px a frame: the mouth's
    // chase, the passes by the lens, the blown dots.
    speed: (since) => {
      if (since <= SHOW || since >= LAUNCH + SCATTER) return 0;
      if (since >= LAUNCH)
        return Math.max(OUT[1] + DOWN[1], since <= STORM[0] + STORM[1] + STORM[2] ? 340 : 0);
      const slide = since < LIFT + CHASE ? topAt(since) - topAt(since - 1) : 0;
      return Math.max(slide, since >= PASS[0] && since <= PASS[0] + PASS[1] + PASS[2] ? 340 : 0);
    },
    sharp: new THREE.Vector3(LINE[0] * (RUN - GAP[1]), LINE[1] * (RUN - GAP[1]), 0).multiplyScalar(
      PIXEL,
    ),
    flat: true,
  };
}
