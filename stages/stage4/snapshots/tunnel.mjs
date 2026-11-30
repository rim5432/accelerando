// Stage 4 · K12, K13 and slot 9's own tunnel, computed from the rig without a browser, with the racks'
// own instances read back from their device, entered as the mount loop enters it (`play` only while its
// parts draw): the low stand — the camera under the curve, looking up the tunnel, the head and the ridden
// stretch of the curve kept at the upper left; the window's vapour rising off its face; the tunnel in the
// world from its window's first frame and never inside its wall; the far end never reached; the courses
// streaming out of it and past the lens, born unseen; the wall wiping in from its far end by its own ring;
// the comet of dust kept at the head's lower right; the tremor at the tear; the tunnel gone before the
// next window; every state a function of the instant.
//
//   node stages/stage4/snapshots/tunnel.mjs <the project, as a file URL>
//
// Exit 0 when every bound holds, 1 and the failed lines otherwise. What only a still can say — that the
// wall reads as racks, its light as wires and the curve's tube is drawn — is snapshots/measure.py's.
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
const { paramOf } = await import(`${root}/film/systems/curve.js`);
const { makeRacks } = await import(`${root}/film/devices/racks.js`);

const OFF_THE_AXIS = 60; // px: the camera's distance from the tunnel's axis as the hold opens (the frame is taken one frame into the recoil)
const CLEAR_OF_THE_WALL = 300; // px: the least between the camera and the staves' faces through the hold
const OFF_IT = 150; // px: how far the glide takes the camera off the axis
const UNDER = 1500; // px: how far under the head's dock the camera stands through the hold, along the picture's up
const REACH = 6000; // px: the least between the camera and the far end through the hold
const OPENING = [430, 530]; // px on the film: the far end's radius through the hold
const FLIGHT = 5; // courses that pass the camera over the still-camera hold, k 30 to 90
const STREAM = 60; // px a frame: the least the conveyor runs through the hold
const UNSEEN = 30; // px: a course closer than this to the far end is not drawn yet
const UPPER_LEFT = [330, 830]; // px on the film: where the glide carries the head, x at most and y at most
const KEPT = 30; // px the head may leave the place the glide carried it to, from the hold's first frame to the tear
const TREMOR = 15; // px the camera trembles at the tear
const FLUNG = 1000; // px a frame: the conveyor at the tear
const TEARING = 200; // staves still drawn in mid-tear
const EDGE = 150; // px: the wipe's soft edge, past which nothing of the wall is drawn
const VAPOUR = { least: 500, rise: [50, 84], wide: 160, tight: 20 }; // streaks drawn at once; their run under the shutter, px; a birth's stray beyond the window's side; the comet's heart's radius
const COMET_AT = [
  [75, 120],
  [50, 100],
]; // px on the film: the comet's heart from the head, right and below, from the hold's first frame (the reference's at its stand: 97, 74) // px on the film: the comet's heart from the head, right and below (the reference's at the stand: 97, 74)
const TRAIL = 60; // px on the film: the least the ridden stretch stands below the head, coming toward the camera
const FOCAL = FILM.height / 2 / Math.tan((LENS.fov * Math.PI) / 360);

const rig = makeCameraSystem(THREE);
const node = NODES.find((n) => n.id === "s09");
const PULSE = node.change.arrive;
const beats = node.camera?.beats ?? [];
const materials = makeMaterials(THREE);
const tunnel = makeRacks(THREE, materials);
const { racks, dust } = tunnel.sets;
const { radius, pitch, far, length, send, tear } = tunnel.tunnel;
const { comet, discs, motes } = tunnel.count;
const first = { comet: 0, discs: comet, motes: comet + discs, vapour: comet + discs + motes };
const frame = rig.stationFrameAt((PULSE + 1) / FILM.fps);
const e = frame.basis.elements;
const axes = [0, 4, 8].map((i) => new THREE.Vector3(e[i], e[i + 1], e[i + 2]));
// The window before the slot as its device stands (devices/panel.js · PANEL, PARK_ABOVE): a plane of its
// size, its centre 68 px over slot 8's dock, set as the mount sets it — the device reads the real one so.
// Its station's up is the picture's up of the frontal stand: the one the low stand is measured under.
const before = NODES.find((n) => n.id === "s08");
const frame8 = rig.stationFrameAt((before.change.arrive + 1) / FILM.fps);
const frontal = new THREE.Vector3().setFromMatrixColumn(frame8.basis, 1);
const panel = new THREE.Group();
panel.add(new THREE.Mesh(new THREE.PlaneGeometry(797 * PIXEL, 1045 * PIXEL)));
panel.quaternion.setFromRotationMatrix(frame8.basis);
panel.position.copy(frame8.origin).addScaledVector(frontal, 68 * PIXEL);
new THREE.Scene().add(tunnel.object, panel);
tunnel.object.quaternion.setFromRotationMatrix(frame.basis);
tunnel.object.position
  .copy(frame.origin)
  .sub(tunnel.park.clone().applyQuaternion(tunnel.object.quaternion));
