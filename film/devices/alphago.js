// The AlphaGo node's device: a Go board slab with its grid, the stones played one after another, and
// the ring that blooms from one of them (stage3/T3.1). It is authored in the station's frame
// (systems/camera.js): x across the picture, y up it, z toward the camera, the origin at the head's
// park — a point of clear sky above the far rim — and a length is in pixels of the film at the
// station's depth.
//
// Its verb is *play*, and the claim is *beats Lee Sedol four to one in Seoul*. Two corner groups of
// matte stones are placed through the hold, one after another; one black stone lands and a thin white
// ring blooms from it on the board's plane and spreads over about half a second. The move is staging:
// no square, no game and no move is named on screen, and no label or CJK appears. The slab and the
// stones are lit solids in the film's tokens — board amber over dust, stones panel and core
// — flat faces, one tone to a plane, no specular, no gloss, no lens shape (frame.md · Materials).
// Every state is a function of the frames since the head arrived.
import { PIXEL } from "/film/systems/camera.js";
import { PALETTE } from "/film/systems/tokens.js";

const LINES = 19; // intersections a side
const INTERVAL = 41; // px between lines, at the station's depth
const GRID = (LINES - 1) * INTERVAL;
const RIM = 22; // the slab beyond the outer lines
const SIDE = GRID + 2 * RIM;
const THICK = 18; // the slab's thickness
const STONE_R = INTERVAL * 0.46; // a stone's radius
const STONE_H = STONE_R * 0.78; // a stone's height: a squat turned solid, no lens
const SIDES = 16; // faces to a turned part
const CLEAR = 120; // the head's park above the far rim, in clear sky
const FIRST = 4; // frames after the arrival pulse the first stone lands
const EVERY = 4; // frames between one landing and the next
const LAND = 4; // frames a stone's drop takes
const LIFT = 46; // px a stone hangs above the board before it drops
const RING = 15; // frames the ring takes to spread: about half a second (K7)
const RING_R = 0.75 * INTERVAL; // the ring's full radius, hugging the chosen stone clear of its neighbours
// The stones: file and rank on the grid, black or white, and the order they are played in. The ring
// circles the black stone in the right near group; the groups sit in the two near corners, a few
// black stones hold the far half.
const STONES = [
  { at: [3, 11], black: true },
  { at: [4, 4], black: false },
  { at: [9, 13], black: true },
  { at: [5, 5], black: false },
  { at: [15, 11], black: true },
  { at: [6, 4], black: false },
  { at: [13, 5], black: true },
  { at: [14, 4], black: false },
  { at: [14, 6], black: true, ring: true },
  { at: [15, 5], black: false },
  { at: [3, 6], black: true },
  { at: [16, 6], black: true },
  { at: [12, 4], black: false },
];
const RING_STONE = STONES.find((s) => s.ring);
const clamp = (v) => Math.min(Math.max(v, 0), 1);
const within = (p) => clamp(p) * clamp(p) * (3 - 2 * clamp(p));
const between = (s, from, to) => clamp((s - from) / (to - from));

export function makeAlphaGo(THREE, { solid, line }) {
  const px = (n) => n * PIXEL;
  const object = new THREE.Group();
  const board = new THREE.Group();
  board.rotation.set(-0.85, 0, 0);
  object.add(board);

  // The slab: a warm tan matte solid, its own rim beyond the lines. The top face is dust warmed
  // toward amber; the sides keep dust. No grain, no sheen, one tone to a plane; the edge is a
  // single darker outline. Box groups: +x, −x, +y, −y, +z (top), −z (foot).
  const base = new THREE.Mesh(new THREE.BoxGeometry(px(SIDE), px(SIDE), px(THICK)), [
    solid("dust"),
    solid("dust"),
    solid("dust"),
    solid("dust"),
    solid("amber"),
    solid("dust"),
  ]);
  base.add(new THREE.LineSegments(new THREE.EdgesGeometry(base.geometry), line(0.7)));
  board.add(base);

  // The 19×19 grid on the top face: dark wire lines on the tan, one tone, no weight change.
  const grid = [];
  for (let i = 0; i < LINES; i++) {
    const p = (i - (LINES - 1) / 2) * INTERVAL;
    grid.push(p, -GRID / 2, THICK / 2 + 0.4, p, GRID / 2, THICK / 2 + 0.4);
    grid.push(-GRID / 2, p, THICK / 2 + 0.4, GRID / 2, p, THICK / 2 + 0.4);
  }
  board.add(
    new THREE.LineSegments(
      new THREE.BufferGeometry().setAttribute(
        "position",
        new THREE.Float32BufferAttribute(grid.map(px), 3),
      ),
      line(0.7),
    ),
  );

  const squareOf = ([file, rank]) =>
    new THREE.Vector3(
      px((file - (LINES - 1) / 2) * INTERVAL),
      px((rank - (LINES - 1) / 2) * INTERVAL),
      0,
    );
  // A turned part is turned to flat faces: each triangle its own vertices, so each face is one tone.
  const flat = (geometry) => {
    const faces = geometry.index ? geometry.toNonIndexed() : geometry;
    faces.computeVertexNormals();
    return faces;
  };

  const stones = STONES.map(({ at, black }) => {
    const side = solid(black ? "panel" : "core");
    const face = solid(black ? "panel" : "paper"); // the black stone stays near the void; the white's top is paper
    const turned = [side, face, side]; // a cylinder's groups: its side, its top, its foot
    const mesh = new THREE.Mesh(
      flat(new THREE.CylinderGeometry(px(STONE_R), px(STONE_R * 0.92), px(STONE_H), SIDES)),
      turned,
    );
    mesh.rotation.x = Math.PI / 2;
    mesh.position.copy(squareOf(at));
    mesh.position.z = px(THICK / 2);
    board.add(mesh);
    return mesh;
  });

  // The ring: one thin white line on the board's plane around the chosen stone, blooming outward
  // from it. It writes no depth: a halo's front would otherwise hide the line lying under it.
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(px(RING_R), px(2.5), 8, 64),
    new THREE.MeshBasicMaterial({
      color: PALETTE.paper,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    }),
  );
  ring.position.copy(squareOf(RING_STONE.at));
  ring.position.z = px(THICK / 2 + 1.5);
  board.add(ring);

  // The park stands in clear sky above the far rim: the local origin is that point, so the head
  // docks there wherever the station sets the board.
  board.position
    .copy(new THREE.Vector3(0, px(GRID / 2 + RIM / 2), 0).applyEuler(board.rotation))
    .negate()
    .add(new THREE.Vector3(0, px(-CLEAR), 0));

  const on = (k) => FIRST + EVERY * k;
  const ringOn = on(STONES.indexOf(RING_STONE));

  // What every part shows at a frame of the hold. A stone drops in over LAND frames; before its
  // landing it is scaled to nothing. The ring opens on its stone's landing and spreads over RING.
  function play(since) {
    stones.forEach((mesh, k) => {
      const landed = between(since, on(k), on(k) + LAND);
      const u = within(landed);
      mesh.position.z = px(THICK / 2) + px(STONE_H / 2) + px(LIFT * (1 - u));
      mesh.scale.setScalar(landed > 0 ? 1 : 0.001);
    });
    const spread = between(since, ringOn, ringOn + RING);
    const eased = 1 - (1 - spread) ** 3; // quick off the stone, settling at the group's edge
    const radius = STONE_R + (RING_R - STONE_R) * eased;
    ring.scale.setScalar(spread > 0 ? radius / RING_R : 0.001);
    ring.material.opacity = spread;
  }

  return { object, park: new THREE.Vector3(), play };
}
