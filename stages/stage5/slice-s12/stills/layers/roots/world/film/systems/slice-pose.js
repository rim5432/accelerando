// Slice-s12 pose adapter (mount-batch seam, C23).
//
// The committed rig (`film/systems/camera.js`) poses the camera off the journey curve and
// carries the head along it; it has no s11–s18 pose triples, and s12's grammar is its own
// closed form (`/path.js`, dolly law `d = 15.4008 / zoom`, frontal, target
// (0.12, 1.23, 0)). This adapter presents the small subset of the rig interface that the
// void/beam 2D layers read — `poseAt`, `projectorAt`, `moveAt`, `stationFrameAt` — backed by
// that same path, so the sky and the head halo project through the exact camera the world
// layer applies to its THREE camera. No pose math is re-derived here; the numbers come from
// `/path.js` only.
import { FILM } from "/film/timing.js";
import { makePath } from "/path.js";

export function makeSlicePose(THREE) {
  const path = makePath(THREE);
  const lens = new THREE.PerspectiveCamera(
    38,
    FILM.width / FILM.height,
    0.05,
    500,
  );
  const tmp = new THREE.Vector3();

  function poseAt(t) {
    return path.poseAt(t);
  }

  // Many world points to the film canvas at an instant, through the same pose the world
  // camera takes. Matrices are copied, not shared, matching the rig's projector contract.
  function projectorAt(t) {
    const p = poseAt(t);
    lens.position.copy(p.position);
    lens.up.copy(p.up);
    lens.lookAt(p.target);
    lens.updateMatrixWorld();
    const view = lens.matrixWorldInverse.clone();
    const projection = lens.projectionMatrix.clone();
    const out = { x: 0, y: 0, depth: 0, front: false };
    return (x, y, z, o = out) => {
      tmp.set(x, y, z).applyMatrix4(view);
      o.front = tmp.z < -0.05;
      tmp.applyMatrix4(projection);
      o.x = ((tmp.x + 1) / 2) * FILM.width;
      o.y = ((1 - tmp.y) / 2) * FILM.height;
      o.depth = tmp.z;
      return o;
    };
  }

  function moveAt(t) {
    return { zoom: path.poseAt(t).zoom };
  }

  function stationFrameAt(t) {
    const pose = poseAt(t);
    const z = pose.position.clone().sub(pose.target).normalize();
    const x = new THREE.Vector3().crossVectors(pose.up, z).normalize();
    const y = new THREE.Vector3().crossVectors(z, x);
    return {
      origin: pose.target.clone(),
      basis: new THREE.Matrix4().makeBasis(x, y, z),
    };
  }

  return { poseAt, projectorAt, moveAt, stationFrameAt, path };
}
