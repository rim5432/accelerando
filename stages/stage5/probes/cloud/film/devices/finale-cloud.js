// Stage 5 · T1.3 / T9.1, slot 18 (Navier–Stokes) · the finale particle cloud (K9).
//
// The act's second particle family, after slot 14's candidate field: two lobes of
// square `dust` sprites drifting over `void`, additive and clamped so a thick overlap
// saturates to `dust` and never to white (frame.md · Materials 3; space.md · Slot 18,
// state 2 "the particle cloud, two lobes drifting").
//
// The count is the design page's, not a guess: space.md · Slot 18, the cloud hold
// f2150 (71.67 s) reads `obj_n` 71,584 over a bbox of 97.5 % width × 67.0 % height.
// Slot 18 is the act's longest scene — f2208–2432, 224 frames / 7.467 s, the only
// window over 160 frames (plan.md · The act's nodes) — so this is the count the
// longest scene's field needs.
//
// Seek purity (K2, K8): every particle's position is a closed form of the absolute
// time `t`. The seed LCG lays out the base and the phases once, at build; nothing is
// carried from the frame before, and no clock or unseeded chance is read at play time.
// A seek draws the frame from its time alone.
//
// Authored in the station's frame (systems/camera.js): x across the picture, y up it,
// z toward the camera, the origin between the two lobes. Lengths are world units at the
// station's depth; sprite size is in screen pixels so it reads at any zoom.
import { PALETTE } from "/film/systems/tokens.js";

// The design's own count: space.md · Slot 18, cloud hold f2150, `obj_n` 71,584.
export const FINALE_CLOUD_COUNT = 71584;

const SEED = 1950;
// Lobe centres in the station frame, and each lobe's ellipsoid axes (world units).
const LOBES = [
  { centre: [-1.7, -1.0, -0.5], axis: [1.5, 2.8, 1.2], phase: 0 },
  { centre: [1.7, -1.0, 0.5], axis: [1.5, 2.8, 1.2], phase: Math.PI },
];
const DRIFT = {
  x: 0.3, // u: lobe centre's sideways wander
  y: 0.18, // u: vertical wander
  z: 0.2, // u: depth wander
  rate: 0.21, // rad/s: the centre's own slow drift
};

// A seeded LCG (stage0/film convention): the layout is reproducible from the seed,
// never from Math.random.
function makeLayout(count) {
  let seed = SEED;
  const chance = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const lobe = new Uint8Array(count);
  const base = new Float32Array(count * 3);
  const phase = new Float32Array(count);
  const amp = new Float32Array(count);
  const rate = new Float32Array(count);
  const size = new Float32Array(count);
  const bright = new Float32Array(count);

  const half = Math.floor(count / 2);
  for (let k = 0; k < count; k++) {
    lobe[k] = k < half ? 0 : 1;
    // A uniform point in a unit sphere: direction on the sphere, radius cbrt( chance ).
    const u1 = chance();
    const u2 = chance();
    const z = 1 - 2 * u1;
    const ring = Math.sqrt(Math.max(0, 1 - z * z));
    const theta = 2 * Math.PI * u2;
    const rho = Math.cbrt(chance());
    const dirX = ring * Math.cos(theta);
    const dirY = z;
    const dirZ = ring * Math.sin(theta);
    const { axis } = LOBES[lobe[k]];
    base[3 * k] = rho * dirX * axis[0];
    base[3 * k + 1] = rho * dirY * axis[1];
    base[3 * k + 2] = rho * dirZ * axis[2];
    phase[k] = chance() * Math.PI * 2;
    amp[k] = 0.12 + chance() * 0.25;
    rate[k] = 0.5 + chance() * 0.7;
    size[k] = 1.4 + chance() * 1.8;
    bright[k] = 0.35 + chance() * 0.5;
  }
  return { lobe, base, phase, amp, rate, size, bright };
}

