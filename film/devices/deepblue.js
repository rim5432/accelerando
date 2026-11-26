// Deep Blue's device: a chessboard with tokens on it, and what it does with them (stage 2 · T12, the second device). It is
// authored in the station's frame (systems/camera.js): x across the picture, y up it, z toward the
// camera, the origin at the head's park — a point of clear sky above the board's far rim, a little
// right of its centre, where the beam docks — and a length is in pixels of the film at the station's
// depth.
//
// Its verb is *move*, and the claim is *beats the reigning world champion, 3.5 to 2.5*. A white ring
// opens on a square; the machine's token is lifted, carried there and set down, and the ring closes on
// it; the champion's token answers from the other side under a grey ring; the machine moves once more.
// The moves are staging: no square, no game and no move is named on screen, and the sources name none.
// The tokens are tokens, not bodies — discs stacked a pawn's height or an officer's, white or dark with
// a light rim, as the look asks (frame.md · Materials) — seen from just above the board, as a referee
// at the table sees it. Every state is a function of the frames since the head arrived.
import { PIXEL } from "/film/systems/camera.js";
import { PALETTE } from "/film/systems/tokens.js";

const FILES = 8;
const SQUARE = 100; // a square's side
const RIM = 12; // the board's rim, beyond the squares
const CLEAR = 120; // the head's park above the far rim, in clear sky
const PAWN = [[0.15, 0.24]]; // a token's discs, of a square: radius and height, along the board's normal
const OFFICER = [
  [0.17, 0.16],
  [0.12, 0.16],
  [0.14, 0.1],
];
const LIFT = 18; // px a token is lifted off the board as it is carried
const FIRST = 16; // frames after the arrival pulse that the first ring opens: the push has settled
const EVERY = 16; // frames: a move to a pulse
const CARRY = 8; // frames a token is carried for
const RING = 4; // frames the ring takes to open before a move, and to close on the token after it
const BACK = ["rook", "knight", "bishop", "queen", "king", "bishop", "knight", "rook"];
const MOVES = [
  { from: [4, 1], to: [4, 3], side: "white" }, // the machine's: a pawn two squares
  { from: [3, 6], to: [3, 4], side: "black" }, // the champion's answer
  { from: [6, 0], to: [5, 2], side: "white" }, // the machine's again: a knight
];
const clamp = (v) => Math.min(Math.max(v, 0), 1);
const within = (p) => clamp(p) * clamp(p) * (3 - 2 * clamp(p));
const between = (s, from, to) => clamp((s - from) / (to - from));
const same = (a, b) => a[0] === b[0] && a[1] === b[1];

