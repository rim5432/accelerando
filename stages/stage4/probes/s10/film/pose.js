// Slot 10's locked station pose (stage4/T6.2). The rig's own dash and arrival crash belong to the
// ride between slots; inside the window the camera is a near-hold through the fold — no travel, no
// roll change, zoom ×1.0 (camera.md · Slot 10; K13, K14). The hold pose the rig settles into at the
// window's last frame is sampled once and frozen; this adapter hands the sky the same frozen pose
// through `poseAt` / `projectorAt` / `moveAt` / `stationFrameAt`, so the stars read through our
// pose, not the rig's dash. The up is levelled to vertical: the slot names no roll, so the rig's
// curve lean is held off and roll reads 0.
import { FILM } from "/film/timing.js";
import { LENS } from "/film/systems/camera.js";

export function makeS10Pose(THREE, rig, node) {
  // End = hold: the rig's settled station framing, sampled at the last frame of the window.
  const holdT = (node.f1 - 1) / FILM.fps;
  const held = rig.poseAt(holdT);
  const pose = {
    position: held.position.clone(),
    target: held.target.clone(),
    up: new THREE.Vector3(0, 1, 0),
    zoom: 1,
    roll: 0,
  };
  const heldFrame = rig.stationFrameAt(holdT);
  const stationFrame = { origin: heldFrame.origin.clone(), basis: heldFrame.basis.clone() };

  const lens = new THREE.PerspectiveCamera(LENS.fov, FILM.width / FILM.height, LENS.near, LENS.far);

  function applyPose(camera, p) {
    camera.position.copy(p.position);
    camera.up.copy(p.up);
    camera.lookAt(p.target);
    camera.updateMatrixWorld();
  }

  function poseAt() {
    return pose;
  }

  // Many world points to the film's canvas at an instant, through the frozen pose — the same
  // projection the world camera takes, copied so two instants can be held at once.
  function projectorAt() {
    applyPose(lens, pose);
    const view = lens.matrixWorldInverse.clone();
    const projection = lens.projectionMatrix.clone();
    const p = new THREE.Vector3();
    const at = { x: 0, y: 0, depth: 0, front: false };
    return (x, y, z, out = at) => {
      p.set(x, y, z).applyMatrix4(view);
      out.front = p.z < -LENS.near;
      p.applyMatrix4(projection);
      out.x = ((p.x + 1) / 2) * FILM.width;
      out.y = ((1 - p.y) / 2) * FILM.height;
      out.depth = p.z;
      return out;
    };
  }

  // The hold's own move: fixed framing, zoom ×1.0. The sky reads `zoom` to share its stars.
  function moveAt() {
    return { kind: "hold", zoom: 1, x: 0, y: 0 };
  }

  return {
    poseAt,
    applyPose,
    projectorAt,
    moveAt,
    stationFrameAt: () => stationFrame,
    headAt: rig.headAt,
    tangentAt: rig.tangentAt,
    curve: rig.curve,
  };
}
