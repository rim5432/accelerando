// Stage 6 · T2.5 · slot 1's camera: the pull-back tail, the black hold and the leave, as one path.
//
// The design's two states (camera.md · Slot 1): the pull-back tail f64–66 continues slot 0's leave —
// the last of the disc tumbling out lower-left, black by f66 (2.200 s), the slot's only roll at
// −3 °/s — then the black hold f66–105: the frame centre holds still while the odometer rolls and
// the head parks (K14). The ring burst at 3.500 s is the slot's leave, not a cut (K16): the camera
// does not move for it, the rings open on the head.
//
// The poses are a function of time alone (stage0/K2); the only writer of the camera transform is
// rig.applyPose. The hold stands at the design's computed d 3.0802 u, zoom 5 (camera.md · Slot 1).

import * as THREE from "../assets/lib/three.module.js";
import { FILM } from "/film/timing.js";
import { PIXEL } from "/film/systems/camera.js";

export const SLOT = { f0: 64, f1: 112, frames: 48 };
// Local seconds: the window opens on film f64, so a film frame n maps to (n − f0) / fps.
const F = (n) => (n - SLOT.f0) / FILM.fps;
const T_TAIL = F(66); // 0.0667 s — black by f66, the third frame of the window
const T_HOLD = F(105); // 1.3667 s — the burst opens at 3.500 s
const T_END = F(112); // 1.6000 s — the window's end

// The tail's start is slot 0's leave held at its end (pose.js · s00, LEAVE): the pull-back hands
// over under no cut. The tail runs out three more frames to black: radius as a ratio, the azimuth
// and elevation a little further out and down, the aim lifted off the disc.
const TAIL_START = { r: 124, theta: -23, phi: -9.5, aim: [8, 11, 0], roll: -0.6 };
const TAIL_END = { r: 150, theta: -26, phi: -10, aim: [10, 13, 0], roll: -0.8 };

// The black hold's computed stand (camera.md · Slot 1, arrive f80 hold): the film's stand ray
// (position − target), up and zoom 5, d 3.0802 u. The head's foot is the origin; the aim offsets
// the head to its measured park — capture (144, 461) vs centre (240, 426), ×2.25 → 216 px left,
// 79 px below on ours. The frame centre holds still through the hold (K14); head, reel and slab move.
const HOLD = {
  view: [-0.6785, 0.6038, 2.9432],
  aim: [216, 79],
  up: [0.3417, 0.9398, 0],
  zoom: 5,
};

const ease = (p) => {
  const k = Math.min(Math.max(p, 0), 1);
  return k * k * (3 - 2 * k);
};
const lerp = (a, b, u) => a + (b - a) * u;
const DEG = Math.PI / 180;

const pointOf = ({ r, theta, phi }) =>
  new THREE.Vector3(
    r * Math.cos(phi * DEG) * Math.sin(theta * DEG),
    r * Math.sin(phi * DEG),
    r * Math.cos(phi * DEG) * Math.cos(theta * DEG),
  );

// An up vector rolled about the view's own axis: the tail's named roll (K15), nothing else.
function rollUp(position, target, rollRad) {
  const forward = target.clone().sub(position).normalize();
  const up = new THREE.Vector3(0, 1, 0);
  if (Math.abs(rollRad) < 1e-9) return up;
  const cross = new THREE.Vector3().crossVectors(forward, up).normalize();
  return up
    .clone()
    .multiplyScalar(Math.cos(rollRad))
    .addScaledVector(cross, Math.sin(rollRad))
    .normalize();
}

// The pull-back tail: radius multiplies as a ratio, azimuth and elevation swing out and down, the
// aim lifts off the disc, the roll continues at the slot's named −3 °/s.
function tail(t) {
  const u = ease(t / T_TAIL);
  const r = TAIL_START.r * (TAIL_END.r / TAIL_START.r) ** u;
  const position = pointOf({
    r,
    theta: lerp(TAIL_START.theta, TAIL_END.theta, u),
    phi: lerp(TAIL_START.phi, TAIL_END.phi, u),
  });
  const target = new THREE.Vector3(
    lerp(TAIL_START.aim[0], TAIL_END.aim[0], u),
    lerp(TAIL_START.aim[1], TAIL_END.aim[1], u),
    lerp(TAIL_START.aim[2], TAIL_END.aim[2], u),
  );
  const roll = lerp(TAIL_START.roll, TAIL_END.roll, u);
  const up = rollUp(position, target, roll * DEG);
  return { position, target, up, zoom: 1 };
}

// The black hold: one computed stand, held still. The head, reel and slab are what move; the centre
// does not. The aim's pixel offsets turn to world units by PIXEL/zoom, the film's own stand rule.
function hold() {
  const up = new THREE.Vector3(...HOLD.up).normalize();
  const across = new THREE.Vector3(up.y, -up.x, 0);
  const unit = PIXEL / HOLD.zoom;
  const target = across
    .clone()
    .multiplyScalar(HOLD.aim[0] * unit)
    .addScaledVector(up, HOLD.aim[1] * unit);
  const position = target.clone().add(new THREE.Vector3(...HOLD.view));
  return { position, target, up, zoom: HOLD.zoom };
}

// The head's place in the scene at an instant: the hold stand's foot, a projected point of the 3D
// frame (stage2/K5).
export function headPark() {
  return new THREE.Vector3(0, 0, 0);
}

// The slot's path, whole: the tail over f64–66, then the hold through the burst's leave.
export function poseAt(t) {
  if (t <= T_TAIL) return tail(t);
  return hold();
}

export const SLOT_TIMES = { T_TAIL, T_HOLD, T_END };
