// Slot 9 · Aurora, 2023 — the ring of racks seen from inside (stage4/T5.1).
//
// The film's first enclosed space: a circular wall of rack slabs around an unresolved dust core,
// the wall at the perimeter on every side, no far band beyond it (space.md · Slot 9). Authored in
// the station's frame (systems/camera.js): x across the picture, y up it, z toward the camera, the
// origin at the core's centre, a length in pixels of the film at the station's depth.
//
// The verb is *stream* — the inferred treadmill (evidence.md · Slot 9; choices.md C4, C13): the
// racks ride a radial belt outward past the fixed opening at the centre, the ring itself holds
// still, the camera never orbits. A dark backing shell closes behind the liner: beyond the wall is
// black, not starry. The core stays unresolved through the hold: a faint loose cluster, no face to
// read. At the leave the tunnel is flung off as a streaked mass — the racks accelerate outward and
// stretch, the shell and the core disperse — and the window goes dark.
import { PIXEL } from "/film/systems/camera.js";
import { FILM, NODES } from "/film/timing.js";
import { PALETTE } from "/film/systems/tokens.js";

// The liner: angular columns to a course, radial courses stacked in depth, two vertical rows. Each
// tile is a thin plate on the cylinder wall: its tangential width comes from the course
// circumference over the column count (with a few percent of overlap), its height from the row
// pitch, so neighbours meet with only a seam line between them. The backing shell sits just
// outside the liner so whatever seam shows reads black.
const COLUMNS = 36; // plates around one course (≈18 on the near half)
const LAYERS = 6; // radial courses the tiles stack in depth
const ROWS = 2; // vertical rows the liner is split into
const RACKS = COLUMNS * LAYERS * ROWS;
const STRIA = 3; // fine vertical striations on a plate's lit face
const CORE = 480; // particles in the unresolved core
const BAND = { inner: 400, outer: 840 }; // px from the view axis, the radial band the tiles ride
// Each radial course also sits at its own z rank so the far rank reads small and veiled, the near
// rank cropping the perimeter. The tunnel reaches past the camera's station-frame z (~2648 px).
const ZRANKS = [-500, -250, 0, 250, 500, 750]; // px along the view, far → near, per course
const ROW_PITCH = 150; // px between the vertical rows
const OVERLAP_W = 1.18; // tangential overlap so tiles meet edge to edge
const OVERLAP_H = 1.1; // vertical overlap between rows
const SHELL_R = 940; // px: dark backing radius, just outside the liner
const SHELL_Z = { far: -750, near: 2800 }; // px along the view the shell spans, past the camera
// The treadmill's outward speed, station px a second: the reference wall streams radially outward
// at +415 / −136 px/s on the 480P frame, i.e. ≈ +934 / −307 px/s at 1080P; the radial belt takes
// that outward drift, a slow angular turn carries the sideways component.
const SPEED_PX_S = 900;
const SPIN_RAD_S = 0.06;
const LEAVE_AT = 100; // frames since arrival the tunnel is flung off
const LEAVE_FOR = 8; // frames the throw takes
// Entry settle: before the arrival pulse the ring holds its arrival scale (not hold size, not a
// miniature gem); over arrive → focusEnd it grows once to hold size and never shrinks back.
const ENTRY_SCALE = 0.62;

// The node's own window, in frames since the arrival pulse: f0 − arrive … f1 − arrive. Outside it
// the device draws nothing (world.html calls play every instant, so the gate lives here).
const NODE = NODES.find((node) => node.id === "s09");
const WINDOW_IN = NODE.f0 - NODE.change.arrive;
const WINDOW_OUT = NODE.f1 - NODE.change.arrive;
const FOCUS_SPAN = NODE.change.focusEnd - NODE.change.arrive;

const clamp = (v) => Math.min(Math.max(v, 0), 1);
const within = (p) => {
  const q = clamp(p);
  return q * q * (3 - 2 * q);
};
const between = (s, from, to) => clamp((s - from) / (to - from));

// Seeded layout: the angles are fixed at the build, never read from the clock.
let seed = 2023;
const lcg = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

