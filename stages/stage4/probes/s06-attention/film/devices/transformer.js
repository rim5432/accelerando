// Slot 6's device: the attention's own trace (stage4/C22). The film's only shell: the nodes on it
// are tokens, and every line is the residue of one query→key meeting — the gesture drawn once, a
// ray out, the crossing, the value returning, then replayed on every pair at once, so what stands
// is a shell of repeated residues, no net of meridians or parallels. Authored in the station's
// frame (systems/camera.js): x across the picture, y up it, z toward the camera, the origin at the
// head's park — a point of the shell's right surface — a length in pixels of the film at the
// station's depth.
//
// Its verb is *weave*. The outline arc stands on the window's first frame; the strut base and the
// title plane come in behind it; the rows (one token's attention over every key) light one after
// another through the hold, each residue's weight carried by its brightness, each node's total
// light summing to one as a softmax row does. Six coats lay the same residue set again at a
// slightly different radius and phase; eight phase-shifted cycles ride the azimuths as eight heads.
// What the beam draws stays on the object in the 3D scene (stage4/K7). The crown stays open: no
// face closes the shell, it encloses empty space. At the leave the assembly breaks into vertical
// streaks and sinks; the smear is drawn here, never a fade. Every state is a function of the
// frames since the head arrived.
import { PIXEL } from "/film/systems/camera.js";
import { PALETTE } from "/film/systems/tokens.js";
import { FILM } from "/film/timing.js";

// Layout, px of the station frame.
const R = 340; // shell radius: the station's extent, space.md · Slot 6
const C = { y: -40, z: 0 }; // shell centre: the rim circle sits here
const CROWN = (20 * Math.PI) / 180; // polar angle the residues end at: the open crown
const STRUT_H = 180; // the struts' drop below the rim
const STRUTS = 20;
const TOKENS = 18; // nodes: readable as tokens, not as grid intersections
const COATS = 6; // six coats of residue read as six layers
const HEADS = 8; // eight phase-shifted cycles read as eight heads

// The weave's beats, frames after the arrival pulse. The outline and the node dots are already
// there on the window's first frame; the strut base, the rows and the title birth one after
// another through the hold.
const STRUT_BIRTH = -10;
const ROW_FIRST = -4; // first row lights just after the arrival pulse
const ROW_LAST = 26; // last row born by f540; after it the full shell overlay holds
const ROW_RAMP = 3;
const TITLE_BIRTH = -4;
const TITLE_RAMP = 8;
// The leave: the assembly breaks into vertical streaks and sinks, then the frame is dark.
const LEAVE = 84;
const LEAVE_FOR = 12;

// Weight → brightness. A row's softmax weights sit near 1/TOKENS; the brightness term spreads the
// row so the heavy keys read bright and the rest stay dim. Line weight itself stays one uniform
// line-width (K5); the weight carries the light, not the stroke.
const W_BRIGHT_FLOOR = 0.3;
const W_BRIGHT_SPAN = 0.7;
const REST_GAIN = 0.12; // already-born but resting rows, pressed dim under the lit row
const LIT_GAIN = 1.0;
const COAT_REST = 0.16; // a coat's resting share of the row's light
const SHIMMER_AMP = 0.22; // the heads' low-amplitude breath across the hold
const SHIMMER_RATE = 2.2; // cycles per second through the hold
const OUT = 12; // ray apex outside the shell, px
const IN = 10; // value apex inside the shell, px

const clamp = (v) => Math.min(Math.max(v, 0), 1);
const within = (p) => {
  const q = clamp(p);
  return q * q * (3 - 2 * q);
};
const between = (s, from, to) => clamp((s - from) / (to - from));

// A point on the shell: theta 0 at the crown, PI/2 at the rim.
function shellPoint(phi, theta, radius = R) {
  const r = radius * Math.sin(theta);
  return [r * Math.cos(phi), C.y + radius * Math.cos(theta), r * Math.sin(phi)];
}

