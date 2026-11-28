// Stage 6 · T2.4 · slot 1's set: the void holding the odometer's head, the beam line and the one
// reversed Perceptron slab. No terrain is built here (stage5/K10): the island is stage 5's own
// copy, held over only the pull-back tail; the rest of the set stands in the void from the slot's
// first frame (K13).
//
// The only warm in the frame is the head: `core` at the capsule, its glow the fx layer's; the line
// is `beam-pink`, the slab's grid and rings `wire`/`paper`. The slab is one object out of time —
// the only later device this shot carries (stage1/design/choices.md · C8), mirrored, passing once.

import { PALETTE } from "/film/systems/tokens.js";
import { PIXEL } from "/film/systems/camera.js";
import { buildIsland } from "./island.js";

// The slab's stand-in geometry, in our hold stand's world units: a dark panel, its lattice, two
// clusters of white ring nodes, small on black. Mirrored on x — the reversed Perceptron slab.
const SLAB = { w: 0.7, h: 0.38, d: 0.03 };
const SMALL_R = 0.028;
const LARGE_R = 0.044;

const SMALL_RINGS = [
  [-0.2, -0.08],
  [-0.1, 0.1],
  [-0.32, 0.1],
  [-0.04, 0.02],
  [-0.24, 0.04],
  [-0.14, -0.14],
];
const LARGE_RINGS = [
  [0.14, 0.12],
  [-0.22, -0.1],
  [0.36, -0.06],
  [0.1, 0.1],
  [0.08, -0.16],
  [0.4, 0.12],
];

function ring(THREE, radius, color, opacity) {
  const material = new THREE.MeshBasicMaterial({ color, transparent: true, opacity });
  material.userData.baseOpacity = opacity;
  return new THREE.Mesh(new THREE.TorusGeometry(radius, 0.004, 8, 28), material);
}

function buildSlab(THREE) {
  const group = new THREE.Group();

  const panelMat = new THREE.MeshBasicMaterial({ color: PALETTE.panel, transparent: true });
  panelMat.userData.baseOpacity = 1;
  const panel = new THREE.Mesh(new THREE.BoxGeometry(SLAB.w, SLAB.h, SLAB.d), panelMat);
  group.add(panel);
  const edgeMat = new THREE.LineBasicMaterial({
    color: PALETTE.wire,
    transparent: true,
    opacity: 0.8,
  });
  edgeMat.userData.baseOpacity = 0.8;
  group.add(new THREE.LineSegments(new THREE.EdgesGeometry(panel.geometry), edgeMat));

  // The lattice: verticals and horizontals across the face, wire not paint.
  const lattice = [];
  for (let i = 1; i < 8; i++) {
    const x = -SLAB.w / 2 + (i * SLAB.w) / 8;
    lattice.push(x, -SLAB.h / 2, SLAB.d / 2 + 0.001, x, SLAB.h / 2, SLAB.d / 2 + 0.001);
  }
  for (let j = 1; j < 4; j++) {
    const y = -SLAB.h / 2 + (j * SLAB.h) / 4;
    lattice.push(-SLAB.w / 2, y, SLAB.d / 2 + 0.001, SLAB.w / 2, y, SLAB.d / 2 + 0.001);
  }
  const latticeMat = new THREE.LineBasicMaterial({
    color: PALETTE.wire,
    transparent: true,
    opacity: 0.55,
  });
  latticeMat.userData.baseOpacity = 0.55;
  group.add(
    new THREE.LineSegments(
      new THREE.BufferGeometry().setAttribute(
        "position",
        new THREE.Float32BufferAttribute(lattice, 3),
      ),
      latticeMat,
    ),
  );

  for (const [x, y] of SMALL_RINGS) {
    const r = ring(THREE, SMALL_R, PALETTE.paper, 0.85);
    r.position.set(x, y, SLAB.d / 2 + 0.004);
    group.add(r);
  }
  for (const [x, y] of LARGE_RINGS) {
    const r = ring(THREE, LARGE_R, PALETTE.paper, 0.85);
    r.position.set(x, y, SLAB.d / 2 + 0.004);
    group.add(r);
  }

  // Reversed: the mirror flips the clusters, so the slab reads out of time, not as the node's own.
  group.scale.x = -1;
  return group;
}

export function buildSet(THREE) {
  // The world stage 5 built, reused and not rebuilt (stage5/K10): over the tail only.
  const island = buildIsland(THREE);

  // The beam's head: a core capsule on the beam, its halo the fx layer's (frame.md · Materials 5).
  const head = new THREE.Mesh(
    new THREE.CapsuleGeometry(8 * PIXEL, 6 * PIXEL, 6, 16),
    new THREE.MeshBasicMaterial({ color: PALETTE.core }),
  );

  // The beam's line: vertical, faint, carrying the black through so the hold does not read as a cut.
  const beam = new THREE.Mesh(
    new THREE.BoxGeometry(0.008, 6, 0.008),
    new THREE.MeshBasicMaterial({ color: PALETTE.beamPink, transparent: true, opacity: 0.32 }),
  );

  const slab = buildSlab(THREE);

  return { island, head, beam, slab };
}
