// Slot 12 · IMO 2025 — the Paper figure's closed-form camera path (T3.2, C23 stand-in).
//
// One frontal read at one distance, the grammar's Paper affordance (camera.md · Slot 12):
//   A · punch through the shatter: the camera punches in to the station framing; the pen
//       lands on the first point A and the drawing begins. Heavy shutter on the punch;
//       roll 0.
//   B · hold with the very slow push and one slow drift: frontal, one reading distance; the
//       dolly along the normal creeps zoom 1 → ×1.13 while the aim tracks one way (+x) by
//       0.14 of a world unit over the window. The drift is monotonic and never crosses
//       the label band; it gives the star field its parallax (space against the plane).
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

// Beat ends, scaled proportionally over the 144-frame / 4.800 s window.
const T_A = 0.7758; // 0.7758 s: punch through the shatter
const T_B = 4.1697; // 4.1697 s: hold and slow push; exit begins on the tail
const DURATION = 144 / 30; // 4.8000 s

// The aim at the window's first frame, and the one-way drift across the window. The hold's
// still (t ≈ 2.9 s) reads the figure's centroid at 45.3 % x / 62.6 % y (space.md · Slot 12).
const TARGET_X0 = -0.015;
const TARGET_Y = 1.24;
const DRIFT = 0.14;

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

  // Aim above the figure's centre so the station reads low in the frame, at the Slot 12
  // centroid (45.3 % x, 62.6 % y); the x aim drifts one way across the window.
  const worldUp = new THREE.Vector3(0, 1, 0);

  function targetAt(t) {
    return new THREE.Vector3(TARGET_X0 + DRIFT * (t / DURATION), TARGET_Y, 0);
  }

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
    // C exit: the camera eases back off the station framing as the figure enlarges, so the
    // leave band holds the hold's height instead of overscanning vertically; the track and
    // roll stay 0. Pull-back magnitude is a probe stand-in paying C23.
    const qc = clamp01((t - T_B) / (DURATION - T_B));
    return 1.13 + (0.95 - 1.13) * qc;
  }

  function poseAt(t) {
    const tc = Math.min(Math.max(t, 0), DURATION);
    const seg = segmentAt(tc);
    const zoom = zoomAt(tc, seg.beat);
    const d = DOLLY_AT_1 / zoom;
    const aim = targetAt(tc);
    // Frontal on the normal: no azimuth lean, no elevation, the Paper read at eye level,
    // the one-way drift the only track.
    const position = aim.clone().add(new THREE.Vector3(0, 0, d));
    return {
      position,
      target: aim,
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
