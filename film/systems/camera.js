// The camera, posed by time from one state: where the film is on the curve. This module is the only
// writer of a camera's transform in the film (stage2/K3). The world layer applies a pose to its
// camera; a 2D layer projects through the same pose without touching the world's camera.
import { FILM, NODES, nodeAtFrame } from "/film/timing.js";
import { changeAt } from "/film/systems/change.js";
import { RISE, RUN, makeCurve, paramOf } from "./curve.js";
import { journeyAt } from "./journey.js";

// The camera faces the curve's plane, far enough that the curve's bend is seen (stage2/K16). It is
// turned at the first node so the curve's tangent crosses it at one angle of the picture, and from
// there leans with the curve — a LEAN of the tangent's further turn, between the world's up and the
// curve's normal — so every later node crosses more steeply and a dash turns through as much; a
// small azimuth and elevation lean the view, so a device has depth. The station's numbers were set
// for the stills of T4.1 on the design's own curve and agreed there (stage2/C25); the lean is C29's.
const DISTANCE = 15.5; // from the station: six units of the curve's run across the frame's width
const AZIMUTH = (16 * Math.PI) / 180; // of the camera, to the left of the station's normal
const ELEVATION = (9 * Math.PI) / 180; // of the camera, above it
const CROSSING = (20 * Math.PI) / 180; // of the curve's tangent at the first node, rising to the right
const LEAN = 0.25; // of the tangent's turn past the first node that the camera's up follows
const STATION_AT = 0.57; // of the frame's height the station sits at: the HUD over it, the device on it
export const LENS = { fov: 38, near: 0.05, far: 500 };
const FRAME_HEIGHT = 2 * DISTANCE * Math.tan((LENS.fov * Math.PI) / 360); // world units, at the station
const AIM_ABOVE = (STATION_AT - 0.5) * FRAME_HEIGHT; // the camera aims this far above the station
// A pixel of the film at a station's depth, in world units: a device is sized in the picture's terms.
export const PIXEL = FRAME_HEIGHT / FILM.height;

// The arrival (stage2/C34, C43). The camera is the head's follower, never its lock. Through a dash the
// head runs ahead of the frame's centre and the camera comes up to speed a beat after it; at the crash
// the camera swings on past the head on to the device, so the head crosses the frame from right to
// left, and catches it again as it draws back. A dash opens where the window before stood, and its
// framing widens to Z_CRASH; the device the head crashes into is in the world throughout. On the
// arrival pulse the head stops and the device is knocked. Over REVEAL frames the camera draws back to
// the station's framing — the one the stills were agreed in — and over the row's own frames it pushes
// onto the device for the hold. Every magnification is a dolly, so perspective and parallax hold.
const TIGHT = 5; // the stand a burst opens from: the head fills the frame
const Z_CRASH = 1.9; // the framing a dash ends in: a device four-fifths of the frame's width
const REVEAL = 6; // frames the draw-back takes
const LEAD = 300; // px: how far ahead of the frame's centre the head runs, at its most
const LEAD_FOR = 0.4; // of a dash: by when it is that far ahead
const SWEEP_FROM = 0.42; // of a dash: from where the camera swings past the head
const SWEEP = 180; // px: how far past the head the camera has swung by the crash
const CRASH_AIM = 230; // px: how far below the frame's centre the head is at the crash, so the device above it stays under the HUD
const LOW = 300; // px: how far below the frame's centre the head rides through a dash, so a device above it comes in under the HUD
const STATION_AIM = AIM_ABOVE / PIXEL; // px: the head's place below the frame's centre at a station
const CLOSE_AT = 1040; // px of the frame's height a device's centre is pushed to
const FOCUS = { s02: [0, 78] }; // a device's centre from its head, px of the station's frame
const SLIDE = { right: 160, up: 90 }; // px the head is carried, right and up, by the window's end
const ease = (p) => p * p * (3 - 2 * p);
const within = (p) => ease(Math.min(Math.max(p, 0), 1));
const out = (p) => 1 - (1 - p) ** 3; // a draw-back: quick out of the crash, settling

const HALF_ANGLE = (LENS.fov * Math.PI) / 360;
const SKY_STAND = 0.34; // the magnification the sky's box is laid out for: wider than any stand before the reveal

