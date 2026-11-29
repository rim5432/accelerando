// Stage 5 · slot 18 · the four-state equation-to-terrain hand-off. Clauses: stage5/A45 (one
// continuity across four states: typed equation, particle cloud, orb, rising terrain, handed
// off without a cut; one beam line and one head run through all four, the continuity is the line,
// not an edit), stage5/A46 (the equation is flat ink; the cloud is additive clamped dust; the orb
// is emissive `core`; the terrain is the instanced field in dust and wire tones, no world token),
// stage5/A47 (the verb: glyphs scatter into particles, the cloud condenses to the orb, the orb
// whites out and bursts radially, the thinning field hands its matter to the terrain rising
// below), stage5/A48 (the proof does not close in the picture: no settled result, no
// proof-complete line, no model label beside the beam), stage5/A49 (copy of the prior slot's
// settled cloud; neither the picture nor the copy settles a claim), stage5/A50 (the terrain rises
// from below and is the only ground the node builds; the first three states float over `void`).
//
// One node, one shot, no cut: the typed equation scatters into the slot-14 settled cloud, the
// cloud contracts to the orb, the orb whites out and bursts radially, and the thinning field
// hands its matter to the rising terrain.
//
// The particle field is the slot-14 cloud, copied from `./finale-cloud.js`, not rebuilt: the same
// 71,584 two-lobe additive dust particles, seed LCG 1950, half-float accumulate clamped to
// `dust`. This module owns only the four-state lifecycle laid over that settled field.
//
// Seek purity: every particle's place is a closed form of the absolute time `t`. The
// lifecycle anchors and delays are laid out once at build by this module's own seeded LCG; the
// cloud base is snapshotted once from the settled module's seed. Nothing is carried from the
// frame before, and no clock or unseeded chance is read at play time.
//
// The beam line and the head here are the probe's own stand-ins: the film's beam layer
// and its real head wait for the mount. The reference world strings — the proof-complete line,
// the Lean / No-goals readout, the two model labels, the day reel — are not faked here; they
// wait for stage 1's strings at the mount.
//
// Stand-in: the four state beats, orb radius, terrain profile and anchors are stand-in numbers
// owed to the mount batch, stage5/T11.
import { PALETTE, rgba } from "/film/systems/tokens.js";
import { makeFinaleCloud, FINALE_CLOUD_COUNT } from "./finale-cloud.js";

// This module's own lifecycle seed (the cloud keeps 1950; this seed lays out the hand-off).
const FLOW_SEED = 2208;

// Phase boundaries (seconds). The design page names the four states and their extents, not the
// beat times; these are reported in `facts` for the mount to re-home.
const PHASE = {
  scatter: 1.5, // the equation breaks into particles
  cloud: 2.1, // the scatter settles into the two-lobe cloud
  contract: 3.3, // the cloud draws into the orb
  orbHold: 4.1,
  whiteout: 4.4, // the orb whites out
  burst: 4.6, // radial burst
  thin: 5.1, // the burst field thins out
  terrain: 5.6, // the terrain rises below
  terrainHold: 6.1,
};

const STAR_COUNT = 240;
const STAR_SEED = 2218;

// Terrain layout: one instanced shell of columns over a seeded grid. The instance
// count is the shell's own, reported in `facts` beside the reference number, not against it.
const TERRAIN = {
  colsX: 30,
  colsZ: 22,
  voxel: 0.32,
  halfX: 4.4,
  halfZ: 3.0,
  baseY: -2.6,
  rise: 0.5, // seconds the columns take to seat after their stagger
  peaks: [
    { c: [-2.0, -1.0], sigma: 1.6, amp: 3.4 },
    { c: [2.2, 0.8], sigma: 1.4, amp: 2.9 },
  ],
};

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
const smooth = (p) => {
  const q = clamp01(p);
  return q * q * (3 - 2 * q);
};

