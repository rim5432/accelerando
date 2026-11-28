// Slot 14 · The world seed — the fill / glide-left / dive closed-form camera path for the s14
// probe (stage5/T2.2; pays C20).
//
// Reading (C20): the camera leaves the rig's track on one closed-form path; the field does
// not move past a fixed framing. Three beats on one arc (camera.md · Slot 14):
//   A · fill: wide near-hold, the head at the field's centre
//   B · glide left, with the glide roll: the set slides across the frame, four instants read
//   C · dive onto the site: the dolly closes on the settled ring; the head rides the site
//
// `makePath(rig)` returns `{ poseAt, keys, segments, duration, fps }`. `poseAt(t)`
// for t = 0 … duration returns the pose the index applies: `{ position, target, up }`, plus
// `zoom`, `rollDeg`, `beat` and `segment` for the readout. Every vector is made at the call:
// a pose that edited one it returned before would carry the last seek into this one.
//
// The key distances, azimuths and rolls are stand-ins no design page gives; the film rig's
// station frame does not apply to this probe, and the mount batch (C24) re-homes the path to
// the station's facts. The reference side is screen only: no 3-D reference path is recovered
// or claimed.

import * as THREE from "./assets/lib/three.module.js";

const DEG = Math.PI / 180;
const clamp01 = (p) => Math.min(Math.max(p, 0), 1);
const smooth = (p) => p * p * (3 - 2 * p);

// Dolly anchor at zoom 1, the film rig's station distance (camera.js · DISTANCE law).
const DOLLY_AT_1 = 15.401;

export function makePath(rig = {}) {
  const fps = rig.film?.fps ?? 30;
  const FRAMES = 160;
  const duration = FRAMES / fps;

  const worldUp = new THREE.Vector3(0, 1, 0);

  // Phase ends over the 160-frame window, the old 254-frame beat shares kept proportionally:
  // A 43 f (0–1.449 s), B 57 f (1.449–3.338 s), C 60 f (3.338–5.3333 s).
  const tA = 1.449;
  const tB = 3.338;
  const segments = [
    { from: 0, to: tA, name: "A · fill: wide near-hold, head at the field centre", beat: "A" },
    { from: tA, to: tB, name: "B · glide left with the glide roll", beat: "B" },
    { from: tB, to: duration, name: "C · dive onto the settled site", beat: "C" },
  ];

  // Key poses as spherical bearings about the site: azimuth left (−), elevation above the
  // normal, distance, roll degrees, and the aim point. A holds the station; B swings left
  // and rolls; C dollies in and re-centres on the ring.
  const keys = [
    { az: -16 * DEG, el: 9 * DEG, d: DOLLY_AT_1, roll: 0, target: [0, 0.25, 0], beat: "A" },
    { az: -16 * DEG, el: 9 * DEG, d: DOLLY_AT_1, roll: 0, target: [0, 0.25, 0], beat: "A" },
    { az: -36 * DEG, el: 11 * DEG, d: 14.2, roll: 12, target: [0, 0.25, 0], beat: "B" },
    { az: -22 * DEG, el: 17 * DEG, d: 5.6, roll: 14, target: [0, 0.1, 0], beat: "C" },
  ];

  const lerp = (a, b, p) => a + (b - a) * p;

  function stationPos(az, el, d, target) {
    return new THREE.Vector3(
      target.x - d * Math.sin(az) * Math.cos(el),
      target.y + d * Math.sin(el),
      target.z + d * Math.cos(az) * Math.cos(el),
    );
  }

  // Rodrigues rotation of the world up about the forward axis by the roll; K2 stands on the
  // vertical ray otherwise.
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

  function sample(t) {
    const tc = clamp01(t / duration) * duration;
    let i = 0;
    while (i < segments.length - 1 && tc > segments[i].to) i++;
    const seg = segments[i];
    const p = smooth(clamp01((tc - seg.from) / (seg.to - seg.from)));
    const k0 = keys[i];
    const k1 = keys[i + 1];
    const az = lerp(k0.az, k1.az, p);
    const el = lerp(k0.el, k1.el, p);
    const d = lerp(k0.d, k1.d, p);
    const roll = lerp(k0.roll, k1.roll, p);
    const target = new THREE.Vector3(
      lerp(k0.target[0], k1.target[0], p),
      lerp(k0.target[1], k1.target[1], p),
      lerp(k0.target[2], k1.target[2], p),
    );
    const position = stationPos(az, el, d, target);
    const forward = target.clone().sub(position);
    return {
      position,
      target,
      up: rolledUp(forward, roll),
      zoom: DOLLY_AT_1 / d,
      rollDeg: roll,
      beat: seg.beat,
      segment: seg.name,
    };
  }

  function poseAt(t) {
    return sample(t);
  }

  return { poseAt, keys, segments, duration, fps };
}
