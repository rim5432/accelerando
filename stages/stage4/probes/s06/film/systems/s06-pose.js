// Slot 6's designed camera (stage4/T2.2). The rig's own pose is the film's stand-in; this slot's move
// is posed here instead, measured against the block's bands in camera.md · Slot 6. One two-part move:
// a cubic-out settle into the near-hold while the shell weaves, then a smoothstep rise past the dome
// and the look-down from above the open crown. No named roll anywhere: the up is held vertical, so
// roll reads 0; the zoom stays at 1.0, inside the inside-node bound of ×1.4.
//
// The plain-array math is what the probe's own measure script samples without a browser; the pose the
// sky and the camera consume wraps those vectors in THREE.Vector3, as the rig's own pose does.
import { FILM } from "/film/timing.js";

// Block anchors from camera.md · Slot 6 · The path curve (computed at the module as it stands). The
// start and hold are the station stand (d 15.40 u, zoom 1.0); the arrival is the crash stand-in
// (d 7.00 u, zoom 2.2), which this slot does not run — no push is named here.
const P_START = [133.44, 47.24, 14.72];
const T_START = [137.61, 45.44, 0];
const P_ARRIVAL = [138.24, 53.63, 6.69];
const T_ARRIVAL = [140.14, 52.83, 0];
const P_HOLD = [135.5, 54.76, 14.72];
const T_HOLD = [139.69, 53.0, 0];

// Designed end pose: above the crown at ~19° look-down. The aim rides up a little with the camera so
// the station drifts gently down the frame; the shell never climbs back to centre or reads larger.
// The throw is vertical, the track the rise (space.md · Slot 6); no dolly is named this slot.
const P_END = [P_HOLD[0], P_HOLD[1] + 4.11, P_HOLD[2] + 0.6];
const T_END = [T_HOLD[0], T_HOLD[1] + 0.3, T_HOLD[2]];

// Phase breaks, local seconds of the window (0 → data-duration). The ease-out settle finishes just
// before this window opens (block 16.1–16.5; our window starts 16.5333), so the probe opens on the
// near-hold; the second part is the smoothstep rise past onto the above-crown pose.
const HOLD_TO = 17.7 - 16.5333; // near-hold while the shell weaves
const RISE_TO = 3.7333; // rise past, easing onto the end pose by the window's close

const lerp = (a, b, u) => [
  a[0] + (b[0] - a[0]) * u,
  a[1] + (b[1] - a[1]) * u,
  a[2] + (b[2] - a[2]) * u,
];
const clamp = (v) => Math.min(Math.max(v, 0), 1);
const smooth = (p) => {
  const q = clamp(p);
  return q * q * (3 - 2 * q);
};

// The plain pose at a local instant: { position, target, up, zoom } as number arrays.
function posePlain(t) {
  let position;
  let target;
  if (t < HOLD_TO) {
    position = P_HOLD;
    target = T_HOLD;
  } else {
    const u = smooth((t - HOLD_TO) / (RISE_TO - HOLD_TO));
    position = lerp(P_HOLD, P_END, u);
    target = lerp(T_HOLD, T_END, u);
  }
  return { position, target, up: [0, 1, 0], zoom: 1 };
}

// Block anchors exposed for the measure script and the report's pose table.
const BLOCK = {
  start: { position: P_START, target: T_START, up: [0.029, 0.9996, 0], zoom: 1.0, d: 15.4 },
  arrival: { position: P_ARRIVAL, target: T_ARRIVAL, up: [0.019, 0.9998, 0], zoom: 2.2, d: 7.0 },
  hold: { position: P_HOLD, target: T_HOLD, up: [0.019, 0.9998, 0], zoom: 1.0, d: 15.4 },
};

// Screen projection, mirroring the rig's projectorAt: the camera's look basis, a pinhole at 38°,
// the film 1080 × 1920.
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (a) => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

function project(pose, point) {
  const zc = norm(sub(pose.position, pose.target));
  const xc = norm(cross(pose.up, zc));
  const yc = cross(zc, xc);
  const v = sub(point, pose.position);
  const x = dot(v, xc);
  const y = dot(v, yc);
  const fwd = -dot(v, zc); // three.js view depth: positive in front of the camera
  const tanF = Math.tan((38 * Math.PI) / 180 / 2);
  const aspect = 1080 / 1920;
  const nx = x / (fwd * tanF * aspect);
  const ny = y / (fwd * tanF);
  return [(nx * 0.5 + 0.5) * 1080, (1 - (ny * 0.5 + 0.5)) * 1920, fwd];
}

// The probe's rig wrapper: the sky keeps moving with the real camera, because its projector and its
// pose are these, not the rig's stand-in. Vectors are THREE.Vector3 so the sky's distanceTo reads.
function makeProbePose(THREE, node, duration) {
  const tNode0 = node.f0 / FILM.fps;
  const local = (tFilm) => Math.max(0, Math.min(duration, tFilm - tNode0));
  const wrap = (plain) => ({
    position: new THREE.Vector3(...plain.position),
    target: new THREE.Vector3(...plain.target),
    up: new THREE.Vector3(...plain.up),
    zoom: plain.zoom,
  });
  return {
    poseAt: (tFilm) => wrap(posePlain(local(tFilm))),
    projectorAt:
      (tFilm) =>
      (x, y, z, out = {}) => {
        const [px, py, depth] = project(posePlain(local(tFilm)), [x, y, z]);
        out.x = px;
        out.y = py;
        out.depth = depth;
        out.front = depth > 0.05;
        return out;
      },
    moveAt: () => ({ zoom: 1 }),
    applyPose(camera, pose) {
      camera.position.copy(pose.position);
      camera.up.copy(pose.up);
      camera.lookAt(pose.target);
      camera.zoom = pose.zoom;
      camera.updateProjectionMatrix();
    },
  };
}

export { posePlain, project, BLOCK, makeProbePose };
