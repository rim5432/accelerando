// AlexNet's device: the halftone cat photo, two dotted cube stacks and three class bars
// (stage3/T2.1). Authored in the station's frame (systems/camera.js): x across the picture, y up it,
// z toward the camera, the origin at the head's park — a point of clear sky at the assembly's lower
// right, where the beam docks — and a length is in pixels of the film at the station's depth.
//
// Its verb is *classify*, and the claim is *15.3% top-5 error against 26.2% for classical*. The
// machine reads one picture: the cat stands as a dot screen that settles into the image; two stacks
// of feature cubes rise out of it in layers; three bars grow at the far plane, the long one to a
// bright head — the confidence. The photo is the slot's one warm organic surface, in paper, dust and
// amber; the cubes and bars are the cold smoke and wire family. The long bar's head takes the core
// token: ember is the beam's own red and nothing else wears a second red (frame.md · Palette). Every
// state is a function of the frames since the head arrived.
import { PIXEL } from "/film/systems/camera.js";
import { PALETTE } from "/film/systems/tokens.js";

// Layout, px of the station frame.
const PHOTO = { w: 470, h: 360, cx: -80, cy: -10, z: 34, cols: 28, rows: 22 };
const STACKS = [
  { cx: -70, cy: 165, z: -16, cols: 6, rows: 3, cube: 25, gap: 8, layers: 3, depth: 20 },
  { cx: 180, cy: 173, z: -36, cols: 6, rows: 3, cube: 25, gap: 8, layers: 2, depth: 20 },
];
const BARS = [
  { y: 306, left: -290, len: 700, thick: 28, head: true, tone: "wire" },
  { y: 272, left: -290, len: 350, thick: 24, tone: "smoke" },
  { y: 238, left: -290, len: 240, thick: 24, tone: "dust" },
];
const PARK = [130, -150, 0];

// The stay's events, frames after the arrival pulse.
const RESOLVE = 22; // the dot screen settles into the cat
const STAGGER = 5; // frames the resolve's column bands trail one another by
const CUBE_START = 8; // the first layer rises
const CUBE_EVERY = 7; // between layers
const CUBE_RISE = 12; // frames a layer takes
const BAR_START = 6; // the first bar grows
const BAR_EVERY = 5;
const BAR_GROW = 12;
const LEAVE = 52; // the assembly breaks into vertical streaks (camera leave beat f372)
const LEAVE_FOR = 27;

const clamp = (v) => Math.min(Math.max(v, 0), 1);
const within = (p) => clamp(p) * clamp(p) * (3 - 2 * clamp(p));
const between = (s, from, to) => clamp((s - from) / (to - from));

// Seeded layout: the dots' jitter is fixed at the build, never read from the clock.
let seed = 2012;
const lcg = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const inEllipse = (u, v, cu, cv, ru, rv) => {
  const dx = (u - cu) / ru;
  const dy = (v - cv) / rv;
  return 1 - dx * dx - dy * dy; // > 0 inside
};
const inTri = (u, v, a, b, c) => {
  const cross = (q, r) => (q[0] - u) * (r[1] - v) - (q[1] - v) * (r[0] - u);
  const d1 = cross(a, b);
  const d2 = cross(b, c);
  const d3 = cross(c, a);
  return !(d1 < 0 || d2 < 0 || d3 < 0) || !(d1 > 0 || d2 > 0 || d3 > 0);
};
const EYES = [
  [0.42, 0.71],
  [0.58, 0.71],
];

// The cat's silhouette in the photo's normalized plane: body and head ellipses, two ear triangles;
// the eyes are holes in the dot screen. No capture is read: the shape is drawn here.
function maskAt(u, v) {
  const body = clamp(inEllipse(u, v, 0.46, 0.3, 0.38, 0.25) * 1.4);
  const head = clamp(inEllipse(u, v, 0.5, 0.68, 0.24, 0.23) * 1.4);
  const earL = inTri(u, v, [0.33, 0.78], [0.4, 0.98], [0.5, 0.82]) ? 1 : 0;
  const earR = inTri(u, v, [0.67, 0.78], [0.6, 0.98], [0.5, 0.82]) ? 1 : 0;
  let m = Math.max(body, head, earL, earR);
  for (const [ex, ey] of EYES) if (inEllipse(u, v, ex, ey, 0.05, 0.06) > 0) m = 0;
  return m;
}

const dots = [];
for (let j = 0; j < PHOTO.rows; j++)
  for (let i = 0; i < PHOTO.cols; i++) {
    const u = (i + 0.5) / PHOTO.cols;
    const v = (j + 0.5) / PHOTO.rows;
    const jx = (lcg() - 0.5) * 0.16;
    const jy = (lcg() - 0.5) * 0.16;
    const eye = EYES.some(([ex, ey]) => inEllipse(u, v, ex, ey, 0.05, 0.06) > 0);
    dots.push({ i, u: u + jx / PHOTO.cols, v: v + jy / PHOTO.rows, m: maskAt(u, v), eye, warm: v });
  }

