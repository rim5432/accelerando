// Stage 4 · slot 9 · Aurora, 2023: the tunnel of racks the camera flies down (stage4/T5.1). Clauses:
// stage4/A26–A30. Authored in the station's frame (`systems/camera.js`): the origin on the tunnel's axis
// at the head's dock, z toward the camera; a length is in film px at the station's depth. Every state is a
// function of the instant.
import { LENS, PIXEL, STATION_AIM } from "/film/systems/camera.js";
import { FILM, NODES } from "/film/timing.js";
import { OPEN, PALETTE } from "/film/systems/tokens.js";
import { MOTE, PAPER, inksOf, makeSprites, seeded } from "/film/systems/sprites.js";

// The tunnel: courses of racks — a stave whose face is turned to the axis, lit wires along its length —
// set apart by dark channels and laid one course behind another down the axis, the seams staggered. The
// camera stands on the axis through the hold, so no stave comes nearer than the frame's edge: the flight
// is the courses streaming out of the dark far end and past the lens, and the far end is never reached
// (A26, A28).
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
const SHOW = NODE.f0 - NODE.change.arrive; // the window's first frame
const BORN = -12; // the far end is in by here, and the courses wipe in from the vanishing point
const WIPE_FOR = 10;
const TEAR = 104; // the tunnel is flung off from here and gone by the next window's first frame; the head bolts ten frames later
const GONE = TEAR + 10;

