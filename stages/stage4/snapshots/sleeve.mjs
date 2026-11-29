// Stage 4 · K12, K15, K21 and K22, computed from the rig without a browser, with the horn's own pose
// read back from its device, entered as the mount loop enters it (`play` only while its outer object
// is visible, and in the world only while a part of it draws): in the world from its window's first
// frame; the head on the film
// through the crossing and, in its climb, out only through the top of the picture, back at its park
// by the window's end; the horn's axis the curve's tangent as the picture sees it, turned to the
// camera by its pitch; its mouth on the beam's line, clear under the HUD; the head in the mouth as
// it rises; the horn out of the film by the end of its fall.
//
//   node stages/stage4/snapshots/sleeve.mjs <the project, as a file URL>
//
// Exit 0 when every bound holds, 1 and the failed lines otherwise. What only a still can say — that
// the body is solid and the mouth as open as the reference's — is snapshots/pipe.py's.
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
const { paramOf } = await import(`${root}/film/systems/curve.js`);
const { makeColumn } = await import(`${root}/film/devices/column.js`);

const HANG = 20; // window frames after the pulse: the horn standing, the head gone
const GONE = 46; // and after its fall
const LEAN_WITHIN = 0.5; // degrees
const PITCH_WITHIN = 1; // degrees
const OFF_THE_BEAM = 0.4; // of the mouth's radius: how far its centre may stand from the beam's line
const HUD_CLEAR = 672; // px: below the HUD's last line the rim's top edge stays
const MOUTH = [400, 520]; // px across
const MOUTH_ASPECT = 0.7; // the reference's at its hang is 0.77–0.92

const rig = makeCameraSystem(THREE);
const node = NODES.find((n) => n.id === "s07");
const PULSE = node.change.arrive;
const device = rig.deviceFrame(node);
const e = device.basis.elements;
const axes = [0, 4, 8].map((i) => new THREE.Vector3(e[i], e[i + 1], e[i + 2]));
const horn = makeColumn(THREE);
horn.object.quaternion.setFromRotationMatrix(device.basis);
const body = horn.object.children.find((c) => c.isMesh && !c.geometry.attributes.look);
const positions = body.geometry.attributes.position;
let ring = 1;
while (positions.getY(ring) === positions.getY(0)) ring++; // the mouth's own ring, its first
const degree = (a) => (a * 180) / Math.PI;
const failed = [];
const say = (ok, line) => {
  console.log(`${ok ? "ok" : "FAIL"} · ${line}`);
  if (!ok) failed.push(line);
};
const seen = { x: 0, y: 0, front: false };
// The horn stood at window frame k, and its parts on the film at that instant.
function stand(k) {
  const t = (PULSE + k) / FILM.fps + 1e-6; // window frame k is film frame PULSE + k
  const project = rig.projectorAt(t);
  const film = (p) => {
    project(
      ...device.origin
        .clone()
        .addScaledVector(axes[0], p.x * PIXEL)
        .addScaledVector(axes[1], p.y * PIXEL)
        .addScaledVector(axes[2], p.z * PIXEL)
        .toArray(),
      seen,
    );
    return { x: seen.x, y: seen.y, front: seen.front };
  };
  const head = () => {
    project(...rig.headAt(t).toArray(), seen);
    return { x: seen.x, y: seen.y, front: seen.front };
  };
  if (horn.object.visible) horn.play(k, null);
  const rim = Array.from({ length: ring }, (_, i) =>
    film(
      new THREE.Vector3()
        .fromBufferAttribute(positions, i)
        .applyMatrix4(body.matrix)
        .divideScalar(PIXEL),
    ),
  );
  const xs = rim.map((p) => p.x);
  const ys = rim.map((p) => p.y);
  return {
    t,
    visible: horn.object.visible && horn.object.children.some((c) => c.visible),
    head: head(),
    mouth: {
      x: (Math.min(...xs) + Math.max(...xs)) / 2,
      y: (Math.min(...ys) + Math.max(...ys)) / 2,
      wide: Math.max(...xs) - Math.min(...xs),
      high: Math.max(...ys) - Math.min(...ys),
      top: Math.min(...ys),
    },
    // In the device's own frame: where the mouth's centre is, which way the horn's axis runs, its size.
    own: {
      at: body.position.clone().divideScalar(PIXEL),
      axis: new THREE.Vector3(0, 1, 0).applyQuaternion(body.quaternion),
      wide: body.scale.x,
    },
    pose: rig.poseAt(t),
  };
}
const inside = (p) => p.front && p.x >= 0 && p.x <= FILM.width && p.y >= 0 && p.y <= FILM.height;

