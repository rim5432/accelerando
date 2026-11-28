// Headless smoke: build the rig, resolve a path pose, build and bind the device, play one frame.
// Run:
//   $env:MIRROR_ROOT='D:\...\rehearsal\s13'; node --loader ./stages/stage5/mount/tools/alias-mirror.mjs ./stages/stage5/mount/tools/smoke.mjs s13
import { pathToFileURL } from "node:url";

const mirror = process.env.MIRROR_ROOT;
const slot = process.argv[2] || "s13";

globalThis.document = {
  documentElement: { style: { setProperty() {} } },
  createElement: () => ({
    width: 64,
    height: 64,
    getContext: () => ({
      fillStyle: "",
      font: "",
      textAlign: "",
      textBaseline: "",
      createRadialGradient: () => ({ addColorStop() {} }),
      measureText: () => ({ width: 120 }),
      fillText() {},
      clearRect() {},
      fillRect() {},
    }),
  }),
};

const u = (p) => pathToFileURL(`${mirror}/${p}`).href;
const THREE = await import(u("assets/lib/three.module.js"));
const cam = await import(u("film/systems/camera.js"));
const chg = await import(u("film/systems/change.js"));
const timing = await import(u("film/timing.js"));

const node = timing.NODES.find((n) => n.id === slot);
console.log("node", node.id, node.f0, node.f1, "change", JSON.stringify(node.change));

const rig = cam.makeCameraSystem(THREE);
const F0 = node.f0;
for (const local of [0.5333, 1.9333, 5.0667]) {
  const absT = F0 / timing.FILM.fps + local;
  const pose = rig.poseAt(absT);
  console.log(
    `t=${local} abs=${absT.toFixed(3)}`,
    "p=", pose.position.toArray().map((x) => x.toFixed(2)),
    "tgt=", pose.target.toArray().map((x) => x.toFixed(2)),
  );
}

const devFile = slot === "s13" ? "groot-body.js" : "site-dust.js";
const devMod = await import(u(`film/devices/${devFile}`));
const maker = slot === "s13" ? devMod.makeGrootBody : devMod.makeSiteDust;
const dev = maker(THREE);
const frame = dev.flat
  ? rig.deviceFrame(node)
  : rig.stationFrameAt((node.change.arrive + 1) / timing.FILM.fps);
dev.object.quaternion.setFromRotationMatrix(frame.basis);
dev.object.position
  .copy(frame.origin)
  .sub(dev.park.clone().applyQuaternion(dev.object.quaternion));
dev.object.updateMatrixWorld(true);
const absT = F0 / timing.FILM.fps + 1.9333;
dev.play(chg.changeAt(node, absT).since);
console.log("device bound ok · keys", Object.keys(dev).join(","));
