// Transformer's device: the lattice dome over a base of vertical struts, with the paper's title on a
// perspective plane beneath the shell (stage4/T2.1). Authored in the station's frame
// (systems/camera.js): x across the picture, y up it, z toward the camera, the origin at the head's
// park — a point of the dome's right surface — and a length is in pixels of the film at the station's
// depth.
//
// Its verb is *weave*. The outline arc stands on the window's first frame; the shell then weaves in
// line by line, meridian and parallel, each line drawn on its own arc-length beat, and what the beam
// draws stays on the object in the 3D scene (stage4/K7). The crown stays open: no face closes the
// shell, it encloses empty space. The title is flat ink on a plane under the shell, the film's own
// face. At the leave the assembly sinks out of the frame's bottom as vertical streaks, then dark —
// the smear is drawn here, never a fade. Every state is a function of the frames since the head
// arrived.
import { PIXEL } from "/film/systems/camera.js";
import { PALETTE } from "/film/systems/tokens.js";

// Layout, px of the station frame.
const R = 340; // dome radius: the shell reads at the station's extent, space.md · Slot 6
const C = { y: -40, z: 0 }; // dome centre: the rim circle sits here
const CROWN = (20 * Math.PI) / 180; // polar angle the meridians end at: the open crown
const STRUT_H = 180; // the struts' drop below the rim
const MERIDIANS = 16;
const STRUTS = 20;
const PARALLEL_TH = [25, 35, 45, 55, 65, 75, 85, 90].map((d) => (d * Math.PI) / 180);

// The weave's beats, frames after the arrival pulse. The outline is already there on the window's
// first frame; the struts and shell lines birth one after another through the hold, the title with
// the first parallels.
const STRUT_BIRTH = -14;
const PARALLEL_FIRST = -12;
const PARALLEL_EVERY = 3;
const MERIDIAN_FIRST = -6;
const MERIDIAN_EVERY = 2;
const TITLE_BIRTH = -4;
const LINE_RAMP = 3;
const TITLE_RAMP = 8;
// The leave: the assembly breaks into vertical streaks and sinks, then the frame is dark.
const LEAVE = 84;
const LEAVE_FOR = 12;

const clamp = (v) => Math.min(Math.max(v, 0), 1);
const within = (p) => clamp(p) * clamp(p) * (3 - 2 * clamp(p));
const between = (s, from, to) => clamp((s - from) / (to - from));

// A point on the dome: theta 0 at the crown, PI/2 at the rim.
function domePoint(phi, theta) {
  const r = R * Math.sin(theta);
  return [r * Math.cos(phi), C.y + R * Math.cos(theta), r * Math.sin(theta)];
}

export function makeTransformer(THREE, { line }) {
  const px = (n) => n * PIXEL;
  const object = new THREE.Group();

  const paper = PALETTE.paper;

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
          color: paper,
          transparent: true,
          opacity,
          dashSize: px(14),
          gapSize: px(9),
        })
      : line(opacity);
    const mesh = new THREE.Line(geometry, material);
    mesh.computeLineDistances();
    mesh.frustumCulled = false;
    object.add(mesh);
    return mesh;
  }

  const shell = [];
  const register = (mesh, birth, jitter) => {
    shell.push({ mesh, birth, jitter, base: mesh.material.opacity });
    return mesh;
  };

  // The outline: the rim circle and the front silhouette meridian, present from the window's first
  // frame — the arc the beam traced before the shell reads.
  const rimPts = [];
  for (let i = 0; i <= 64; i++) rimPts.push(...domePoint((i / 64) * Math.PI * 2, Math.PI / 2));
  const rim = makeLine(rimPts, 0.85, true);
  register(rim, -100, 0);
  // The two silhouette spokes, left and right: the outline reads as the dome's arc before the shell.
  for (const phi of [0, Math.PI]) {
    const side = makeLine(
      Array.from({ length: 25 }, (_, i) =>
        domePoint(phi, CROWN + ((Math.PI / 2 - CROWN) * i) / 24),
      ),
      0.85,
      true,
    );
    register(side, -100, phi === 0 ? 1 : 2);
  }

  // The base: a ring of vertical struts under the rim, each a line dropping from the shell's foot.
  for (let k = 0; k < STRUTS; k++) {
    const phi = (k / STRUTS) * Math.PI * 2;
    const [x, , z] = domePoint(phi, Math.PI / 2);
    const strut = makeLine([x, C.y, z, x, C.y - STRUT_H, z], 0.7, false);
    register(strut, STRUT_BIRTH + (k % 3), k);
  }

  // The parallels: rings of latitude from the rim up toward the open crown.
  PARALLEL_TH.forEach((theta, k) => {
    const pts = [];
    for (let i = 0; i <= 64; i++) pts.push(...domePoint((i / 64) * Math.PI * 2, theta));
    register(makeLine(pts, 0.72, false), PARALLEL_FIRST + k * PARALLEL_EVERY, k);
  });

  // The meridians: arcs from the crown's edge down to the rim, one to each spoke.
  for (let k = 0; k < MERIDIANS; k++) {
    const phi = (k / MERIDIANS) * Math.PI * 2;
    const pts = Array.from({ length: 25 }, (_, i) =>
      domePoint(phi, CROWN + ((Math.PI / 2 - CROWN) * i) / 24),
    );
    register(makeLine(pts, 0.72, false), MERIDIAN_FIRST + k * MERIDIAN_EVERY, k);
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
    titleCtx.fillStyle = paper;
    titleCtx.font = "54px 'Film Latin'";
    titleCtx.textAlign = "center";
    titleCtx.textBaseline = "middle";
    titleCtx.fillText(TITLE, canvas.width / 2, canvas.height / 2);
    texture.needsUpdate = true;
  }

  // The park: a point of the dome's right surface, clear of the strut base. The assembly's station
  // offset in picture px: right-of-centre, lifted into the middle band (space.md · Slot 6).
  const OFFSET = new THREE.Vector3(px(380), px(190), 0);
  const park = new THREE.Vector3(...domePoint(-0.6, 0.95).map((v) => px(v)));

  function play(since) {
    const leave = within(between(since, LEAVE, LEAVE + LEAVE_FOR));

    for (const { mesh, birth, jitter, base } of shell) {
      const born = between(since, birth, birth + LINE_RAMP);
      const frac = within(born);
      const verts = mesh.geometry.getAttribute("position").count;
      mesh.geometry.setDrawRange(0, Math.max(2, Math.round(verts * frac)));
      mesh.material.opacity = base * frac * (1 - leave);
      // The leave: each line stretches down and slides out at the bottom, in its own streak length.
      const streak = leave * (120 + jitter * 14);
      mesh.position.set(0, px(-streak), 0);
      mesh.scale.set(1, 1 + 1.6 * leave, 1);
      mesh.visible = frac > 0 && leave < 1;
    }

    const titleFrac = within(between(since, TITLE_BIRTH, TITLE_BIRTH + TITLE_RAMP));
    if (titleFrac > 0) drawTitle();
    titlePlane.material.opacity = titleFrac * (1 - leave);
    titlePlane.position.y = px(C.y - 210 - leave * 150);
    titlePlane.scale.set(1 - 0.25 * leave, 1 + 0.9 * leave, 1);
    titlePlane.visible = titleFrac > 0 && leave < 1;
  }

  return { object, park, offset: OFFSET, play, drawTitle };
}
