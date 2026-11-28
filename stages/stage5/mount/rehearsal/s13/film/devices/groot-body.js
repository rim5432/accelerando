// Slot 13 · GR00T N1.7 (stage 5 · T4.1): the assembling body. One body, one strand frame. Parts
// land and join the frame in steps over the hold; lit-solid faces over void — flat, one tone per
// plane, no gloss, no specular, no second solid beside the body (space.md · Slot 13; aesthetic.md
// · Slot 13). The strand frame stands from the first frame of the window (K13). The leave is the
// parts becoming spheres: a shape change, not a fade — the hand-off to slot 14's cloud.
//
// Seek purity (K2, K8): every part's place is a closed form of the absolute time t. The seeded
// LCG lays out the grid once at build; nothing is carried from the frame before, no clock and no
// unseeded chance at play time.
//
// Stand-in debt: the body's proportions, voxel side, part order, arrival offsets and the exit
// morph are stand-in numbers no design page gives; they are re-homed into the station frame by
// the mount batch (C24 · T6.1). The beam head's glow here is the probe's own stand-in — the
// beam's real head waits for the mount; it parks where the last part joins.
import { PALETTE, rgba } from "/film/systems/tokens.js";

const VOXEL = 0.24; // voxel pitch, station units (centre-to-centre spacing)
const CUBE = VOXEL * 1.04; // cube side: 4 % over pitch so shared faces meet and close the shell
const SETTLE = 0.26; // seconds a part takes to seat after its join step
// C27 re-anchor: the film window is 5.3333 s (f1408–1568), not the probe draft's 5.5 s. The
// exit starts at the old window's t 5.2 frame and the morph phase keeps the old fraction; phase
// re-time only, no exposure lift (probe mirror probes/s13/film/devices/groot-body.js).
const T_EXIT = 4.7515; // probe-local seconds the parts begin to become spheres
const MORPH = 0.5333; // seconds the body voxels contract and the spheres grow
const FOG_NEAR = 26;
const FOG_FAR = 110;

// The parts, in the order they join. Box is [x0, x1, y0, y1, z0, z1] in the body's own frame,
// feet at y = 0. `join` is the probe-local second the part seats; `arrive` is where it drops in
// from while the step lands.
const PARTS = [
  {
    name: "pelvis",
    box: [-0.9, 0.9, 1.3, 1.78, -0.5, 0.5],
    join: 0.9,
    arrive: [0, 1.6, 0.4],
  },
  {
    name: "torso",
    box: [-0.95, 0.95, 1.78, 3.75, -0.5, 0.5],
    join: 1.25,
    arrive: [0, 1.9, 0.3],
  },
  {
    name: "leg-l",
    box: [-0.75, -0.3, 0.0, 1.45, -0.45, 0.45],
    join: 1.55,
    arrive: [-0.7, 1.4, 0.2],
  },
  {
    name: "leg-r",
    box: [0.3, 0.75, 0.0, 1.45, -0.45, 0.45],
    join: 1.8,
    arrive: [0.7, 1.4, 0.2],
  },
  {
    name: "arm-l",
    box: [-1.2, -0.72, 2.04, 3.48, -0.4, 0.4],
    join: 2.05,
    arrive: [-1.4, 1.2, 0.2],
  },
  {
    name: "arm-r",
    box: [0.72, 1.2, 2.04, 3.48, -0.4, 0.4],
    join: 2.25,
    arrive: [1.4, 1.2, 0.2],
  },
  {
    name: "head",
    box: [-0.55, 0.55, 3.93, 5.1, -0.5, 0.5],
    join: 2.45,
    arrive: [0, 1.8, 0.2],
  },
];

// The strand frame: the bones the parts join along, standing from the first frame. Each is a
// thin box, [x, y, z] centre and [sx, sy, sz] size, in strand token.
const BONES = [
  // spine, pelvis bar, neck
  { c: [0, 1.55, 0], s: [0.12, 0.5, 0.12] },
  { c: [0, 2.15, 0], s: [0.12, 0.5, 0.12] },
  { c: [0, 2.75, 0], s: [0.12, 0.5, 0.12] },
  { c: [0, 3.35, 0], s: [0.12, 0.5, 0.12] },
  { c: [0, 3.65, 0], s: [0.12, 0.5, 0.12] },
  { c: [0, 1.54, 0], s: [1.8, 0.12, 0.12] },
  { c: [0, 3.85, 0], s: [0.12, 0.35, 0.12] },
  // legs
  { c: [-0.52, 1.15, 0], s: [0.12, 0.5, 0.12] },
  { c: [-0.52, 0.55, 0], s: [0.12, 0.5, 0.12] },
  { c: [0.52, 1.15, 0], s: [0.12, 0.5, 0.12] },
  { c: [0.52, 0.55, 0], s: [0.12, 0.5, 0.12] },
  // arms
  { c: [-1.0, 3.0, 0], s: [0.12, 0.5, 0.12] },
  { c: [-1.0, 2.4, 0], s: [0.12, 0.5, 0.12] },
  { c: [1.0, 3.0, 0], s: [0.12, 0.5, 0.12] },
  { c: [1.0, 2.4, 0], s: [0.12, 0.5, 0.12] },
];

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOutCubic = (u) => 1 - (1 - u) ** 3;