// Deterministic per-pair hash in [0,1): a seeded pair id, no clock, no unseeded chance.
function hash01(i, j) {
  let h = (i * 374761393 + j * 668265263) | 0;
  h = (h ^ (h >> 13)) | 0;
  h = Math.imul(h, 1274126177);
  h = (h ^ (h >> 16)) >>> 0;
  return h / 4294967295;
}

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (a) => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

// The token nodes: a Fibonacci spread over the open hemisphere, crown to rim.
const NODES = Array.from({ length: TOKENS }, (_, k) => {
  const t = k / (TOKENS - 1);
  const theta = CROWN + ((Math.PI / 2 - CROWN) * t) / 1;
  const phi = k * 2.399963229728653; // golden angle
  const point = shellPoint(phi, theta);
  const normal = norm(sub(point, [0, C.y, 0]));
  return { phi, theta, point, normal };
});

// Attention scores: geometric affinity plus a seeded pair perturbation, one row per query token.
const SCORES = NODES.map((ni, i) =>
  NODES.map((nj, j) => {
    const affinity = dot(ni.normal, nj.normal);
    return 1.6 * affinity + 0.9 * (hash01(i, j) - 0.5) - 0.2;
  }),
);

// Softmax over the keys of each query row: the row sums to one by construction, so the node's
// total light reads one.
const WEIGHTS = SCORES.map((row) => {
  const max = Math.max(...row);
  const exp = row.map((s) => Math.exp(s - max));
  const sum = exp.reduce((a, b) => a + b, 0);
  return exp.map((v) => v / sum);
});

// Row birth frame in `since`, evenly spaced from ROW_FIRST to ROW_LAST.
const rowBirth = (i) => ROW_FIRST + ((ROW_LAST - ROW_FIRST) * i) / (TOKENS - 1);

// A point scaled radially about the shell's centre, for one coat's radius.
function coatPoint(point, rho) {
  const centre = [0, C.y, 0];
  return add(centre, mul(sub(point, centre), rho));
}

