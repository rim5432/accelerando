// Slot 7 · GPT-3 — a hollow column of fine lines, its open ring riding its head, its axis the
// curve's sleeve (stage4/T3.1–T3.3, fifth design). Authored in the station's frame
// (systems/camera.js): x across the picture, y up it, z toward the camera, the origin at the head's
// park; a length is in pixels of the film at the station's depth.
//
// Its verb is *scale*, and the camera is still for it, as the reference's is: the column and its head
// do the travelling. It is the curve's sleeve (C46): its axis is the curve's tangent where the head
// parked, so the beam's line runs up its middle to the head, and the head climbs the axis. It rises
// from below the frame leaning, in with the head on its dash, its open ring drawn round as it comes,
// and lands on the arrival pulse with the head in its open ring, giving under it. It is built out of
// the stars about it, as it stands: a spark runs down each of its lines from the ring, faster the
// farther it has gone, and leaves the line behind it; its rings light down it one after another, each
// sooner than the last — the cadence closes on a square root — each traced round by a spark; and to
// every point of it a star returns from the air and flares as it is taken, so the build gathers
// speed as the film's clock does. Then the column shoots: the head climbs from the ring up the axis
// to the top of the picture and the column grows after it, wider as it rises, its foot still being
// woven at the bottom of the frame, until its open ring stands under the HUD and the shaft is too
// long to hold in one picture. It leans over the camera — the ring opens, and the far wall is seen
// through the near — and drops out of the bottom. Bright wire on black and nothing solid. Every
// state is a function of the instant.
import { NODES } from "/film/timing.js";
import { PIXEL, kick } from "/film/systems/camera.js";
import { makeCurve, paramOf } from "/film/systems/curve.js";
import { PALETTE } from "/film/systems/tokens.js";
import {
  MOTE,
  PAPER,
  breathOf,
  inksOf,
  makeSprites,
  seeded,
  tailOf,
} from "/film/systems/sprites.js";

// The shaft.
const RADIUS = 230; // px: the column's where it lands, its open ring at the top
const GROW = 1.3; // how much wider it stands once it has risen: it scales as it climbs, as the reference's does
const FLARE = 1.35; // its foot is this much wider than its ring: a shaft that widens as it goes down
const LINES = 84; // fine lines round it, the half toward the camera brighter than the half behind
const NEAR = 0.34;
const FAR = 0.13;
const HOT = 1.4; // how many times its ink a line's growing end is
const LENGTH = 2600; // px: past the bottom of the frame at every lean
const RINGS = 24; // rings stacked down it, one a pitch, the top one the open ring
const PITCH = 110;
const SIDES = 48; // sides to a hoop

// The beats, window frames k (k0 = the arrival pulse).
const SHOW = [-12, 84]; // `since` between which the column is in the world
const ENTER_FOR = 8; // frames before the pulse over which its ring rises from below the frame to its head
const FROM = -1000; // px below the head when it enters: off the frame
const LEAN_IN = (-20 * Math.PI) / 180; // its lean off the curve in the picture as it enters, the top to the right
const STRAIGHT = 4; // the frame by which it stands on the curve
const GIVE = 60; // px its ring sinks under the head's landing
const GIVE_FOR = 8; // frames
const CROWN = [-8, -4]; // the open ring is drawn round over these frames
const WALL_AT = -7; // a line's spark leaves the ring between this frame and WALL_SPREAD frames after…
const WALL_SPREAD = 0.6;
const WALL_FOR = [34, 36]; // …and runs the shaft's length over these frames, at a speed that grows
const COOL = 8; // frames a line's end takes to cool once its spark has left it
const FIRST = 4; // the first ring under the open one is traced, as the wall reaches the frame's foot
const LAST = 60; // and the last: they go on gathering to the tip
const TRACE = 3; // frames a ring's spark takes to go round it
const RISE = [10, 24]; // the column rises over these frames, and widens
const CLIMB = 600; // px: its open ring to under the HUD
const TIP = [56, 70]; // it leans over the camera
const TIP_TO = (34 * Math.PI) / 180;
const DROP = [70, 82]; // and drops
const FALL = 30; // px a frame squared: its speed grows every frame
const DROP_TURN = (21 * Math.PI) / 180; // how much further it tips as it drops

