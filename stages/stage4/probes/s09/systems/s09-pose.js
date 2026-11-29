// Slot 9's camera (stage4/T5.2). Locked hold inside the ring: no travel, no roll, zoom 1.0. The
// hold pose is pinned to camera.md · Slot 9 · *The path curve* (block hold, d 15.40 u); the start
// and arrival anchors are the block's own pass-through poses, recorded here for the report but not
// run in this probe — the dash and the crash belong to the ride between slots. The ring and the
// core are one station, and the wall is the only moving surface (choices.md · C13).

// Block anchors from camera.md · Slot 9 · The path curve (computed at the module as it stands).
// Start: the dash's carry stand, zoom 1.07, d 14.39 u. Arrival: the crash stand-in, zoom 2.2,
// d 7.00 u, which this slot does not run. Hold (end = hold): the locked radial, zoom 1.0, d 15.40 u.
const P_START = [148.02, 133.99, 13.75];
const T_START = [152.0, 132.5, 0];
const UP_START = [-0.019, 0.9998, 0];
const P_ARRIVAL = [150.69, 134.84, 6.69];
const T_ARRIVAL = [152.63, 134.12, 0];
const UP_ARRIVAL = [-0.019, 0.9998, 0];
const P_HOLD = [147.92, 135.87, 14.72];
const T_HOLD = [152.17, 134.28, 0];
const UP_HOLD = [-0.019, 0.9998, 0];

// The probe runs the hold across the whole window: the station frame stays fixed, the racks stream.
function posePlain() {
  return { position: P_HOLD, target: T_HOLD, up: UP_HOLD, zoom: 1.0 };
}

// Block anchors exposed for the measure script and the report's pose table. `end` equals the hold
// per the block: "the end pose equals the hold".
export const BLOCK = {
  start: { position: P_START, target: T_START, up: UP_START, zoom: 1.07, d: 14.39 },
  arrival: { position: P_ARRIVAL, target: T_ARRIVAL, up: UP_ARRIVAL, zoom: 2.2, d: 7.0 },
  hold: { position: P_HOLD, target: T_HOLD, up: UP_HOLD, zoom: 1.0, d: 15.4 },
  end: { position: P_HOLD, target: T_HOLD, up: UP_HOLD, zoom: 1.0, d: 15.4 },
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

export function project(pose, point) {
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
// `node` and `duration` are kept in the signature to match the sibling probes' wrapper shape.
export function makeProbePose(THREE, node, duration) {
  void node;
  void duration;
  const plain = posePlain();
  const wrap = (p) => ({
    position: new THREE.Vector3(...p.position),
    target: new THREE.Vector3(...p.target),
    up: new THREE.Vector3(...p.up),
    zoom: p.zoom,
  });
  const held = wrap(plain);

  // The station frame at the hold: origin on the core's centre (the target), basis the hold's look.
  const z = held.position.clone().sub(held.target).normalize();
  const x = new THREE.Vector3().crossVectors(held.up, z).normalize();
  const y = new THREE.Vector3().crossVectors(z, x);
  const basis = new THREE.Matrix4().makeBasis(x, y, z);
  const stationFrame = { origin: held.target.clone(), basis };

  return {
    poseAt: () => held,
    projectorAt:
      () =>
      (px, py, pz, out = {}) => {
        const [sx, sy, depth] = project(plain, [px, py, pz]);
        out.x = sx;
        out.y = sy;
        out.depth = depth;
        out.front = depth > 0.05;
        return out;
      },
    moveAt: () => ({ kind: "hold", zoom: 1, x: 0, y: 0 }),
    stationFrameAt: () => stationFrame,
    applyPose(camera, pose) {
      camera.position.copy(pose.position);
      camera.up.copy(pose.up);
      camera.lookAt(pose.target);
      camera.zoom = pose.zoom;
      camera.updateProjectionMatrix();
    },
  };
}
