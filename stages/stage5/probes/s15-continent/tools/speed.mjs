// The camera's speed and its view's turn a frame along the table's path, read through the rig with no browser: where a
// seam steps, where a key's slope disagrees with its neighbours'.
// usage: node tools/speed.mjs <root as file URL> <first frame> <last frame>
import { registerHooks } from "node:module";

const [root, first, last] = process.argv.slice(2);
if (!root?.startsWith("file:") || first === undefined || last === undefined) {
  console.error("usage: node tools/speed.mjs <root as file URL> <first frame> <last frame>");
  process.exit(2);
}
globalThis.document = { documentElement: { style: { setProperty() {} } } };
registerHooks({
  resolve(specifier, context, next) {
    return specifier.startsWith("/")
      ? { url: root + specifier, shortCircuit: true }
      : next(specifier, context);
  },
});
const THREE = await import(`${root}/assets/lib/three.module.js`);
const { FILM } = await import(`${root}/film/timing.js`);
const { makeCameraSystem } = await import(`${root}/film/systems/camera.js`);

const rig = makeCameraSystem(THREE);
const DEG = 180 / Math.PI;
const forward = (p) => p.target.clone().sub(p.position).normalize();
let prev = rig.poseAt(Number(first) / FILM.fps + 1e-6);
for (let frame = Number(first) + 1; frame <= Number(last); frame++) {
  const pose = rig.poseAt(frame / FILM.fps + 1e-6);
  const a = forward(prev);
  const b = forward(pose);
  const turn = Math.acos(Math.min(1, a.dot(b))) * DEG;
  console.log(
    `f${frame} speed ${prev.position.distanceTo(pose.position).toFixed(3)} u/f  view turn ${turn.toFixed(3)} deg/f  depression ${(Math.asin(Math.max(-1, Math.min(1, -b.y))) * DEG).toFixed(2)}°`,
  );
  prev = pose;
}
