// The camera, posed by time from one state: where the film is on the curve. This module is the only
// writer of a camera's transform in the film (stage2/K3). The world layer applies a pose to its
// camera; a 2D layer projects through the same pose without touching the world's camera.
import { CHANGE, FILM, NODES, nodeAtFrame } from "/film/timing.js";
import { RISE, RUN, makeCurve, paramOf } from "./curve.js";
import { journeyAt } from "./journey.js";

// The camera faces the curve's plane, far enough that the curve's bend is seen (stage2/K16). It is
// turned at the first node so the curve's tangent crosses it at one angle of the picture, and from
// there leans with the curve — a LEAN of the tangent's further turn, between the world's up and the
// curve's normal — so every later node crosses more steeply and a ride turns through as much; a
// small azimuth and elevation lean the view, so a device has depth. The station's numbers were set
// for the stills of T4.1 on the design's own curve and agreed there (stage2/C25); the lean is C29's.
const DISTANCE = 15.5; // from the station: six units of the curve's run across the frame's width
const AZIMUTH = (16 * Math.PI) / 180; // of the camera, to the left of the station's normal
const ELEVATION = (9 * Math.PI) / 180; // of the camera, above it
const CROSSING = (20 * Math.PI) / 180; // of the curve's tangent at the first node, rising to the right
const LEAN = 0.5; // of the tangent's turn past the first node that the camera's up follows
const STATION_AT = 0.57; // of the frame's height the station sits at: the HUD over it, the device on it
export const LENS = { fov: 38, near: 0.05, far: 500 };
const FRAME_HEIGHT = 2 * DISTANCE * Math.tan((LENS.fov * Math.PI) / 360); // world units, at the station
const AIM_ABOVE = (STATION_AT - 0.5) * FRAME_HEIGHT; // the camera aims this far above the station
// A pixel of the film at a station's depth, in world units: a device is sized in the picture's terms.
export const PIXEL = FRAME_HEIGHT / FILM.height;

// The moves (stage2/C27). A magnification is a dolly — the camera travels along what it looks at —
// so a device keeps its perspective and the sky keeps its parallax. A warp comes in from the
// magnification the rewind's pull-back leaves; a push runs from the arrival to the window's end at
// one speed, and its slide carries the head off the station's place.
export const WARP_FROM = 0.34;
const SLIDE = { right: 240, up: 190 }; // px, by the end of the push
const ease = (p) => p * p * (3 - 2 * p);
const settle = (p) => 1 - (1 - p) ** 3; // a warp's: fast in, slowing to the station

const HALF_ANGLE = (LENS.fov * Math.PI) / 360;

// The box of the sky this far behind the curve's plane: what a slab must fill for the camera to find
// stars in it at every stand it takes — the curve's box, and the view's extent at the farthest.
export function skyBox(depth) {
  const halfHeight = (DISTANCE / WARP_FROM + depth) * Math.tan(HALF_ANGLE);
  const halfWidth = (halfHeight * FILM.width) / FILM.height;
  return {
    x0: -halfWidth,
    y0: -halfHeight,
    width: RUN + 2 * halfWidth,
    height: RISE + 2 * halfHeight,
  };
}

