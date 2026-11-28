// Slot 9 · Aurora, 2023 — the ring of racks seen from inside (stage4/T5.1).
//
// The film's first enclosed space: a circular wall of rack slabs around an unresolved dust core,
// the wall at the perimeter on every side, no far band beyond it (space.md · Slot 9). Authored in
// the station's frame (systems/camera.js): x across the picture, y up it, z toward the camera, the
// origin at the core's centre, a length in pixels of the film at the station's depth.
//
// The verb is *stream* — the inferred treadmill (evidence.md · Slot 9; choices.md C4, C13): the
// racks ride a radial belt outward past the fixed opening at the centre, the ring itself holds
// still, the camera never orbits. A dark backing shell closes the gaps between the ribs: beyond the
// wall is black, not starry. The core stays unresolved through the hold: a loose additive cluster,
// no face to read. At the leave the tunnel is flung off as a streaked mass — the racks accelerate
// outward and stretch, the shell and the core disperse — and the window goes dark; there is no fade
// and no per-window visibility toggle. Every state is a function of the frames since the head
// arrived.
import { PIXEL } from "/film/systems/camera.js";
import { FILM } from "/film/timing.js";
import { PALETTE } from "/film/systems/tokens.js";

// The wall: 54 angular columns, three depth layers each, in one radial band. The treadmill carries
// each rack outward through the band and recycles it at the inner edge; the angle and depth hold.
// A slab's tangential width tracks its radius so the columns stay close-packed around the circle.
// The backing shell sits just outside the outer radius so the gaps read black.
const COLUMNS = 54; // angular columns around the ring
const LAYERS = 3; // depth bands the slabs ride in
const RACKS = COLUMNS * LAYERS;
const MARKS = 3; // lit slot marks on a slab's inner face
const CORE = 600; // particles in the unresolved core
const BAND = { inner: 320, outer: 840 }; // px from the view axis
// The tunnel runs from ahead of the core to past the camera's station-frame z (~2648 px): the wall
// surrounds the camera on every side, the near rank cropping at the frame's perimeter.
const ZLAYERS = [-200, 500, 1300]; // px along the view, away from / toward the camera
const SHELL_R = 880; // px: dark backing radius, just outside the outer band
const SHELL_Z = { far: -270, near: 2800 }; // px along the view the shell spans, past the camera
// The treadmill's outward speed, the head probe's T1.1 law: 1.5 u/s along the spoke, converted to
// station pixels at the station's depth. A slab crosses the radial band and recycles at the inner
// edge; the angle and depth hold.
const SPEED_U_S = 1.5;
const SPEED_PX_S = SPEED_U_S / PIXEL;
const LEAVE_AT = 100; // frames since arrival the tunnel is flung off
const LEAVE_FOR = 8; // frames the throw takes

const clamp = (v) => Math.min(Math.max(v, 0), 1);
const within = (p) => {
  const q = clamp(p);
  return q * q * (3 - 2 * q);
};
const between = (s, from, to) => clamp((s - from) / (to - from));

// Seeded layout: the angles, jitter and marks are fixed at the build, never read from the clock.
let seed = 2023;
const lcg = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

