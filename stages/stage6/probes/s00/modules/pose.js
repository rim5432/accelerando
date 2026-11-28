// Stage 6 · T1.6 · slot 0's camera: the glide, the drop back and the leave, as one move.
//
// The design's three phases (camera.md · Slot 0): a ground-level glide forward with a slight right
// turn (f0–45), the drop back until the island reads as a whole disc hanging on the line (f45–57),
// and the pull-back leave that hands to the rewind (f57–64). They are posed here, in the island's
// own frame, on the seam's one function: `poseAt(t)` is `blendAt` of this module's designed path, so
// t = 0 is the seam's pose and speed exactly (C24, K2, K3).
//
// The boom and the leave are exponential in radius — a dolly's even steps are ratios — so the
// ground drops away slowly and the disc is flung out on the last frames, which is the read the shot
// list names (the disc recedes and tumbles out lower-left). No track or dolly number is invented
// here that the design does not name: the extents are the ones space.md · Slot 0 measures.
import * as THREE from "../assets/lib/three.module.js";
import { FILM } from "/film/timing.js";
import { SEAM, blendAt, rollUp } from "./seam.js";

export const SLOT = { f0: 0, f1: 64, frames: 64 };
const F = (n) => n / FILM.fps;
const T_GLIDE = F(45); // 1.500 s — the glide ends
const T_BOOM = F(57); // 1.900 s — the drop back ends, the leave begins
const T_END = F(64); // 2.133 s — the window's end

// The glide's end, in the island's own frame: two and a half units forward of the seam's stand,
// still inside the canopy. The aim has crossed to the right of it — the slight right turn.
const GLIDE_END = { position: [1.3, 8.2, 10.2], target: [3.4, 5.2, -1.5] };
// The drop back: the camera swings out and down around the disc, to where the disc reads as a whole
// disc against the void and its underside is just open (the measured 52.7 % of the width at f63 sits
// near this radius).
const BOOM = { r: 104, theta: -20, phi: -9 };
// The leave: out on the last frames, the aim lifted so the disc falls out lower-left, and the one
// named roll — −3 °/s over f57–63, which is −0.6°.
const LEAVE = { r: 124, theta: -23, phi: -9.5, aim: [8, 11, 0], roll: -0.6 };

const ease = (p) => {
  const k = Math.min(Math.max(p, 0), 1);
  return k * k * (3 - 2 * k);
};
const lerp = (a, b, u) => a + (b - a) * u;
const DEG = Math.PI / 180;

const sphereOf = (p) => {
  const r = Math.hypot(p[0], p[1], p[2]);
  return { r, theta: Math.atan2(p[0], p[2]) / DEG, phi: Math.asin(p[1] / r) / DEG };
};
const pointOf = ({ r, theta, phi }) =>
  new THREE.Vector3(
    r * Math.cos(phi * DEG) * Math.sin(theta * DEG),
    r * Math.sin(phi * DEG),
    r * Math.cos(phi * DEG) * Math.cos(theta * DEG),
  );

// The glide: the seam's own stand and speed, plus a residual that is zero at t = 0 and eases out —
// so the first frames are the seam function's and the glide is entered, not cut.
function glide(t) {
  const p0 = new THREE.Vector3(...SEAM.position);
  const v0 = new THREE.Vector3(...SEAM.velocity);
  const t0 = new THREE.Vector3(...SEAM.target);
  const vt = new THREE.Vector3(...SEAM.targetVelocity);
  const u = ease(t / T_GLIDE);
  const dp = new THREE.Vector3(...GLIDE_END.position)
    .sub(p0)
    .sub(v0.clone().multiplyScalar(T_GLIDE));
  const dt = new THREE.Vector3(...GLIDE_END.target).sub(t0).sub(vt.clone().multiplyScalar(T_GLIDE));
  return {
    position: p0.clone().addScaledVector(v0, t).addScaledVector(dp, u),
    target: t0.clone().addScaledVector(vt, t).addScaledVector(dt, u),
    up: new THREE.Vector3(0, 1, 0),
  };
}

// The drop back: radius multiplies as a ratio, azimuth and elevation swing out and down.
function boom(t) {
  const u = ease((t - T_GLIDE) / (T_BOOM - T_GLIDE));
  const s0 = sphereOf(GLIDE_END.position);
  const r = s0.r * (BOOM.r / s0.r) ** u;
  const position = pointOf({
    r,
    theta: lerp(s0.theta, BOOM.theta, u),
    phi: lerp(s0.phi, BOOM.phi, u),
  });
  const target = new THREE.Vector3(...GLIDE_END.target).multiplyScalar(1 - u);
  return { position, target, up: new THREE.Vector3(0, 1, 0) };
}

// The leave: further out, the aim lifted off the disc, and the roll.
function leave(t) {
  const u = ease((t - T_BOOM) / (T_END - T_BOOM));
  const r = BOOM.r * (LEAVE.r / BOOM.r) ** u;
  const position = pointOf({
    r,
    theta: lerp(BOOM.theta, LEAVE.theta, u),
    phi: lerp(BOOM.phi, LEAVE.phi, u),
  });
  const target = new THREE.Vector3(...LEAVE.aim).multiplyScalar(u);
  const up = rollUp(position, target, LEAVE.roll * DEG * u);
  return { position, target, up };
}

// The designed path, whole: three phases over the slot's 64 frames.
export function designedAt(t) {
  if (t <= T_GLIDE) return glide(t);
  if (t <= T_BOOM) return boom(t);
  return leave(t);
}

// The slot's one move: the seam's function plus the designed offset, gated out at the seam.
export function poseAt(t) {
  return blendAt(THREE, t, designedAt(t));
}
