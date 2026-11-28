// Stage 5 · slot 14 (Mythos 5 · The world seed) · the candidate field condensing onto one site (K9).
//
// One mechanism: candidates draw in from a wide shell around the origin and settle onto the
// landing ring and the thin ground disc beneath it; a suspended cohort trails overhead through
// the hold so the cloud reads as a volume converging to one site, not a flat ring. The set is
// additive `dust` over `void` — no island, no world token (space.md · Slot 14; K13 the field
// stands from the first frame).
//
// The count is the design page's, not a guess: space.md · Slot 14, the hold f1686 reads
// `obj_n` 46,358 over a bbox of 64.6 % width × 74.6 % height; the tail f1710 fills 99.8 %
// width × 74.6 % height.
//
// Seek purity (K2, K8): every particle's place is a closed form of the absolute time `t`.
// The seed LCG lays out the base, the targets and the phases once, at build; nothing is
// carried from the frame before, and no clock or unseeded chance is read at play time. A seek
// draws the frame from its time alone.
//
// The head glow beside the ring is a probe stand-in: a small ember core with a narrow halo at
// the site's centre, distance-compensated so it does not balloon on the dive. The beam's real
// head parks on this set only when the mount batch places it (C24); the mount replaces this
// sprite, nothing in the device owns the beam.
//
// Authored in the station's frame: x across the picture, y up it, z toward the camera, the
// site at the origin. Lengths are world units at the station's depth; sprite size is in screen
// pixels so it reads at any zoom.
import { PALETTE } from "/film/systems/tokens.js";

// The design's own count: space.md · Slot 14, hold f1686, `obj_n` 46,358.
export const SITE_DUST_COUNT = 46358;

const SEED = 1774;
const DOLLY_DIST = 15.401;
// Material clamp (stage5 · mount): the root loop drives only `play` + the normal shutter path;
// the device's own accum/resolve pass is never called on root, so the additive field has no
// offscreen cap. Each particle's contribution is scaled by this gain instead, so a thick
// overlap stacks toward the dust token instead of clipping to white. Tuned on the root hold
// f1686 against reference 056 (mean 22.1 / lit 10.74%).
const PARTICLE_GAIN = 0.4;

// Stand-in layout (owed to the mount's station frame, C24): the ring radius, the settled
// ground disc, the shell the candidates condense from, and the cohort shares. No design page
// gives these distances; the facts block reports them so the mount can re-home the set.
// C30 mount port: the probe mirror retuned the cohort geometry, split shares, settle/suspended
// timing and band toward the booked hold (probes/s14/film/devices/site-dust.js · LAYOUT). The
// tightened hold reads mean 21.0 luma against the reference f1686's 21.7; the root default's wider
// shell, taller band and ring-heavier split were the pre-tune stand-in.
const LAYOUT = {
  ringRadius: 1.8,
  groundRadius: 3.8,
  shell: { x: 6.4, y: 13, z: 6.4 },
  ringShare: 0.36, // settle on the ring band
  groundShare: 0.34, // settle on the ground disc, centre-biased
  suspendedShare: 0.3, // trail overhead through the hold, the cloud's volume
  ringSegments: 128,
  ringPoints: 160,
  settle: { delayMax: 0.5, spanMin: 1.0, spanMax: 3.4 },
  suspended: { delayMin: 0.5, delayMax: 1.7, spanMin: 4.6, spanMax: 8.6, yMin: 2.2, yMax: 7.5 },
};

