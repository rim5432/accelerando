// Stage 5 · slot 14 — the world seed: the finished model comes down to a point, and the world is
// generated directly from that point. The scene follows the original's mechanics by the owner's ruling
// (按原片来, 2026-11-30), read frame by frame against the original at f1644–1700.
//
// Scene 13's lineage does not end at the seam: this device mounts it (devices/self-build.js · makeLineage,
// "s14") and it runs its last two cycles here by the original — bowl 3 closes over ball 3 into ball 4 (f1577),
// pulse 3 steps the column down-right (peak f1584), ball 4's crown throws up bowl 4, which closes into the seed
// (f1614), pulse 4 lands it at the working place (f1621) and its core lights. The seed alone swells to 1.84 u
// (f1646), draws in to 1.06 u by f1670, and implodes on its core in four frames: a dot at f1674. The shell's
// lattice folds onto a ring round the dot at f1676 — the original's halo, a band of wire and not a drawn
// annulus — widening and thinning out. The island itself is not born at the dot: once the camera has craned up
// to its overlook (f1700) the ground paves itself in from nothing, from one edge point — the rim under the stand —
// column by column across the whole island, each at its own time, near first and the far side still rising at
// the slot's end (from f1688; devices/island-model.js · START, timed by island-birth.js), drawn by
// devices/one-world.js. There is no second terrain.
// The prompt is staged as a bare caret (the reference's in-world string is its author's and is not
// reproduced). The head's return is the beam's: from f1652 this device hands the film's own head a point on the
// curve a unit above its station, so the line stands through the island's centre with the head over it — out
// of the stand's frame, never pulled down onto the dot (the owner, 2026-12-01). The rain is the beam's.
// The window ends with the camera over the plain, handing slot 15 its world.
//
// Mount: flat (a tabletop world) — world.html places it in the device frame; the lineage stands where slot 13
// left it, s13's dock, and the device parks that dock's offset; the lineage draws its own exposure (`pass`).
// facts carries the mount and hand-off numbers for the camera line and slot 15.
import { PALETTE, rgba } from "/film/systems/tokens.js";
import { EXIT, makeLineage } from "/film/devices/self-build.js";
import { makeCameraSystem } from "/film/systems/camera.js";
import { frontAt } from "/film/devices/island-birth.js";
import { FILM, NODES } from "/film/timing.js";

const F0 = 1568; // window open
const PULSE = 1584; // CHANGE.arrive — play(since) is frames since here
const IGNITE = 1619; // the core ignites, abruptly, by 1620
const GROW_0 = 1620; // the seed grows alone, camera still
const SPIRAL_0 = 1670; // the mesh implodes on its core, centre holding
const SPIRAL_END = 1674; // two bright dots stacked on the line
const DOTS_FRAME = 1674;
const RING_0 = 1676; // the ring opens round the dot
const RING_FULL = 1682;
const RING_FADE_0 = 1692;
const RING_GONE = 1702;
const BIRTH_0 = 1688; // the first column lifts, at the rim under the stand, the ring's rim gone thin
const CORE_FADE_0 = 1712; // the dot goes under the ground that rises through it, the island's start column
const CORE_GONE = 1722;
const CARET_0 = 1678; // the bare caret types mid-right; fades f1722–1726
const CARET_FADE_0 = 1722;
const CARET_GONE = 1726;
const PEN_0 = 1652; // the head returns (the beam's business; this device only feeds it a point)