// The build's feed (C46): to a point of the column a star returns from the air, landing as the
// column reaches that point — a line's spark passing, a ring closing on it — and flaring as it is
// taken. `WALL_SEATS` are shares of the shaft's length and `FED_RINGS` the rings that stand in the
// picture; the rest of the air never returns.
const WALL_SEATS = [0.03, 0.08, 0.16, 0.3];
const FED_RINGS = 10;
const RING_FEED = 24;
const CROWN_FEED = 12;
const AIR = 90; // stars of the air the column does not take
const TRAVEL = [7, 12]; // frames a star takes to return, by its seed
const FLARES = 64; // the takings drawn at once
const FLARE_FOR = 2;
const TAIL = 40; // px: the longest streak a star in flight draws

const clamp = (v) => Math.min(Math.max(v, 0), 1);
const within = (p) => {
  const q = clamp(p);
  return q * q * (3 - 2 * q);
};
const out = (p) => 1 - (1 - clamp(p)) ** 3;
const mix = (a, b, u) => a + (b - a) * u;

// The rings' births: each next one sooner, so the stacking gathers speed.
const born = Array.from(
  { length: RINGS - 1 },
  (_, j) => FIRST + (LAST - FIRST) * Math.sqrt(j / (RINGS - 2)),
);

// The column's state at window frame k: where its open ring stands along the axis, how wide, and how
// it leans off it. The entry is a cubic-out into the pulse; the give under the head eases out; the
// rise is a kick; the drop accelerates from rest.
function state(k) {
  const give = k <= 0 ? 0 : GIVE * out(k / GIVE_FOR);
  const lift = CLIMB * kick((k - RISE[0]) / (RISE[1] - RISE[0]));
  const fall = k < DROP[0] ? 0 : FALL * (k - DROP[0]) ** 2;
  return {
    top: FROM * (1 - out(1 + k / ENTER_FOR)) - give + lift - fall,
    wide: 1 + (GROW - 1) * within((k - RISE[0]) / (RISE[1] - RISE[0])),
    leanX:
      TIP_TO * within((k - TIP[0]) / (TIP[1] - TIP[0])) +
      DROP_TURN * within((k - DROP[0]) / (DROP[1] - DROP[0])),
    leanZ: LEAN_IN * (1 - within((k + ENTER_FOR) / (STRAIGHT + ENTER_FOR))),
  };
}

const chance = seeded(200514165); // the paper's
const between = ([low, high]) => low + (high - low) * chance();
// The shaft's lines, and where each spark is: it sets out at its line's `start` and runs so that its
// speed grows with its run — a star lands at `share` of the way as the spark passes there.
const lines = Array.from({ length: LINES }, (_, i) => {
  const th = (i / LINES) * Math.PI * 2;
  return {
    cos: Math.cos(th),
    sin: Math.sin(th),
    start: WALL_AT + WALL_SPREAD * chance(),
    for: between(WALL_FOR),
  };
});
const tipAt = (line, k) => LENGTH * clamp((k - line.start) / line.for) ** 2;
const onWall = (line, share) => {
  const r = RADIUS * (1 + (FLARE - 1) * share);
  return [r * line.cos, -LENGTH * share, r * line.sin];
};
const onRing = (j, part) => {
  const th = part * Math.PI * 2;
  return [RADIUS * Math.cos(th), -j * PITCH, RADIUS * Math.sin(th)];
};
const seats = lines.flatMap((line) =>
  WALL_SEATS.map((share) => ({
    at: onWall(line, share),
    arrive: line.start + line.for * Math.sqrt(share),
  })),
);
for (let j = 1; j <= FED_RINGS; j++)
  for (let n = 0; n < RING_FEED; n++)
    seats.push({
      at: onRing(j, (n + 0.5) / RING_FEED),
      arrive: born[j - 1] + (TRACE * (n + 0.5)) / RING_FEED,
    });
