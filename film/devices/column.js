// Slot 7 · GPT-3 — a hollow column of fine lines, its open ring riding its head (stage4/T3.1–T3.3,
// fourth design). Authored in the station's frame (systems/camera.js): x across the picture, y up it,
// z toward the camera, the origin at the head's park; a length is in pixels of the film at the
// station's depth.
//
// Its verb is *scale*, and the camera is still for it, as the reference's is: the column and its head
// do the travelling. It rises from below the frame leaning, in with the head on its dash, and lands on
// the arrival pulse with the head in its open ring, giving under it. It stands, a little over to the
// right, its rings lighting down it, each sooner than the last — the cadence closes on a square root —
// and then it shoots: the head climbs from the ring to the top of the picture and the column grows
// after it, wider as it rises, until its open ring stands under the HUD and the shaft is too long to
// hold in one picture. It leans over the camera — the ring opens, and the far wall is seen through
// the near — and drops out of the bottom. Bright wire on black and nothing solid. Every state is a
// function of the instant.
import { PIXEL, kick } from "/film/systems/camera.js";
import { PALETTE } from "/film/systems/tokens.js";

// The shaft.
const RADIUS = 230; // px: the column's where it lands, its open ring at the top
const GROW = 1.3; // how much wider it stands once it has risen: it scales as it climbs, as the reference's does
const FLARE = 1.35; // its foot is this much wider than its ring: a shaft that widens as it goes down
const LINES = 84; // fine lines round it, the half toward the camera brighter than the half behind
const NEAR = 0.34;
const FAR = 0.13;
const LENGTH = 2600; // px: past the bottom of the frame at every lean
const RINGS = 24; // rings stacked down it, one a pitch, the top one the open ring
const PITCH = 110;
const RING_INK = 0.2;
const RING_SIDES = 48;
const AXIS_X = 30; // the column's axis, a little right of the head's park: the beam's line crosses its foot, as the reference's does
const LEAN = (8 * Math.PI) / 180; // its standing lean in the picture, the top to the right, as the reference's

// The beats, window frames k (k0 = the arrival pulse).
const SHOW = [-12, 84]; // `since` between which the column is in the world
const ENTER_FOR = 8; // frames before the pulse over which its ring rises from below the frame to its head
const FROM = -1000; // px below the head when it enters: off the frame
const LEAN_IN = (20 * Math.PI) / 180; // its lean in the picture as it enters
const STRAIGHT = 4; // the frame by which it stands at its leaning rest
const GIVE = 60; // px its ring sinks under the head's landing
const GIVE_FOR = 8; // frames
const FIRST = 10; // the first ring under the open one lights
const LAST = 52; // and the last: they go on gathering through most of the hold
const RISE = [10, 24]; // the column rises over these frames, and widens
const CLIMB = 600; // px: its open ring to under the HUD
const TIP = [56, 70]; // it leans over the camera
const TIP_TO = (34 * Math.PI) / 180;
const DROP = [70, 82]; // and drops
const FALL = 30; // px a frame squared: its speed grows every frame
const DROP_TURN = (21 * Math.PI) / 180; // how much further it tips as it drops

const clamp = (v) => Math.min(Math.max(v, 0), 1);
const within = (p) => {
  const q = clamp(p);
  return q * q * (3 - 2 * q);
};
const out = (p) => 1 - (1 - clamp(p)) ** 3;

// The rings' births: each next one sooner, so the stacking gathers speed.
const born = Array.from(
  { length: RINGS - 1 },
  (_, j) => FIRST + (LAST - FIRST) * Math.sqrt(j / (RINGS - 2)),
);

// The column's state at window frame k: where its open ring stands, how wide, and how it leans. The
// entry is a cubic-out into the pulse; the give under the head eases out; the rise is a kick; the drop
// accelerates from rest.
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
    leanZ: LEAN_IN + (LEAN - LEAN_IN) * within((k + ENTER_FOR) / (STRAIGHT + ENTER_FOR)),
  };
}