// Scene 13's hand-off state at f1568, derived from self-build's EXIT — the one swap point.
export const ENTRY = {
  bowl: [EXIT.bowl.centre[0], EXIT.bowl.centre[1]],
  bowlR: EXIT.bowl.rimRadius / Math.sqrt(1 - EXIT.bowl.open ** 2),
  bowlOpen: EXIT.bowl.open, // the rim sits this share of the rim radius above the equator
  ball: [EXIT.ball.centre[0], EXIT.ball.centre[1]],
  ballR: EXIT.ball.radius,
  ballSubdiv: EXIT.ball.subdiv,
  tip: [EXIT.tip.centre[0], EXIT.tip.centre[1]],
  tipR: EXIT.tip.radius,
  tipSubdiv: EXIT.tip.subdiv,
  falling: [EXIT.falling.from, EXIT.falling.to],
};
// The seed: the re-woven bowl, its measures on the fine reading (261→330 capture px wide).
export const SEED = {
  centre: [0, 0.7],
  R: 1.62,
  R_GROWN: 1.84, // 67 % of the frame's width at the stand
  core: 0.21, // the upper dot's visible radius (r≈17 capture px)
  ignite: IGNITE,
  wire: PALETTE.wire,
  coreColor: PALETTE.core,
};
// The two dots the spiral ends as, stacked on the line (capture (240,427) r≈17, (237,493) r≈15);
// the ring opens in the air above them, and the core rises into its upper centre by f1680.
const DOTS = {
  frame: DOTS_FRAME,
  upper: [0, 0.85],
  lower: [-0.04, -0.04],
  rUpper: 0.205,
  rLower: 0.18,
};
const CORE_TOP = [0.22, DOTS.upper[1]]; // the dot stays at the ring's centre: the island's top-centre
const SPARK_X = 0.22; // where the curve meets the island's top-centre
const RING = { x: 0.22, y: DOTS.upper[1], r0: 0.67, r1: 1.5 }; // the band: a unit ball folding to ≈240×100 at f1682, round the dot
const RING_Y = RING.y;
const RING_Z = -0.2;
export const DOT_Y = DOTS.upper[1]; // the dot's level above the dock: the island's top-centre, where its middle column rises
export const GROUND_Y = DOT_Y - 2.5; // the island's origin above the dock — its corridor floor (island-local 2.5 u) at the dot
const FRAME_BOTTOM = -6.3; // device u: below this a self is out of the picture at the stand
export const BIRTH_CENTRE = [RING.x, 0]; // island-local xz: where the dot stands on the island
export const HEAD_RISE = 1; // units the head stands above its station on the curve: clear of the stand's frame

// The island's front is island-birth.js's, a wave from the model's start at the rim while the camera holds the
// overlook; the ring above is the shell's rim round the dot, this device's.
export const BIRTH_FRAME = BIRTH_0;

// The film's head, on the curve a little above the station the island hangs on — the point a pen hands it.
export function headAbove(rig, rise = HEAD_RISE) {
  const y = rig.deviceFrame(NODES.find((n) => n.id === "s14")).origin.y + rise;
  let a = 0.9;
  let b = 1.1;
  for (let i = 0; i < 48; i++) {
    const m = (a + b) / 2;
    if (rig.curve.pointAt(m).y < y) a = m;
    else b = m;
  }
  return rig.curve.pointAt((a + b) / 2);
}

const clamp01 = (p) => Math.min(Math.max(p, 0), 1);
const smooth = (p) => {
  const x = clamp01(p);
  return x * x * (3 - 2 * x);
};
const seg = (f, a, b) => clamp01((f - a) / (b - a));
const lerp = (a, b, u) => a + (b - a) * u;

// ── geodesic shells ──────────────────────────────────────────────────────────────────────────
const ICO_T = (1 + Math.sqrt(5)) / 2;

