// Stage 4 · slot 9 · Aurora, 2023: the tunnel of racks the camera looks up from below (stage4/T5.1). Clauses:
// stage4/A26–A30, A35–A41. Authored in the station's frame (`systems/camera.js`): the origin on the tunnel's
// axis where the stand looks, z toward the camera along its ray; a length is in film px at the station's depth.
// Every state is a function of the instant.
import { LENS, PIXEL, STATION_AIM } from "/film/systems/camera.js";
import { FILM, NODES } from "/film/timing.js";
import { EMBER, MOTE, PAPER, inksOf, makeSprites, seeded, tailOf } from "/film/systems/sprites.js";
import { OPEN, PALETTE } from "/film/systems/tokens.js";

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
const EVEN = [0.84, 0.04]; // of the solid's tone: what a face keeps without the key, and of the key's own — the ring is lit all round, the key's off-side included (stage4/C68)
const BORDER = 2; // px in from a face's edge: its rim (stage4/A42)
const BORDER_TONE = 0.07; // of the fill the rim drops to, 6–8 % under it: the box reads with an edge, not a lit slab (stage4/A42)
const WIRE_DIM = 0.7; // of the other three wires' ink (stage4/A43)
const WIRE_WANDER = [3, 6]; // px a wire swings either side of its lane along the run (stage4/A43)
const WIRE_BREAKS = [1, 3]; // times a wire breaks along its run, to the rack's own seed (stage4/A43)
const WIRE_GAP = [6, 18]; // px a broken gap runs for (stage4/A43)
const EMBER_LINE = 2; // px: the warm rack's powered edge along its top (stage4/A46)
const WARM_WIRE = 0.6; // of a warm rack's wires (stage4/A46)
const MOTES = 1600; // dust motes filling the tunnel, on the conveyor (space.md · Slot 9)
const AIR = { count: 80, size: [22, 40], alpha: [0.02, 0.04], pace: [8, 14] }; // faint discs between the lens and the near staves, on the conveyor, never resolving (stage4/A44)

const NODE = NODES.find((node) => node.id === "s09");
const DOCK = NODE.change.arrive;
// The window before this one turns to vapour from the frame before its slab begins to drop (devices/panel.js ·
// LEAVE, f833): the device is on the film from there (A35).
const SEND = 833 - DOCK - 2;
const BORN = -23; // from here the tunnel wipes in from its far end over the camera's swing up into it
const WIPE_FOR = 12;
const TEAR = 104; // the tunnel is flung off from here, every stave gone by the next window's first frame; the head bolts twelve frames later
const GONE = TEAR + 10;

