// Slot 7 · GPT-3 — the horn: a dark tube, narrow at its mouth, that its head rises out of and that
// falls away after it (stage4/T3.1–T3.3, sixth design). Authored in the device's frame
// (systems/camera.js · deviceFrame): the world's axes at the head's park — x the curve's run, y up, z
// toward the viewer; a length is in pixels of the film at the park's depth.
//
// The reference's pipe, read at its own size (stage4/C47), is not a cage of lines but a solid, dark
// tube with a light rim and a coil of rings inside its mouth, turned to face the camera and widening
// to the frame's foot. Its head rises in the mouth and leaves off the top of the picture; the tube
// hangs a moment and drops. It stands here as that: a cone whose axis is the curve's tangent as the
// picture sees it (K22), leaned out of the picture toward the viewer so its mouth opens as the
// reference's does. Its ring rides in with the head, drawn round by the stars that return to it, and
// closes on the pulse. The head takes off, and the body pours out behind it, woven out of the stars
// about it — each lands as the front reaches its place and flares, the front faster the farther it
// has gone — while stars stream up its wall. Its mouth stops under the HUD and hangs open; then the
// horn falls out of the bottom. Every state is a function of the instant.
import { NODES } from "/film/timing.js";
import { PIXEL } from "/film/systems/camera.js";
import { makeCurve, paramOf } from "/film/systems/curve.js";
import {
  MOTE,
  PAPER,
  breathOf,
  inksOf,
  makeSprites,
  seeded,
  tailOf,
} from "/film/systems/sprites.js";

// The horn, in its own frame: y up its axis, the mouth's plane through y 0, the body below it.
const RADIUS = 225; // px: the mouth's, once it has risen
const FOOT = 3.65; // the foot's radius is this many mouths: the reference's tube widens to the frame's foot
const LENGTH = 4900; // px: the mouth to the foot, the foot just past the frame's bottom where it hangs
const LIP = 12; // px: the light band at the mouth's edge
const INSIDE = 260; // px of the inside drawn: all that is seen through the mouth
const COILS = 9; // fine rings inside the mouth, a pitch apart
const COIL_PITCH = 8;
const SIDES = 96;
const SLOPE = ((FOOT - 1) * RADIUS) / LENGTH;
const radius = (y) => RADIUS + SLOPE * -y;
const wall = (th, y) => [radius(y) * Math.cos(th), y, radius(y) * Math.sin(th)];

// Which way the still camera of the hold looks, in this frame, read from the rig; the horn leans
// toward the viewer square out of the picture, so its lean in the picture is the tangent's own.
// stages/stage4/snapshots/sleeve.mjs holds it to the rig.
const VIEW = [0.2745, -0.1077, -0.9555];

// The beats, window frames k (k0 = the arrival pulse).
const SHOW = [-17, 44]; // `since` between which the horn is in the world: its window's first frame to after the fall
const CROWN = [-12, -4]; // its ring is drawn round over these frames before the pulse
const RISE = [2, 10]; // the head takes off at k2 (the table's climb, f626) and the mouth rises with it…
const STOP = [32, 487, 0]; // px: …to here, its centre (650, 840) on the film, its rim clear under the HUD
const SMALL = 0.5; // the mouth's size against its own as it lands
const PITCH = [25, 48]; // degrees off the picture's up: how far the mouth is turned to the viewer as it lands and as it hangs
const OPEN = 4; // degrees more it opens through the hang
const HANG = [12, 32]; // the hang: mouth open, the head gone
const DROP = [32, 42]; // and the fall
const DROP_PITCH = 36; // degrees: it turns back as it drops, as the reference's does
const FALL = 1900; // px the mouth falls, out of the bottom
const BUILD = [2, 20]; // the front runs the body's length over these frames

// The build's feed (stage4/C46): to a point of the horn a star returns from the air, landing as the
// front reaches that point and flaring as it is taken. `STREAM` stars ride the wall upward.
const FED_WALL = 640;
const FED_RIM = 72;
const FED_COIL = 72;
const AIR = 110; // stars of the air the horn does not take
const TRAVEL = [7, 12]; // frames a star takes to return, by its seed
const FLARES = 64; // the takings drawn at once
const FLARE_FOR = 2;
const TAIL = 40; // px: the longest streak a star in flight draws
const FRONT = 40; // lights round the front as it runs
const STREAM = 1100;
const SPAN = 0.9 * LENGTH; // px of the wall they ride
const STREAM_SPEED = [40, 90]; // px a frame, in the horn's own frame
const STREAM_LONG = [24, 70]; // px
const STREAM_ALPHA = [0.7, 1];
const NUDGE = 6; // px toward the viewer: a light set on the wall stands clear of it

