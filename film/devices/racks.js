// Stage 4 · slot 9 · Aurora, 2023: the tunnel of racks the camera looks up from below (stage4/T5.1). Clauses:
// stage4/A26–A30, A35–A37. Authored in the station's frame (`systems/camera.js`): the origin on the tunnel's
// axis where the stand looks, z toward the camera along its ray; a length is in film px at the station's depth.
// Every state is a function of the instant.
import { LENS, PIXEL, STATION_AIM } from "/film/systems/camera.js";
import { FILM, NODES } from "/film/timing.js";
import { OPEN, PALETTE } from "/film/systems/tokens.js";
import { MOTE, PAPER, inksOf, makeSprites, seeded } from "/film/systems/sprites.js";

// The tunnel: courses of racks — a stave whose face is turned to the axis, lit wires along its length —
// set apart by dark channels and laid one course behind another up the axis, the seams staggered. The
// camera stands on the axis through the hold, under the curve and looking up it, so no stave comes nearer
// than the frame's edge: the flight is the courses streaming out of the dark far end and past the lens,
// and the far end is never reached (A26, A28, A36).
const RADIUS = 1300; // px from the axis to a stave's face
const STAVES = 40; // round one course
const WIDTH = ((2 * Math.PI * RADIUS) / STAVES) * 0.74; // a stave across; the rest of its share is the channel
const PITCH = 1105; // px from one course to the next
const LENGTH = 975; // a stave along the axis; the rest of the pitch is the dark joint
const DEPTH = 120; // a stave's thickness into the wall; the dark behind the channels is further in
const CHANNEL = 520; // px from a face to the dark behind it
const COURSES = 16; // on the conveyor: its span reaches behind the camera at the widest stand
const FAR = -5400; // px: the far end, where a course is born unseen and comes in over RIM
const RIM = 900;
const SPAN = PITCH * COURSES;
const WIRES = 4; // lit wires on a stave's face
const FOCAL = FILM.height / 2 / Math.tan((LENS.fov * Math.PI) / 360); // the lens's focal length, px of the film
const CORNER = Math.hypot(FILM.width, FILM.height) / 2 + 150; // the wipe is whole once it passes the frame's corners
const WARM = 0.08; // of the staves: an amber rack
const LIT = 1.45; // of the panel's albedo: a face lands where the reference's does where the key reaches it

const NODE = NODES.find((node) => node.id === "s09");
const DOCK = NODE.change.arrive;
// The window before this one turns to vapour from the frame its slab begins to drop (devices/panel.js ·
// LEAVE, f833): the device is on the film from there (A35).
const SEND = 833 - DOCK - 2;
const SHOW = NODE.f0 - DOCK; // the window's first frame
const BORN = -12; // from here the tunnel wipes in from its far end over the dive
const WIPE_FOR = 10;
const TEAR = 104; // the tunnel is flung off from here, every stave gone by the next window's first frame; the head bolts twelve frames later
const GONE = TEAR + 10;

// The conveyor's speed, station px a frame: a step of speed eased in over its span, and held — the courses
// stream from the moment the far end is in, fastest through the dive and the recoil, settling to the
// cruise, rising through the hold, and flung at the tear. Its place is the steps' run: each a ramp and
// then the speed it has reached, carried on.
const SPEED = [
  [-12, 4, 120],
  [-12, 6, 400],
  [0, 24, -400],
  [40, 70, 80],
  [TEAR, 3, 1500],
];
const within = (p) => {
  const q = Math.min(Math.max(p, 0), 1);
  return q * q * (3 - 2 * q);
};
const runOf = (u, span) =>
  u <= 0 ? 0 : u >= span ? u - span / 2 : u ** 3 / span ** 2 - u ** 4 / (2 * span ** 3);
const flow = (k) =>
  SPEED.reduce((sum, [from, span, step]) => sum + step * runOf(k - from, span), 0);
const speed = (k) =>
  SPEED.reduce((sum, [from, span, step]) => sum + step * within((k - from) / span), 0);

// The wipe, in a shader: a thing stands only while its own ring on the film — its radius from the axis,
// px at its depth — is narrower than `wipe`, so the tunnel wipes in from its far end outward wherever the
// camera stands, on the axis or swinging under it.
const MOUTH = `
    vec3 seat = Seat;
    vMouth = length(seat.xy) * ${FOCAL.toFixed(1)} / max(eyeZ - seat.z, 1.0);`;

