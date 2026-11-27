// Slot 16 · The white gate — the held stop pose (stage5/T7.2; choice C25 books the hand-off).
//
// Slot 16 owes no travel: the camera stops on slot 15's reveal endpoint and the gate layer
// washes the frame out. The pose is inherited unchanged from slot 15's C key — top-down over
// the disc, target the disc centre, zoom ×0.67, d = 15.4008 / 0.67, roll +1° — and held for
// the whole 160-frame window. Position, target, up, zoom and roll are constants; track 0,
// dolly 0, v = a = 0. The white-out is the gate layer's change, never the camera's (C15,
// K14). Roll appears only here, where the camera row names it (K15).
//
// `makePath(THREE, rig)` returns `{ poseAt, keys, segments, duration, fps, d }`. `poseAt(t)`
// for t = 0 … 160/30 s returns the pose `rig.applyPose` takes: `{ position, target, up }`,
// plus `zoom`, `rollDeg`, `beat` and `segment` for the readout. Every vector is built at the
// call: a pose that edited one it returned before would carry the last seek into this one.
//
// The endpoint number is owned by T6.2; T7.2 only adopts it as the stop pose. The film's pose
// function in `film/systems/camera.js` writes none of this yet (C23, owed to the mount batch).

const DEG = Math.PI / 180;

// Dolly anchor at zoom 1, the film rig's station distance (camera.js · DISTANCE law). The
// endpoint books against this law: d = 15.4008 / zoom.
const DOLLY_AT_1 = 15.4008;

// The inherited reveal endpoint, slot 15's C key (C25): top-down, ×0.67, roll +1°.
const ZOOM = 0.67;
const ROLL_DEG = 1;

// Fallback facts, matching `modules/island.js` · planIsland() for the v3 island.
const DEFAULT_FACTS = {
  disc: { center: [0, 0, 0], rx: 12, rz: 13, edgeRadius: 12.5 },
};

// Rodrigues rotation of v about unit axis by theta; the picture-up roll about the view axis.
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

export function makePath(THREE, rig) {
  const facts = rig.facts ?? DEFAULT_FACTS;
  const fps = rig.film?.fps ?? 30;
  const FRAMES = 160;
  const duration = FRAMES / fps;

  const disc = new THREE.Vector3(...facts.disc.center);
  const worldUp = new THREE.Vector3(0, 1, 0);

  // Held distance on the d = 15.4008/zoom law, inherited from slot 15's endpoint.
  const d = DOLLY_AT_1 / ZOOM;

  // Nadir stand: the camera on the vertical ray above the disc, looking straight down at the
  // disc centre. The picture up starts toward +z and is rolled about the view axis by the
  // slot's named +1° (K15).
  const position = disc.clone().addScaledVector(worldUp, d);
  const target = disc.clone();
  const fwd = target.clone().sub(position).normalize();
  const baseUp = new THREE.Vector3(0, 0, 1);
  const up = rotAxis(baseUp, fwd, ROLL_DEG * DEG).normalize();

  const keys = [
    {
      P: position.clone(),
      T: target.clone(),
      U: up.clone(),
      zoom: ZOOM,
      roll: ROLL_DEG,
      beat: "hold",
    },
  ];

  const segments = [
    { from: 0, to: duration, name: "hold · stopped on 15's reveal endpoint", beat: "hold" },
  ];

  function poseAt() {
    return {
      position: position.clone(),
      target: target.clone(),
      up: up.clone(),
      zoom: ZOOM,
      rollDeg: ROLL_DEG,
      beat: "hold",
      segment: segments[0].name,
      d,
    };
  }

  return { poseAt, keys, segments, duration, fps, d };
}
