// Slot 17 · The fall to black — the whip-with-roll and the locked hold, s17 probe (stage5/T8.2;
// C16, K15, K7, K17).
//
// Reading (C16): one closed-form path carries two states over the 160-frame window
// (film f2048–2208, 5.3333 s):
//   A · whip with roll: three swings L–R–L; the carried voxel disc turns top-down to side view and
//       its cliffs / white blocks smear past in the lower band (the blurred terrain pass,
//       camera.md · Slot 17 row A). Booked off camera.md · Slot 17 (screen column):
//       sweep −1,470 / +762 px/s, zoom +5 %/s, roll +87 °/s, eight shutter instants.
//   B · hold on black: locked, head at the origin; nothing moves but the date (the date itself is
//       the HUD line, not this probe). v = a = 0 on the rig.
//
// World seam (this pass): the blurred pass carries the voxel world's own material — the island
// from `./modules/island.js` (film-owned `film/devices/voxel-world.js`, C26) — posed in its own
// facts over the A beats: nadir reveal → oblique tilt → side-on lower band, then sunk below the
// frame through B. The streak field remains the upper void's faint air lines, not the pass's
// substance. The key bearings, distances and heights are probe stand-ins no design page gives;
// the film rig's pose function writes none of this yet (C23, owed to the mount batch). The
// reference side is screen only: no 3-D reference path is recovered or claimed.
//
// `makePath(rig = {})` returns `{ poseAt, keys, segments, duration, fps, booked }`. `poseAt(t)`
// for t = 0 … duration returns the pose the index applies: `{ position, target, up }`, plus
// `zoom`, `rollDeg`, `rollRateDegS`, `aimXPx`, `aimYPx`, `d`, `beat`, `segment`, `samples`, and
// the rig-zero bookkeeping (`track`, `dolly`, `rigV`, `rigA`). Every vector is made at the call:
// a pose that edited one it returned before would carry the last seek into this one (K2, K8).

import * as THREE from "./assets/lib/three.module.js";

const DEG = Math.PI / 180;
const clamp01 = (p) => Math.min(Math.max(p, 0), 1);

// Dolly anchor at zoom 1, the film rig's station distance (camera.js · DISTANCE law).
const DOLLY_AT_1 = 15.401;
const FOV = 38;

// Slot 17 window: 160 frames at 30 fps.
const FRAMES = 160;
const FPS = 30;
const DURATION = FRAMES / FPS;

// Phase ends over the window: A whip 0–4.300 s (129 f), B locked hold 4.300–5.3333 s (31 f).
// The black gate g02 covers local f148–159 (t 4.9333–5.3333); it sits inside B and is painted
// by the index, not this module.
const T_A = 4.3;
// Three swings L–R–L, evenly split across A.
const T1 = T_A / 3;
const T2 = (2 * T_A) / 3;

// Booked off camera.md · Slot 17 (screen column; evidence.md · Slot 17, note row 13b).
const BOOKED = {
  sweepPxS: [-1470, 762, -1470], // L – R – L
  zoomPerSec: 0.05, // +5 %/s
  rollDegPerSec: 87, // °/s, the named roll exception (K15)
  instants: 8,
  d: DOLLY_AT_1,
};

// Roll: the +87 °/s exception winds one way per swing, sign following the swing direction
// (L +, R −, L +); each swing's sin envelope returns to 0 at its own end so the hold opens on
// level. Per-swing peak angle ≈ 87 °/s × swing-span.
const rollSpan = BOOKED.rollDegPerSec * T1;
const rollSigns = [1, -1, 1];

// Key poses in the island's own frame (facts: disc centre 0,0,0; ground y = 0; hills to 9.5 u;
// bbox x ±12.25, z ±13.25). K0 nadir over the disc (the f1908 top-down green disc); K1/K2 tilt
// through the oblique reads (f1920 / f1932); K3 side-on with the terrain in the lower band (f1940
// smear); K4 sunk below the frame for the black hold (f1942 → f1944). The film rig's station
// frame does not apply to this probe; these bearings are stand-ins paid at the mount (C23).
const worldUp = new THREE.Vector3(0, 1, 0);
// Group scale applied in the index (island.object.scale): a probe-side group transform, the device
// profile and token counts untouched. K3 holds an elevated oblique so the canopy mat fills the band
// rather than the loam cone underside; the vertical squash is split from the footprint scale in the
// index. K4 sinks the world out through B. The hold aim stays near the origin so the head parks
// screen-centre. Bearings/distance/height remain stand-ins paid at the mount (C23).
const keys = [
  {
    P: new THREE.Vector3(0, 30.0, 0),
    T: new THREE.Vector3(0, 0, 0),
    U: new THREE.Vector3(0, 0, 1),
    zoom: 0.5,
    islandY: 0,
  },
  {
    P: new THREE.Vector3(0, 16.0, 12.0),
    T: new THREE.Vector3(0, 1.0, 0),
    U: worldUp.clone(),
    zoom: 0.55,
    islandY: 0,
  },
  {
    P: new THREE.Vector3(0, 11.0, 18.0),
    T: new THREE.Vector3(0, 0.0, 0),
    U: worldUp.clone(),
    zoom: 0.58,
    islandY: 0,
  },
  {
    P: new THREE.Vector3(0, 14.0, 18.0),
    T: new THREE.Vector3(0, 0.0, 0),
    U: worldUp.clone(),
    zoom: 0.58,
    islandY: -4.0,
  },
  {
    P: new THREE.Vector3(0, 14.0, 18.0),
    T: new THREE.Vector3(0, 0.0, 0),
    U: worldUp.clone(),
    zoom: 0.58,
    islandY: -20.0,
  },
];