// K12: the horn is in the world on its window's first frame.
const first = stand(node.f0 - PULSE);
say(first.visible, `K12 · the horn is in the world on its window's first frame, f${node.f0}`);

// K15, K21: the head on the film at four instants of every frame of the crossing, and out only
// through the top of the picture in its climb.
let off = 0;
let sided = 0;
let left = 0;
for (let f = node.f0; f < node.f1; f++)
  for (const part of [0, 0.25, 0.5, 0.75]) {
    const t = f / FILM.fps + part / FILM.fps + 1e-6;
    rig.projectorAt(t)(...rig.headAt(t).toArray(), seen);
    if (f <= PULSE && !inside(seen)) off++;
    if (f > PULSE && !inside(seen)) {
      left++;
      if (!(seen.y < 0 && seen.x >= 0 && seen.x <= FILM.width)) sided++;
    }
  }
say(
  off === 0,
  `K15, K21 · through the crossing f${node.f0}–f${PULSE} the head is off the film on ${off} instants`,
);
say(
  sided === 0,
  `K21 · in the hold the head is off the film on ${left} instants and out through a side or the bottom on ${sided}`,
);
rig.projectorAt((node.f1 - 0.01) / FILM.fps)(
  ...rig.headAt((node.f1 - 0.01) / FILM.fps).toArray(),
  seen,
);
const park = stand(0);
say(
  Math.hypot(seen.x - park.head.x, seen.y - park.head.y) < 1,
  `K21 · the head at f${node.f1 - 1} is ${Math.hypot(seen.x - park.head.x, seen.y - park.head.y).toFixed(1)} px from its park`,
);

// K22: the picture at the hang — its own axes, square to the view, and the camera's place in the
// device's frame — and the horn's axis against the tangent as that picture sees it.
const hung = stand(HANG);
const picture = rig.stationFrameAt(hung.t).basis.elements;
const right = new THREE.Vector3(picture[0], picture[1], picture[2]);
const up = new THREE.Vector3(picture[4], picture[5], picture[6]);
const forward = new THREE.Vector3(-picture[8], -picture[9], -picture[10]);
const inDevice = (v) => new THREE.Vector3(v.dot(axes[0]), v.dot(axes[1]), v.dot(axes[2]));
const camera = inDevice(hung.pose.position.clone().sub(device.origin)).divideScalar(PIXEL);
const view = inDevice(forward);
const tangent = inDevice(rig.curve.tangentAt(paramOf(node)));
tangent.addScaledVector(view, -tangent.dot(view)).normalize();
const lean = degree(Math.atan2(tangent.dot(right), tangent.dot(up)));
console.log(
  `     the camera, in the device's frame: (${camera.x.toFixed(0)}, ${camera.y.toFixed(0)}, ${camera.z.toFixed(0)}) px; the tangent as the picture sees it, ${lean.toFixed(2)}° to the right of the picture's up`,
);
const { axis } = hung.own;
const pitch = Math.asin(-axis.dot(view)); // how far the axis is leaned out of the picture, toward the viewer
const axisLean = degree(Math.atan2(axis.dot(right), axis.dot(up)));
say(
  Math.abs(axisLean - lean) <= LEAN_WITHIN,
  `K22 · the horn's axis, as the picture sees it at k${HANG}, is ${axisLean.toFixed(2)}° to the right of the picture's up: ${Math.abs(axisLean - lean).toFixed(2)}° from the curve's tangent (within ${LEAN_WITHIN}°)`,
);
const turned = tangent
  .clone()
  .multiplyScalar(Math.cos(pitch))
  .addScaledVector(view, -Math.sin(pitch))
  .normalize();