export function makeAlexNet(THREE, { solid, line }) {
  const px = (n) => n * PIXEL;
  const object = new THREE.Group();

  const cDust = new THREE.Color(PALETTE.dust);
  const cAmber = new THREE.Color(PALETTE.amber);
  const cSmoke = new THREE.Color(PALETTE.smoke);
  const cPanel = new THREE.Color(PALETTE.panel);
  const cVoid = new THREE.Color(PALETTE.void);

  // The photo's paper backing: one flat plane behind the dot screen.
  const backing = new THREE.Mesh(
    new THREE.BoxGeometry(px(PHOTO.w), px(PHOTO.h), px(4)),
    solid("paper"),
  );
  backing.position.set(px(PHOTO.cx), px(PHOTO.cy), px(PHOTO.z - 6));
  object.add(backing);

  // The dot screen: one instanced square to a cell, its side and tone read from the cat's mask.
  // Its instances spread over the photo, which the base geometry's unit bounding sphere does not
  // cover, so culling is off — every instance is placed explicitly in play().
  const dotMesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshBasicMaterial({ color: PALETTE.paper }),
    dots.length,
  );
  dotMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  dotMesh.frustumCulled = false;
  object.add(dotMesh);

  // The feature-map blocks: each group is a stack of dot-grid planes stepping back and to the right
  // out of the photo, behind the paper back — the lower plane is occluded by the card, the upper
  // planes emerge. Matte solids, front plane smoke, the stepped-back planes wire; wire edges.
  const cubes = [];
  STACKS.forEach((stack, s) => {
    for (let layer = 0; layer < stack.layers; layer++)
      for (let r = 0; r < stack.rows; r++)
        for (let c = 0; c < stack.cols; c++) {
          const geo = new THREE.BoxGeometry(px(stack.cube), px(stack.cube), px(stack.cube));
          const mesh = new THREE.Mesh(geo, solid(layer === 0 ? "smoke" : "wire"));
          mesh.frustumCulled = false;
          mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), line(0.7)));
          const bx = stack.cx + (c - (stack.cols - 1) / 2) * (stack.cube + stack.gap) + layer * 30;
          const by = stack.cy + (r - (stack.rows - 1) / 2) * (stack.cube + stack.gap) + layer * 12;
          const bz = stack.z - layer * stack.depth;
          object.add(mesh);
          cubes.push({ mesh, bx, by, bz, layer, r, stack: s });
        }
  });

  // The three class bars at the far plane; a ranked row in three gray steps, the long one's end its
  // bright head. Flat token tone, so the ranking survives the hold's blur (lit shading would dim them
  // toward the void).
  const bars = BARS.map((spec, k) => {
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.MeshBasicMaterial({ color: PALETTE[spec.tone] }),
    );
    body.frustumCulled = false;
    object.add(body);
    const head = spec.head
      ? new THREE.Mesh(
          new THREE.BoxGeometry(px(26), px(36), px(26)),
          new THREE.MeshBasicMaterial({ color: PALETTE.core }),
        )
      : null;
    if (head) {
      head.frustumCulled = false;
      object.add(head);
    }
    return { spec, body, head, k };
  });

  const m4 = new THREE.Matrix4();
  const identity = new THREE.Quaternion();
  const pos = new THREE.Vector3();
  const sc = new THREE.Vector3();
  const col = new THREE.Color();
  const cellW = PHOTO.w / PHOTO.cols;

  function play(since) {
    const leave = within(between(since, LEAVE, LEAVE + LEAVE_FOR));
    backing.position.set(px(PHOTO.cx), px(PHOTO.cy + leave * 200), px(PHOTO.z - 6));
    backing.scale.set(1 - 0.3 * leave, 1 - 0.7 * leave, 1);

    dots.forEach((d, k) => {
      const band = d.i / PHOTO.cols;
      const qr = within(between(since, band * STAGGER, band * STAGGER + RESOLVE));
      const sideRest = cellW * 0.1;
      const sideMask = cellW * 0.8 * d.m;
      const side = d.eye ? cellW * 0.7 : sideRest + (sideMask - sideRest) * qr;
      const streak = leave * (70 + d.i * 3);
      pos.set(
        px(PHOTO.cx + (d.u - 0.5) * PHOTO.w),
        px(PHOTO.cy + (d.v - 0.5) * PHOTO.h + streak),
        px(PHOTO.z),
      );
      sc.set(px(side), px(side * (1 + 2.2 * leave)), px(side * 0.6));
      m4.compose(pos, identity, sc);
      dotMesh.setMatrixAt(k, m4);
      if (d.eye) col.copy(cPanel);
      else
        col
          .copy(cSmoke)
          .lerp(cDust, qr)
          .lerp(cAmber, qr * d.warm);
      col.lerp(cVoid, leave * 0.6);
      dotMesh.setColorAt(k, col);
    });
    dotMesh.instanceMatrix.needsUpdate = true;
    dotMesh.instanceColor.needsUpdate = true;

    for (const cube of cubes) {
      const rise = within(
        between(
          since,
          CUBE_START + cube.layer * CUBE_EVERY,
          CUBE_START + cube.layer * CUBE_EVERY + CUBE_RISE,
        ),
      );
      const restDrop = 46 + cube.layer * 18;
      const streak = leave * (90 + cube.r * 5);
      cube.mesh.position.set(
        px(cube.bx),
        px(cube.by - restDrop * (1 - rise) + streak),
        px(cube.bz),
      );
      cube.mesh.scale.set(1 - 0.4 * leave, 1 + 1.8 * leave, 1);
    }

    for (const { spec, body, head, k } of bars) {
      const g = within(
        between(since, BAR_START + k * BAR_EVERY, BAR_START + k * BAR_EVERY + BAR_GROW),
      );
      const len = 18 + (spec.len - 18) * g;
      const streak = leave * (90 + k * 12);
      body.scale.set(px(len * (1 - 0.5 * leave)), px(spec.thick * (1 + 1.6 * leave)), px(10));
      body.position.set(px(spec.left + len / 2), px(spec.y + streak), px(-80));
      if (head) {
        const hq = clamp((g - 0.85) / 0.15);
        head.position.set(px(spec.left + len), px(spec.y + streak), px(-80));
        head.scale.setScalar(Math.max(0.001, hq * (1 - 0.6 * leave)));
      }
    }
  }

  const park = new THREE.Vector3(px(PARK[0]), px(PARK[1]), px(PARK[2]));
  return { object, park, play };
}
