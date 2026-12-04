// Headless geometry probe for the rule line's ends (stage2/C133). Replicates the world mount for
// s02, plays the device at the asked frames, and projects the bar / barGlow ends, the slab corners
// and the park to film px. No render, no DOM.
import { registerHooks } from "node:module";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const url = (p) => pathToFileURL(root + p).href;

// Minimal canvas stub: the device bakes textures once; no render reads the pixels in this probe.
const makeCtx = () => ({
  createImageData: (w, h) => ({ width: w, height: h, data: new Uint8ClampedArray(w * h * 4) }),
  putImageData() {},
  fillRect() {},
  createRadialGradient: () => ({ addColorStop() {} }),
});
globalThis.document = {
  createElement: () => ({ width: 0, height: 0, getContext: () => makeCtx() }),
};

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
const { PIXEL, makeCameraSystem } = await import(url("/film/systems/camera.js"));
const { makeMaterials } = await import(url("/film/systems/materials.js"));
const { makePerceptron } = await import(url("/film/devices/perceptron.js"));
const { NODES } = await import(url("/film/timing.js"));

const rig = makeCameraSystem(THREE);
const materials = makeMaterials(THREE);
const node = NODES.find((n) => n.id === "s02");
const dock = node.change.arrive;
const frame = rig.stationFrameAt((dock + 1) / 30);
const { object, park, play } = makePerceptron(THREE, materials);
object.quaternion.setFromRotationMatrix(frame.basis);
object.position.copy(frame.origin).sub(park.clone().applyQuaternion(object.quaternion));
object.updateMatrixWorld(true);

// Find the rule group and its meshes by walking the mount once.
const slab = object.children[0];
const rule = slab.children.find(
  (c) => c.type === "Group" && c.children.some((m) => m.geometry?.type === "BoxGeometry"),
);
const bar = rule.children.find((m) => m.geometry?.type === "BoxGeometry");
const barGlow = rule.children.find(
  (m) =>
    m.geometry?.type === "PlaneGeometry" && Math.abs(m.geometry.parameters.width / PIXEL - 36) < 1,
);
const wall = rule.children.find((m) => m.geometry?.type === "PlaneGeometry" && m !== barGlow);

function screen(local, mesh) {
  const v = mesh.localToWorld(local.clone());
  return rig.projectAt(t, v);
}

let t = 0;
const fmt = (p) => [Math.round(p.x), Math.round(p.y)];
const frames = process.argv.slice(2).map(Number);
for (const frameNo of frames) {
  t = frameNo / 30;
  const since = frameNo - dock;
  play(since);
  object.updateMatrixWorld(true);

  const halfBar = bar.geometry.parameters.height / 2 / PIXEL; // local units
  const halfGlow = barGlow.geometry.parameters.height / 2 / PIXEL;
  const ends = {
    barTop: screen(new THREE.Vector3(0, halfBar * PIXEL, 0), bar),
    barBottom: screen(new THREE.Vector3(0, -halfBar * PIXEL, 0), bar),
    glowTop: screen(new THREE.Vector3(0, halfGlow * PIXEL, 0), barGlow),
    glowBottom: screen(new THREE.Vector3(0, -halfGlow * PIXEL, 0), barGlow),
  };
  const corners = {
    TL: screen(new THREE.Vector3(-220 * PIXEL, 120 * PIXEL, 8 * PIXEL), slab),
    TR: screen(new THREE.Vector3(220 * PIXEL, 120 * PIXEL, 8 * PIXEL), slab),
    BL: screen(new THREE.Vector3(-220 * PIXEL, -120 * PIXEL, 8 * PIXEL), slab),
    BR: screen(new THREE.Vector3(220 * PIXEL, -120 * PIXEL, 8 * PIXEL), slab),
  };
  const axisVs = [60, 80, 90, 100, 110, 120, 129.6, 137.6, 150];
  const edgeA = fmt(corners.TL);
  const edgeB = fmt(corners.TR);
  const edgeAtX = (x) =>
    edgeA[1] + ((edgeB[1] - edgeA[1]) * (x - edgeA[0])) / (edgeB[0] - edgeA[0]);
  const axisSamples = axisVs.map((v) => {
    const p = rig.projectAt(t, bar.localToWorld(new THREE.Vector3(0, v * PIXEL, 0)));
    return { v, xy: fmt(p), outside: Math.round(edgeAtX(p.x) - p.y, 1) };
  });
  const parkScreen = screen(new THREE.Vector3(0, -120 * PIXEL, 0), slab);
  const headScreen = rig.projectAt(t, rig.headAt(t));
  // Wall fin corners in rule-local space (plane rotated x=pi/2, raised z=11).
  const wallCorners = [
    [146, 0, 22],
    [-146, 0, 22],
    [146, 0, 0],
    [-146, 0, 0],
  ].map(([x, y, z]) => {
    const v = wall.localToWorld(new THREE.Vector3(x * PIXEL, y * PIXEL, z * PIXEL));
    return fmt(rig.projectAt(t, v));
  });
  const distPark = (p) => Math.hypot(p.x - parkScreen.x, p.y - parkScreen.y);
  const distHead = (p) => Math.hypot(p.x - headScreen.x, p.y - headScreen.y);

  console.log(
    JSON.stringify({
      frame: frameNo,
      since,
      ruleAngleDeg: Math.round(((rule.rotation.z * 180) / Math.PI) * 10) / 10,
      barTop: fmt(ends.barTop),
      barBottom: fmt(ends.barBottom),
      glowTop: fmt(ends.glowTop),
      glowBottom: fmt(ends.glowBottom),
      corners: Object.fromEntries(Object.entries(corners).map(([k, v]) => [k, fmt(v)])),
      park: fmt(parkScreen),
      head: fmt(headScreen),
      wall: wallCorners,
      axis: axisSamples,
      innerDistParkPx: Math.round(distPark(ends.barBottom) * 10) / 10,
      innerDistHeadPx: Math.round(distHead(ends.barBottom) * 10) / 10,
      glowInnerDistHeadPx: Math.round(distHead(ends.glowBottom) * 10) / 10,
    }),
  );
}