const apart = degree(axis.angleTo(turned));
say(
  apart <= PITCH_WITHIN,
  `K22 · the axis the device leans out of the picture, by ${degree(pitch).toFixed(1)}°, stands ${apart.toFixed(2)}° from the one the rig's own view turns (within ${PITCH_WITHIN}°)`,
);

// K22: the mouth on the beam's line, under the HUD, as wide as the reference's and as open.
const beats = node.camera?.beats ?? [];
const climb = beats.find((b) => b.name === "climb");
const climbed = climb ? degree(Math.atan2(climb.headX, climb.headY)) : NaN;
say(
  Math.abs(climbed - lean) <= LEAN_WITHIN,
  `K22 · the climb the table writes, head ${climb?.headY} px and head x ${climb?.headX} px, is ${climbed.toFixed(2)}°: ${Math.abs(climbed - lean).toFixed(2)}° from the curve's tangent`,
);
const run = Math.hypot(climb.headX, climb.headY);
const beam =
  Math.abs(
    climb.headX * (hung.mouth.y - park.head.y) + climb.headY * (hung.mouth.x - park.head.x),
  ) / run;
const beamWithin = (OFF_THE_BEAM * hung.mouth.wide) / 2;
say(
  beam <= beamWithin,
  `K22 · the mouth's centre at the hang, (${hung.mouth.x.toFixed(0)}, ${hung.mouth.y.toFixed(0)}) px, stands ${beam.toFixed(0)} px from the beam's line (within ${beamWithin.toFixed(0)} px, ${OFF_THE_BEAM} of its radius)`,
);
say(
  hung.mouth.top >= HUD_CLEAR && hung.mouth.top <= HUD_CLEAR + 60,
  `K22 · the rim's top edge at the hang is at y ${hung.mouth.top.toFixed(0)} px, clear under the HUD (from ${HUD_CLEAR})`,
);
say(
  hung.mouth.wide >= MOUTH[0] && hung.mouth.wide <= MOUTH[1],
  `K22 · the mouth is ${hung.mouth.wide.toFixed(0)} px across at the hang (within ${MOUTH})`,
);
say(
  hung.mouth.high / hung.mouth.wide >= MOUTH_ASPECT,
  `K22 · the mouth's ellipse is ${(hung.mouth.high / hung.mouth.wide).toFixed(2)} as high as wide (from ${MOUTH_ASPECT})`,
);

// K22: the head rides in the mouth as it rises, and leaves it upward.
const inMouth = (k) => {
  const s = stand(k);
  return {
    s,
    u: Math.hypot(
      (s.head.x - s.mouth.x) / (s.mouth.wide / 2),
      (s.head.y - s.mouth.y) / (s.mouth.high / 2),
    ),
  };
};
for (const k of [0, 3, 4]) {
  const { u } = inMouth(k);
  say(
    u <= 1,
    `K22 · at k${k} the head stands at ${u.toFixed(2)} of the mouth's edge from its centre (within 1)`,
  );
}
const gone = inMouth(8);
say(
  !inside(gone.s.head) || gone.s.head.y < gone.s.mouth.y - gone.s.mouth.high / 2,
  `K22 · by k8 the head is above the mouth (or off the film)`,
);
const last = stand(node.f1 - 1 - PULSE);
const fallen = stand(GONE);
say(
  !fallen.visible || fallen.mouth.top > FILM.height,
  `K22 · by k${GONE} the horn's mouth is ${fallen.visible ? `below the film, its top edge at y ${fallen.mouth.top.toFixed(0)}` : "out of the world"}`,
);
say(
  !last.visible,
  `K22 · the horn is out of the world by the window's last frame (k${node.f1 - 1 - PULSE})`,
);

if (failed.length) {
  console.log(`K12, K15, K21, K22 · FAIL, ${failed.length} line(s)`);
  exit(1);
} else console.log("K12, K15, K21, K22 · PASS");
