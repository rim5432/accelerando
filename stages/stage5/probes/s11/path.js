// Slot 11 · DeepSeek-R1 — the four-phase camera path, re-homed to the search tree's own facts
// (stage5/T2.2; pays C20, booked as choice C25, as the head probe's path does).
//
// Reading (camera.md · Slot 11): A pull-back while the tree grows, B punch onto the lit path,
// C glide right along the search front, D frontal hold; E is the streak-and-warp leave. The
// head parks on the lit path's front through every phase. The rig's own pose function in
// `film/systems/camera.js` writes none of this yet (C23, owed to the mount batch); this module
// is the probe's stand-in closed form.
//
// `makePath(THREE, facts)` returns `{ poseAt, keys, segments, duration }`. `poseAt(t)` for
// t = 0 … 144/30 s returns the pose `applyPose` takes: `{ position, target, up }`, plus
// `zoom`, `rollDeg` and `beat` for the probe's readout and shutter tier. Every vector is made
// at the call: a pose that edited one it returned before would carry the last seek into this
// one.

const DEG = Math.PI / 180;
const clamp01 = (p) => Math.min(Math.max(p, 0), 1);
const smooth = (p) => p * p * (3 - 2 * p);

// Dolly anchor at zoom 1, the film rig's station distance (camera.js · DISTANCE law). The
// endpoint books against this law: d = 15.4008 / zoom.
const DOLLY_AT_1 = 15.4008;
const AZIMUTH = 16 * DEG; // of the camera, to the left of the station's normal
const ELEVATION = 9 * DEG; // of the camera, above the station normal

export function makePath(THREE, facts) {
  const fps = 30;
  const FRAMES = 144;
  const duration = FRAMES / fps;

  const park = new THREE.Vector3(...facts.park);
  const root = new THREE.Vector3(0, -1.4, 0);
  const centre = new THREE.Vector3(
    (facts.bbox.min[0] + facts.bbox.max[0]) / 2,
    (facts.bbox.min[1] + facts.bbox.max[1]) / 2,
    (facts.bbox.min[2] + facts.bbox.max[2]) / 2,
  );
  const worldUp = new THREE.Vector3(0, 1, 0);

  // Phase ends, scaled proportionally from the reference's four beats over the 144-frame
  // window. Module phase frame counts are not design values (camera.md · The path curve, smooth/broken).
  const tA = 1.0286;
  const tB = 1.6457;
  const tC = 2.2629;
  const tD = 4.2171;

  // Each beat carries its own from/to pose; the cut between beats snaps to the next beat's
  // stand, so the hold does not drag the glide's aim across itself. A rides the root and the
  // growing canopy; B pushes onto the lit path; C drifts right with the search front; D and E
  // stand frontally on the whole tree. The pull-back endpoint books ×0.83, d 18.55 u against the
  // rig law; the hold stands at zoom 1, d 15.401 u. Roll is 0 but where the row names it:
  // +2 °/s on the punch, −1 °/s on the glide, back to level by the hold.
  const beats = [
    {
      from: 0,
      to: tA,
      name: "A · pull-back while the tree grows",
      beat: "A",
      T0: root,
      T1: centre,
      zoom0: 1.0,
      zoom1: 0.83,
      roll0: 0,
      roll1: 0,
      drift0: 0,
      drift1: 0,
    },
    {
      from: tA,
      to: tB,
      name: "B · punch onto the lit path",
      beat: "B",
      T0: centre,
      T1: park,
      zoom0: 0.83,
      zoom1: 1.25,
      roll0: 0,
      roll1: 2,
      drift0: 0,
      drift1: 0,
    },
    {
      from: tB,
      to: tC,
      name: "C · glide right along the search front",
      beat: "C",
      T0: park,
      T1: park,
      zoom0: 1.25,
      zoom1: 1.05,
      roll0: 2,
      roll1: -1,
      drift0: 0,
      drift1: 2.2,
    },
    {
      from: tC,
      to: tD,
      name: "D · frontal hold",
      beat: "D",
      T0: centre,
      T1: centre,
      zoom0: 1.0,
      zoom1: 1.0,
      roll0: 0,
      roll1: 0,
      drift0: 0,
      drift1: 0,
    },
    {
      from: tD,
      to: duration,
      name: "E · streak and warp leave",
      beat: "E",
      T0: centre,
      T1: centre,
      zoom0: 1.0,
      zoom1: 0.92,
      roll0: 0,
      roll1: 0,
      drift0: 0,
      drift1: 1.4,
    },
  ];

  const view = new THREE.Vector3(
    -Math.sin(AZIMUTH) * Math.cos(ELEVATION),
    Math.sin(ELEVATION),
    Math.cos(AZIMUTH) * Math.cos(ELEVATION),
  );

  function sample(t) {
    const tc = clamp01(t / duration) * duration;
    let i = 0;
    while (i < beats.length - 1 && tc > beats[i].to) i++;
    const seg = beats[i];
    const p = smooth(clamp01((tc - seg.from) / (seg.to - seg.from)));
    const target = seg.T0.clone().lerp(seg.T1, p);
    const zoom = seg.zoom0 + (seg.zoom1 - seg.zoom0) * p;
    const roll = seg.roll0 + (seg.roll1 - seg.roll0) * p;
    const driftX = seg.drift0 + (seg.drift1 - seg.drift0) * p;
    const d = DOLLY_AT_1 / zoom;
    const position = target.clone().addScaledVector(view, d);
    position.x += driftX;
    return { position, target, up: worldUp.clone(), zoom, roll, segment: seg.name, beat: seg.beat };
  }

  function poseAt(t) {
    const s = sample(t);
    return {
      position: s.position,
      target: s.target,
      up: s.up,
      zoom: s.zoom,
      rollDeg: s.roll,
      beat: s.beat,
      segment: s.segment,
    };
  }

  return { poseAt, beats, duration, fps };
}
