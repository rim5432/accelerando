// Stage 5 · T2.1, slot 11 (DeepSeek-R1) · the search tree (K9; one mechanism per file).
//
// The set for slot 11 (`space.md` · Slot 11): a search tree of `wire` links over `void`, one
// path lit from root to its end, the head at the path's front. The unlit branches are the
// candidates not taken; no surface, no solid, no world token. The tree floats — its root sits
// in the lower frame, the crown rises into the upper frame, no plinth, no floor, no shadow
// catcher.
//
// Seek purity (K2, K8): the layout — nodes, links, the chosen lit path, the per-segment seed —
// is laid out once at build by a seeded LCG; every frame's positions are a closed form of the
// absolute time `t`. Nothing is carried from the frame before, and no clock or unseeded chance
// is read at play time. A seek draws the frame from its time alone.
//
// Authored in the station frame (`systems/camera.js`): x across the picture, y up it, z toward
// the camera; the origin near the root. Lengths are world units at the station's depth.
//
// Drawing, revised for the film's own framing (C39): links are ribbons with a world width, not
// `LineBasicMaterial` strokes — a line is one device pixel whatever the world size, which is
// exactly what made the mount read as a hairline fan. Joints are points in world size
// (`sizeAttenuation` on), sized against the same world scale as the ribbons so a joint stays
// readable at the film's hold distance and shrinks honestly when the camera pulls back.
//
// Debt: the branch counts, segment lengths and seed are probe stand-ins (`C24` · T6.1). The head
// itself is not this module's: `film/systems/beam.js` draws it at `park`.
import { PALETTE } from "/film/systems/tokens.js";
import { FILM } from "/film/timing.js";

export const SEARCH_TREE_SEED = 1133;

// The mount hands `play` the frames since the arrival pulse (layers/world.html · `changeAt`);
// the device's own growth clock is seconds from the window's first frame (C37).
const ARRIVE_FRAMES = 16;

const MAX_DEPTH = 11;
const LIT_DEPTH = 5; // the red path stops inside the canopy, not at a leaf (038.jpg)
const LEN0 = 2.1; // u: the root segment's length
const LEN_K = 0.84; // per-depth segment length decay
const GROW_SPREAD = 0.16; // s: between one depth's birth and the next
const GROW_LEN = 0.22; // s: a segment draws out over this
const EXIT_START = 4.1; // s: the streak-and-warp leave begins
const ROOT = [0, -4.2, 0];

// The fork is an angle added to the parent's angle from the trunk, not a nudge to an already
// normalised direction: nudging re-normalises toward +y each generation and the canopy collapses
// into a fan of near-parallel rays (C39).
const DEG_CAP = 0.9; // rad: a limb arcs back before it folds below the horizontal
const TARGET_RIGHT = 1.45; // u: the crown's right bound the probe band set (+1.49 u)
const CROWN_STRETCH_MAX = 1.55; // x-only stretch allowed to reach TARGET_RIGHT

// Ribbon half-width and joint diameter, in world units at the station's depth. At the hold the
// tree's 7.83 u height fills ~66 % of 1920 px, i.e. ~162 px per unit, so a 0.030 u ribbon reads
// ~5 px and a 0.14 u joint ~7 px — the reference's bar and dot weights (038.jpg).
const RIB_HALF = 0.01; // u: ~2.5 px at hold
const JOINT_WIRE = 0.055; // u: diameter, ~7 px at hold
const JOINT_LIT = 0.05; // u

const clamp01 = (p) => Math.min(Math.max(p, 0), 1);

