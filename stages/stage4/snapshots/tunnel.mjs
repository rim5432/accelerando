// Stage 4 · K12, K13 and slot 9's own tunnel, computed from the rig without a browser, with the racks'
// instances and dust read back from the device, entered as the mount enters it (`play` only while its
// parts draw) and the trail driven as world.html drives it: the camera holds on slot 8's stand to f839,
// swings up, and slides into the tunnel on a path of seven poses — the picture turning 128° about the
// view ray, the stand at −50° — to land on the hold without the rig's crash and recoil; the head comes
// in from the upper left with the trail of light it leaves behind it; the window's particles lift off
// its face ahead of it and are gone into the throat; the tunnel wipes in from its far end as the camera
// comes, the courses stream out of the dark and past the lens, born unseen; the sparks burst on the
// pulse and stream back up the road, and flares a second time on the road; the far end carries a heart of
// fine grains still while the courses run past it; the comet keeps to the head's lower right; the tunnel is flung at
// the tear and gone before the next window; every state a function of the instant.
//
//   node stages/stage4/snapshots/tunnel.mjs <the project, as a file URL>
//
// Exit 0 when every bound holds, 1 and the failed lines otherwise. What only a still can say — that the
// wall reads as racks, its light as wires and the trail reads as the road — is snapshots/measure.py's.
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
const { makeCurveTrail, paramOf } = await import(`${root}/film/systems/curve.js`);
const { changeAt } = await import(`${root}/film/systems/change.js`);
const { journeyAt } = await import(`${root}/film/systems/journey.js`);
const { makeRacks } = await import(`${root}/film/devices/racks.js`);

const OPEN_JUMP = 12; // px: the most the camera or its aim moves from the window before's rest to the path's first pose
const LAND_JUMP = 1; // px: the most the camera moves from the path's last pose to the hold's first
const RECOIL = [0.95, 1.001]; // the magnification at the landing: no crash's recoil; the glide's own ease is 5e-5 up by the hold's first frame
const DOCK_AT = [474, 909]; // px on the film: the head on its dock at the pulse
const GLIDE_TO = [294, 886]; // px on the film: where the glide carries the head
const KEPT = 30; // px: how far the head may leave the glide's place, to the tear
const ROLL = 128; // deg: the stand's turn about the view ray, ±1
const ELEV = -50; // deg: the stand's elevation off the board's plane, ±0.5
const UNDER = 1500; // px: how far under the head's dock the camera stands through the hold, along the world's up
const ON_AXIS = 420; // px: the camera's distance from the tunnel's axis as the hold opens — under the stand's roll the aim rides the unrolled up and the tunnel's anchor the rolled one
const CLEAR_OF_THE_WALL = 300; // px: the least between the camera and the staves' faces through the hold
const REACH = 6000; // px: the least between the camera and the far end through the hold
const OPENING = [430, 530]; // px on the film: the far end's radius through the hold
const FLIGHT = 5; // courses that pass the camera over k30–90
const STREAM = 60; // px a frame: the least the conveyor runs through the hold
const UNSEEN = 30; // px: a course closer than this to the far end is not drawn yet
const EDGE = 150; // px: the wipe's soft edge, past which nothing of the wall is drawn
const FLUNG = 1000; // px a frame: the conveyor four frames into the tear
const TEARING = 200; // staves still drawn in mid-tear
const TREMOR = 15; // px the camera trembles at the tear
const VAPOUR = { least: 120, tail: 240, wide: 30, cone: 35, share: 0.85 }; // drawn at once; the longest tail (the true run under the shutter, capped at 220 in the device) and the widest dot (a faint mist disc near the lens), px; the run's cone off the window's up, and how many run inside it
const SPARKS = { first: 80, kept: [40, 900], share: 0.8, bearing: [-0.755, 0.656] }; // alive on the pulse's next frame; drawn through the hold; the stream's share up-left of the head; the up-left unit in the device's frame
const COMET_AT = [
  [75, 120],
  [50, 100],
]; // px on the film: the comet's heart from the head, right and below, from k72 on (the reference's: 97, 74)
const LIT_LAW = 0.032; // of the clock: the trail's light, the ride × LIT (curve.js · LIT)
const LIT_KEEP = 0.03; // of the clock: the least the trail carries from the pulse on
const HEAD_RING = 2; // px on the film: the trail's first drawn ring from the head
const FINE = 8; // fine rings of the hair that must each climb further up-left than the one before
const EXIT_Y = [380, 580]; // px on the film: where the trail leaves by the left edge
const DISTANCE = 15.5; // camera.js · DISTANCE: the stand's dolly, which a pose's magnification is read against
const AIM = STATION_AIM * PIXEL; // the stand's aim above the dock, world units
const LEAN = 0.25; // camera.js · LEAN: the tangent's turn the picture-up follows
const CROSSING = (20 * Math.PI) / 180; // camera.js · CROSSING
const FOCAL = FILM.height / 2 / Math.tan((LENS.fov * Math.PI) / 360);

