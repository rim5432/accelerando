// Rehearsal harness: the mounted film path (camera.js · pathPose/keyed) driven by the s15 pose
// table (poses.js). Mirrors the film's own placement: device frame origin at the island centre,
// world axes, p/t in device-frame px scaled by PIXEL; natural up + roll. Not a probe CR spline.
import { poses } from "./poses.js";

const DISTANCE = 15.5; // film/systems/camera.js
const FOV = 38;
const FRAME_HEIGHT = 2 * DISTANCE * Math.tan((FOV * Math.PI) / 360);
const PIXEL = FRAME_HEIGHT / 1920;
const DEG = Math.PI / 180;
const FPS = 30;
const SLOT_START = 1728;
const FRAMES = 160;

// camera.js · keyed: cubic Hermite, slope zero where a key ends a hold.
function keyed(values, frames, at) {
  let i = 0;
  while (i < frames.length - 2 && at >= frames[i + 1]) i++;
  const span = frames[i + 1] - frames[i];
  const u = Math.min(Math.max((at - frames[i]) / span, 0), 1);
  const same = (a, b) =>
    values[a] && values[b] && values[a].every((v, c) => v === values[b][c]);
  const slope = (k) => {
    if (same(k, k + 1) || (k > 0 && same(k, k - 1))) return values[k].map(() => 0);
    const from = Math.max(k - 1, 0);
    const to = Math.min(k + 1, frames.length - 1);
    return values[k].map(
      (v, c) => (values[to][c] - values[from][c]) / (frames[to] - frames[from]),
    );
  };
  const m0 = slope(i);
  const m1 = slope(i + 1);
  const u2 = u * u;
  const u3 = u2 * u;
  return values[i].map(
    (v, c) =>
      (2 * u3 - 3 * u2 + 1) * v +
      (u3 - 2 * u2 + u) * m0[c] * span +
      (-2 * u3 + 3 * u2) * values[i + 1][c] +
      (u3 - u2) * m1[c] * span,
  );
}

const frames = poses.map((k) => k.f);
const P = poses.map((k) => k.p);
const T = poses.map((k) => k.t);
const R = poses.map((k) => [k.r]);

export function makeFilmPath(THREE /*, rig */) {
  function poseAt(t) {
    const at = SLOT_START + t * FPS;
    const p = keyed(P, frames, at);
    const aim = keyed(T, frames, at);
    const [roll] = keyed(R, frames, at);

    const position = new THREE.Vector3(...p.map((v) => v * PIXEL));
    const target = new THREE.Vector3(...aim.map((v) => v * PIXEL));
    const forward = target.clone().sub(position).normalize();
    let natural = new THREE.Vector3(0, 1, 0).addScaledVector(forward, -forward.y);
    if (natural.lengthSq() < 1e-10) natural.set(0, 0, -1).addScaledVector(forward, forward.z);
    const up = natural.normalize().applyAxisAngle(forward, roll * DEG);

    const local = Math.max(0, Math.min(FRAMES - 1, Math.round(at - SLOT_START)));
    const beat = local < 72 ? "A" : local < 130 ? "B" : "C";
    return {
      position,
      target,
      up,
      rollDeg: roll,
      zoom: DISTANCE / position.distanceTo(target),
      beat,
    };
  }
  return { poseAt };
}