export function makeColumn(THREE) {
  const px = (n) => n * PIXEL;
  const object = new THREE.Group();
  const column = new THREE.Group();
  object.add(column);
  const ink = (opacity, extra = {}) =>
    new THREE.LineBasicMaterial({
      color: PALETTE.paper,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      ...extra,
    });

  // The wall: every line from the open ring down the column's length, flaring to the foot, the near
  // half and the far half each one geometry, so the shaft has depth without a surface.
  const wall = (near) => {
    const place = Array.from({ length: LINES }, (_, i) => {
      const th = (i / LINES) * Math.PI * 2;
      if (Math.sin(th) >= 0 !== near) return [];
      return [
        RADIUS * Math.cos(th),
        0,
        RADIUS * Math.sin(th),
        RADIUS * FLARE * Math.cos(th),
        -LENGTH,
        RADIUS * FLARE * Math.sin(th),
      ];
    }).flat();
    const mesh = new THREE.LineSegments(
      new THREE.BufferGeometry().setAttribute(
        "position",
        new THREE.Float32BufferAttribute(place.map(px), 3),
      ),
      ink(near ? NEAR : FAR),
    );
    mesh.frustumCulled = false;
    mesh.renderOrder = 1;
    column.add(mesh);
  };
  wall(true);
  wall(false);

  // A hoop round the column at a height: the open ring is the crown, the one bright hoop.
  const hoop = (radius, y) =>
    Array.from({ length: RING_SIDES }, (_, i) => {
      const th = (i / RING_SIDES) * Math.PI * 2;
      return [radius * Math.cos(th), y, radius * Math.sin(th)];
    }).flat();
  const open = new THREE.LineLoop(
    new THREE.BufferGeometry().setAttribute(
      "position",
      new THREE.Float32BufferAttribute(hoop(RADIUS, 0).map(px), 3),
    ),
    ink(0.9),
  );
  open.frustumCulled = false;
  open.renderOrder = 5;
  column.add(open);

  // The rings under it: faint hoops a pitch apart, each lighting in its turn and staying lit — the
  // stack gathering as the column climbs. One geometry; a ring's light is its vertices' colour.
  const ringPlace = [];
  for (let j = 1; j < RINGS; j++)
    for (let i = 0; i < RING_SIDES; i++) {
      const a = (i / RING_SIDES) * Math.PI * 2;
      const b = ((i + 1) / RING_SIDES) * Math.PI * 2;
      ringPlace.push(
        RADIUS * Math.cos(a),
        -j * PITCH,
        RADIUS * Math.sin(a),
        RADIUS * Math.cos(b),
        -j * PITCH,
        RADIUS * Math.sin(b),
      );
    }
  const ringLight = new Float32Array((RINGS - 1) * RING_SIDES * 2 * 3);
  const rings = new THREE.LineSegments(
    new THREE.BufferGeometry()
      .setAttribute("position", new THREE.Float32BufferAttribute(ringPlace.map(px), 3))
      .setAttribute("color", new THREE.BufferAttribute(ringLight, 3)),
    ink(RING_INK, { vertexColors: true }),
  );
  rings.frustumCulled = false;
  rings.renderOrder = 2;
  column.add(rings);

  // The column's own slide at an instant, in station px a frame: the farthest of its ring, its middle
  // and its foot. A point `down` it is the top turned by the lean and carried down.
  const pointAt = (s, down) =>
    new THREE.Vector3(AXIS_X, s.top, 0).add(
      new THREE.Vector3(0, down, 0).applyEuler(new THREE.Euler(s.leanX, 0, s.leanZ)),
    );
  function speed(since) {
    if (since <= SHOW[0] || since >= SHOW[1]) return 0;
    const a = state(since);
    const b = state(since - 1);
    return Math.max(
      ...[0, 700, 1400].map((down) => pointAt(a, down).distanceTo(pointAt(b, down)) / PIXEL),
    );
  }

  // `since` is frames after the arrival pulse, continuous in the instant; the window-local frame k is
  // `since` itself: the pulse is k0. `ride` is where the head is off its park in the world, zero from
  // the pulse: through the dash the column stands at its head.
  function play(since, ride) {
    const k = since;
    object.visible = k > SHOW[0] && k < SHOW[1];
    if (!object.visible) return;
    const { top, wide, leanX, leanZ } = state(k);
    column.position.set(px(AXIS_X), px(top), 0);
    if (ride) column.position.add(ride.clone().applyQuaternion(object.quaternion.clone().invert()));
    column.rotation.set(leanX, 0, leanZ);
    column.scale.set(wide, 1, wide);

    // A ring streams past faster than its pitch a frame while the column shoots: its light spreads
    // over the run and thins, so it blurs and does not step.
    const streaming = clamp(speed(k) / PITCH);
    for (let j = 1; j < RINGS; j++) {
      const lit = (k < born[j - 1] ? 0 : within((k - born[j - 1]) / 3)) / (1 + 2 * streaming);
      ringLight.fill(lit, (j - 1) * RING_SIDES * 6, j * RING_SIDES * 6);
    }
    rings.geometry.attributes.color.needsUpdate = true;
  }

  play(-100);
  return {
    object,
    park: new THREE.Vector3(),
    play,
    speed,
    sharp: new THREE.Vector3(px(AXIS_X), px(-PITCH / 2), 0),
  };
}