// The curve behind the head: the docks of the three stations before, where the ridden stretch runs.
const station8 = paramOf(NODES.find((n) => n.id === "s08"));
const behind = [0, 0.002, 0.004, 0.008].map((back) => ({
  id: `s08 - ${back}`,
  at: rig.curve.pointAt(station8 - back),
}));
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
  // How far down the sight a point stands, px: the depth the eye reads (a clip depth is not linear).
  const sight = pose.target.clone().sub(pose.position).normalize();
  const depthOf = (point) => point.clone().sub(pose.position).dot(sight) / PIXEL;
  const head = { x: 0, y: 0, front: false };
  project(...rig.headAt(t).toArray(), head);
  // The device's frame is the station's, its origin on the axis STATION_AIM above the head's park.
  const eye = new THREE.Vector3()
    .copy(pose.position)
    .sub(frame.origin)
    .addScaledVector(axes[1], -STATION_AIM * PIXEL);
  const place = [0, 1, 2].map((i) => eye.dot(axes[i]) / PIXEL);
  tunnel.play(k, rig.headRideAt(t), rig.travelAt(t), (out) => out.set(...place), panel);
  const blocks = [];
  for (let n = 0; n < racks.count; n++) {
    racks.getMatrixAt(n, m);
    m.decompose(p, q, s);
    blocks.push({
      r: Math.hypot(p.x, p.y) / PIXEL,
      along: p.z / PIXEL - length / 2 - far,
      z: p.z / PIXEL,
      scale: s.x,
      fade: racks.geometry.attributes.fade.getX(n),
    });
  }
  // Out of the world the device's last state stays in its buffers: nothing of it is drawn.
  const { position, tail, look } = dust.mesh.geometry.attributes;
  const things = [];
  for (let i = 0; i < look.count / 4 && tunnel.object.children[0].visible; i++) {
    const v = i * 4;
    if (look.getY(v) <= 0) continue;
    things.push({
      i,
      at: new THREE.Vector3(position.getX(v), position.getY(v), position.getZ(v)).divideScalar(
        PIXEL,
      ),
      back: new THREE.Vector3(tail.getX(v), tail.getY(v), tail.getZ(v)).divideScalar(PIXEL),
    });
  }
  return {
    k,
    shown: tunnel.object.children[0].visible,
    head,
    eye: new THREE.Vector3(...place),
    seat: pose.position.clone(),
    under: pose.position.clone().sub(frame.origin).dot(frontal) / PIXEL,
    elev: rig.moveAt(t).elevDeg ?? rig.moveAt(t).elev,
    zoom: rig.moveAt(t).zoom,
    shake: rig.shakeAt(t),
    wipe: tunnel.uniforms.wipe.value,
    dark: tunnel.uniforms.fade.value,
    slide: tunnel.speed(k),
    blocks,
    things,
    trail: behind.map((b) => {
      const film = project(b.at.x, b.at.y, b.at.z);
      return { id: b.id, x: film.x, y: film.y, front: film.front, depth: depthOf(b.at) };
    }),
    headDepth: depthOf(rig.headAt(t)),
  };
}
const drawn = (b) => b.scale > 0 && b.fade > 0;
const of = (s, kind) =>
  s.things.filter((d) => d.i >= first[kind] && d.i < first[kind] + tunnel.count[kind]);
// Where a kind of dust stands on the film: its drawn things' middle, through the pose of that instant.
const heart = (s, kind) => {
  const at = of(s, kind)
    .reduce((sum, d) => sum.add(d.at), new THREE.Vector3())
    .divideScalar(Math.max(1, of(s, kind).length));
  const film = rig.projectAt(
    (PULSE + s.k) / FILM.fps + 1e-6,
    tunnel.object.localToWorld(at.clone().multiplyScalar(PIXEL)),
  );
  return { at, film };
};