const rig = makeCameraSystem(THREE);
const node = NODES.find((n) => n.id === "s09");
const PULSE = node.change.arrive;
const beats = node.camera?.beats ?? [];
const path = node.camera?.path;
const materials = makeMaterials(THREE);
const tunnel = makeRacks(THREE, materials);
const { racks, dust } = tunnel.sets;
const { radius, pitch, far, length, send, tear, born, wipeFor } = tunnel.tunnel;
const count = tunnel.count;
const first = {
  comet: 0,
  discs: count.comet,
  motes: count.comet + count.discs,
  air: count.comet + count.discs + count.motes,
  vapour: count.comet + count.discs + count.motes + count.air,
  sparks: count.comet + count.discs + count.motes + count.air + count.vapour,
  heart: count.comet + count.discs + count.motes + count.air + count.vapour + count.sparks,
};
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
// The trail behind the head, as the world layer holds it (layers/world.html · the stand).
const trail = makeCurveTrail(THREE, rig.curve, paramOf(node));

const failed = [];
const say = (ok, line) => {
  console.log(`${ok ? "ok" : "FAIL"} · ${line}`);
  if (!ok) failed.push(line);
};
const m = new THREE.Matrix4();
const p = new THREE.Vector3();
const q = new THREE.Quaternion();
const s = new THREE.Vector3();
const anchor = (() => {
  const t = rig.curve.tangentAt(paramOf(NODES.find((n) => n.change)));
  return Math.atan2(t.y, t.x);
})();
// The unrolled picture-up (camera.js · axesAt): the world's up turned with the curve's tangent — what
// poseAt's roll turns about the view ray to make the stand's up.
const pictureUp = (journey) => {
  const ease = journey.progress * journey.progress * (3 - 2 * journey.progress);
  const t = rig.curve.tangentAt(journey.from + (journey.s - journey.from) * ease);
  const roll = anchor + LEAN * (Math.atan2(t.y, t.x) - anchor) - CROSSING;
  return new THREE.Vector3(-Math.sin(roll), Math.cos(roll), 0);
};
// The pose's stand elevation (camera.js · poseAt's stand law, inverted): the camera's offset from its
// target against the unrolled up and the stand's dolly. Drop and boom are zero through slot 9's beats.
const standElev = (t, pose, up) => {
  const d = pose.position.clone().sub(pose.target);
  const rise = d.dot(up);
  const level = d.clone().addScaledVector(up, -rise).length();
  const zoom = rig.moveAt(t).zoom;
  return (Math.atan2((rise * zoom + AIM) / DISTANCE, (level * zoom) / DISTANCE) * 180) / Math.PI;
};
const deviceHead = (t) => tunnel.object.worldToLocal(rig.headAt(t).clone()).divideScalar(PIXEL);
// The roll a pose carries about its own view ray (the plain angle between the ups reads small: the
// stand looks up the tunnel, so the unrolled up has a piece along the ray that the roll cannot move).
const rollAbout = (s) => {
  const u = s.up.clone().addScaledVector(s.ray, -s.up.dot(s.ray));
  const v = s.poseUp.clone().addScaledVector(s.ray, -s.poseUp.dot(s.ray));
  return (Math.atan2(new THREE.Vector3().crossVectors(u, v).dot(s.ray), u.dot(v)) * 180) / Math.PI;
};
// The trail's rings on the film at a stand, from the head back: each ring the shader draws, its centre
// slid onto the cut where the ring past it is past the head (curve.js · the ribbon's vertex shader).
function ringFilm(s) {
  const project = rig.projectorAt((PULSE + s.k) / FILM.fps + 1e-6);
  const g = trail.children[1].geometry.attributes;
  const out = [];
  for (let i = g.place.count / 2 - 1; i >= 0; i--) {
    const place = g.place.getX(i * 2);
    if (place > s.cut) continue;
    const at = new THREE.Vector3(g.centre.getX(i * 2), g.centre.getY(i * 2), g.centre.getZ(i * 2));
    const past = g.ahead.getW(i * 2);
    if (past > s.cut)
      at.lerp(
        new THREE.Vector3(g.ahead.getX(i * 2), g.ahead.getY(i * 2), g.ahead.getZ(i * 2)),
        (s.cut - place) / (past - place),
      );
    const f = project(at.x, at.y, at.z);
    out.push({ x: f.x, y: f.y, front: f.front });
  }
  return out;
}
// The tunnel stood at window frame k: the camera in its frame, each stave's place and fade, the dust
// drawn, the trail's state as the world layer would have set it.
function stand(k) {
  const t = (PULSE + k) / FILM.fps + 1e-6; // window frame k is film frame PULSE + k
  const pose = rig.poseAt(t);
  const project = rig.projectorAt(t);
  const journey = journeyAt(t);
  const change = changeAt(journey.node, t);
  const off = journey.node.id === "s09" ? Math.min(1, Math.max(0, (change.gap - 0.18) / 0.12)) : 0;
  trail.set(journey.s, change.since, off);
  const head = { x: 0, y: 0, front: false };
  project(...rig.headAt(t).toArray(), head);
  const up = pictureUp(journey);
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
      wide: look.getX(v),
    });
  }
  const run = trail.children[1].material.uniforms;
  return {
    k,
    shown: tunnel.object.children[0].visible,
    head,
    eye: new THREE.Vector3(...place),
    under: (pose.position.y - frame.origin.y) / PIXEL,
    ray: pose.target.clone().sub(pose.position).normalize(),
    poseUp: pose.up,
    up,
    elev: standElev(t, pose, up),
    zoom: rig.moveAt(t).zoom,
    shake: rig.shakeAt(t),
    wipe: tunnel.uniforms.wipe.value,
    dark: tunnel.uniforms.fade.value,
    slide: tunnel.speed(k),
    off,
    lit: run.lit.value,
    cut: run.cut.value,
    trailOn: trail.visible,
    blocks,
    things,
  };
}
const drawn = (b) => b.scale > 0 && b.fade > 0;
const of = (s, kind) =>
  s.things.filter((d) => d.i >= first[kind] && d.i < first[kind] + count[kind]);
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
// A stave shows only inside the wipe's own ring: its radius on the film, as the shader cuts it.
const showing = (s) =>
  s.blocks.filter((b) => drawn(b) && (b.r * FOCAL) / Math.max(s.eye.z - b.z, 1) < s.wipe).length;