for (let n = 0; n < CROWN_FEED; n++)
  seats.push({ at: onRing(0, n / CROWN_FEED), arrive: mix(CROWN[0], CROWN[1], n / CROWN_FEED) });
// A star: where it hangs in the air about the column, how it reads, how it breathes, and — for one
// with a seat — when it leaves and lands.
const ROOM = [
  [-1250, 1250],
  [-2400, 2200],
  [-800, 800],
]; // px of the station's frame
const SIZE = [1.4, 2.6];
const ALPHA = [0.16, 0.45];
const RATE = [0.55, 1.7];
const star = (from) => ({
  from,
  size: between(SIZE),
  alpha: between(ALPHA),
  rate: between(RATE),
  phase: chance(),
});
const feed = seats.map((seat) => {
  const forFrames = between(TRAVEL);
  return {
    ...star(ROOM.map(between)),
    seat: seat.at,
    arrive: seat.arrive,
    leave: seat.arrive - forFrames,
    for: forFrames,
  };
});
const air = Array.from({ length: AIR }, () => star(ROOM.map(between)));

export function makeColumn(THREE) {
  const px = (n) => n * PIXEL;
  const object = new THREE.Group();
  const column = new THREE.Group();
  object.add(column);
  const inks = inksOf(THREE);
  const ink = (opacity, extra = {}) =>
    new THREE.LineBasicMaterial({
      color: PALETTE.paper,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      ...extra,
    });
  // The curve's tangent at the station, in the device's own frame — the column's axis — read once the
  // mount has set the device's facing.
  const curve = makeCurve(THREE);
  const node = NODES.find((n) => n.id === "s07");
  const UP = new THREE.Vector3(0, 1, 0);
  const X = new THREE.Vector3(1, 0, 0);
  const Z = new THREE.Vector3(0, 0, 1);
  const axis = new THREE.Vector3(0, 1, 0);
  const onCurve = new THREE.Quaternion();
  const turn = new THREE.Quaternion();
  const wide = new THREE.Vector3();
  let sleeved = false;

  // The wall: every line from the open ring down to its spark, flaring toward the foot, hot where it
  // is being laid and cool at the ring; the near half and the far half one geometry, told by their ink.
  const wallPlace = new Float32Array(LINES * 6);
  const wallLight = new Float32Array(LINES * 6);
  const wall = new THREE.LineSegments(
    new THREE.BufferGeometry()
      .setAttribute(
        "position",
        new THREE.BufferAttribute(wallPlace, 3).setUsage(THREE.DynamicDrawUsage),
      )
      .setAttribute(
        "color",
        new THREE.BufferAttribute(wallLight, 3).setUsage(THREE.DynamicDrawUsage),
      ),
    ink(1, { vertexColors: true }),
  );
  wall.frustumCulled = false;
  wall.renderOrder = 1;
  column.add(wall);

  // A hoop round the column at a height. The open ring is the crown: a line closed on itself, drawn
  // round by its spark through the entry.
  const hoop = (radius, y) =>
    Array.from({ length: SIDES + 1 }, (_, i) => {
      const th = (i / SIDES) * Math.PI * 2;
      return [radius * Math.cos(th), y, radius * Math.sin(th)];
    }).flat();
  const open = new THREE.Line(
    new THREE.BufferGeometry().setAttribute(
      "position",
      new THREE.Float32BufferAttribute(hoop(RADIUS, 0).map(px), 3),
    ),
    ink(0.9),
  );
  open.frustumCulled = false;
  open.renderOrder = 4;
  column.add(open);

  // The rings under it: faint hoops a pitch apart, each traced round in its turn and staying lit —
  // the stack gathering as the column climbs. One geometry; a ring's light is its vertices' colour.
  const ringPlace = [];
  for (let j = 1; j < RINGS; j++)
    for (let i = 0; i < SIDES; i++)
      ringPlace.push(...onRing(j, i / SIDES), ...onRing(j, (i + 1) / SIDES));
  const ringLight = new Float32Array((RINGS - 1) * SIDES * 2 * 3);
  const rings = new THREE.LineSegments(
    new THREE.BufferGeometry()
      .setAttribute("position", new THREE.Float32BufferAttribute(ringPlace.map(px), 3))
      .setAttribute("color", new THREE.BufferAttribute(ringLight, 3)),
    ink(1, { vertexColors: true }),
  );
  rings.frustumCulled = false;
  rings.renderOrder = 2;
  column.add(rings);

  // The stars hang under everything; what returns is in flight over the column; its sparks and the
  // takings' flares are light, last.
  const THINGS = feed.length + air.length;
  const stars = makeSprites(THREE, inks, THINGS, THREE.NormalBlending, 0);
  const flies = makeSprites(THREE, inks, 3 * THINGS, THREE.AdditiveBlending, 3);
  const sparks = makeSprites(THREE, inks, LINES + RINGS + 1 + FLARES, THREE.AdditiveBlending, 5);
  object.add(stars.mesh, flies.mesh, sparks.mesh);

  // The column's frame in the device's at window frame k: its ring `top` px along the axis, turned off
  // the axis and widened. Through the entry it rides where the head is off its park (`ride`).
  function frameAt(k, ride) {
    const s = state(k);
    const at = axis.clone().multiplyScalar(px(s.top));
    if (ride) at.add(ride.clone().applyQuaternion(object.quaternion.clone().invert()));
    const facing = onCurve
      .clone()
      .premultiply(turn.setFromAxisAngle(Z, s.leanZ))
      .premultiply(turn.setFromAxisAngle(X, s.leanX));
    return new THREE.Matrix4().compose(at, facing, wide.set(s.wide, 1, s.wide));
  }
  // The column's own slide between two frames, in station px a frame: the farthest of its ring, its
  // middle and its foot.
  function slide(a, b) {
    const p = new THREE.Vector3();
    const q = new THREE.Vector3();
    return (
      Math.max(
        ...[0, 700, 1400].map((down) => {
          const r = RADIUS * (1 + ((FLARE - 1) * down) / LENGTH);
          return p
            .set(px(r), px(-down), 0)
            .applyMatrix4(a)
            .distanceTo(q.set(px(r), px(-down), 0).applyMatrix4(b));
        }),
      ) / PIXEL
    );
  }
  const place = new THREE.Vector3();

  // `since` is frames after the arrival pulse, continuous in the instant; the window-local frame k is
  // `since` itself: the pulse is k0. `ride` is where the head is off its park in the world, zero from
  // the pulse: through the dash the column stands at its head.
  function play(since, ride) {
    const k = since;
    object.visible = k > SHOW[0] && k < SHOW[1];
    if (!object.visible) return;
    if (!sleeved) {
      // The tangent as the picture sees it: its lean across the depth is left out, so the ring opens
      // as the camera's height says it and no flatter.
      axis
        .copy(curve.tangentAt(paramOf(node)))
        .applyQuaternion(object.quaternion.clone().invert())
        .setZ(0)
        .normalize();
      onCurve.setFromUnitVectors(UP, axis);
      sleeved = true;
    }
    const frame = frameAt(k, ride);
    frame.decompose(column.position, column.quaternion, column.scale);
    const on = (p) => place.set(px(p[0]), px(p[1]), px(p[2])).applyMatrix4(frame);
    sparks.clear();

    // The wall: a line stands from the ring to where its spark has got, and is nothing before its
    // spark sets out. A spark's end is hot, and cools once the spark has gone down.
    lines.forEach((line, i) => {
      const v = i * 6;
      const share = tipAt(line, k) / LENGTH;
      const cool = line.sin >= 0 ? NEAR : FAR;
      const hot = share === 1 ? 1 - within((k - line.start - line.for) / COOL) : 1;
      const lit = k < line.start ? 0 : cool;
      wallPlace.set([RADIUS * line.cos, 0, RADIUS * line.sin].map(px), v);
      wallPlace.set(onWall(line, share).map(px), v + 3);
      wallLight.set([lit, lit, lit], v);
      wallLight.fill(lit * (1 + HOT * hot), v + 3, v + 6);
      if (lit && hot > 0) {
        const head = on(onWall(line, share));
        const back = on(onWall(line, tipAt(line, k - 0.5) / LENGTH));
        sparks.streak(i, head.toArray(), back.toArray(), 1.6, 0.85 * hot, PAPER);
      }
    });
    wall.geometry.attributes.position.needsUpdate = true;
    wall.geometry.attributes.color.needsUpdate = true;

    // The crown and the rings, each drawn round by its spark. A ring streams past faster than its pitch
    // a frame while the column shoots: its light spreads over the run and thins, so it blurs and does
    // not step.
    const streaming = clamp(slide(frame, frameAt(k - 1, ride)) / PITCH);
    const crown = within((k - CROWN[0]) / (CROWN[1] - CROWN[0]));
    open.geometry.setDrawRange(0, Math.max(2, Math.round(crown * SIDES) + 1));
    if (crown > 0 && crown < 1)
      sparks.put(LINES + RINGS, on(onRing(0, crown)).toArray(), 3.5, 0.9, PAPER);
    for (let j = 1; j < RINGS; j++) {
      const traced = within((k - born[j - 1]) / TRACE);
      const light = 1 / (1 + 2 * streaming);
      for (let i = 0; i < SIDES; i++) {
        const v = ((j - 1) * SIDES + i) * 6;
        ringLight.fill((i + 0.5) / SIDES <= traced ? light : 0, v, v + 6);
      }
      if (traced > 0 && traced < 1)
        sparks.put(LINES + j - 1, on(onRing(j, traced)).toArray(), 3.5, 0.9, PAPER);
    }
    rings.geometry.attributes.color.needsUpdate = true;

    // The air: a star of it hangs until the column's build reaches its seat, returns to it — the
    // faster the nearer it comes — and flares as it is taken. The column comes into its window as sky,
    // a breath at a time, and goes as it came.
    stars.clear();
    flies.clear();
    const sky = within((k - SHOW[0]) / 2) * (1 - within((k - (SHOW[1] - 6)) / 6));
    const hung = (j, m) =>
      stars.put(j, m.from, m.size, m.alpha * sky * (0.35 + 0.65 * breathOf(m, k)), MOTE);
    feed.forEach((m, j) => {
      const u = (k - m.leave) / m.for;
      if (u < 0) {
        hung(j, m);
        return;
      }
      const seat = on(m.seat);
      if (u < 1) {
        const at = m.from.map((c, i) => mix(c, seat.getComponent(i), u ** 3));
        const back = m.from.map((c, i) =>
          mix(c, seat.getComponent(i), clamp(u - 0.3 / m.for) ** 3),
        );
        // A star in flight is a comet: the streak it has left, its head alight and a glow about it.
        const light = mix(m.alpha, 0.95, u * u) * sky;
        flies.streak(j, at, tailOf(at, back, TAIL), 2, light, PAPER);
        flies.put(THINGS + j, at, 3.2, light, PAPER);
        flies.put(2 * THINGS + j, at, 9, light * 0.22, PAPER);
      } else if (k < m.arrive + FLARE_FOR) {
        const age = (k - m.arrive) / FLARE_FOR;
        sparks.put(
          LINES + RINGS + 1 + (j % FLARES),
          seat.toArray(),
          2 + 6 * (1 - age),
          0.9 * (1 - age),
          PAPER,
        );
      }
    });
    air.forEach((m, a) => hung(feed.length + a, m));
    stars.sync();
    flies.sync();
    sparks.sync();
  }

  play(-100, null);
  return {
    object,
    park: new THREE.Vector3(),
    play,
    // A device that travels under a still camera names its slide in station px a frame.
    speed: (since) =>
      since <= SHOW[0] || since >= SHOW[1]
        ? 0
        : slide(frameAt(since, null), frameAt(since - 1, null)),
    sharp: new THREE.Vector3(0, px(-PITCH / 2), 0),
  };
}