export function makeRacks(THREE, materials) {
  const px = (n) => n * PIXEL;
  // The mount loop keeps calling play on the root; the window gate toggles an inner group so the
  // device cannot inherit the neighbour's world outside its own slot.
  const object = new THREE.Group();
  const world = new THREE.Group();
  object.add(world);

  const cDust = new THREE.Color(PALETTE.dust);
  const cSmoke = new THREE.Color(PALETTE.smoke);
  const cPaper = new THREE.Color(PALETTE.paper);
  const cAmber = new THREE.Color(PALETTE.amber);

  // The racks: one plate each. A course is a full ring on its own radial shell; the courses
  // interleave their angles so the seams do not line up radially, and the belt rides each plate a
  // little way within its own shell.
  const racks = [];
  for (let i = 0; i < RACKS; i++) {
    const course = i % LAYERS;
    const row = Math.floor(i / LAYERS) % ROWS;
    const col = Math.floor(i / (LAYERS * ROWS));
    const offset = (course * Math.PI) / COLUMNS;
    racks.push({
      course,
      row,
      col,
      theta: (col / COLUMNS) * Math.PI * 2 + offset,
      u0: lcg(),
      z0: ZRANKS[course],
      y0: (row - 0.5) * ROW_PITCH,
      amber: lcg() < 0.12,
      stria: [-0.28, 0.02, 0.3], // tangential place of each striation, of the plate width
    });
  }

  // Thin plates: a unit plane on the cylinder wall. The shared solid is cloned so the liner can
  // render DoubleSide without mutating the cached material; the head-spill uniform is relinked so
  // the clone still tracks the head. The face carries the light; there is no box top face or side
  // wall reading as a separate surface.
  const plateGeo = new THREE.PlaneGeometry(1, 1);
  const sharedSolid = materials.solid("panel");
  // Each radial course gets its own albedo: the far courses sit behind the core and must read
  // black through the opening, or their lit faces break the hole into pockets (the reference's
  // opening is one continuous black ring). The near courses carry a touch more light than the
  // token so the wall's face lands at the original's luma band.
  const COURSE_LIGHT = [0.10, 0.30, 0.72, 1.0, 1.12, 1.18];
  const plateMats = COURSE_LIGHT.map((factor) => {
    const m = sharedSolid.clone();
    m.uniforms.head = sharedSolid.uniforms.head;
    m.uniforms.albedo.value = sharedSolid.uniforms.albedo.value.clone().multiplyScalar(factor);
    m.side = THREE.DoubleSide;
    return m;
  });
  const plateMeshes = racks.map((rack) => {
    const mesh = new THREE.Mesh(plateGeo, plateMats[rack.course]);
    mesh.frustumCulled = false;
    world.add(mesh);
    return mesh;
  });

  // Fine vertical striations: faint strips on the inner face, the machine detail that reads at
  // 480P.
  const stripGeo = new THREE.BoxGeometry(1, 1, 1);
  const stripMesh = new THREE.InstancedMesh(
    stripGeo,
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.4 }),
    RACKS * STRIA,
  );
  stripMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  stripMesh.frustumCulled = false;
  world.add(stripMesh);

  // The dark backing shell: an open-ended cylinder just outside the liner. It closes behind the
  // tiles so the beyond-wall reads black; it carries no cap, so no far side reads.
  const shellGeo = new THREE.CylinderGeometry(
    px(SHELL_R),
    px(SHELL_R),
    px(SHELL_Z.near - SHELL_Z.far),
    72,
    1,
    true,
  );
  const shellMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color("#05060A"),
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 1,
  });
  const shell = new THREE.Mesh(shellGeo, shellMat);
  shell.rotation.x = Math.PI / 2; // cylinder axis → the view axis (z)
  shell.position.z = px((SHELL_Z.near + SHELL_Z.far) / 2);
  world.add(shell);

  // The far veil: a flat dark disc at the tube's far end. It reads as the black beyond the wall,
  // not as an opposite wall — no depth plane, no feature, the core's dust holds in front of it.
  const veilMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color("#05060A"),
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 1,
  });
  const veil = new THREE.Mesh(new THREE.CircleGeometry(px(1200), 72), veilMat);
  veil.position.z = px(SHELL_Z.far - 20);
  world.add(veil);

  // The core: a faint unresolved additive cluster at the frame's centre. A small dense heart and
  // a thin loose veil, flattened along the view; no shadow, no resolvable shape, no bloom halo.
  const positions = new Float32Array(CORE * 3);
  const colors = new Float32Array(CORE * 3);
  const dirs = new Float32Array(CORE * 3);
  const base = new Float32Array(CORE * 3);
  const c = new THREE.Color();
  for (let i = 0; i < CORE; i++) {
    const az = lcg() * Math.PI * 2;
    const el = Math.asin(lcg() * 2 - 1);
    const inner = i < CORE * 0.6;
    const rr = (inner ? 14 : 34) * Math.pow(lcg(), inner ? 0.5 : 0.75);
    const dx = Math.cos(el) * Math.cos(az);
    const dy = Math.cos(el) * Math.sin(az);
    const dz = Math.sin(el);
    base[i * 3] = dx * rr * PIXEL;
    base[i * 3 + 1] = dy * rr * 1.1 * PIXEL;
    base[i * 3 + 2] = dz * rr * 0.5 * PIXEL;
    dirs[i * 3] = dx;
    dirs[i * 3 + 1] = dy;
    dirs[i * 3 + 2] = dz;
    const bright = lcg();
    c.copy(cDust).lerp(cSmoke, bright * 0.25);
    if (inner && bright > 0.9) c.lerp(cPaper, 0.08);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  const coreGeo = new THREE.BufferGeometry();
  coreGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  coreGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const coreMat = new THREE.PointsMaterial({
    size: px(3.0),
    vertexColors: true,
    transparent: true,
    opacity: 0.6,
    blending: THREE.NormalBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const core = new THREE.Points(coreGeo, coreMat);
  core.frustumCulled = false;
  world.add(core);

  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const pos = new THREE.Vector3();
  const sc = new THREE.Vector3();
  const basis = new THREE.Matrix4();
  const nOut = new THREE.Vector3();
  const t = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const stripPos = new THREE.Vector3();
  const stripSc = new THREE.Vector3();
  const col = new THREE.Color();

  function play(since) {
    // Gate the whole device on its own window: outside f0..f1 the world group does not draw.
    const inside = since > WINDOW_IN && since < WINDOW_OUT;
    world.visible = inside;
    if (!inside) return;

    const tSec = since / FILM.fps;
    const leave = within(between(since, LEAVE_AT, LEAVE_AT + LEAVE_FOR));
    // Monotonic entry: before the pulse the liner is veiled (no complete silhouette in the dash);
    // over arrive → focusEnd it assembles once to hold scale and never shrinks back.
    const assemble = within(between(since, 0, FOCUS_SPAN));
    const enter = ENTRY_SCALE + (1 - ENTRY_SCALE) * assemble;
    world.scale.setScalar(enter);
    const linerOn = assemble > 0.03;
    plateMeshes.forEach((mesh) => {
      mesh.visible = linerOn;
    });
    stripMesh.visible = linerOn;
    const belt = (SPEED_PX_S * tSec) / (BAND.outer - BAND.inner);
    const spin = SPIN_RAD_S * tSec;

    const courseShell = (BAND.outer - BAND.inner) / LAYERS;
    let strip = 0;
    racks.forEach((rack, i) => {
      const u = (rack.u0 + belt) % 1;
      const r =
        BAND.inner +
        rack.course * courseShell +
        (u - 0.5) * courseShell * 0.6 +
        leave * leave * 900;
      const slabW = ((2 * Math.PI * r) / COLUMNS) * OVERLAP_W;
      const h = ROW_PITCH * OVERLAP_H * (1 + 0.3 * leave);
      const theta = rack.theta + spin;
      nOut.set(Math.cos(theta), Math.sin(theta), 0);
      t.set(-Math.sin(theta), Math.cos(theta), 0);
      basis.makeBasis(t, up, nOut);
      q.setFromRotationMatrix(basis);

      pos.set(nOut.x * r, nOut.y * r + rack.y0, rack.z0).multiplyScalar(PIXEL);
      const mesh = plateMeshes[i];
      mesh.position.copy(pos);
      mesh.quaternion.copy(q);
      sc.set(px(slabW), px(h), 1);
      mesh.scale.copy(sc);

      // The striations ride the plate's inner face, toward the axis.
      rack.stria.forEach((sx, k) => {
        stripPos
          .set(sx * slabW, 0, -0.4)
          .applyQuaternion(q)
          .multiplyScalar(PIXEL)
          .add(pos);
        stripSc.set(px(slabW * 0.05), px(h * 0.72), px(0.8));
        m4.compose(stripPos, q, stripSc);
        stripMesh.setMatrixAt(strip, m4);
        col.copy(rack.amber && k === 0 ? cAmber : cSmoke).lerp(cDust, 0.25);
        col.multiplyScalar(COURSE_LIGHT[rack.course]); // far courses stay behind the black opening
        stripMesh.setColorAt(strip, col);
        strip++;
      });
    });
    stripMesh.instanceMatrix.needsUpdate = true;
    stripMesh.instanceColor.needsUpdate = true;

    // The backing shell and far veil ride the throw outward and fade with the wall; no cap reads.
    shellMat.opacity = 1 - leave;
    veilMat.opacity = 1 - leave;
    shell.scale.setScalar(1 + leave * 0.35);

    // The core holds its cluster through the hold; at the leave it disperses outward with the racks.
    const scatter = leave * 340 * PIXEL;
    for (let i = 0; i < CORE; i++) {
      positions[i * 3] = base[i * 3] + dirs[i * 3] * scatter;
      positions[i * 3 + 1] = base[i * 3 + 1] + dirs[i * 3 + 1] * scatter;
      positions[i * 3 + 2] = base[i * 3 + 2] + dirs[i * 3 + 2] * scatter;
    }
    coreGeo.attributes.position.needsUpdate = true;
    coreMat.opacity = (1 - leave) * 0.6 * assemble;
  }

  // Park the head beside the core's near rim: left of it and a little above, toward the camera — the
  // rest the reference holds (head beside the unresolved cluster, not on its centre).
  const park = new THREE.Vector3(px(-70), px(50), px(40));

  // Start hidden before the first seek, mirroring the other self-gated devices.
  play(-100);

  return {
    object,
    park,
    play,
    count: { racks: RACKS, strips: RACKS * STRIA, core: CORE, shell: 1 },
  };
}
