// Stage 4 · K15, K21 and K22, computed from the rig without a browser: the head on the film through
// the passage, and slot 7's column sleeved on the curve — the tangent's lean where the head parked
// against the climb the table writes, the head's place at the top of that climb, and how far the curve
// leaves the pipe's axis over the shaft's length, in the picture and across the depth.
//
//   node stages/stage4/snapshots/sleeve.mjs <the project, as a file URL>
//
// Exit 0 when every bound holds, 1 and the failed lines otherwise. The shaft's radius is
// `film/devices/column.js`'s, read here as the constraint states it.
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

const RADIUS = 230; // px: the column's shaft where it lands
const FIRST = 496; // the passage: slot 6's first frame
const LAST = 720; // to slot 7's last
const LEAN_WITHIN = 0.5; // degrees
const OFF_THE_AXIS = RADIUS / 10; // px, in the picture, over ±1300 px of the curve
const HEAD_WITHIN = 5; // px of the axis at the top of the climb

const rig = makeCameraSystem(THREE);
const node = NODES.find((n) => n.id === "s07");
const station = rig.stationFrameAt((node.change.arrive + 1) / FILM.fps);
const inStation = station.basis.clone().invert();
const degree = (a) => (a * 180) / Math.PI;
const failed = [];
const say = (ok, line) => {
  console.log(`${ok ? "ok" : "FAIL"} · ${line}`);
  if (!ok) failed.push(line);
};

// K15, K21: the head's place on the film at four instants of every frame of the passage.
let off = 0;
const range = [Infinity, -Infinity, Infinity, -Infinity];
for (let f = FIRST; f <= LAST; f++)
  for (const part of [0, 0.25, 0.5, 0.75]) {
    const t = f / FILM.fps + part / FILM.fps + 1e-6;
    const head = rig.headAt(t);
    const at = rig.projectorAt(t)(head.x, head.y, head.z, {});
    if (!at.front || at.x < 0 || at.x > FILM.width || at.y < 0 || at.y > FILM.height) off++;
    range[0] = Math.min(range[0], at.x);
    range[1] = Math.max(range[1], at.x);
    range[2] = Math.min(range[2], at.y);
    range[3] = Math.max(range[3], at.y);
  }
say(
  off === 0,
  `K15, K21 · the head off the film on the instants of f${FIRST}–f${LAST}: ${off}; its place x ${range[0].toFixed(0)}–${range[1].toFixed(0)}, y ${range[2].toFixed(0)}–${range[3].toFixed(0)} px`,
);

// K22: the curve's tangent at the station, in the station's frame, and the pipe's axis — the tangent as
// the picture sees it.
const tangent = rig.curve.tangentAt(paramOf(node)).applyMatrix4(inStation);
const axis = tangent.clone().setZ(0).normalize();
const lean = degree(Math.atan2(axis.x, axis.y));
console.log(
  `     the curve's tangent at slot 7's station, in the station's frame: (${tangent.x.toFixed(4)}, ${tangent.y.toFixed(4)}, ${tangent.z.toFixed(4)}); the pipe's axis, as the picture sees it, ${lean.toFixed(2)}° to the right of the frame's up`,
);

// K22: the climb the table writes, along it.
const beats = node.camera?.beats ?? [];
const climb = beats.find((b) => b.name === "climb");
const back = beats.find((b) => b !== climb && b.headY === 0 && b.headX === 0);
if (climb?.headY === undefined || climb.headX === undefined) {
  say(false, "K22 · the table's slot 7 line carries no climb with a head's travel");
} else {
  const climbed = degree(Math.atan2(climb.headX, climb.headY));
  say(
    Math.abs(lean - climbed) <= LEAN_WITHIN,
    `K22 · the climb, head ${climb.headY} px and head x ${climb.headX} px, is ${climbed.toFixed(2)}°: ${Math.abs(lean - climbed).toFixed(2)}° from the axis (within ${LEAN_WITHIN}°)`,
  );
  const top = new THREE.Vector3(climb.headX, climb.headY, 0);
  const offAxis = top
    .clone()
    .sub(axis.clone().multiplyScalar(top.dot(axis)))
    .length();
  say(
    offAxis <= HEAD_WITHIN,
    `K22 · the head at the top of its climb stands ${offAxis.toFixed(1)} px off the axis, ${top.length().toFixed(0)} px up it (within ${HEAD_WITHIN} px)`,
  );
  say(
    Boolean(back),
    `K22 · a later beat carries the head back to its park: ${back ? `f${back.f0}–f${back.f1}` : "none found"}`,
  );
}

// K22: how far the curve leaves the axis, walked along the curve by its length in station px.
const px = (s) =>
  rig.curve.pointAt(s).sub(station.origin).applyMatrix4(inStation).divideScalar(PIXEL);
const along = (distance, sign) => {
  let lo = paramOf(node);
  let hi = lo;
  while (px(hi).length() < distance) hi += sign * 1e-4;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (px(mid).length() < distance) lo = mid;
    else hi = mid;
  }
  return px((lo + hi) / 2);
};
for (const distance of [900, 1300])
  for (const sign of [1, -1]) {
    const at = along(distance, sign);
    const across = at.clone().setZ(0);
    const inPicture = across
      .clone()
      .sub(axis.clone().multiplyScalar(across.dot(axis)))
      .length();
    say(
      inPicture <= OFF_THE_AXIS,
      `K22 · the curve ${sign * distance} px along from the station is ${inPicture.toFixed(1)} px off the axis in the picture (within ${OFF_THE_AXIS.toFixed(0)}, a tenth of the shaft's radius) and ${Math.abs(at.z).toFixed(0)} px across the depth (within the radius's ${RADIUS})`,
      Math.abs(at.z) <= RADIUS,
    );
  }

if (failed.length) {
  console.log(`K15, K21, K22 · FAIL, ${failed.length} line(s)`);
  exit(1);
} else console.log("K15, K21, K22 · PASS");
