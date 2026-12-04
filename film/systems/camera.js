// The camera, posed by time from one state: where the film is on the curve. This module is the only
// writer of a camera's transform in the film (stage2/K3). The world layer applies a pose to its
// camera; a 2D layer projects through the same pose without touching the world's camera.
import { FILM, CHANGE, NODES, nodeAtFrame } from "/film/timing.js";
import { changeAt } from "/film/systems/change.js";
import { RISE, RUN, makeCurve, paramOf } from "./curve.js";
import { journeyAt } from "./journey.js";

// The camera faces the curve's plane, far enough to see its bend (stage2/K16). It is turned at the
// first node so the tangent crosses the frame at one angle, then leans with the curve — a LEAN of the
// tangent's further turn between world up and the curve's normal — so a later node crosses more steeply
// and a dash turns through as much; a small azimuth and elevation give a device depth. The station's
// numbers were set on the design's curve and agreed (stage2/C25); the lean is C29's.
const DISTANCE = 15.5; // from the station: six units of the curve's run across the frame's width
const AZIMUTH = (16 * Math.PI) / 180; // of the camera, to the left of the station's normal
const ELEVATION = (9 * Math.PI) / 180; // of the camera, above it
const CROSSING = (20 * Math.PI) / 180; // of the curve's tangent at the first node, rising to the right
const LEAN = 0.25; // of the tangent's turn past the first node that the camera's up follows
const STATION_AT = 0.57; // of the frame's height the station sits at: the HUD over it, the device on it
// The reveal's stand is seven hundred units off the curve's plane (stage 6, slot 20); the depth
// buffer's precision is the near plane's, so the farther far costs the nearer stands nothing.
export const LENS = { fov: 38, near: 0.05, far: 1200 };
const FRAME_HEIGHT = 2 * DISTANCE * Math.tan((LENS.fov * Math.PI) / 360); // world units, at the station
const AIM_ABOVE = (STATION_AT - 0.5) * FRAME_HEIGHT; // the camera aims this far above the station
// A pixel of the film at a station's depth, in world units: a device is sized in the picture's terms.
export const PIXEL = FRAME_HEIGHT / FILM.height;

// s13 guide line: a film-space upright drifting right through the head window (elements-spec §2.2).
// Single source for the beam 2D stroke and every device pen, so the head rides the same pixel law.
export const GUIDE_LINE = { a: 47.37, b: 51.37, x0: 648, x1: 1048, top: 300 };
export function guideXAt(t) {
  const g = GUIDE_LINE;
  if (t <= g.a) return g.x0;
  if (t >= g.b) return g.x1;
  const u = (t - g.a) / (g.b - g.a);
  return g.x0 + (g.x1 - g.x0) * u;
}
// A kick (stage4/C39): the reference's rise past a device is up to its speed in a few frames and
// then a long decay. The speed ramps over the first KICK of a beat and falls off linearly after it,
// so the peak is twice the mean; the place is that speed's integral. A device that climbs with its
// head takes the same (devices/column.js).
const KICK = 0.2; // of a beat: where its speed peaks
const SHAKE = 8; // frames either side of a shaking beat's end: its tremor swells and dies over them (stage4/C54)
export const kick = (p) => {
  const u = Math.min(Math.max(p, 0), 1);
  const whole = KICK / 2 - 0.35 * KICK ** 2 + (1 - KICK) ** 2 / 2;
  const v = Math.min(u / KICK, 1);
  const run = KICK * (v ** 3 - v ** 4 / 2 - KICK * (0.75 * v ** 4 - 0.4 * v ** 5));
  return (run + Math.max(0, (1 - KICK) ** 2 - (1 - u) ** 2) / 2) / whole;
};