say(
  beats.length === 3,
  `the table carries slot 9's three beats (${beats.map((b) => b.name).join(", ")}); run tools/clock/generate.py otherwise`,
);

// K12: the tunnel is in the world on its window's first frame, nothing yet showing: it wipes in over the dive.
const firstFrame = stand(node.f0 - PULSE);
say(
  firstFrame.shown && firstFrame.wipe === 0 && !stand(send - 1).shown && stand(send).shown,
  `K12 · the tunnel is in the world on its window's first frame (k${node.f0 - PULSE}), nothing yet showing (the wipe ${firstFrame.wipe} px); the device comes into the world with the window's vapour (k${send})`,
);

// The low stand (A36): the elevation taken over the draw-back, the camera under the curve, on the axis.
const swing = [-16, -12, -6, 0, 12, 60].map(stand);
say(
  swing[0].elev > 0 && swing.slice(2).every((s) => s.elev < -45) && swing[0].elev > swing[1].elev,
  `A36 · the stand is a low angle, taken over the dash's draw-back: the elevation ${swing.map((s) => s.elev.toFixed(0)).join("/")}° at k-16/-12/-6/0/12/60 — the camera drops under the curve as it draws back, and the dive runs in on the low ray`,
);
const hold = [12, 30, 60, 80].map(stand);
say(
  hold.every((h) => h.under <= -UNDER),
  `A36 · through the hold the camera stands under the curve: ${Math.min(...hold.map((h) => h.under)).toFixed(0)} to ${Math.max(...hold.map((h) => h.under)).toFixed(0)} px under the head's dock along the picture's up (from ${UNDER} under)`,
);
say(
  hold[0].eye.x ** 2 + hold[0].eye.y ** 2 < OFF_THE_AXIS ** 2,
  `K23 · as the hold opens the camera stands on the tunnel's axis: (${hold[0].eye.x.toFixed(1)}, ${hold[0].eye.y.toFixed(1)}) px from it (from ${OFF_THE_AXIS})`,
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
  `A28 · through the hold (k30–90) every stave drawn in two frames runs up the tunnel at the conveyor's pace: ${slow} slower than ${STREAM} px; ${passed.toFixed(1)} courses pass (from ${FLIGHT})`,
);
const unseen = [10, 40, 70, 100]
  .flatMap((k) => stand(k).blocks)
  .filter((b) => b.along < -1 || (b.along < UNSEEN && b.fade > 0.01)).length;
say(
  unseen === 0,
  `a course is born unseen at the far end: ${unseen} staves behind it or more than 1 % drawn within ${UNSEEN} px of it, over k10–100`,
);

// The wipe: from the far end outward, each course by its own ring on the film, before the crash.
const wipes = Array.from({ length: 11 }, (_, i) => stand(-12 + i));
const corner = Math.hypot(FILM.width, FILM.height) / 2 + 150;
say(
  wipes[0].wipe === 0 &&
    wipes.at(-1).wipe >= corner &&
    wipes.every((w, i) => i === 0 || w.wipe >= wipes[i - 1].wipe),
  `the wall wipes in from the far end to the frame's corners: ${wipes[0].wipe} px at k-12 to ${wipes.at(-1).wipe.toFixed(0)} px at k-2 (the frame's corners and the soft edge: ${corner.toFixed(0)}), never shrinking`,
);
const beyond = wipes
  .slice(1)
  .flatMap((now) =>
    now.blocks.filter(
      (b) =>
        drawn(b) &&
        (b.r * FOCAL) / Math.max(now.eye.z - b.z, 1) > now.wipe + EDGE &&
        Math.abs(b.z) < far * 2,
    ),
  ).length;
say(
  beyond === 0 && wipes.slice(4).some((now) => now.blocks.some(drawn)),
  `no course is drawn past the wipe while the tunnel wipes in: ${beyond} staves with a ring on the film wider than the wipe and its edge over k-11 to -2, with the far courses showing from k-8`,
);

