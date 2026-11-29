// Stage 4 · K12, K15, K21 and K22, computed from the rig without a browser, with the column's own dots
// read back from its device, entered as the mount loop enters it (`play` only while its parts draw): in
// the world from its window's first frame; the head on the film through the crossing, through the chase
// and the docked hold, and through its firing to the bottom of the picture, back at its park by the
// window's end; the column a helix of separate dots on the trail's line — never solid, never bent —
// running onto the axis on the pulse and closing its mouth on the head; the camera low under the
// docking and trembling at the chase's end; streaks passing by the lens; the head bursting as the
// column is blown apart.
//
//   node stages/stage4/snapshots/sleeve.mjs <the project, as a file URL>
//
// Exit 0 when every bound holds, 1 and the failed lines otherwise. What only a still can say — that
// the column reads as separate dots on the film and not as a solid — is snapshots/pipe.py's.
import { registerHooks } from "node:module";

const { argv, exit } = globalThis.process;
const root = argv[2]?.replace(/\/$/, "");
if (!root?.startsWith("file:")) {
  console.error("usage: node stages/stage4/snapshots/sleeve.mjs <the project, as a file URL>");
  exit(2);
}
globalThis.document = { documentElement: { style: { setProperty() {} } } };
registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith("/")) return { url: root + specifier, shortCircuit: true };
    return next(specifier, context);
  },
});
const THREE = await import(`${root}/assets/lib/three.module.js`);
const { FILM, NODES } = await import(`${root}/film/timing.js`);
const { PIXEL, makeCameraSystem } = await import(`${root}/film/systems/camera.js`);
const { EMBER, RING } = await import(`${root}/film/systems/sprites.js`);
const { makeColumn } = await import(`${root}/film/devices/column.js`);

const ON_THE_AXIS = 45; // px: the dots' mean distance from the axis on the pulse
const OFF_THE_AXIS = 180; // px: the same, standing and docked
const DOT = 4.2; // px: the most a thread is across, at half its width: threads, never a wall
const THREAD = 0.97; // of the dots' phases about one point: they lie on the threads
const OFF_THE_LINE = 350; // px: how far a dot may stand from the trail's line: the column is straight
const CHASE = [300, 80]; // px the mouth trails the head as the chase opens, and by its end
const MOUTH_SPEED = 150; // px a frame at the chase's quickest
const TREMOR = [3, 0.2]; // px the camera stands off its neighbours' line: at the chase's end, mid-hold
const SHAKEN = [8, 3]; // px: the same at the burst, and as the head lands, still in the storm's sweep
const STORM_NEAR = 40; // of the storm's streaks that come within 260 px of the eye
const LOOK_UP = [20, 900]; // degrees the view axis tilts up at the docking; px the eye is below the head
const NEAR = 56; // passes that come within 260 px of the eye
const LAND = [420, 1550]; // px: the head lands left of this, below this
const HELD = [
  [560, 900],
  [150, 450],
]; // px on the film: where the head is held through the docked hold
const FLARES = 40; // streaks the burst throws

