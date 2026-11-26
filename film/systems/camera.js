// The camera, posed by time from one state: where the film is on the curve. This module is the only
// writer of a camera's transform in the film (stage2/K3). The world layer applies a pose to its
// camera; a 2D layer projects through the same pose without touching the world's camera.
import { FILM } from "/film/timing.js";
import { makeCurve, paramOf } from "./curve.js";
import { journeyAt } from "./journey.js";

// The camera faces the curve's plane, far enough that the curve's bend is seen (stage2/K16), and
// rolls with the curve so its tangent crosses the station at one angle of the picture; a small
// azimuth and elevation lean the view, so a device has depth. First numbers, set for the stills of
// T4.1 on the design's own curve; T5.2 holds them to it (stage1/C42).
const DISTANCE = 15.5; // from the station: six units of the curve's run across the frame's width
const AZIMUTH = (16 * Math.PI) / 180; // of the camera, to the left of the station's normal
const ELEVATION = (9 * Math.PI) / 180; // of the camera, above it
const CROSSING = (20 * Math.PI) / 180; // of the curve's tangent at the station, rising to the right
const STATION_AT = 0.57; // of the frame's height the station sits at: the HUD over it, the device on it
export const LENS = { fov: 38, near: 0.05, far: 500 };
const FRAME_HEIGHT = 2 * DISTANCE * Math.tan((LENS.fov * Math.PI) / 360); // world units, at the station
const AIM_ABOVE = (STATION_AT - 0.5) * FRAME_HEIGHT; // the camera aims this far above the station
// A pixel of the film at a station's depth, in world units: a device is sized in the picture's terms.
export const PIXEL = FRAME_HEIGHT / FILM.height;

export function makeCameraSystem(THREE) {
  const curve = makeCurve(THREE);
  const lens = new THREE.PerspectiveCamera(LENS.fov, FILM.width / FILM.height, LENS.near, LENS.far);

  // A pose: where the camera stands, which way is up, and what it looks at — a function of the instant.
  function poseAt(t) {
    const { s } = journeyAt(t);
    const foot = curve.pointAt(s);
    const tangent = curve.tangentAt(s);
    const roll = Math.atan2(tangent.y, tangent.x) - CROSSING;
    const across = new THREE.Vector3(Math.cos(roll), Math.sin(roll), 0); // the picture's right, in the plane
    const along = new THREE.Vector3(-Math.sin(roll), Math.cos(roll), 0); // the picture's up, in it
    const position = foot
      .clone()
      .addScaledVector(across, -DISTANCE * Math.sin(AZIMUTH) * Math.cos(ELEVATION))
      .addScaledVector(along, DISTANCE * Math.sin(ELEVATION))
      .add(new THREE.Vector3(0, 0, DISTANCE * Math.cos(AZIMUTH) * Math.cos(ELEVATION)));
    const target = foot.clone().addScaledVector(along, AIM_ABOVE);
    return { position, up: along, target };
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

  // The station's frame as the camera sees it at an instant: x to the right of the picture, y up it,
  // z toward the camera, the origin where the head is. A device is authored in it and set once.
  function stationFrameAt(t) {
    const pose = poseAt(t);
    const z = pose.position.clone().sub(pose.target).normalize();
    const x = new THREE.Vector3().crossVectors(pose.up, z).normalize();
    const y = new THREE.Vector3().crossVectors(z, x);
    return { origin: headAt(t), basis: new THREE.Matrix4().makeBasis(x, y, z) };
  }

  const headAt = (t) => curve.pointAt(journeyAt(t).s);

  // A world point in the camera's own frame, for a material that lights in the picture's terms.
  const toView = (camera, point, out) => out.copy(point).applyMatrix4(camera.matrixWorldInverse);

  return { curve, poseAt, applyPose, projectAt, stationFrameAt, toView, headAt };
}

export const stationOf = (curve, node) => curve.pointAt(paramOf(node));

export function makeCamera(THREE) {
  return new THREE.PerspectiveCamera(LENS.fov, FILM.width / FILM.height, LENS.near, LENS.far);
}