// The conveyor's speed, station px a frame: a step of speed eased in over its span, and held — the courses
// stream from the moment the far end is in, fastest through the dive and the recoil, settling to the
// cruise, rising through the hold, and flung at the tear. Its place is the steps' run: each a ramp and
// then the speed it has reached, carried on.
const SPEED = [
  [-12, 4, 120],
  [-12, 6, 400],
  [0, 24, -400],
  [40, 64, 80],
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

// The look's solid, cloned for instances: the clone takes the instance's matrix, a tint, a fade and a seed
// an instance each, and the wipe — a course stands only where it is nearer than `wipe` px to the frame's
// centre, so the wall grows out of the vanishing point and the sky shows beyond it. The light is the
// system's; a string the system no longer carries fails the load rather than the picture.
const swap = (text, from, to) => {
  if (!text.includes(from))
    throw new Error(`racks: the solid's shader no longer carries "${from}"`);
  return text.replace(from, to);
};
const patched = (text, edits) => edits.reduce((out, [from, to]) => swap(out, from, to), text);

function rackMaterial(THREE, materials, wipe) {
  const shared = materials.solid("panel");
  const mat = shared.clone();
  mat.uniforms.head = shared.uniforms.head;
  mat.uniforms.headLight = shared.uniforms.headLight;
  mat.uniforms.wipe = wipe;
  mat.uniforms.wire = { value: new THREE.Color(PALETTE.wire) };
  mat.uniforms.amber = { value: new THREE.Color(PALETTE.amber) };
  mat.vertexShader = patched(shared.vertexShader, [
    [
      "varying vec3 vView;",
      `varying vec3 vView;
    attribute float fade;
    attribute float warm;
    attribute float seed;
    varying float vFade;
    varying float vWarm;
    varying float vSeed;
    varying float vFace;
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
    #endif`,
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
    float show = vFade * smoothstep(0.0, 150.0, wipe - length(vView.xy) * ${FOCAL.toFixed(1)} / -vView.z);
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

// The dark behind the wall and at the far end: the void's own colour, wiped in with the courses when
// `wiped`, and gone with them at the tear.
function darkMaterial(THREE, wipe, fade, wiped) {
  return new THREE.ShaderMaterial({
    uniforms: { colour: { value: new THREE.Color(PALETTE.void) }, wipe, fade },
    vertexShader: `varying vec3 vView;
      void main() {
        vec4 view = modelViewMatrix * vec4(position, 1.0);
        vView = view.xyz;
        gl_Position = projectionMatrix * view;
      }`,
    fragmentShader: `uniform vec3 colour;
      uniform float wipe;
      uniform float fade;
      varying vec3 vView;
      void main() {
        float show = fade;
        ${wiped ? `show *= smoothstep(0.0, 150.0, wipe - length(vView.xy) * ${FOCAL.toFixed(1)} / -vView.z);` : ""}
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

  const wipe = { value: 0 };
  const fade = { value: 0 };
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
    rackMaterial(THREE, materials, wipe),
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
    darkMaterial(THREE, wipe, fade, true),
  );
  wall.rotation.x = Math.PI / 2;
  wall.position.z = px(FAR - 100 + (SPAN + 2200) / 2);
  wall.renderOrder = 2;
  world.add(wall);
  const end = new THREE.Mesh(
    new THREE.CircleGeometry(px(RADIUS + CHANNEL + 60), 64),
    darkMaterial(THREE, wipe, fade, false),
  );
  end.position.z = px(FAR - 10);
  end.renderOrder = 1;
  world.add(end);

  // The dust: a core that never resolves — dense at its heart, loose to its edge, turning slowly on
  // itself before the far end and off the axis toward the upper right of the head (A27); and the motes
  // that fill the tunnel and ride the conveyor, a far one a point, a near one a soft disc, a fast one a
  // streak.
  const CORE = { at: [300, 60, -3200], reach: 800, count: 2200 };
  const core = Array.from({ length: CORE.count }, () => {
    const u = chance();
    return {
      r: CORE.reach * u ** 3,
      phase: chance() * Math.PI * 2,
      rate: (0.3 + 0.5 * chance()) * (1.2 - 0.7 * u),
      lift: (chance() - 0.5) * 180 * (0.3 + u),
      size: 1.1 + 1.8 * chance() ** 2,
      alpha: 0.45 + 0.55 * (1 - u) * chance(),
      tw: 1.5 + 2.5 * chance(),
      ink: chance() < 0.1 ? PAPER : MOTE,
    };
  });
  const motes = Array.from({ length: 1600 }, () => {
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
  const dust = makeSprites(
    THREE,
    inksOf(THREE),
    core.length + motes.length,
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

  // `eye` is the camera's place in this frame, px (world.html · the mount loop).
  function play(k, _ride, _travel, eye) {
    const shown = k >= SHOW && k < GONE;
    world.visible = shown;
    if (!shown) return;
    eye(eyeAt);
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
    const burst = within((k - TEAR) / 6);
    const swell = 1 + 3 * burst;
    core.forEach((p, i) => {
      const turn = p.phase + t * p.rate;
      const z = CORE.at[2] + p.lift + burst * p.r * 0.5;
      const depth = eyeAt.z - z;
      dust.put(
        i,
        [
          CORE.at[0] + Math.cos(turn) * p.r * swell,
          CORE.at[1] + Math.sin(turn) * p.r * 0.8 * swell,
          z,
        ],
        p.size * (6000 / depth) ** 0.7,
        p.alpha * (0.65 + 0.35 * Math.sin(t * p.tw + p.phase)) * (6000 / depth) ** 0.5 * fade.value,
        p.ink,
      );
    });
    motes.forEach((p, i) => {
      const z = FAR + ((p.at + phi) % SPAN);
      const depth = eyeAt.z - z;
      if (depth < 140) {
        dust.put(core.length + i, [0, 0, 0], 0, 0, MOTE);
        return;
      }
      const size = Math.min(120, Math.max(0.7, (p.size * FOCAL) / depth));
      dust.streak(
        core.length + i,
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
    dust.sync();
  }

  // The head parks below the axis, where the station's stand puts it: the camera looks down the tunnel
  // over it, the core above and to its right.
  const park = new THREE.Vector3(0, -STATION_AIM, 0);
  park.multiplyScalar(PIXEL);

  play(-100, 0, { x: 0, y: 0 }, (out) => out.set(0, 0, 0));

  return {
    object,
    park,
    play,
    // The conveyor's slide, for the shutter (post.js · shutterAt): the courses blur under a still camera.
    speed: (k) => (k >= BORN && k < GONE ? speed(k) : 0),
    tunnel: {
      radius: RADIUS,
      pitch: PITCH,
      staves: STAVES,
      courses: COURSES,
      far: FAR,
      length: LENGTH,
      tear: TEAR,
    },
    count: { staves: staves.length, core: core.length, motes: motes.length },
    // What a check reads back (snapshots/tunnel.mjs): the instances, the dust and the two shared uniforms.
    sets: { racks: rack, dust },
    uniforms: { wipe, fade },
  };
}
