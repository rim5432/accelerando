// Stage 5 · film-owned device module · the voxel world (K9, K10; choices.md · C26).
//
// This module owns the act's voxel world: the instanced terrain field with its lattice, its
// sky and its dawn. K9 hands on "the voxel world with its lattice, its sky and its dawn, built
// first by the head probe, its T1.1 (slot 15)"; K10: "The voxel world is one system. The frame's
// opening, its island and its landing use it, and build none." The mount batch hangs this device
// on the film's layers; this pass mounts nothing (K22, C24).
//
// Mount ruling (report-s15.md · world adjudication): this file is the single adopted body. The
// s15 probe's bright daylight body (smaller pond, lifted tokens, shorter fog, raised ambient and
// fill, grass threshold 0.88) was ported in; the head/s16/s17 probe copies are read-only frozen
// mirrors and are NOT kept in sync here. Probe copies must not be edited from the mount batch.

// Stage 5 · T1.1 probe · the voxel island, whole.
//
// One instanced field: every terrain cube, every tree, the pond and the strata cone below
// live in a single InstancedMesh on one box geometry — one draw call for the terrain.
// Cubes are untextured, one size, no rotation; tone comes from the key's normal angle and
// the distance depth tone, never a texture. The only solid tokens are leaf, loam and water;
// the sky token stays on the 2D sky canvas behind the world.
//
// The cone carries three strata shades inside the loam family (top / middle / deep); these
// are per-instance colour scales of the loam token, not a fifth token.
//
// `buildIsland` returns the mesh plus a `facts` block of world-scale numbers the camera line
// (T1.2) reads when it re-homes its stand-in key poses into the island's own frame: the bbox
// and ground plane, the disc centre and edge radius, the pond, the hill peaks, the tree
// heights, and the per-token instance count. The draw call count is read off
// `renderer.info.render.calls` in the index; this module does not own the renderer.
//
// Debt: the world extent, voxel side, hill profile, pond size, tree count and cone depth are
// stand-in numbers no design page gives. They are re-homed into the station frame by the
// mount batch (C24 · T6.1). The stand-in camera distance and height live in modules/pose.js,
// owed to the slot's own camera line (T1.2).

const LAYOUT = {
  voxel: 0.5, // cube side, world units; one size for every instance
  rx: 12, // island half-extent along x, world units
  rz: 13, // island half-extent along z, world units
  cone: 20, // strata depth under the centre, world units, tapering to the rim
  waterLevel: 1.25, // pond surface height, world units
  treeCount: 14,
  seed: 1728,
};

// Hill stands: centre (x, z) and gaussian sigma. Named here so the facts block can report
// their measured peaks.
const HILLS = [
  { center: [-5, -3], sigma: 3.4, amp: 5.0 }, // block hill, left
  { center: [4, 2], sigma: 2.6, amp: 3.6 }, // block hill, right
  { center: [1, -6], sigma: 2.2, amp: 2.6 }, // block hill, back
];

// Fly corridor: a low valley cut along the axis for the phase-A low fly-through.
// The band's ground is capped to `cap`; the side hills keep their stands. The
// half-width covers the A path's drift to its K2 end (x ≈ 3), not just the
// axis. Trees are kept outside the band plus a `clear` margin so no canopy
// hangs over the flight line. Facts report the band range, its tallest ground
// column and the nearest trunk distance for the camera line to re-ground its
// key poses.
const CORRIDOR = { xHalf: 3, zMin: -4, zMax: 12, cap: 2.5, clear: 3 };

// Pond: set in the front half the low fly-through crosses (the stand look runs −z from the
// station); not behind the camera. Kept inside the corridor so the A pass reads one near-shore
// patch, not a water band across the frame.
const POND = { center: [0, 6.2], rx: 3.8, rz: 3.0 };

// Strata bands down the cone, depth in world units below the ground plane. Three loam
// shades, no fifth token.
const STRATA = [
  { to: 5, shade: 1.0 },
  { to: 12, shade: 0.72 },
  { to: Infinity, shade: 0.5 },
];