// A seeded LCG (stage0/film convention): the layout is reproducible from the seed, never
// from Math.random.
function makeLayout(count) {
  let seed = SEED;
  const chance = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const cohort = new Uint8Array(count); // 0 ring · 1 ground · 2 suspended
  const origin = new Float32Array(count * 3);
  const target = new Float32Array(count * 3);
  const delay = new Float32Array(count);
  const span = new Float32Array(count);
  const jitter = new Float32Array(count * 3);
  const size = new Float32Array(count);
  const bright = new Float32Array(count);

  const { shell, ringRadius, groundRadius, ringShare, groundShare, settle, suspended } = LAYOUT;
  for (let k = 0; k < count; k++) {
    // A uniform point in a unit sphere: direction on the sphere, radius cbrt(chance).
    const u1 = chance();
    const u2 = chance();
    const z = 1 - 2 * u1;
    const ring = Math.sqrt(Math.max(0, 1 - z * z));
    const theta = 2 * Math.PI * u2;
    const rho = Math.cbrt(chance());
    const dirX = ring * Math.cos(theta);
    const dirY = z;
    const dirZ = ring * Math.sin(theta);
    const j = 3 * k;

    const pick = chance();
    const c = pick < ringShare ? 0 : pick < ringShare + groundShare ? 1 : 2;
    cohort[k] = c;

    if (c === 2) {
      // The overhead cohort stays in a narrower column over the site, not a wide shell.
      origin[j] = rho * dirX * shell.x * 0.55;
      origin[j + 1] = suspended.yMin + Math.abs(dirY) * (suspended.yMax - suspended.yMin);
      origin[j + 2] = rho * dirZ * shell.z * 0.55;
    } else {
      origin[j] = rho * dirX * shell.x;
      origin[j + 1] = 1.5 + Math.abs(rho * dirY) * shell.y;
      origin[j + 2] = rho * dirZ * shell.z;
    }

    const ang = chance() * Math.PI * 2;
    if (c === 0) {
      const r = ringRadius * (0.88 + 0.24 * chance());
      target[j] = Math.cos(ang) * r;
      target[j + 1] = 0.15;
      target[j + 2] = Math.sin(ang) * r;
    } else if (c === 1) {
      // Centre-biased: radius follows chance^0.6, so the inner disc reads denser than the rim.
      const r = groundRadius * Math.pow(chance(), 0.6);
      target[j] = Math.cos(ang) * r;
      target[j + 1] = (chance() - 0.5) * 0.6;
      target[j + 2] = Math.sin(ang) * r;
    } else {
      const r = 0.8 * Math.pow(chance(), 0.8);
      target[j] = Math.cos(ang) * r;
      target[j + 1] = 0.3;
      target[j + 2] = Math.sin(ang) * r;
    }

    if (c === 2) {
      delay[k] = suspended.delayMin + chance() * (suspended.delayMax - suspended.delayMin);
      span[k] = suspended.spanMin + chance() * (suspended.spanMax - suspended.spanMin);
      bright[k] = 0.9 + chance() * 0.1;
      size[k] = 3.4 + chance() * 1.6;
    } else {
      delay[k] = chance() * settle.delayMax;
      span[k] = settle.spanMin + chance() * (settle.spanMax - settle.spanMin);
      bright[k] = c === 0 ? 0.8 + chance() * 0.2 : 0.7 + chance() * 0.3;
      size[k] = c === 0 ? 1.8 + chance() * 1.6 : 2.4 + chance() * 1.4;
    }

    jitter[j] = (chance() - 0.5) * 0.12;
    jitter[j + 1] = (chance() - 0.5) * 0.1;
    jitter[j + 2] = (chance() - 0.5) * 0.12;
  }
  return { cohort, origin, target, delay, span, jitter, size, bright };
}

