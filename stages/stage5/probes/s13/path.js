// Slot 13's own camera path (camera.md · Slot 13, *The path curve*): the fling in, the hold
// while the parts land in steps, the glide right and back. Roll is named only in state C: the
// out leg carries −3.4°, the return +1.6°; A and B hold level. The hold stands at d = 15.401 u,
// view 16° left, 9° above the normal. Every pose is a closed form of t; no state between frames.
import { FILM } from "/film/timing.js";

const D = 15.4008; // hold distance, station units
const AZ = (16 * Math.PI) / 180; // view 16° left of the normal
const EL = (9 * Math.PI) / 180; // 9° above the normal
const DURATION = 160 / 30;

const T0 = { x: 0, y: 2.4, z: 0 }; // the body's rest target

// Keys: position, target, zoom, roll degrees, beat. The fling starts off bottom-right and wide;
// the hold is near-frontal; the glide tracks right and returns.
function keys(view) {
  const hold = { x: T0.x + view.x * D, y: T0.y + view.y * D, z: T0.z + view.z * D };
  return [
    {
      t: 0,
      beat: "A",
      zoom: 0.86,
      roll: 0,
      P: {
        x: T0.x + view.x * (D / 0.86) + 2.8,
        y: T0.y + view.y * (D / 0.86) - 2.4,
        z: T0.z + view.z * (D / 0.86) + 1.2,
      },
      T: { x: 0.5, y: 1.5, z: 0 },
    },
    { t: 0.8078, beat: "B", zoom: 1.0, roll: 0, P: hold, T: T0 },
    {
      t: 3.4909,
      beat: "B",
      zoom: 1.01,
      roll: 0,
      P: {
        x: 0.18 + view.x * (D / 1.01),
        y: 2.32 + view.y * (D / 1.01),
        z: view.z * (D / 1.01),
      },
      T: { x: 0.18, y: 2.32, z: 0 },
    },
    {
      t: 4.4121,
      beat: "C",
      zoom: 1.03,
      roll: -3.4,
      P: {
        x: 1.15 + view.x * (D / 1.03) + 1.6,
        y: 2.2 + view.y * (D / 1.03),
        z: view.z * (D / 1.03),
      },
      T: { x: 1.15, y: 2.2, z: 0 },
    },
    {
      t: 5.3333,
      beat: "C",
      zoom: 1.05,
      roll: 1.6,
      P: {
        x: T0.x + view.x * (D / 1.05),
        y: T0.y + view.y * (D / 1.05),
        z: T0.z + view.z * (D / 1.05),
      },
      T: T0,
    },
  ];
}

const cr = (a, b, u) => a + (b - a) * (u * u * (3 - 2 * u));

export function makePath(THREE) {
  const view = new THREE.Vector3(
    -Math.sin(AZ) * Math.cos(EL),
    Math.sin(EL),
    Math.cos(AZ) * Math.cos(EL),
  );
  const KEYS = keys(view);
  const SEGMENTS = KEYS.slice(0, -1).map((a, i) => [a, KEYS[i + 1]]);
  const UP = new THREE.Vector3(0, 1, 0);

  function poseAt(t) {
    let [a, b] = SEGMENTS[0];
    for (const pair of SEGMENTS) {
      if (t <= pair[1].t) {
        [a, b] = pair;
        break;
      }
    }
    if (t >= KEYS[KEYS.length - 1].t) {
      a = b = KEYS[KEYS.length - 1];
    }
    const u = Math.max(0, Math.min(1, (t - a.t) / (b.t - a.t)));
    const e = u * u * (3 - 2 * u);
    const P = new THREE.Vector3(cr(a.P.x, b.P.x, e), cr(a.P.y, b.P.y, e), cr(a.P.z, b.P.z, e));
    const T = new THREE.Vector3(cr(a.T.x, b.T.x, e), cr(a.T.y, b.T.y, e), cr(a.T.z, b.T.z, e));
    const zoom = cr(a.zoom, b.zoom, e);
    const rollDeg = cr(a.roll, b.roll, e);
    const forward = P.clone().sub(T).normalize();
    const up = UP.clone().applyAxisAngle(forward, (rollDeg * Math.PI) / 180);
    return { position: P, target: T, up, zoom, rollDeg, beat: b.beat };
  }

  return { poseAt, keys: KEYS, segments: SEGMENTS, duration: DURATION, fps: FILM.fps };
}
