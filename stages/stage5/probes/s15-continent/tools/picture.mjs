// Where the world stands in the picture at a frame, read through the rig with no browser: the pose, the landmarks' film
// px and depth, the land's picture box, centre and spread, and how much of it the frame holds. The camera line is the
// table's, the placement place.js's; the world is built as the film builds it.
// usage: node tools/picture.mjs <root as file URL> <frame> [<frame> ...]
import { registerHooks } from "node:module";

const [root, ...frames] = process.argv.slice(2);
if (!root?.startsWith("file:") || !frames.length) {
  console.error("usage: node tools/picture.mjs <root as file URL> <frame> [<frame> ...]");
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
const { FILM, NODES } = await import(`${root}/film/timing.js`);
const { LENS, makeCameraSystem } = await import(`${root}/film/systems/camera.js`);
const { GROUND_Y } = await import(`${root}/film/devices/world-seed.js`);
const { BLOCK, X10 } = await import(`${root}/film/devices/continent/config.js`);
const { buildWorld } = await import(`${root}/film/devices/continent/field.js`);
const { PLACE } = await import(`${root}/film/devices/continent/place.js`);

const rig = makeCameraSystem(THREE);
const flat = rig.deviceFrame(NODES.find((n) => n.id === "s15"));
const dock = rig.stationFrameAt((NODES.find((n) => n.id === "s13").change.arrive + 1) / FILM.fps);
// The island group's origin: the device frame's, less the park the mount sets it by (film/devices/one-world.js).
const island = flat.origin.clone().setY(dock.origin.y + GROUND_Y);
const spin = new THREE.Matrix4().makeRotationY(Math.PI);
const turn = new THREE.Matrix4().makeRotationY(PLACE.phi);
const site = new THREE.Vector3(PLACE.site[0], 0, PLACE.site[1]);
const centre = new THREE.Vector3(PLACE.centre[0], PLACE.y0, PLACE.centre[1]);
// A continent block (x, y, z) to the world: less the site, at half a unit, turned and set in the island's frame, then
// the island's half turn and its origin.
const toWorld = (x, y, z) =>
  new THREE.Vector3(x, y, z)
    .sub(site)
    .multiplyScalar(BLOCK)
    .applyMatrix4(turn)
    .add(centre)
    .applyMatrix4(spin)
    .add(island);

const world = buildWorld({ R: X10 });
const columns = [];
for (let i = 0; i < world.N * world.N; i += 2) {
  if (world.inside[i] || world.isle[i])
    columns.push([world.xOf(i), world.heights[i], world.zOf(i)]);
}
const f = (n) => n.toFixed(1);
const px = (w, cam) => {
  const q = w.clone().project(cam);
  return [((q.x + 1) / 2) * FILM.width, ((1 - q.y) / 2) * FILM.height];
};
const landmarks = [
  ["continent centre", 0, 20, 0],
  ["north rim", 0, 10, -250],
  ["south rim", 0, 10, 265],
  ["col", 7.6, 84, -119.8],
  ["peak", 9, 140, -114],
  ["pixel island", PLACE.site[0], 12, PLACE.site[1]],
];
for (const frame of frames.map(Number)) {
  const pose = rig.poseAt(frame / FILM.fps + 1e-6);
  const cam = new THREE.PerspectiveCamera(
    pose.fov ?? LENS.fov,
    FILM.width / FILM.height,
    LENS.near,
    1e4,
  );
  rig.applyPose(cam, pose);
  cam.updateMatrixWorld();
  console.log(
    `f${frame} pos ${pose.position.toArray().map(f).join(",")} fov ${f(pose.fov ?? LENS.fov)} up ${pose.up.toArray().map(f).join(",")}`,
  );
  for (const [name, x, y, z] of landmarks) {
    const w = toWorld(x, y, z);
    const [sx, sy] = px(w, cam);
    console.log(
      `  ${name.padEnd(18)} px ${sx.toFixed(0)},${sy.toFixed(0)}  depth ${f(-w.clone().applyMatrix4(cam.matrixWorldInverse).z)}  dist ${f(w.distanceTo(pose.position))}`,
    );
  }
  const min = [Infinity, Infinity];
  const max = [-Infinity, -Infinity];
  const sum = [0, 0];
  const square = [0, 0];
  let inside = 0;
  for (const [x, y, z] of columns) {
    const [sx, sy] = px(toWorld(x, y, z), cam);
    if (sx >= 0 && sx <= FILM.width && sy >= 0 && sy <= FILM.height) inside++;
    min[0] = Math.min(min[0], sx);
    max[0] = Math.max(max[0], sx);
    min[1] = Math.min(min[1], sy);
    max[1] = Math.max(max[1], sy);
    sum[0] += sx;
    sum[1] += sy;
    square[0] += sx * sx;
    square[1] += sy * sy;
  }
  const n = columns.length;
  const mean = sum.map((v) => v / n);
  const spread = square.map((v, i) => Math.sqrt(v / n - mean[i] * mean[i]));
  console.log(
    `  land: picture box x ${min[0].toFixed(0)}..${max[0].toFixed(0)}, y ${min[1].toFixed(0)}..${max[1].toFixed(0)}; centre ${mean.map((v) => v.toFixed(0)).join(",")}; spread ${spread.map((v) => v.toFixed(0)).join(",")}; in frame ${((100 * inside) / n).toFixed(1)} %`,
  );
}
