// Slot 15 · One Prompt — the fly-through's closed-form camera path, re-homed to the v3 island
// (stage5/T1.2; pays C20, booked as choice C25).
//
// Reading (C20): the camera leaves the rig's track on one closed-form path; the world does not
// move past a fixed framing. The path carries three beats on one spline:
//   A · low fly-through at player height down the opened corridor, over the pond near shore
//   B · crane up past the pond and the main peak, pull-back to bare sky, the sky roll, the rush
//   C · rise to the top-down reveal over the disc centre, ending ×0.67
//
// `makePath(THREE, rig)` returns `{ poseAt, keys, segments, duration, fps }`. `poseAt(t)` for
// t = 0 … 160/30 s returns the pose `rig.applyPose` takes: `{ position, target, up }`, plus
// `zoom`, `rollDeg` and `beat` for the probe's readout and shutter tier. Every vector is made
// at the call: a pose that edited one it returned before would carry the last seek into this one.
//
// The key coordinates are authored against the island's own facts (`rig.facts`: ground y = 0,
// hill peaks, pond, disc centre); the film rig's station frame does not apply to this probe.
// The film's pose function in `film/systems/camera.js` writes none of this yet (C23, owed to
// the mount batch). The sweep (`sweep-path.js`) measures d, v, a, κ and the screen projection
// off this module over all 160 frames; per-frame peaks are module-as-stands, not design values.

const DEG = Math.PI / 180;
const clamp01 = (p) => Math.min(Math.max(p, 0), 1);

// Dolly anchor at zoom 1, the film rig's station distance (camera.js · DISTANCE law). The
// endpoint books against this law: d = 15.4008 / zoom.
const DOLLY_AT_1 = 15.4008;

// Fallback facts, matching `modules/island.js` · planIsland() for the v3 island. The corridor
// band is the A flight line: x ∈ [−3, 3], z ∈ [−4, 12], ground capped to 2.5 u, no tree inside.
const DEFAULT_FACTS = {
  groundY: 0,
  disc: { center: [0, 0, 0], rx: 12, rz: 13, edgeRadius: 12.5 },
  pond: { center: [0, 1.25, 6.2], rx: 3.8, rz: 3.0 },
  hills: [
    { center: [-5, 0, -3], sigma: 3.4, peakY: 9.25 },
    { center: [4, 0, 2], sigma: 2.6, peakY: 7.75 },
    { center: [1, 0, -6], sigma: 2.2, peakY: 7.75 },
  ],
  corridor: {
    x: [-3, 3],
    z: [-4, 12],
    cap: 2.5,
    maxGroundY: 2.5,
    nearestTreeDist: 4.0,
    treesInBand: 0,
    canopyArm: 1.0,
  },
  trees: { topY: 10.75 },
};

// Catmull-Rom blend of four neighbours (0.5 coefficient); C1 continuous at the keys, so the
// position and velocity carry through the phase meets; acceleration may break there (named in
// the sweep and in the stage record).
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

// Rodrigues rotation of v about unit axis by theta; the sky roll on the crane beat.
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

  // Phase ends, designed from the reference's three beats (fly-through · crane/pull · reveal)
  // over our 160-frame window: A 72 f, B 58 f, C 30 f.
  const tA = 2.4;
  const tB = 4.3333333333;
  const segments = [
    { from: 0, to: tA, name: "A · low fly-through at player height", beat: "A" },
    { from: tA, to: tB, name: "B · crane up, pull-back to bare sky, sky roll", beat: "B" },
    { from: tB, to: duration, name: "C · rise, the disc revealed top-down", beat: "C" },
  ];

  // Key poses in the island's own frame. A rides the opened corridor (x ∈ [−3, 3], z ∈ [−4, 12],
  // ground capped 2.5 u): both A keys hold y = 5.3, keeping ≥1.5 u over the capped grass even
  // where the CR sags, and ≥3.5 u over the pond water. The leg flies north→south along the band,
  // crossing the pond near shore so the water reads once; aims stay shallow ahead so the surface
  // passes below the frame and the flanking masses read at the edges, not as a wall. The B crane
  // clears the tree line, pulls back outside the rim and lifts its aim so the island drops below
  // a bare sky; K2 keeps x on the band edge, no tail on the right slope. K2's up rolls about its
  // own view axis; K3 stands on the vertical ray at d = DOLLY_AT_1 / 0.67, picture up toward +z
  // for the nadir look.
  const K2P = new THREE.Vector3(3.0, 19.0, 15.0);
  const K2T = new THREE.Vector3(0, 12.0, 0.0);
  const K2Fwd = K2T.clone().sub(K2P).normalize();
  const d3 = DOLLY_AT_1 / 0.67;
  const keys = [
    {
      P: new THREE.Vector3(-1.2, 5.3, -2.5),
      T: new THREE.Vector3(0, 3.6, 2.0),
      U: worldUp.clone(),
      zoom: 1.0,
      roll: 0,
      beat: "A",
    },
    {
      P: new THREE.Vector3(1.2, 5.3, 7.0),
      T: new THREE.Vector3(0, 3.8, 10.0),
      U: worldUp.clone(),
      zoom: 1.0,
      roll: 0,
      beat: "A",
    },
    {
      P: K2P,
      T: K2T,
      U: rotAxis(worldUp, K2Fwd, 6 * DEG),
      zoom: 0.8,
      roll: 6,
      beat: "B",
    },
    {
      P: disc.clone().addScaledVector(worldUp, d3),
      T: disc.clone(),
      U: new THREE.Vector3(0, 0, 1),
      zoom: 0.67,
      roll: 1,
      beat: "C",
    },
  ];

  function sample(t) {
    const tc = clamp01(t / duration) * duration;
    let i = 0;
    while (i < segments.length - 1 && tc > segments[i].to) i++;
    const seg = segments[i];
    const p = clamp01((tc - seg.from) / (seg.to - seg.from));
    const k0 = keys[Math.max(i - 1, 0)];
    const k1 = keys[i];
    const k2 = keys[i + 1];
    const k3 = keys[Math.min(i + 2, keys.length - 1)];
    return {
      P: crVec(k0.P, k1.P, k2.P, k3.P, p),
      T: crVec(k0.T, k1.T, k2.T, k3.T, p),
      U: crVec(k0.U, k1.U, k2.U, k3.U, p).normalize(),
      zoom: crScalar(k0.zoom, k1.zoom, k2.zoom, k3.zoom, p),
      roll: crScalar(k0.roll, k1.roll, k2.roll, k3.roll, p),
      segment: seg.name,
      beat: seg.beat,
    };
  }

  function poseAt(t) {
    const s = sample(t);
    return {
      position: s.P,
      target: s.T,
      up: s.U,
      zoom: s.zoom,
      rollDeg: s.roll,
      beat: s.beat,
      segment: s.segment,
    };
  }

  return { poseAt, keys, segments, duration, fps };
}
