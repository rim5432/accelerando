// The camera, posed by time from one state: where the film is on the curve. This module is the only
// writer of a camera's transform in the film (stage2/K3). The world layer applies a pose to its
// camera; a 2D layer projects through the same pose without touching the world's camera.
import { FILM } from "/stages/stage2/timing.js";
import { makeCurve, paramOf } from "./curve.js";
import { journeyAt } from "./journey.js";

// Stand-ins until T5.2 decides them on the design's curve (stage1/C42): the probe's numbers.
const DISTANCE = 3.8; // from the curve, along its normal
const LEAN = (22 * Math.PI) / 180; // of the camera out of the curve's plane
const AIM_ABOVE = 0.2; // the camera aims this far above the station, so the station sits at about
// 58 % of the frame's height: the HUD over it, the device on it. Screen-up is -z, hence the sign.
export const LENS = { fov: 38, near: 0.05, far: 500 };

export function makeCameraSystem(THREE) {
  const curve = makeCurve(THREE);
  const lens = new THREE.PerspectiveCamera(LENS.fov, FILM.width / FILM.height, LENS.near, LENS.far);

  // A pose: where the camera stands, which way is up, and what it looks at — a function of the instant.
  function poseAt(t) {
    const { s } = journeyAt(t);
    const foot = curve.pointAt(s);
    const position = foot.clone().addScaledVector(curve.normalAt(s), DISTANCE * Math.cos(LEAN));
    position.z = DISTANCE * Math.sin(LEAN);
    const target = foot.clone();
    target.z = -AIM_ABOVE;
    return { position, up: new THREE.Vector3(0, 0, -1), target };
  }

  function applyPose(camera, pose) {
    camera.position.copy(pose.position);
    camera.up.copy(pose.up);
    camera.lookAt(pose.target);
    camera.updateMatrixWorld();
  }

  // A world point's place on the film's canvas at an instant, through the same pose.
  function projectAt(t, point) {
    applyPose(lens, poseAt(t));
    const p = point.clone().project(lens);
    return { x: ((p.x + 1) / 2) * FILM.width, y: ((1 - p.y) / 2) * FILM.height, depth: p.z };
  }

  const headAt = (t) => curve.pointAt(journeyAt(t).s);

  return { curve, poseAt, applyPose, projectAt, headAt };
}

export const stationOf = (curve, node) => curve.pointAt(paramOf(node));

export function makeCamera(THREE) {
  return new THREE.PerspectiveCamera(LENS.fov, FILM.width / FILM.height, LENS.near, LENS.far);
}