const rig = makeCameraSystem(THREE);
const node = NODES.find((n) => n.id === "s07");
const PULSE = node.change.arrive;
const [CLIMB, , FALL] = node.camera.beats;
const LIFT = CLIMB.f0 - PULSE; // the head takes off
const DOCKED = Math.round((CLIMB.f1 + FALL.f0) / 2 - PULSE); // a window frame of the docked hold
const LANDED = FALL.f1 - PULSE; // the head is back in its seat
const device = rig.deviceFrame(node);
const e = device.basis.elements;
const axes = [0, 4, 8].map((i) => new THREE.Vector3(e[i], e[i + 1], e[i + 2]));
const horn = makeColumn(THREE);
const { dots, runs } = horn.sets;
const run = Math.hypot(CLIMB.headX, CLIMB.headY);
const LINE = new THREE.Vector3(CLIMB.headX / run, CLIMB.headY / run, 0); // the trail's line through the park
const SIDE = new THREE.Vector3(LINE.y, -LINE.x, 0);
const degree = (a) => (a * 180) / Math.PI;
const failed = [];
const say = (ok, line) => {
  console.log(`${ok ? "ok" : "FAIL"} · ${line}`);
  if (!ok) failed.push(line);
};
const seen = { x: 0, y: 0, front: false };
// What a set draws at the instant just played: each thing's head, in px of the device's frame, and its look.
const drawn = (set) => {
  const { position, tail, look, axis } = set.mesh.geometry.attributes;
  const out = [];
  for (let i = 0; i < look.count / 4; i++) {
    const v = i * 4;
    if (look.getY(v) <= 0) continue;
    const at = (a) => new THREE.Vector3(a.getX(v), a.getY(v), a.getZ(v)).divideScalar(PIXEL);
    out.push({
      i,
      p: at(position),
      back: at(tail),
      wide: look.getX(v),
      alpha: look.getY(v),
      ink: look.getZ(v),
      shape: look.getW(v),
      streak: axis.getW(v) > 0.5,
    });
  }
  return out;
};
// The column stood at window frame k: its parts on the film at that instant, and the camera in its frame.
function stand(k) {
  const t = (PULSE + k) / FILM.fps + 1e-6; // window frame k is film frame PULSE + k
  const pose = rig.poseAt(t);
  const project = rig.projectorAt(t);
  project(...rig.headAt(t).toArray(), seen);
  const inDevice = (p) => [0, 1, 2].map((i) => p.dot(axes[i]) / PIXEL);
  const eye = new THREE.Vector3().copy(pose.position).sub(device.origin);
  const sight = new THREE.Vector3().copy(pose.target).sub(pose.position).normalize();
  const travel = rig.travelAt(t);
  const place = inDevice(eye);
  horn.play(k, rig.headRideAt(t), travel, (out) => out.set(...place));
  return {
    t,
    parts: horn.object.children.filter((c) => c.visible).length,
    head: { x: seen.x, y: seen.y, front: seen.front },
    eye: new THREE.Vector3(...place),
    tilt: degree(Math.asin(sight.dot(axes[1]))),
    along: travel.x * LINE.x + travel.y * LINE.y, // the head's place on the line
    dots: drawn(dots),
    runs: drawn(runs),
  };
}
const inside = (p) => p.front && p.x >= 0 && p.x <= FILM.width && p.y >= 0 && p.y <= FILM.height;
const onTheLine = (s) =>
  s.dots.map((d) => d.p.clone().addScaledVector(LINE, -d.p.dot(LINE)).length());
const mouthOf = (s) => Math.max(...s.dots.map((d) => d.p.dot(LINE)));

// K12: the column is in the world on its window's first frame, every part of it.
const first = stand(node.f0 - PULSE);
say(
  first.parts === 3,
  `K12 · the column's three parts are in the world on its window's first frame, f${node.f0}: ${first.parts}`,
);

// K15, K21: the head on the film at four instants of every frame of the crossing, and from the pulse to
// the window's end — through the chase, the docked hold and the firing — never off it.
let off = 0;
for (let f = node.f0; f < PULSE; f++)
  for (const part of [0, 0.25, 0.5, 0.75]) {
    const t = f / FILM.fps + part / FILM.fps + 1e-6;
    rig.projectorAt(t)(...rig.headAt(t).toArray(), seen);
    if (!inside(seen)) off++;
  }
say(
  off === 0,
  `K15, K21 · through the crossing f${node.f0}–f${PULSE} the head is off the film on ${off} instants`,
);
let held = 0;
let heldOn = 0;
for (let k = 0; k <= LANDED; k += 0.25) {
  const { head } = stand(k);
  heldOn++;
  if (!inside(head)) held++;
}
say(
  held === 0,
  `K21 · from the pulse to the head's landing (k${LANDED}) the head is off the film on ${held} of ${heldOn} instants`,
);
const parked = stand(node.f1 - PULSE - 1);
const seat = stand(LANDED).head;
say(
  Math.hypot(parked.head.x - seat.x, parked.head.y - seat.y) < 1,
  `K21 · at f${node.f1 - 1} the head is ${Math.hypot(parked.head.x - seat.x, parked.head.y - seat.y).toFixed(1)} px from its seat`,
);