const degree = Math.PI / 180;
const clamp = (v) => Math.min(Math.max(v, 0), 1);
const within = (p) => {
  const q = clamp(p);
  return q * q * (3 - 2 * q);
};
const mix = (a, b, u) => a + (b - a) * u;
const fract = (v) => v - Math.floor(v);

// The horn's state at window frame k: how far its mouth has risen, how far it is turned to the
// viewer, how far it has fallen, and how much of it stands. The rise keeps pace with the head and
// eases to a stop; the fall starts from rest; the front gathers speed.
function state(k) {
  const rise = within((k - RISE[0]) / (RISE[1] - RISE[0]));
  const drop = clamp((k - DROP[0]) / (DROP[1] - DROP[0]));
  return {
    rise,
    fall: FALL * drop * drop, // from rest, faster every frame to the last
    pitch:
      (PITCH[0] +
        (PITCH[1] - PITCH[0]) * rise +
        OPEN * within((k - HANG[0]) / (HANG[1] - HANG[0]))) *
        degree -
      (PITCH[1] + OPEN - DROP_PITCH) * degree * within(drop),
    wide: SMALL + (1 - SMALL) * rise,
    built:
      k < BUILD[0]
        ? LIP
        : Math.max(LIP, LENGTH * clamp((k - BUILD[0]) / (BUILD[1] - BUILD[0])) ** 2),
    crown: k < CROWN[0] ? 0.001 : within((k - CROWN[0]) / (CROWN[1] - CROWN[0])),
  };
}

const chance = seeded(200514165); // the paper's
const between = ([low, high]) => low + (high - low) * chance();
const seats = Array.from({ length: FED_WALL }, () => {
  const share = chance() ** 1.5; // more near the mouth, where the picture is the larger
  return {
    at: wall(chance() * Math.PI * 2, -LENGTH * share),
    arrive: mix(...BUILD, Math.sqrt(share)) + 0.5 * chance(),
  };
});
for (let n = 0; n < FED_RIM; n++)
  seats.push({
    at: wall(((n + 0.5) / FED_RIM) * Math.PI * 2, 0),
    arrive: mix(...CROWN, (n + 0.5) / FED_RIM),
  });
for (let n = 0; n < FED_COIL; n++) {
  const th = chance() * Math.PI * 2;
  const y = -(LIP + 12 + chance() * COILS * COIL_PITCH);
  const r = radius(y) - LIP + 1;
  seats.push({ at: [r * Math.cos(th), y, r * Math.sin(th)], arrive: BUILD[0] + 1 + 3 * chance() });
}
// A star: where it hangs in the air about the horn, how it reads, how it breathes, and — for one
// with a seat — when it leaves and lands.
const ROOM = [
  [-1250, 1250],
  [-2400, 2200],
  [-800, 800],
]; // px of the device's frame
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
const streamers = Array.from({ length: STREAM }, () => ({
  th: chance() * Math.PI * 2,
  phase: chance(),
  speed: between(STREAM_SPEED),
  long: between(STREAM_LONG),
  alpha: between(STREAM_ALPHA),
}));