export function makeRacks(THREE, materials) {
  const px = (n) => n * PIXEL;
  const object = new THREE.Group();

  const cDust = new THREE.Color(PALETTE.dust);
  const cSmoke = new THREE.Color(PALETTE.smoke);
  const cWire = new THREE.Color(PALETTE.wire);
  const cPaper = new THREE.Color(PALETTE.paper);
  const cAmber = new THREE.Color(PALETTE.amber);

  // The racks: one slab each, its place on the ring fixed, its radial phase on the belt.
  const racks = [];
  for (let i = 0; i < RACKS; i++) {
    const layer = i % ZLAYERS.length;
    // Depth ranks interleave their angles so the projections close over one another.
    const offset = (layer * Math.PI) / COLUMNS;
    racks.push({
      theta: (i / RACKS) * Math.PI * 2 + offset + (lcg() - 0.5) * 0.06,
      u0: lcg(),
      z0: ZLAYERS[layer] + (lcg() - 0.5) * 360,
      y0: (lcg() - 0.5) * 48,
      h: 200 + lcg() * 70,
      d: 24 + lcg() * 8,
      amber: lcg() < 0.12,
      marks: Array.from({ length: MARKS }, () => ({
        tx: (lcg() - 0.5) * 0.5, // tangential place, of the slab's width
        vy: (lcg() - 0.5) * 0.6, // vertical place, of the slab's height
        len: 0.4 + lcg() * 0.3, // of the slab's width
        thick: 6 + lcg() * 3,
      })),
    });
  }

  const slabGeo = new THREE.BoxGeometry(1, 1, 1);
  const markGeo = new THREE.BoxGeometry(1, 1, 1);
  const markMesh = new THREE.InstancedMesh(
    markGeo,
    new THREE.MeshBasicMaterial({ color: 0xffffff }),
    RACKS * MARKS,
  );
  markMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  markMesh.frustumCulled = false;
  object.add(markMesh);

  // The slabs read as wire frames on black: no opaque panel face, only the edges and the slot marks.
  const slabBodyMat = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const slabMeshes = racks.map(() => {
    const mesh = new THREE.Mesh(slabGeo, slabBodyMat);
    mesh.frustumCulled = false;
    mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(slabGeo), materials.line(0.4)));
    object.add(mesh);
    return mesh;
  });

  // The dark backing shell: an open-ended cylinder just outside the outer band. It closes the gaps
  // between the ribs so the beyond-wall reads black; it carries no cap, so no far side reads.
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
  });
  const shell = new THREE.Mesh(shellGeo, shellMat);
  shell.rotation.x = Math.PI / 2; // cylinder axis → the view axis (z)
  shell.position.z = px((SHELL_Z.near + SHELL_Z.far) / 2);
  object.add(shell);

  // The far veil: a flat dark disc at the tube's far end. It reads as the black beyond the wall,
  // not as an opposite wall — no depth plane, no feature, the core's dust holds in front of it.
  const veilMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color("#05060A"),
    side: THREE.DoubleSide,
    transparent: true,
  });
  const veil = new THREE.Mesh(new THREE.CircleGeometry(px(1200), 72), veilMat);
  veil.position.z = px(SHELL_Z.far - 20);
  object.add(veil);

  // The core: an unresolved additive cluster at the frame's centre. Square sprites, dust tone,
  // sized in world units so they read at any zoom; no shadow, no resolvable shape.
  const positions = new Float32Array(CORE * 3);
  const colors = new Float32Array(CORE * 3);
  const dirs = new Float32Array(CORE * 3);
  const base = new Float32Array(CORE * 3);
  const c = new THREE.Color();
  for (let i = 0; i < CORE; i++) {
    // A loose spheroid: a random direction, a radius biased inward (a dense bright heart, a faint
    // loose veil), flattened along the view.
    const az = lcg() * Math.PI * 2;
    const el = Math.asin(lcg() * 2 - 1);
    const inner = i < CORE / 3;
    const rr = (inner ? 55 : 190) * Math.pow(lcg(), inner ? 0.5 : 0.7);
    const dx = Math.cos(el) * Math.cos(az);
    const dy = Math.cos(el) * Math.sin(az);
    const dz = Math.sin(el);
    base[i * 3] = dx * rr * PIXEL;
    base[i * 3 + 1] = dy * rr * 1.15 * PIXEL;
    base[i * 3 + 2] = dz * rr * 0.5 * PIXEL;
    dirs[i * 3] = dx;
    dirs[i * 3 + 1] = dy;
    dirs[i * 3 + 2] = dz;
    const bright = lcg();
    c.copy(cDust).lerp(cSmoke, bright * 0.4);
    if (inner || bright > 0.86) c.lerp(cPaper, inner ? 0.35 : 0.5);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  const coreGeo = new THREE.BufferGeometry();
  coreGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  coreGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const coreMat = new THREE.PointsMaterial({
    size: px(5.5),
    vertexColors: true,
    transparent: true,
    opacity: 1,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const core = new THREE.Points(coreGeo, coreMat);
  core.frustumCulled = false;
  object.add(core);

  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const pos = new THREE.Vector3();
  const sc = new THREE.Vector3();
  const basis = new THREE.Matrix4();
  const n = new THREE.Vector3();
  const t = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const markPos = new THREE.Vector3();
  const markSc = new THREE.Vector3();
  const col = new THREE.Color();

  function play(since) {
    const tSec = since / FILM.fps;
    const leave = within(between(since, LEAVE_AT, LEAVE_AT + LEAVE_FOR));
    const belt = (SPEED_PX_S * tSec) / (BAND.outer - BAND.inner);

    let mark = 0;
    racks.forEach((rack, i) => {
      const u = (rack.u0 + belt) % 1;
      const r = BAND.inner + u * (BAND.outer - BAND.inner) + leave * leave * 900;
      const slabW = ((2 * Math.PI * r) / COLUMNS) * 0.92;
      n.set(Math.cos(rack.theta), Math.sin(rack.theta), 0);
      t.set(-Math.sin(rack.theta), Math.cos(rack.theta), 0);
      basis.makeBasis(t, up, n);
      q.setFromRotationMatrix(basis);

      pos.set(n.x * r, n.y * r + rack.y0, rack.z0).multiplyScalar(PIXEL);
      const mesh = slabMeshes[i];
      mesh.position.copy(pos);
      mesh.quaternion.copy(q);
      sc.set(px(slabW), px(rack.h * (1 + 0.3 * leave)), px(rack.d * (1 + 3 * leave)));
      mesh.scale.copy(sc);

      // The slot marks ride the slab's inner face, toward the axis.
      rack.marks.forEach((spec, k) => {
        markPos
          .set(spec.tx * slabW, spec.vy * rack.h, -rack.d / 2 - 0.6)
          .applyQuaternion(q)
          .multiplyScalar(PIXEL)
          .add(pos);
        markSc.set(px(slabW * spec.len), px(spec.thick), px(1.2));
        m4.compose(markPos, q, markSc);
        markMesh.setMatrixAt(mark, m4);
        col.copy(rack.amber && k === 0 ? cAmber : cWire).lerp(cDust, 0.25);
        markMesh.setColorAt(mark, col);
        mark++;
      });
    });
    markMesh.instanceMatrix.needsUpdate = true;
    markMesh.instanceColor.needsUpdate = true;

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
    coreMat.opacity = 1 - leave;
  }

  // The park is the core's centre: the station's origin stands where the unresolved cluster is.
  const park = new THREE.Vector3(0, 0, 0);
  return {
    object,
    park,
    play,
    count: { racks: RACKS, marks: RACKS * MARKS, core: CORE, shell: 1 },
  };
}
