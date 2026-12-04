// Stage 5 · slot 11 · the search tree. Clauses: stage5/A6 (`wire` links over `void`, one path
// lit root to its end, the head at the path's front; the unlit branches are the candidates not
// taken), stage5/A7 (the set floats: no surface, solid or world token, no plinth, floor or
// shadow-catcher), stage5/A8 (the lit path is the beam's own line; the links carry no face),
// stage5/A9 (the verb: the tree grows, the head rides the lit path's front, the lines collapse
// into vertical streaks on the leave), stage5/A10 (the lit path is a spine, not a verdict).
//
// Seek purity: the layout — nodes, links, the chosen lit path — is baked once (search-tree-layout.js,
// traced from the reference hold still and re-homed to the device's world units); every frame's
// positions are a closed form of the absolute time `t`. Nothing is carried from the frame before,
// and no clock or unseeded chance is read at play time. A seek draws the frame from its time alone.
//
// Authored in the station frame (`systems/camera.js`): x across the picture, y up it, z toward
// the camera; the root at the origin, the crown in +y.
//
// Drawing: links are ribbons with a world width; joints are round sprites in world size
// (`sizeAttenuation` on), so a joint shrinks honestly when the camera pulls back. A joint lights
// BEFORE its link draws to it — the tree is a constellation of star points that connect
// themselves, not a stroke that sprouts dots behind it (the reference's entrance, 34.4–35.0 s).
//
// The head itself is not this module's: `film/systems/beam.js` draws it at `park`.
import { PALETTE } from "/film/systems/tokens.js";
import { FILM } from "/film/timing.js";
import { SEARCH_TREE_LAYOUT as LAYOUT } from "./search-tree-layout.js";

export const SEARCH_TREE_SEED = 1133;

// The mount hands `play` the frames since the arrival pulse (layers/world.html · `changeAt`);
// the device's own growth clock is seconds from the window's first frame. The entrance starts on
// the pulse: the root star lights as the camera crashes onto the stand.
const DURATION = 144 / 30; // s11's window (f1120–1264)
const EXIT_START = 4.72; // s: the streak-and-warp leave begins in the window's last frames
const GROW_SECONDS = 1.9; // s: the whole constellation, root star to crown tip
const GROW_CURVE = 1.4; // the walk is compressed at the root, so the trunk's rays lead the fill
const GROW_LEAD = 0.3; // s: the connection starts before the date card lands
const GROW_LEN = 0.13; // s: a link draws from its parent to this joint
const DOT_LEAD = 0; // s: the joint lights before its link starts to draw
const DOT_FLASH = 0.24; // s: a new joint's flare decays to its resting light over this

// Ribbon half-width and joint diameter, in world units at the station's depth. A hold at the
// camera's 0.79 magnification puts ~143 px on a world unit, so a 0.006 u ribbon reads ~1.7 px
// (the reference's 1 px line at 480), a 0.038 u joint ~5.4 px, the root star's glow ~44 px.
const RIB_HALF = 0.018;
const JOINT_WIRE = 0.125;
const JOINT_LIT = 0.15;
const ROOT_GLOW = 0.38;

const clamp01 = (p) => Math.min(Math.max(p, 0), 1);
const smooth = (p) => p * p * (3 - 2 * p);

