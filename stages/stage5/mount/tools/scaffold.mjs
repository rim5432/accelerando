// Rehearsal mirror builder: one minimal film per slot, own film mirror + world layer only,
// carrying the slot's pose table from mount/poses/<slot>.json. Read-only against film/ and probes/.
//
//   node stages/stage5/mount/tools/scaffold.mjs s11
//   node stages/stage5/mount/tools/scaffold.mjs s12
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import * as pathMod from "node:path";
import { fileURLToPath } from "node:url";

const HERE = pathMod.dirname(fileURLToPath(import.meta.url));
const ROOT = pathMod.resolve(HERE, "..", "..", "..", "..");

const SLOTS = {
  s11: {
    deviceFile: "search-tree.js",
    make: "makeSearchTree",
    title: "DeepSeek-R1",
  },
  s12: {
    deviceFile: "paper-figure.js",
    make: "makePaperFigure",
    title: "IMO 2025",
  },
};

const slot = process.argv[2];
const cfg = SLOTS[slot];
if (!cfg) throw new Error(`unknown slot ${slot}`);

const mirror = pathMod.join(ROOT, "stages", "stage5", "mount", "rehearsal", slot);
const pose = JSON.parse(readFileSync(pathMod.join(HERE, "..", "poses", `${slot}.json`), "utf8"));

// ---- 1. Copy the read-only film mirror and third-party libs ----
const dirs = ["film/systems", "film/devices", "assets/lib", "layers"];
for (const d of dirs) mkdirSync(pathMod.join(mirror, d), { recursive: true });

const copyFile = (from, to) => {
  const a = pathMod.join(ROOT, from);
  if (!existsSync(a)) throw new Error(`missing source ${from}`);
  mkdirSync(pathMod.dirname(pathMod.join(mirror, to)), { recursive: true });
  writeFileSync(pathMod.join(mirror, to), readFileSync(a));
};

for (const f of [
  "film/timing.js",
  "film/notes.js",
  "film/systems/tokens.js",
  "film/systems/layer.js",
  "film/systems/change.js",
  "film/systems/journey.js",
  "film/systems/curve.js",
  "film/systems/post.js",
  "film/systems/depth.js",
  "film/systems/materials.js",
  "film/systems/camera.js",
  "film/systems/beam.js",
  `film/devices/${cfg.deviceFile}`,
  "assets/lib/three.module.js",
  "assets/lib/three.core.js",
  "assets/lib/gsap.min.js",
]) {
  copyFile(f, f);
}

// ---- 2. Patch the mirror timing.js: the slot's camera block carries the path pose table ----
let timing = readFileSync(pathMod.join(mirror, "film", "timing.js"), "utf8");
const pathLiteral = JSON.stringify(pose.path);
// Replace only the named node's camera: `id: "s11", ... camera: <value>` up to the line's comma.
const re = new RegExp(`(id:\\s*"${slot}"[\\s\\S]*?camera:\\s*)(?:null|\\{[^}]*\\})(\\s*\\})`, "m");
if (!re.test(timing)) throw new Error(`node ${slot} not found in timing.js`);
timing = timing.replace(re, `$1{ path: ${pathLiteral} }$2`);
writeFileSync(pathMod.join(mirror, "film", "timing.js"), timing, "utf8");

