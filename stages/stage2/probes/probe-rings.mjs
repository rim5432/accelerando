import { registerHooks } from "node:module";
import { pathToFileURL } from "node:url";
const root = process.cwd();
const url = (p) => pathToFileURL(root + p).href;
const PALETTE = Object.freeze({
  void: "#06070B",
  dip: "#000000",
  panel: "#1C1F26",
  paper: "#F5F2EC",
  smoke: "#ACB1BB",
  wire: "#C9CDD4",
  core: "#FFF1EE",
  beamPink: "#F2A7B8",
  ember: "#E8483F",
  amber: "#E9B44C",
  strand: "#EDEAE2",
  dust: "#D8D2C4",
  leaf: "#7CBF5A",
  loam: "#B98A63",
  water: "#4E7FA8",
  sky: "#B7C5D3",
});
registerHooks({
  resolve(spec, ctx, next) {
    if (spec.startsWith("/film/")) return next(url(spec), ctx);
    if (spec.startsWith("/assets/")) return next(url("/assets" + spec.slice(8)), ctx);
    return next(spec, ctx);
  },
  load(name, ctx, next) {
    if (name === url("/film/systems/tokens.js"))
      return {
        format: "module",
        source: `export const PALETTE=${JSON.stringify(PALETTE)}; export const rgba=(h,a)=>h; export const OPEN=0.43;`,
        shortCircuit: true,
      };
    return next(name, ctx);
  },
});
const THREE = await import(url("/assets/lib/three.module.js"));
const { makeCameraSystem } = await import(url("/film/systems/camera.js"));
const { makeBeam } = await import(url("/film/systems/beam.js"));
const { makeWake } = await import(url("/film/systems/wake.js"));
const rig = makeCameraSystem(THREE);
const beam = makeBeam(rig);
const frame = Number(process.argv[2]);
const t = frame / 30;
const trail = beam.trailAt(t);
const pose = rig.poseAt(t);
const wake = makeWake(THREE, rig, beam, { position: pose.position.clone() });
wake.update(t);
const head = rig.headAt(t);
const ph = rig.projectAt(t, head);
console.log("head", ph.x.toFixed(1), ph.y.toFixed(1), "since", trail?.since);
if (trail) {
  const light = wake.object.children[0].geometry.attributes.light.array;
  const pos = wake.object.children[0].geometry.attributes.position.array;
  const last = trail.points.length - 1;
  for (let k = 0; k <= last; k += 4) {
    const p = rig.projectAt(t, trail.points[k]);
    const v = k * 6;
    const w = Math.hypot(pos[v] - pos[v + 3], pos[v + 1] - pos[v + 4], pos[v + 2] - pos[v + 5]);
    console.log(
      `ring ${String(k).padStart(2)} u=${(k / last).toFixed(2)} px=(${p.x.toFixed(0)},${p.y.toFixed(0)}) alpha=${(light[k * 2] || 0).toFixed(3)} halfW=${(w / 2).toFixed(3)} world=(${trail.points[k].x.toFixed(2)},${trail.points[k].y.toFixed(2)},${trail.points[k].z.toFixed(2)})`,
    );
  }
}
