// Slot 17 · The fall to black — the whip-with-roll and the locked hold, s17 probe (stage5/T8.2;
// C16, K15, K7, K17).
//
// Reading (C16): the void has no set, so the rate of change is the only surface. One closed-form
// path carries two states over the 160-frame window (film f2048–2208, 5.3333 s):
//   A · whip with roll: three swings L–R–L through the void; the disc turns top-down to side view
//       and a blurred terrain pass smears past. Booked off camera.md · Slot 17 (screen column):
//       sweep −1,470 / +762 px/s, zoom +5 %/s, roll +87 °/s (one of the constitution's two named
//       roll exceptions, K15), eight shutter instants.
//   B · hold on black: locked, head at the origin; nothing moves but the date (the date itself is
//       the HUD line, not this probe). v = a = 0 on the rig.
//
// Rig law (camera.md · Slot 17, *The path curve*): position = target + view/zoom; no track, no
// dolly along the rig; d = 15.401 u constant. The three swings read in screen space against the
// streaks — aim offsets in station pixels and the screen roll — not a 3-D track along the curve.
// The fall is a dive, not a fade (K7): the hard gate is the gate layer's own change, painted in
// the index from `timing.js` · GATES g02; this module writes no gate colour.
//
// `makePath(rig = {})` returns `{ poseAt, keys, segments, duration, fps, booked }`. `poseAt(t)`
// for t = 0 … duration returns the pose the index applies: `{ position, target, up }`, plus
// `zoom`, `rollDeg`, `rollRateDegS`, `aimXPx`, `aimYPx`, `d`, `beat`, `segment`, `samples`, and
// the rig-zero bookkeeping (`track`, `dolly`, `rigV`, `rigA`). Every vector is made at the call:
// a pose that edited one it returned before would carry the last seek into this one (K2, K8).
//
// The swing amplitudes, the vertical aim drift and the roll's per-swing sign split are stand-ins
// no design page gives; the booked rates (px/s, %/s, °/s) are the row's own. The film rig's pose
// function writes none of this yet (C23, owed to the mount batch). The reference side is screen
// only: no 3-D reference path is recovered or claimed.

import * as THREE from "./assets/lib/three.module.js";

const DEG = Math.PI / 180;
const clamp01 = (p) => Math.min(Math.max(p, 0), 1);
const smooth = (p) => p * p * (3 - 2 * p);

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

// Aim keys in station pixels: three swings return the aim to the origin for the locked hold. The
// left swing books −1,470 px/s, the right +762 px/s; amplitudes are rate × swing span. The
// vertical drift is a stand-in: the blurred terrain pass rides the lower band, no row gives its
// px.
const X1 = BOOKED.sweepPxS[0] * T1; // −1,470 · 1.4333
const X2 = BOOKED.sweepPxS[1] * T1; // +762 · 1.4333
const aimKeys = [
  { x: 0, y: 0 },
  { x: X1, y: -120 },
  { x: X2, y: 90 },
  { x: 0, y: 0 },
];

// Roll: the +87 °/s exception winds one way per swing, sign following the swing direction
// (L +, R −, L +); each swing's sin envelope returns to 0 at its own end so the hold opens on
// level. Per-swing peak angle ≈ 87 °/s × span.
const rollSpan = BOOKED.rollDegPerSec * T1;
const rollSigns = [1, -1, 1];

const segments = [
  { from: 0, to: T1, name: "A · whip swing 1 (left)", beat: "A", samples: BOOKED.instants },
  { from: T1, to: T2, name: "A · whip swing 2 (right)", beat: "A", samples: BOOKED.instants },
  { from: T2, to: T_A, name: "A · whip swing 3 (left)", beat: "A", samples: BOOKED.instants },
  { from: T_A, to: DURATION, name: "B · locked hold on black", beat: "B", samples: 1 },
];