// K22: the column on the pulse, standing, docked — on the axis, off it, straight, separate dots.
const pulse = stand(3);
const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
const axisAt = (s) => mean(onTheLine(s));
say(
  pulse.dots.length > 1000 && axisAt(pulse) <= ON_THE_AXIS,
  `K22 · on the pulse (k3) ${pulse.dots.length} dots are alight, their mean distance from the axis ${axisAt(pulse).toFixed(0)} px (up to ${ON_THE_AXIS}): run onto it`,
);
for (const k of [LIFT - 6, DOCKED]) {
  const s = stand(k);
  const wide = Math.max(...s.dots.map((d) => d.wide));
  const far = Math.max(...onTheLine(s));
  say(
    axisAt(s) >= OFF_THE_AXIS && far <= OFF_THE_LINE,
    `K22 · at k${k} the dots stand a mean ${axisAt(s).toFixed(0)} px from the axis (from ${OFF_THE_AXIS}) and at most ${far.toFixed(0)} px from the trail's line (within ${OFF_THE_LINE}): a column, straight`,
  );
  if (k === DOCKED)
    say(
      wide <= DOT,
      `K22 · at k${k} the widest dot is ${wide.toFixed(1)} px at half its width (within ${DOT}): dots, never a wall`,
    );
}
const docked = stand(DOCKED);
const { count, pitch } = horn.thread;
let re = 0;
let im = 0;
for (const d of docked.dots) {
  const s = d.p.dot(LINE);
  const th = Math.atan2(d.p.z, d.p.dot(SIDE));
  const phase = count * th - (count * 2 * Math.PI * s) / pitch;
  re += Math.cos(phase);
  im += Math.sin(phase);
}
const thread = Math.hypot(re, im) / docked.dots.length;
say(
  thread >= THREAD,
  `K22 · at k${DOCKED} the dots' phases about their threads agree to ${thread.toFixed(3)} (from ${THREAD}): ${count} helices of pitch ${pitch} px`,
);

// K22: the chase — the mouth well behind the head as it opens, closed on it by its end, and quick.
const closed = stand(LIFT + 12);
const gap = (s) => s.along - mouthOf(s);
const lead = Math.max(...Array.from({ length: 6 }, (_, i) => gap(stand(LIFT + 3 + i))));
let quickest = 0;
for (let k = LIFT + 1; k <= LIFT + 12; k++)
  quickest = Math.max(quickest, mouthOf(stand(k)) - mouthOf(stand(k - 1)));
say(
  lead >= CHASE[0] && gap(closed) <= CHASE[1] && quickest >= MOUTH_SPEED,
  `K22 · as the chase opens the mouth falls ${lead.toFixed(0)} px behind the head (from ${CHASE[0]}) and trails by ${gap(closed).toFixed(0)} px at its end (within ${CHASE[1]}), at up to ${quickest.toFixed(0)} px a frame (from ${MOUTH_SPEED})`,
);

// K22: the camera — low under the docking, looking up at it; trembling at the chase's end and still mid-hold.
const offLine = (k) => {
  const a = stand(k - 1).eye;
  const c = stand(k + 1).eye;
  return stand(k).eye.distanceTo(a.clone().lerp(c, 0.5));
};
const end = Math.max(offLine(19.3), offLine(20.5), offLine(20.7));
const still = Math.max(offLine(39.5), offLine(40), offLine(40.5));
say(
  end >= TREMOR[0],
  `K22 · at the chase's end the camera stands ${end.toFixed(1)} px off its neighbours' line (from ${TREMOR[0]})`,
);
say(
  still <= TREMOR[1],
  `K22 · mid-hold it stands ${still.toFixed(2)} px off it (within ${TREMOR[1]})`,
);
const shaken = Math.max(offLine(79.3), offLine(79.5), offLine(79.7));
const swept = Math.max(offLine(93.5), offLine(94), offLine(94.5));
say(
  shaken >= SHAKEN[0],
  `K22 · at the burst the camera stands ${shaken.toFixed(1)} px off its neighbours' line (from ${SHAKEN[0]})`,
);
say(
  swept >= SHAKEN[1],
  `K22 · as the head lands it still stands ${swept.toFixed(1)} px off it (from ${SHAKEN[1]}): in the storm's sweep`,
);
const under = docked.along - docked.eye.dot(LINE);
say(
  docked.tilt >= LOOK_UP[0] && under >= LOOK_UP[1],
  `K22 · docked (k${DOCKED}) the view axis tilts up ${docked.tilt.toFixed(1)}° (from ${LOOK_UP[0]}) and the eye is ${under.toFixed(0)} px below the head (from ${LOOK_UP[1]})`,
);