// The arrival (stage2/C34, C43, C54, C59): the camera follows the head, never locks it. A dash is two
// legs — draw back to the wide as the head gets away, then dive onto the device, fastest at the crash,
// the nearest the camera comes. The head rides low through the lead; from SWEEP_FROM the aim crosses
// onto the device. On the pulse the head stops and the device is knocked; the camera recoils to the
// station over REVEAL, holds BREATH, then attends by a close-up push or the hold's own travel. Every
// magnification is a dolly, so perspective and parallax hold; the lens moves only where a beat names it.
const TIGHT = 5; // the stand a burst opens from: the head fills the frame
const WIDE = 0.3; // the framing a dash travels in: twenty units of the run across the frame
const WIDE_LEAST = 0.15; // and no wider, on the longest dashes: the head keeps its glow
const PULL_FROM = 0.07; // of a dash: until the head is away, the framing holds; then a boom throws the camera back
const DIVE_FROM = 0.55; // of a dash: from where the camera dives with the head onto the device
const Z_CRASH = 2.2; // the framing a dash ends in: nearer than any close-up, so the crash is the nearest the camera comes
const REVEAL = 12; // frames the draw-back takes
const BREATH = 4; // frames the camera stands on the station's framing before it attends
const LEAD = 300; // px: how far ahead of the frame's centre the head bolts, at its most
const LEAD_FOR = 0.3; // of a dash: by when it is that far ahead
const LOOK = 120; // px: how far ahead it rides once the camera is up to speed, so what it nears is seen ahead of it
// The wide is the dash's own: with the head at LOOK, a frame this many units wide takes the next device in
// for the last sixth of a dash, so it is seen before the head reaches it (stage2/K4).
const WIDE_ROOM = ((FILM.width / 2 - LOOK) / FILM.width) * PIXEL * FILM.width * 6;
const SWEEP_FROM = DIVE_FROM; // of a dash: from where the camera swings past the head, as it dives
const SWEEP = 180; // px: how far past the head the camera has swung by the crash
const CRASH_AIM = 230; // px: how far below the frame's centre the head is at the crash, so the device above it stays under the HUD
const LOW = 300; // px: how far below the frame's centre the head rides through a dash, so a device above it comes in under the HUD
export const STATION_AIM = AIM_ABOVE / PIXEL; // px: the head's place below the frame's centre at a station
const CLOSE_AT = 1040; // px of the frame's height a device's centre is pushed to
const FOCUS = { s02: [0, 78] }; // a device's centre from its head, px of the station's frame
const SLIDE = { right: 160, up: 90 }; // px the head is carried, right and up, by the window's end — a slot with no second change
// The hold's second change: a set that is given one glides along it after the push has landed — the
// camera translates, so the near rank and the far rank slide by different amounts, where a drift of
// the aim would only pan. The glide keeps pushing as it goes (`zoom`), so the board is still growing
// under the camera through the travel and the second change is a move and not a pause
// (stage2/C68, C81). A slot's numbers are this module's, as its path is.
const GLIDE = { s03: { right: 115, up: 172, after: 8, frames: 30, zoom: 0.5 } };
// Slot 11's own beat path (stage5/design/camera.md · Slot 11; evidence.md · row 11): the tree
// grows while the camera gives it room, then a punch, a glide right and the hold. Frames are
// since the arrival pulse; the reference's phases (a 1.1 s pull-back that uncovers the root star,
// a 0.3 s punch ×1.28, a 0.9 s glide ×0.77 + 93 px right) are fit into the 4.8 s window.
// The reference's hold (038): head at 55 % of the frame's height and 40.5 % of its width, root star
// at 97.7 %, crown at 26 %, the wire 90 % wide. Our 0.789 magnification gives a 13.47 u frame, and
// the hold measured 40.6 % / 54.5 % for the head, 96.6 % for the root and 26 % for the crown, so the
// head's aim is 80 px below centre and the end aim 105 px right of the stand.
const S11 = {
  open: 0.86, // the root star just under the frame's bottom edge when the pulse lands
  pull: [0, 26], // 0.86 → 0.80: the draw-back that uncovers the root, 0.87 s
  grow: [26, 44], // 0.80 while the constellation connects itself
  punch: [44, 52], // 0.80 → 1.024 (×1.28)
  settle: [52, 62], // 1.024
  glide: [62, 81], // 1.024 → 0.789 (×0.77), aim 0 → 105 px
  aim: 105, // px of the film right the stand aims at the hold
  head: 80, // px below the frame's centre: 55 % of the height
};
// The slot's stand at an instant: the wide open, the pull-back, the punch, the glide, the hold.
function s11Move(since) {
  const z = (a, b) => ease(Math.min(Math.max((since - a) / (b - a), 0), 1));
  let zoom;
  if (since < S11.pull[1]) zoom = S11.open + (0.8 - S11.open) * z(S11.pull[0], S11.pull[1]);
  else if (since < S11.punch[0]) zoom = 0.8;
  else if (since < S11.punch[1]) zoom = 0.8 + (1.024 - 0.8) * z(S11.punch[0], S11.punch[1]);
  else if (since < S11.glide[0]) zoom = 1.024;
  else if (since < S11.glide[1]) zoom = 1.024 + (0.789 - 1.024) * z(S11.glide[0], S11.glide[1]);
  else zoom = 0.789;
  const x =
    since < S11.glide[0]
      ? 0
      : since < S11.glide[1]
        ? S11.aim * z(S11.glide[0], S11.glide[1])
        : S11.aim;
  return { kind: "hold", zoom, x, y: S11.head };
}
const ease = (p) => p * p * (3 - 2 * p);
const within = (p) => ease(Math.min(Math.max(p, 0), 1));
const out = (p) => 1 - (1 - p) ** 3; // a draw-back: quick out of the crash, settling
// How a crossing leaves and settles (stage4/C39): onto a hold, out; a fling, in and out.
const CROSS_EASE = { out, in: (p) => p ** 3, "in and out": within };

// The act's own beats (stage3/C9, C10, C12): states of this same rig after the arrival, each read
// from the node's table row (`camera.beats`, storyboard camera line → generator → timing.js). The
// stand geometry below is this module's; the beat frames, magnifications, roll rate and speeds are
// the table's. No other module writes a camera transform (stage2/K3).
const LIFT_UP = 3.55; // world units the camera rises with the slot 4 assembly through its lift
const SKIM_X = 1.6; // units the aim travels across the stones on the skim
// Each beat's stand: the rig's own picture-up boom, and the aim's across offset in station units.
// A beat's world-space drop (below the station bench, world −Y) comes from the table row, never a
// literal here: the camera lowers to the board's stone level by proximity, not by magnification.
const BEAT_UP = { lift: LIFT_UP, leave: 0 };
const BEAT_X = { skim: SKIM_X };

const HALF_ANGLE = (LENS.fov * Math.PI) / 360;
const STATION_ELEV_DEG = (ELEVATION * 180) / Math.PI;
const SKY_STAND = WIDE_LEAST; // the magnification the sky's box is laid out for: wider than any stand before the reveal
const WORLD_AXES = [
  [1, 0, 0], // the curve's run
  [0, 1, 0], // its rise
  [0, 0, 1], // toward the viewer
];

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

// A device may lend the head its pen for the instant (slot 12's figure, C50): the layer that draws
// the thing sets the point, and every layer that paints at the head reads it, so the ember rides
// the strokes instead of waiting on its park. The path, the pose and the trail keep `headAt` — only
// what is painted follows. Held on the module, not a rig: each layer builds its own rig, and the
// painting layers must read the one pen.
const PEN = { point: null };
export function setPen(point) {
  PEN.point = point ? point.clone() : null;
}