const worldUp = new THREE.Vector3(0, 1, 0);
const halfTan = Math.tan((FOV * DEG) / 2);
const frameHeightAt1 = 2 * DOLLY_AT_1 * halfTan;
const PIXEL = frameHeightAt1 / 1920; // world units per station pixel at zoom 1

function lerp(a, b, p) {
  return a + (b - a) * p;
}

// Rodrigues rotation of the world up about the forward axis by the roll; otherwise the up stands
// on the vertical ray.
function rolledUp(forward, rollDeg) {
  const axis = forward.clone().normalize();
  const roll = rollDeg * DEG;
  const c = Math.cos(roll);
  const s = Math.sin(roll);
  const dot = axis.dot(worldUp);
  const cross = new THREE.Vector3().crossVectors(axis, worldUp);
  return worldUp
    .clone()
    .multiplyScalar(c)
    .addScaledVector(axis, dot * (1 - c))
    .addScaledVector(cross, s)
    .normalize();
}

export function makePath(rig = {}) {
  const fps = rig.film?.fps ?? FPS;

  function sample(t) {
    const tc = clamp01(t / DURATION) * DURATION;
    let i = 0;
    while (i < segments.length - 1 && tc > segments[i].to) i++;
    const seg = segments[i];
    const p = smooth(clamp01((tc - seg.from) / (seg.to - seg.from)));

    if (seg.beat === "B") {
      // Locked hold: aim on the origin, roll 0, zoom held at the A endpoint, d constant.
      const zoomEnd = 1 + BOOKED.zoomPerSec * T_A;
      const target = new THREE.Vector3(0, 0, 0);
      const position = new THREE.Vector3(0, 0, DOLLY_AT_1);
      return {
        position,
        target,
        up: worldUp.clone(),
        zoom: zoomEnd,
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

    const k0 = aimKeys[i];
    const k1 = aimKeys[i + 1];
    const aimX = lerp(k0.x, k1.x, p);
    const aimY = lerp(k0.y, k1.y, p);
    // Raw phase for the roll envelope: winds out and back inside this swing, level at both
    // boundaries. The aim sweep keeps its own eased p.
    const q = clamp01((tc - seg.from) / (seg.to - seg.from));
    const rollDeg = rollSigns[i] * rollSpan * Math.sin(Math.PI * q);
    // Roll rate per swing: the booked 87 °/s with the swing's sign; the envelope's own derivative
    // peaks under it. Reported alongside the booked number, not as a new design value.
    const rollRateDegS = rollSigns[i] * BOOKED.rollDegPerSec;
    // Zoom: +5 %/s off 1 through A, multiplicative on the station law.
    const zoom = 1 + BOOKED.zoomPerSec * tc;

    const unit = PIXEL / zoom;
    const target = new THREE.Vector3(aimX * unit, aimY * unit, 0);
    // d stays the rig's 15.401 u: no dolly, the magnification is the camera's own zoom, not a
    // distance change (camera.md · Slot 17, *The path curve*: d constant, track 0, dolly 0).
    const view = new THREE.Vector3(0, 0, DOLLY_AT_1);
    const position = target.clone().add(view);
    const forward = target.clone().sub(position);

    return {
      position,
      target,
      up: rolledUp(forward, rollDeg),
      zoom,
      rollDeg,
      rollRateDegS,
      aimXPx: aimX,
      aimYPx: aimY,
      d: DOLLY_AT_1,
      beat: seg.beat,
      segment: seg.name,
      samples: seg.samples,
      // Rig-zero bookkeeping: no track, no dolly, d constant, so v = a = 0 on the rig. The sweep
      // above is the screen column's own, not rig travel.
      track: 0,
      dolly: 0,
      rigV: 0,
      rigA: 0,
    };
  }

  function poseAt(t) {
    return sample(t);
  }

  return { poseAt, keys: aimKeys, segments, duration: DURATION, fps, booked: BOOKED };
}