export function makeTransformer(THREE, materials) {
  const px = (n) => n * PIXEL;
  // Authored lengths are station-frame pixels; world units are px · PIXEL.
  const world = (p) => p.map((v) => v * PIXEL);
  const object = new THREE.Group();

  const wire = new THREE.Color(PALETTE.wire);
  const beam = new THREE.Color(PALETTE.beamPink);
  const core = new THREE.Color(PALETTE.core);

  // A polyline of the station frame's units, built once; its reveal is the draw range. The solid
  // lines take the film's own line material; the outline alone is dashed paper.
  function makeLine(points, opacity, dashed) {
    const flat = points.flat(Infinity).map(px);
    const geometry = new THREE.BufferGeometry().setAttribute(
      "position",
      new THREE.Float32BufferAttribute(flat, 3),
    );
    const material = dashed
      ? new THREE.LineDashedMaterial({
          color: wire,
          transparent: true,
          opacity,
          dashSize: px(14),
          gapSize: px(9),
        })
      : materials.line(opacity);
    const mesh = new THREE.Line(geometry, material);
    mesh.computeLineDistances();
    mesh.frustumCulled = false;
    object.add(mesh);
    return mesh;
  }

  // The outline: the rim circle and the two silhouette spokes, present from the window's first
  // frame — the arc traced before the shell reads.
  const rimPts = [];
  for (let i = 0; i <= 64; i++) rimPts.push(...shellPoint((i / 64) * Math.PI * 2, Math.PI / 2));
  const rim = makeLine(rimPts, 0.85, true);
  rim.userData = { birth: -100, base: 0.85 };
  const spokes = [];
  for (const phi of [0, Math.PI]) {
    const side = makeLine(
      Array.from({ length: 25 }, (_, i) =>
        shellPoint(phi, CROWN + ((Math.PI / 2 - CROWN) * i) / 24),
      ),
      0.85,
      true,
    );
    side.userData = { birth: -100, base: 0.85 };
    spokes.push(side);
  }

  // The base: a ring of vertical struts under the rim, each a line dropping from the shell's foot.
  const struts = [];
  for (let k = 0; k < STRUTS; k++) {
    const phi = (k / STRUTS) * Math.PI * 2;
    const [x, , z] = shellPoint(phi, Math.PI / 2);
    const strut = makeLine([x, C.y, z, x, C.y - STRUT_H, z], 0.7, false);
    strut.userData = { birth: STRUT_BIRTH + (k % 3), base: 0.7 };
    struts.push(strut);
  }

  // The token node dots: the queries and keys, on the shell's surface, present from frame one.
  const nodePos = NODES.map((n) => n.point.map(px)).flat();
  const nodeGeo = new THREE.BufferGeometry().setAttribute(
    "position",
    new THREE.Float32BufferAttribute(nodePos, 3),
  );
  const nodeMat = new THREE.PointsMaterial({
    color: core,
    size: px(9),
    sizeAttenuation: true,
    transparent: true,
    opacity: 1,
  });
  const nodes = new THREE.Points(nodeGeo, nodeMat);
  nodes.frustumCulled = false;
  object.add(nodes);

  // One row's residues, on one coat: merged into one LineSegments mesh so a frame sets one
  // material opacity per row per coat. Vertices are baked with the pair's weight in the colour;
  // the live gain (row lit/resting, coat share, head shimmer) rides the material opacity.
  const rows = [];
  for (let i = 0; i < TOKENS; i++) {
    const head = i % HEADS;
    const phiH = (head / HEADS) * Math.PI * 2;
    const coats = [];
    for (let l = 0; l < COATS; l++) {
      const rho = 1 + 0.022 * (l - (COATS - 1) / 2);
      const phiL = (l / COATS) * Math.PI * 2;
      const positions = [];
      const colors = [];
      const ni = NODES[i];
      for (let j = 0; j < TOKENS; j++) {
        const nj = NODES[j];
        const w = WEIGHTS[i][j];
        const bright = W_BRIGHT_FLOOR + W_BRIGHT_SPAN * clamp(w * TOKENS, 0, 1.4);
        const q = coatPoint(ni.point, rho);
        const k = coatPoint(nj.point, rho);
        const mid = mul(add(q, k), 0.5);
        const out = add(mid, mul(ni.normal, OUT));
        const inn = add(mid, mul(ni.normal, -IN));
        // Gesture: query out to the ray apex, across to the key, back through the value apex to the
        // query. Query side wire; the key crossing beam-pink.
        const verts = [world(q), world(out), world(k), world(inn), world(q)];
        const roles = [wire, wire, beam, beam, wire];
        for (let v = 0; v < verts.length - 1; v++) {
          positions.push(...verts[v], ...verts[v + 1]);
          const c0 = roles[v].clone().multiplyScalar(bright);
          const c1 = roles[v + 1].clone().multiplyScalar(bright);
          colors.push(c0.r, c0.g, c0.b, c1.r, c1.g, c1.b);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
      const mat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0,
      });
      const line = new THREE.LineSegments(geo, mat);
      line.frustumCulled = false;
      object.add(line);
      coats.push({ line, mat, phiL, rho });
    }
    rows.push({ i, head, phiH, coats });
  }

  // The title plane: under the shell, tilted toward the viewer, the paper's title as flat ink. The
  // texture is baked once in the film's own face; the plane lives in the 3D scene, so the camera's
  // rise leaves the ink on the object.
  const TITLE = "Attention Is All You Need";
  const planeW = 520;
  const planeH = 130;
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const titleCtx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const titlePlane = new THREE.Mesh(
    new THREE.PlaneGeometry(px(planeW), px(planeH)),
    new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    }),
  );
  titlePlane.position.set(px(-60), px(C.y - 210), px(-30));
  titlePlane.rotation.x = -0.9; // the sheet recedes in perspective under the shell, not upright paste
  titlePlane.rotation.y = 0.12;
  titlePlane.frustumCulled = false;
  object.add(titlePlane);

  let titleDrawn = false;
  function drawTitle() {
    if (titleDrawn) return;
    titleDrawn = true;
    titleCtx.clearRect(0, 0, canvas.width, canvas.height);
    titleCtx.fillStyle = PALETTE.core;
    titleCtx.font = "54px 'Film Latin'";
    titleCtx.textAlign = "center";
    titleCtx.textBaseline = "middle";
    titleCtx.fillText(TITLE, canvas.width / 2, canvas.height / 2);
    texture.needsUpdate = true;
  }

  // The park: a point of the shell's right surface, clear of the strut base. The assembly's station
  // offset in picture px: right-of-centre, lifted into the middle band (space.md · Slot 6).
  const OFFSET = new THREE.Vector3(px(380), px(190), 0);
  const park = new THREE.Vector3(...shellPoint(-0.6, 0.95).map((v) => px(v)));

  function play(since) {
    const leave = within(between(since, LEAVE, LEAVE + LEAVE_FOR));
    // Local seconds: the arrival pulse sits 16 frames into the window; the shimmer rides the clock
    // the probe already seeks, not a real-time tick.
    const tLocal = (16 + since) / FILM.fps;

    // The active row: the latest row born so far; it carries the lit gain, the rest rest dim.
    let active = -1;
    for (let i = 0; i < TOKENS; i++) if (since >= rowBirth(i)) active = i;
    const full = within(between(since, ROW_LAST, ROW_LAST + 4));

    for (const row of rows) {
      const born = within(between(since, rowBirth(row.i), rowBirth(row.i) + ROW_RAMP));
      const lit = row.i === active ? LIT_GAIN : REST_GAIN;
      const rowGain = Math.max(born * lit, full);
      for (const coat of row.coats) {
        const shimmer =
          1 -
          SHIMMER_AMP +
          SHIMMER_AMP * Math.sin(coat.phiL + row.phiH + tLocal * SHIMMER_RATE + NODES[row.i].phi);
        coat.mat.opacity = rowGain * (COAT_REST + (1 - COAT_REST) * shimmer) * (1 - leave);
      }
    }

    // Outline and struts: birth reveal, then the leave stretches them down as streaks.
    const settled = [...spokes, rim, ...struts];
    for (const mesh of settled) {
      const born = within(between(since, mesh.userData.birth, mesh.userData.birth + ROW_RAMP));
      mesh.material.opacity = mesh.userData.base * born * (1 - leave);
      const streak = leave * (120 + mesh.id * 14);
      mesh.position.set(0, px(-streak), 0);
      mesh.scale.set(1, 1 + 1.6 * leave, 1);
      mesh.visible = born > 0 && leave < 1;
    }

    const titleFrac = within(between(since, TITLE_BIRTH, TITLE_BIRTH + TITLE_RAMP));
    if (titleFrac > 0) drawTitle();
    titlePlane.material.opacity = titleFrac * (1 - leave);
    titlePlane.position.y = px(C.y - 210 - leave * 150);
    titlePlane.scale.set(1 - 0.25 * leave, 1 + 0.9 * leave, 1);
    titlePlane.visible = titleFrac > 0 && leave < 1;

    // The leave: each residue and node drops and stretches as its own vertical streak; the
    // group's mounted pose is left untouched so the ink stays on the object (K7).
    for (const row of rows) {
      for (const coat of row.coats) {
        const streak = leave * (120 + coat.line.id * 14);
        coat.line.position.set(0, px(-streak), 0);
        coat.line.scale.set(1, 1 + 1.6 * leave, 1);
      }
    }
    nodes.position.y = px(-leave * 150);
  }

  return { object, park, offset: OFFSET, play, drawTitle };
}