function geodesic(n) {
  const raw = [
    [-1, ICO_T, 0],
    [1, ICO_T, 0],
    [-1, -ICO_T, 0],
    [1, -ICO_T, 0],
    [0, -1, ICO_T],
    [0, 1, ICO_T],
    [0, -1, -ICO_T],
    [0, 1, -ICO_T],
    [ICO_T, 0, -1],
    [ICO_T, 0, 1],
    [-ICO_T, 0, -1],
    [-ICO_T, 0, 1],
  ];
  const verts = raw.map(([x, y, z]) => {
    const l = Math.hypot(x, y, z) || 1;
    return [x / l, y / l, z / l];
  });
  const faces = [
    [0, 11, 5],
    [0, 5, 1],
    [0, 1, 7],
    [0, 7, 10],
    [0, 10, 11],
    [1, 5, 9],
    [5, 11, 4],
    [11, 10, 2],
    [10, 7, 6],
    [7, 1, 8],
    [3, 9, 4],
    [3, 4, 2],
    [3, 2, 6],
    [3, 6, 8],
    [3, 8, 9],
    [4, 9, 5],
    [2, 4, 11],
    [6, 2, 10],
    [8, 6, 7],
    [9, 8, 1],
  ];
  const byKey = new Map();
  const pts = [];
  const id = (v) => {
    const k = `${v[0].toFixed(5)},${v[1].toFixed(5)},${v[2].toFixed(5)}`;
    let i = byKey.get(k);
    if (i === undefined) {
      i = pts.length;
      byKey.set(k, i);
      pts.push(v);
    }
    return i;
  };
  const edges = new Map();
  const link = (a, b) => {
    const k = a < b ? `${a},${b}` : `${b},${a}`;
    if (!edges.has(k)) edges.set(k, [a, b]);
  };
  for (const [ai, bi, ci] of faces) {
    const A = verts[ai];
    const B = verts[bi];
    const C = verts[ci];
    const grid = [];
    for (let i = 0; i <= n; i++) {
      grid[i] = [];
      for (let j = 0; j <= n - i; j++) {
        const k = n - i - j;
        const v = [
          (A[0] * i + B[0] * j + C[0] * k) / n,
          (A[1] * i + B[1] * j + C[1] * k) / n,
          (A[2] * i + B[2] * j + C[2] * k) / n,
        ];
        const l = Math.hypot(v[0], v[1], v[2]) || 1;
        grid[i][j] = id([v[0] / l, v[1] / l, v[2] / l]);
      }
    }
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n - i; j++) {
        const a = grid[i][j];
        const b = grid[i + 1][j];
        const c = grid[i][j + 1];
        link(a, b);
        link(b, c);
        link(c, a);
        if (i + j <= n - 2) {
          const d = grid[i + 1][j + 1];
          link(b, d);
          link(d, c);
        }
      }
    }
  }
  return { pts, edges: [...edges.values()] };
}

// Fixed-axis ribbon: one double-sided quad per edge, the width axis the first reference axis
// (world up, then z, then x) that projects onto the edge's perpendicular plane, fixed at build
// (devices/self-build.js law) — DoubleSide, so either face shows. `keep` filters edges, which is
// how the open bowl is cut from the full shell.

// LineSegments positions for a unit wire sphere.
function linePositions(pts, edges) {
  const pos = new Float32Array(edges.length * 6);
  let e = 0;
  for (const [a, b] of edges) {
    pos[e++] = pts[a][0];
    pos[e++] = pts[a][1];
    pos[e++] = pts[a][2];
    pos[e++] = pts[b][0];
    pos[e++] = pts[b][1];
    pos[e++] = pts[b][2];
  }
  return pos;
}

