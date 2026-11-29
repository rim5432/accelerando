// Stage 4 · K12, K13 and slot 9's own tunnel, computed from the rig without a browser, with the racks'
// own instances read back from their device, entered as the mount loop enters it (`play` only while its
// parts draw): the tunnel in the world from its window's first frame; the camera on its axis through the
// hold and never inside its wall; the far end never reached; the courses streaming out of it and past
// the lens, born unseen; the wall wiping in from the vanishing point; the head keeping its place on the
// film while the camera glides; the tremor at the tear; the tunnel gone before the next window; every
// state a function of the instant.
//
//   node stages/stage4/snapshots/tunnel.mjs <the project, as a file URL>
//
// Exit 0 when every bound holds, 1 and the failed lines otherwise. What only a still can say — that the
// wall reads as racks and its light as wires — is snapshots/measure.py's.
import { registerHooks } from "node:module";

const { argv, exit } = globalThis.process;
const root = argv[2]?.replace(/\/$/, "");
if (!root?.startsWith("file:")) {
  console.error("usage: node stages/stage4/snapshots/tunnel.mjs <the project, as a file URL>");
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
const { LENS, PIXEL, STATION_AIM, makeCameraSystem } = await import(
  `${root}/film/systems/camera.js`
);
const { makeMaterials } = await import(`${root}/film/systems/materials.js`);
const { makeRacks } = await import(`${root}/film/devices/racks.js`);

const OFF_THE_AXIS = 3; // px: the camera's distance from the tunnel's axis as the hold opens
const CLEAR_OF_THE_WALL = 300; // px: the least between the camera and the staves' faces through the hold
const OFF_IT = 150; // px: how far the glide takes the camera off the axis
const REACH = 6000; // px: the least between the camera and the far end through the hold
const OPENING = [430, 530]; // px on the film: the far end's radius through the hold
const FLIGHT = 5; // courses that pass the camera over the still-camera hold, k 30 to 90
const STREAM = 60; // px a frame: the least the conveyor runs through the hold
const UNSEEN = 30; // px: a course closer than this to the far end is not drawn yet
const GLIDE = 30; // px the head may leave its park on the film while the camera glides
const TREMOR = 15; // px the camera trembles at the tear
const FLUNG = 1000; // px a frame: the conveyor at the tear
const TEARING = 200; // staves still drawn in mid-tear
const CORE = [300, 60, 250]; // the core's centre in the tunnel's frame, and the radius of its heart
const FOCAL = FILM.height / 2 / Math.tan((LENS.fov * Math.PI) / 360);

const rig = makeCameraSystem(THREE);
const node = NODES.find((n) => n.id === "s09");
const PULSE = node.change.arrive;
const beats = node.camera?.beats ?? [];
const materials = makeMaterials(THREE);
const tunnel = makeRacks(THREE, materials);
const { racks, dust } = tunnel.sets;
const { radius, pitch, far, length, tear } = tunnel.tunnel;
const frame = rig.stationFrameAt((PULSE + 1) / FILM.fps);
const e = frame.basis.elements;
const axes = [0, 4, 8].map((i) => new THREE.Vector3(e[i], e[i + 1], e[i + 2]));
const failed = [];
const say = (ok, line) => {
  console.log(`${ok ? "ok" : "FAIL"} · ${line}`);
  if (!ok) failed.push(line);
};
const m = new THREE.Matrix4();
const p = new THREE.Vector3();
const q = new THREE.Quaternion();
const s = new THREE.Vector3();
// The tunnel stood at window frame k: the camera in its frame, each stave's place and fade, the dust drawn.
function stand(k) {
  const t = (PULSE + k) / FILM.fps + 1e-6; // window frame k is film frame PULSE + k
  const pose = rig.poseAt(t);
  const project = rig.projectorAt(t);
  const head = { x: 0, y: 0, front: false };
  project(...rig.headAt(t).toArray(), head);
  // The device's frame is the station's, its origin on the axis STATION_AIM above the head's park.
  const eye = new THREE.Vector3()
    .copy(pose.position)
    .sub(frame.origin)
    .addScaledVector(axes[1], -STATION_AIM * PIXEL);
  const place = [0, 1, 2].map((i) => eye.dot(axes[i]) / PIXEL);
  tunnel.play(k, rig.headRideAt(t), rig.travelAt(t), (out) => out.set(...place));
  const blocks = [];
  for (let n = 0; n < racks.count; n++) {
    racks.getMatrixAt(n, m);
    m.decompose(p, q, s);
    blocks.push({
      r: Math.hypot(p.x, p.y) / PIXEL,
      along: p.z / PIXEL - length / 2 - far,
      scale: s.x,
      fade: racks.geometry.attributes.fade.getX(n),
    });
  }
  const { position, look } = dust.mesh.geometry.attributes;
  const motes = [];
  for (let i = 0; i < look.count / 4; i++) {
    const v = i * 4;
    if (look.getY(v) <= 0) continue;
    motes.push({
      i,
      p: new THREE.Vector3(position.getX(v), position.getY(v), position.getZ(v)).divideScalar(
        PIXEL,
      ),
    });
  }
  return {
    shown: tunnel.object.children[0].visible,
    head,
    eye: new THREE.Vector3(...place),
    zoom: rig.moveAt(t).zoom,
    shake: rig.shakeAt(t),
    wipe: tunnel.uniforms.wipe.value,
    dark: tunnel.uniforms.fade.value,
    slide: tunnel.speed(k),
    blocks,
    motes,
  };
}
const drawn = (b) => b.scale > 0 && b.fade > 0;

say(
  beats.length === 3,
  `the table carries slot 9's three beats (${beats.map((b) => b.name).join(", ")}); run tools/clock/generate.py otherwise`,
);

// K12: the tunnel is in the world on its window's first frame — its far end opening, no course yet.
const first = stand(node.f0 - PULSE);
say(
  first.shown && first.dark === 0 && first.wipe === 0,
  `K12 · the tunnel is in the world on its window's first frame (k${node.f0 - PULSE}): its far end opens from nothing (dark ${first.dark}), no course yet (wipe ${first.wipe})`,
);
const born = stand(-12);
say(
  born.dark === 1 && born.wipe === 0,
  `the far end is whole by k-12 (dark ${born.dark}) with no course showing yet (wipe ${born.wipe})`,
);

// The camera on the axis through the hold, clear of the wall, the far end never reached.
const hold = [12, 30, 60, 90].map(stand);
say(
  hold[0].eye.x ** 2 + hold[0].eye.y ** 2 < OFF_THE_AXIS ** 2,
  `A28 · as the hold opens the camera stands on the tunnel's axis: (${hold[0].eye.x.toFixed(1)}, ${hold[0].eye.y.toFixed(1)}) px from it (from ${OFF_THE_AXIS})`,
);
const nearest = Math.min(...hold.map((h) => radius - Math.hypot(h.eye.x, h.eye.y)));
const off = Math.max(...hold.map((h) => Math.hypot(h.eye.x, h.eye.y)));
say(
  nearest >= CLEAR_OF_THE_WALL && off >= OFF_IT,
  `A26 · the camera stays inside the ring through the hold: ${nearest.toFixed(0)} px from the staves' faces at its nearest (from ${CLEAR_OF_THE_WALL}), ${off.toFixed(0)} px off the axis at the glide's end (from ${OFF_IT})`,
);
const reach = Math.min(...hold.map((h) => h.eye.z - far));
const openings = hold.map((h) => (FOCAL * radius) / (h.eye.z - far));
say(
  reach >= REACH && openings.every((o) => o >= OPENING[0] && o <= OPENING[1]),
  `A26 · the far end is never reached: ${reach.toFixed(0)} px from the camera at its nearest (from ${REACH}); its radius on the film ${Math.min(...openings).toFixed(0)}–${Math.max(...openings).toFixed(0)} px through the hold (${OPENING.join("–")})`,
);

// The flight: every drawn stave runs toward the camera, and the still-camera hold passes whole courses.
const steps = Array.from({ length: 61 }, (_, i) => stand(30 + i));
const runs = steps.flatMap((now, i) =>
  i
    ? now.blocks.map((b, n) =>
        drawn(b) && drawn(steps[i - 1].blocks[n]) ? b.along - steps[i - 1].blocks[n].along : NaN,
      )
    : [],
);
const slow = runs.filter((d) => d >= 0 && d < STREAM).length;
const passed = steps.reduce((sum, s, i) => (i ? sum + s.slide : 0), 0) / pitch;
say(
  slow === 0 && passed >= FLIGHT,
  `A28 · through the hold (k30–90) every stave drawn in two frames runs down the tunnel at the conveyor's pace: ${slow} slower than ${STREAM} px; ${passed.toFixed(1)} courses pass (from ${FLIGHT})`,
);
const unseen = [10, 40, 70, 100]
  .flatMap((k) => stand(k).blocks)
  .filter((b) => b.along < -1 || (b.along < UNSEEN && b.fade > 0.01)).length;
say(
  unseen === 0,
  `a course is born unseen at the far end: ${unseen} staves behind it or more than 1 % drawn within ${UNSEEN} px of it, over k10–100`,
);

// The wipe: out of the vanishing point, to the frame's corners, before the crash.
const wipes = Array.from({ length: 11 }, (_, i) => stand(-12 + i).wipe);
const corner = Math.hypot(FILM.width, FILM.height) / 2 + 150;
say(
  wipes[0] === 0 && wipes.at(-1) >= corner && wipes.every((w, i) => i === 0 || w >= wipes[i - 1]),
  `the wall wipes in from the vanishing point: ${wipes[0]} px at k-12 to ${wipes.at(-1).toFixed(0)} px at k-2 (the frame's corners and the soft edge: ${corner.toFixed(0)}), never shrinking`,
);

// K13: the head keeps its place on the film while the camera glides; the hold's frame is the station's.
const park = { x: FILM.width / 2, y: FILM.height / 2 + STATION_AIM };
const stray = Math.max(
  ...hold.map((h) => Math.max(Math.abs(h.head.x - park.x), Math.abs(h.head.y - park.y))),
);
say(
  hold.every((h) => h.head.front) &&
    Math.abs(hold[0].head.x - park.x) <= 2 &&
    Math.abs(hold[0].head.y - park.y) <= 2 &&
    stray <= GLIDE,
  `K13 · the head is on its park as the hold opens, (${hold[0].head.x.toFixed(1)}, ${hold[0].head.y.toFixed(1)}) on the film against the stand's (${park.x}, ${park.y.toFixed(1)}), and leaves it by at most ${stray.toFixed(1)} px through the glide (from ${GLIDE})`,
);
say(
  hold.every((h) => h.shake === 0 && h.zoom >= 1 && h.zoom <= 1.1),
  `K13 · the camera carries no tremor through the glide (${hold.map((h) => h.shake).join("/")}) at ×${hold.map((h) => h.zoom.toFixed(2)).join("/")} — the station frame holds while the courses stream`,
);

// The tear: the fling, the tremor, and nothing drawn by the next window's first frame.
const tearing = stand(tear + 4);
say(
  tearing.slide >= FLUNG && tearing.blocks.filter(drawn).length >= TEARING,
  `the tunnel is flung: the conveyor at ${tearing.slide.toFixed(0)} px a frame four frames into the tear (from ${FLUNG}), ${tearing.blocks.filter(drawn).length} staves still tearing (from ${TEARING})`,
);
const tremble = Math.max(...Array.from({ length: 6 }, (_, i) => stand(tear + i).shake));
say(
  tremble >= TREMOR,
  `the camera trembles at the tear: ${tremble.toFixed(1)} px at its most over its first six frames (from ${TREMOR})`,
);
const next = stand(node.f1 - PULSE);
say(
  !next.blocks.some(drawn) &&
    next.dark === 0 &&
    next.motes.length === 0 &&
    !stand(node.f1 - PULSE + 2).shown,
  `K12 · nothing of the tunnel is drawn on the next window's first frame (k${node.f1 - PULSE}): ${next.blocks.filter(drawn).length} staves, ${next.motes.length} dust, the dark at ${next.dark}; none in the world two frames later`,
);

// Every state a function of the instant: the same instant sought alone and after its neighbours.
const fingerprint = (s) =>
  JSON.stringify([
    s.blocks.map((b) => [b.r, b.along, b.scale, b.fade]),
    s.motes.map((d) => [d.i, d.p.x, d.p.z]),
    s.wipe,
    s.dark,
  ]);
const alone = fingerprint(stand(50));
stand(-6);
stand(tear + 3);
stand(12);
say(
  alone === fingerprint(stand(50)),
  "a frame sought alone equals the same frame sought after its neighbours: k50 after k-6, the tear and k12",
);

// The look is the system's: the clone carries the solid's light and takes the instance's matrix.
say(
  racks.material.uniforms.head === materials.solid("panel").uniforms.head &&
    racks.material.fragmentShader.includes("max(dot(n,") &&
    racks.material.vertexShader.includes("instanceMatrix * vec4(position"),
  "the racks are lit by the system's solid: the clone shares its head's light and takes each instance's matrix",
);

// The dust: the core dense at its heart, the motes inside the tunnel and before the camera.
const mid = stand(50);
const coreCount = tunnel.count.core;
const heart = mid.motes.filter(
  (d) => d.i < coreCount && Math.hypot(d.p.x - CORE[0], d.p.y - CORE[1]) < CORE[2],
).length;
const inside = mid.motes.filter(
  (d) => d.i >= coreCount && Math.hypot(d.p.x, d.p.y) < radius && d.p.z < mid.eye.z,
).length;
say(
  heart >= coreCount / 2 && inside >= 300 && mid.motes.length <= coreCount + tunnel.count.motes,
  `the core is dense at its heart (${heart} of ${coreCount} within ${CORE[2]} px of its centre, from ${coreCount / 2}) and the motes ride inside the tunnel (${inside} drawn before the camera, from 300)`,
);

if (failed.length) {
  console.log(`K12, K13, the tunnel · FAIL, ${failed.length} line(s)`);
  exit(1);
} else console.log("K12, K13, the tunnel · PASS");
