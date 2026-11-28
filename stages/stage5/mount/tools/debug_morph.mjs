// Headless morph inspector: replicate the mirror world setup, play each phase, dump instance scales.
import { pathToFileURL } from "node:url";
const mirror = process.env.MIRROR_ROOT;
const slot = process.argv[2] || "s13";
globalThis.document = {
  documentElement: { style: { setProperty() {} } },
  createElement: () => ({
    width: 64, height: 64,
    getContext: () => ({
      fillStyle: "", font: "", textAlign: "", textBaseline: "",
      createRadialGradient: () => ({ addColorStop() {} }),
      measureText: () => ({ width: 120 }),
      fillText() {}, clearRect() {}, fillRect() {},
    }),
  }),
};
const u = (p) => pathToFileURL(`${mirror}/${p}`).href;
const THREE = await import(u("assets/lib/three.module.js"));
const cam = await import(u("film/systems/camera.js"));
const chg = await import(u("film/systems/change.js"));
const timing = await import(u("film/timing.js"));
const mod = await import(u("film/devices/groot-body.js"));
const node = timing.NODES.find((n) => n.id === slot);
const rig = cam.makeCameraSystem(THREE);
const dev = mod.makeGrootBody(THREE);
const frame = rig.stationFrameAt((node.change.arrive + 1) / timing.FILM.fps);
dev.object.quaternion.setFromRotationMatrix(frame.basis);
dev.object.position.copy(frame.origin).sub(dev.park.clone().applyQuaternion(dev.object.quaternion));
dev.object.updateMatrixWorld(true);

console.log("children", dev.object.children.map((c) => c.type).join(","));
const body = dev.object.children.find((c) => c.isInstancedMesh && c.count === planVoxels(dev));
const spheres = dev.object.children.find((c) => c.isInstancedMesh && c.count === 7);
function planVoxels(d) { return d.facts.count; }
const m = new THREE.Matrix4();
const s = new THREE.Vector3();
for (const local of [0.5333, 1.9333, 5.0667]) {
  const absT = node.f0 / timing.FILM.fps + local;
  const since = chg.changeAt(node, absT).since;
  dev.play(since);
  body.getMatrixAt(0, m); m.decompose(new THREE.Vector3(), new THREE.Quaternion(), s);
  const bs = s.x;
  spheres.getMatrixAt(0, m); m.decompose(new THREE.Vector3(), new THREE.Quaternion(), s);
  console.log(`t=${local} since=${since} bodyS0=${bs.toFixed(3)} sphereS0=${s.x.toFixed(3)}`);
}
