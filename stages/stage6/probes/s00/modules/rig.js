// Stage 6 · the pose-to-camera adapter: one probe pose, the film's lens, the projector a sky reads.
//
// A probe is its own project root, so it cannot reach the film's camera system; what it needs is
// the lens and the projection, which are the film's numbers (`LENS`, and `PIXEL` where a layer
// measures in the picture's terms). This module builds the one camera a probe has and applies the
// probe's pose to it, then hands the same pose to the film's sky (`film/systems/void.js`,
// `drawSky`) as the projector it expects — so the stars in a probe are drawn by the film's own
// module, from the probe's pose, and not by a second star field.
//
// Canonical here; each probe carries a byte copy, held by stages/stage6/snapshots/guard.py.
import * as THREE from "../assets/lib/three.module.js";
import { FILM } from "/film/timing.js";
import { LENS, PIXEL } from "/film/systems/camera.js";

// The framing a stand holds, against the framing the film's station stand holds: the sky draws the
// square of it (void.js · share), which is the light a frame carries — the same at every stand.
const STATION_FRAME = FILM.height * PIXEL; // world units of the frame's height at a station

export function makeRig(THREE_, poseAt) {
  const lens = new THREE.PerspectiveCamera(LENS.fov, FILM.width / FILM.height, LENS.near, LENS.far);

  function applyPose(camera, pose) {
    camera.position.copy(pose.position);
    camera.up.copy(pose.up);
    camera.lookAt(pose.target);
    camera.updateMatrixWorld();
  }

  // Many world points to the canvas at an instant, through the same pose — the film's own mapping.
  function projectorAt(t) {
    applyPose(lens, poseAt(t));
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

  // The sky reads the framing's magnification for how much of its field a frame draws (`void.js`,
  // `drawSky` · share). A probe's stand is reached by travel, so its magnification is the station's
  // frame over the frame the stand holds: 1 at a station's distance, a small fraction at the disc.
  const moveAt = (t) => {
    const pose = poseAt(t);
    const d = pose.position.distanceTo(pose.target);
    const frame = 2 * d * Math.tan((LENS.fov * Math.PI) / 360);
    return { zoom: Math.min(1, STATION_FRAME / frame) };
  };

  return { poseAt, applyPose, projectorAt, lens, moveAt };
}