// The stand-in head glow: a 64 px radial sprite, additive `beamPink`, fading to transparent.
// Mapped once; the mount's real beam head replaces this mesh.
function glowTexture(THREE) {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 64;
  const ctx = sprite.getContext("2d");
  const glow = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  glow.addColorStop(0, "rgba(255,241,238,0.95)");
  glow.addColorStop(0.25, "rgba(242,167,184,0.5)");
  glow.addColorStop(1, "rgba(242,167,184,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(sprite);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeSiteDust(THREE, { count = SITE_DUST_COUNT, width = 1080, height = 1920 } = {}) {
  const layout = makeLayout(count);
  const pos = new Float32Array(count * 3);
  const weight = new Float32Array(count);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("aSize", new THREE.BufferAttribute(layout.size, 1));
  geo.setAttribute("aBright", new THREE.BufferAttribute(layout.bright, 1));
  geo.setAttribute("aWeight", new THREE.BufferAttribute(weight, 1));

  const dust = new THREE.Color(PALETTE.dust);
  const voidCol = new THREE.Color(PALETTE.void);
  const mat = new THREE.ShaderMaterial({
    uniforms: { dust: { value: dust }, gain: { value: PARTICLE_GAIN } },
    vertexShader: `
      attribute float aSize;
      attribute float aBright;
      attribute float aWeight;
      varying float vBright;
      void main() {
        vBright = aBright * aWeight;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = aSize;
      }`,
    fragmentShader: `
      uniform vec3 dust;
      uniform float gain;
      varying float vBright;
      void main() {
        // Square sprite (Materials 3): no round mask. The contribution is dust at the
        // particle's own brightness, added linearly; the gain caps the stacked overlap on root
        // (the offscreen resolve pass the probe owns is not driven by the mount).
        gl_FragColor = vec4(dust * vBright * gain, 1.0);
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

  // The landing ring: a thin closed loop of `strand` plus a brighter point ring on the same
  // radius, so the mark survives a blur still. Both sit in the site's ground plane.
  const ringGeo = new THREE.BufferGeometry();
  const ringPts = new Float32Array(LAYOUT.ringSegments * 3);
  for (let i = 0; i < LAYOUT.ringSegments; i++) {
    const a = (i / LAYOUT.ringSegments) * Math.PI * 2;
    ringPts[3 * i] = Math.cos(a) * LAYOUT.ringRadius;
    ringPts[3 * i + 1] = 0.15;
    ringPts[3 * i + 2] = Math.sin(a) * LAYOUT.ringRadius;
  }
  ringGeo.setAttribute("position", new THREE.BufferAttribute(ringPts, 3));
  const ringLineColor = new THREE.Color(PALETTE.strand).multiplyScalar(PARTICLE_GAIN);
  const ringLine = new THREE.LineLoop(
    ringGeo,
    new THREE.LineBasicMaterial({
      color: ringLineColor,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
    }),
  );
  ringLine.frustumCulled = false;
  object.add(ringLine);

  const ringDotGeo = new THREE.BufferGeometry();
  const ringDotPos = new Float32Array(LAYOUT.ringPoints * 3);
  const ringDotSize = new Float32Array(LAYOUT.ringPoints);
  const ringDotBright = new Float32Array(LAYOUT.ringPoints);
  for (let i = 0; i < LAYOUT.ringPoints; i++) {
    const a = (i / LAYOUT.ringPoints) * Math.PI * 2;
    ringDotPos[3 * i] = Math.cos(a) * LAYOUT.ringRadius;
    ringDotPos[3 * i + 1] = 0.15;
    ringDotPos[3 * i + 2] = Math.sin(a) * LAYOUT.ringRadius;
    ringDotSize[i] = 2.4;
    ringDotBright[i] = 0.8;
  }
  ringDotGeo.setAttribute("position", new THREE.BufferAttribute(ringDotPos, 3));
  ringDotGeo.setAttribute("aSize", new THREE.BufferAttribute(ringDotSize, 1));
  ringDotGeo.setAttribute("aBright", new THREE.BufferAttribute(ringDotBright, 1));
  const ringDots = new THREE.Points(
    ringDotGeo,
    new THREE.ShaderMaterial({
      uniforms: { dust: { value: new THREE.Color(PALETTE.strand) }, gain: { value: PARTICLE_GAIN } },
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
        uniform float gain;
        varying float vBright;
        void main() {
          gl_FragColor = vec4(dust * vBright * gain, vBright);
        }`,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
      transparent: true,
    }),
  );
  ringDots.frustumCulled = false;
  object.add(ringDots);

  // Stand-in head: a small ember core with a narrow halo, parked at the ring's centre. Both
  // are distance-compensated in render so the dive does not blow them up into a ball.
  const headAnchor = new THREE.Vector3(0, 0.9, 0);
  // Focus point in object-local coords: the converged site core — ring/ground centre at the
  // cohort target height. Reference 056's sharp read is the bright core the cloud settles onto,
  // not the suspended overhead cohort. The mount does object.localToWorld before measuring focus.
  const sharp = new THREE.Vector3(0, 0.3, 0);
  const headGroup = new THREE.Group();
  const halo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture(THREE),
      color: new THREE.Color(PALETTE.beamPink),
      blending: THREE.AdditiveBlending,
      depthTest: false,
      depthWrite: false,
      transparent: true,
      opacity: 0.3,
    }),
  );
  const core = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture(THREE),
      color: new THREE.Color(PALETTE.core),
      blending: THREE.AdditiveBlending,
      depthTest: false,
      depthWrite: false,
      transparent: true,
      opacity: 0.95,
    }),
  );
  halo.position.copy(headAnchor);
  core.position.copy(headAnchor);
  headGroup.add(halo);
  headGroup.add(core);
  object.add(headGroup);

  // The clamp pass: the field is accumulated additively into a half-float target, then a
  // resolve takes per-channel min against `dust`, so a thick overlap saturates to dust and
  // cannot clip to white. The target clears to `void`, which shows through.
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

  // Pose the field at an absolute time. Pure function of t: the base, targets and phases are
  // layout constants, so the same t always writes the same positions. The brightness weight
  // rises with settle: a candidate in flight reads faint, a settled candidate bright — the
  // first frame's shell stays an embryo, not a fog. Returns the count already settled.
  // The mount (`film/layers/world.html`) calls `play(since)` with `since` in frames since the
  // arrival pulse; this verb is authored on window-local seconds. Map frames back to local
  // seconds: f0 (`since` = −16) → t = 0, the window end → t = 160/30.
  const FPS = 30;
  const ARRIVE_OFFSET = 16; // CHANGE.arrive: frames from f0 to the arrival pulse
  function play(since) {
    const t = Math.min(Math.max((since + ARRIVE_OFFSET) / FPS, 0), 160 / FPS);
    const { origin, target, delay, span, jitter } = layout;
    let settled = 0;
    for (let k = 0; k < count; k++) {
      const j = 3 * k;
      const p = Math.min(Math.max((t - delay[k]) / span[k], 0), 1);
      const e = p * p * (3 - 2 * p); // smoothstep: ease in and ease onto the site
      if (p >= 1) settled++;
      pos[j] = origin[j] + (target[j] - origin[j]) * e + jitter[j] * e;
      pos[j + 1] = origin[j + 1] + (target[j + 1] - origin[j + 1]) * e + jitter[j + 1] * e;
      pos[j + 2] = origin[j + 2] + (target[j + 2] - origin[j + 2]) * e + jitter[j + 2] * e;
      weight[k] = 0.5 + 0.5 * e;
    }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.aWeight.needsUpdate = true;
    return settled;
  }

  // Render the field at an instant: accumulate into the target, resolve clamped to dust onto
  // the canvas. The composition owns the camera and the renderer. `since` is the mount's frames
  // since the arrival pulse, the same unit `play` takes; the resolve pass is the channel-wise
  // min against the dust token so a thick overlap cannot clip to white.
  function render(renderer, camera, since) {
    const settled = play(since);

    // Keep the stand-in's apparent size pinned to the hold distance: scale follows the
    // camera's distance so the close dive cannot turn the ember into a ball.
    const k = camera.position.distanceTo(headAnchor) / DOLLY_DIST;
    halo.scale.set(0.16 * k, 0.16 * k, 1);
    core.scale.set(0.07 * k, 0.07 * k, 1);

    renderer.setRenderTarget(accum);
    renderer.setClearColor(voidCol, 1);
    renderer.clear(true, false, false);
    renderer.render(object, camera);
    renderer.setRenderTarget(null);
    renderer.render(resolveScene, resolveCam);
    return settled;
  }

  const facts = {
    count,
    ringRadius: LAYOUT.ringRadius,
    groundRadius: LAYOUT.groundRadius,
    shell: [LAYOUT.shell.x, LAYOUT.shell.y, LAYOUT.shell.z],
    cohorts: {
      ring: LAYOUT.ringShare,
      ground: LAYOUT.groundShare,
      suspended: LAYOUT.suspendedShare,
    },
    seed: SEED,
    ringPoints: LAYOUT.ringPoints,
    ringSegments: LAYOUT.ringSegments,
    tokens: { dust: count, strand: LAYOUT.ringPoints + LAYOUT.ringSegments },
    worldTokens: 0,
    standInHead:
      "Small ember core + narrow beamPink halo at the ring centre, distance-compensated; the beam's real head waits for the mount (C24).",
  };

  // The mount contract (film/layers/world.html): `park` docks the head at the ring's centre;
  // `glow` stays for the probe, which reads the stand-in head group directly. The field is a
  // suspended cloud over void, not a tabletop, so `flat` is false. The probe carried no gather
  // curve: once this slot enters DOF_NODES the generic arrive→focusEnd window (1584→1592) owns
  // the entrance pull-focus at DOF_RADIUS_MAX, and the hold/dive stay sharp. `soft` stays
  // undefined so that generic law stands; the focus point is the site core (`sharp` above).
  return {
    object,
    points,
    glow: headGroup,
    park: headAnchor,
    play,
    render,
    count,
    facts,
    soft: undefined,
    sharp,
    flat: false,
  };
}
