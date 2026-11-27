// Stage 6 · the seam · one pose function, read on both sides (choices.md · C24; constraints K2, K3).
//
// The film's last frame (f2738) steps into its first (f0). Two paths that meet agree only where
// they meet; this module makes the agreement structural: both sides read THIS function. `seamPose`
// is the opening's own motion at the seam — its position and its velocity — evaluated at u seconds
// from the seam, negative before it (slot 21) and positive after it (slot 0).
//
// A side's designed move is written as an offset on this function, and `blendAt` gates that offset
// by `bandGate`: zero at the seam, rising to one over BAND seconds, so the frames inside the band
// are poses of the seam function alone and the offset enters with no step and no kick. Both sides
// call it, so the last frames and the first are poses of one function of time, in position and in
// speed (K3), by construction rather than by fitting.
//
// Canonical here; each probe carries a byte copy, held by stages/stage6/snapshots/guard.py.
import * as THREE from "../assets/lib/three.module.js";

// The pose the loop lands in, in the island's own frame (the probe's world units): a player beside
// the terrain, inside the canopy, gliding forward. Read as the slot 0 arrival frame (f0) and the
// slot 21 departure frame (f2738).
export const SEAM = Object.freeze({
  frame: 2738,
  seconds: 2738 / 30, // 91.2667 s
  position: [0.6, 8.6, 12.4],
  velocity: [0.45, -0.08, -1.6], // world units per second: forward, a little right, a touch down
  target: [1.8, 5.4, 0.5],
  targetVelocity: [0.4, -0.05, -1.2], // the aim turns right as the glide runs
  up: [0, 1, 0],
  zoom: 1,
});

// Seconds either side of the seam that are the seam function alone: longer than one exposure, so a
// frame at the joint cannot read as a frame of either designed move.
export const BAND = 0.3;

const v = (a) => new THREE.Vector3(a[0], a[1], a[2]);

export function seamPose(THREE_, u) {
  // The pose is built from the module's own THREE: `v` below closes over it.
  return {
    position: v(SEAM.position).addScaledVector(v(SEAM.velocity), u),
    target: v(SEAM.target).addScaledVector(v(SEAM.targetVelocity), u),
    up: v(SEAM.up),
    zoom: SEAM.zoom,
  };
}

// The seam's speed at an instant: the derivative of `seamPose`, spelled once so a measured seam row
// reads the same number the pose is built from.
export function seamSpeed() {
  return { position: v(SEAM.velocity), target: v(SEAM.targetVelocity) };
}

// 0 at the seam, 1 at and beyond BAND seconds from it, smooth at both ends.
export function bandGate(u) {
  const k = Math.min(Math.max(Math.abs(u) / BAND, 0), 1);
  return k * k * (3 - 2 * k);
}

// The pose a side renders: the seam's function plus its own designed offset, gated out at the seam.
export function blendAt(THREE_, u, designed) {
  const seam = seamPose(THREE_, u);
  const g = bandGate(u);
  const mix = (base, side) => base.clone().add(side.clone().sub(base).multiplyScalar(g));
  return {
    position: mix(seam.position, designed.position),
    target: mix(seam.target, designed.target),
    up: mix(seam.up, designed.up).normalize(),
    zoom: designed.zoom ?? seam.zoom,
  };
}

// An up vector rolled about the view's own axis: the one term a named roll spends (K15).
export function rollUp(position, target, rollRad) {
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
