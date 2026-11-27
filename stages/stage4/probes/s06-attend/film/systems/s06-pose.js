// Slot 6's designed camera, second design (stage4/T2.2). The rig's own pose is the film's stand-in; this
// slot's move is posed here instead, measured against the block in camera.md · Slot 6. Three states: a
// swoop onto the hold through the dash, still on the pulse the head strikes; a slow push while the query
// asks and its weights land; a lift that carries the sentence into the lower band as every word asks at
// once, settling above it. No named roll: the up is held vertical. Every magnification is a dolly along
// the station's ray, as the rig's is; the hold's stops at ×1.07, inside the inside-node bound of ×1.4
// (stage3/K11).
//
// The plain-array math is what the probe's own measure script samples without a browser; the pose the
// sky and the camera consume wraps those vectors in THREE.Vector3, as the rig's own pose does.
import { CHANGE, FILM } from "/film/timing.js";

// The station's point and the stand the block computed at the module (camera.md · Slot 6 · The path
// curve): the camera 15.406 u from what it looks at, 16° to the left and 9° above it. The rig's crash
// (×2.2 onto the park) is not run: a device 560 px tall would stand under the HUD.
const STATION = [139.674, 52.258, 0];
const STAND = [-4.19, 1.76, 14.72];
const PIXEL = (2 * 15.5 * Math.tan((38 * Math.PI) / 360)) / FILM.height; // world units to a px of the film

// The hold's aim, px of the picture from the station's point: the camera looks left of and above the
// park — the query word's node — so the park sits right of centre and low, the sentence's first word
// clears the HUD band and its arcs take the left of the frame.
const AIM = { x: -175, y: 345 };
const T_HOLD = [STATION[0] + AIM.x * PIXEL, STATION[1] + AIM.y * PIXEL, 0];
// The swoop: over the dash the camera comes in from ARRIVE.from of the hold's magnification, its aim
// ARRIVE.rise px higher, so the sentence stands up into its place while it grows. A cubic-out: fastest
// on the window's first frame, still on the arrival pulse.
const ARRIVE = { from: 0.6, rise: 420 };
// The push and the lift, in frames after the arrival pulse and in world units. The camera always looks
// at its aim, so it is the aim that moves the sentence on the film: it rises LIFT.aim and the sentence
// sinks that in px. The camera rises that and LIFT.down more, so it ends above its stand, looking further
// down on the arcs' reach toward it.
const PUSH_TO = 1.07;
const LIFT = { from: 48, for: 36, aim: 1.65, down: 1.2 };

const add = (...points) => [0, 1, 2].map((c) => points.reduce((sum, p) => sum + p[c], 0));
const scale = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const clamp = (v) => Math.min(Math.max(v, 0), 1);
const smooth = (p) => {
  const q = clamp(p);
  return q * q * (3 - 2 * q);
};
const out = (p) => 1 - (1 - clamp(p)) ** 3;

const sinceOf = (t) => t * FILM.fps - CHANGE.arrive; // frames since the arrival pulse, negative through the dash
const swoop = (t) => out(1 + sinceOf(t) / CHANGE.arrive); // of the swoop: 0 on the window's first frame, 1 at the pulse
// How far in the camera is at an instant: the swoop, then a push over the question, held through the lift.
const magnification = (t) =>
  sinceOf(t) < 0
    ? ARRIVE.from + (1 - ARRIVE.from) * swoop(t)
    : 1 + (PUSH_TO - 1) * smooth(sinceOf(t) / LIFT.from);

// The plain pose at a local instant: { position, target, up, zoom } as number arrays. `zoom` is the
// lens's own and stays 1: the magnification is the dolly.
function posePlain(t) {
  const u = smooth((sinceOf(t) - LIFT.from) / LIFT.for);
  const target = add(T_HOLD, [0, LIFT.aim * u + ARRIVE.rise * (1 - swoop(t)) * PIXEL, 0]);
  const position = add(target, scale(STAND, 1 / magnification(t)), [0, LIFT.down * u, 0]);
  return { position, target, up: [0, 1, 0], zoom: 1 };
}

// The poses the record names: the swoop's start, the hold, and the lift's end.
const at = (since) => posePlain((CHANGE.arrive + since) / FILM.fps);
const BLOCK = {
  start: { ...at(-CHANGE.arrive), magnification: ARRIVE.from, d: 15.406 / ARRIVE.from },
  hold: { ...at(0), magnification: 1, d: 15.406 },
  end: { ...at(LIFT.from + LIFT.for), magnification: PUSH_TO, d: 15.406 / PUSH_TO },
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
// pose are these, not the rig's stand-in. Vectors are THREE.Vector3 so the sky's distanceTo reads. An
// instant before the window is posed too, so the first frame's smear has somewhere to come from.
function makeProbePose(THREE, node, duration) {
  const tNode0 = node.f0 / FILM.fps;
  const local = (tFilm) => Math.min(duration, tFilm - tNode0);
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
    moveAt: (tFilm) => ({ zoom: magnification(local(tFilm)) }),
    applyPose(camera, pose) {
      camera.position.copy(pose.position);
      camera.up.copy(pose.up);
      camera.lookAt(pose.target);
      camera.zoom = pose.zoom;
      camera.updateProjectionMatrix();
    },
  };
}

export { posePlain, project, magnification, swoop, STATION, PIXEL, BLOCK, makeProbePose };