function radialTexture(THREE, stops) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function stripesTexture(THREE) {
  const canvas = document.createElement("canvas");
  canvas.width = 32;
  canvas.height = 48;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = PALETTE.wire;
  const bars = [2, 4, 2, 6, 3, 2, 5, 2, 4, 1, 3, 2];
  let x = 1;
  for (let i = 0; i < bars.length && x < 31; i++) {
    ctx.fillRect(x, 2, bars[i], 44);
    x += bars[i] + 1 + ((i * 7) % 3);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ── the device ───────────────────────────────────────────────────────────────────────────────
export function makeWorldSeed(THREE, materials = {}) {
  const group = new THREE.Group();
  const lineage = makeLineage(THREE, "s14"); // the self-build, continuing
  group.add(lineage.object);
  const DoubleSide = THREE.DoubleSide ?? 2;

  const glowMaterial = (opacity) => {
    const m = new THREE.MeshBasicMaterial({
      color: new THREE.Color(SEED.wire),
      transparent: true,
      opacity,
      side: DoubleSide,
      depthWrite: false,
    });
    m.blending = THREE.AdditiveBlending;
    return m;
  };

  // A drawn line that is not the beam is `wire` (frame.md · Light and Materials): the look's
  // line material where the mount supplies it, additive over the dark.
  const wireMaterial = (opacity) => {
    const m =
      typeof materials.line === "function"
        ? materials.line(opacity)
        : new THREE.LineBasicMaterial({
            color: new THREE.Color(PALETTE.wire),
            transparent: opacity < 1,
            opacity,
          });
    m.transparent = true;
    m.opacity = opacity;
    m.depthWrite = false;
    m.blending = THREE.AdditiveBlending;
    return m;
  };

  // The seed's body: a soft light behind and before its lattice, which is the lineage's own.
  const fogBack = new THREE.Mesh(new THREE.SphereGeometry(0.96, 32, 24), glowMaterial(0));
  fogBack.material.side = THREE.BackSide ?? 1;
  const fogFront = new THREE.Mesh(new THREE.SphereGeometry(0.96, 32, 24), glowMaterial(0));
  fogBack.visible = fogFront.visible = false;
  fogBack.frustumCulled = fogFront.frustumCulled = false;
  group.add(fogBack, fogFront);

  const coreTex = radialTexture(THREE, [
    [0, rgba("#FFFFFF", 1)],
    [0.3, rgba(SEED.coreColor, 0.85)],
    [0.6, rgba("#FFE0B0", 0.22)],
    [1, rgba("#FFE0B0", 0)],
  ]);
  const dotMat = () =>
    new THREE.SpriteMaterial({
      map: coreTex,
      transparent: true,
      depthWrite: false,
      opacity: 0,
      blending: THREE.AdditiveBlending,
    });
  const core = new THREE.Sprite(dotMat()); // ignites at f1616; the upper dot; the ring; the spark
  core.material.depthTest = false; // the ember rides over the first block that rises under it
  const dotLower = new THREE.Sprite(dotMat()); // the lower dot of the stacked pair
  core.visible = dotLower.visible = false;
  core.visible = dotLower.visible = false;
  group.add(core, dotLower);

  // The earlier selves that stay near the lower left through the spiral and the ring (the pair the
  // original keeps at capture (228,690) r≈40 and (280,640) r≈37 at f1674), and one lower self that sinks out
  // early: the lineage's own wire.
  const wireGeo = (() => {
    const g = geodesic(ENTRY.ballSubdiv ?? 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(linePositions(g.pts, g.edges), 3));
    return geometry;
  })();
  const SELVES = [
    { r: 0.5, x: -0.15, y0: -0.97, sink: 0.029, fade0: 1692 },
    { r: 0.46, x: 0.5, y0: -0.85, sink: 0.0175, fade0: 1692 },
    { r: 0.3, x: 0.3, y0: -1.9, sink: 0.11, fade0: 1650 },
  ];
  const selves = SELVES.map(() => {
    const mesh = new THREE.LineSegments(wireGeo, wireMaterial(0));
    mesh.visible = false;
    mesh.frustumCulled = false;
    group.add(mesh);
    return mesh;
  });

  // The small striped bar element beside the line.
  const barH = 0.33;
  const bar = new THREE.Mesh(
    new THREE.PlaneGeometry((32 / 48) * barH, barH),
    new THREE.MeshBasicMaterial({
      map: stripesTexture(THREE),
      transparent: true,
      depthWrite: false,
      opacity: 0,
      side: DoubleSide,
    }),
  );
  bar.visible = false;
  group.add(bar);

  // The staged prompt: a bare caret, no text (the reference's string is its author's). It drifts
  // right as the sentence would type and floats over the scene, so it does not test depth.
  const caret = new THREE.Mesh(
    new THREE.PlaneGeometry(0.03, 0.17),
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(PALETTE.ember),
      transparent: true,
      depthWrite: false,
      depthTest: false,
      opacity: 0,
    }),
  );
  caret.visible = false;
  group.add(caret);

  // The shell's rim: the seed's own lattice folds onto a ring round the dot as the mesh implodes — a band of
  // wire, never a drawn annulus — widens past the newborn ground and thins to a hairline as it goes; a soft
  // halo of the same light rides just under it.
  const shellWire = (() => {
    const g = geodesic(ENTRY.ballSubdiv ?? 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(linePositions(g.pts, g.edges), 3));
    return geometry;
  })();
  const ringMat = new THREE.ShaderMaterial({
    uniforms: {
      fold: { value: 0 },
      radius: { value: RING.r0 },
      band: { value: 0.22 },
      alpha: { value: 0 },
      color: { value: new THREE.Color(PALETTE.wire) },
    },
    vertexShader: /* glsl */ `
      uniform float fold;
      uniform float radius;
      uniform float band;
      void main() {
        vec2 across = normalize(position.xz + vec2(1e-5, 0.0));
        vec3 rim = vec3(across.x * radius, position.y * band, across.y * radius);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(mix(position * 0.67, rim, fold), 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform float alpha;
      uniform vec3 color;
      void main() {
        gl_FragColor = vec4(color, alpha);
        #include <colorspace_fragment>
      }`,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const ring = new THREE.LineSegments(shellWire, ringMat);
  const halo = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.MeshBasicMaterial({
      map: radialTexture(THREE, [
        [0, rgba(PALETTE.wire, 0)],
        [0.8, rgba(PALETTE.wire, 0)],
        [0.92, rgba(PALETTE.wire, 0.45)],
        [1, rgba(PALETTE.wire, 0)],
      ]),
      transparent: true,
      opacity: 0,
      side: DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  halo.rotation.x = -Math.PI / 2;
  ring.visible = halo.visible = false;
  ring.frustumCulled = halo.frustumCulled = false;
  group.add(ring, halo);

  // ── the pose, a closed form of the absolute film frame ─────────────────────────────────────
  const centre = new THREE.Vector3();

  // The seed's radius by frame (the lineage's own table) and its body's light: lit once its bowl has
  // closed, gone as the lattice draws in.
  function seedState(f) {
    const R =
      1.35 +
      0.28 * smooth(seg(f, 1621, 1628)) +
      0.43 * smooth(seg(f, 1628, 1646)) -
      0.34 * smooth(seg(f, 1646, 1652)) -
      0.38 * smooth(seg(f, 1652, 1666)) -
      0.67 * smooth(seg(f, SPIRAL_0, SPIRAL_END));
    const fogA = 0.18 * smooth(seg(f, 1608, 1618)) * (1 - smooth(seg(f, SPIRAL_0, SPIRAL_END)));
    return { R, fogA };
  }

  function pose(f) {
    const { R, fogA } = seedState(f);
    centre.set(SEED.centre[0], SEED.centre[1], 0);

    fogBack.visible = fogFront.visible = fogA > 0.01;
    if (fogBack.visible) {
      fogBack.position.copy(centre);
      fogFront.position.copy(centre);
      fogBack.scale.setScalar(R);
      fogFront.scale.setScalar(R);
      fogBack.material.opacity = fogA * 0.55;
      fogFront.material.opacity = fogA;
    }

    // The core: absent until it ignites abruptly at f1616–1618; the seed's centre through the
    // growth; the upper dot at the implosion's end, standing at the ring's centre while the island
    // rises round it; fading at ground level by the seam.
    const igniteA = smooth(seg(f, IGNITE, IGNITE + 1));
    const toDot = smooth(seg(f, SPIRAL_END - 2, SPIRAL_END + 1));
    const rise = smooth(seg(f, 1675, 1680));
    const coreX = lerp(lerp(SEED.centre[0], DOTS.upper[0], toDot), CORE_TOP[0], rise);
    const coreY = lerp(lerp(SEED.centre[1], DOTS.upper[1], toDot), CORE_TOP[1], rise);
    const coreY2 = coreY;
    const coreX2 = coreX;
    // Visible radii: the growth's core ≈28 capture px, the dot ≈17.
    const visR = lerp(0.22, DOTS.rUpper, toDot);
    const coreA = igniteA * (1 - seg(f, CORE_FADE_0, CORE_GONE));
    core.visible = coreA > 0.01;
    if (core.visible) {
      core.position.set(coreX2, coreY2, -0.45 * rise);
      const S = (2 * visR) / 0.3; // sprite half-width for a 0.3 bright fraction
      core.scale.set(S, S * 0.91, 1);
      core.material.opacity = Math.max(coreA, 0.95 * igniteA);
    }
    // The lower dot of the stacked pair, bright at the spiral's end, gone as the ring opens.
    const lowerA =
      smooth(seg(f, DOTS_FRAME - 2, DOTS_FRAME + 1)) * (1 - smooth(seg(f, 1678, 1680)));
    dotLower.visible = lowerA > 0.01;
    if (dotLower.visible) {
      dotLower.position.set(DOTS.lower[0], DOTS.lower[1], 0);
      const S = (2 * DOTS.rLower) / 0.45;
      dotLower.scale.set(S, S * 0.91, 1);
      dotLower.material.opacity = lowerA;
    }

    // The earlier selves hang below the seed and sink out of the frame through the growth.
    const selfA = 0.8 * smooth(seg(f, 1646, 1656));
    SELVES.forEach((s, i) => {
      const mesh = selves[i];
      const y = s.y0 - s.sink * Math.max(0, f - GROW_0);
      const a = selfA * (1 - smooth(seg(f, s.fade0, s.fade0 + 10)));
      mesh.visible = a > 0.01 && y + s.r > FRAME_BOTTOM;
      if (!mesh.visible) return;
      mesh.position.set(s.x, y, 0.2);
      mesh.scale.setScalar(s.r);
      mesh.material.opacity = a;
    });

    // The small bars glyph beside the line, left of the dots at the spiral's end.
    const barA = 0.6 * smooth(seg(f, 1584, 1596)) * (1 - smooth(seg(f, 1690, 1700)));
    bar.visible = barA > 0.01;
    if (bar.visible) {
      bar.position.set(-0.31, -1.54 - 0.2 * smooth(seg(f, GROW_0, SPIRAL_END)), 0.2);
      bar.material.opacity = barA;
    }

    // The lattice folds onto the ring as the mesh implodes; the ring widens past the newborn ground, thins
    // to a hairline and fades as the camera cranes up over the rim.
    const ringR =
      lerp(RING.r0, RING.r1, smooth(seg(f, RING_0, RING_FULL))) +
      0.1 * Math.min(18, Math.max(0, f - RING_FULL));
    const ringA =
      0.9 * smooth(seg(f, RING_0 - 3, RING_0 - 1)) * (1 - smooth(seg(f, RING_FADE_0, RING_GONE)));
    ring.visible = ringA > 0.01;
    halo.visible = ring.visible;
    if (ring.visible) {
      ring.position.set(RING.x, RING_Y + 0.03, RING_Z);
      halo.position.set(RING.x, RING_Y, RING_Z);
      halo.scale.setScalar(ringR);
      halo.material.opacity = 0.5 * ringA;
      ringMat.uniforms.fold.value = smooth(seg(f, SPIRAL_END, RING_0 + 2));
      ringMat.uniforms.radius.value = ringR;
      ringMat.uniforms.band.value =
        lerp(0.22, 0.05, smooth(seg(f, RING_0, RING_0 + 10))) *
        (1 - 0.7 * seg(f, RING_0 + 10, RING_GONE));
      ringMat.uniforms.alpha.value = ringA;
    }

    // The bare caret, blinking, typed f1678–1698, faded by f1726.
    const caretA =
      smooth(seg(f, CARET_0, CARET_0 + 2)) * (1 - smooth(seg(f, CARET_FADE_0, CARET_GONE)));
    caret.visible = caretA > 0.01;
    if (caret.visible) {
      caret.position.set(lerp(1.32, 1.62, seg(f, 1692, 1700)), 1.49, 1.2);
      caret.material.opacity = caretA * (Math.sin(f * 0.9) > -0.2 ? 1 : 0.25);
    }

    facts.current.front = f >= BIRTH_0 ? frontAt(f - BIRTH_0) : 0; // blocks from the rim block
    facts.current.ring = ring.visible ? ringR : 0;
    facts.current.R = R;
    facts.current.frame = f;
    facts.current.capTop = DOT_Y;
  }

  function play(since) {
    lineage.play(since);
    pose(PULSE + since);
  }

  // From its return the head stands on the curve above the island's station, in this device's frame: the line
  // runs up through the island's centre to it (film/layers/world.html keeps the tube lit to this point).
  const headLocal = new THREE.Vector3();
  function pen(since) {
    if (PULSE + since < PEN_0) return null;
    return headLocal.copy(headAbove(rig)).applyMatrix4(group.matrixWorld.clone().invert());
  }

  const ramp = smooth;
  function soft(frame) {
    if (frame < IGNITE) return 12;
    if (frame < PEN_0 + 1) return 0;
    if (frame < 1665) return 12 * ramp((frame - PEN_0 - 1) / 8);
    if (frame < RING_0 + 6) return 16;
    return 0; // the overlook reads the generation crisply: a blur over the newborn field hazed every block
  }

  const sharp = new THREE.Vector3(0, DOT_Y, 0);
  // The lineage stands where slot 13 left it, s13's dock, and the window's path holds that stand: the mount
  // puts the device's `park` on the dock it finds (world.html), so the device parks s13's dock's offset in
  // this frame's axes.
  const rig = makeCameraSystem(THREE);
  const frame = rig.deviceFrame(NODES.find((n) => n.id === "s14"));
  const was = rig.stationFrameAt((NODES.find((n) => n.id === "s13").change.arrive + 1) / FILM.fps);
  const park = frame.origin.clone().sub(was.origin).applyMatrix4(frame.basis.clone().transpose());

  const facts = {
    slot: "s14",
    entry: ENTRY,
    seed: SEED,
    dots: DOTS,
    ring: {
      x: RING.x,
      y: RING_Y,
      r0: RING.r0,
      r1: RING.r1,
      opens: RING_0,
      kind: "the shell's lattice, folded",
    },
    head: { rise: HEAD_RISE, from: PEN_0 },
    groundY: GROUND_Y,
    dotY: DOT_Y,
    sparkX: SPARK_X,
    birth: {
      centre: BIRTH_CENTRE,
      first: BIRTH_0,
      order: "island-birth.js: the front from the rim block under the stand, a column rising whole",
    },
    system:
      "the block world (island-model.js, drawn by one-world.js through island-view.js), generated from one edge point",
    handoff:
      "slot 15 flies the island this device bore; s14's camera ends coming down onto its plain (device y " +
      DOT_Y.toFixed(2) +
      ")",
    current: { front: 0, body: 0, ring: 0, R: 0, frame: F0, capTop: DOT_Y },
  };
  return { object: group, park, play, pass: lineage.pass, pen, sharp, flat: true, soft, facts };
}