export function makeCameraSystem(THREE) {
  const curve = makeCurve(THREE);
  const lens = new THREE.PerspectiveCamera(LENS.fov, FILM.width / FILM.height, LENS.near, LENS.far);
  const headAt = (t) => curve.pointAt(journeyAt(t).s);
  const tangentAngle = (s) => {
    const tangent = curve.tangentAt(s);
    return Math.atan2(tangent.y, tangent.x);
  };
  const first = NODES.find((node) => node.change); // the first node that takes the standard change
  const anchor = tangentAngle(paramOf(first)); // the curve's tangent where CROSSING was set

  // What the camera is doing at an instant, before its pose is built from it: the move's kind, and
  // the framing — its magnification, and how far the station sits from its own place on the film.
  function moveAt(t, journey = journeyAt(t)) {
    const cam = journey.node.camera ?? {};
    const arrive = journey.node.f0 + CHANGE.arrive;
    const since = t * FILM.fps - arrive; // frames since the arrival
    const held = Math.min(Math.max(since / (journey.node.f1 - arrive), 0), 1);
    if (since >= 0)
      return {
        kind: "hold",
        zoom: 1 + ((cam.creep ?? 0) / 100) * (since / FILM.fps) + ((cam.push ?? 1) - 1) * held,
        right: cam.slide ? SLIDE.right * held : 0,
        up: cam.slide ? SLIDE.up * held : 0,
      };
    const e = cam.warp ? settle(journey.progress) : ease(journey.progress);
    // A ride leaves where the window before came to rest; a warp, from the pull-back the rewind left.
    const before = journey.node.slot > 0 && nodeAtFrame(journey.node.f0 - 1);
    const from = cam.warp
      ? { zoom: WARP_FROM, right: 0, up: 0 }
      : before
        ? moveAt(journey.node.f0 / FILM.fps - 1e-6, { node: before })
        : { zoom: 1, right: 0, up: 0 };
    return {
      kind: cam.warp ? "warp" : "ride",
      zoom: from.zoom + (1 - from.zoom) * e,
      right: from.right * (1 - e),
      up: from.up * (1 - e),
    };
  }

  // A pose: where the camera stands, which way is up, and what it looks at — a function of the instant.
  function poseAt(t) {
    const journey = journeyAt(t);
    const foot = curve.pointAt(journey.s);
    const roll = anchor + LEAN * (tangentAngle(journey.s) - anchor) - CROSSING;
    const across = new THREE.Vector3(Math.cos(roll), Math.sin(roll), 0); // the picture's right, in the plane
    const along = new THREE.Vector3(-Math.sin(roll), Math.cos(roll), 0); // the picture's up, in it
    const { zoom, right, up } = moveAt(t, journey);
    // The station's whole offset from what the camera looks at is divided by the magnification, so
    // the head keeps its own place on the film while the camera dollies and only the slide moves it;
    // at a magnification of 1 and no slide, this is the pose the stills were agreed in.
    const unit = PIXEL / zoom; // a pixel of the film at the station's depth, this near
    const target = foot
      .clone()
      .addScaledVector(along, AIM_ABOVE / zoom - up * unit)
      .addScaledVector(across, -right * unit);
    const view = across
      .clone()
      .multiplyScalar(-DISTANCE * Math.sin(AZIMUTH) * Math.cos(ELEVATION))
      .addScaledVector(along, DISTANCE * Math.sin(ELEVATION) - AIM_ABOVE)
      .add(new THREE.Vector3(0, 0, DISTANCE * Math.cos(AZIMUTH) * Math.cos(ELEVATION)));
    return { position: target.clone().addScaledVector(view, 1 / zoom), up: along, target };
  }

  function applyPose(camera, pose) {
    camera.position.copy(pose.position);
    camera.up.copy(pose.up);
    camera.lookAt(pose.target);
    camera.updateMatrixWorld();
  }

  // Many world points to the film's canvas at an instant, through the same pose: a 2D layer sees
  // what the world's camera sees without touching it. The matrices are taken, not shared, so two
  // instants can be held at once — a smear is drawn between them.
  function projectorAt(t) {
    applyPose(lens, poseAt(t));
    const view = lens.matrixWorldInverse.clone();
    const projection = lens.projectionMatrix.clone();
    const p = new THREE.Vector3();
    const at = { x: 0, y: 0, depth: 0, front: false };
    return (x, y, z, out = at) => {
      p.set(x, y, z).applyMatrix4(view);
      out.front = p.z < -LENS.near; // behind the camera, a projection turns inside out
      p.applyMatrix4(projection);
      out.x = ((p.x + 1) / 2) * FILM.width;
      out.y = ((1 - p.y) / 2) * FILM.height;
      out.depth = p.z;
      return out;
    };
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

  // A world point in the camera's own frame, for a material that lights in the picture's terms.
  const toView = (camera, point, out) => out.copy(point).applyMatrix4(camera.matrixWorldInverse);

  const projectAt = (t, { x, y, z }) => ({ ...projectorAt(t)(x, y, z) });

  return {
    curve,
    poseAt,
    applyPose,
    projectorAt,
    projectAt,
    stationFrameAt,
    toView,
    headAt,
    moveAt,
  };
}

export const stationOf = (curve, node) => curve.pointAt(paramOf(node));

export function makeCamera(THREE) {
  return new THREE.PerspectiveCamera(LENS.fov, FILM.width / FILM.height, LENS.near, LENS.far);
}