// ---- 3. Mirror index.html: root composition, world host only ----
const indexHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <title>${slot} rehearsal</title>
    <script src="/assets/lib/gsap.min.js"></script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { overflow: hidden; background: #000; }
      #root { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .clip { position: absolute; inset: 0; }
      #layer-world { z-index: 1; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="91.3"
      data-width="1080" data-height="1920" data-fps="30">
      <div id="layer-world" class="clip" data-composition-id="layer-world"
        data-composition-src="layers/world.html" data-start="0" data-duration="91.3"
        data-track-index="1" data-width="1080" data-height="1920"></div>
    </div>
    <script type="module">
      import { FILM } from "/film/timing.js";
      const tl = gsap.timeline({ paused: true });
      tl.to({}, { duration: FILM.duration }, 0);
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`;
writeFileSync(pathMod.join(mirror, "index.html"), indexHtml, "utf8");

// ---- 4. Mirror world.html: rig + one device, the pose table already in the mirror clock ----
const worldHtml = `<!doctype html>
<html lang="en">
  <head><meta charset="UTF-8" /></head>
  <body>
    <template>
      <style>
        [data-composition-id="layer-world"] { position: absolute; inset: 0; }
        [data-composition-id="layer-world"] canvas { position: absolute; inset: 0; display: block; }
      </style>
      <div id="layer-world" data-composition-id="layer-world" data-width="1080" data-height="1920"
        data-fps="30" data-start="0" data-duration="91.3">
        <canvas id="layer-world-canvas" width="1080" height="1920" data-layout-allow-overflow></canvas>
      </div>
      <script type="module">
        import * as THREE from "/assets/lib/three.module.js";
        import { FILM, NODES, frameOf, nodeAtFrame } from "/film/timing.js";
        import { mountLayer } from "/film/systems/layer.js";
        import { PIXEL, makeCamera, makeCameraSystem } from "/film/systems/camera.js";
        import { changeAt } from "/film/systems/change.js";
        import { journeyAt } from "/film/systems/journey.js";
        import { makeBeam } from "/film/systems/beam.js";
        import { makeCurveTube } from "/film/systems/curve.js";
        import { makeMaterials } from "/film/systems/materials.js";
        import { makeShutter, shutterAt } from "/film/systems/post.js";
        import { createDepthGather, DOF_RADIUS_MAX, DOF_RADIUS_LIFT, DOF_SOFT_PX } from "/film/systems/depth.js";
        import { PALETTE } from "/film/systems/tokens.js";
        import { ${cfg.make} } from "/film/devices/${cfg.deviceFile}";

        const canvas = document.getElementById("layer-world-canvas");
        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
        renderer.setSize(FILM.width, FILM.height, false);
        renderer.setPixelRatio(1);
        renderer.setClearColor(0x000000, 0);

        const scene = new THREE.Scene();
        const camera = makeCamera(THREE);
        const rig = makeCameraSystem(THREE);
        const beam = makeBeam(rig);
        const curveTube = makeCurveTube(THREE, rig.curve);
        scene.add(curveTube);

        const KNOCK = { px: 22, turn: (5 * Math.PI) / 180, frames: 10 };
        const materials = makeMaterials(THREE);
        const devices = [["${slot}", ${cfg.make}]].map(([id, make]) => {
          const node = NODES.find((n) => n.id === id);
          const { object, park, play, sharp, flat, soft } = make(THREE, materials);
          const frame = flat ? rig.deviceFrame(node) : rig.stationFrameAt((node.change.arrive + 1) / FILM.fps);
          object.quaternion.setFromRotationMatrix(frame.basis);
          object.position.copy(frame.origin).sub(park.clone().applyQuaternion(object.quaternion));
          object.updateMatrixWorld(true);
          scene.add(object);
          return {
            node, object, play, park, flat: Boolean(flat), rest: object.position.clone(),
            focus: sharp ? object.localToWorld(sharp.clone()) : object.position.clone(),
            facing: object.quaternion.clone(),
            up: new THREE.Vector3().setFromMatrixColumn(frame.basis, 1), soft,
          };
        });

        const UP = new THREE.Vector3(0, 1, 0);
        const head = new THREE.Mesh(
          new THREE.CapsuleGeometry(8 * PIXEL, 6 * PIXEL, 6, 16),
          new THREE.MeshBasicMaterial({ color: PALETTE.core }),
        );
        scene.add(head);

        const shutter = makeShutter(THREE, renderer);
        const gather = createDepthGather(THREE, { renderer, scene, camera });
        const headWorld = new THREE.Vector3();
        const DOF_NODES = new Set([]);
        const DOF_HOLD = {};
        const DOF_OPEN = 16;
        const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
        const smooth = (p) => { const u = clamp01(p); return u * u * (3 - 2 * u); };

        function dofAt(t, sharpPoint, soft) {
          const frame = frameOf(t);
          const node = nodeAtFrame(frame);
          if (!node || !DOF_NODES.has(node.id) || !sharpPoint) return { focus: 0, radius: 0, softDepth: 1 };
          const focus = camera.position.distanceTo(sharpPoint);
          const softDepth = DOF_SOFT_PX * PIXEL;
          let radius = 0;
          if (DOF_HOLD[node.id] !== undefined) radius = DOF_HOLD[node.id] * smooth((frame - node.change.arrive) / DOF_OPEN);
          if (soft) radius = soft(frame);
          return { focus, radius, softDepth };
        }

        function stand(t) {
          rig.applyPose(camera, rig.poseAt(t));
          const light = Math.max(beam.lightAt(t), 0.05);
          const frame = frameOf(t);
          head.position.copy(rig.headAt(t));
          head.quaternion.setFromUnitVectors(UP, rig.tangentAt(t));
          head.scale.set(Math.min(light, 1.25), light, Math.min(light, 1.25));
          head.getWorldPosition(headWorld);
          for (const { node, object, play, rest, facing, up, flat, focus, soft, park } of devices) {
            object.position.copy(rest);
            object.quaternion.copy(facing);
            const since = changeAt(node, t).since;
            play(since);
            const k = KNOCK;
            const u = (since + (k.lead ?? 0)) / k.frames;
            if (u < 0 || u >= 1) continue;
            const swing = Math.exp(-4 * u) * Math.sin(3 * Math.PI * u);
            object.position.addScaledVector(up, KNOCK.px * PIXEL * swing);
            const tilt = KNOCK.turn * swing;
            if (!flat) { object.rotateX(tilt); continue; }
            const axis = new THREE.Vector3(1, 0, 0).applyQuaternion(object.quaternion);
            const rot = new THREE.Quaternion().setFromAxisAngle(axis, tilt);
            object.position.sub(focus).applyQuaternion(rot).add(focus);
            object.quaternion.premultiply(rot);
          }
          rig.toView(camera, head.getWorldPosition(headWorld), materials.head.value);
        }

        shutter.warm((target) => {
          stand(0);
          const { focus, radius, softDepth } = dofAt(0, null);
          if (radius > 0) gather.renderInto(target, focus, radius, false, softDepth);
          else renderer.render(scene, camera);
        });

        mountLayer("layer-world", (t) => {
          shutter.draw(shutterAt(rig, t).instants, (at, target) => {
            stand(at);
            const entry = devices.find((d) => d.node.id === nodeAtFrame(frameOf(at))?.id);
            const { focus, radius, softDepth } = dofAt(at, entry?.focus, entry?.soft);
            if (radius > 0) gather.renderInto(target, focus, radius, target === null, softDepth);
            else renderer.render(scene, camera);
          });
        });
      </script>
    </template>
  </body>
</html>
`;
writeFileSync(pathMod.join(mirror, "layers", "world.html"), worldHtml, "utf8");

console.log(`scaffold ${slot} → ${pathMod.relative(ROOT, mirror)}`);
console.log(`poses: ${pose.path.poses.length} keys · window f${pose.window.f0}–${pose.window.f1} · arrive f${pose.window.arrive}`);
