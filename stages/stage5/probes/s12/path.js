// Slot 12 · IMO 2025 — the Paper figure's closed-form camera path (T3.2, C23 stand-in).
//
// One frontal read at one distance, the grammar's Paper affordance (camera.md · Slot 12):
//   A · punch through the shatter: the camera punches in to the station framing; the head
//       returns to the first point. Heavy shutter on the punch; roll 0, no glide.
//   B · hold with the very slow push: frontal, one reading distance; the dolly along the
//       normal creeps zoom 1 → ×1.13. No track, no roll, no slide across the labels.
//   C · exit: the camera holds; the figure itself enlarges and flies off up-left (the
//       device's own transform), not a fade.
//
// `makePath(THREE)` returns `{ poseAt, segments, duration, fps }`. `poseAt(t)` returns
// the pose the camera takes: `{ position, target, up, zoom, rollDeg, beat, samples }`.
// Every vector is made at the call: a pose that edited one it returned before would
// carry the last seek into this one. The film rig's station frame does not apply to this
// probe; the dolly anchor is the rig-law station distance (camera.js · DISTANCE law).

// Dolly anchor at zoom 1: the rig's station distance. d = 15.4008 / zoom.
const DOLLY_AT_1 = 15.4008;

// Beat ends, over our 99-frame / 3.300 s window (arrival offset 16 f; focus end 24 f).
const T_A = 16 / 30; // 0.5333 s: punch through the shatter
const T_B = 86 / 30; // 2.8667 s: hold and slow push; exit begins on the tail
const DURATION = 99 / 30; // 3.3000 s

const clamp01 = (p) => Math.min(Math.max(p, 0), 1);
const smooth = (p) => {
  const q = clamp01(p);
  return q * q * (3 - 2 * q);
};

export function makePath(THREE) {
  const segments = [
    { from: 0, to: T_A, beat: "A", name: "punch through the shatter; head returns to A" },
    { from: T_A, to: T_B, beat: "B", name: "frontal hold, the very slow push" },
    { from: T_B, to: DURATION, beat: "C", name: "figure enlarges and flies off up-left" },
  ];

  // Aim right and above the figure's centre so the station reads low-left in the frame,
  // at the Slot 12 centroid (45.3 % x, 62.6 % y): the figure sits below and left of aim.
  const target = new THREE.Vector3(0.12, 0.7, 0);
  const worldUp = new THREE.Vector3(0, 1, 0);

  function segmentAt(t) {
    let i = 0;
    while (i < segments.length - 1 && t > segments[i].to) i++;
    return segments[i];
  }

  function zoomAt(t, beat) {
    if (beat === "A") {
      // Punch: draw back from a hair wide, settle to the station framing (cubic-out the
      // knock, smoothstep the push per the rig easing).
      return 0.84 + (1.0 - 0.84) * smooth(t / T_A);
    }
    if (beat === "B") {
      // Hold creep: linear to the ×1.13 endpoint (camera.md · path curve, linear creep).
      const q = (t - T_A) / (T_B - T_A);
      return 1.0 + (1.13 - 1.0) * clamp01(q);
    }
    return 1.13;
  }

  function poseAt(t) {
    const tc = Math.min(Math.max(t, 0), DURATION);
    const seg = segmentAt(tc);
    const zoom = zoomAt(tc, seg.beat);
    const d = DOLLY_AT_1 / zoom;
    // Frontal on the normal: no azimuth lean, no elevation, the Paper read at eye level.
    const position = target.clone().add(new THREE.Vector3(0, 0, d));
    return {
      position,
      target: target.clone(),
      up: worldUp.clone(),
      zoom,
      rollDeg: 0,
      beat: seg.beat,
      samples: seg.beat === "A" ? 4 : 1,
      segment: seg.name,
    };
  }

  return { poseAt, segments, duration: DURATION, fps: 30 };
}
