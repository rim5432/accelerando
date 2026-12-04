// The real rig's pose at film frames: where it stands, what it looks at, and where the frame's named
// world points fall on the film — the head, the axis's first and last dates, the curve's centre.
// usage: node posecheck.mjs <the film's root as a file URL> <f> [<f> ...]
import { argv, exit } from "node:process";
import { registerHooks } from "node:module";

const root = argv[2];
if (!root?.startsWith("file:")) {
  console.error("usage: node posecheck.mjs <the film's root as a file URL> <f> [<f> ...]");
  exit(2);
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
const { LENS, makeCameraSystem } = await import(`${root}/film/systems/camera.js`);

const POINTS = {
  head: [160, 240, 0],
  date1950: [0, -11.3, 0.5],
  date2026: [160, -11.3, 0.5],
  centre: [80, 122.4, 0],
};
const rig = makeCameraSystem(THREE);
const shot = new THREE.PerspectiveCamera(LENS.fov, FILM.width / FILM.height, LENS.near, LENS.far);
const at = (v) =>
  v
    .toArray()
    .map((n) => n.toFixed(1))
    .join(",");
for (const f of argv.slice(3).map(Number)) {
  // The frame's own instant, as frameOf rounds an instant up to its frame.
  const t = f / FILM.fps + 1e-6;
  const pose = rig.poseAt(t);
  shot.position.copy(pose.position);
  shot.up.copy(pose.up);
  shot.lookAt(pose.target);
  shot.updateMatrixWorld();
  const falls = Object.entries(POINTS).map(([name, p]) => {
    const world = new THREE.Vector3(...p);
    const behind = world.clone().applyMatrix4(shot.matrixWorldInverse).z > 0;
    const q = world.project(shot);
    const x = (((q.x + 1) / 2) * FILM.width).toFixed(0);
    const y = (((1 - q.y) / 2) * FILM.height).toFixed(0);
    return `${name}(${x},${y}${behind ? " behind" : ""})`;
  });
  console.log(
    `f${f} pos ${at(pose.position)} target ${at(pose.target)} move ${JSON.stringify(rig.moveAt(t))} | ${falls.join(" ")}`,
  );
}