// 1 · the table carries the stand and the path the film is built on.
say(
  beats.length === 3 &&
    beats.map((b) => b.name).join(", ") === "glide, hold, leave" &&
    path.poses.length === 7 &&
    path.poses[0].f === 836 &&
    path.poses.at(-1).f === 864 &&
    node.camera.elev === ELEV &&
    node.camera.roll === -ROLL,
  `the table carries slot 9's stand and path: the beats ${beats
    .map((b) => `${b.name} f${b.f0}–${b.f1}`)
    .join(
      ", ",
    )}, the path's ${path.poses.length} poses f${path.poses[0].f}–${path.poses.at(-1).f}, elev ${node.camera.elev}°, roll ${node.camera.roll}°; run tools/clock/generate.py otherwise`,
);

// 2 · the path opens where the window before stands: held, not cut in.
const rest = [835, 836].map((f) => rig.poseAt(f / FILM.fps + 1e-6));
const openJump = rest[0].position.distanceTo(rest[1].position) / PIXEL;
const aimJump = rest[0].target.distanceTo(rest[1].target) / PIXEL;
say(
  openJump < OPEN_JUMP && aimJump < OPEN_JUMP,
  `the path opens where the window before stands: the camera moves ${openJump.toFixed(1)} px and its aim ${aimJump.toFixed(1)} px between f835 and f836 (from ${OPEN_JUMP})`,
);

