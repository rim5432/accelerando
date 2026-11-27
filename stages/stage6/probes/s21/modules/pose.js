// Stage 6 · T5.5 · slot 21's camera: the dive into the last node and the level-out into the
// opening's own glide, as one move.
//
// The design's two states (camera.md · Slot 21): the dive f2688–2712, the disc arriving small and
// growing through the blurred canopy pass; the level-out f2712–2738, decelerating onto the seam's
// stand. They are posed here, in the island's own frame, on the seam's one function: `poseAt(t)`
// is `blendAt` of this module's designed path, with u = t − 50/30, so t = 50/30 (f2738) is the
// seam's pose and speed exactly (C24, K2, K3).
//
// The dive's dolly is log-space and squared (camera.js · dash): it leaves the wide at rest and is
// fastest on the crash frame. No track or dolly number is invented that the design does not name:
// the wide stand's extent reads the arrival disc's 13.3 % width (space.md · Slot 21, f2682); the
// rest is the stand the seam function holds. The one named roll (K15) is the level-out's
// +2 then −7 °/s, levelling to zero at the seam.
import * as THREE from "../assets/lib/three.module.js";
import { FILM } from "/film/timing.js";
import { SEAM, blendAt, rollUp } from "./seam.js";

export const SLOT = { f0: 2688, f1: 2739, frames: 51 };
const F = (n) => n / FILM.fps;
const T_END = F(50); // 1.6667 s — f2738, the seam
const T_DIVE = F(24); // 0.8000 s — f2712, the dive ends, the level-out begins
const L = T_END - T_DIVE; // 0.8667 s — the level-out

// The seam stand, held as the opening's own pose and velocity.
const P0 = new THREE.Vector3(...SEAM.position);
const V0 = new THREE.Vector3(...SEAM.velocity);
const T0 = new THREE.Vector3(...SEAM.target);
const VT0 = new THREE.Vector3(...SEAM.targetVelocity);

// The disc centre the dive's aim holds until the level-out takes over.
const CENTRE = [0, 2.5, 0];

// The level-out roll: +2 °/s for the first share, then −7 °/s back to level, so the roll angle is
// zero at the seam. The split closes the angle: RATE_UP·a + RATE_DOWN·b = 0, a + b = L.
const RATE_UP = 2; // °/s, first half of the level-out
const RATE_DOWN = -7; // °/s, the return to level
const A = (-RATE_DOWN * L) / (RATE_UP - RATE_DOWN); // the up-roll share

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

// The seam stand on its own sphere, around the disc centre, so the dive closes on the same
// geometry the opening holds.
const STAND = sphereOf([P0.x - CENTRE[0], P0.y - CENTRE[1], P0.z - CENTRE[2]]);

// The level-out's hold-back over its own length: the glide would carry the stand this far past the
// seam, so the residual takes it back to the stand by the slot's end.
const BACK = V0.clone().multiplyScalar(L);
const BACK_T = VT0.clone().multiplyScalar(L);

// The wide stand: the arrival disc at 13.3 % of the frame's width (space.md · Slot 21, f2682),
// high and off to the side, outside the world.
const WIDE = { r: 420, theta: -18, phi: 30 };

// The dive: log-space squared dolly from the wide stand to the seam stand; azimuth and elevation
// swing in with it; the aim crosses from the disc centre to the seam's own aim.
function dive(t) {
  const q = Math.min(Math.max(t / T_DIVE, 0), 1);
  const e = ease(q);
  const r = WIDE.r * (STAND.r / WIDE.r) ** (q * q);
  const position = pointOf({
    r,
    theta: lerp(WIDE.theta, STAND.theta, e),
    phi: lerp(WIDE.phi, STAND.phi, e),
  }).add(new THREE.Vector3(...CENTRE));
  const target = new THREE.Vector3(...CENTRE).lerp(T0, e);
  return { position, target, up: new THREE.Vector3(0, 1, 0) };
}

// The level-out: the seam's own glide plus a residual that eases to zero in value and in slope, so
// the landing is the opening's own motion, entered at the opening's own speed. The named roll
// spends here and returns to level at the seam.
function rollDeg(t) {
  const tau = t - T_DIVE;
  if (tau <= 0 || tau >= L) return 0;
  if (tau <= A) return RATE_UP * tau;
  return RATE_UP * A + RATE_DOWN * (tau - A);
}

function levelOut(t) {
  const p = Math.min(Math.max((t - T_DIVE) / L, 0), 1);
  const s = ease(p);
  // Anchor at the dive-end stand: the seam's own glide carries it forward, and the hold-back
  // eases out so the slot ends back on the stand at the glide's own speed.
  const position = P0.clone()
    .addScaledVector(V0, t - T_DIVE)
    .addScaledVector(BACK, -s);
  const target = T0.clone()
    .addScaledVector(VT0, t - T_DIVE)
    .addScaledVector(BACK_T, -s);
  const up = rollUp(position, target, rollDeg(t) * DEG);
  return { position, target, up };
}

// The designed path, whole: dive over f2688–2712, level-out over f2712–2738.
export function designedAt(t) {
  if (t <= T_DIVE) return dive(t);
  return levelOut(t);
}

// The slot's one move: the seam's function plus the designed offset, gated out at the seam.
// u is seconds from the seam: negative on this side, zero at f2738.
export function poseAt(t) {
  const u = t - T_END;
  return blendAt(THREE, u, designedAt(t));
}