// The look's solid, cloned for instances: the clone takes the instance's matrix, a tint, a fade and a seed
// an instance each, and the wipe. The light is the system's; a string the system no longer carries fails
// the load rather than the picture.
const swap = (text, from, to) => {
  if (!text.includes(from))
    throw new Error(`racks: the solid's shader no longer carries "${from}"`);
  return text.replace(from, to);
};
const patched = (text, edits) => edits.reduce((out, [from, to]) => swap(out, from, to), text);

function rackMaterial(THREE, materials, wipe, eyeZ) {
  const shared = materials.solid("panel");
  const mat = shared.clone();
  mat.uniforms.head = shared.uniforms.head;
  mat.uniforms.headLight = shared.uniforms.headLight;
  mat.uniforms.wipe = wipe;
  mat.uniforms.eyeZ = eyeZ;
  mat.uniforms.px = { value: PIXEL };
  mat.uniforms.wire = { value: new THREE.Color(PALETTE.wire) };
  mat.uniforms.amber = { value: new THREE.Color(PALETTE.amber) };
  mat.vertexShader = patched(shared.vertexShader, [
    [
      "varying vec3 vView;",
      `varying vec3 vView;
    attribute float fade;
    attribute float warm;
    attribute float seed;
    uniform float eyeZ;
    uniform float px;
    varying float vFade;
    varying float vWarm;
    varying float vSeed;
    varying float vFace;
    varying float vMouth;
    varying vec2 vUv;
    varying vec3 vTint;`,
    ],
    [
      "vNormal = normalMatrix * normal;",
      `vNormal = normalize(normalMatrix * mat3(instanceMatrix) * normal);
    vFade = fade;
    vWarm = warm;
    vSeed = seed;
    vFace = normal.y < -0.5 ? -1.0 : normal.z > 0.5 ? 1.0 : 0.0;
    vUv = uv;
    vTint = vec3(1.0);
    #ifdef USE_INSTANCING_COLOR
    vTint = instanceColor;
    #endif
    ${MOUTH.replace("Seat", "instanceMatrix[3].xyz / px")}`,
    ],
    [
      "vec4 view = modelViewMatrix * vec4(position, 1.0);",
      "vec4 view = modelViewMatrix * instanceMatrix * vec4(position, 1.0);",
    ],
  ]);
  mat.fragmentShader = patched(shared.fragmentShader, [
    [
      "uniform vec3 albedo;",
      `uniform vec3 albedo;
    uniform float wipe;
    uniform vec3 wire;
    uniform vec3 amber;
    varying float vFade;
    varying float vWarm;
    varying float vSeed;
    varying float vFace;
    varying float vMouth;
    varying vec2 vUv;
    varying vec3 vTint;`,
    ],
    // The end a stave turns to the camera is an edge of the wall, not a face the key is turned to.
    ["float tone = 0.12 +", "float tone = (0.12 +"],
    ["/ 3.0;", "/ 3.0) * (vFace > 0.5 ? 0.5 : 1.0);"],
    [
      "gl_FragColor = vec4(warmed * tone + ember * pool + vec3(lobe) + warmed * edge, 1.0);",
      `float wires = 0.0;
    if (vFace < -0.5) {
      // A wire wanders a little and runs in broken lengths, each rack to its own seed.
      float lane = vUv.x * ${WIRES}.0 + 0.04 * sin(vUv.y * 37.0 + vSeed * 6.28) + 0.025 * sin(vUv.y * 91.0 + vSeed * 31.4);
      float run = step(0.3, fract(vUv.y * (2.0 + 2.0 * vSeed) + vSeed * 7.0));
      wires = smoothstep(0.085, 0.03, abs(fract(lane) - 0.5)) * run * step(0.06, vUv.y) * step(vUv.y, 0.94);
    }
    float show = vFade * smoothstep(0.0, 150.0, wipe - vMouth);
    if (show < 0.004) discard;
    gl_FragColor = vec4(
      (warmed * vTint * tone + ember * pool + vec3(lobe) + warmed * edge
        + mix(wire, amber, vWarm) * wires * 0.5 * clamp(1.5 + vView.z / 7000.0, 0.35, 1.0)) * show,
      1.0
    );`,
    ],
  ]);
  return mat;
}