const VERTEX = `
  attribute float part;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vOwn;
  varying float vPart;
  varying float vTurn;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vView = -(modelViewMatrix * vec4(position, 1.0)).xyz;
    vOwn = position;
    vPart = part;
    vTurn = fract(atan(position.z, position.x) / 6.2831853 + 1.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;
const FRAGMENT = `
  uniform float built;
  uniform float crown;
  uniform float px;
  uniform vec3 paper;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vOwn;
  varying float vPart;
  varying float vTurn;
  void main() {
    // The ring is drawn round once, and the body stands no farther down than the front has got.
    if (vTurn > crown || -vOwn.y / px > built) discard;
    float facing = abs(dot(normalize(vNormal), normalize(vView)));
    float light;
    // The wall is dark and a little lighter where it faces the camera, with a thin light at its edge;
    // the mouth's edge is light; the inside is near black; the coil inside is grey.
    if (vPart < 0.5) light = 0.005 + 0.018 * pow(facing, 1.6) + 0.006 * pow(1.0 - facing, 8.0);
    else if (vPart < 1.5) light = 0.2 + 0.12 * facing;
    else if (vPart < 2.5) light = 0.0012 + 0.004 * pow(facing, 3.0);
    else light = 0.035 + 0.04 * pow(facing, 3.0);
    gl_FragColor = vec4(paper * light, 1.0);
    #include <colorspace_fragment>
  }`;

// The horn's surface in its own frame: rings of place, normal and part, each band two rings joined
// round. `part` is what the shader lights: 0 the wall, 1 the mouth's edge, 2 the inside, 3 the coil;
// a ring's normals face out of the wall, into it, or up the flat edge.
function hornGeometry(THREE) {
  const ring = (r, y, part, kind) => {
    const out = [];
    for (let i = 0; i <= SIDES; i++) {
      const th = (i / SIDES) * Math.PI * 2;
      const c = Math.cos(th);
      const s = Math.sin(th);
      const n = kind === 0 ? [0, 1, 0] : [c * kind, SLOPE * kind, s * kind];
      const m = Math.hypot(...n);
      out.push([r * c * PIXEL, y * PIXEL, r * s * PIXEL, ...n.map((v) => v / m), part]);
    }
    return out;
  };
  const skin = (y, part, kind = 1) => ring(radius(y), y, part, kind);
  const joined = (...rings) => rings.slice(1).map((b, i) => [rings[i], b]);
  const lining = (r, y, part) => ring(r, y, part, -1);
  const bands = [
    ...joined(skin(0, 1), skin(-LIP, 1)),
    ...joined(
      skin(-LIP, 0),
      ...[0.12, 0.3, 0.55, 0.8].map((share) => skin(-LENGTH * share, 0)),
      skin(-LENGTH, 0),
    ),
    [ring(RADIUS, 0, 1, 0), ring(RADIUS - LIP, 0, 1, 0)],
    ...joined(lining(RADIUS - LIP + 1, 0, 2), lining(radius(-INSIDE) - LIP + 1, -INSIDE, 2)),
  ];
  for (let j = 0; j < COILS; j++) {
    const y = -(LIP + 12 + j * COIL_PITCH);
    bands.push([lining(radius(y) - LIP + 1, y, 3), lining(radius(y - 3) - LIP + 1, y - 3, 3)]);
  }
  const place = [];
  const normal = [];
  const part = [];
  const index = [];
  for (const [a, b] of bands) {
    const v = place.length / 3;
    for (const p of [...a, ...b]) {
      place.push(p[0], p[1], p[2]);
      normal.push(p[3], p[4], p[5]);
      part.push(p[6]);
    }
    for (let i = 0; i < SIDES; i++) {
      const l = v + i;
      const r = v + SIDES + 1 + i;
      index.push(l, r, l + 1, r, r + 1, l + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(place, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
  geometry.setAttribute("part", new THREE.Float32BufferAttribute(part, 1));
  geometry.setIndex(index);
  return geometry;
}

export function makeColumn(THREE) {
  const object = new THREE.Group();
  const inks = inksOf(THREE);
  const node = NODES.find((n) => n.id === "s07");
  const curve = makeCurve(THREE);
  const UP = new THREE.Vector3(0, 1, 0);
  const outward = new THREE.Vector3(...VIEW).negate(); // toward the viewer
  const down = new THREE.Vector3(...VIEW).cross(UP).multiplyScalar(-0.07).sub(UP).normalize(); // the fall: down the picture, a little to the left
  const along = new THREE.Vector3();
  const axis = new THREE.Vector3();
  const place = new THREE.Vector3();
  let sleeved = false;

  const material = new THREE.ShaderMaterial({
    uniforms: {
      built: { value: LIP },
      crown: { value: 0.001 },
      px: { value: PIXEL },
      paper: inks.paper,
    },
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
    side: THREE.DoubleSide,
  });
  const horn = new THREE.Mesh(hornGeometry(THREE), material);
  horn.frustumCulled = false;
  object.add(horn);

  // Every light of the horn is read against its body: what hangs behind it is hidden, as a solid
  // thing's is. The air hangs under all; the stream rides the wall; what returns is in flight over it;
  // the takings' flares and the front's lights are last.
  const THINGS = feed.length + air.length;
  const stars = makeSprites(THREE, inks, THINGS, THREE.NormalBlending, 0, true);
  const stream = makeSprites(THREE, inks, STREAM, THREE.AdditiveBlending, 2, true);
  const flies = makeSprites(THREE, inks, 3 * THINGS, THREE.AdditiveBlending, 3, true);
  const sparks = makeSprites(THREE, inks, FLARES + FRONT, THREE.AdditiveBlending, 5, true);
  object.add(stars.mesh, stream.mesh, flies.mesh, sparks.mesh);

  // The mouth's centre in the device's frame: risen toward its stop, fallen from it, and — through the
  // dash before the pulse — where the head is off its park (`ride`).
  function mouth(s, ride) {
    const c = new THREE.Vector3(...STOP).multiplyScalar(s.rise).addScaledVector(down, s.fall);
    if (ride)
      c.add(ride.clone().applyQuaternion(object.quaternion.clone().invert()).divideScalar(PIXEL));
    return c;
  }

  // `since` is frames after the arrival pulse, continuous in the instant; the window-local frame k is
  // `since` itself: the pulse is k0.
  function play(since, ride) {
    const k = since;
    object.visible = k > SHOW[0] && k < SHOW[1];
    if (!object.visible) return;
    if (!sleeved) {
      // The curve's tangent at the station as the picture sees it: the horn's lean, its depth along
      // the view left out.
      along
        .copy(curve.tangentAt(paramOf(node)))
        .applyQuaternion(object.quaternion.clone().invert());
      along.addScaledVector(new THREE.Vector3(...VIEW), -along.dot(new THREE.Vector3(...VIEW)));
      along.normalize();
      sleeved = true;
    }
    const s = state(k);
    const c = mouth(s, ride);
    // The mouth is turned to the viewer by its pitch: the axis leaves the picture's up, square out of
    // the picture.
    axis
      .copy(along)
      .multiplyScalar(Math.cos(s.pitch))
      .addScaledVector(outward, Math.sin(s.pitch))
      .normalize();
    horn.position.copy(c).multiplyScalar(PIXEL);
    horn.quaternion.setFromUnitVectors(UP, axis);
    horn.scale.setScalar(s.wide);
    horn.updateMatrix();
    material.uniforms.built.value = s.built;
    material.uniforms.crown.value = s.crown;
    // A point of the horn's own frame in the device's, a little toward the viewer.
    const on = (p) =>
      place
        .set(p[0] * PIXEL, p[1] * PIXEL, p[2] * PIXEL)
        .applyMatrix4(horn.matrix)
        .divideScalar(PIXEL)
        .addScaledVector(outward, NUDGE)
        .toArray();

    stars.clear();
    stream.clear();
    flies.clear();
    sparks.clear();
    const sky = 1 - within((k - (DROP[1] - 6)) / 6);

    // The stream: stars ride the wall up to the mouth, each its own length of light, thinning as it
    // arrives; none where the body does not stand yet.
    streamers.forEach((m, i) => {
      const y = -SPAN * (1 - fract(m.phase + (m.speed * k) / SPAN));
      const alpha =
        m.alpha * sky * within((k - BUILD[0]) / 3) * within(-y / 60) * within((SPAN + y) / 150);
      if (alpha <= 0.01 || -y > s.built - m.long) return;
      stream.streak(i, on(wall(m.th, y)), on(wall(m.th, y - m.long)), 2.6, alpha, PAPER);
    });

    // The front, while it runs: a ring of lights where the body is being laid.
    if (s.built > LIP && s.built < LENGTH)
      for (let n = 0; n < FRONT; n++)
        sparks.put(
          FLARES + n,
          on(wall((n / FRONT) * Math.PI * 2, -s.built)),
          3.2,
          0.55 * sky,
          PAPER,
        );

    // The air: a star of it hangs until the build reaches its seat, returns to it — the faster the
    // nearer it comes — and flares as it is taken. The horn comes into its window as sky, a breath at
    // a time, and goes as it came.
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
        const p = m.from.map((c0, i) => mix(c0, seat[i], u ** 3));
        const back = m.from.map((c0, i) => mix(c0, seat[i], clamp(u - 0.3 / m.for) ** 3));
        // A star in flight is a comet: the streak it has left, its head alight and a glow about it.
        const light = mix(m.alpha, 0.95, u * u) * sky;
        flies.streak(j, p, tailOf(p, back, TAIL), 2.4, light, PAPER);
        flies.put(THINGS + j, p, 3.6, light, PAPER);
        flies.put(2 * THINGS + j, p, 11, light * 0.22, PAPER);
      } else if (k < m.arrive + FLARE_FOR) {
        const age = (k - m.arrive) / FLARE_FOR;
        sparks.put(j % FLARES, seat, 2 + 6 * (1 - age), 0.9 * (1 - age), PAPER);
      }
    });
    air.forEach((m, a) => hung(feed.length + a, m));
    stars.sync();
    stream.sync();
    flies.sync();
    sparks.sync();
  }

  play(-100, null);
  return {
    object,
    park: new THREE.Vector3(),
    play,
    // A device that travels under a still camera names its slide in station px a frame: its mouth's.
    speed: (since) => {
      if (since <= SHOW[0] || since >= SHOW[1]) return 0;
      return mouth(state(since), null).distanceTo(mouth(state(since - 1), null));
    },
    sharp: new THREE.Vector3(...STOP).multiplyScalar(PIXEL),
    flat: true,
  };
}
