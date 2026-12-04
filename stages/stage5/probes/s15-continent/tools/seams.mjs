// The rig's pose either side of given frames, in world units: at a slot's seam the two lines must read one pose, and
// the device frames show which frame each slot's keys are written in. No browser: the table alone is read.
// usage: node tools/seams.mjs <root as file URL> <frame> [<frame> ...]
import { registerHooks } from "node:module";

const [root, ...frames] = process.argv.slice(2);
if (!root?.startsWith("file:") || !frames.length) {
  console.error("usage: node tools/seams.mjs <root as file URL> <frame> [<frame> ...]");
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

const rig = makeCameraSystem(THREE);
const f = (n) => n.toFixed(3);
for (const id of ["s14", "s15", "s16", "s17", "s18"]) {
  const { origin, basis } = rig.deviceFrame(NODES.find((n) => n.id === id));
  const e = basis.elements;
  console.log(
    `${id} frame origin ${origin.toArray().map(f).join(",")} basis ${[0, 4, 8].map((i) => f(e[i])).join(",")} | ${[1, 5, 9].map((i) => f(e[i])).join(",")} | ${[2, 6, 10].map((i) => f(e[i])).join(",")}`,
  );
}
const slotAt = (frame) => NODES.find((n) => frame >= n.f0 && frame < n.f1)?.id;
for (const frame of frames.map(Number)) {
  for (const side of [-1, 1]) {
    const at = frame + side * 0.02;
    const p = rig.poseAt(at / FILM.fps + 1e-9);
    console.log(
      `f${frame}${side < 0 ? "-" : "+"} ${slotAt(at)} pos ${p.position.toArray().map(f).join(",")} tgt ${p.target.toArray().map(f).join(",")} up ${p.up.toArray().map(f).join(",")} fov ${f(p.fov ?? LENS.fov)}`,
    );
  }
}