// The box of the sky this far behind the curve's plane: what a slab must fill for the camera to find
// stars in it at every stand it takes — the curve's box, and the view's extent at the farthest.
export function skyBox(depth) {
  const halfHeight = (DISTANCE / SKY_STAND + depth) * Math.tan(HALF_ANGLE);
  const halfWidth = (halfHeight * FILM.width) / FILM.height;
  return {
    x0: -halfWidth,
    y0: -halfHeight,
    width: RUN + 2 * halfWidth,
    height: RISE + 2 * halfHeight,
  };
}

export function makeCameraSystem(THREE) {
  const curve = makeCurve(THREE);
  const lens = new THREE.PerspectiveCamera(LENS.fov, FILM.width / FILM.height, LENS.near, LENS.far);
  const headAt = (t) => curve.pointAt(journeyAt(t).s);
  const tangentAt = (t) => curve.tangentAt(journeyAt(t).s);
  const tangentAngle = (s) => {
    const tangent = curve.tangentAt(s);
    return Math.atan2(tangent.y, tangent.x);
  };
  const first = NODES.find((node) => node.change); // the first node that takes the standard change
  const anchor = tangentAngle(paramOf(first)); // the curve's tangent where CROSSING was set

  // A node's hold: how far in the camera pushes, and where it looks from the head in pixels of the
  // picture — the table's close-up or push, on the device's centre where one stands; else the
  // station's framing. The window before a burst holds close on the head, where the burst finds it.
  function framing(node) {
    const cam = node.camera ?? {};
    const zoom = cam.close ?? cam.push;
    if (zoom) {
      // The aim's offset keeps the head at one place on the film whatever the magnification, so a
      // device's centre, which is magnified with it, is brought to CLOSE_AT through the head.
      const focus = FOCUS[node.id];
      return {
        zoom,
        x: focus?.[0] ?? 0,
        y: focus ? focus[1] * zoom + CLOSE_AT - FILM.height / 2 : STATION_AIM,
      };
    }
    const next = NODES.find((n) => n.slot === node.slot + 1);
    return next?.camera?.burst ? { zoom: TIGHT, x: 0, y: 0 } : { zoom: 1, x: 0, y: STATION_AIM };
  }

  // What the camera does at an instant: the move's kind, its magnification, and where it looks — so
  // far from the head, in pixels of the picture at a station's depth, right and up.
  function moveAt(t, journey = journeyAt(t)) {
    const node = journey.node;
    const cam = node.camera ?? {};
    const change = changeAt(node, t);
    // A window that takes no standard change simply holds at its station.
    if (!node.change) return { kind: "hold", ...framing(node) };
    // `since`: the frames since the arrival pulse, negative through the dash.
    const since = change.since;
    if (since < 0) {
      // A dash leaves exactly where the window before came to rest. The aim goes to LEAD left of the
      // head and stays there while the camera is up to speed; from SWEEP_FROM it crosses to SWEEP
      // right of it, onto the device, gathering speed to the crash — it is the head that stops there,
      // on the device, so it arrives at its fastest and is not eased onto it; a quarter of the crossing
      // is even, so the head does not hang at the turn. Through the lead the head rides LOW, and rises
      // to its station as the camera swings.
      const from = moveAt(node.f0 / FILM.fps - 1e-6, { node: nodeAtFrame(node.f0 - 1) });
      const p = journey.progress;
      const turn = Math.min(Math.max((p - SWEEP_FROM) / (1 - SWEEP_FROM), 0), 1);
      const past = turn * (0.25 + 0.75 * turn);
      return {
        kind: "dash",
        zoom: from.zoom + (Z_CRASH - from.zoom) * ease(p), // the dolly waits for the dash to be under way, so the stars' streaks lie along the travel
        x: (from.x + (-LEAD - from.x) * within(p / LEAD_FOR)) * (1 - past) + SWEEP * past,
        y: from.y + (LOW - from.y) * within(p / 0.3) + (CRASH_AIM - LOW) * within((p - 0.5) / 0.5),
      };
    }
    const stand = framing(node);
    const drawn = out(Math.min(Math.max(since / REVEAL, 0), 1));
    const pushed = ease(Math.min(Math.max((since - REVEAL) / change.pushFor, 0), 1));
    if (since < REVEAL + change.pushFor)
      return {
        kind: "hold",
        zoom: (Z_CRASH + (1 - Z_CRASH) * drawn) * (1 + (stand.zoom - 1) * pushed),
        x: SWEEP * (1 - drawn) + stand.x * pushed,
        y: STATION_AIM + (CRASH_AIM - STATION_AIM) * (1 - drawn) + (stand.y - STATION_AIM) * pushed,
      };
    const rest = since - REVEAL - change.pushFor;
    const slide = cam.slide
      ? Math.min(rest / (node.f1 - 1 - node.change.arrive - REVEAL - change.pushFor), 1)
      : 0;
    return {
      kind: "hold",
      zoom: stand.zoom * (1 + ((cam.creep ?? 0) / 100) * (rest / FILM.fps)),
      x: stand.x - SLIDE.right * slide,
      y: stand.y - SLIDE.up * slide,
    };
  }

  // A pose: where the camera stands, which way is up, and what it looks at — a function of the instant.
  function poseAt(t) {
    const journey = journeyAt(t);
    // The frame's roll turns evenly from the station's tangent to the next's; it does not follow
    // the head's kick.
    const turning = journey.from + (journey.s - journey.from) * ease(journey.progress);
    const foot = curve.pointAt(journey.s);
    const roll = anchor + LEAN * (tangentAngle(turning) - anchor) - CROSSING;
    const across = new THREE.Vector3(Math.cos(roll), Math.sin(roll), 0); // the picture's right, in the plane
    const along = new THREE.Vector3(-Math.sin(roll), Math.cos(roll), 0); // the picture's up, in it
    const { zoom, x, y } = moveAt(t, journey);
    // The aim's offset from the head is in pixels of the film, divided by the magnification, so a
    // point keeps its place on the film while the camera dollies; at a station this is the pose the
    // stills were agreed in.
    const unit = PIXEL / zoom;
    const target = foot
      .clone()
      .addScaledVector(along, y * unit)
      .addScaledVector(across, x * unit);
    const view = across
      .clone()
      .multiplyScalar(-DISTANCE * Math.sin(AZIMUTH) * Math.cos(ELEVATION))
      .addScaledVector(along, DISTANCE * Math.sin(ELEVATION) - AIM_ABOVE)
      .add(new THREE.Vector3(0, 0, DISTANCE * Math.cos(AZIMUTH) * Math.cos(ELEVATION)));
    return { position: target.clone().addScaledVector(view, 1 / zoom), up: along, target };
  }

  function applyPose(camera, pose) {
    camera.position.copy(pose.position);
    camera.up.copy(pose.up);
    camera.lookAt(pose.target);
    camera.updateMatrixWorld();
  }

  // Many world points to the film's canvas at an instant, through the same pose: a 2D layer sees
  // what the world's camera sees without touching it. The matrices are taken, not shared, so two
  // instants can be held at once — a smear is drawn between them.
  function projectorAt(t) {
    applyPose(lens, poseAt(t));
    const view = lens.matrixWorldInverse.clone();
    const projection = lens.projectionMatrix.clone();
    const p = new THREE.Vector3();
    const at = { x: 0, y: 0, depth: 0, front: false };
    return (x, y, z, out = at) => {
      p.set(x, y, z).applyMatrix4(view);
      out.front = p.z < -LENS.near; // behind the camera, a projection turns inside out
      p.applyMatrix4(projection);
      out.x = ((p.x + 1) / 2) * FILM.width;
      out.y = ((1 - p.y) / 2) * FILM.height;
      out.depth = p.z;
      return out;
    };
  }

  // The station's frame as the camera sees it at an instant: x to the right of the picture, y up it,
  // z toward the camera, the origin where the head is. A device is authored in it and set once.
  function stationFrameAt(t) {
    const pose = poseAt(t);
    const z = pose.position.clone().sub(pose.target).normalize();
    const x = new THREE.Vector3().crossVectors(pose.up, z).normalize();
    const y = new THREE.Vector3().crossVectors(z, x);
    return { origin: headAt(t), basis: new THREE.Matrix4().makeBasis(x, y, z) };
  }

  // A world point in the camera's own frame, for a material that lights in the picture's terms.
  const toView = (camera, point, out) => out.copy(point).applyMatrix4(camera.matrixWorldInverse);

  const projectAt = (t, { x, y, z }) => ({ ...projectorAt(t)(x, y, z) });

  return {
    curve,
    poseAt,
    applyPose,
    projectorAt,
    projectAt,
    stationFrameAt,
    toView,
    headAt,
    tangentAt,
    moveAt,
  };
}

export function makeCamera(THREE) {
  return new THREE.PerspectiveCamera(LENS.fov, FILM.width / FILM.height, LENS.near, LENS.far);
}
