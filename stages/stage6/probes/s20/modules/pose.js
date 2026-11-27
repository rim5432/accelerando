// Stage 6 · T4.7 · slot 20's camera: the pull-back, the turn face-on, the dead hold, as one move.
//
// The design's three phases (camera.md · Slot 20), posed here as a function of time alone (K2):
//
//   1. Pull-back, edge-on (f2528 → the turn). The beam and head carry in from the credit; the line
//      still reads edge-on. The camera dollies back along the station's ray, the head's last park
//      (the curve's last node) held as the fixed point the shrink holds to.
//   2. The turn and the warp (late in the pull). The offset swings from in-plane to face-on while
//      the dolly compounds out to the widest stand; place, angle and glow carry across the instant
//      the line becomes the curve (K5). The turn runs late, so the edge-on read holds most of the
//      pull.
//   3. The dead hold (f2589 → f2649, two seconds), then the same held pose to the window's end.
//      The dive's first growth at the last node is booked to slot 21; this window ends on the held
//      curve, not on a dive.
//
// Roll zero throughout (K14, K15; camera.md · Slot 20). One named move for the slot; no cut at
// the leave. The extents are tuned to the hold's measured bbox (space.md · Slot 20): the whole
// curve, face-on, centred against the void.
import * as THREE from "../assets/lib/three.module.js";
import { FILM } from "/film/timing.js";
import { RUN, RISE, makeCurve } from "/film/systems/curve.js";

export const SLOT = { f0: 2528, f1: 2688, frames: 160 };
const F = (n) => n / FILM.fps;

// The probe displays the film's curve scaled about its origin: the lens' far plane (500 u, the
// film's own LENS) cannot hold the unscaled 160 × 240 box at the wide stand, and the stand geometry
// this slot owes is posed here, not in the film. The tube's pixel radius is set in the shader, so
// the scale does not thin or thicken the line.
export const SCALE = 0.55;

const curve = makeCurve(THREE);
// The last node: where the island will hang (space.md · Slot 20), and the fixed point of the pull.
const END = curve.pointAt(1).multiplyScalar(SCALE);
// The hold stand faces the curve's box centre, so the whole argument reads centred against the void.
const CENTRE = new THREE.Vector3((RUN / 2) * SCALE, (RISE / 2) * SCALE, 0);

const T_TURN = F(24); // 0.800 s — edge-on pull ends, the turn begins (late in the pull)
const T_HOLD = F(61); // 2.033 s — the turn eases out; the dead hold begins (ref f2589, 86.300 s)

// Arrival: the station stand beside the last node, in the curve's plane — the line reads edge-on.
const D_ARR = 15.4; // the film's held stand (camera.md · The path curve: d 15.4008 u)
// The distance at the turn's start, still edge-on, already drawn back off the head.
const D_MID = 80;
// The hold: the widest shot in the film, the whole curve face-on against the void (inside the far plane).
const D_HOLD = 380;

// The offset's two rays: in-plane (−x, looking across the run) at the edge-on arrival; out along
// the plane's normal (+z) at the face-on hold.
const RAY_EDGE = new THREE.Vector3(-1, 0, 0);
const RAY_FACE = new THREE.Vector3(0, 0, 1);

const ease = (p) => {
  const k = Math.min(Math.max(p, 0), 1);
  return k * k * (3 - 2 * k);
};

// Phase 1: edge-on draw-back, the last node the fixed point. The distance compounds as a ratio —
// a dolly's even steps are ratios — so the line shrinks slowly off the head.
function edgePull(t) {
  const u = ease(t / T_TURN);
  const d = D_ARR * (D_MID / D_ARR) ** u;
  const position = END.clone().addScaledVector(RAY_EDGE, d);
  return { position, target: END.clone(), up: new THREE.Vector3(0, 1, 0) };
}

// Phase 2: the warp and the turn. The ray swings out of the plane to face-on, the distance compounds
// to the hold stand, and the aim drifts from the last node to the curve's centre.
function turnWarp(t) {
  const u = ease((t - T_TURN) / (T_HOLD - T_TURN));
  const d = D_MID * (D_HOLD / D_MID) ** u;
  const ray = RAY_EDGE.clone().lerp(RAY_FACE, u).normalize();
  const target = END.clone().lerp(CENTRE, u);
  const position = target.clone().addScaledVector(ray, d);
  return { position, target, up: new THREE.Vector3(0, 1, 0) };
}

// Phase 3: the dead hold. One pose, nothing moving (K7), held to the window's end.
function hold() {
  const position = CENTRE.clone().addScaledVector(RAY_FACE, D_HOLD);
  return { position, target: CENTRE.clone(), up: new THREE.Vector3(0, 1, 0) };
}

// The slot's one move: a function of the instant alone.
export function poseAt(t) {
  if (t <= T_TURN) return edgePull(t);
  if (t <= T_HOLD) return turnWarp(t);
  return hold();
}

export const SLOT_TIMES = { T_TURN, T_HOLD };