export function makeDeepBlue(THREE, { solid, line }) {
  const px = (n) => n * PIXEL;
  const across = FILES * SQUARE;
  const object = new THREE.Group();
  const board = new THREE.Group();
  board.rotation.set(-1.2, 0.3, 0);
  object.add(board);

  // The board: a dark base whose rim is its own, and a light square on every other — a1 is dark.
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(px(across + 2 * RIM), px(across + 2 * RIM), px(10)),
    solid("panel"),
  );
  base.position.z = px(-5);
  base.add(new THREE.LineSegments(new THREE.EdgesGeometry(base.geometry), line(0.7)));
  board.add(base);
  const square = new THREE.BoxGeometry(px(SQUARE), px(SQUARE), px(2));
  for (let rank = 0; rank < FILES; rank++)
    for (let file = 0; file < FILES; file++) {
      if (!((file + rank) % 2)) continue;
      const light = new THREE.Mesh(square, solid("smoke"));
      light.position.set(px((file - 3.5) * SQUARE), px((rank - 3.5) * SQUARE), px(1));
      board.add(light);
    }

  // A token's place on the board: the square's centre.
  const squareOf = ([file, rank]) =>
    new THREE.Vector3(px((file - 3.5) * SQUARE), px((rank - 3.5) * SQUARE), 0);
  const tokens = [];
  const put = (at, kind, white) => {
    const token = new THREE.Group();
    let top = 1; // px above the squares' faces
    for (const [radius, height] of kind === "pawn" ? PAWN : OFFICER) {
      const disc = new THREE.Mesh(
        new THREE.CylinderGeometry(
          px(radius * SQUARE),
          px(radius * SQUARE),
          px(height * SQUARE),
          28,
        ),
        solid(white ? "paper" : "panel"),
      );
      disc.rotation.x = Math.PI / 2;
      disc.position.z = px(top + (height * SQUARE) / 2);
      token.add(disc);
      top += height * SQUARE;
      if (white) continue;
      // A dark token on a dark square is its rim.
      const edge = new THREE.Mesh(
        new THREE.TorusGeometry(px(radius * SQUARE), px(1.6), 6, 32),
        new THREE.MeshBasicMaterial({ color: PALETTE.wire, transparent: true, opacity: 0.8 }),
      );
      edge.position.z = px(top);
      token.add(edge);
    }
    token.position.copy(squareOf(at));
    board.add(token);
    tokens.push({ token, at, rest: token.position.clone() });
  };
  for (let file = 0; file < FILES; file++) {
    put([file, 1], "pawn", true); // white near, on the two low ranks
    put([file, 0], BACK[file], true);
    put([file, 6], "pawn", false); // black far, by the head
    put([file, 7], BACK[file], false);
  }

  // The ring that marks a square, with a halo of its own light: white for the machine's move, grey
  // for the champion's.
  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(px(0.6 * SQUARE), px(26), 8, 56),
    new THREE.MeshBasicMaterial({ color: PALETTE.paper, transparent: true, opacity: 0.3 }),
  );
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(px(0.6 * SQUARE), px(10), 8, 56),
    new THREE.MeshBasicMaterial({ color: PALETTE.paper, transparent: true }),
  );
  const answer = new THREE.Mesh(
    new THREE.TorusGeometry(px(0.6 * SQUARE), px(5), 8, 56),
    new THREE.MeshBasicMaterial({ color: PALETTE.smoke, transparent: true, opacity: 0.9 }),
  );
  board.add(halo, ring, answer);

  // The park stands in clear sky above the board's far rim: a point of the scene the board is set
  // under, a square's width right of its centre.
  const park = new THREE.Vector3();
  board.position
    .copy(new THREE.Vector3(px(SQUARE), px(across / 2 + RIM / 2), 0).applyEuler(board.rotation))
    .negate()
    .add(new THREE.Vector3(0, px(-CLEAR), 0));

  // What every part shows at a frame of the hold. A move takes a pulse: its ring opens over RING
  // frames, the token is carried for CARRY, and the ring closes on it over RING.
  function play(since) {
    tokens.forEach(({ token, at, rest }) => {
      const i = MOVES.findIndex(({ from }) => same(from, at));
      const carried = i < 0 ? 0 : between(since, FIRST + EVERY * i, FIRST + EVERY * i + CARRY);
      token.position.copy(rest);
      if (!carried) return;
      const [file, rank] = MOVES[i].to.map((to, k) => at[k] + (to - at[k]) * within(carried));
      token.position
        .copy(squareOf([file, rank]))
        .setZ(px(rest.z / PIXEL + LIFT * Math.sin(carried * Math.PI)));
    });
    const i = MOVES.findLastIndex(
      (_, k) => since >= FIRST + EVERY * k - RING && since < FIRST + EVERY * k + CARRY + RING,
    );
    for (const [mesh, side, strength] of [
      [halo, "white", 0.3],
      [ring, "white", 1],
      [answer, "black", 0.9],
    ]) {
      if (i < 0 || MOVES[i].side !== side) {
        mesh.scale.setScalar(0.001);
        mesh.material.opacity = 0;
        continue;
      }
      const opens = between(since, FIRST + EVERY * i - RING, FIRST + EVERY * i);
      const closes = between(since, FIRST + EVERY * i + CARRY, FIRST + EVERY * i + CARRY + RING);
      mesh.position.copy(squareOf(MOVES[i].to)).setZ(px(mesh === halo ? 4 : 3));
      mesh.scale.setScalar(1.6 - 0.6 * opens - 0.35 * closes);
      mesh.material.opacity = strength * opens * (1 - closes);
    }
  }

  return { object, park, play };
}