// 3 · the path lands on the hold: no jump, and none of the rig's crash and recoil.
const land = [864, 865].map((f) => rig.poseAt(f / FILM.fps + 1e-6));
const landMove = land[0].position.distanceTo(land[1].position) / PIXEL;
const mags = [864, 865].map((f) => rig.moveAt(f / FILM.fps + 1e-6).zoom);
say(
  landMove < LAND_JUMP && mags.every((z) => z >= RECOIL[0] && z <= RECOIL[1]),
  `the path lands on the hold without the rig's crash and recoil: the camera moves ${landMove.toFixed(2)} px between f864 and f865 (from ${LAND_JUMP}), the magnification ×${mags.map((z) => z.toFixed(4)).join(" → ")} (from ${RECOIL.join("–")})`,
);

// 4 · the head is off the film through the turn, back at the left edge by f856, and on its dock at the pulse.
const away = [];
let nearEdge = -Infinity;
let nearAt = 0;
for (let f = 846; f <= 854; f++) {
  const head = stand(f - PULSE).head;
  const edge = head.front
    ? Math.min(head.x, FILM.width - head.x, head.y, FILM.height - head.y)
    : -Infinity;
  away.push(edge);
  if (edge > nearEdge) {
    nearEdge = edge;
    nearAt = f;
  }
}
const enters = stand(856 - PULSE).head;
const dock = stand(0).head;
const inside = (h) => h.front && h.x >= 0 && h.x <= FILM.width && h.y >= 0 && h.y <= FILM.height;
say(
  away.every((d) => d < 0) &&
    inside(enters) &&
    Math.hypot(dock.x - DOCK_AT[0], dock.y - DOCK_AT[1]) <= 3,
  `the head's centre is off the film f846–854 (its nearest ${(-nearEdge).toFixed(0)} px out, at f${nearAt}), back inside at f856 (${enters.x.toFixed(0)}, ${enters.y.toFixed(0)}), and on its dock at the pulse (${dock.x.toFixed(1)}, ${dock.y.toFixed(1)} on the film, from (${DOCK_AT.join(", ")}) within 3)`,
);

// 5 · the stand is the table's: the roll about the view ray, the elevation under the curve, the depth under the dock.
const rollAt = [12, 72].map((k) => stand(k));
const rolls = rollAt.map((s) => Math.abs(rollAbout(s)));
const elevAt = [0, 12, 60, 100].map((k) => stand(k));
const underAt = [12, 30, 60, 80].map((k) => stand(k));
say(
  rolls.every((r) => Math.abs(r - ROLL) <= 1) &&
    elevAt.every((s) => Math.abs(s.elev - ELEV) <= 0.5) &&
    underAt.every((s) => s.under <= -UNDER),
  `the stand is the table's: the picture's up ${rolls.map((r) => r.toFixed(1)).join("/")}° off the unrolled up at k12/72 (from ${ROLL} ± 1), the elevation ${elevAt.map((s) => s.elev.toFixed(1)).join("/")}° at k0/12/60/100 (from ${ELEV} ± 0.5), ${Math.min(
    ...underAt.map((s) => -s.under),
  ).toFixed(
    0,
  )} to ${Math.max(...underAt.map((s) => -s.under)).toFixed(0)} px under the head's dock along the world's up at k12/30/60/80 (from ${UNDER})`,
);

// 6 · K13: the glide carries the head to its place and keeps it, without tremor, at a steady magnification.
const kept = [72, 80, 100, 110].map((k) => stand(k));
const drift = kept.map((s) => Math.hypot(s.head.x - GLIDE_TO[0], s.head.y - GLIDE_TO[1]));
const quiet = [];
for (let k = 12; k <= 80; k++) quiet.push(stand(k).shake);
const zooms = [12, 30, 60, ...kept.map((s) => s.k)].map((k) => stand(k).zoom);
say(
  drift.every((d) => d <= KEPT) &&
    quiet.every((n) => n === 0) &&
    zooms.every((z) => z >= 0.95 && z <= 1.1),
  `K13 · the glide carries the head to (${GLIDE_TO.join(", ")}) and keeps it there to the tear: ${drift
    .map((d) => d.toFixed(1))
    .join(
      "/",
    )} px off it at k72/80/100/110 (from ${KEPT}); no tremor over k12–80 (the most ${Math.max(...quiet).toFixed(0)} px); the magnification ×${Math.min(...zooms).toFixed(3)}–${Math.max(...zooms).toFixed(3)} (from 0.95–1.1)`,
);