// K13: the head on its park as the hold opens, no tremor through the glide, the station frame its own.
const opened = hold[0];
say(
  hold.every((h) => h.head.front) &&
    Math.abs(opened.head.x - FILM.width / 2) <= 2 &&
    opened.head.y - FILM.height / 2 >= 60 &&
    opened.head.y - FILM.height / 2 <= 110,
  `K13 · the head is on the stand as the hold opens, (${opened.head.x.toFixed(1)}, ${opened.head.y.toFixed(1)}) on the film — the centre line, ${STATION_AIM} px below the centre foreshortened by the low ray — and in front of the camera`,
);
say(
  hold.every((h) => h.shake === 0 && h.zoom >= 1 && h.zoom <= 1.1),
  `K13 · the camera carries no tremor through the glide (${hold.map((h) => h.shake).join("/")}) at ×${hold.map((h) => h.zoom.toFixed(2)).join("/")}`,
);

// A36: the glide carries the head to the upper left and keeps it there; the curve behind it stays in the
// picture, running down toward the camera.
const kept = [72, 80, 100, 110].map(stand);
const place = kept[0].head;
say(
  kept.every(
    (s) =>
      s.head.x <= UPPER_LEFT[0] &&
      s.head.y <= UPPER_LEFT[1] &&
      Math.hypot(s.head.x - place.x, s.head.y - place.y) <= KEPT,
  ),
  `A36 · the glide carries the head to the upper left and keeps it there to the tear: (${place.x.toFixed(0)}, ${place.y.toFixed(0)}) on the film at k72 (within ${UPPER_LEFT.join(" × ")}), within ${Math.max(...kept.map((s) => Math.hypot(s.head.x - place.x, s.head.y - place.y))).toFixed(1)} px of it at k80/100/110 (from ${KEPT})`,
);
const trail = kept[0].trail;
const downhill = trail.every(
  (point, i) =>
    point.front && (i === 0 || (point.y > trail[i - 1].y && point.depth < trail[i - 1].depth)),
);
say(
  downhill &&
    trail[0].y - place.y >= TRAIL &&
    trail[0].x >= -60 &&
    trail[0].x <= 420 &&
    trail[1].y <= FILM.height &&
    trail.at(-1).depth < kept[0].headDepth,
  `A37 · the curve behind the head runs down the picture toward the camera: slot 8's dock on the film at (${trail[0].x.toFixed(0)}, ${trail[0].y.toFixed(0)}), ${(trail[0].y - place.y).toFixed(0)} px under the head (from ${TRAIL}); then ${trail
    .slice(1)
    .map((point) => `(${point.x.toFixed(0)}, ${point.y.toFixed(0)})`)
    .join(
      ", ",
    )} down the stretch, each lower on the film and nearer the lens — the last of them at ${((1 - trail.at(-1).depth / kept[0].headDepth) * 100).toFixed(0)} % less depth than the head`,
);

// A35: the window's vapour rises off its face up the window's own up, and is gone by the head's strike.
const pane = tunnel.window(panel);
const rising = [-24, -18, -12].map(stand);
const streaks = rising.flatMap((now) => of(now, "vapour"));
const climb = streaks.map((d) => d.at.distanceTo(d.back));
const alongUp = streaks.every((d) => {
  const run = d.at.clone().sub(d.back).normalize();
  return run.dot(pane.up) > 0.99;
});
const strayBirth = streaks.filter((d) => {
  const from = d.back.clone().sub(pane.at);
  return (
    Math.abs(from.dot(pane.right)) > pane.w / 2 + VAPOUR.wide || from.dot(pane.up) < -pane.h / 2 - 2
  );
}).length;
const alive = rising.map((now) => of(now, "vapour").length);
const grown = climb.filter((r) => r >= VAPOUR.rise[0]).length;
say(
  alive.every((n) => n >= VAPOUR.least) &&
    Math.max(...climb) <= VAPOUR.rise[1] &&
    grown >= streaks.length * 0.9 &&
    alongUp &&
    strayBirth === 0 &&
    of(stand(send - 1), "vapour").length === 0 &&
    of(stand(1), "vapour").length === 0,
  `A35 · the window's vapour rises off its face, up the window's own up: ${alive.join("/")} streaks drawn at k-24/-18/-12 (from ${VAPOUR.least}), ${((grown / streaks.length) * 100).toFixed(0)} % of them climbing ${VAPOUR.rise.join("–")} px under the shutter and none longer (the rest are younger than the exposure, their tails at their births), ${strayBirth} born outside the window's width or below its foot (${pane.w.toFixed(0)} × ${pane.h.toFixed(0)} px); none before k${send}, none on the strike's next frame`,
);