// A seeded LCG (stage0/film convention): the layout is reproducible from the seed, never from
// Math.random.
function lcg(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

// The equation block is placeholder copy: it waits for stage 1's strings at the mount. Three
// stacked rows — main momentum equation, incompressibility condition, boundary / material row —
// so the block fills the station band; the glyphs are not stretched to height, the rows carry it.
const EQUATION_LINES = ["∂u/∂t + (u·∇)u = −(1/ρ)∇p + ν∇²u + f", "∇·u = 0", "u|∂Ω = 0,   ρ, ν > 0"];

function equationTexture(THREE) {
  const font = (size) => `italic 600 ${size}px 'Times New Roman', Georgia, serif`;
  const probe = document.createElement("canvas").getContext("2d");
  // Width first: drop the size until the longest row fits the texture budget; the height
  // follows the row count and line height, never a glyph stretch.
  let size = 78;
  let w = 0;
  while (size > 40) {
    probe.font = font(size);
    w = Math.max(...EQUATION_LINES.map((line) => probe.measureText(line).width));
    if (w <= 1500) break;
    size -= 4;
  }
  const lineH = size * 1.55;
  const padX = 64;
  const padY = 44;
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(w + padX * 2);
  canvas.height = Math.ceil(lineH * EQUATION_LINES.length + padY * 2);
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = PALETTE.paper;
  ctx.font = font(size);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  EQUATION_LINES.forEach((line, i) => {
    ctx.fillText(line, canvas.width / 2, padY + lineH * (i + 0.5));
  });
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return { tex, aspect: canvas.width / canvas.height };
}

function glowTexture(THREE, color) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d");
  const glow = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  glow.addColorStop(0, rgba(color, 0.9));
  glow.addColorStop(0.4, rgba(color, 0.35));
  glow.addColorStop(1, rgba(color, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeEquationFlow(THREE, { width = 1080, height = 1920 } = {}) {
  const object = new THREE.Group();
  const overlay = new THREE.Group();
  object.add(overlay);

  // ── The copied cloud (not rebuilt) ────────────────────────────────────────────────────────
  const cloud = makeFinaleCloud(THREE, {
    count: FINALE_CLOUD_COUNT,
    width,
    height,
  });
  object.add(cloud.object);

  // Snapshot the settled cloud once at build: the hand-off anchors blend onto this base. The
  // snapshot is a closed form of the cloud's own seed, so a seek reads the same base every time.
  cloud.play(0);
  const cloudBase = new Float32Array(cloud.points.geometry.attributes.position.array);

  // ── The hand-off lifecycle layout (this module's own seed) ────────────────────────────────
  const chance = lcg(FLOW_SEED);
  const count = FINALE_CLOUD_COUNT;
  const eqAnchor = new Float32Array(count * 3);
  const burstDir = new Float32Array(count * 3);
  const burstRadius = new Float32Array(count);
  const groundAnchor = new Float32Array(count * 3);
  const delay = new Float32Array(count);
  for (let k = 0; k < count; k++) {
    const j = 3 * k;
    // Equation anchor: a band on the typing line, flat near z = 0.
    eqAnchor[j] = (chance() - 0.5) * 5.0;
    eqAnchor[j + 1] = 1.35 + chance() * 0.6;
    eqAnchor[j + 2] = (chance() - 0.5) * 0.3;
    // Burst direction: a unit-sphere ray; radius carries the ejection distance.
    const u1 = chance();
    const u2 = chance();
    const z = 1 - 2 * u1;
    const ring = Math.sqrt(Math.max(0, 1 - z * z));
    const theta = 2 * Math.PI * u2;
    burstDir[j] = ring * Math.cos(theta);
    burstDir[j + 1] = z;
    burstDir[j + 2] = ring * Math.sin(theta);
    burstRadius[k] = 3.0 + chance() * 2.5;
    // Ground anchor: where the thinning field settles under the rising terrain.
    groundAnchor[j] = (chance() - 0.5) * 8.4;
    groundAnchor[j + 1] = TERRAIN.baseY + chance() * 0.6;
    groundAnchor[j + 2] = (chance() - 0.5) * 5.6;
    delay[k] = chance() * 0.25;
  }

  // ── Star field, the void band behind equation and cloud ─────────────────────────────────
  const starChance = lcg(STAR_SEED);
  const starPos = new Float32Array(STAR_COUNT * 3);
  for (let k = 0; k < STAR_COUNT; k++) {
    starPos[3 * k] = (starChance() - 0.5) * 14;
    starPos[3 * k + 1] = (starChance() - 0.5) * 18;
    starPos[3 * k + 2] = -8 - starChance() * 5;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({
      color: PALETTE.smoke,
      size: 0.05,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  stars.frustumCulled = false;
  overlay.add(stars);

  // ── The typed equation, flat ink on void ─────────────────────────────────────────────────
  const equationArt = equationTexture(THREE);
  const equation = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: equationArt.tex,
      transparent: true,
      depthWrite: false,
    }),
  );
  equation.position.set(0, 1.7, 0);
  equation.scale.set(5.7, 5.7 / equationArt.aspect, 1);
  overlay.add(equation);

  // The beam line: one thin `ember` ray through all four states. Probe stand-in — the film's
  // beam layer parks on this set only when the mount batch places it; this line is not that
  // layer.
  const beamGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(-0.35, -4.6, 0),
    new THREE.Vector3(0.25, 4.6, 0),
  ]);
  const beam = new THREE.Line(
    beamGeo,
    new THREE.LineBasicMaterial({
      color: PALETTE.ember,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  beam.frustumCulled = false;
  overlay.add(beam);

  // The head stand-in: an ember dot with a soft glow on the line. The mounted beam's real head
  // replaces this at the mount; the glow is not the film's device head.
  const head = new THREE.Group();
  const headDot = new THREE.Mesh(
    new THREE.SphereGeometry(0.08, 14, 10),
    new THREE.MeshBasicMaterial({ color: PALETTE.ember }),
  );
  const headGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture(THREE, PALETTE.ember),
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  headGlow.scale.set(0.9, 0.9, 1);
  head.add(headDot, headGlow);
  head.position.set(0.05, 1.5, 0.05);
  // The mount contract (film/layers/world.html): `park` docks the head on the line's stand-in
  // dot; the four-state field names no sharp point and stands upright, so `flat` is false.
  const park = new THREE.Vector3(0.05, 1.5, 0.05);
  overlay.add(head);

  // ── The orb: condensed glowing core, then the white-out ─────────────────────────────────
  const orb = new THREE.Group();
  const orbCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.38, 24, 16),
    new THREE.MeshBasicMaterial({ color: PALETTE.core }),
  );
  const orbGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture(THREE, PALETTE.core),
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  orbGlow.scale.set(1.2, 1.2, 1);
  orb.add(orbCore, orbGlow);
  orb.position.set(0, 0.2, 0);
  orb.visible = false;
  overlay.add(orb);

  // The white-out flash: a full-frame additive bloom over the orb's peak, gone before the
  // thinning settles.
  const flash = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture(THREE, PALETTE.paper),
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  flash.scale.set(6, 10, 1);
  overlay.add(flash);

  // ── The rising terrain: instanced columns in dust and wire tones ──────────────────────────
  const { colsX, colsZ, voxel, halfX, halfZ, baseY, peaks } = TERRAIN;
  const columnCount = colsX * colsZ;
  const terrainMesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(voxel, voxel, voxel),
    new THREE.MeshBasicMaterial({ color: PALETTE.dust }),
    columnCount,
  );
  terrainMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  terrainMesh.frustumCulled = false;
  terrainMesh.visible = false;
  overlay.add(terrainMesh);

  const FLOOR = baseY - 0.1;
  const REST_BELOW = -3.6;
  const wire = new THREE.Color(PALETTE.wire);
  const dustBase = new THREE.Color(PALETTE.dust);
  const terrainChance = lcg(FLOW_SEED + 17);
  const column = {
    x: new Float32Array(columnCount),
    z: new Float32Array(columnCount),
    height: new Float32Array(columnCount),
    delay: new Float32Array(columnCount),
  };
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const pos = new THREE.Vector3();
  const scale = new THREE.Vector3(1, 1, 1);
  const col = new THREE.Color();
  let ci = 0;
  for (let ix = 0; ix < colsX; ix++) {
    for (let iz = 0; iz < colsZ; iz++) {
      const x = -halfX + (ix / (colsX - 1)) * halfX * 2;
      const z = -halfZ + (iz / (colsZ - 1)) * halfZ * 2;
      let h = 0.4 + terrainChance() * 0.5;
      for (const peak of peaks) {
        const dx = x - peak.c[0];
        const dz = z - peak.c[1];
        h += peak.amp * Math.exp(-(dx * dx + dz * dz) / (2 * peak.sigma * peak.sigma));
      }
      column.x[ci] = x;
      column.z[ci] = z;
      column.height[ci] = h;
      column.delay[ci] = terrainChance() * 0.25;
      const mix = Math.min(1, Math.max(0, (h - 1.4) / 1.6));
      col
        .copy(dustBase)
        .lerp(wire, mix)
        .multiplyScalar(0.78 + terrainChance() * 0.22);
      terrainMesh.setColorAt(ci, col);
      ci++;
    }
  }
  terrainMesh.instanceColor.needsUpdate = true;

  // ── The particle field's accumulate-and-clamp resolve (same law as the copied cloud) ─────
  const dust = new THREE.Color(PALETTE.dust);
  const voidCol = new THREE.Color(PALETTE.void);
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
        c = min(max(c, voidCol), dust);
        gl_FragColor = vec4(c, 1.0);
      }`,
    depthTest: false,
    depthWrite: false,
  });
  resolveScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), resolveMat));

  // ── Pose the four states at an absolute time. Pure function of t (local seconds). ────────
  const centre = new THREE.Vector3(0, 0.2, 0);
  const posAttr = cloud.points.geometry.attributes.position;

  // Mount contract (film/layers/world.html): `play(since, ride)` receives `since` in frames
  // since the arrival pulse (systems/change.js · `since = frame - arrive`), not local seconds.
  // The promoted devices map that frame clock onto their own phase clock the same way
  // (site-dust): t = (since + CHANGE.arrive) / FPS, clamped to the slot window. The probe's
  // closed-form render path calls `flow` with seconds directly, so it keeps the raw clock.
  const FPS = 30; // FILM.fps; kept local so the device carries no timing import (K9 one mechanism)
  const ARRIVE_OFFSET = 16; // CHANGE.arrive, frames (systems/change.js)
  const DURATION_SECONDS = 224 / FPS; // slot f2208–2432, 224 frames

  function flow(t) {
    const pScatter = smooth((t - PHASE.scatter) / 0.6);
    const pContract = smooth((t - PHASE.contract) / 0.8);
    const pBurst = smooth((t - PHASE.burst) / 0.5);
    const pThin = smooth((t - PHASE.thin) / 0.5);

    for (let k = 0; k < count; k++) {
      const j = 3 * k;
      const ex = eqAnchor[j];
      const ey = eqAnchor[j + 1];
      const ez = eqAnchor[j + 2];
      let x = ex + (cloudBase[j] - ex) * pScatter;
      let y = ey + (cloudBase[j + 1] - ey) * pScatter;
      let z = ez + (cloudBase[j + 2] - ez) * pScatter;
      x += (centre.x - x) * pContract;
      y += (centre.y - y) * pContract;
      z += (centre.z - z) * pContract;
      const bx = centre.x + burstDir[j] * burstRadius[k];
      const by = centre.y + burstDir[j + 1] * burstRadius[k];
      const bz = centre.z + burstDir[j + 2] * burstRadius[k];
      x += (bx - x) * pBurst;
      y += (by - y) * pBurst;
      z += (bz - z) * pBurst;
      x += (groundAnchor[j] - x) * pThin;
      y += (groundAnchor[j + 1] - y) * pThin;
      z += (groundAnchor[j + 2] - z) * pThin;
      posAttr.array[j] = x;
      posAttr.array[j + 1] = y;
      posAttr.array[j + 2] = z;
    }
    posAttr.needsUpdate = true;

    // The field stands only between the scatter and the terrain hold: absent in the equation
    // state, thins out as the terrain rises.
    cloud.points.visible = t >= PHASE.scatter - 0.05 && t < PHASE.terrainHold - 0.15;

    // The equation fades as the glyphs break; it is gone by the cloud hold.
    equation.material.opacity = 1 - smooth((t - PHASE.scatter) / 0.3);
    equation.visible = equation.material.opacity > 0;

    // The orb: grows out of the contract, holds, blooms through the white-out, then drops at
    // the burst peak.
    const pOrb = smooth((t - PHASE.contract) / 0.8);
    const pWhite = smooth((t - PHASE.whiteout) / 0.2);
    orb.visible = pOrb > 0 && t < PHASE.burst + 0.15;
    if (orb.visible) {
      // The core grows on one closed-form curve out to a past-half-frame white ball: the
      // 0.38 u core scales to r ≈ 1.25 u at the locked-centre distance, and holds that peak
      // through the white-out up to the burst — it does not pull back before the burst.
      const s = 0.15 + 3.55 * pOrb;
      orb.scale.setScalar(s);
      orbGlow.scale.setScalar(2.0 + 3.0 * pWhite);
    }

    // White-out flash: a triangle over the white-out and the burst, thinned by the settle.
    const flashIn = smooth((t - PHASE.whiteout) / 0.15);
    const flashOut = 1 - smooth((t - PHASE.burst) / 0.35);
    flash.material.opacity = Math.max(0, Math.min(flashIn, flashOut)) * 0.45;

    // The terrain: columns seat below the frame, one closed-form rise per column.
    terrainMesh.visible = t >= PHASE.terrain - 0.05;
    if (terrainMesh.visible) {
      for (let i = 0; i < columnCount; i++) {
        const r = smooth((t - PHASE.terrain - column.delay[i]) / TERRAIN.rise);
        const topY = FLOOR + column.height[i];
        const bottomY = REST_BELOW + (FLOOR - REST_BELOW) * r;
        const topYr = REST_BELOW + (topY - REST_BELOW) * r;
        const hgt = Math.max(voxel, topYr - bottomY);
        pos.set(column.x[i], (bottomY + topYr) / 2, column.z[i]);
        scale.set(1, hgt / voxel, 1);
        m.compose(pos, q, scale);
        terrainMesh.setMatrixAt(i, m);
      }
      terrainMesh.instanceMatrix.needsUpdate = true;
    }
  }

  // Mount entry: world.html calls `play(since, ride)` with `since` in frames. Map the frame clock
  // onto the local phase seconds (contract above); `ride` is the arrival knock, unused here.
  function play(since) {
    const t = Math.min(Math.max((since + ARRIVE_OFFSET) / FPS, 0), DURATION_SECONDS);
    flow(t);
  }

  // Render the four states at an instant: the copied cloud accumulates into the half-float
  // target and resolves clamped to dust; the overlay (stars, line, equation, orb, terrain,
  // head) draws over it. The composition owns the camera and the renderer.
  function render(renderer, camera, t, target = null) {
    flow(t);
    // No auto-clear: the resolved cloud must survive the overlay pass. The accum is cleared
    // by hand below; the resolve quad paints the whole target opaque, then the overlay draws
    // over it. A default auto-clear here would wipe the cloud before the overlay renders.
    renderer.autoClear = false;
    renderer.setRenderTarget(accum);
    renderer.setClearColor(voidCol, 1);
    renderer.clear(true, false, false);
    renderer.render(cloud.object, camera);
    renderer.setRenderTarget(target);
    // The resolve quad repaints the colour, but autoClear is off, so the depth buffer is
    // cleared by hand here: otherwise stale depth from an earlier instant or seek occludes
    // the overlay's opaque meshes (head dot, orb core, terrain columns).
    renderer.clear(false, true, false);
    renderer.render(resolveScene, resolveCam);
    renderer.render(overlay, camera);
  }

  const facts = {
    count,
    terrainInstances: columnCount,
    equationRows: EQUATION_LINES.length,
    orbCoreRadius: 0.38,
    orbPeakScale: 3.7,
    phases: { ...PHASE },
    reference: {
      equation: { extentPct: [89.4, 65.5], objN: 709 },
      cloud: { extentPct: [97.5, 67.0], objN: 71584 },
      orb: { extentPct: [70.0, 52.1], objN: 61575 },
      terrain: { extentPct: [99.8, 74.6], objN: 109503 },
    },
    standInBeam:
      "One ember line drawn by this probe through the four states; the film's beam layer waits for the mount (C24).",
    standInHead: "Ember dot and glow on the line; the beam's real head waits for the mount (C24).",
    strings:
      "The proof-complete line, the Lean / No-goals readout, the model labels and the day reel wait for stage 1's strings at the mount (C24); none are faked in this probe.",
  };

  return {
    object,
    overlay,
    cloud,
    orb,
    head,
    park,
    play,
    render,
    count,
    facts,
    // The four-state field names no focus point and no own depth band: sharp opens no plane,
    // soft opens no radius curve (world.html · dofAt); the set stands upright, flat: false.
    sharp: null,
    flat: false,
    soft: null,
  };
}