const segments = [
  { from: 0, to: T1, name: "A · whip swing 1 (left)", beat: "A", samples: BOOKED.instants },
  { from: T1, to: T2, name: "A · whip swing 2 (right)", beat: "A", samples: BOOKED.instants },
  { from: T2, to: T_A, name: "A · whip swing 3 (left)", beat: "A", samples: BOOKED.instants },
  { from: T_A, to: DURATION, name: "B · locked hold on black", beat: "B", samples: 1 },
];

const halfTan = Math.tan((FOV * DEG) / 2);
const frameHeightAt1 = 2 * DOLLY_AT_1 * halfTan;
const PIXEL = frameHeightAt1 / 1920; // world units per station pixel at zoom 1

// Catmull-Rom blend of four neighbours (0.5 coefficient), C1 continuous at the keys.
function crScalar(k0, k1, k2, k3, p) {
  const p2 = p * p;
  const p3 = p2 * p;
  return (
    0.5 *
    (2 * k1 +
      (-k0 + k2) * p +
      (2 * k0 - 5 * k1 + 4 * k2 - k3) * p2 +
      (-k0 + 3 * k1 - 3 * k2 + k3) * p3)
  );
}

function crVec(k0, k1, k2, k3, p) {
  const p2 = p * p;
  const p3 = p2 * p;
  const out = k1.clone().multiplyScalar(2);
  out.addScaledVector(k2.clone().sub(k0), p);
  out.addScaledVector(
    k0.clone().multiplyScalar(2).sub(k1.clone().multiplyScalar(5)).addScaledVector(k2, 4).sub(k3),
    p2,
  );
  out.addScaledVector(
    k0.clone().negate().addScaledVector(k1, 3).addScaledVector(k2, -3).add(k3),
    p3,
  );
  return out.multiplyScalar(0.5);
}

// Rodrigues rotation of v about unit axis by theta; the whip roll about the view ray.
function rotAxis(v, axis, theta) {
  const a = axis.clone().normalize();
  const c = Math.cos(theta);
  const s = Math.sin(theta);
  const dot = a.dot(v);
  const cross = a.clone().cross(v);
  return v
    .clone()
    .multiplyScalar(c)
    .addScaledVector(a, dot * (1 - c))
    .addScaledVector(cross, s);
}

export function makePath(rig = {}) {
  const fps = rig.film?.fps ?? FPS;

  function sample(t) {
    const tc = clamp01(t / DURATION) * DURATION;
    let i = 0;
    while (i < segments.length - 1 && tc > segments[i].to) i++;
    const seg = segments[i];
    const p = clamp01((tc - seg.from) / (seg.to - seg.from));

    if (seg.beat === "B") {
      // Locked hold: aim on the origin, roll 0, zoom held at the A endpoint, d constant.
      const k = keys[keys.length - 1];
      return {
        position: k.P.clone(),
        target: k.T.clone(),
        up: worldUp.clone(),
        zoom: k.zoom,
        islandY: k.islandY,
        rollDeg: 0,
        rollRateDegS: 0,
        aimXPx: 0,
        aimYPx: 0,
        d: DOLLY_AT_1,
        beat: seg.beat,
        segment: seg.name,
        samples: seg.samples,
        track: 0,
        dolly: 0,
        rigV: 0,
        rigA: 0,
      };
    }

    const k0 = keys[Math.max(i - 1, 0)];
    const k1 = keys[i];
    const k2 = keys[i + 1];
    const k3 = keys[Math.min(i + 2, keys.length - 1)];
    const position = crVec(k0.P, k1.P, k2.P, k3.P, p);
    const target = crVec(k0.T, k1.T, k2.T, k3.T, p);
    const up = crVec(k0.U, k1.U, k2.U, k3.U, p).normalize();
    const zoom = crScalar(k0.zoom, k1.zoom, k2.zoom, k3.zoom, p);
    const islandY = crScalar(k0.islandY ?? 0, k1.islandY ?? 0, k2.islandY ?? 0, k3.islandY ?? 0, p);

    // Raw phase for the roll envelope: winds out and back inside this swing, level at both
    // boundaries. The key pose keeps its own CR p.
    const q = clamp01((tc - seg.from) / (seg.to - seg.from));
    const rollDeg = rollSigns[i] * rollSpan * Math.sin(Math.PI * q);
    const rollRateDegS = rollSigns[i] * BOOKED.rollDegPerSec;

    const forward = target.clone().sub(position).normalize();
    const rolled = rotAxis(up, forward, rollDeg * DEG);

    const unit = PIXEL / zoom;
    const aimXPx = target.x / unit;
    const aimYPx = target.y / unit;
    const d = position.distanceTo(target);

    return {
      position,
      target,
      up: rolled.normalize(),
      zoom,
      islandY,
      rollDeg,
      rollRateDegS,
      aimXPx,
      aimYPx,
      d,
      beat: seg.beat,
      segment: seg.name,
      samples: seg.samples,
      // Rig-zero bookkeeping: probe stand-in poses read against the island facts, not a rig
      // track; the film's rig solve is owed to the mount (C23).
      track: 0,
      dolly: 0,
      rigV: 0,
      rigA: 0,
    };
  }

  function poseAt(t) {
    return sample(t);
  }

  return { poseAt, keys, segments, duration: DURATION, fps, booked: BOOKED };
}