export function makeCameraSystem(THREE) {
  const curve = makeCurve(THREE);
  const lens = new THREE.PerspectiveCamera(LENS.fov, FILM.width / FILM.height, LENS.near, LENS.far);
  const stationAt = (t) => curve.pointAt(journeyAt(t).s);
  const tangentAt = (t) => curve.tangentAt(journeyAt(t).s);
  // The head itself: on its station, and off it by its own travel in a hold (`travelAt`).
  const headAt = (t) => {
    const head = stationAt(t);
    const { x, y } = travelAt(t);
    if (x || y) {
      const { across, along } = axesAt(journeyAt(t));
      head.addScaledVector(along, y * PIXEL).addScaledVector(across, x * PIXEL);
    }
    return head;
  };
  const headHere = (t) => (PEN.point ? PEN.point.clone() : headAt(t));
  // The head's own slide, px of the film a frame: what the shutter takes when the camera stands still.
  const headSlideAt = (t) => {
    const a = travelAt(t);
    const b = travelAt(t - 1 / FILM.fps);
    return Math.hypot(a.x - b.x, a.y - b.y);
  };
  // Where the head's station is off the park it dashs into, in the world — nowhere from the pulse on:
  // what a device takes to ride in with its head (devices/column.js).
  const headRideAt = (t) => {
    const journey = journeyAt(t);
    return journey.node.change
      ? stationAt(t).sub(stationAt(journey.node.change.arrive / FILM.fps))
      : new THREE.Vector3();
  };
  const tangentAngle = (s) => {
    const tangent = curve.tangentAt(s);
    return Math.atan2(tangent.y, tangent.x);
  };
  const first = NODES.find((node) => node.change); // the first node that takes the standard change
  const anchor = tangentAngle(paramOf(first)); // the curve's tangent where CROSSING was set

  // A node's hold: how far in the camera pushes, and where it looks from the head in pixels of the
  // picture — the table row, the stand geometry from the constants above. The aim's `x`/`y` are the
  // node's park offset in screen pixels (`y` below the centre): the framing that drops the station
  // clear of the HUD band (K17), carried in the row's `camera.aim`, not typed in a layer.
  function framing(node) {
    const cam = node.camera ?? {};
    const aim = cam.aim ?? { x: 0, y: 0 };
    const zoom = cam.close ?? cam.push;
    // A slot may name its stand's elevation (table `camera.elev`): one that stands under its station
    // and looks up along it (stage4/C61).
    const elev = cam.elev ?? STATION_ELEV_DEG;
    if (zoom) {
      // The aim's offset keeps the head at one place on the film whatever the magnification, so a
      // device's centre, which is magnified with it, is brought to CLOSE_AT through the head.
      const focus = FOCUS[node.id];
      return {
        zoom,
        x: focus?.[0] ?? aim.x,
        y: focus ? focus[1] * zoom + CLOSE_AT - FILM.height / 2 : STATION_AIM + aim.y,
        elev,
      };
    }
    const next = NODES.find((n) => n.slot === node.slot + 1);
    return next?.camera?.burst
      ? { zoom: TIGHT, x: 0, y: 0, elev }
      : { zoom: 1, x: aim.x, y: STATION_AIM + aim.y, elev };
  }

  // The slot's own beat path: each beat an endpoint pose the rig interpolates to, zoom and offsets
  // from the table row, the stand geometry from the constants above. Before the first beat the rig
  // holds the station stand; after the last it rests on that beat's endpoint.
  function beatPose(node, frame) {
    const beats = node.camera?.beats;
    if (!beats) return null;
    // A beat that shakes trembles about its end, at most its px, over SHAKE frames either side of it.
    // A beat that shakes trembles about its end, at most its px, over SHAKE frames either side of it;
    // a beat that also names a `tremble` keeps that tremor through its whole span, eased in and out over
    // its first and last frames — the storm’s steady seconds are shaken, not only its endpoints (A59).
    const shake =
      beats.reduce(
        (sum, b) => sum + (b.shake ?? 0) * Math.max(0, 1 - Math.abs(frame - b.f1) / SHAKE),
        0,
      ) +
      beats.reduce((sum, b) => {
        const amp = b.tremble ?? 0;
        if (!amp) return sum;
        const u = (frame - b.f0) / (b.f1 - b.f0);
        if (u <= 0 || u >= 1) return sum;
        return sum + amp * Math.min(1, Math.min(u, 1 - u) * 5);
      }, 0);
    let prev = {
      zoom: 1,
      x: 0,
      up: 0,
      drop: 0,
      boom: 0,
      aimX: 0,
      aimY: 0,
      rollDeg: 0,
      elevDeg: framing(node).elev,
      headX: 0,
      headY: 0,
    };
    for (let i = 0; i < beats.length; i++) {
      const b = beats[i];
      if (frame < b.f0) return i === 0 ? null : { name: beats[i - 1].name, ...prev, shake };
      // A beat without a zoom token holds the previous endpoint's magnification. The beat's
      // `aimY` is its own screen-park offset below the stand (K17): the station drops into the
      // subtitle band as the camera dives and skims, so the low beats carry their own aim down.
      // `drop` is the world-space descent below the station bench, in world units, read from the
      // table row; a beat that omits it holds the previous endpoint's depth. The dive's `roll`
      // is its target angle in degrees; a later beat without a roll token holds that angle.
      // `boom` is a camera-only vertical offset: the camera drops below the target plane while
      // the aim stays, so the view axis leaves the plate's normal and the near side opens.
      // `head`/`head x` are the head's own travel in the hold, px of the film, held until a beat
      // carries it back (`travelAt`).
      const end = {
        zoom: b.zoom ?? prev.zoom,
        x: BEAT_X[b.name] ?? 0,
        up: b.up ?? BEAT_UP[b.name] ?? 0,
        drop: b.drop ?? prev.drop,
        boom: b.boom ?? prev.boom,
        aimX: b.aimX ?? prev.aimX,
        aimY: b.aimY ?? 0,
        rollDeg: b.roll ?? prev.rollDeg,
        elevDeg: b.elev ?? prev.elevDeg,
        headX: b.headX ?? prev.headX,
        headY: b.headY ?? prev.headY,
      };
      if (frame < b.f1) {
        // A beat that `kick`s takes its distance on that speed instead of in and out.
        const u = (b.kick ? kick : within)((frame - b.f0) / (b.f1 - b.f0));
        return {
          name: b.name,
          zoom: prev.zoom + (end.zoom - prev.zoom) * u,
          x: prev.x + (end.x - prev.x) * u,
          up: prev.up + (end.up - prev.up) * u,
          drop: prev.drop + (end.drop - prev.drop) * u,
          boom: prev.boom + (end.boom - prev.boom) * u,
          aimX: prev.aimX + (end.aimX - prev.aimX) * u,
          aimY: prev.aimY + (end.aimY - prev.aimY) * u,
          rollDeg: prev.rollDeg + (end.rollDeg - prev.rollDeg) * u,
          elevDeg: prev.elevDeg + (end.elevDeg - prev.elevDeg) * u,
          headX: prev.headX + (end.headX - prev.headX) * u,
          headY: prev.headY + (end.headY - prev.headY) * u,
          shake,
        };
      }
      prev = end;
    }
    const last = beats[beats.length - 1];
    return { name: last.name, ...prev, shake };
  }

  // The lens a frame holds, degrees of vertical field: a beat's `lens` names the value it has reached
  // at its f1, eased from the value the lens beats before it left across f0→f1 on the beat's own ease,
  // then held. It is read beside the pose, not of it — a path window's transform is the path's — so it
  // follows the node whose window holds the frame and carries past it until a later beat names
  // another; before any lens beat it is LENS.fov.
  function lensCarry(node) {
    for (let s = node.slot - 1; s >= 0; s--) {
      const named = (NODES[s].camera?.beats ?? []).filter((b) => b.lens !== undefined);
      if (named.length) return named.at(-1).lens;
    }
    return LENS.fov;
  }
  function lensAt(node, frame) {
    let prev = lensCarry(node);
    for (const b of node.camera?.beats ?? []) {
      if (b.lens === undefined) continue;
      if (frame < b.f0) return prev;
      const lens =
        prev + (b.lens - prev) * (b.kick ? kick : within)((frame - b.f0) / (b.f1 - b.f0));
      if (frame < b.f1) return lens;
      prev = b.lens;
    }
    return prev;
  }

  // The head's travel in a hold, px of the film at the stand (stage4/C39): the reference's Transformer
  // glides its head along its row of nodes, and its GPT-3 carries its head up with the column while the
  // star dots stand still. The camera keeps its stand — it is the head that leaves its park — and the
  // next dash still leaves from the park. A window whose row says the head is away (stage5 · s13)
  // opens with the head where the window before left it — its travel carried, not reset — and holds
  // it there until one of its own beats carries it. The window that closes an away run — the first
  // later one without the token, the table's `headBack` — takes the head back as a move: the carried
  // travel is spent across its dash, at rest on the run's last frame and parked by the pulse.
  function carriedAt(node) {
    const before = nodeAtFrame(node.f0 - 1);
    if (!before) return { x: 0, y: 0 };
    const beat = beatPose(before, before.f1 - 1);
    const own = { x: beat?.headX ?? 0, y: beat?.headY ?? 0 };
    if (!before.camera?.headAway) return own;
    const carried = carriedAt(before);
    return { x: carried.x + own.x, y: carried.y + own.y };
  }
  function travelAt(t) {
    const journey = journeyAt(t);
    const node = journey.node;
    const beat = beatPose(node, t * FILM.fps);
    const zoom = framing(node).zoom;
    let x = 0;
    let y = 0;
    if (beat) {
      x = beat.headX ?? 0;
      y = beat.headY ?? 0;
    } else if (node.camera?.head) {
      // A slot with no beat may still carry its head's own fall (stage4/A21, reference panel): a list of
      // legs, each from where the head stands to a point in px of the film, eased out as it lands; a leg
      // that ends at 0 puts the head back on its park before the next dash. The camera keeps its stand.
      const frame = t * FILM.fps;
      for (const leg of node.camera.head) {
        if (frame >= leg.f1) {
          x = leg.x;
          y = leg.y;
          continue;
        }
        if (frame > leg.f0) {
          // Across leads and along falls: one ease for each axis, so a leg is a swoop into its point
          // and not a straight slide (stage4/A63).
          const p = (frame - leg.f0) / (leg.f1 - leg.f0);
          x += (leg.x - x) * within(p);
          y += (leg.y - y) * p * p;
        }
        break;
      }
    }
    if (node.camera?.headAway) {
      const carried = carriedAt(node);
      x += carried.x;
      y += carried.y;
    } else if (nodeAtFrame(node.f0 - 1)?.camera?.headAway) {
      const carried = carriedAt(node);
      const spend = 1 - journey.progress;
      x += carried.x * spend;
      y += carried.y * spend;
    }
    return { x: x / zoom, y: y / zoom };
  }

  // What the camera does at an instant: the move's kind, its magnification, and where it looks — so
  // far from the head, in pixels of the picture at a station's depth, right and up.
  function moveAt(t, journey = journeyAt(t), bare = false, noNext = false) {
    const node = journey.node;
    const cam = node.camera ?? {};
    const own = pathAt(t, journey, bare, noNext);
    if (own) {
      const pose = pathPose(own.node, own.path, t * FILM.fps);
      return { kind: "path", zoom: DISTANCE / pose.position.distanceTo(pose.target), x: 0, y: 0 };
    }
    const change = changeAt(node, t);
    // A window that takes no standard change simply holds at its station.
    if (!node.change) return { kind: "hold", ...framing(node) };
    // `since`: the frames since the arrival pulse, negative through the dash.
    const since = change.since;
    // A node that crosses to its stand (table `camera.arrive`) takes neither the dash nor the crash:
    // its pose is the crossing's, and its magnification is that pose's own.
    if (cam.arrive && since < 0) {
      const { position, target } = crossing(node, t);
      return {
        kind: "arrive",
        zoom: DISTANCE / position.distanceTo(target),
        x: 0,
        y: 0,
        elevDeg: framing(node).elev,
      };
    }
    // Slot 11's own path takes the stand from the arrival pulse, over the standard hold, and it takes
    // it before any beat: the window's only beat is the head's own leave (C53), and a beat that pinned
    // the framing there would throw the stand back to the wide under the leaving head.
    if (node.id === "s11" && since >= 0) return s11Move(since);
    // An explicit beat that covers the arrive window pins its own framing; it overrides the dash
    // law so the camera does not ride wide against the device's own contraction. A beat's `aim x`
    // is its endpoint offset across the stand's aim, `aim` its offset up it — both px of the film.
    const bpEarly = beatPose(node, node.change.arrive + Math.round(since));
    if (bpEarly) {
      const stand0 = framing(node);
      return {
        kind: bpEarly.name,
        zoom: bpEarly.zoom ?? stand0.zoom,
        x: stand0.x + (bpEarly.x ?? 0) + (bpEarly.aimX ?? 0),
        y: stand0.y + (bpEarly.aimY ?? 0),
        up: bpEarly.up,
        drop: bpEarly.drop,
        boom: bpEarly.boom,
        rollDeg: bpEarly.rollDeg,
        elevDeg: bpEarly.elevDeg,
        shake: bpEarly.shake,
      };
    }
    // The entrance (stage5/C53): a slot whose head left the window before's top edge is picked up out
    // of the sky — the aim starts `enter` px below the head at the dash's first frame and comes back
    // onto it over the whole dash, so the head falls down the frame onto the device it lands on.
    const enter = cam.enter ?? 0;
    if (since < 0) {
      // A dash leaves exactly where the window before came to rest. The aim goes to LEAD left of the
      // head and stays there while the camera is up to speed; from SWEEP_FROM it crosses to SWEEP
      // right of it, onto the device, gathering speed to the crash — it is the head that stops there,
      // on the device, so it arrives at its fastest and is not eased onto it; a quarter of the crossing
      // is even, so the head does not hang at the turn. Through the lead the head rides LOW, and rises
      // to its station as the camera swings.
      const before = nodeAtFrame(node.f0 - 1);
      const from = moveAt(node.f0 / FILM.fps - 1e-6, { node: before }, false, true);
      const wide = Math.max(
        WIDE_LEAST,
        Math.min(
          WIDE,
          WIDE_ROOM / curve.pointAt(paramOf(node)).distanceTo(curve.pointAt(paramOf(before))),
        ),
      );
      const p = journey.progress;
      const turn = Math.min(Math.max((p - SWEEP_FROM) / (1 - SWEEP_FROM), 0), 1);
      const past = turn * (0.25 + 0.75 * turn);
      const dive = Math.min(Math.max((p - DIVE_FROM) / (1 - DIVE_FROM), 0), 1);
      // The head bolts to LEAD ahead of the frame; the camera, up to speed, draws back to LOOK, looking
      // past the head to what it nears, before it swings on past it.
      const lead = LEAD - (LEAD - LOOK) * within((p - LEAD_FOR) / (DIVE_FROM - LEAD_FOR));
      // Where a slot or the window before it names a stand's elevation, the dash takes the next one over
      // its draw-back: it leaves exactly where the window before came to rest, and its dive runs in on the
      // ray this stand looks along (stage4/C61). Every other dash keeps the station's own.
      const fromElev = from.elevDeg ?? from.elev ?? STATION_ELEV_DEG;
      const named = cam.elev !== undefined || before.camera?.elev !== undefined;
      return {
        kind: "dash",
        // A dolly's even steps are ratios, so both legs are even in the logarithm of the magnification:
        // the draw-back in and out, the dive squared — it leaves the wide at rest and is fastest on the
        // crash frame, where the camera stops with the head.
        zoom:
          p < DIVE_FROM
            ? from.zoom * (wide / from.zoom) ** within((p - PULL_FROM) / (DIVE_FROM - PULL_FROM))
            : wide * (Z_CRASH / wide) ** (dive * dive),
        x: (from.x + (-lead - from.x) * within(p / LEAD_FOR)) * (1 - past) + SWEEP * past,
        y:
          from.y +
          (LOW - from.y) * within(p / 0.3) +
          (CRASH_AIM - LOW) * within((p - 0.5) / 0.5) -
          enter * (1 - within(p)),
        elevDeg: named
          ? fromElev +
            (framing(node).elev - fromElev) * within((p - PULL_FROM) / (DIVE_FROM - PULL_FROM))
          : STATION_ELEV_DEG,
        // A roll the window before ended with decays over the dash: the picture arrives at the
        // crash upright, from wherever the last hold left it (stage5 · s13 → s14).
        rollDeg: (from.rollDeg ?? 0) * (1 - within(p)),
      };
    }
    return holdAt(node, t);
  }

  // The hold from the arrival pulse on, as the same move: the recoil, the breath, then what the row
  // asks of it — a close-up, a push, a slide or a glide — and the node's own beats over the stand.
  function holdAt(node, t) {
    const cam = node.camera ?? {};
    const change = changeAt(node, t);
    const since = change.since;
    const stand = framing(node);
    // A node that crossed lands already on the hold: there was no crash to draw back from, so the
    // reveal recoil is held at one from the pulse. So does a path that runs to the pulse (stage4/C68):
    // its last pose is the stand's, and the hold takes over from it.
    const landed = cam.arrive || cam.path?.poses.at(-1).f + 0.5 >= node.change.arrive;
    const drawn = landed ? 1 : out(Math.min(Math.max(since / REVEAL, 0), 1));
    // What the camera does from the breath's end: a close-up is pushed onto over the row's frames and
    // held; a push is the hold's own travel, and a slot with no second change lets the slide ride it.
    // A slot the grammar gives a second change takes it after the push has landed: the push is the
    // first beat, the glide the second, and the window ends on the glide's settle (stage2/C68).
    const held = cam.close ? change.pushFor : node.f1 - 1 - node.change.arrive - REVEAL - BREATH;
    const beat = GLIDE[node.id];
    const pushFor = beat ? Math.min(beat.after, held) : held;
    // A hold is a still: the beat row says the frame does not move, so the stand push (which rides
    // the whole row) is frozen at the value it had when the beat opened rather than sliding the
    // framing under it (stage3, slot 5 — the reference holds half a second without travel).
    const holdBeat = (node.camera?.beats ?? []).find(
      (b) =>
        b.name === "hold" &&
        since >= b.f0 - node.change.arrive &&
        since < b.f1 - node.change.arrive,
    );
    const pushFrom = holdBeat ? holdBeat.f0 - node.change.arrive : since;
    const pushed = within((pushFrom - REVEAL - BREATH) / pushFor);
    const carried = cam.slide && !beat ? pushed : 0;
    const glided = beat ? within((since - REVEAL - BREATH - pushFor) / beat.frames) : 0;
    // The node's own park aim (table `camera.aim`) rides the station baseline from the reveal; the
    // pushed term above carries only the close-up's own move onto the device's centre.
    const aimX = cam.aim?.x ?? 0;
    const aimY = cam.aim?.y ?? 0;
    const hold = {
      kind: "hold",
      elevDeg: stand.elev,
      zoom:
        (Z_CRASH + (1 - Z_CRASH) * drawn) *
        (1 + (stand.zoom - 1) * pushed) *
        (1 + (beat?.zoom ?? 0) * glided) *
        (1 + ((cam.creep ?? 0) / 100) * (Math.max(since - REVEAL - BREATH - held, 0) / FILM.fps)),
      x:
        SWEEP * (1 - drawn) +
        aimX +
        (stand.x - aimX) * pushed -
        SLIDE.right * carried -
        (beat?.right ?? 0) * glided,
      y:
        STATION_AIM +
        aimY +
        (CRASH_AIM - STATION_AIM) * (1 - drawn) +
        (stand.y - STATION_AIM - aimY) * pushed -
        SLIDE.up * carried -
        (beat?.up ?? 0) * glided,
    };
    // The act's own beats take the station stand over after the arrival: the table's path for slot
    // 4 (lift, leave) and slot 5 (drop, hold, push, dive, skim, macro, rise). They overlay the
    // settled stand; the recoil and breath above still play through the crash.
    const bp = beatPose(node, node.change.arrive + Math.round(since));
    if (!bp) return hold;
    return {
      kind: bp.name,
      zoom: bp.zoom ?? hold.zoom,
      x: hold.x + bp.x + bp.aimX,
      y: hold.y + (bp.aimY ?? 0),
      up: bp.up,
      drop: bp.drop,
      boom: bp.boom,
      rollDeg: bp.rollDeg,
      elevDeg: bp.elevDeg,
      shake: bp.shake,
    };
  }

  // A flat device's frame (stage3/C22): the world's own axes set at the station's point — x the curve's
  // run, y its rise, z toward the viewer — so a board lies level and square to the film whatever lean
  // the station's stand carries. The world layer mounts a flat device on it, and a path is written
  // in it.
  function deviceFrame(node) {
    // A window that takes no standard change (s17, s18) has no arrival pulse to read: the standard change
    // is synthesized on its first frame, so the dock sits at `f0 + CHANGE.arrive`. Taking plain `f0` put
    // the frame on the window before it, still on that window's travel. Without the guard this line throws
    // on a change-less node and takes the whole world layer down with it (stage5 · mount).
    const dock = node.change ? node.change.arrive : node.f0 + CHANGE.arrive;
    // The frame is anchored to the parked station, not to the travelling head: a head a window's
    // own beat carries at the dock must not move the device with it (stage5 · s13).
    const origin = stationAt((dock + 1) / FILM.fps);
    return {
      origin,
      basis: new THREE.Matrix4().makeBasis(...WORLD_AXES.map((v) => new THREE.Vector3(...v))),
    };
  }

  // A node's own path (stage3/C22): key poses read from the table (`camera.path`), each the camera's
  // place, the point it looks at on the board's plane, and a roll in degrees, in px of the device's
  // frame, whose origin is `path.x` and `path.z` from the station's point. Between two keys every
  // part follows one cubic of the instant's frame: its slope at a key runs from the neighbour before
  // to the neighbour after, and is zero where the key ends a hold — so a hold is still, a move leaves
  // it from rest, and no boundary of a beat stops the camera. The path runs from its first key to its
  // last; outside them the rig's own law stands. A path may open in the window before its node's
  // (stage4/C68): slot 9's entry follows the window's vapour out of slot 8's hold, a still by then,
  // so where the window's own node has no path the next node's is read. A key may itself stand on that
  // law — `stand: true`, the pose the window would hold at the key's frame with no path, or
  // `stand: <frame>`, the one at a frame it names — so a path opens on what it meets (stage5 · s14).
  function pathAt(t, journey, bare = false, noNext = false) {
    if (bare) return null;
    const at = t * FILM.fps;
    for (const node of noNext ? [journey.node] : [journey.node, NODES[journey.node.slot + 1]]) {
      const path = node?.camera?.path;
      if (!path?.poses?.length) continue;
      if (at >= path.poses[0].f - 0.5 && at <= path.poses.at(-1).f + 0.5) return { node, path };
    }
    return null;
  }

  // The rig's own pose at a frame, written in a path's frame: what a `stand` key takes. The law's up goes with it:
  // the law's camera stands level, where a path's own up is squared to its view.
  const stood = new Map();
  function lawIn(node, path, key) {
    const f = typeof key.stand === "number" ? key.stand : key.f;
    const id = `${node.id} ${f}`;
    if (!stood.has(id)) {
      const pose = poseAt(f / FILM.fps + 1e-6, true);
      const { origin, basis } = deviceFrame(node);
      const inverse = basis.clone().transpose();
      const local = (p) =>
        p.clone().sub(origin).applyMatrix4(inverse).divideScalar(PIXEL).toArray();
      const p = local(pose.position);
      stood.set(id, {
        p: [p[0] - path.x, p[1], p[2] - path.z],
        t: local(pose.target),
        u: pose.up.clone().applyMatrix4(inverse).toArray(),
        r: 0,
      });
    }
    return stood.get(id);
  }

  function keyed(values, frames, at) {
    let i = 0;
    while (i < frames.length - 2 && at >= frames[i + 1]) i++;
    const span = frames[i + 1] - frames[i];
    const u = Math.min(Math.max((at - frames[i]) / span, 0), 1);
    // A key with no neighbour after it — the last — takes its slope from the one before: nothing past it exists.
    const same = (a, b) => values[b] !== undefined && values[a].every((v, c) => v === values[b][c]);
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

  // Slot 5 hold (K14 — the camera holds while the device works; camera-motion · P12). Stillness is a
  // property of the curve, not a slowed stand push: the hold's own middle pose is repeated as three
  // byte-identical keys across the still interior (f417, f420, f423). Equal neighbours force the
  // cubic's slope to zero at each key, so the interpolator cannot invent motion between equal poses.
  // This is a deterministic expansion of the generated table's poses inside the camera's own mapping;
  // timing.js / timing.json stay read-only, and no beat, board, aim or zoom is moved.
  function holdExpandedKeys(node, poses) {
    if (node?.id !== "s05") return poses;
    const middle = poses.find((k) => k.f === 420) ?? poses.find((k) => k.f === 416);
    if (!middle) return poses;
    const framed = new Set(poses.map((k) => k.f));
    const copies = [417, 420, 423]
      .filter((f) => !framed.has(f))
      .map((f) => ({ f, p: middle.p, t: middle.t, r: middle.r }));
    return copies.length ? [...poses, ...copies].sort((a, b) => a.f - b.f) : poses;
  }

  function pathPose(node, path, at) {
    const keys = holdExpandedKeys(
      node,
      path.poses.map((k) => (k.stand ? { ...k, ...lawIn(node, path, k) } : k)),
    );
    const frames = keys.map((k) => k.f);
    const p = keyed(
      keys.map((k) => k.p),
      frames,
      at,
    );
    const aim = keyed(
      keys.map((k) => k.t),
      frames,
      at,
    );
    const [roll] = keyed(
      keys.map((k) => [k.r]),
      frames,
      at,
    );
    // A path whose every key names its up (`u`, in the device's frame) keeps it as written.
    const ups = keys.every((k) => k.u)
      ? keyed(
          keys.map((k) => k.u),
          frames,
          at,
        )
      : null;
    const { origin, basis } = deviceFrame(node);
    const e = basis.elements;
    const place = (v) =>
      origin
        .clone()
        .addScaledVector(new THREE.Vector3(e[0], e[1], e[2]), (path.x + v[0]) * PIXEL)
        .addScaledVector(new THREE.Vector3(e[4], e[5], e[6]), v[1] * PIXEL)
        .addScaledVector(new THREE.Vector3(e[8], e[9], e[10]), (path.z + v[2]) * PIXEL);
    const position = place(p);
    const target = place(aim.length === 3 ? aim : [aim[0], 0, aim[1]]);
    const forward = target.clone().sub(position).normalize();
    // The picture's up is the path's own where its keys carry one — a stand key carries the law's, a level
    // camera — or else the world's up made square to the view — or the far side of the board, seen straight
    // down — turned about the view by the roll.
    const natural = new THREE.Vector3(0, 1, 0).addScaledVector(forward, -forward.y);
    if (natural.lengthSq() < 1e-10) natural.set(0, 0, -1).addScaledVector(forward, forward.z);
    return {
      position,
      up: ups
        ? new THREE.Vector3(...ups).normalize()
        : natural.normalize().applyAxisAngle(forward, (roll * Math.PI) / 180),
      target,
    };
  }

  // A node's crossing (table `camera.arrive`, stage4/C39): from the pose the window before came to
  // rest in, to this node's stand with the head parked — one travel over the row's frames on the
  // row's ease, and not the rig's draw-back and crash. Its aim follows the head: the stand's own look
  // at wherever the head is on its dash, so the head rides between its two parks in the travelling
  // picture and the world is what sweeps, until the head stops on the pulse. A device that arrives with
  // its head takes `headRideAt`.
  function crossing(node, t) {
    const { f0, f1, ease = "out" } = node.camera.arrive;
    const park = node.change.arrive / FILM.fps;
    const to = poseAt(park, true);
    const p = (t * FILM.fps - f0) / (f1 - f0);
    if (p >= 1) return to;
    // An instant the frame before owns: frameOf rounds an instant up to its frame.
    const before = (node.f0 - 0.002) / FILM.fps;
    const from = poseAt(before);
    const q = p <= 0 ? 0 : CROSS_EASE[ease](p);
    const mix = (a, b) => a.clone().lerp(b, q);
    // The aim follows the head's station, not its travel: a crossing is the camera's own ride, and
    // a head a beat carries through it must not throw the look (stage5 · s13).
    const follow = stationAt(t).sub(stationAt(before).lerp(stationAt(park), q));
    return {
      position: mix(from.position, to.position),
      up: mix(from.up, to.up).normalize(),
      target: mix(from.target, to.target).add(follow),
    };
  }

  // The picture's axes at an instant: its right and its up, in the curve's plane, turned with the
  // tangent the frame is rolled on, and by a beat's own roll.
  function axesAt(journey, rollDeg = 0) {
    // The frame's roll turns evenly from the station's tangent to the next's; it does not follow
    // the head's kick. A beat may add its own roll — the slot 5 dive's, and no other beat's.
    const turning = journey.from + (journey.s - journey.from) * ease(journey.progress);
    const roll =
      anchor + LEAN * (tangentAngle(turning) - anchor) - CROSSING + (rollDeg * Math.PI) / 180;
    return {
      across: new THREE.Vector3(Math.cos(roll), Math.sin(roll), 0),
      along: new THREE.Vector3(-Math.sin(roll), Math.cos(roll), 0),
    };
  }

  // The pose the window before a node came to rest in: an instant that frame owns — frameOf rounds an
  // instant up to its frame — and the same through the node's dash.
  const rests = new Map();
  const restBefore = (node) => {
    if (!rests.has(node)) rests.set(node, poseAt((node.f0 - 0.002) / FILM.fps, false, true));
    return rests.get(node);
  };

  // A pose: where the camera stands, which way is up, and what it looks at — a function of the instant.
  // `bare` leaves the node's path out: the law alone, as a `stand` key reads it.
  function poseAt(t, bare = false, noNext = false) {
    const journey = journeyAt(t);
    const node = journey.node;
    const fov = lensAt(node, t * FILM.fps);
    const own = pathAt(t, journey, bare, noNext);
    if (own) return { ...pathPose(own.node, own.path, t * FILM.fps), fov };
    if (node.change && node.camera?.arrive && changeAt(node, t).since < 0)
      return { ...crossing(node, t), fov };
    const law = standPose(t, journey, bare, noNext);
    if (!node.change || moveAt(t, journey, bare, noNext).kind !== "dash") return { ...law, fov };
    // A dash leaves exactly where the window before came to rest (stage4/C73). Its law carries that
    // window's zoom and aim; what it does not carry — a stand's elevation, its roll, a tremor not yet
    // dead — is the offset between the rest and the law's own first pose, paid out over the draw-back.
    const left = 1 - within((journey.progress - PULL_FROM) / (DIVE_FROM - PULL_FROM));
    if (!left) return law;
    const rest = restBefore(node);
    const first = standPose(node.f0 / FILM.fps, journeyAt(node.f0 / FILM.fps), true);
    const ray = first.target.clone().sub(first.position).normalize();
    const a = first.up.clone().projectOnPlane(ray).normalize();
    const b = rest.up.clone().projectOnPlane(ray).normalize();
    const turn = a.angleTo(b) * Math.sign(a.clone().cross(b).dot(ray));
    return {
      position: law.position
        .clone()
        .add(rest.position.clone().sub(first.position).multiplyScalar(left)),
      up: law.up.applyAxisAngle(law.target.clone().sub(law.position).normalize(), turn * left),
      target: law.target,
      fov,
    };
  }

  // The stand's pose by the rig's law, before the dash's carry.
  function standPose(t, journey = journeyAt(t), bare = false, noNext = false) {
    const node = journey.node;
    const foot = curve.pointAt(journey.s);
    const {
      zoom,
      x,
      y,
      up = 0,
      drop = 0,
      boom = 0,
      rollDeg = 0,
      elevDeg,
      shake = 0,
    } = moveAt(t, journey, bare, noNext);
    const { across, along } = axesAt(journey, rollDeg);
    // The aim's offset from the head is in pixels of the film, divided by the magnification, so a
    // point keeps its place on the film while the camera dollies; at a station this is the pose the
    // stills were agreed in. A beat's up offset carries the whole stand along the picture's up; the
    // beat's drop carries the stand straight down the world's vertical to the board's stone level.
    const unit = PIXEL / zoom;
    const target = foot
      .clone()
      .addScaledVector(along, y * unit)
      .addScaledVector(across, x * unit)
      .addScaledVector(along, up)
      .add(new THREE.Vector3(0, -drop, 0));
    // The beat's elevation above the board's plane: the ray's angle off the station's x-z tabletop,
    // opening the descent from the overhead hold to the grazing macro. The ray rotates on the
    // station's own arc, so its length (the dolly distance) holds whatever the obliquity opens.
    const theta = ((elevDeg ?? framing(node).elev) * Math.PI) / 180;
    // A slot may stand on the other side of its own arc (stage4/A38): `azim` turns the stand about
    // the station's normal, which is how a hold can read the road from the side the reference
    // reads it from. The base azimuth is the design's; a slot's is its own.
    const azim = AZIMUTH + ((node.camera?.azim ?? 0) * Math.PI) / 180;
    const view = across
      .clone()
      .multiplyScalar(-DISTANCE * Math.sin(azim) * Math.cos(theta))
      .addScaledVector(along, DISTANCE * Math.sin(theta) - AIM_ABOVE)
      .add(new THREE.Vector3(0, 0, DISTANCE * Math.cos(azim) * Math.cos(theta)));
    // The drop carries the whole stand down the world's vertical to the slab's stone level, the
    // same rigid translation the rig's picture-up boom uses; the aim still parks the board. The
    // boom lowers the camera only, leaving the target where it is, so the view axis drops off
    // the plate's normal and the near side opens.
    const position = target
      .clone()
      .addScaledVector(view, 1 / zoom)
      .add(new THREE.Vector3(0, -drop - boom, 0));
    // The tremor (stage4/C54): two incommensurate sines on the clock, across and up the picture, so
    // every instant of an exposure has its own and the shutter blurs it; a function of the instant.
    if (shake) {
      const s = (shake * PIXEL) / zoom;
      position
        .addScaledVector(across, s * Math.sin(t * 71.3) * Math.sin(t * 23.1))
        .addScaledVector(along, s * Math.sin(t * 57.7 + 1.3) * Math.cos(t * 19.7));
    }
    // A slot may name its stand's roll (table `camera.roll`, stage4/C68): the picture's up turned about
    // the ray the stand looks along, as a path's key turns it — the camera stays where the stand put it,
    // and what it sees of the curve turns in the picture.
    const roll = node.camera?.roll ?? 0;
    if (!roll) return { position, up: along, target };
    return {
      position,
      up: along.applyAxisAngle(target.clone().sub(position).normalize(), (roll * Math.PI) / 180),
      target,
    };
  }

  function applyPose(camera, pose) {
    camera.position.copy(pose.position);
    camera.up.copy(pose.up);
    camera.lookAt(pose.target);
    if (pose.fov !== undefined && camera.fov !== pose.fov) {
      camera.fov = pose.fov;
      camera.updateProjectionMatrix();
    }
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
    return { origin: stationAt(t), basis: new THREE.Matrix4().makeBasis(x, y, z) };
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
    deviceFrame,
    toView,
    headAt,
    headHere,
    headSlideAt,
    headRideAt,
    travelAt,
    shakeAt: (t) => beatPose(journeyAt(t).node, t * FILM.fps)?.shake ?? 0,
    tangentAt,
    moveAt,
  };
}

export function makeCamera(THREE) {
  return new THREE.PerspectiveCamera(LENS.fov, FILM.width / FILM.height, LENS.near, LENS.far);
}