// Daylight lift over the frozen palette: the hold is the act's brightest station (K5 reads on
// the brightest sky), and the daylight world is kept by design (aesthetic.md §15, K6) — the
// tokens move toward a lit afternoon, not toward the reference's washed-out sky. Adopted body
// for the mounted film (mount ruling, report-s15.md · world adjudication); the probe copies are
// read-only mirrors of this one.
const TOKEN = {
  leaf: "#8CCE6B",
  loam: "#C69A76",
  water: "#6FA5CC",
};

// The 2D sky canvas and the depth fog share one value so the far band fades to the same air it
// sits in.
const SKY_TONE = "#CBD8E4";

// Seeded LCG: the layout is reproducible from the seed alone — no Math.random, no clock.
function lcg(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function gauss(x, z, cx, cz, sigma) {
  const dx = x - cx;
  const dz = z - cz;
  return Math.exp(-(dx * dx + dz * dz) / (2 * sigma * sigma));
}

function strataShade(depthU) {
  for (const band of STRATA) if (depthU <= band.to) return band.shade;
  return STRATA[STRATA.length - 1].shade;
}

// The field shader: instance token colour, one key term by normal angle, a third fill from
// the right, and a depth tone toward the sky so the far band reads as atmosphere.
function fieldMaterial(THREE) {
  return new THREE.ShaderMaterial({
    uniforms: {
      keyDir: { value: new THREE.Vector3(-0.45, 0.8, 0.4).normalize() },
      fillDir: { value: new THREE.Vector3(0.5, 0.2, -0.6).normalize() },
      fogColor: { value: new THREE.Color(SKY_TONE) },
      fogNear: { value: 24 },
      fogFar: { value: 95 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vColor;
      varying vec3 vNormal;
      varying float vDepth;

      void main() {
        vColor = instanceColor;
        vNormal = normalize(normalMatrix * normal);
        vec4 local = instanceMatrix * vec4(position, 1.0);
        vec4 mv = modelViewMatrix * local;
        vDepth = -mv.z;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 keyDir;
      uniform vec3 fillDir;
      uniform vec3 fogColor;
      uniform float fogNear;
      uniform float fogFar;

      varying vec3 vColor;
      varying vec3 vNormal;
      varying float vDepth;

      void main() {
        vec3 n = normalize(vNormal);
        // An ambient floor keeps the relief side faces out of shadow on the top-down reveal:
        // the key/fill alone leave every wall dark, the read as a close-up instead of the disc.
        float key = 0.85 + 0.15 * max(dot(n, keyDir), 0.0);
        float fill = 0.25 * max(dot(n, fillDir), 0.0);
        float amb = 0.46;
        float fog = smoothstep(fogNear, fogFar, vDepth);
        vec3 col = vColor * (amb + key * 0.55 + fill);
        col = mix(col, fogColor, fog);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

// Pure layout: the voxel list and the facts block, no THREE. Split out so the world-scale
// numbers can be read headlessly and re-homed without a renderer.
export function planIsland() {
  const rand = lcg(LAYOUT.seed);
  const V = LAYOUT.voxel;
  const RX = LAYOUT.rx;
  const RZ = LAYOUT.rz;
  const voxels = [];
  const columns = [];

  const nx = Math.round(RX / V);
  const nz = Math.round(RZ / V);

  for (let kx = -nx; kx <= nx; kx++) {
    for (let kz = -nz; kz <= nz; kz++) {
      const x = kx * V;
      const z = kz * V;
      const r = Math.sqrt((x / RX) ** 2 + (z / RZ) ** 2);
      if (r > 1) continue;

      // Terrain height in world units; hills ride on a 3.5 u base with a little relief.
      let hU = 3.5;
      for (const hill of HILLS)
        hU += hill.amp * gauss(x, z, hill.center[0], hill.center[1], hill.sigma);
      hU += (rand() - 0.5) * 1.2;

      const pondP = ((x - POND.center[0]) / POND.rx) ** 2 + ((z - POND.center[1]) / POND.rz) ** 2;
      const pond = pondP < 1;
      const shore = !pond && pondP < 1.28;
      const inCorridor = Math.abs(x) <= CORRIDOR.xHalf && z >= CORRIDOR.zMin && z <= CORRIDOR.zMax;
      if (inCorridor) hU = Math.min(hU, CORRIDOR.cap);
      if (pond)
        hU = 0.5; // one bed layer; the water voxel sits on top of it
      else if (shore)
        hU = Math.min(hU, 1.5); // low sandy bank around the water
      else if (r > 0.82) hU = Math.min(hU, 2.0); // sandy cliff band at the rim
      hU = Math.max(0.5, hU);
      const layers = Math.max(1, Math.round(hU / V));

      // Strata cone below: deepest under the centre, tapering off toward the rim. Each voxel
      // carries its depth-band shade; the three bands read as shelves from the side.
      const coneU = LAYOUT.cone * Math.max(0, 1 - r * r);
      const coneLayers = Math.round(coneU / V);
      for (let d = 1; d <= coneLayers; d++) {
        voxels.push({ x, y: -d, z, token: "loam", shade: strataShade(d * V) });
      }

      // Soil body; the top voxel is leaf where the grass cover runs, loam on cliff and sand.
      for (let y = 0; y < layers; y++) {
        const top = y === layers - 1;
        const token = top && !pond && r <= 0.88 ? "leaf" : "loam";
        voxels.push({ x, y, z, token, shade: 1 });
      }
      if (pond) {
        const wy = Math.max(0, Math.round(LAYOUT.waterLevel / V - 0.5));
        voxels.push({ x, y: wy, z, token: "water", shade: 1 });
      }

      columns.push({ x, z, hU, layers, r, pond, grass: !pond && r <= 0.88 && hU >= 3 });
    }
  }

  // Block trees: a loam trunk and a leaf canopy cross, spaced apart on the grassy columns.
  const spots = columns.filter((c) => c.grass);
  for (let i = spots.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [spots[i], spots[j]] = [spots[j], spots[i]];
  }
  const trees = [];
  const pondClear = Math.hypot(POND.rx, POND.rz) + 1.5;
  const canopyArm = 2 * V;
  const treeRectDist = (x, z) => {
    const dx = Math.max(Math.abs(x) - CORRIDOR.xHalf, 0);
    const dz = Math.max(CORRIDOR.zMin - z, 0, z - CORRIDOR.zMax);
    return Math.hypot(dx, dz);
  };
  const clearDist = CORRIDOR.clear + canopyArm;
  for (const c of spots) {
    if (trees.length >= LAYOUT.treeCount) break;
    if (Math.hypot(c.x - POND.center[0], c.z - POND.center[1]) < pondClear) continue;
    if (treeRectDist(c.x, c.z) < clearDist) continue;
    if (trees.some((t) => Math.hypot(t.x - c.x, t.z - c.z) < 3.2)) continue;
    trees.push(c);
  }
  const ARM = 2 * V; // canopy cross arm reach, world units (kept at the v1 tree scale)
  let trunkMin = Infinity;
  let trunkMax = 0;
  let treeTopY = 0;
  for (const c of trees) {
    const trunkU = 1.5 + rand() * 0.5;
    const trunkLayers = Math.max(3, Math.round(trunkU / V));
    trunkMin = Math.min(trunkMin, trunkLayers);
    trunkMax = Math.max(trunkMax, trunkLayers);
    for (let y = c.layers; y < c.layers + trunkLayers; y++)
      voxels.push({ x: c.x, y, z: c.z, token: "loam", shade: 1 });
    const cy = c.layers + trunkLayers;
    treeTopY = Math.max(treeTopY, (cy + 1 + 0.5) * V);
    voxels.push({ x: c.x, y: cy, z: c.z, token: "leaf", shade: 1 });
    voxels.push({ x: c.x, y: cy + 1, z: c.z, token: "leaf", shade: 1 });
    voxels.push({ x: c.x + ARM, y: cy, z: c.z, token: "leaf", shade: 1 });
    voxels.push({ x: c.x - ARM, y: cy, z: c.z, token: "leaf", shade: 1 });
    voxels.push({ x: c.x, y: cy, z: c.z + ARM, token: "leaf", shade: 1 });
    voxels.push({ x: c.x, y: cy, z: c.z - ARM, token: "leaf", shade: 1 });
    voxels.push({ x: c.x + ARM, y: cy, z: c.z + ARM, token: "leaf", shade: 1 });
    voxels.push({ x: c.x + ARM, y: cy, z: c.z - ARM, token: "leaf", shade: 1 });
    voxels.push({ x: c.x - ARM, y: cy, z: c.z + ARM, token: "leaf", shade: 1 });
    voxels.push({ x: c.x - ARM, y: cy, z: c.z - ARM, token: "leaf", shade: 1 });
  }

  const byToken = { leaf: 0, loam: 0, water: 0 };
  let minX = Infinity;
  let minY = Infinity;
  let minZ = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  let maxZ = -Infinity;

  for (const v of voxels) {
    const cy = (v.y + 0.5) * V;
    byToken[v.token] += 1;
    minX = Math.min(minX, v.x - V / 2);
    maxX = Math.max(maxX, v.x + V / 2);
    minY = Math.min(minY, cy - V / 2);
    maxY = Math.max(maxY, cy + V / 2);
    minZ = Math.min(minZ, v.z - V / 2);
    maxZ = Math.max(maxZ, v.z + V / 2);
  }

  // Measured hill peaks: the tallest grassy column inside each hill's sigma stand.
  const hills = HILLS.map((hill) => {
    const near = columns.filter(
      (c) => Math.hypot(c.x - hill.center[0], c.z - hill.center[1]) <= hill.sigma,
    );
    const peakLayers = near.reduce((acc, c) => Math.max(acc, c.layers), 0);
    return {
      center: [hill.center[0], 0, hill.center[1]],
      sigma: hill.sigma,
      peakY: round2(peakLayers * V + V / 2),
    };
  });

  // Corridor facts: the axis band the phase-A fly-through crosses, its tallest
  // ground column, and how far the nearest trunk sits outside the band.
  const bandCols = columns.filter(
    (c) => Math.abs(c.x) <= CORRIDOR.xHalf && c.z >= CORRIDOR.zMin && c.z <= CORRIDOR.zMax,
  );
  const maxGroundY = round2(bandCols.reduce((acc, c) => Math.max(acc, c.hU), 0));
  const rectDist = (px, pz) => {
    const dx = Math.max(Math.abs(px) - CORRIDOR.xHalf, 0);
    const dz = Math.max(CORRIDOR.zMin - pz, 0, pz - CORRIDOR.zMax);
    return Math.hypot(dx, dz);
  };
  const nearestTreeDist = trees.length
    ? round2(Math.min(...trees.map((t) => rectDist(t.x, t.z))))
    : null;
  const treesInBand = trees.filter(
    (t) => Math.abs(t.x) <= CORRIDOR.xHalf && t.z >= CORRIDOR.zMin && t.z <= CORRIDOR.zMax,
  ).length;

  const facts = {
    voxel: V,
    groundY: 0, // soil body sits on y = 0; the strata cone hangs below it
    bbox: {
      min: [round2(minX), round2(minY), round2(minZ)],
      max: [round2(maxX), round2(maxY), round2(maxZ)],
      extent: [round2(maxX - minX), round2(maxY - minY), round2(maxZ - minZ)],
    },
    disc: {
      center: [0, 0, 0], // the point the top-down reveal aims at
      rx: RX,
      rz: RZ,
      edgeRadius: round2((RX + RZ) / 2),
    },
    pond: {
      center: [POND.center[0], round2(LAYOUT.waterLevel + V / 2), POND.center[1]],
      rx: POND.rx,
      rz: POND.rz,
    },
    hills,
    strata: {
      tones: STRATA.length,
      shades: STRATA.map((b) => b.shade),
      family: "loam",
    },
    corridor: {
      x: [-CORRIDOR.xHalf, CORRIDOR.xHalf],
      z: [CORRIDOR.zMin, CORRIDOR.zMax],
      cap: CORRIDOR.cap,
      maxGroundY,
      nearestTreeDist,
      treesInBand,
    },
    trees: {
      count: trees.length,
      trunkMin: trunkMin === Infinity ? 0 : trunkMin,
      trunkMax,
      topY: round2(treeTopY),
    },
    tokens: byToken,
  };

  return { voxels, facts, byToken, count: voxels.length, trees, columns };
}

export function buildIsland(THREE) {
  const { voxels, facts, byToken, count } = planIsland();
  const V = LAYOUT.voxel;
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(V, V, V), fieldMaterial(THREE), count);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const s = new THREE.Vector3(1, 1, 1);
  const p = new THREE.Vector3();
  const col = new THREE.Color();
  const base = new THREE.Color();

  voxels.forEach((v, i) => {
    p.set(v.x, (v.y + 0.5) * V, v.z);
    m.compose(p, q, s);
    mesh.setMatrixAt(i, m);
    base.set(TOKEN[v.token]);
    col.copy(base).multiplyScalar(v.shade ?? 1);
    mesh.setColorAt(i, col);
  });
  mesh.instanceMatrix.needsUpdate = true;
  mesh.instanceColor.needsUpdate = true;
  mesh.frustumCulled = false;

  // The mount contract (film/layers/world.html): `park` is the disc centre the top-down reveal
  // aims at (facts.disc.center); the world stands whole and carries no time verb, so `play` is a
  // no-op. It is a tabletop terrain — ground in the local x-z plane, rise along +y — so `flat`
  // follows the board precedent.
  const park = new THREE.Vector3();
  const play = () => {};

  // Focus anchor: the disc centre on the ground plane (facts.disc.center) — the point the C-nadir
  // reveal aims straight down at. `world.html · dofAt` maps this local point through
  // `object.localToWorld` and measures the focus distance from the live camera. It MUST be
  // non-null: the first dofAt gate is `!sharp → radius 0`, so a null sharp keeps the slot sharp
  // even when the node is in DOF_NODES.
  const sharp = new THREE.Vector3(0, 0, 0);

  // Device-owned depth tier (probe s15 · dofAt): A low pass 12 px, B crane/pull-back 26 px
  // (= DOF_RADIUS_MAX, systems/depth.js), C reveal hold 0. `soft(frame)` runs after the beat
  // table in `dofAt` and overrides the radius wholesale, so the curve is this module's own and
  // the two beat boundaries ride an 8-frame smoothstep (`u²(3−2u)`) instead of a radius step.
  // `frame` is the absolute film frame; windows: A f1728–1799, B f1800–1857, C f1858–1887.
  const DOF = { a: 12, b: 26, c: 0, fB0: 1800, fC0: 1858, ramp: 8 };
  const smooth01 = (u) => {
    const v = Math.min(Math.max(u, 0), 1);
    return v * v * (3 - 2 * v);
  };
  const soft = (frame) => {
    const { a, b, c, fB0, fC0, ramp } = DOF;
    if (frame < fB0 - ramp / 2) return a;
    if (frame < fB0 + ramp / 2)
      return a + (b - a) * smooth01((frame - (fB0 - ramp / 2)) / ramp);
    if (frame < fC0 - ramp / 2) return b;
    if (frame < fC0 + ramp / 2)
      return b + (c - b) * smooth01((frame - (fC0 - ramp / 2)) / ramp);
    return c;
  };

  // Six-key mount contract (film/layers/world.html): object, park, play, sharp, flat, soft.
  return { object: mesh, park, play, sharp, flat: true, soft, count, byToken, facts };
}

function round2(n) {
  return Math.round(n * 100) / 100;
}
