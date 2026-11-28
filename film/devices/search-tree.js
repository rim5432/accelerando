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
// Debt: the branch counts, segment lengths, spread and seed are probe stand-ins; the
// station-frame re-home, the lit path's score and the head's mount wait for the mount batch
// (`C24` · T6.1). The head itself is not this module's: the probe places its own glow stand-in
// at `park`; the beam's real head waits for the mount (`film/systems/beam.js`).
import { PALETTE } from "/film/systems/tokens.js";
import { FILM } from "/film/timing.js";

export const SEARCH_TREE_SEED = 1120;

// The mount hands `play` the frames since the arrival pulse (systems/world.html · `changeAt`);
// the device's own growth clock is seconds from the window's first frame. The arrival pulse sits
// CHANGE.arrive frames into the window, so the window-local second is recovered from that offset.
const ARRIVE_FRAMES = 16;

const MAX_DEPTH = 6;
const LEN0 = 1.9; // u: the root segment's length
const LEN_K = 0.85; // per-depth segment length decay
const GROW_SPREAD = 0.16; // s: between one depth's birth and the next
const GROW_LEN = 0.22; // s: a segment draws out over this
const EXIT_START = 4.1; // s: the streak-and-warp leave begins
const ROOT = [0, -4.2, 0];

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
    { p: [...ROOT], dir: [0, 1, 0], depth: 0, parent: -1, children: [], lit: false, birth: 0 },
  ];
  const queue = [0];
  while (queue.length) {
    const pi = queue.shift();
    const parent = nodes[pi];
    if (parent.depth >= MAX_DEPTH) continue;
    // Fork: the trunk splits in two; limbs mostly fork twice, a few keep one continuation,
    // a rare few thrice. A busier factor explodes the canopy into a parallel-line fan.
    let kids;
    if (parent.depth === 0) kids = 2;
    else {
      const r = chance();
      kids = r < 0.15 ? 1 : r < 0.8 ? 2 : 3;
    }
    for (let k = 0; k < kids; k++) {
      const L = LEN0 * Math.pow(LEN_K, parent.depth);
      // The fork lives in the picture plane (x across, y up): sides alternate so the canopy
      // spreads both ways; z is held to a thin jitter so the plate reads flat like the
      // reference, not a 3D thicket.
      const spread = 0.22 + chance() * 0.2;
      const side = k % 2 === 0 ? 1 : -1;
      const dir = normalize([
        parent.dir[0] + side * Math.sin(spread) * 0.75,
        parent.dir[1] + Math.cos(spread) * 0.3 + 0.1,
        (chance() - 0.5) * 0.1,
      ]);
      const p = [
        parent.p[0] + dir[0] * L,
        parent.p[1] + dir[1] * L,
        parent.p[2] + dir[2] * L + (chance() - 0.5) * 0.1,
      ];
      const child = {
        p,
        dir,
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

  // The one lit path: root → the up-right-most child at each level. Its front is the head's
  // park; the unlit links are the candidates not taken.
  const aim = normalize([0.15, 1, 0]);
  const litChain = [0];
  nodes[0].lit = true;
  let cur = 0;
  while (nodes[cur].children.length) {
    let best = nodes[cur].children[0];
    let bestScore = -Infinity;
    for (const c of nodes[cur].children) {
      const d = nodes[c].dir;
      const score = d[0] * aim[0] + d[1] * aim[1] + d[2] * aim[2];
      if (score > bestScore) {
        bestScore = score;
        best = c;
      }
    }
    cur = best;
    nodes[cur].lit = true;
    litChain.push(cur);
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
    });
  }
  const wireSegs = segments.filter((s) => !s.lit);
  const litSegs = segments.filter((s) => s.lit);

  const wirePos = new Float32Array(wireSegs.length * 6);
  const litPos = new Float32Array(litSegs.length * 6);
  const wireDotIdx = nodes.map((n, i) => (n.lit ? -1 : i)).filter((i) => i >= 0);
  const litDotIdx = nodes.map((n, i) => (n.lit ? i : -1)).filter((i) => i >= 0);
  const wireDotPos = new Float32Array(wireDotIdx.length * 3);
  const litDotPos = new Float32Array(litDotIdx.length * 3);

  const wireGeo = new THREE.BufferGeometry();
  wireGeo.setAttribute("position", new THREE.BufferAttribute(wirePos, 3));
  const wireCol = new Float32Array(wireSegs.length * 6);
  const wireTint = new THREE.Color(PALETTE.wire).multiplyScalar(0.4);
  for (let v = 0; v < wireSegs.length * 2; v++) {
    wireCol[3 * v] = wireTint.r;
    wireCol[3 * v + 1] = wireTint.g;
    wireCol[3 * v + 2] = wireTint.b;
  }
  wireGeo.setAttribute("color", new THREE.BufferAttribute(wireCol, 3));

  const litGeo = new THREE.BufferGeometry();
  litGeo.setAttribute("position", new THREE.BufferAttribute(litPos, 3));
  const litCol = new Float32Array(litSegs.length * 6);
  const litTint = new THREE.Color(PALETTE.beamPink);
  for (let v = 0; v < litSegs.length * 2; v++) {
    litCol[3 * v] = litTint.r;
    litCol[3 * v + 1] = litTint.g;
    litCol[3 * v + 2] = litTint.b;
  }
  litGeo.setAttribute("color", new THREE.BufferAttribute(litCol, 3));

  const wireDotGeo = new THREE.BufferGeometry();
  wireDotGeo.setAttribute("position", new THREE.BufferAttribute(wireDotPos, 3));
  const smokeTint = new THREE.Color(PALETTE.smoke).multiplyScalar(0.45);
  const wireDotCol = new Float32Array(wireDotIdx.length * 3);
  wireDotIdx.forEach((_, k) => {
    wireDotCol[3 * k] = smokeTint.r;
    wireDotCol[3 * k + 1] = smokeTint.g;
    wireDotCol[3 * k + 2] = smokeTint.b;
  });
  wireDotGeo.setAttribute("color", new THREE.BufferAttribute(wireDotCol, 3));

  const litDotGeo = new THREE.BufferGeometry();
  litDotGeo.setAttribute("position", new THREE.BufferAttribute(litDotPos, 3));
  const pinkTint = new THREE.Color(PALETTE.beamPink);
  const litDotCol = new Float32Array(litDotIdx.length * 3);
  litDotIdx.forEach((_, k) => {
    litDotCol[3 * k] = pinkTint.r;
    litDotCol[3 * k + 1] = pinkTint.g;
    litDotCol[3 * k + 2] = pinkTint.b;
  });
  litDotGeo.setAttribute("color", new THREE.BufferAttribute(litDotCol, 3));

  const lineMat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const wireDotMat = new THREE.PointsMaterial({
    vertexColors: true,
    size: 3,
    sizeAttenuation: false,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const litDotMat = new THREE.PointsMaterial({
    vertexColors: true,
    size: 4,
    sizeAttenuation: false,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const object = new THREE.Group();
  object.add(new THREE.LineSegments(wireGeo, lineMat));
  object.add(new THREE.LineSegments(litGeo, lineMat));
  object.add(new THREE.Points(wireDotGeo, wireDotMat));
  object.add(new THREE.Points(litDotGeo, litDotMat));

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

  function writeSegs(pos, segs, t, q) {
    for (let k = 0; k < segs.length; k++) {
      const seg = segs[k];
      const e = applyExit(grownEnd(seg, t), seg, q);
      const j = k * 6;
      pos[j] = e.px;
      pos[j + 1] = e.py;
      pos[j + 2] = e.pz;
      pos[j + 3] = e.x;
      pos[j + 4] = e.y;
      pos[j + 5] = e.z;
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
    writeSegs(wirePos, wireSegs, secs, q);
    writeSegs(litPos, litSegs, secs, q);
    wireDotIdx.forEach((node, slot) => writeDot(wireDotPos, slot, node, secs));
    litDotIdx.forEach((node, slot) => writeDot(litDotPos, slot, node, secs));
    wireGeo.attributes.position.needsUpdate = true;
    litGeo.attributes.position.needsUpdate = true;
    wireDotGeo.attributes.position.needsUpdate = true;
    litDotGeo.attributes.position.needsUpdate = true;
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
