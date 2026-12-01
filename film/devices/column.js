// Stage 4 · slot 7 · GPT-3: the spiral column (stage4/T3.1–T3.3). Clauses: stage4/A13–A18. Authored in
// the device's frame (`systems/camera.js` · deviceFrame), the origin at the head's park; a length is in
// film px at the park's depth. Every state is a function of the instant.
import { NODES } from "/film/timing.js";
import { PIXEL, kick } from "/film/systems/camera.js";
import { EMBER, PAPER, RING, inksOf, makeSprites, seeded, tailOf } from "/film/systems/sprites.js";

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
    COMETS + PASSES + STORMS + 4 + FLARES,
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
  const STORM_AT = COMETS + PASSES; // where the storm's streaks sit in `runs`
  const BURST = STORM_AT + STORMS; // where the burst's own four sprites sit in `runs`
  const lens_ = new THREE.Vector3(); // the camera's place in this frame, as the mount gives it
  const point = (s, r, th) => [
    LINE[0] * s + SIDE[0] * r * Math.cos(th),
    LINE[1] * s + SIDE[1] * r * Math.cos(th),
    r * Math.sin(th),
  ];

  // `k` is a window frame; `travel` the head's own travel in the hold, px of the film, as the rig gives
  // it; `eye(out)` the camera's place in this frame, in px, for the passes that come close to the lens.
  function play(k, _ride, travel, eye) {
    const blown = clamp((k - LAUNCH) / SCATTER);
    const shown = k >= SHOW && k < LAUNCH + SCATTER;
    for (const part of parts) part.visible = shown;
    for (const set of sets) set.clear();
    if (!shown) return;
    const live = Math.min(k, LAUNCH);
    const top = topAt(live);
    const light = 0.85 + 0.45 * gatherAt(k);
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
        const th = TAU * (LIGHT_PHASE * ((i % STRANDS) / STRANDS) + s0 / PITCH - frame * flowAt(frame));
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
