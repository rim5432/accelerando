// Slot 18 · Navier–Stokes — the hold / sideways track / locked centre / pull-back camera path
// for the s18 probe (stage5/T9.2; pays C17, K16).
//
// Reading (C17): one closed-form path carries the four handed-off states, no cut between them
// (C3). Four beats on one arc (camera.md · Slot 18, and its *The path curve* block):
//   A1 · hold while the equation types: frontal hold on the typed line, head at the right edge
//   A2 · sideways track: lateral pass across the cloud's two lobes, the track roll
//   B  · locked centre: the cloud contracts to the orb, the white-out, the radial burst
//   C  · pull-back down the beam: dolly back along the ray to the rising terrain
//
// `makePath(rig)` returns `{ poseAt, keys, segments, duration, fps }`. `poseAt(t)` for
// t = 0 … duration returns the pose the index applies: `{ position, target, up }`, plus
// `zoom`, `rollDeg`, `beat`, `segment`, `samples` for the readout. Every vector is made at the
// call: a pose that edited one it returned before would carry the last seek into this one.
//
// The key distances, azimuths and rolls are stand-ins no design page gives; the film rig's
// station frame does not apply to this probe, and the mount batch (C24, C23) re-homes the path
// to the station's facts. The reference side is screen only: no 3-D reference path is recovered
// or claimed.

import * as THREE from "./assets/lib/three.module.js";

const DEG = Math.PI / 180;
const clamp01 = (p) => Math.min(Math.max(p, 0), 1);
const smooth = (p) => p * p * (3 - 2 * p);

// Dolly anchor at zoom 1, the film rig's station distance (camera.js · DISTANCE law).
const DOLLY_AT_1 = 15.401;

export function makePath(rig = {}) {
  const fps = rig.film?.fps ?? 30;
  const FRAMES = 224;
  const duration = FRAMES / fps;

  const worldUp = new THREE.Vector3(0, 1, 0);

  // Phase ends over the 224-frame window: A1 hold 0–1.500 s, A2 track 1.500–3.300 s,
  // B locked 3.300–5.100 s, C pull-back 5.100–7.467 s.
  const tHold = 1.5;
  const tTrack = 3.3;
  const tLock = 5.1;
  const segments = [
    { from: 0, to: tHold, name: "A · hold while the equation types", beat: "A", samples: 1 },
    {
      from: tHold,
      to: tTrack,
      name: "A · sideways track across the two lobes",
      beat: "A",
      samples: 4,
    },
    { from: tTrack, to: tLock, name: "B · locked centre, orb and burst", beat: "B", samples: 1 },
    { from: tLock, to: duration, name: "C · pull-back down the beam", beat: "C", samples: 4 },
  ];

  // Key poses as spherical bearings about the station: azimuth left (−), elevation above the
  // normal, distance, roll degrees, and the aim point. A1 holds the equation; A2 swings left
  // over the lobes with the track roll; B closes on the orb's centre; C dollies back down the
  // ray to the terrain.
  const keys = [
    { az: -8 * DEG, el: 9 * DEG, d: DOLLY_AT_1, roll: 0, target: [0, 1.7, 0], beat: "A" },
    { az: -8 * DEG, el: 9 * DEG, d: DOLLY_AT_1, roll: 0, target: [0, 1.7, 0], beat: "A" },
    { az: -26 * DEG, el: 10 * DEG, d: 15.0, roll: 6.3, target: [0, 0.2, 0], beat: "A" },
    { az: -10 * DEG, el: 8 * DEG, d: 12.5, roll: 0, target: [0, 0.2, 0], beat: "B" },
    { az: -10 * DEG, el: 12 * DEG, d: 36.67, roll: 0, target: [0, 0.2, 0], beat: "C" },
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
      samples: seg.samples,
    };
  }

  function poseAt(t) {
    return sample(t);
  }

  return { poseAt, keys, segments, duration, fps };
}