export function makeFinaleCloud(
  THREE,
  { count = FINALE_CLOUD_COUNT, width = 1080, height = 1920 } = {},
) {
  const layout = makeLayout(count);
  const pos = new Float32Array(count * 3);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("aSize", new THREE.BufferAttribute(layout.size, 1));
  geo.setAttribute("aBright", new THREE.BufferAttribute(layout.bright, 1));

  const dust = new THREE.Color(PALETTE.dust);
  const voidCol = new THREE.Color(PALETTE.void);
  const mat = new THREE.ShaderMaterial({
    uniforms: { dust: { value: dust } },
    vertexShader: `
      attribute float aSize;
      attribute float aBright;
      varying float vBright;
      void main() {
        vBright = aBright;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = aSize;
      }`,
    fragmentShader: `
      uniform vec3 dust;
      varying float vBright;
      void main() {
        // Square sprite (Materials 3): no round mask. The contribution is dust at the
        // particle's own brightness; the resolve below caps the sum at dust.
        gl_FragColor = vec4(dust * vBright, vBright);
      }`,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: false,
    transparent: true,
  });

  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  const object = new THREE.Group();
  object.add(points);

  // The clamp pass: the cloud is accumulated additively into a half-float target, then
  // a resolve takes per-channel min against `dust`, so a thick overlap saturates to
  // dust and cannot clip to white. The target clears to `void`, which shows through.
  const accum = new THREE.WebGLRenderTarget(width, height, {
    type: THREE.HalfFloatType,
    depthBuffer: false,
    stencilBuffer: false,
  });
  const resolveScene = new THREE.Scene();
  const resolveCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const resolveMat = new THREE.ShaderMaterial({
    uniforms: {
      accum: { value: accum.texture },
      dust: { value: dust },
      voidCol: { value: voidCol },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }`,
    fragmentShader: `
      uniform sampler2D accum;
      uniform vec3 dust;
      uniform vec3 voidCol;
      varying vec2 vUv;
      void main() {
        vec3 c = texture2D(accum, vUv).rgb;
        // Additive sum over the void, capped channel-wise at the dust token.
        c = min(max(c, voidCol), dust);
        gl_FragColor = vec4(c, 1.0);
      }`,
    depthTest: false,
    depthWrite: false,
  });
  resolveScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), resolveMat));

  // Pose the field at an absolute time. Pure function of t: the base and phases are
  // layout constants, so the same t always writes the same positions.
  function play(t) {
    const { lobe, base, phase, amp, rate } = layout;
    for (let k = 0; k < count; k++) {
      const L = LOBES[lobe[k]];
      const ph = phase[k];
      const driftX = DRIFT.x * Math.sin(DRIFT.rate * t + L.phase);
      const driftY = DRIFT.y * Math.sin(0.17 * t + L.phase + 1.3);
      const driftZ = DRIFT.z * Math.cos(0.19 * t + L.phase + 1.5);
      const cx = L.centre[0] + driftX;
      const cy = L.centre[1] + driftY;
      const cz = L.centre[2] + driftZ;
      // A slow lobe turn about y, closed form; the per-particle breathing rides on top.
      const turn = 0.1 * t + ph * 0.05;
      const cos = Math.cos(turn);
      const sin = Math.sin(turn);
      const bx = base[3 * k];
      const bz = base[3 * k + 2];
      const rx = bx * cos + bz * sin;
      const rz = -bx * sin + bz * cos;
      const j = 3 * k;
      pos[j] = cx + rx + amp[k] * Math.sin(rate[k] * t + ph);
      pos[j + 1] = cy + base[j + 1] + amp[k] * Math.cos(0.8 * rate[k] * t + ph * 1.7);
      pos[j + 2] = cz + rz + amp[k] * Math.sin(0.9 * rate[k] * t + ph * 0.6);
    }
    geo.attributes.position.needsUpdate = true;
  }

  // Render the cloud at an instant: accumulate into the target, resolve clamped to
  // dust onto the canvas. The composition owns the camera and the renderer.
  function render(renderer, camera, t) {
    play(t);
    renderer.setRenderTarget(accum);
    renderer.setClearColor(voidCol, 1);
    renderer.clear(true, false, false);
    renderer.render(object, camera);
    renderer.setRenderTarget(null);
    renderer.render(resolveScene, resolveCam);
  }

  const park = new THREE.Vector3();
  return { object, points, park, play, render, count };
}