// K22: the head held high on the film through the docked hold, and fired to the bottom of the picture.
let outOf = 0;
for (let k = LIFT + 12; k < horn.burst; k += 0.5) {
  const { head } = stand(k);
  if (!(
    head.x >= HELD[0][0] &&
    head.x <= HELD[0][1] &&
    head.y >= HELD[1][0] &&
    head.y <= HELD[1][1]
  ))
    outOf++;
}
say(
  outOf === 0,
  `K22 · through the docked hold (k${LIFT + 12}–k${horn.burst}) the head leaves x ${HELD[0]} and y ${HELD[1]} on ${outOf} instants`,
);
const landed = stand(LANDED);
say(
  landed.head.x <= LAND[0] && landed.head.y >= LAND[1],
  `K22 · the fired head lands at (${landed.head.x.toFixed(0)}, ${landed.head.y.toFixed(0)}) px, left of ${LAND[0]} and below ${LAND[1]}`,
);

// K22: the passes come within reach of the lens, in front of it; the burst where the head was fired.
const [firstPass, span, long] = horn.passes;
const { first: from, count: many } = horn.passing;
const near = new Set();
let behind = 0;
let bare = 0;
for (let k = firstPass; k <= firstPass + span + long; k += 0.0625) {
  const s = stand(k);
  const living = s.runs.filter((r) => r.i >= from && r.i < from + many);
  for (const d of living) {
    if (d.p.distanceTo(s.eye) <= 260) near.add(d.i);
    if (d.p.z > s.eye.z - 20) behind++;
  }
  if (Number.isInteger(k) && k >= firstPass + long && k <= firstPass + span && living.length === 0)
    bare++;
}
say(
  near.size >= NEAR && behind === 0 && bare === 0,
  `K22 · ${near.size} of ${many} passes come within 260 px of the eye (from ${NEAR}), ${behind} behind its plane, and over the chase's end ${bare} frames pass without one`,
);
const { first: tornFrom, count: tornMany, at: tornAt } = horn.storm;
const torn = new Set();
let tornBehind = 0;
for (let k = tornAt[0]; k <= tornAt[0] + tornAt[1] + tornAt[2]; k += 0.0625) {
  const s = stand(k);
  for (const d of s.runs.filter((r) => r.i >= tornFrom && r.i < tornFrom + tornMany)) {
    if (d.p.distanceTo(s.eye) <= 260) torn.add(d.i);
    if (d.p.z > s.eye.z - 20) tornBehind++;
  }
}
say(
  torn.size >= STORM_NEAR && tornBehind === 0,
  `K22 · ${torn.size} of ${tornMany} of the storm's streaks come within 260 px of the eye (from ${STORM_NEAR}), ${tornBehind} behind its plane`,
);
const burst = stand(horn.burst + 1);
const muzzle = LINE.clone().multiplyScalar(run);
const around = burst.runs.filter((d) => d.p.distanceTo(muzzle) < 5);
say(
  around.some((d) => d.ink === EMBER && d.wide >= 200 && d.alpha >= 0.5) &&
    around.some((d) => d.shape === RING) &&
    burst.runs.filter(
      (d) => d.streak && d.p.distanceTo(muzzle) > 100 && d.p.distanceTo(muzzle) < 1100,
    ).length >= FLARES,
  `K22 · the frame after the column lets go (k${horn.burst + 1}) the head bursts where it was fired: ${around.length} flares about it, ${burst.runs.filter((d) => d.streak && d.p.distanceTo(muzzle) > 100 && d.p.distanceTo(muzzle) < 1100).length} streaks thrown (from ${FLARES})`,
);
const gone = stand(horn.until);
say(
  gone.parts === 0 && gone.dots.length === 0 && gone.runs.length === 0,
  `K22 · by k${horn.until} nothing of the column is in the world`,
);

if (failed.length) {
  console.log(`K12, K15, K21, K22 · FAIL, ${failed.length} line(s)`);
  exit(1);
} else console.log("K12, K15, K21, K22 · PASS");