// 7 · K12: the tunnel enters with the window's particles; the wall wipes in from the far end, the dark with it.
const wipes = Array.from({ length: wipeFor + 1 }, (_, i) => stand(born + i)); // the wipe's first frame to its last
const firstCourse = wipes.findIndex((now) => showing(now) > 0);
const corner = Math.hypot(FILM.width, FILM.height) / 2;
say(
  stand(send).shown &&
    !stand(send - 1).shown &&
    stand(node.f0 - PULSE).shown &&
    wipes[0].wipe === 0 &&
    showing(wipes[0]) === 0 &&
    wipes.at(-1).wipe >= corner &&
    wipes.every((w, i) => i === 0 || w.wipe >= wipes[i - 1].wipe) &&
    wipes.at(-1).dark >= 0.9,
  `K12 · the tunnel is in the world with the window's particles (k${send}, not at k${send - 1}) and on the window's first frame (k${node.f0 - PULSE}); no stave shows at k${born} (the wipe ${wipes[0].wipe} px, ${showing(wipes[0])} staves inside it); the wall wipes in from the far end to the frame's corners: ${wipes.at(-1).wipe.toFixed(0)} px at k${born + wipeFor} (the corners: ${corner.toFixed(0)}), never shrinking, the dark's fade at ${wipes.at(-1).dark.toFixed(2)} (from 0.9)`,
);

// 8 · nothing of the wall ahead of the wipe and its soft edge.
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
  beyond === 0 && firstCourse > 0,
  `no course is drawn past the wipe and its soft edge while the wall wipes in: ${beyond} staves with a ring on the film wider than the wipe and ${EDGE} px over k${born + 1}…${born + wipeFor}, with the far courses showing from k${born + firstCourse}`,
);

// 9 · A36/K23: the camera rides the axis through the hold and never meets the wall or the far end.
const hold = [0, 12, 30, 60, 80].map((k) => stand(k));
const nearest = Math.min(...hold.map((h) => radius - Math.hypot(h.eye.x, h.eye.y)));
const offAxis = Math.max(...hold.map((h) => Math.hypot(h.eye.x, h.eye.y)));
const reach = Math.min(...hold.map((h) => h.eye.z - far));
const openings = hold.map((h) => (FOCAL * radius) / (h.eye.z - far));
say(
  Math.hypot(hold[0].eye.x, hold[0].eye.y) <= ON_AXIS &&
    nearest >= CLEAR_OF_THE_WALL &&
    reach >= REACH &&
    openings.every((o) => o >= OPENING[0] && o <= OPENING[1]),
  `A36/K23 · the camera keeps near the tunnel's axis and never meets its wall or its far end: (${hold[0].eye.x.toFixed(0)}, ${hold[0].eye.y.toFixed(0)}) px off the axis as the hold opens (from ${ON_AXIS}), ${nearest.toFixed(0)} px from the staves' faces at its nearest through the hold (from ${CLEAR_OF_THE_WALL}, ${offAxis.toFixed(0)} px off at the glide's end), the far end ${reach.toFixed(0)} px away at its nearest (from ${REACH}), its radius on the film ${Math.min(...openings).toFixed(0)}–${Math.max(...openings).toFixed(0)} px (from ${OPENING.join("–")})`,
);

// 10 · A28: the flight — whole courses stream toward the camera, born unseen at the far end.
const flight = Array.from({ length: 61 }, (_, i) => stand(30 + i));
const ran = [];
for (let i = 1; i < flight.length; i++)
  for (let n = 0; n < racks.count; n++) {
    const now = flight[i].blocks[n];
    const was = flight[i - 1].blocks[n];
    if (drawn(now) && drawn(was)) ran.push(now.along - was.along);
  }