// A seeded generator: the grid's small shade variation is laid out once, reproducible across
// seeks and renders.
function lcg(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

// Lay out the body once: voxels per part, the part centroids and exit-sphere radii, the rest bbox.
function planBody(seed) {
  const chance = lcg(seed);
  const voxels = [];
  const parts = PARTS.map((part, pi) => {
    const [x0, x1, y0, y1, z0, z1] = part.box;
    const list = [];
    for (let x = x0 + VOXEL / 2; x < x1; x += VOXEL)
      for (let y = y0 + VOXEL / 2; y < y1; y += VOXEL)
        for (let z = z0 + VOXEL / 2; z < z1; z += VOXEL) {
          // The torso tapers toward the shoulders; the arms taper toward the hands.
          if (part.name === "torso" && y > 2.7 && Math.abs(x) > 0.8) continue;
          if (part.name.startsWith("arm") && y < 2.1 && Math.abs(x) > 1.12) continue;
          const voxel = { part: pi, x, y, z, shade: 0.9 + chance() * 0.1 };
          list.push(voxel);
          voxels.push(voxel);
        }
    const centroid = list.reduce(
      (acc, v) => [
        acc[0] + v.x / list.length,
        acc[1] + v.y / list.length,
        acc[2] + v.z / list.length,
      ],
      [0, 0, 0],
    );
    let radius = 0.28;
    for (const v of list)
      radius = Math.max(
        radius,
        Math.hypot(v.x - centroid[0], v.y - centroid[1], v.z - centroid[2]),
      );
    return { ...part, voxels: list, centroid, radius };
  });

  const bbox = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
  for (const v of voxels) {
    bbox[0] = Math.min(bbox[0], v.x);
    bbox[1] = Math.min(bbox[1], v.y);
    bbox[2] = Math.min(bbox[2], v.z);
    bbox[3] = Math.max(bbox[3], v.x);
    bbox[4] = Math.max(bbox[4], v.y);
    bbox[5] = Math.max(bbox[5], v.z);
  }
  // Pad to the cube faces, not the voxel centres (island.js facts convention).
  const half = CUBE / 2;
  bbox[0] -= half;
  bbox[1] -= half;
  bbox[2] -= half;
  bbox[3] += half;
  bbox[4] += half;
  bbox[5] += half;
  const centroid = [(bbox[0] + bbox[3]) / 2, (bbox[1] + bbox[4]) / 2, (bbox[2] + bbox[5]) / 2];
  return {
    voxels,
    parts,
    bbox,
    centroid,
    extent: {
      width: bbox[3] - bbox[0],
      height: bbox[4] - bbox[1],
      depth: bbox[5] - bbox[2],
    },
  };
}

// The lit-solid material: flat faces, one tone step per plane, no specular, no texture. The key
// is above-left at about 45°, a third fill from the right; depth fogs to the void (frame.md ·
// Light, Materials 1).
function litSolidMaterial(THREE) {
  return new THREE.ShaderMaterial({
    uniforms: {
      fogColor: { value: new THREE.Color(PALETTE.void) },
      fogNear: { value: FOG_NEAR },
      fogFar: { value: FOG_FAR },
      keyDir: { value: new THREE.Vector3(-0.55, 0.72, 0.43).normalize() },
      fillDir: { value: new THREE.Vector3(0.8, -0.1, 0.35).normalize() },
    },
    vertexShader: /* glsl */ `
      varying vec3 vColor;
      varying vec3 vNormal;
      varying float vDepth;
      void main() {
        vColor = instanceColor;
        vNormal = normalize(normalMatrix * mat3(instanceMatrix) * normal);
        vec4 local = instanceMatrix * vec4(position, 1.0);
        vec4 mv = modelViewMatrix * local;
        vDepth = -mv.z;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 fogColor;
      uniform float fogNear;
      uniform float fogFar;
      uniform vec3 keyDir;
      uniform vec3 fillDir;
      varying vec3 vColor;
      varying vec3 vNormal;
      varying float vDepth;
      void main() {
        vec3 n = normalize(vNormal);
        // Island's lit-solid floor: the base plane keeps 0.82 of the token, the key and the
        // right fill only step it up; shaded faces stay solid, they do not fall to a dark gap.
        float key = 0.82 + 0.18 * max(dot(n, keyDir), 0.0);
        float fill = 0.16 * max(dot(n, fillDir), 0.0);
        vec3 lit = vColor * (key + fill);
        float fog = smoothstep(fogNear, fogFar, vDepth);
        gl_FragColor = vec4(mix(lit, fogColor, fog), 1.0);
      }
    `,
  });
}

function glowSprite(THREE) {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 64;
  const ctx = sprite.getContext("2d");
  const glow = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  glow.addColorStop(0, rgba(PALETTE.core, 0.9));
  glow.addColorStop(0.45, rgba(PALETTE.core, 0.4));
  glow.addColorStop(1, rgba(PALETTE.core, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 64, 64);
  const texture = new THREE.CanvasTexture(sprite);
  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  return new THREE.Sprite(material);
}

// The mount contract (film/layers/world.html) reads `{ object, park, play, sharp, flat, soft }`:
// `park` docks the head, `play(since)` poses the hold. `sharp` is the focus point in object-local
// coords; the mount does `object.localToWorld` before measuring the camera distance to it. The
// body stands upright, so `flat` is false. `soft(frame)` carries the probe's own gather law:
// the B hold is crisp; the A fling and C leave wear the 12 px near-band gather (probe index.html
// · dofAt), ramped over 8-frame smoothsteps so the radius does not jump in one frame. It overrides
// the beat law once mounted.
// Signature stays compatible with the probe's `makeGrootBody(THREE)`: a bare number in the second
// slot is the legacy seed; an options object carries an optional seed third.
export function makeGrootBody(THREE, options = {}, seed) {
  const bodySeed = typeof options === "number" ? options : (seed ?? 13013);
  const plan = planBody(bodySeed);
  const group = new THREE.Group();
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const pos = new THREE.Vector3();
  const size = new THREE.Vector3();
  const col = new THREE.Color();

  // The body voxels: one InstancedMesh, one draw call, per-instance token colour.
  const boxGeo = new THREE.BoxGeometry(CUBE, CUBE, CUBE);
  const bodyMesh = new THREE.InstancedMesh(boxGeo, litSolidMaterial(THREE), plan.voxels.length);
  bodyMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  bodyMesh.frustumCulled = false;
  const bodyColor = new THREE.Color(PALETTE.dust);
  plan.voxels.forEach((v, i) => {
    col.copy(bodyColor).multiplyScalar(v.shade);
    bodyMesh.setColorAt(i, col);
  });
  bodyMesh.instanceColor.needsUpdate = true;
  group.add(bodyMesh);

  // The strand frame: the bones, static from the first frame, in strand token. Its geometry is a
  // clone so the two meshes carry their own instance colour.
  const boneGeo = boxGeo.clone();
  const boneMesh = new THREE.InstancedMesh(boneGeo, litSolidMaterial(THREE), BONES.length);
  boneMesh.frustumCulled = false;
  const boneColor = new THREE.Color(PALETTE.strand);
  BONES.forEach((bone, i) => {
    pos.set(...bone.c);
    size.set(...bone.s);
    m.compose(pos, q, size);
    boneMesh.setMatrixAt(i, m);
    boneMesh.setColorAt(i, boneColor);
  });
  boneMesh.instanceColor.needsUpdate = true;
  group.add(boneMesh);

  // The exit: one sphere per part, grown as the body voxels contract. No fade — the shape turns.
  const sphereGeo = new THREE.SphereGeometry(1, 18, 12);
  const sphereMesh = new THREE.InstancedMesh(sphereGeo, litSolidMaterial(THREE), plan.parts.length);
  sphereMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  sphereMesh.frustumCulled = false;
  plan.parts.forEach((part, i) => {
    col.copy(bodyColor).multiplyScalar(0.95);
    sphereMesh.setColorAt(i, col);
  });
  sphereMesh.instanceColor.needsUpdate = true;
  group.add(sphereMesh);

  // The head stand-in: the probe's own glow at the park point, where the last part joins. The
  // beam's real head waits for the mount.
  const park = new THREE.Vector3(0, plan.bbox[4] + 0.18, 0);
  const headCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 14, 10),
    new THREE.MeshBasicMaterial({ color: PALETTE.core }),
  );
  headCore.position.copy(park);
  const headGlow = glowSprite(THREE);
  headGlow.position.copy(park);
  headGlow.scale.set(1.1, 1.1, 1);
  group.add(headCore, headGlow);

  const rest = new THREE.Vector3();
  const arrive = new THREE.Vector3();
  const centroid = new THREE.Vector3();
  const scale = new THREE.Vector3();

  // The mount (`film/layers/world.html`) calls `play(since)` with `since` in frames since the
  // arrival pulse; this verb is authored on window-local seconds. Map frames back to local
  // seconds: f0 (`since` = −16) → t = 0, the window end → t = 160/30.
  const FPS = 30;
  const ARRIVE_OFFSET = 16; // CHANGE.arrive: frames from f0 to the arrival pulse
  function play(since) {
    const t = Math.min(Math.max((since + ARRIVE_OFFSET) / FPS, 0), 160 / FPS);
    const morph = easeOutCubic(clamp01((t - T_EXIT) / MORPH));
    plan.voxels.forEach((v, i) => {
      const part = plan.parts[v.part];
      if (t < part.join) {
        scale.set(0, 0, 0);
        pos.set(0, 0, 0);
        m.compose(pos, q, scale);
        bodyMesh.setMatrixAt(i, m);
        return;
      }
      const u = easeOutCubic(clamp01((t - part.join) / SETTLE));
      rest.set(v.x, v.y, v.z);
      arrive.set(...part.arrive);
      centroid.set(...part.centroid);
      // Drop in from the arrival offset, seat onto the frame; in the exit, contract toward the
      // part's centroid as the sphere takes over.
      pos.copy(rest).addScaledVector(arrive, 1 - u);
      pos.lerp(centroid, morph * 0.55);
      const s = (0.55 + 0.45 * u) * (1 - morph);
      scale.set(s, s, s);
      m.compose(pos, q, scale);
      bodyMesh.setMatrixAt(i, m);
    });
    bodyMesh.instanceMatrix.needsUpdate = true;

    plan.parts.forEach((part, i) => {
      centroid.set(...part.centroid);
      const r = part.radius * morph;
      scale.set(r, r, r);
      m.compose(centroid, q, scale);
      sphereMesh.setMatrixAt(i, m);
    });
    sphereMesh.instanceMatrix.needsUpdate = true;
  }

  play(0);

  // Focus point in object-local coords: the torso core (parts[1] centroid) — the largest stable
  // mass that stays seated through the hold. Reference 053 keeps the body mass sharp; 054 the
  // intact lower sphere reads clear while the breaking upper fragments trail off, so the focus
  // plane sits on the torso, not the head glow (park) or the exit spheres.
  const sharp = new THREE.Vector3(...plan.parts[1].centroid);

  // Probe gather law in film frames: the B hold f1432–1539 is crisp; the A fling (f1408–1431)
  // and C leave (f1540–1567) keep the probe's 12 px near-band gather. Three 8-frame smoothstep
  // ramps (u²(3−2u), same as the s15 lane) so the radius eases instead of snapping in one frame:
  //   · entrance open   f1408 → f1416  0 → 12
  //   · settle to hold  f1424 → f1432 12 → 0
  //   · leave open      f1539 → f1547  0 → 12
  const GATHER_PX = 12;
  const RAMP_FRAMES = 8;
  const ramp = (u) => {
    const x = clamp01(u);
    return x * x * (3 - 2 * x);
  };
  const soft = (frame) => {
    if (frame <= 1416) return GATHER_PX * ramp((frame - 1408) / RAMP_FRAMES);
    if (frame < 1424) return GATHER_PX;
    if (frame <= 1432) return GATHER_PX * (1 - ramp((frame - 1424) / RAMP_FRAMES));
    if (frame < 1539) return 0;
    if (frame <= 1547) return GATHER_PX * ramp((frame - 1539) / RAMP_FRAMES);
    return GATHER_PX;
  };

  // The hold frame at d = 15.401 u, zoom 1: frame height 10.606 u, width 5.966 u (camera.md ·
  // Slot 13). The band share reads the body against space.md · Slot 13's 41.2% × 51.6%.
  const HOLD_DISTANCE = 15.4008;
  const HOLD_FRAME_H = 2 * HOLD_DISTANCE * Math.tan(THREE.MathUtils.degToRad(38) / 2);
  const HOLD_FRAME_W = HOLD_FRAME_H * (1080 / 1920);
  const facts = {
    count: plan.voxels.length,
    parts: plan.parts.length,
    bones: BONES.length,
    spheres: plan.parts.length,
    bbox: plan.bbox,
    centroid: plan.centroid,
    extent: plan.extent,
    bandShare: {
      width: plan.extent.width / HOLD_FRAME_W,
      height: plan.extent.height / HOLD_FRAME_H,
    },
    park: [park.x, park.y, park.z],
  };

  return { object: group, park, play, sharp, soft, flat: false, facts };
}