// The conveyor's speed, station px a frame: a step of speed eased in over its span, and held — the courses
// stream from the moment the camera swings up after the vapour, settle to the cruise as it lands, rise
// through the hold as the camera climbs, rise gently on toward the tear, and are flung at it. Its place is
// the steps' run: each a ramp and then the speed it has reached, carried on.
const SPEED = [
  [-25, 4, 420],
  [-14, 26, -250],
  [10, 60, 70],
  [78, 26, 35],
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
  mat.uniforms.paper = { value: new THREE.Color(PALETTE.paper) };
  mat.uniforms.amber = { value: new THREE.Color(PALETTE.amber) };
  mat.vertexShader = patched(shared.vertexShader, [
    [
      "varying vec3 vView;",
      `varying vec3 vView;
    attribute float fade;
    attribute float warm;
    attribute float seed;
    attribute float side;
    uniform float eyeZ;
    uniform float px;
    varying float vFade;
    varying float vWarm;
    varying float vSeed;
    varying float vSide;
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
    vSide = side;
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
    uniform vec3 paper;
    uniform vec3 amber;
    varying float vFade;
    varying float vWarm;
    varying float vSeed;
    varying float vSide;
    varying float vFace;
    varying float vMouth;
    varying vec2 vUv;
    varying vec3 vTint;`,
    ],
    // A face is lit much the same all round the ring, as the reference's are, and the key only models it;
    // the end a stave turns to the camera is an edge of the wall, not a face the key is turned to.
    ["float tone = 0.12 +", `float tone = (${EVEN[0]} + ${EVEN[1]} * (`],
    ["/ 3.0;", "/ 3.0)) * (vFace > 0.5 ? 0.5 : 1.0);"],
    [
      "gl_FragColor = vec4(warmed * tone + ember * pool + vec3(lobe) + warmed * edge, 1.0);",
      `float wireInk = 0.0;
    float rim = 0.0;
    float top = 0.0;
    if (vFace < -0.5) {
      // A42: the face's own rim, BORDER px in from its edges, a tone under the fill.
      float ex = min(vUv.x * ${WIDTH.toFixed(1)}, (1.0 - vUv.x) * ${WIDTH.toFixed(1)});
      float ey = min(vUv.y * ${LENGTH.toFixed(1)}, (1.0 - vUv.y) * ${LENGTH.toFixed(1)});
      rim = 1.0 - smoothstep(0.0, ${BORDER}.0, min(ex, ey));
      // A46: the warm rack's powered edge along its top, EMBER_LINE px wide.
      float topDist = mix(vUv.x, 1.0 - vUv.x, vSide) * ${WIDTH.toFixed(1)};
      top = vWarm * (1.0 - smoothstep(0.0, ${EMBER_LINE}.0, topDist));
      // A43: four wires, each swinging its own sine and running in broken lengths, phased to the seed.
      for (int w = 0; w < ${WIRES}; w++) {
        float wf = float(w);
        float lane = (wf + 0.5) / ${WIRES}.0;
        float amp = (${WIRE_WANDER[0]}.0 + float(${WIRE_WANDER[1]} - ${WIRE_WANDER[0]}) * fract(vSeed * 13.7 + wf * 0.618)) / ${WIDTH.toFixed(1)};
        float off = amp * sin(vUv.y * (24.0 + 17.0 * fract(vSeed * 3.1 + wf * 0.41)) + vSeed * 6.28 + wf * 2.1);
        float breaks = floor(${WIRE_BREAKS[0]}.0 + (float(${WIRE_BREAKS[1]} - ${WIRE_BREAKS[0]}) + 0.001) * fract(vSeed * 7.3 + wf * 0.377));
        float gap = 0.0;
        for (int b = 0; b < 3; b++) {
          if (float(b) >= breaks) continue;
          float c = 0.15 + 0.7 * fract(vSeed * (3.7 + float(b) * 1.3) + wf * 0.23 + float(b) * 0.11);
          float gapHalf = (${WIRE_GAP[0]}.0 + float(${WIRE_GAP[1]} - ${WIRE_GAP[0]}) * fract(vSeed * (5.1 + float(b) * 1.7) + wf * 0.31)) / 2.0 / ${LENGTH.toFixed(1)};
          gap = max(gap, 1.0 - smoothstep(0.0, gapHalf, abs(vUv.y - c)));
        }
        float wire = smoothstep(0.016, 0.006, abs(vUv.x - lane - off)) * (1.0 - gap) * step(0.06, vUv.y) * step(vUv.y, 0.94);
        float level = (wf < 0.5 ? 1.0 : ${WIRE_DIM}) * mix(1.0, ${WARM_WIRE}, vWarm);
        wireInk += wire * level;
      }
    }
    float show = vFade * smoothstep(0.0, 150.0, wipe - vMouth);
    if (show < 0.004) discard;
    gl_FragColor = vec4(
      (warmed * vTint * tone * (1.0 - ${BORDER_TONE} * rim)
        + ember * pool
        + vec3(lobe)
        + warmed * edge
        + mix(paper, amber, vWarm) * wireInk * 0.5 * clamp(1.5 + vView.z / 7000.0, 0.35, 1.0)
        + ember * top) * show,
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
  const staves = Array.from({ length: COURSES * STAVES }, (_, n) => {
    const theta = (((n % STAVES) + 0.5 * Math.floor(n / STAVES)) / STAVES) * Math.PI * 2;
    return {
      course: Math.floor(n / STAVES),
      theta,
      seed: chance(),
      side: Math.cos(theta) < 0 ? 1 : 0, // which uv edge of the face looks up the device's own up
      warm: chance() < WARM ? 1 : 0,
      set: [(chance() - 0.5) * 0.07, (chance() - 0.5) * 0.07, (chance() - 0.5) * 30],
      tear: [chance(), chance(), chance()],
    };
  });
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const fades = new Float32Array(staves.length);
  geometry.setAttribute(
    "fade",
    new THREE.InstancedBufferAttribute(fades, 1).setUsage(THREE.DynamicDrawUsage),
  );
  for (const name of ["warm", "seed", "side"])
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
  const COMET = { at: [64, -180, -515], reach: 66, specks: 2600, discs: 24 }; // tuned to the reference's offset from the head once the glide has carried the camera (stage4/A45)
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
      COMET.at[2] + between([-300, 900]),
    ],
    sway: 10 + 30 * chance(),
    drift: between([0.4, 1.1]),
    phase: chance() * Math.PI * 2,
    size: between([28, 56]),
    alpha: 0.03,
  }));
  const motes = Array.from({ length: MOTES }, () => {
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
  // A44: the tunnel's own air, in front of the wall — faint discs riding the conveyor between the lens
  // and the near staves, never resolving into anything.
  const air = Array.from({ length: AIR.count }, () => {
    const r = RADIUS * 0.55 * Math.sqrt(chance());
    const a = chance() * Math.PI * 2;
    return {
      x: r * Math.cos(a),
      y: r * Math.sin(a),
      at: chance() * SPAN,
      size: between(AIR.size),
      alpha: between(AIR.alpha),
      pace: between(AIR.pace),
      tw: 1.5 + 2.5 * chance(),
    };
  });
  // The core (A27, A67): the tunnel's heart hangs at its dark far end — a kernel of fine dust, dense at the
  // centre and loose to its edge, turning slowly on itself, never resolving. It stands still while the
  // courses are carried out of the dark past it, so the end the staves run out of carries a depth.
  const HEART = {
    count: 6200,
    z: [FAR + 60, FAR + 2200],
    reach: 1450,
    size: [0.5, 2.0],
    alpha: [0.05, 0.22],
  };
  const heart = Array.from({ length: HEART.count }, () => {
    const r = HEART.reach * chance() ** 2.4;
    const a = chance() * Math.PI * 2;
    return {
      x: r * Math.cos(a),
      y: r * Math.sin(a),
      z: between(HEART.z),
      size: between(HEART.size),
      alpha: between(HEART.alpha),
      tw: 0.5 + 1.5 * chance(),
      phase: chance() * Math.PI * 2,
      spin: 0.04 + 0.12 * chance(),
    };
  });
  // The window's particles (A35, C68): what its face gives off as it goes — a few clean dots and no cloud —
  // faster than the head and into the tunnel ahead of it. Each lifts off the face where the window stood,
  // climbs its own up, bends once for the axis and gathers with the rest toward the tunnel's throat, and
  // is gone as it reaches it: nothing of it stays inside to stand against the tunnel's own dust. A dot's
  // tail is capped short — a hint of its run, never a line (C67, A40).
  const VAPOUR = {
    count: 260,
    for: 6, // frames births are spread over, while the slab has hardly begun to drop
    bend: [340, 760], // px up its own up before it turns for the axis
    run: [2000, 3400], // px along the axis when it is spent, short of the far end
    take: [11, 16], // frames to get there
    sway: [4, 24], // px a particle wanders either side of its birth place, at its most as it nears the throat
    mist: 0.04, // of them: a larger, fainter dot — the least hint of vapour about the rest
    tail: 220, // px: the most of its run a dot is drawn with — its true travel under the shutter, so it holds through the eight samples and reads as a dash that rises
  };
  const vapour = Array.from({ length: VAPOUR.count }, (_, i) => {
    const u = chance();
    const mist = i < VAPOUR.count * VAPOUR.mist;
    return {
      at: [0.05 + 0.9 * chance(), 0.04 + 0.9 * chance()],
      born: SEND + chance() * VAPOUR.for,
      bend: between(VAPOUR.bend),
      run: between(VAPOUR.run),
      take: between(VAPOUR.take),
      lift: between([4, 16]), // px off the face toward its viewer as it lets go
      sway: between(VAPOUR.sway),
      drift: between([-0.6, 0.6]), // of its sway: a settled lean, so the field spreads and does not jitter
      phase: chance() * Math.PI * 2,
      aside: between([-110, 110]), // px either side of the axis it makes for, so the stream keeps a width
      size: mist ? between([5, 8]) : 4.2 + 3.0 * chance() ** 2,
      alpha: mist ? between([0.05, 0.09]) : 0.8 + 0.2 * chance(),
      ink: u < 0.86 ? PAPER : MOTE,
    };
  });
  // The head's sparks (C68): a burst on the pulse — born over the dash's last frame so it stands on the
  // pulse frame itself, a star of streaks about the dot, brightest a frame or two in, decelerating hard
  // and cooling white → amber → ember, gone by about k16 — then a stream through the hold, thrown along
  // the trail up the picture's upper left, each a short streak of its own run, white near the head and
  // cooling as it goes, carried a little toward the lens with the tunnel's air. Part of the burst flies
  // as jets: long, fast spikes that clear the arrival ring while that ring is still tight about the dot.
  const SPARK = {
    burst: 140,
    jets: 0.3, // of the burst
    stream: 470,
    life: [
      [9, 15], // the corona's: spent by about k16
      [6, 10], // the jets': spent soon after their flight
      [12, 20], // the stream's
    ],
    reach: [
      [26, 96], // px from the head a throw spends itself over, at the head's depth
      [180, 320],
      [40, 180],
    ],
    drag: [
      [1.4, 3.2], // frames a throw takes to die out: the corona brakes hard, the stream runs on
      [0.9, 1.4],
      [2.5, 5],
    ],
    back: [(124 * Math.PI) / 180, (154 * Math.PI) / 180], // where the stream is thrown: along the trail, up the picture's upper left
    bend: [
      [-0.3, 0.3], // rad a throw's line turns while it spends itself, so streaks bend as they slow
      [-0.12, 0.12],
      [-0.16, 0.16],
    ],
    drift: 0.4, // of the conveyor's run the tunnel's air carries a stream spark by; a burst's, a tenth of that
    deep: [
      [-110, 80], // px off the head along the axis at the throw's end: most toward the far end
      [-60, 60],
      [-380, 130],
    ],
    run: [2.0, 2.0, 1.3], // frames of its own run a streak is drawn over, past the shutter, so it holds under the samples
    cap: [40, 40, 26], // px at the head's depth: the most a streak stands at — the burst's long, the stream's short
    size: [
      [2.4, 2.4],
      [2.8, 2.6],
      [1.7, 2.3],
    ],
    alpha: [
      [0.7, 0.3],
      [0.85, 0.15],
      [0.35, 0.5],
    ],
  };
  // A second burst on the way down the tunnel (stage4/A68): the dot flares again where the glide has
  // carried it, so the flight is one pulse, a long carry, and a second flare - not one pulse and then
  // nothing. Its throws run further than the arrival's and cool in the same three tones, and it is
  // spent well before the tear.
  const AGAIN = {
    count: 84,
    at: 46,
    reach: 0.6,
    life: [6, 9],
    light: 1.0,
    white: 2.4,
    cap: 0.62,
    run: 1.2,
  };
  const ARRIVE_JETS = Math.round(SPARK.burst * SPARK.jets);
  const AGAIN_JETS = Math.round(AGAIN.count * SPARK.jets);
  const sparks = Array.from({ length: SPARK.burst + SPARK.stream + AGAIN.count }, (_, i) => {
    const stream = i >= SPARK.burst && i < SPARK.burst + SPARK.stream;
    const again = i >= SPARK.burst + SPARK.stream;
    const j = stream ? i - SPARK.burst : again ? i - SPARK.burst - SPARK.stream : i;
    const kind = stream ? 2 : again ? (j < AGAIN_JETS ? 1 : 0) : i < ARRIVE_JETS ? 1 : 0;
    const [w0, w1] = SPARK.size[kind];
    const [a0, a1] = SPARK.alpha[kind];
    return {
      born: stream
        ? 3 + (j / SPARK.stream) * (TEAR - 8)
        : again
          ? AGAIN.at + chance() - 1
          : chance() - 1,
      kind,
      burst: kind !== 2,
      ramp: kind !== 2 ? 0.55 : 1.2, // frames to full light: a burst pops, a stream spark eases in
      angle: kind !== 2 ? chance() * Math.PI * 2 : between(SPARK.back),
      bend: between(SPARK.bend[kind]),
      reach: between(SPARK.reach[kind]) * (again ? AGAIN.reach : 1),
      drag: between(SPARK.drag[kind]),
      carried: SPARK.drift * (kind !== 2 ? 0.1 : 1),
      deep: between(SPARK.deep[kind]),
      run: SPARK.run[kind] * (again ? AGAIN.run : 1),
      cap: SPARK.cap[kind] * (again ? AGAIN.cap : 1),
      white: again ? AGAIN.white : kind !== 2 ? 1.6 : 2.2, // frames it stays white-hot before the amber takes it
      size: w0 + w1 * chance() ** 2,
      alpha: (a0 + a1 * chance()) * (again ? AGAIN.light : 1),
      life: again ? between(AGAIN.life) : between(SPARK.life[kind]),
    };
  });
  const dust = makeSprites(
    THREE,
    inksOf(THREE),
    comet.length +
      discs.length +
      motes.length +
      air.length +
      vapour.length +
      sparks.length +
      heart.length,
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
  const ride = new THREE.Vector3();
  const head = new THREE.Vector3();

  // The window the vapour rises from (world.html · reads): where the window's device is placed and the
  // extent of its face, in this frame — its resting place, not where its own exit has carried its slab —
  // with the window's own right and up.
  const face = new THREE.Box3();
  const turn = new THREE.Matrix4();
  const placed = new THREE.Vector3();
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
      out: new THREE.Vector3(0, 0, 1).transformDirection(turn),
      w: (face.max.x - face.min.x) / PIXEL,
      h: (face.max.y - face.min.y) / PIXEL,
    };
  }
  const spot = new THREE.Vector3();
  const facing = new THREE.Quaternion();

  // `eye` is the camera's place in this frame, px; `travel`, the head's own in the hold; `ride`, where the
  // head's station is off its dock through the dash; `panel`, the window's device (world.html · the mount loop).
  function play(k, dash, travel, eye, panel) {
    const shown = k >= SEND && k < GONE;
    world.visible = shown;
    if (!shown) return;
    eye(eyeAt);
    object.updateMatrixWorld();
    frame.value.copy(object.matrixWorld).invert();
    eyeZ.value = eyeAt.z;
    // The tunnel wipes in from its far end over the camera's swing into it, its dark arriving with the
    // courses so nothing floats over the sky (A36), and all of it goes at the tear.
    // The far half of the tunnel is in by a third of the wipe: the throat is there to receive the vapour.
    wipe.value = CORNER * within((k - BORN) / WIPE_FOR) ** 0.5;
    fade.value = within((k - BORN) / WIPE_FOR) * (1 - within((k - TEAR) / 4));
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
    const outside = (seat) =>
      (Math.hypot(seat[0], seat[1]) * FOCAL) / near(seat[2]) > wipe.value - 120;
    // Where the head is: its dock below the axis, off it through the dash, and by its own travel in the hold.
    ride.copy(dash).applyQuaternion(facing.copy(object.quaternion).invert()).divideScalar(PIXEL);
    head.set(ride.x + travel.x, ride.y - STATION_AIM + travel.y, ride.z);
    comet.forEach((p, i) => {
      const turn = p.phase + t * p.rate;
      const z = COMET.at[2] + p.lift;
      const seat = [
        COMET.at[0] + head.x + Math.cos(turn) * p.r,
        COMET.at[1] + head.y + STATION_AIM + Math.sin(turn) * p.r * 0.8,
        flung(z, lunge),
      ];
      if (outside(seat)) return hidden(i);
      const depth = near(seat[2]);
      const light =
        p.alpha * (0.65 + 0.35 * Math.sin(t * p.tw + p.phase)) * (6000 / depth) ** 0.5 * fade.value;
      const size = Math.min(90, p.size * (6000 / depth) ** 0.7);
      if (lunge) dust.streak(i, seat, [seat[0], seat[1], flung(z, was)], size, light, p.ink);
      else dust.put(i, seat, size, light, p.ink);
    });
    discs.forEach((p, i) => {
      const seat = [
        p.at[0] + Math.sin(t * p.drift + p.phase) * p.sway,
        p.at[1] + Math.cos(t * p.drift * 0.8 + p.phase) * p.sway * 0.6,
        flung(p.at[2], lunge),
      ];
      if (outside(seat)) return hidden(comet.length + i);
      const depth = near(seat[2]);
      const light =
        p.alpha * (0.7 + 0.3 * Math.sin(t * 1.3 + p.phase)) * (6000 / depth) ** 0.5 * fade.value;
      const size = Math.min(90, p.size * (6000 / depth) ** 0.7);
      if (lunge)
        dust.streak(
          comet.length + i,
          seat,
          [seat[0], seat[1], flung(p.at[2], was)],
          size,
          light,
          MOTE,
        );
      else dust.put(comet.length + i, seat, size, light, MOTE);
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
    air.forEach((p, i) => {
      const z = FAR + ((p.at + phi) % SPAN);
      const depth = eyeAt.z - z;
      const index = comet.length + discs.length + motes.length + i;
      if (depth < 140 || outside([p.x, p.y, z])) return hidden(index);
      const size = Math.min(
        AIR.size[1],
        Math.max(AIR.size[0] * 0.5, p.size * (6000 / depth) ** 0.7),
      );
      dust.streak(
        index,
        [p.x, p.y, z],
        [p.x, p.y, z - p.pace * OPEN],
        size,
        p.alpha * (0.6 + 0.4 * Math.sin(t * p.tw + p.at)) * fade.value,
        MOTE,
      );
    });
    // The core at the far end: it does not ride the conveyor — it holds where it stands and turns on
    // itself, its light uneven so it never settles into a shape (A27).
    heart.forEach((p, i) => {
      const index =
        comet.length + discs.length + motes.length + air.length + vapour.length + sparks.length + i;
      if (k >= TEAR + 6) return hidden(index);
      const a = p.phase + t * p.spin;
      const seat = [
        p.x * Math.cos(a) - p.y * Math.sin(a),
        p.x * Math.sin(a) + p.y * Math.cos(a),
        flung(p.z, lunge),
      ];
      if (outside(seat)) return hidden(index);
      const depth = near(seat[2]);
      const size = Math.max(0.55, p.size * (6000 / depth) ** 0.7);
      const light = p.alpha * (0.5 + 0.5 * Math.sin(t * p.tw + p.phase)) * fade.value;
      if (lunge) dust.streak(index, seat, [seat[0], seat[1], flung(p.z, was)], size, light, MOTE);
      else dust.put(index, seat, size, light, MOTE);
    });
    // The vapour: each particle at its age along its quadratic, off its birth place by its wander — a dot
    // that gives its light up as it nears the throat and is gone inside it.
    const pane = k >= SEND && k < SEND + VAPOUR.for + VAPOUR.take[1] ? windowOf(panel) : null;
    if (pane) {
      for (const p of vapour) {
        spot
          .copy(pane.at)
          .addScaledVector(pane.right, (p.at[0] - 0.5) * pane.w)
          .addScaledVector(pane.up, (p.at[1] - 0.5) * pane.h);
        p.from = [spot.x, spot.y, spot.z];
        p.turn = [
          spot.x + pane.up.x * p.bend,
          spot.y + pane.up.y * p.bend,
          spot.z + pane.up.z * p.bend,
        ];
        p.to = [p.aside, p.aside * 0.6, -p.run];
      }
    }
    const along = (p, a) => {
      const x = Math.min(Math.max(a / p.take, 0), 1);
      const u = x ** 1.8; // slow as it lets go, quickly clear of the face and at its fastest into the throat
      const v = 1 - u;
      const stray = p.sway * (p.drift * x + Math.sin(p.phase + a * 0.5) * x * x);
      const off = p.lift * Math.min(1, a / 3);
      return [0, 1, 2].map(
        (c) =>
          v * v * p.from[c] +
          2 * v * u * p.turn[c] +
          u * u * p.to[c] +
          pane.right.toArray()[c] * stray +
          pane.out.toArray()[c] * off,
      );
    };
    vapour.forEach((p, i) => {
      const a = k - p.born;
      const index = comet.length + discs.length + motes.length + air.length + i;
      const x = a / p.take;
      if (!pane || a < 0 || x >= 1) return hidden(index);
      const seat = along(p, a);
      const depth = near(seat[2]);
      dust.streak(
        index,
        seat,
        tailOf(seat, along(p, Math.max(0, a - OPEN / 2)), VAPOUR.tail),
        p.size * (1 + 0.3 * x) * (6000 / depth) ** 0.7,
        p.alpha * Math.min(1, a / 2) * (1 - within((x - 0.5) / 0.5)), // at its light to the middle of its flight, then fading into the throat
        p.ink,
      );
    });
    // The sparks: where a throw with its drag has carried each — its line bending while it spends itself —
    // and the tunnel's air with it. The streak runs back over `run` frames of the spark's own path, capped
    // at `cap` px, so it holds whole under the shutter's samples; the light peaks a frame or two after
    // birth, and cools white → amber → ember as the spark ages. The HUD's year and title band keeps only
    // a third of a spark's light, so it stays legible.
    const filmPx = (seat) => {
      const d = Math.max(eyeAt.z - seat[2], 1);
      return [
        FILM.width / 2 + ((seat[0] - eyeAt.x) * FOCAL) / d,
        FILM.height / 2 - ((seat[1] - eyeAt.y) * FOCAL) / d,
      ];
    };
    const banded = (seat) => {
      const [x, y] = filmPx(seat);
      return x >= 300 && x <= 780 && y >= 300 && y <= 720;
    };
    sparks.forEach((p, i) => {
      const a = k - p.born;
      const index = comet.length + discs.length + motes.length + air.length + vapour.length + i;
      if (a < 0 || a >= p.life || k >= TEAR) return hidden(index);
      const fling = (age) => {
        const s = 1 - Math.exp(-Math.max(age, 0) / p.drag);
        const line = p.angle + p.bend * s;
        return [
          head.x + Math.cos(line) * p.reach * s,
          head.y + Math.sin(line) * p.reach * s,
          flung(head.z + p.deep * s + p.carried * (flow(k) - flow(p.born)), lunge),
        ];
      };
      const seat = fling(a);
      const depth = near(seat[2]);
      const hot = 1 - (a / p.life) ** 1.6;
      dust.streak(
        index,
        seat,
        tailOf(seat, fling(a - p.run), p.cap),
        p.size * (6000 / depth) ** 0.7,
        p.alpha *
          Math.min(1, a / p.ramp) *
          hot *
          within((depth - 260) / 520) *
          fade.value *
          (banded(seat) ? 0.35 : 1),
        a < p.white ? PAPER : a < p.life * 0.45 ? MOTE : EMBER,
      );
    });
    dust.sync();
  }

  // The head parks below the axis, where the station's stand puts it: the camera looks up the tunnel
  // over it, the comet to its lower right.
  const park = new THREE.Vector3(0, -STATION_AIM, 0);
  park.multiplyScalar(PIXEL);

  play(-100, new THREE.Vector3(), { x: 0, y: 0 }, (out) => out.set(0, 0, 0), null);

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
      born: BORN,
      wipeFor: WIPE_FOR,
      tear: TEAR,
    },
    count: {
      staves: staves.length,
      comet: comet.length,
      discs: discs.length,
      motes: motes.length,
      air: air.length,
      vapour: vapour.length,
      sparks: sparks.length,
      heart: heart.length,
    },
    // What a check reads back (snapshots/tunnel.mjs): the instances, the dust, the shared uniforms and the
    // window as the device reads it.
    sets: { racks: rack, dust },
    uniforms: { wipe, fade },
    window: windowOf,
  };
}