const slow = ran.reduce((sum, d) => sum + (d < STREAM ? 1 : 0), 0);
const fastest = ran.reduce((a, b) => Math.max(a, b), -Infinity);
const passed = flight.reduce((sum, s, i) => (i ? sum + s.slide : 0), 0) / pitch;
const unseen = [10, 40, 70, 100]
  .flatMap((k) => stand(k).blocks)
  .filter((b) => b.along < -1 || (b.along < UNSEEN && b.fade > 0.01)).length;
say(
  slow === 0 && passed >= FLIGHT && unseen === 0,
  `A28 · through the hold (k30–90) every stave drawn in two frames runs toward the camera: ${slow} slower than ${STREAM} px a frame, the fastest ${fastest.toFixed(0)} px; ${passed.toFixed(1)} courses pass (from ${FLIGHT}); a course is born unseen: ${unseen} staves behind the far end or more than 1 % lit within ${UNSEEN} px of it, over k10–100`,
);

// 11 · the tear: the fling, the tremor, and nothing drawn by the next window's first frame.
const tearing = stand(tear + 4);
const tremble = Math.max(...Array.from({ length: 6 }, (_, i) => stand(tear + i).shake));
const last = node.f1 - PULSE;
const next = stand(last);
say(
  tearing.slide >= FLUNG &&
    tearing.blocks.filter(drawn).length >= TEARING &&
    tremble >= TREMOR &&
    !next.blocks.some(drawn) &&
    next.dark === 0 &&
    next.things.length === 0 &&
    !stand(last + 2).shown,
  `the tunnel is flung at k${tear} of a window ending at k${last - 1}: the conveyor at ${tearing.slide.toFixed(0)} px a frame at k${tear + 4} (from ${FLUNG}), ${tearing.blocks.filter(drawn).length} staves tearing (from ${TEARING}), the tremor ${tremble.toFixed(1)} px at its most (from ${TREMOR}); nothing drawn on the next window's first frame (k${last}: ${next.blocks.filter(drawn).length} staves, ${next.things.length} dust, the dark at ${next.dark}), none in the world two frames later`,
);

// 12 · the window's particles: a field of clean dashes at their light to the middle of their flight, rising up the
// window's own up, then fading as they fan into the throat.
const pane = tunnel.window(panel);
const rising = [-27, -22, -17].map((k) => stand(k));
const counts = rising.map((s) => of(s, "vapour").length);
const tails = rising.flatMap((s) => of(s, "vapour").map((d) => d.at.distanceTo(d.back)));
const wides = rising.flatMap((s) => of(s, "vapour").map((d) => d.wide));
const young = of(stand(-30), "vapour");
const cone = young.filter(
  (d) =>
    d.at.clone().sub(d.back).normalize().dot(pane.up) >= Math.cos((VAPOUR.cone * Math.PI) / 180),
).length;
const longest = tails.reduce((a, b) => Math.max(a, b), -Infinity);
const widest = wides.reduce((a, b) => Math.max(a, b), -Infinity);
say(
  counts.every((n) => n >= VAPOUR.least) &&
    of(stand(send), "vapour").length === 0 &&
    of(stand(send - 1), "vapour").length === 0 &&
    [-10, -6, 0].every((k) => of(stand(k), "vapour").length === 0) &&
    longest <= VAPOUR.tail &&
    widest <= VAPOUR.wide &&
    cone >= young.length * VAPOUR.share,
  `the window's particles: ${counts.join("/")} drawn at k-27/-22/-17 (from ${VAPOUR.least}), none at k${send} or before, none from k-10 on; the longest tail ${longest.toFixed(1)} px (from ${VAPOUR.tail}), the widest dot ${widest.toFixed(1)} px (from ${VAPOUR.wide}); at k-30 ${((cone / young.length) * 100).toFixed(1)} % of the ${young.length} drawn run within ${VAPOUR.cone}° of the window's up (from ${VAPOUR.share * 100} %)`,
);