// The dark behind the wall and at the far end: the void's own colour, wiped in with the courses and gone
// with them at the tear. `frame` is the world in this device's frame, so a fragment knows its own ring.
function darkMaterial(THREE, wipe, fade, eyeZ, frame) {
  return new THREE.ShaderMaterial({
    uniforms: {
      colour: { value: new THREE.Color(PALETTE.void) },
      wipe,
      fade,
      eyeZ,
      px: { value: PIXEL },
      frame,
    },
    vertexShader: `uniform mat4 frame;
      uniform float eyeZ;
      uniform float px;
      varying float vMouth;
      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        ${MOUTH.replace("Seat", "(frame * modelMatrix * vec4(position, 1.0)).xyz / px")}
      }`,
    fragmentShader: `uniform vec3 colour;
      uniform float wipe;
      uniform float fade;
      varying float vMouth;
      void main() {
        float show = fade * smoothstep(0.0, 150.0, wipe - vMouth);
        if (show < 0.004) discard;
        gl_FragColor = vec4(colour * show, show);
        #include <colorspace_fragment>
      }`,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

export function makeRacks(THREE, materials) {
  const px = (n) => n * PIXEL;
  const object = new THREE.Group();
  const world = new THREE.Group();
  object.add(world);
  const chance = seeded(2023);
  const between = ([from, to]) => from + (to - from) * chance();

  const wipe = { value: 0 };
  const fade = { value: 0 };
  const eyeZ = { value: 0 }; // the camera's z in this frame, px
  const frame = { value: new THREE.Matrix4() }; // the world in this device's frame
  // Each rack is set a little off its neighbours' line — turned, and in and out of the wall — so the
  // course is a row of machines and not a printed ring.
  const staves = Array.from({ length: COURSES * STAVES }, (_, n) => ({
    course: Math.floor(n / STAVES),
    theta: (((n % STAVES) + 0.5 * Math.floor(n / STAVES)) / STAVES) * Math.PI * 2,
    seed: chance(),
    warm: chance() < WARM ? 1 : 0,
    set: [(chance() - 0.5) * 0.07, (chance() - 0.5) * 0.07, (chance() - 0.5) * 30],
    tear: [chance(), chance(), chance()],
  }));
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const fades = new Float32Array(staves.length);
  geometry.setAttribute(
    "fade",
    new THREE.InstancedBufferAttribute(fades, 1).setUsage(THREE.DynamicDrawUsage),
  );
  for (const name of ["warm", "seed"])
    geometry.setAttribute(
      name,
      new THREE.InstancedBufferAttribute(
        Float32Array.from(staves, (s) => s[name]),
        1,
      ),
    );
  const rack = new THREE.InstancedMesh(
    geometry,
    rackMaterial(THREE, materials, wipe, eyeZ),
    staves.length,
  );
  rack.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  rack.frustumCulled = false;
  rack.renderOrder = 3;
  const tint = new THREE.Color();
  const amber = new THREE.Color(1.8, 1.41, 1.04);
  staves.forEach((s, n) => {
    tint.setRGB(LIT + 0.2 * s.seed, LIT + 0.2 * s.seed, LIT - 0.08 + 0.16 * s.seed);
    if (s.warm) tint.lerp(amber, 0.8);
    rack.setColorAt(n, tint);
  });
  world.add(rack);

  const wall = new THREE.Mesh(
    new THREE.CylinderGeometry(
      px(RADIUS + CHANNEL),
      px(RADIUS + CHANNEL),
      px(SPAN + 2200),
      64,
      1,
      true,
    ),
    darkMaterial(THREE, wipe, fade, eyeZ, frame),
  );
  wall.rotation.x = Math.PI / 2;
  wall.position.z = px(FAR - 100 + (SPAN + 2200) / 2);
  // The dark draws before the head's wake (order 0, systems/wake.js) and the curve's tube: painted
  // after them, it would cover the trail, which this slot keeps (A37).
  wall.renderOrder = -1;
  world.add(wall);
  const end = new THREE.Mesh(
    new THREE.CircleGeometry(px(RADIUS + CHANNEL + 60), 64),
    darkMaterial(THREE, wipe, fade, eyeZ, frame),
  );
  end.position.z = px(FAR - 10);
  end.renderOrder = -2;
  world.add(end);

  // The dust (A27, A37): the comet — what the window gave off, gathered to the head's lower right and kept
  // there through the flight: fine specks, dense at the heart and loose to its edge, turning slowly on
  // itself, and soft discs adrift about it; at the tear it flies past the lens. And the motes that fill
  // the tunnel and ride the conveyor: a far one a point, a near one a soft disc, a fast one a streak.
  const COMET = { at: [64, -180, -515], reach: 66, specks: 1500, discs: 16 }; // tuned to the reference's offset from the head once the glide has carried the camera
  const comet = Array.from({ length: COMET.specks }, () => {
    const u = chance();
    return {
      r: COMET.reach * u ** 3,
      phase: chance() * Math.PI * 2,
      rate: (0.3 + 0.5 * chance()) * (1.2 - 0.7 * u),
      lift: (chance() - 0.5) * 15 * (0.3 + u),
      size: 0.5 + 0.9 * chance() ** 2,
      alpha: 0.25 + 0.45 * (1 - u) * chance(),
      tw: 1.5 + 2.5 * chance(),
      ink: chance() < 0.1 ? PAPER : MOTE,
    };
  });
  const discs = Array.from({ length: COMET.discs }, () => ({
    at: [
      COMET.at[0] + (chance() - 0.3) * 700,
      COMET.at[1] + (chance() - 0.5) * 560,
      COMET.at[2] + between([-1300, 1300]),
    ],
    sway: 10 + 30 * chance(),
    drift: between([0.4, 1.1]),
    phase: chance() * Math.PI * 2,
    size: 2.2 + 4.8 * chance(),
    alpha: 0.1 + 0.16 * chance(),
  }));
  const motes = Array.from({ length: 1200 }, () => {
    const u = chance();
    const r = (RADIUS - 80) * Math.sqrt(chance());
    const a = chance() * Math.PI * 2;
    return {
      x: r * Math.cos(a),
      y: r * Math.sin(a),
      at: chance() * SPAN,
      size: 2 + 3 * u + 14 * u ** 6,
      alpha: 0.3 + 0.6 * chance(),
      tw: 1.5 + 2.5 * chance(),
    };
  });
  // The vapour (A35): the window's substance leaving it as streaks — born over the window's whole face
  // from the frame before its slab drops, rising up the window's own up faster than the slab falls,
  // thinning as they climb and gone by the head's strike; the camera drops under the curve and goes in
  // after them.
  const VAPOUR = { count: 1100, for: 17, rise: [120, 190], life: [10, 16] };
  const vapour = Array.from({ length: VAPOUR.count }, () => ({
    at: [chance(), chance()],
    born: SEND + chance() * VAPOUR.for,
    rise: between(VAPOUR.rise),
    side: between([-9, 9]),
    life: between(VAPOUR.life),
    size: 1.1 + 1.4 * chance(),
    alpha: 0.45 + 0.55 * chance(),
    ink: chance() < 0.35 ? PAPER : MOTE,
  }));
  const dust = makeSprites(
    THREE,
    inksOf(THREE),
    comet.length + discs.length + motes.length + vapour.length,
    THREE.AdditiveBlending,
    4,
  );
  world.add(dust.mesh);

  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const twist = new THREE.Quaternion();
  const pos = new THREE.Vector3();
  const scale = new THREE.Vector3();
  const AX = new THREE.Vector3(1, 0, 0);
  const AY = new THREE.Vector3(0, 1, 0);
  const AZ = new THREE.Vector3(0, 0, 1);
  const eyeAt = new THREE.Vector3();

  // The window the vapour rises from (world.html · reads): where the window's device is placed and the
  // extent of its faces, read each instant — not where that device's own exit has carried its slab, so the
  // vapour leaves the window's place as the slab drops from under it — with the window's own right and up
  // in this frame.
  const face = new THREE.Box3();
  const turn = new THREE.Matrix4();
  const placed = new THREE.Vector3();
  const here = new THREE.Vector3();
  function windowOf(panel) {
    if (!panel) throw new Error("racks: no window to rise from (world.html · reads)");
    panel.updateMatrixWorld();
    object.updateMatrixWorld();
    turn.copy(object.matrixWorld).invert().multiply(panel.matrixWorld);
    face.makeEmpty();
    panel.traverse((part) => {
      if (!part.isMesh || !part.geometry) return;
      part.geometry.computeBoundingBox();
      face.union(part.geometry.boundingBox);
    });
    return {
      at: placed.setFromMatrixPosition(turn).divideScalar(PIXEL).clone(),
      right: new THREE.Vector3(1, 0, 0).transformDirection(turn),
      up: new THREE.Vector3(0, 1, 0).transformDirection(turn),
      w: (face.max.x - face.min.x) / PIXEL,
      h: (face.max.y - face.min.y) / PIXEL,
    };
  }

  // `eye` is the camera's place in this frame, px; `travel`, the head's own in the hold; `panel`, the
  // window's device (world.html · the mount loop).
  function play(k, _ride, travel, eye, panel) {
    const shown = k >= SEND && k < GONE;
    world.visible = shown;
    if (!shown) return;
    eye(eyeAt);
    object.updateMatrixWorld();
    frame.value.copy(object.matrixWorld).invert();
    eyeZ.value = eyeAt.z;
    // The tunnel wipes in from its far end over the dive and all of it goes at the tear (A36).
    wipe.value = CORNER * within((k - BORN) / WIPE_FOR);
    fade.value = within((k - SHOW) / 4) * (1 - within((k - TEAR) / 4));
    const phi = flow(k);
    const run = speed(k) * OPEN;

    staves.forEach((s, n) => {
      const along = (s.course * PITCH + phi) % SPAN;
      const start = TEAR + 3 * s.tear[0];
      const torn = within((k - start) / 6);
      const r = RADIUS + DEPTH / 2 + s.set[2] + torn * torn * (1400 + 1600 * s.tear[1]);
      const theta = s.theta + torn * (s.tear[2] - 0.5) * 0.5;
      const gone = k >= start + 5 || FAR + along > eyeAt.z + 100;
      fades[n] = gone ? 0 : within(along / RIM) * (1 - within((k - start) / 5));
      if (gone) {
        m.makeScale(0, 0, 0);
      } else {
        q.setFromAxisAngle(AZ, theta - Math.PI / 2);
        q.multiply(twist.setFromAxisAngle(AY, s.set[1]));
        q.multiply(twist.setFromAxisAngle(AX, s.set[0] + torn * (s.tear[2] - 0.5) * 1.2));
        pos
          .set(Math.cos(theta) * r, Math.sin(theta) * r, FAR + along + LENGTH / 2)
          .multiplyScalar(PIXEL);
        scale.set(px(WIDTH), px(DEPTH), px(LENGTH));
        m.compose(pos, q, scale);
      }
      rack.setMatrixAt(n, m);
    });
    rack.instanceMatrix.needsUpdate = true;
    geometry.attributes.fade.needsUpdate = true;

    const t = k / FILM.fps;
    const lunge = within((k - TEAR) / 6);
    // At the tear the dust flies past the lens: a thing runs from where it stood at the shutter's earlier
    // instant to where the lunge has carried it, a streak the length of that run.
    const flung = (z, by) => z + by * by * (eyeAt.z - z - 60);
    const near = (z) => Math.max(eyeAt.z - z, 60);
    const was = within((k - OPEN - TEAR) / 6); // the lunge at the shutter's earlier instant
    // Dust shows with the tunnel: a thing stands only once its own ring on the film is inside the wipe, as a
    // course is; `hidden` writes it out.
    const hidden = (i) => dust.put(i, [0, 0, 0], 0, 0, MOTE);
    const outside = (head) =>
      (Math.hypot(head[0], head[1]) * FOCAL) / near(head[2]) > wipe.value - 120;
    comet.forEach((p, i) => {
      const turn = p.phase + t * p.rate;
      const z = COMET.at[2] + p.lift;
      const head = [
        COMET.at[0] + travel.x + Math.cos(turn) * p.r,
        COMET.at[1] + travel.y + Math.sin(turn) * p.r * 0.8,
        flung(z, lunge),
      ];
      if (outside(head)) return hidden(i);
      const depth = near(head[2]);
      const light =
        p.alpha * (0.65 + 0.35 * Math.sin(t * p.tw + p.phase)) * (6000 / depth) ** 0.5 * fade.value;
      const size = Math.min(90, p.size * (6000 / depth) ** 0.7);
      if (lunge) dust.streak(i, head, [head[0], head[1], flung(z, was)], size, light, p.ink);
      else dust.put(i, head, size, light, p.ink);
    });
    discs.forEach((p, i) => {
      const head = [
        p.at[0] + Math.sin(t * p.drift + p.phase) * p.sway,
        p.at[1] + Math.cos(t * p.drift * 0.8 + p.phase) * p.sway * 0.6,
        flung(p.at[2], lunge),
      ];
      if (outside(head)) return hidden(comet.length + i);
      const depth = near(head[2]);
      const light =
        p.alpha * (0.7 + 0.3 * Math.sin(t * 1.3 + p.phase)) * (6000 / depth) ** 0.5 * fade.value;
      const size = Math.min(140, p.size * (6000 / depth) ** 0.7);
      if (lunge)
        dust.streak(
          comet.length + i,
          head,
          [head[0], head[1], flung(p.at[2], was)],
          size,
          light,
          MOTE,
        );
      else dust.put(comet.length + i, head, size, light, MOTE);
    });
    motes.forEach((p, i) => {
      const z = FAR + ((p.at + phi) % SPAN);
      const depth = eyeAt.z - z;
      const index = comet.length + discs.length + i;
      if (depth < 140 || outside([p.x, p.y, z])) return hidden(index);
      const size = Math.min(120, Math.max(0.7, (p.size * FOCAL) / depth));
      dust.streak(
        index,
        [p.x, p.y, z],
        [p.x, p.y, z - run],
        size,
        p.alpha *
          (0.6 + 0.4 * Math.sin(t * p.tw + p.at)) *
          Math.min(1, Math.max(0.25, 1.5 - depth / 8000)) *
          Math.min(1, Math.max(0.14, 16 / size)) *
          fade.value,
        MOTE,
      );
    });
    // The vapour: a streak as long as its run under the shutter, thinning as it climbs.
    const pane = k < SEND + VAPOUR.for + VAPOUR.life[1] ? windowOf(panel) : null;
    vapour.forEach((p, i) => {
      const a = k - p.born;
      const index = comet.length + discs.length + motes.length + i;
      if (!pane || a < 0 || a >= p.life) return hidden(index);
      // A streak does not run back past its birth.
      const spot = (u) =>
        here
          .copy(pane.at)
          .addScaledVector(pane.right, (p.at[0] - 0.5) * pane.w + p.side * u)
          .addScaledVector(pane.up, (p.at[1] - 0.5) * pane.h + p.rise * u)
          .toArray();
      dust.streak(
        index,
        spot(a),
        spot(Math.max(0, a - OPEN)),
        p.size * (6000 / near(pane.at.z)) ** 0.7,
        p.alpha * Math.min(1, a / 2) * (1 - within((a - 0.5 * p.life) / (0.5 * p.life))),
        p.ink,
      );
    });
    dust.sync();
  }

  // The head parks below the axis, where the station's stand puts it: the camera looks up the tunnel
  // over it, the comet to its lower right.
  const park = new THREE.Vector3(0, -STATION_AIM, 0);
  park.multiplyScalar(PIXEL);

  play(-100, 0, { x: 0, y: 0 }, (out) => out.set(0, 0, 0), null);

  return {
    object,
    park,
    play,
    // The window this slot's vapour rises from (world.html · reads).
    reads: "s08",
    // The conveyor's slide, for the shutter (post.js · shutterAt): the courses blur under a still camera.
    speed: (k) => (k >= BORN && k < GONE ? speed(k) : 0),
    tunnel: {
      radius: RADIUS,
      pitch: PITCH,
      staves: STAVES,
      courses: COURSES,
      far: FAR,
      length: LENGTH,
      send: SEND,
      tear: TEAR,
    },
    count: {
      staves: staves.length,
      comet: comet.length,
      discs: discs.length,
      motes: motes.length,
      vapour: vapour.length,
    },
    // What a check reads back (snapshots/tunnel.mjs): the instances, the dust, the shared uniforms and the
    // window as the device reads it.
    sets: { racks: rack, dust },
    uniforms: { wipe, fade },
    window: windowOf,
  };
}
