// Root headless probe: replicate film/layers/world.html stand() against the REAL repo systems,
// dump the quantities that separate "off frustum" / "zero size" / "empty group" / "verb not run".
// Run:
//   $env:MIRROR_ROOT='D:\myhyperframes\accelerando'; node --loader ./stages/stage5/mount/tools/alias-mirror.mjs ./stages/stage5/mount/tools/root_probe.mjs
import { pathToFileURL } from "node:url";

const repo = process.env.MIRROR_ROOT;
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

const u = (p) => pathToFileURL(`${repo}/${p}`).href;
const THREE = await import(u("assets/lib/three.module.js"));
const cam = await import(u("film/systems/camera.js"));
const chg = await import(u("film/systems/change.js"));
const timing = await import(u("film/timing.js"));

const m4 = new THREE.Matrix4();
const v1 = new THREE.Vector3();

const SLOTS = [
  { id: "s13", f: 1486, mod: "groot-body.js", maker: "makeGrootBody" },
  { id: "s14", f: 1686, mod: "site-dust.js", maker: "makeSiteDust" },
];

function worldBox(obj, THREE) {
  const box = new THREE.Box3();
  const v = new THREE.Vector3();
  const b = new THREE.Box3();
  const m = new THREE.Matrix4();
  obj.traverse((c) => {
    if (!c.geometry) return;
    c.geometry.computeBoundingBox();
    if (c.isInstancedMesh && c.instanceMatrix) {
      for (let i = 0; i < c.count; i++) {
        c.getMatrixAt(i, m);
        b.copy(c.geometry.boundingBox).applyMatrix4(m).applyMatrix4(c.matrixWorld);
        box.union(b);
      }
    } else {
      b.copy(c.geometry.boundingBox).applyMatrix4(c.matrixWorld);
      box.union(b);
    }
  });
  return box;
}

function ndcCorners(box, camera) {
  const pts = [
    [box.min.x, box.min.y, box.min.z],
    [box.max.x, box.max.y, box.max.z],
  ];
  const out = [];
  const p = new THREE.Vector3();
  for (const [x, y, z] of pts) {
    p.set(x, y, z).applyMatrix4(camera.matrixWorldInverse).applyMatrix4(camera.projectionMatrix);
    out.push({ ndc: [p.x.toFixed(3), p.y.toFixed(3), p.z.toFixed(3)], clip: p.z });
  }
  return out;
}

for (const slot of SLOTS) {
  const node = timing.NODES.find((n) => n.id === slot.id);
  const absT = slot.f / timing.FILM.fps;
  const rig = cam.makeCameraSystem(THREE);
  const camera = cam.makeCamera(THREE);
  const pose = rig.poseAt(absT);
  rig.applyPose(camera, pose);

  const mod = await import(u(`film/devices/${slot.mod}`));
  const dev = mod[slot.maker](THREE);
  const dock = node.change.arrive;
  const frame = dev.flat
    ? rig.deviceFrame(node)
    : rig.stationFrameAt((dock + 1) / timing.FILM.fps);
  dev.object.quaternion.setFromRotationMatrix(frame.basis);
  dev.object.position
    .copy(frame.origin)
    .sub(dev.park.clone().applyQuaternion(dev.object.quaternion));
  dev.object.updateMatrixWorld(true);

  console.log(`\n=== ${slot.id} f${slot.f} t=${absT.toFixed(3)} ===`);
  console.log("node change", JSON.stringify(node.change));
  console.log("camera pos", pose.position.toArray().map((x) => x.toFixed(2)));
  console.log("camera tgt", pose.target.toArray().map((x) => x.toFixed(2)));
  const dir = new THREE.Vector3();
  camera.getWorldDirection(dir);
  console.log("camera dir", dir.toArray().map((x) => x.toFixed(2)));

  const sampleInstances = (o) => {
    o.traverse((c) => {
      if (c.isInstancedMesh && c.instanceMatrix) {
        c.getMatrixAt(0, m4);
        v1.setFromMatrixScale(m4);
        console.log(`   instanced ${c.geometry.type} count=${c.count} sample0 scale=${v1.toArray().map((x) => x.toFixed(3))}`);
      }
    });
  };
  const dump = (tag) => {
    const o = dev.object;
    console.log(`-- ${tag}: visible=${o.visible} scale=${o.scale.toArray().map((x) => x.toFixed(3))}`);
    console.log(`   object.worldPos=${o.position.toArray().map((x) => x.toFixed(2))} children=${o.children.length}`);
    o.children.forEach((c, i) => {
      const info = {
        i,
        type: c.type,
        visible: c.visible,
        children: c.children.length,
        geo: c.geometry ? c.geometry.type : "-",
        mat: c.material ? c.material.type : "-",
      };
      console.log("   child", JSON.stringify(info));
    });
    sampleInstances(o);
    const box = worldBox(o, THREE);
    if (box.isEmpty()) console.log("   world bbox: EMPTY");
    else {
      console.log("   world bbox min", box.min.toArray().map((x) => x.toFixed(2)), "max", box.max.toArray().map((x) => x.toFixed(2)));
      console.log("   NDC", JSON.stringify(ndcCorners(box, camera)));
    }
  };

  dump("before play");
  const since = chg.changeAt(node, absT).since;
  const ride = rig.headRideAt(absT);
  console.log(`play(since=${since}, ride=[${ride.toArray().map((x) => x.toFixed(2))}])`);
  dev.play(since, ride);
  dev.object.updateMatrixWorld(true);
  dump("after play");
}