// 13 · the sparks: a burst on the pulse, then the stream thrown back up the road the head came by.
const burst = of(stand(1), "sparks");
const sparkCounts = [12, 40, 72, 100].map((k) => of(stand(k), "sparks").length);
const at30 = stand(30);
const head30 = deviceHead((PULSE + 30) / FILM.fps + 1e-6);
const stream = of(at30, "sparks").filter((d) => d.i >= first.sparks + burst.length);
const upLeft = stream.filter(
  (d) => (d.at.x - head30.x) * SPARKS.bearing[0] + (d.at.y - head30.y) * SPARKS.bearing[1] > 0,
).length;
say(
  of(stand(-1), "sparks").length === 0 &&
    burst.length >= SPARKS.first &&
    sparkCounts.every((n) => n >= SPARKS.kept[0] && n <= SPARKS.kept[1]) &&
    stream.length > 0 &&
    upLeft >= stream.length * SPARKS.share &&
    of(stand(last), "sparks").length === 0,
  `the sparks: none at k-1, ${burst.length} alive at k1 — the burst, read off the alive set, its throws spread round the head (from ${SPARKS.first}); ${sparkCounts.join("/")} drawn at k12/40/72/100 (from ${SPARKS.kept.join("–")}); at k30 ${upLeft} of ${stream.length} of the stream (every spark past the burst's ${burst.length}) stand up-left of the head, the offset dotted with (${SPARKS.bearing.join(", ")}) positive (from ${SPARKS.share * 100} %); none at k${last}`,
);

// 13b · the flare again on the road (C80, A67): the dot bursts a second time mid-glide, at the head, and
// is spent before the hold.
const near = (k) =>
  of(stand(k), "sparks").filter(
    (d) => d.at.distanceTo(deviceHead((PULSE + k) / FILM.fps + 1e-6)) < 160,
  ).length;
say(
  near(47) - near(44) >= 60 && near(60) <= near(44) + 6,
  `the dot flares a second time: ${near(47) - near(44)} more sparks about the head at k47 than at k44 (from 60), all spent by k60 (${near(60)} about it, the road's own ${near(44)})`,
);

// 13c · the tunnel's heart (C80, A67): the far end carries a core of 6,200 fine grains, still while the
// courses are carried past it, none of them resolving.
const heartNow = of(stand(50), "heart");
const after = new Map(of(stand(51), "heart").map((d) => [d.i, d.at]));
const heartDrift = heartNow
  .filter((d) => after.has(d.i))
  .map((d) => d.at.distanceTo(after.get(d.i)));
const widestHeart = heartNow.reduce((w, d) => Math.max(w, d.wide), 0);
say(
  heartNow.length >= 4000 &&
    widestHeart <= 3.5 &&
    heartDrift.length > 300 &&
    heartDrift.reduce((w, n) => Math.max(w, n), 0) <= 14,
  `the heart: ${heartNow.length} grains drawn at k50 (from 4,000), the widest ${widestHeart.toFixed(1)} px (from 3.5), none moved more than ${heartDrift.reduce((w, n) => Math.max(w, n), 0).toFixed(1)} px over k50–51 while the courses run (from 14)`,
);

// 14 · A37: the comet kept at the head's lower right through the flight, and nothing of it before the tunnel.
const cometAt = [12, 40, 72, 100].map((k) => stand(k));
const hearts = cometAt.map((now) => heart(now, "comet").film);
const fromHead = cometAt.map((now, i) => [hearts[i].x - now.head.x, hearts[i].y - now.head.y]);
say(
  fromHead.every(([x, y]) => x > 0 && y > 0) &&
    fromHead
      .slice(2)
      .every(
        ([x, y]) =>
          x >= COMET_AT[0][0] && x <= COMET_AT[0][1] && y >= COMET_AT[1][0] && y <= COMET_AT[1][1],
      ) &&
    ["comet", "discs", "motes"].every((kind) => of(stand(born), kind).length === 0),
  `A37 · the comet keeps to the head's lower right through the flight and stands where the reference's core does once the glide has carried the camera: ${fromHead
    .map(([x, y]) => `(${x.toFixed(0)}, ${y.toFixed(0)})`)
    .join(
      ", ",
    )} px right and below it at k12/40/72/100 (within ${COMET_AT[0].join("–")}, ${COMET_AT[1].join("–")} from k72); nothing of comet, discs or motes before the tunnel wipes in (k${born})`,
);

