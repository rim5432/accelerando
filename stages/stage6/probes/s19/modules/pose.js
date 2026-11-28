// Stage 6 · T3.5 · slot 19's camera: the climb tail, the hold, the pull-back and the handoff
// park, as one move.
//
// The design's three phases (camera.md · Slot 19): the climb up the line the film has ridden,
// the hold while the two credit lines type (the type is what moves; the frame centre holds still,
// K14), and the pull-back that hands to the reveal. Our window is f2432–2527 (96 frames, 3.2000
// s); the reference's own climb runs before it, so our first frames are its tail settling onto
// the label. After the pull-back the pose parks at the handoff point and holds it: the reveal owns
// the next pull-back, this slot invents no track or dolly number beyond the named move (debt C18).
//
// The geometry is the film's own stand (camera.js · DISTANCE, AZIMUTH, ELEVATION, the aim's
// screen-pixel offset turned to world units by PIXEL/zoom); the stand-in endpoints below are this
// slot's own designed numbers, re-homed with the mount batch like the other probes. No tween
// touches the camera: this module is the probe's only pose, applied by the single writer
// rig.applyPose (stage2/K3, stage0/K2).
import * as THREE from "../assets/lib/three.module.js";
import { FILM } from "/film/timing.js";
import { LENS, PIXEL } from "/film/systems/camera.js";

export const SLOT = { f0: 2432, f1: 2528, frames: 96 };
const F = (n) => n / FILM.fps;

// Phase joins, in composition frames from the slot's first frame (timing.js `s19`).
const F_CLIMB = 5; // f' 0–4: the climb tail settles onto the label
const F_HOLD = 18; // f' 5–17: the hold, the type moves, the centre holds
const F_PULL = 37; // f' 18–36: the pull-back toward the curve
const F_END = 96; // f' 37–95: the handoff park, carried continuous into the reveal
const T_CLIMB = F(F_CLIMB);
const T_HOLD = F(F_HOLD);
const T_PULL = F(F_PULL);
const T_END = F(F_END);

// The film's stand geometry (systems/camera.js, poseAt): distance, azimuth off the normal,
// elevation above it, and the aim above the station's middle.
const DISTANCE = 15.5;
const AZIMUTH = (16 * Math.PI) / 180;
const ELEVATION = (9 * Math.PI) / 180;
const STATION_AT = 0.57;
const FRAME_HEIGHT = 2 * DISTANCE * Math.tan((LENS.fov * Math.PI) / 360);
const AIM_ABOVE = (STATION_AT - 0.5) * FRAME_HEIGHT;

const ease = (p) => {
  const k = Math.min(Math.max(p, 0), 1);
  return k * k * (3 - 2 * k);
};
const lerp = (a, b, u) => a + (b - a) * u;

// Endpoint stands, this slot's own designed numbers. `foot` is the head's point of the scene;
// `aim` is the aim's offset from the head in screen pixels (right, down); `zoom` the stand's
// magnification; `rollDeg` the one named roll.
// Aim offsets are screen px (right, down) to the reference's own parks, mapped to ours ×2.25:
// climb tail (104,435), hold (101,443), pull-back end (237,427) — head_runs.csv stretch 51.
const CLIMB = {
  foot: [-0.2, 0.5, 0],
  aim: [305, 0],
  zoom: 1.12,
  rollDeg: 0.17, // +1 °/s over the climb tail
};
const HOLD = {
  foot: [0, 0, 0],
  aim: [313, 37],
  zoom: 1,
  rollDeg: 0,
};
const PULL = {
  foot: [0, -0.2, 0],
  aim: [0, 1],
  zoom: 0.68, // −52 %/s over the pull-back's 0.633 s, compounded
  rollDeg: 0.63, // +1 °/s over the pull-back
};

function standOf(end) {
  const roll = (end.rollDeg * Math.PI) / 180;
  const across = new THREE.Vector3(Math.cos(roll), Math.sin(roll), 0);
  const along = new THREE.Vector3(-Math.sin(roll), Math.cos(roll), 0);
  const unit = PIXEL / end.zoom;
  const foot = new THREE.Vector3(...end.foot);
  const target = foot
    .clone()
    .addScaledVector(along, end.aim[1] * unit)
    .addScaledVector(across, end.aim[0] * unit);
  const view = across
    .clone()
    .multiplyScalar(-DISTANCE * Math.sin(AZIMUTH) * Math.cos(ELEVATION))
    .addScaledVector(along, DISTANCE * Math.sin(ELEVATION) - AIM_ABOVE)
    .add(new THREE.Vector3(0, 0, DISTANCE * Math.cos(AZIMUTH) * Math.cos(ELEVATION)));
  const position = target.clone().addScaledVector(view, 1 / end.zoom);
  // The picture's own up, rotated by the roll in the plane — the film's poseAt carries `along`
  // as the camera up, not a world-up rolled about the view axis.
  const up = along.clone();
  return { position, target, up, zoom: end.zoom, foot };
}

function mixStand(a, b, u) {
  const e = {
    foot: [
      lerp(a.foot[0], b.foot[0], u),
      lerp(a.foot[1], b.foot[1], u),
      lerp(a.foot[2], b.foot[2], u),
    ],
    aim: [lerp(a.aim[0], b.aim[0], u), lerp(a.aim[1], b.aim[1], u)],
    zoom: lerp(a.zoom, b.zoom, u),
    rollDeg: lerp(a.rollDeg, b.rollDeg, u),
  };
  return standOf(e);
}

// The designed path, whole: climb tail → hold → pull-back → handoff park.
function designedAt(t) {
  if (t <= T_CLIMB) return mixStand(CLIMB, HOLD, ease(t / T_CLIMB));
  if (t <= T_HOLD) return standOf(HOLD);
  if (t <= T_PULL) return mixStand(HOLD, PULL, ease((t - T_HOLD) / (T_PULL - T_HOLD)));
  return standOf(PULL);
}

// The head's place in the scene at an instant: a projected point of the 3D frame (stage2/K5).
export function headAt(t) {
  return designedAt(t).foot.clone();
}

// The slot's one pose: position, target, up and the stand's magnification, a function of time alone.
export function poseAt(t) {
  const s = designedAt(Math.min(Math.max(t, 0), T_END));
  return {
    position: s.position,
    target: s.target,
    up: s.up,
    zoom: s.zoom,
  };
}