function lcg(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function normalize(v) {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
}

// Pure layout: nodes, links and the lit chain, no THREE. Split out so the counts and facts can
// be read headlessly and re-homed without a renderer.
function planTree(seed) {
  const chance = lcg(seed);
  const nodes = [
    {
      p: [...ROOT],
      dir: [0, 1, 0],
      deg: 0,
      side: 0,
      depth: 0,
      parent: -1,
      children: [],
      lit: false,
      birth: 0,
    },
  ];
  const queue = [0];

  while (queue.length) {
    const pi = queue.shift();
    const parent = nodes[pi];
    if (parent.depth >= MAX_DEPTH) continue;
    // A trunk first (one link up from the root, and a second above it), then the split, then
    // limbs that fork again. A split at the base leaves two long legs and no trunk, which is the
    // X the first ribbon pass drew.
    let kids;
    if (parent.depth === 0) kids = 1;
    else if (parent.depth <= 2) kids = 3;
    else if (parent.depth <= 6) {
      kids = chance() < 0.7 ? 1 : 2;
    } else {
      // The draw is not used for the branch count, but it keeps the seed sequence stable for the
      // shallower forks; removing it changes the whole tree.
      kids = chance() < 0 ? 2 : 1;
    }
    for (let k = 0; k < kids; k++) {
      const L = LEN0 * Math.pow(LEN_K, parent.depth);
      let spread;
      let side;
      if (parent.depth === 0) {
        spread = 0.02 + chance() * 0.05;
        side = chance() < 0.5 ? 1 : -1;
      } else if (parent.depth === 1) {
        if (k === 2) {
          spread = 0.05 + chance() * 0.05;
          side = chance() < 0.5 ? 1 : -1;
        } else {
          spread = 0.22 + chance() * 0.1;
          side = k === 0 ? -1 : 1;
        }
      } else if (k === 0 && kids > 1) {
        // The continuation: a slim child that bends gently toward the axis, so the tree keeps a
        // central spine for the lit path to climb (038.jpg) instead of every limb splaying out.
        spread = 0.03 + chance() * 0.05;
        side = parent.deg > 0 ? -1 : 1;
      } else if (k === 1 && parent.depth <= 3) {
        spread = 0.05 + chance() * 0.07;
        side = chance() < 0.5 ? 1 : -1;
      } else {
        spread = 0.3 + chance() * 0.25;
        // Branch sides are chosen per child, not inherited: a single canopy with crossing limbs
        // reads like 038.jpg, while fixed sides produced two curtains with a bare axis between
        // them. A limb already far out on one side still turns back at the fork.
        side = chance() < 0.5 ? 1 : -1;
        if (parent.deg * side > DEG_CAP * 0.75) side = -side;
        if (parent.p[0] * side > 1.9) side = -side;
      }
      const deg = Math.max(-DEG_CAP, Math.min(DEG_CAP, parent.deg + side * spread));
      const dir = normalize([Math.sin(deg), Math.cos(deg), (chance() - 0.5) * 0.25]);
      const p = [
        parent.p[0] + dir[0] * L,
        parent.p[1] + dir[1] * L,
        parent.p[2] + dir[2] * L + (chance() - 0.5) * 0.05,
      ];
      const child = {
        p,
        dir,
        deg,
        side,
        depth: parent.depth + 1,
        parent: pi,
        children: [],
        lit: false,
        birth: Math.max(0, parent.depth + 1 - 2) * GROW_SPREAD,
      };
      nodes.push(child);
      parent.children.push(nodes.length - 1);
      queue.push(nodes.length - 1);
    }
  }

  // Crown fill: the trunk axis is x = 0, so the right bound is simply max x. When the canopy's
  // right side falls short of the band the earlier probe reached, stretch x only — a
  // composition fix that leaves heights, births and the growth clock untouched.
  let maxX = -Infinity;
  let minX = Infinity;
  for (const n of nodes) {
    maxX = Math.max(maxX, n.p[0]);
    minX = Math.min(minX, n.p[0]);
  }
  if (maxX < TARGET_RIGHT) {
    const sx = Math.min(CROWN_STRETCH_MAX, TARGET_RIGHT / Math.max(maxX, 0.2));
    for (const n of nodes) {
      n.p[0] *= sx;
      n.dir = normalize([n.dir[0] * sx, n.dir[1], n.dir[2]]);
    }
  }

  // The one lit path: root → the child nearest the trunk axis at each level. The reference's lit
  // path is the central spine of the tree, rising from the root to the head near the axis
  // (038.jpg); picking by direction instead lets the chain wander out along a limb and park the
  // head at the canopy's far corner.
  const litChain = [0];
  nodes[0].lit = true;
  let cur = 0;
  while (nodes[cur].children.length && nodes[cur].depth < LIT_DEPTH) {
    let best = nodes[cur].children[0];
    let bestScore = Infinity;
    for (const c of nodes[cur].children) {
      const score = Math.abs(nodes[c].p[0]) - 0.35 * nodes[c].dir[1];
      if (score < bestScore) {
        bestScore = score;
        best = c;
      }
    }
    cur = best;
    nodes[cur].lit = true;
    litChain.push(cur);
  }

  // Re-home the crown on the lit head: the reference red line ends near the visual axis (038.jpg),
  // and the camera parks on this node. Shift x by the head and squeeze slightly so the right
  // crown keeps the frame without dragging the whole tree off-centre.
  const headX = nodes[litChain[litChain.length - 1]].p[0];
  const SX = 0.9;
  for (const n of nodes) {
    n.p[0] = (n.p[0] - headX) * SX;
    n.dir[0] *= SX;
  }
  return { nodes, litChain, chance };
}

export function makeSearchTree(THREE, { seed = SEARCH_TREE_SEED, duration = 140 / 30 } = {}) {
  const { nodes, litChain, chance } = planTree(seed);

  // One record per link: parent and child node, whether it is on the lit path, its growth
  // birth, and the per-segment seed the exit streak reads.
  const segments = [];
  for (let i = 1; i < nodes.length; i++) {
    const n = nodes[i];
    segments.push({
      parent: n.parent,
      child: i,
      lit: n.lit,
      birth: n.birth,
      seed: chance(),
      phase: chance() * Math.PI * 2,
      bow: 0,
    });
  }
  const wireSegs = segments.filter((s) => !s.lit);
  const litSegs = segments.filter((s) => s.lit);

  // A ribbon per link: six vertices (two triangles) so the stroke has a width in world units.
  function makeRibbon(segs, tint, opacity) {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(segs.length * 36);
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const col = new Float32Array(segs.length * 36);
    const c = new THREE.Color(tint);
    for (let v = 0; v < segs.length * 12; v++) {
      col[3 * v] = c.r;
      col[3 * v + 1] = c.g;
      col[3 * v + 2] = c.b;
    }
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const mat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    return { geo, pos, mesh: new THREE.Mesh(geo, mat) };
  }

  const wireRib = makeRibbon(wireSegs, PALETTE.wire, 0.2);
  const litRib = makeRibbon(litSegs, PALETTE.beamPink, 1);

  function makeDots(indexes, tint, size) {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(indexes.length * 3);
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const c = new THREE.Color(tint);
    const col = new Float32Array(indexes.length * 3);
    for (let k = 0; k < indexes.length; k++) {
      col[3 * k] = c.r;
      col[3 * k + 1] = c.g;
      col[3 * k + 2] = c.b;
    }
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({
      vertexColors: true,
      size,
      sizeAttenuation: true,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    return { geo, pos, points: new THREE.Points(geo, mat) };
  }

  const wireDotIdx = nodes.map((n, i) => (n.lit ? -1 : i)).filter((i) => i >= 0);
  const litDotIdx = nodes.map((n, i) => (n.lit ? i : -1)).filter((i) => i >= 0);
  const wireDots = makeDots(wireDotIdx, PALETTE.smoke, JOINT_WIRE);
  const litDots = makeDots(litDotIdx, PALETTE.beamPink, JOINT_LIT);

  const object = new THREE.Group();
  object.add(wireRib.mesh);
  object.add(litRib.mesh);
  object.add(wireDots.points);
  object.add(litDots.points);

  // The facts block: world-scale numbers the camera line reads when it re-homes the stand-in
  // key poses onto the tree's own extent.
  let minX = Infinity;
  let minY = Infinity;
  let minZ = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  let maxZ = -Infinity;
  for (const n of nodes) {
    minX = Math.min(minX, n.p[0]);
    minY = Math.min(minY, n.p[1]);
    minZ = Math.min(minZ, n.p[2]);
    maxX = Math.max(maxX, n.p[0]);
    maxY = Math.max(maxY, n.p[1]);
    maxZ = Math.max(maxZ, n.p[2]);
  }
  const park = new THREE.Vector3(...nodes[litChain[litChain.length - 1]].p);
  const facts = {
    root: [...ROOT],
    litDepth: litChain.length - 1,
    bbox: {
      min: [minX, minY, minZ],
      max: [maxX, maxY, maxZ],
      extent: [maxX - minX, maxY - minY, maxZ - minZ],
    },
    park: [park.x, park.y, park.z],
    rightBound: maxX,
    leftBound: minX,
  };

  // A segment's grown end at time t: the link draws out from its parent over GROW_LEN after its
  // birth; before its birth the link collapses onto the parent and reads as no link.
  function grownEnd(seg, t) {
    const parent = nodes[seg.parent].p;
    const child = nodes[seg.child].p;
    const g = clamp01((t - seg.birth) / GROW_LEN);
    return {
      g,
      x: parent[0] + (child[0] - parent[0]) * g,
      y: parent[1] + (child[1] - parent[1]) * g,
      z: parent[2] + (child[2] - parent[2]) * g,
      px: parent[0],
      py: parent[1],
      pz: parent[2],
    };
  }

  // The leave: the links collapse into vertical streaks and warp — a streak along the branch,
  // a sinusoidal x-warp on top. The colour and alpha hold; this is not a fade to black or a
  // dissolve (space.md · Slot 11, entrance · exit).
  function applyExit(pt, seg, q) {
    if (q <= 0) return pt;
    const sign = seg.seed > 0.5 ? 1 : -1;
    const streak = q * 1.7 * (0.6 + 0.4 * seg.seed);
    return {
      x: pt.x + sign * streak * 0.35 + q * 0.3 * Math.sin(pt.y * 1.3 + seg.phase),
      y: pt.y + sign * streak,
      z: pt.z,
      px: pt.px + sign * streak * 0.12,
      py: pt.py,
      pz: pt.pz,
    };
  }

  // Write one link as two quads joined at a bowed midpoint, width along the in-plane normal. Rebuilt
  // every pose from `t` alone, so a seek still draws the frame from its time.
  function writeQuad(pos, j, ax, ay, az, bx, by, bz) {
    const dx = bx - ax;
    const dy = by - ay;
    const l = Math.hypot(dx, dy) || 1;
    const nx = (-dy / l) * RIB_HALF;
    const ny = (dx / l) * RIB_HALF;
    pos[j] = ax - nx;
    pos[j + 1] = ay - ny;
    pos[j + 2] = az;
    pos[j + 3] = ax + nx;
    pos[j + 4] = ay + ny;
    pos[j + 5] = az;
    pos[j + 6] = bx + nx;
    pos[j + 7] = by + ny;
    pos[j + 8] = bz;
    pos[j + 9] = ax - nx;
    pos[j + 10] = ay - ny;
    pos[j + 11] = az;
    pos[j + 12] = bx + nx;
    pos[j + 13] = by + ny;
    pos[j + 14] = bz;
    pos[j + 15] = bx - nx;
    pos[j + 16] = by - ny;
    pos[j + 17] = bz;
  }

  function writeRibs(pos, segs, t, q) {
    for (let k = 0; k < segs.length; k++) {
      const seg = segs[k];
      const e = applyExit(grownEnd(seg, t), seg, q);
      const dx = e.x - e.px;
      const dy = e.y - e.py;
      const l = Math.hypot(dx, dy) || 1;
      // A shallow bow off the chord, scaled by the link's growth so the branch draws out along its
      // curve instead of appearing as a finished arc.
      const bow = seg.bow * e.g;
      const mx = e.px + dx * 0.5 + (-dy / l) * bow;
      const my = e.py + dy * 0.5 + (dx / l) * bow;
      const mz = e.pz + (e.z - e.pz) * 0.5;
      const j = k * 36;
      writeQuad(pos, j, e.px, e.py, e.pz, mx, my, mz);
      writeQuad(pos, j + 18, mx, my, mz, e.x, e.y, e.z);
    }
  }

  // A node's dot at its grown position, written into one flat buffer slot.
  function writeDot(buffer, slot, i, t) {
    const n = nodes[i];
    const g = i === 0 ? 1 : clamp01((t - n.birth) / GROW_LEN);
    const parent = nodes[n.parent]?.p ?? ROOT;
    buffer[3 * slot] = parent[0] + (n.p[0] - parent[0]) * g;
    buffer[3 * slot + 1] = parent[1] + (n.p[1] - parent[1]) * g;
    buffer[3 * slot + 2] = parent[2] + (n.p[2] - parent[2]) * g;
  }

  // Pose the tree at an absolute time. Pure function of t: the layout constants are fixed at
  // build, so the same t always writes the same positions.
  function pose(secs) {
    const q = clamp01((secs - EXIT_START) / (duration - EXIT_START));
    writeRibs(wireRib.pos, wireSegs, secs, q);
    writeRibs(litRib.pos, litSegs, secs, q);
    wireDotIdx.forEach((node, slot) => writeDot(wireDots.pos, slot, node, secs));
    litDotIdx.forEach((node, slot) => writeDot(litDots.pos, slot, node, secs));
    wireRib.geo.attributes.position.needsUpdate = true;
    litRib.geo.attributes.position.needsUpdate = true;
    wireDots.geo.attributes.position.needsUpdate = true;
    litDots.geo.attributes.position.needsUpdate = true;
  }

  // Mount contract (layers/world.html): `play(since, ride)` receives `since` in frames since the
  // arrival pulse (systems/change.js), not local seconds; map the frame clock onto the window-local
  // second the layout's growth/exit thresholds are authored in. The probe's closed-form path
  // calls `play(t)` with seconds directly (no second argument), so that form keeps the raw clock.
  function play(since, ride) {
    const secs = ride !== undefined ? (since + ARRIVE_FRAMES) / FILM.fps : since;
    pose(secs);
  }

  // The lit path's current tip at time t: where the head stand-in parks through the growth and
  // the hold. The real beam head waits for the mount.
  function frontAt(t, out = new THREE.Vector3()) {
    for (let k = litChain.length - 1; k >= 1; k--) {
      const child = nodes[litChain[k]];
      const g = clamp01((t - child.birth) / GROW_LEN);
      if (g > 0) {
        const parent = nodes[child.parent].p;
        out.set(
          parent[0] + (child.p[0] - parent[0]) * g,
          parent[1] + (child.p[1] - parent[1]) * g,
          parent[2] + (child.p[2] - parent[2]) * g,
        );
        return out;
      }
    }
    out.set(...ROOT);
    return out;
  }

  // Mount contract (layers/world.html · six keys): `park` docks the head on the lit path's tip;
  // `sharp` is the hold's focus point — that same tip, where the lit path ends; `flat` is true so
  // the mount seats the tree in the rig's world-axis deviceFrame, which is the frame the camera
  // path (`node.camera.path`) is written in. `soft` names no device-owned blur curve: the window
  // holds sharp (the reference's arrive and hold are both crisp), so depth-of-field stays off.
  const sharp = park.clone();

  return {
    object,
    park,
    play,
    sharp,
    flat: true,
    soft: undefined,
    facts,
    frontAt,
    count: segments.length,
    byKind: {
      wire: wireSegs.length,
      lit: litSegs.length,
      dots: nodes.length,
      litDots: litChain.length,
    },
  };
}