// 15 · the trail: the ridden stretch as light, from the head to the frame's left edge.
const s12 = stand(-12);
const s8 = stand(-8);
const s20 = stand(20);
const litAt = [0, 20, 50, 100].map((k) => stand(k));
const rings = ringFilm(s20);
const atHead = rings.length
  ? Math.hypot(rings[0].x - s20.head.x, rings[0].y - s20.head.y)
  : Infinity;
const eight = rings.slice(0, FINE);
const climbing =
  eight.length === FINE &&
  eight.every((r, i) => i === 0 || (r.x < eight[i - 1].x && r.y < eight[i - 1].y));
const framed = eight.filter(
  (r) => r.front && r.x >= 0 && r.x <= FILM.width && r.y >= 0 && r.y <= FILM.height,
).length;
const gone = rings.find((r) => r.x < 0 || r.x > FILM.width || r.y < 0 || r.y > FILM.height);
say(
  !s12.trailOn &&
    s12.off === 0 &&
    Math.abs(s8.lit - s8.off * LIT_LAW) < 1e-9 &&
    litAt.every((s) => s.lit >= LIT_KEEP) &&
    atHead <= HEAD_RING &&
    climbing &&
    framed >= 3 &&
    gone &&
    gone.x < 0 &&
    gone.y >= EXIT_Y[0] &&
    gone.y <= EXIT_Y[1],
  `the trail: hidden at k-12 (its ride ${s12.off}), its light the ride × ${LIT_LAW} at k-8 (${s8.lit.toFixed(4)} at ${s8.off.toFixed(2)}), ${Math.min(...litAt.map((s) => s.lit)).toFixed(4)} lit at the least from k0 on (from ${LIT_KEEP}); at k20 the first drawn ring lands ${atHead.toFixed(2)} px from the head on the film (from ${HEAD_RING}), the first ${FINE} fine rings each further up-left than the one before with ${framed} inside the frame, the first ring out of it leaving by the left edge at y ${gone ? gone.y.toFixed(0) : "—"} (from ${EXIT_Y.join("–")})`,
);

// 16 · the trail stands in no other slot: the world layer's ride is 0 there, and it rests hidden.
const slot7 = (() => {
  const journey = journeyAt(640 / FILM.fps + 1e-6);
  const change = changeAt(journey.node, 640 / FILM.fps + 1e-6);
  return { journey, change };
})();
trail.set(
  slot7.journey.s,
  slot7.change.since,
  slot7.journey.node.id === "s09" ? Math.min(1, Math.max(0, (slot7.change.gap - 0.18) / 0.12)) : 0,
);
say(
  !trail.visible,
  `the trail stands in no other slot: driven as world.html drives it at f640 (slot 7) it rests hidden`,
);

// 17 · every state a function of the instant: the same instant sought alone and after its neighbours.
const fingerprint = (s) =>
  JSON.stringify([
    s.blocks.map((b) => [b.r, b.along, b.scale, b.fade]),
    s.things.map((d) => [d.i, d.at.x, d.at.y, d.at.z, d.back.x, d.back.y, d.back.z]),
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
  "a frame sought alone equals the same frame sought after its neighbours: k50 and k-26, with its window, after k-6, the tear and k12 — the instances, every drawn thing's place, the wipe and the dark",
);

// 18 · the look is the system's, and the motes ride inside the tunnel before the camera.
const mid = stand(50);
const within = of(mid, "motes").filter(
  (d) => Math.hypot(d.at.x, d.at.y) < radius && d.at.z < mid.eye.z,
).length;
say(
  racks.material.uniforms.head === materials.solid("panel").uniforms.head &&
    racks.material.fragmentShader.includes("max(dot(n,") &&
    racks.material.vertexShader.includes("instanceMatrix * vec4(position") &&
    within >= 300 &&
    mid.things.length <=
      count.comet +
        count.discs +
        count.motes +
        count.air +
        count.vapour +
        count.sparks +
        count.heart,
  `the racks are lit by the system's solid — the clone shares its head's light and takes each instance's matrix — and the motes ride inside the tunnel (${within} of ${count.motes} drawn before the camera at k50, from 300; the dust's ${mid.things.length} within the device's whole count)`,
);

if (failed.length) {
  console.log(`K12, K13, the tunnel · FAIL, ${failed.length} line(s)`);
  exit(1);
} else console.log("K12, K13, the tunnel · PASS");
