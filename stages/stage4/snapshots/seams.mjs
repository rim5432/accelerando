// Stage 4 · K15 read from the rig without a browser: at every seam of the act — each slot's first frame,
// and the half-frame where a path takes over from the stand or gives back to it — the pose an instant
// either side, as the camera draws it (`applyPose`): the camera's step and the picture's turn, each read
// against the frame's own motion on either side, so a seam in flight is not mistaken for a cut. The
// turn is the quaternion's, not `pose.up`'s: a stand's up is not square to its ray, and `lookAt` keeps
// only its square part.
//
//   node stages/stage4/snapshots/seams.mjs <the project, as a file URL>
//
// Exit 0 when every seam holds, 1 and the failed lines otherwise.
import { registerHooks } from "node:module";

const { argv, exit } = globalThis.process;
const root = argv[2]?.replace(/\/$/, "");
if (!root?.startsWith("file:")) {
  console.error("usage: node stages/stage4/snapshots/seams.mjs <the project, as a file URL>");
  exit(2);
}
globalThis.document = { documentElement: { style: { setProperty() {} } } };
registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith("/")) return { url: root + specifier, shortCircuit: true };
    return next(specifier, context);
  },
});
const THREE = await import(`${root}/assets/lib/three.module.js`);
const { FILM, NODES } = await import(`${root}/film/timing.js`);
const { makeCameraSystem } = await import(`${root}/film/systems/camera.js`);
const rig = makeCameraSystem(THREE);
const lens = new THREE.PerspectiveCamera();

const EITHER = 0.01; // frames: how far either side of a seam its two poses are taken
const STEP = 0.01; // units: a step across a seam past this and twice the motion of the frame beside it is a cut
const TURN = 0.3; // deg: the same for the picture's turn
const act = NODES.filter((n) => n.slot >= 6 && n.slot <= 11);
const seams = [
  ...act.map((n) => n.f0),
  ...act.flatMap((n) => {
    const poses = n.camera?.path?.poses;
    return poses ? [poses[0].f - 0.5, poses.at(-1).f + 0.5] : [];
  }),
].sort((a, b) => a - b);
const shot = (frame) => {
  const pose = rig.poseAt(frame / FILM.fps);
  rig.applyPose(lens, pose);
  return { at: pose.position.clone(), turn: lens.quaternion.clone() };
};
const moved = (a, b) => a.at.distanceTo(b.at);
const turned = (a, b) =>
  (2 * Math.acos(Math.min(1, Math.abs(a.turn.clone().invert().multiply(b.turn).w))) * 180) /
  Math.PI;
const lines = [];
for (const seam of seams) {
  const [was, before, after, now] = [seam - 1, seam - EITHER, seam + EITHER, seam + 1].map(shot);
  // The step across the seam over its two instants; beside it, the motion of the frame either side.
  const cut = (read, floor) => {
    const across = read(after, before);
    const most = 2 * Math.max(read(before, was), read(now, after)) + floor;
    return { across, most, ok: across <= most };
  };
  const place = cut(moved, STEP);
  const turn = cut(turned, TURN);
  const ok = place.ok && turn.ok;
  lines.push(
    `${ok ? "ok" : "FAIL"} · f${seam}: across the seam the camera moves ${place.across.toFixed(3)} units (from ${place.most.toFixed(3)}) and the picture turns ${turn.across.toFixed(2)}° (from ${turn.most.toFixed(2)})`,
  );
}
console.log(lines.join("\n"));
const failed = lines.filter((l) => l.startsWith("FAIL")).length;
console.log(
  `K15, the seams · ${failed ? `FAIL, ${failed} line(s)` : `PASS, ${lines.length} lines`}`,
);
exit(failed ? 1 : 0);
