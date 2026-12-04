// Headless geometry probe for the trail review (stage2/C132). Evaluates the engine's own functions:
// the trail's head-end / tail-end distance to the head centre in screen px, the tail- and head-ring
// alpha the wake writes, and the head's own radius in px. No render, no DOM.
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
    if (name === url("/film/systems/tokens.js")) {
      return {
        format: "module",
        source: `export const PALETTE = ${JSON.stringify(PALETTE)}; export const rgba = (h, a) => h; export const OPEN = 0.43;`,
        shortCircuit: true,
      };
    }
    return next(name, ctx);
  },
});

const THREE = await import(url("/assets/lib/three.module.js"));
const { makeCameraSystem, PIXEL } = await import(url("/film/systems/camera.js"));
const { makeBeam } = await import(url("/film/systems/beam.js"));
const { makeWake } = await import(url("/film/systems/wake.js"));

const rig = makeCameraSystem(THREE);
const beam = makeBeam(rig);

async function main() {
  const frames = process.argv.slice(2).map(Number);
  for (const frame of frames) {
    const t = frame / 30;
    const trail = beam.trailAt(t);
    const pose = rig.poseAt(t);
    const wake = makeWake(THREE, rig, beam, { position: pose.position.clone() });
    wake.update(t);
    const head = rig.headAt(t);
    const ph = rig.projectAt(t, head);
    // Head radius in px: capsule radius 8*PIXEL along the view's right, projected back to screen.
    const across = pose.up.clone().cross(pose.position.clone().sub(pose.target)).normalize();
    const rim = rig.projectAt(t, head.clone().addScaledVector(across, 8 * PIXEL));
    const headRadius = Math.hypot(rim.x - ph.x, rim.y - ph.y);

    let headEnd = null;
    let tailEnd = null;
    let alphaTail = null;
    let alphaHead = null;
    if (trail) {
      const last = trail.points.length - 1;
      const pe = rig.projectAt(t, trail.points[last]);
      const pt = rig.projectAt(t, trail.points[0]);
      headEnd = Math.hypot(pe.x - ph.x, pe.y - ph.y);
      tailEnd = Math.hypot(pt.x - ph.x, pt.y - ph.y);
      alphaTail = wake.object.children[0].geometry.attributes.light.array[0];
      alphaHead = wake.object.children[0].geometry.attributes.light.array[last * 2];
    }
    console.log(
      JSON.stringify({
        frame,
        since: trail ? Math.round(trail.since * 100) / 100 : null,
        headEndPx: headEnd == null ? null : Math.round(headEnd * 10) / 10,
        tailEndPx: tailEnd == null ? null : Math.round(tailEnd * 10) / 10,
        alphaTail: alphaTail == null ? null : Math.round(alphaTail * 1000) / 1000,
        alphaHead: alphaHead == null ? null : Math.round(alphaHead * 1000) / 1000,
        headRadiusPx: Math.round(headRadius * 10) / 10,
      }),
    );
  }
}
main();