// A37: the comet of dust kept at the head's lower right through the flight, and nowhere before the tunnel.
const cometAt = [12, 40, 72, 100].map((k) => stand(k));
const hearts = cometAt.map((now) => heart(now, "comet").film);
const fromHead = cometAt.map((now, i) => [hearts[i].x - now.head.x, hearts[i].y - now.head.y]);
const placed = fromHead.slice(2);
say(
  fromHead.every(([x, y]) => x > 0 && y > 0) &&
    placed.every(
      ([x, y]) =>
        x >= COMET_AT[0][0] && x <= COMET_AT[0][1] && y >= COMET_AT[1][0] && y <= COMET_AT[1][1],
    ),
  `A37 · the comet keeps to the head's lower right through the flight and stands where the reference's core does once the glide has carried the camera: ${fromHead.map(([x, y]) => `(${x.toFixed(0)}, ${y.toFixed(0)})`).join(", ")} px right and below it at k12/40/72/100 (within ${COMET_AT[0].join("–")}, ${COMET_AT[1].join("–")} from the hold's first frame)`,
);
const specks = cometAt.map((now) => of(now, "comet").length);
const centre = heart(cometAt[2], "comet").at;
const tight = of(cometAt[2], "comet").filter((d) => d.at.distanceTo(centre) < VAPOUR.tight).length;
say(
  specks.every((n) => n >= comet * 0.9) &&
    tight >= comet / 2 &&
    ["comet", "discs", "motes"].every((kind) => of(stand(-13), kind).length === 0),
  `A37 · the comet is drawn whole through the hold (${specks.join("/")} of ${comet} specks at k12/40/72/100), dense at its heart (${tight} within ${VAPOUR.tight} px of its centre at k72, from ${comet / 2}); nothing of it before the tunnel wipes in (k-13)`,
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
const last = node.f1 - PULSE;
const next = stand(last);
say(
  tear === last - 8 && stand(last - 1).shown,
  `A36 · the tunnel is whole to eight frames before the next window and in the world to its last frame: the tear at k${tear} of a window that ends at k${last - 1}`,
);
say(
  !next.blocks.some(drawn) && next.dark === 0 && next.things.length === 0 && !stand(last + 2).shown,
  `K12 · nothing of the tunnel is drawn on the next window's first frame (k${last}): ${next.blocks.filter(drawn).length} staves, ${next.things.length} dust, the dark at ${next.dark}; none in the world two frames later`,
);

// Every state a function of the instant: the same instant sought alone and after its neighbours.
const fingerprint = (s) =>
  JSON.stringify([
    s.blocks.map((b) => [b.r, b.along, b.scale, b.fade]),
    s.things.map((d) => [d.i, d.at.x, d.at.y, d.at.z]),
    s.wipe,
    s.dark,
  ]);
const alone = fingerprint(stand(50));
const vapourAlone = fingerprint(stand(-26));
stand(-6);
stand(tear + 3);
stand(12);
say(
  alone === fingerprint(stand(50)) && vapourAlone === fingerprint(stand(-26)),
  "a frame sought alone equals the same frame sought after its neighbours: k50 and k-26, with its window, after k-6, the tear and k12",
);

// The look is the system's: the clone carries the solid's light and takes the instance's matrix.
say(
  racks.material.uniforms.head === materials.solid("panel").uniforms.head &&
    racks.material.fragmentShader.includes("max(dot(n,") &&
    racks.material.vertexShader.includes("instanceMatrix * vec4(position"),
  "the racks are lit by the system's solid: the clone shares its head's light and takes each instance's matrix",
);

// The motes ride inside the tunnel and before the camera.
const mid = stand(50);
const inside = of(mid, "motes").filter(
  (d) => Math.hypot(d.at.x, d.at.y) < radius && d.at.z < mid.eye.z,
).length;
say(
  inside >= 300 && mid.things.length <= comet + discs + motes,
  `the motes ride inside the tunnel (${inside} of ${motes} drawn before the camera at k50, from 300)`,
);

if (failed.length) {
  console.log(`K12, K13, the tunnel · FAIL, ${failed.length} line(s)`);
  exit(1);
} else console.log("K12, K13, the tunnel · PASS");