// A round, glowing joint: a radial sprite, white at the middle, nothing at the rim. Baked once;
// a headless read gets no map and draws square points (only the geometry matters there).
function spriteDisc(THREE, inner = 0.92) {
  if (typeof document === "undefined" || !THREE.CanvasTexture) return null;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d");
  const glow = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  // A hard white bead inside a short soft halo: the reference's joints are solid points, not
  // bokeh, and the halo is what survives when the camera pulls back.
  glow.addColorStop(0, `rgba(255,255,255,${inner})`);
  glow.addColorStop(0.5, `rgba(255,255,255,${inner})`);
  glow.addColorStop(0.52, "rgba(255,255,255,0.45)");
  glow.addColorStop(0.78, "rgba(255,255,255,0.12)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

// The root's four-point flare: a cross of light through the bead, the reference's star at the
// tree's foot. Two thin gradients, the arms fading to nothing at the rim.
function flareSprite(THREE) {
  if (typeof document === "undefined" || !THREE.CanvasTexture) return null;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  const arm = (x0, y0, x1, y1, vertical) => {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, "rgba(255,255,255,0)");
    g.addColorStop(0.5, "rgba(255,255,255,0.55)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    if (vertical) ctx.fillRect(31, 0, 2, 64);
    else ctx.fillRect(0, 31, 64, 2);
  };
  arm(0, 32, 32, 32, false);
  arm(32, 32, 64, 32, false);
  arm(32, 0, 32, 32, true);
  arm(32, 32, 32, 64, true);
  return new THREE.CanvasTexture(canvas);
}
export function makeSearchTree(THREE, { duration = DURATION } = {}) {
  const rows = LAYOUT.nodes;
  const nodes = rows.map(([x, y, z, parent, , , lit]) => ({
    p: [x, y, z],
    parent,
    dot: true, // every vertex of the trace is a joint: the wire is a constellation of star points
    birth: 0, // replaced below by the walked clock; the layout's own radii are not used
    lit: Boolean(lit),
  }));

  // One record per link: parent and child node, the child's lit state, its birth (when the joint
  // first lights — the link itself starts DOT_LEAD later). The birth is the walk from the root
  // along the skeleton, not the straight-line radius: the reference's growth runs branch by
  // branch out of the trunk, so a crown's far tips do not all light at the same instant.
  const reach = nodes.map(() => 0);
  const kids = nodes.map(() => []);
  for (let i = 1; i < nodes.length; i++) kids[nodes[i].parent].push(i);
  const queue = [0];
  for (let head = 0; head < queue.length; head++) {
    const parent = queue[head];
    for (const child of kids[parent]) {
      const a = nodes[parent].p;
      const b = nodes[child].p;
      reach[child] = reach[parent] + Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
      queue.push(child);
    }
  }
  // Every vertex of the trace is a joint, so the wire reads as a constellation of star points
  // (the reference's 2 px beads at 480). The polyline's knees carry the same bead; deleting them
  // hollowed the branches out into sticks.
  // The reference's entrance spends its first half-second on a few long rays out of the root and
  // its last second filling the crown: births are a power of the walk, not a linear radius. A
  // linear clock made the tree crawl at the root, then finish all at once.
  const reachMax = Math.max(...reach);
  for (let i = 1; i < nodes.length; i++) {
    nodes[i].birth = GROW_SECONDS * (reach[i] / reachMax) ** GROW_CURVE;
  }

  const segments = [];
  for (let i = 1; i < nodes.length; i++) {
    const n = nodes[i];
    segments.push({
      parent: n.parent,
      child: i,
      lit: n.lit,
      birth: n.birth + DOT_LEAD,
      seed: ((i * 2654435761) % 1000) / 1000,
      phase: ((i * 40503) % 360) * (Math.PI / 180),
      bow: 0,
    });
  }
  // The answer's spine is a chain, known before any ribbon is made: its links are drawn grey with
  // the rest of the constellation and only take the beam's pink once the search has walked them
  // (the reference withholds the lit path until the cursor has tried a branch and come back).
  const litChain = LAYOUT.lit;
  const litSegs = segments.filter((s) => s.lit);
  const wireSegs = segments.filter((s) => !s.lit);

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

  // Two quads cover each link, so the added pass doubles the ink: half the opacity in the ribbon
  // and the pair lands on the reference's grey, not a white wire.
  const wireRib = makeRibbon(wireSegs, PALETTE.wire, 0.32);
  // The answer's links are grey while the tree is being drawn: a ghost ribbon the walk paints
  // out, so the pink never sits on top of the wire (additive pink over grey reads white).
  const ghostRib = makeRibbon(litSegs, PALETTE.wire, 0.32);
  const litRib = makeRibbon(litSegs, PALETTE.beamPink, 1);

  const disc = spriteDisc(THREE);
  // The star rides the line's own tip: a joint is not lit ahead of the link that reaches it, so
  // the constellation has no drifting cloud of points — each link draws its bead outward from
  // the parent, and the bead settles on the joint when the link lands (stage5 · s11).
  function makeTips(segs, tint, size, opacity = 1) {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(segs.length * 3);
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const col = new Float32Array(segs.length * 3);
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({
      vertexColors: true,
      size,
      sizeAttenuation: true,
      transparent: true,
      opacity,
      map: disc,
      alphaTest: disc ? 0.01 : 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    return {
      geo,
      pos,
      col,
      points: new THREE.Points(geo, mat),
      mat,
      segs,
      base: new THREE.Color(tint),
    };
  }
  const wireTips = makeTips(
    wireSegs.filter((s) => nodes[s.child].dot),
    PALETTE.paper,
    JOINT_WIRE,
  );
  const ghostTips = makeTips(
    litSegs.filter((s) => nodes[s.child].dot),
    PALETTE.paper,
    JOINT_WIRE,
  );
  const litTips = makeTips(
    litSegs.filter((s) => nodes[s.child].dot),
    PALETTE.beamPink,
    JOINT_LIT,
    0,
  );

  const object = new THREE.Group();
  // Every part is rewritten each frame from baked data; a bound taken at the zeroed first frame
  // would cull the points out of the hold (the tree's root sits at the frame's bottom edge).
  for (const part of [
    wireRib.mesh,
    ghostRib.mesh,
    litRib.mesh,
    wireTips.points,
    ghostTips.points,
    litTips.points,
  ]) {
    part.frustumCulled = false;
  }
  object.add(wireRib.mesh);
  object.add(ghostRib.mesh);
  object.add(litRib.mesh);
  object.add(wireTips.points);
  object.add(ghostTips.points);
  object.add(litTips.points);

  // The root star: a broad soft glow about the origin, lit as the entrance begins. A sprite, not
  // a point, so its slow breath never hardens into a disc.
  // The root star: a tight bead inside a broad bloom, the one point the constellation hangs from.
  // Two sprites so the bead stays solid while the bloom breathes under it.
  const rootGlows = [];
  if (THREE.Sprite && disc) {
    for (const [size, alpha] of [
      [ROOT_GLOW * 1.6, 0.34],
      [ROOT_GLOW * 0.52, 1],
    ]) {
      const mat = new THREE.SpriteMaterial({
        map: disc,
        color: new THREE.Color(PALETTE.paper),
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.scale.set(size, size, 1);
      sprite.position.set(0, 0, 0);
      sprite.userData.alpha = alpha;
      object.add(sprite);
      rootGlows.push(sprite);
    }
    const flareMap = flareSprite(THREE);
    if (flareMap) {
      const mat = new THREE.SpriteMaterial({
        map: flareMap,
        color: new THREE.Color(PALETTE.paper),
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.scale.set(ROOT_GLOW * 1.35, ROOT_GLOW * 1.35, 1);
      sprite.userData.alpha = 0.9;
      object.add(sprite);
      rootGlows.push(sprite);
    }
  }

  // ── The search ────────────────────────────────────────────────────────────────────────────
  // A6's path is not "grow toward the head". The reference's cursor tries a branch off the first
  // fork, stops at its joint and waits there, backs out to the fork, then walks the answer's spine
  // and lights it behind itself (34.5–36.0 s: the white dot commits left, hangs, returns, climbs).
  // The red head is the beam's; it sits above the tree through all of it.
  const SEARCH = {
    start: 1.55, // s: the constellation is drawn and the card read; the cursor leaves the root
    tryEnd: 2.1, // s: it has committed to the wrong branch
    waitEnd: 2.9, // s: "Wait." — it hangs at the joint for a long beat
    backEnd: 3.2, // s: it has backed out to the fork
    answerEnd: 3.72, // s: it has walked the spine and landed on the head
  };
  const TRAIL_HALF = 0.013;
  const litSet = new Set(litChain);

  // The wrong candidate is read from the skeleton, not hand-placed: the furthest joint on the
  // first fork's left side that stays above the fork's waist and below the crown (the traced
  // tree's left branch, x −1.5, y 5.8, ~6 u out of the fork — the reference's own hung branch).
  let wrongEnd = -1;
  let wrongDet = 0;
  for (let i = 1; i < nodes.length; i++) {
    const p = nodes[i].p;
    if (litSet.has(i) || p[0] > -1.2 || p[1] < 4.4 || p[1] > 6.4) continue;
    const det = reach[i] - reach[litChain[1]];
    if (det > 4.2 && det < 7.5 && det > wrongDet) {
      wrongEnd = i;
      wrongDet = det;
    }
  }
  if (wrongEnd < 0) wrongEnd = 69;

  function nodePath(end) {
    const path = [];
    let c = end;
    while (c !== 0) {
      path.push(c);
      c = nodes[c].parent;
    }
    path.push(0);
    path.reverse();
    return path;
  }
  const wrongPath = nodePath(wrongEnd);
  const forkSlot = Math.max(1, wrongPath.indexOf(litChain[1]));
  const yesPath = litChain.slice(1);

  function pathData(indexPath) {
    const pts = indexPath.map((i) => nodes[i].p);
    const cum = [0];
    for (let k = 1; k < pts.length; k++) {
      const a = pts[k - 1];
      const b = pts[k];
      cum.push(cum[k - 1] + Math.hypot(b[0] - a[0], b[1] - a[1]));
    }
    return { pts, cum, total: cum[cum.length - 1] };
  }
  const wrongPathData = pathData(wrongPath);
  const yesPathData = pathData(yesPath);
  const forkFrac = wrongPathData.cum[forkSlot] / wrongPathData.total;

  function makeTrail(data, tint, opacity) {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array((data.pts.length - 1) * 36);
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const col = new Float32Array((data.pts.length - 1) * 36);
    const c = new THREE.Color(tint);
    for (let v = 0; v < col.length / 3; v++) {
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
    const mesh = new THREE.Mesh(geo, mat);
    mesh.frustumCulled = false;
    object.add(mesh);
    return {
      geo,
      pos,
      mesh,
      mat,
      col,
      base: new THREE.Color(tint),
      cum: data.cum,
      pts: data.pts,
      total: data.total,
    };
  }
  const wrongTrail = makeTrail(wrongPathData, PALETTE.paper, 0.85);
  const yesTrail = makeTrail(yesPathData, PALETTE.paper, 0.9);

  // The cursor: one bright bead with the joints' own halo, riding the trail's tip. A sprite, so the
  // wait's breath never hardens into a disc.
  let cursor = null;
  if (THREE.Sprite && disc) {
    cursor = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: disc,
        color: new THREE.Color(PALETTE.core),
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        depthTest: false,
      }),
    );
    cursor.scale.set(JOINT_LIT * 1.9, JOINT_LIT * 1.9, 1);
    cursor.renderOrder = 2;
    object.add(cursor);
  }

  // "Wait." — the reference's one word, a serif label in the void beside the cursor, not a HUD.
  let wait = null;
  if (THREE.Sprite && THREE.CanvasTexture && typeof document !== "undefined") {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    ctx.font = 'italic 112px Georgia, "Times New Roman", serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(245,242,236,0.97)";
    ctx.fillText("Wait.", 256, 132);
    const texture = new THREE.CanvasTexture(canvas);
    wait = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        depthTest: false,
      }),
    );
    wait.scale.set(1.42, 0.71, 1);
    wait.renderOrder = 3;
    const p = nodes[wrongEnd].p;
    wait.position.set(p[0] + 0.42, p[1] + 0.2, p[2]);
    object.add(wait);
  }

  // "That's right." — the answer's one line, red, hung under the head. "Wait." is the doubt; this
  // is the confirmation, in the same serif voice, and it only exists once the cursor has landed.
  let verdict = null;
  if (THREE.Sprite && THREE.CanvasTexture && typeof document !== "undefined") {
    const canvas = document.createElement("canvas");
    canvas.width = 768;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    ctx.font = 'italic 108px Georgia, "Times New Roman", serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    // A dark pass first: the label hangs over the crown's thin branches, and the halo keeps the
    // red letters from drowning in them.
    ctx.shadowColor = "rgba(4,5,9,0.9)";
    ctx.shadowBlur = 10;
    ctx.fillStyle = "rgba(4,5,9,0.9)";
    ctx.fillText("That's right.", 384, 132);
    ctx.shadowColor = "rgba(232,72,63,0.52)";
    ctx.shadowBlur = 14;
    ctx.fillStyle = "rgba(238,82,74,0.98)";
    ctx.fillText("That's right.", 384, 132);
    const texture = new THREE.CanvasTexture(canvas);
    verdict = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        depthTest: false,
      }),
    );
    verdict.scale.set(1.82, 0.75, 1);
    verdict.renderOrder = 3;
    const p = nodes[litChain[litChain.length - 1]].p;
    verdict.position.set(p[0] + 1.45, p[1] - 0.55, p[2]);
    object.add(verdict);
  }

  const park = new THREE.Vector3(...LAYOUT.park);
  const bbox = LAYOUT.bbox;
  const facts = {
    root: [...LAYOUT.root],
    litDepth: litChain.length - 1,
    bbox: {
      min: [...bbox.min],
      max: [...bbox.max],
      extent: [bbox.max[0] - bbox.min[0], bbox.max[1] - bbox.min[1], bbox.max[2] - bbox.min[2]],
    },
    park: [park.x, park.y, park.z],
    rightBound: bbox.max[0],
    leftBound: bbox.min[0],
    traced: LAYOUT.source,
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
  // dissolve (stage5/A9).
  function applyExit(pt, seg, q) {
    if (q <= 0) return pt;
    const sign = seg.seed > 0.5 ? 1 : -1;
    const streak = q * 1.7 * (0.6 + 0.4 * seg.seed);
    return {
      g: pt.g,
      x: pt.x + sign * streak * 0.35 + q * 0.3 * Math.sin(pt.y * 1.3 + seg.phase),
      y: pt.y + sign * streak,
      z: pt.z,
      px: pt.px + sign * streak * 0.12,
      py: pt.py,
      pz: pt.pz,
    };
  }

  // Write one link as two quads joined at a bowed midpoint, width along the in-plane normal. The
  // trail writes its own, wider quads through the same helper.
  function writeQuad(pos, j, ax, ay, az, bx, by, bz, width = RIB_HALF) {
    const dx = bx - ax;
    const dy = by - ay;
    const l = Math.hypot(dx, dy) || 1;
    const nx = (-dy / l) * width;
    const ny = (dx / l) * width;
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
      const bow = seg.bow * e.g;
      const mx = e.px + dx * 0.5 + (-dy / l) * bow;
      const my = e.py + dy * 0.5 + (dx / l) * bow;
      const mz = e.pz + (e.z - e.pz) * 0.5;
      const j = k * 36;
      writeQuad(pos, j, e.px, e.py, e.pz, mx, my, mz);
      writeQuad(pos, j + 18, mx, my, mz, e.x, e.y, e.z);
    }
  }

  // A link's bead: at the grown end while the link draws, on the joint when it lands. Its light
  // flashes as the bead is born and rests at the joint's steady brightness.
  function writeTips(tips, t, q, gate) {
    const flash = 1.9;
    const fade = clamp01(1 - q * 1.8);
    tips.segs.forEach((seg, slot) => {
      const e = grownEnd(seg, t);
      tips.pos[3 * slot] = e.x;
      tips.pos[3 * slot + 1] = e.y;
      tips.pos[3 * slot + 2] = e.z;
      const age = t - seg.birth;
      const k = age < 0 ? 0 : (1 + (flash - 1) * Math.exp(-age / DOT_FLASH)) * fade;
      const g = gate ? gate[slot] : 1;
      const c = tips.base;
      tips.col[3 * slot] = c.r * k * g;
      tips.col[3 * slot + 1] = c.g * k * g;
      tips.col[3 * slot + 2] = c.b * k * g;
    });
    tips.geo.attributes.position.needsUpdate = true;
    tips.geo.attributes.color.needsUpdate = true;
  }

  // A trail's drawn head at fraction u of its own arclength: collapse the rest of the links onto
  // their parent. The cursor reads its position from the same interpolation.
  function trailPoint(trail, u) {
    const d = clamp01(u) * trail.total;
    let k = trail.pts.length - 2;
    for (let i = 0; i < trail.pts.length - 1; i++) {
      if (d <= trail.cum[i + 1]) {
        k = i;
        break;
      }
    }
    const a = trail.pts[k];
    const b = trail.pts[k + 1];
    const span = trail.cum[k + 1] - trail.cum[k] || 1;
    const g = clamp01((d - trail.cum[k]) / span);
    return [a[0] + (b[0] - a[0]) * g, a[1] + (b[1] - a[1]) * g, a[2] + (b[2] - a[2]) * g];
  }

  function writeTrail(trail, u) {
    const d = clamp01(u) * trail.total;
    for (let k = 0; k < trail.pts.length - 1; k++) {
      const a = trail.pts[k];
      const b = trail.pts[k + 1];
      const span = trail.cum[k + 1] - trail.cum[k] || 1;
      const g = clamp01((d - trail.cum[k]) / span);
      const j = k * 36;
      writeQuad(
        trail.pos,
        j,
        a[0],
        a[1],
        a[2],
        a[0] + (b[0] - a[0]) * g,
        a[1] + (b[1] - a[1]) * g,
        a[2],
        TRAIL_HALF,
      );
      // The far half of the link stays degenerate: the trail is one quad per link, and the quad's
      // far end is the head. (The second six vertices still have to be written, or the buffer keeps
      // last frame's link.)
      writeQuad(
        trail.pos,
        j + 18,
        a[0] + (b[0] - a[0]) * g,
        a[1] + (b[1] - a[1]) * g,
        a[2],
        a[0] + (b[0] - a[0]) * g,
        a[1] + (b[1] - a[1]) * g,
        a[2],
        TRAIL_HALF,
      );
      // The wake is a comet, not a painted path: the head's own link is full white, and the trail
      // dims back along the branch it came by (the reference's star-point tail, 34.6 s).
      const behind = d - trail.cum[k];
      const lum = behind < 0 ? 0 : 0.42 + 0.58 * Math.exp(-behind / 0.55);
      for (let v = 0; v < 12; v++) {
        const o = j + v * 3;
        trail.col[o] = trail.base.r * lum;
        trail.col[o + 1] = trail.base.g * lum;
        trail.col[o + 2] = trail.base.b * lum;
      }
    }
    trail.geo.attributes.position.needsUpdate = true;
    trail.geo.attributes.color.needsUpdate = true;
  }

  // The answer's spine lights behind the cursor: each chain link's gate is its arclength position
  // against the walked distance, feathered over FEATHER — the pink is written by the walk, not
  // switched on at the end.
  const answerCum = [];
  const answerLen = [];
  const answerSlot = [];
  const litSlotOf = new Map(litSegs.map((s, i) => [s.child, i]));
  {
    let acc = 0;
    for (let j = 0; j < yesPath.length - 1; j++) {
      const a = nodes[yesPath[j]].p;
      const b = nodes[yesPath[j + 1]].p;
      const len = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
      answerCum.push(acc);
      answerLen.push(len);
      acc += len;
      answerSlot.push(litSlotOf.get(yesPath[j + 1]));
    }
  }
  const ANSWER_FEATHER = 0.12; // u: the stretch of spine that lights just after the cursor passes
  const wireColor = new THREE.Color(PALETTE.wire);
  // The lit spine is dimmed: a full-strength pale pink under the film's bloom renders as white.
  const PINK_GAIN = 0.55;

  function answerGates(u, q, prefixOn) {
    const d = clamp01(u) * yesPathData.total;
    const litFade = clamp01(1 - q * 1.2);
    const c = new THREE.Color(PALETTE.beamPink);
    const gates = new Array(litSegs.length).fill(0);
    // The root-to-fork link was already walked on the way out: the answer keeps it lit from the
    // instant the spine is taken, so the verified path runs root to head, not fork to head.
    const prefixSlot = litSlotOf.get(litChain[1]);
    if (prefixSlot !== undefined) {
      const k = clamp01(prefixOn) * litFade;
      gates[prefixSlot] = k;
      for (let v = 0; v < 12; v++) {
        const o = prefixSlot * 36 + v * 3;
        litRib.geo.attributes.color.array[o] = c.r * k * PINK_GAIN;
        litRib.geo.attributes.color.array[o + 1] = c.g * k * PINK_GAIN;
        litRib.geo.attributes.color.array[o + 2] = c.b * k * PINK_GAIN;
      }
    }
    for (let j = 0; j < answerSlot.length; j++) {
      const slot = answerSlot[j];
      const k = clamp01((d - answerCum[j] - answerLen[j] * 0.5) / ANSWER_FEATHER) * litFade;
      gates[slot] = k;
      for (let v = 0; v < 12; v++) {
        const o = slot * 36 + v * 3;
        litRib.geo.attributes.color.array[o] = c.r * k * PINK_GAIN;
        litRib.geo.attributes.color.array[o + 1] = c.g * k * PINK_GAIN;
        litRib.geo.attributes.color.array[o + 2] = c.b * k * PINK_GAIN;
      }
    }
    litRib.geo.attributes.color.needsUpdate = true;
    // The pink joints follow the same gates; the slots are litSegs-aligned by construction.
    return gates;
  }

  // Pose the tree at an absolute time (seconds from the window's first frame). Pure function of
  // t: the layout is baked, so the same t always writes the same positions.
  function pose(secs) {
    const q = clamp01((secs - EXIT_START) / (duration - EXIT_START));
    // The reference has two or three rays out of the root already at the instant the date card
    // lands: the connection starts a beat before the card, not on it.
    const t = secs + GROW_LEAD;
    writeRibs(wireRib.pos, segments, t, q);
    writeTips(wireTips, t, q);
    wireRib.geo.attributes.position.needsUpdate = true;

    // The search: travel, wait, back out, walk the spine. Every stage is a closed form of secs;
    // the cursor's breath alone reads sin(secs) (no frame-to-frame state).
    let wrongU = 0;
    let yesU = 0;
    let live = false;
    if (secs >= SEARCH.start) {
      live = true;
      if (secs < SEARCH.tryEnd) {
        wrongU = smooth((secs - SEARCH.start) / (SEARCH.tryEnd - SEARCH.start));
      } else if (secs < SEARCH.waitEnd) {
        wrongU = 1;
      } else if (secs < SEARCH.backEnd) {
        wrongU =
          1 - (1 - forkFrac) * smooth((secs - SEARCH.waitEnd) / (SEARCH.backEnd - SEARCH.waitEnd));
      } else {
        wrongU = forkFrac;
      }
      const pAnswer = clamp01((secs - SEARCH.backEnd) / (SEARCH.answerEnd - SEARCH.backEnd));
      yesU = secs < SEARCH.waitEnd ? 0 : smooth(pAnswer);
    }
    writeRibs(litRib.pos, litSegs, t, q);
    writeRibs(ghostRib.pos, litSegs, t, q);
    litRib.geo.attributes.position.needsUpdate = true;
    ghostRib.geo.attributes.position.needsUpdate = true;
    const gates = answerGates(yesU, q, smooth(clamp01((secs - SEARCH.backEnd) / 0.2)));
    // The ghost is painted out exactly where the pink arrives, link by link, so the spine never
    // reads as pink-on-grey (which saturates to white under additive light).
    const wireC = wireColor;
    for (let slot = 0; slot < litSegs.length; slot++) {
      const f = 1 - gates[slot];
      for (let v = 0; v < 12; v++) {
        const o = slot * 36 + v * 3;
        ghostRib.geo.attributes.color.array[o] = wireC.r * f;
        ghostRib.geo.attributes.color.array[o + 1] = wireC.g * f;
        ghostRib.geo.attributes.color.array[o + 2] = wireC.b * f;
      }
    }
    ghostRib.geo.attributes.color.needsUpdate = true;
    const ghostGate = ghostTips.segs.map((s) => 1 - (gates[litSlotOf.get(s.child)] || 0));
    writeTips(ghostTips, t, q, ghostGate);
    const litGate = litTips.segs.map((s) => gates[litSlotOf.get(s.child)] || 0);
    writeTips(litTips, t, q, litGate);

    writeTrail(wrongTrail, wrongU);
    writeTrail(yesTrail, yesU);
    const trailFade = clamp01(1 - q * 1.4);
    // The wrong branch's ink is cleared by the answer: the walk back erases the branch, and the
    // shared prefix is repainted by the spine itself.
    const clear = smooth(clamp01((secs - SEARCH.backEnd) / 0.3));
    wrongTrail.mat.opacity = 0.85 * (1 - clear) * trailFade;
    // The pencil line fades the moment it lands, leaving the verified spine lit (the reference's
    // hold has no white line, only the beam's path and the head).
    const land = 1 - smooth(clamp01((secs - SEARCH.answerEnd) / 0.28));
    yesTrail.mat.opacity = 0.9 * land * trailFade;

    const cur =
      yesU > 0 && secs >= SEARCH.backEnd
        ? trailPoint(yesTrail, yesU)
        : trailPoint(wrongTrail, wrongU);
    if (cursor) {
      const fadeIn = smooth(clamp01((secs - SEARCH.start) / 0.14));
      const fadeOut = 1 - smooth(clamp01((secs - SEARCH.answerEnd) / 0.22));
      const breath =
        secs >= SEARCH.waitEnd && secs < SEARCH.backEnd ? 1 + 0.1 * Math.sin(secs * 12.5) : 1;
      cursor.position.set(cur[0], cur[1], cur[2]);
      cursor.material.opacity = live ? 0.92 * fadeIn * fadeOut * trailFade : 0;
      cursor.scale.setScalar(JOINT_LIT * 1.9 * breath);
    }
    if (wait) {
      const appear = smooth(clamp01((secs - (SEARCH.tryEnd - 0.02)) / 0.18));
      const leave = 1 - smooth(clamp01((secs - SEARCH.waitEnd) / 0.16));
      wait.material.opacity = 0.94 * appear * leave * trailFade;
    }
    if (verdict) {
      const appear = smooth(clamp01((secs - (SEARCH.answerEnd - 0.06)) / 0.18));
      const pop = 0.95 + 0.05 * appear;
      verdict.material.opacity = 0.96 * appear * trailFade;
      verdict.scale.set(1.82 * pop, 0.75 * pop, 1);
    }

    for (const sprite of rootGlows) {
      const age = secs;
      const k = age < 0 ? 0 : smooth(Math.min(age / 0.12, 1)) * clamp01(1 - q * 1.2);
      sprite.material.opacity = sprite.userData.alpha * k;
    }
  }

  // Mount contract (layers/world.html): `play(since, ride)` receives `since` in frames since the
  // arrival pulse, not local seconds; map the frame clock onto the window-local second the
  // layout's growth/exit thresholds are authored in. A probe's closed-form path calls `play(t)`
  // with seconds directly (no second argument).
  function play(since, ride) {
    const secs = ride !== undefined ? since / FILM.fps : since;
    pose(secs);
  }

  // The lit path's current tip at time t: where the head stand-in parks through the growth and
  // the hold. The real beam head waits for the mount.
  function frontAt(t, out3 = new THREE.Vector3()) {
    for (let k = litChain.length - 1; k >= 1; k--) {
      const child = nodes[litChain[k]];
      const g = clamp01((t - child.birth) / GROW_LEN);
      if (g > 0) {
        const parent = nodes[child.parent].p;
        out3.set(
          parent[0] + (child.p[0] - parent[0]) * g,
          parent[1] + (child.p[1] - parent[1]) * g,
          parent[2] + (child.p[2] - parent[2]) * g,
        );
        return out3;
      }
    }
    out3.set(...nodes[0].p);
    return out3;
  }

  const sharp = park.clone();

  return {
    object,
    park,
    play,
    sharp,
    flat: false,
    soft: undefined,
    facts,
    frontAt,
    count: segments.length,
    byKind: {
      wire: segments.length,
      lit: litSegs.length,
      dots: segments.length,
      litDots: litSegs.length,
    },
  };
}
