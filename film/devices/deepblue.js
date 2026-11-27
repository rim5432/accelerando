// Deep Blue's device: a chessboard with the game on it, and what it does with it (stage 2 · T12, the
// second device). It is authored in the station's frame (systems/camera.js): x across the picture, y up
// it, z toward the camera, the origin at the head's park — a point of clear sky above the board's far
// rim, a little right of its centre, where the beam docks — and a length is in pixels of the film at the
// station's depth.
//
// Its verb is *move*, and the claim is *beats the reigning world champion, 3.5 to 2.5*. The board stands
// at the position of the sixth and last game of the 1997 rematch, after Kasparov's sixteenth move — the
// Caro-Kann he chose against the machine, a knight given on e6 eight moves earlier — and the hold plays
// the three plies before the resignation: the machine's bishop out to f5, the champion's pawn taking it,
// the machine's rook taking the queen on e7; 18…Bxe7 and 19.c4 followed, and Black resigned. The
// machine's half of the score is those three moves, and they are the game's own: the position under them
// is the game's too, twenty-six pieces on the squares the score leaves them. One ring to a move, paper
// for the machine's and wire for the champion's, and the square a move lands on left lit. A piece a move
// takes leaves as a chip leaves the Perceptron's tray: it lifts and shrinks out at the taker's pulse,
// gone before the taker comes down on the square it stood on. Nothing is named on screen — no square, no
// move, no score but the copy's. A piece is a lit solid turned to its own silhouette in twelve faces —
// flat, one tone to a plane, no gloss (frame.md · Materials) — and the board is paper and smoke, so the
// champion's dark pieces stand out on either square. Every state is a function of the frames since the
// head arrived.
import { PIXEL } from "/film/systems/camera.js";
import { PALETTE, rgba } from "/film/systems/tokens.js";

const FILES = 8;
const SQUARE = 100; // a square's side
const RIM = 12; // the board's rim, beyond the squares
const CLEAR = 120; // the head's park above the far rim, in clear sky
const SIDES = 12; // faces to a turned part
// A piece's profile, from the board up, in squares of it: a disc's radius and height; a tapering body's
// two radii and height; a ball's radius; a knight's two boxes, each leaned toward the foe by its angle.
const PROFILES = {
  pawn: [[0.26, 0.06], [0.19, 0.06], { taper: [0.115, 0.1, 0.2] }, { ball: 0.135 }],
  rook: [[0.27, 0.07], { taper: [0.18, 0.2, 0.4] }, [0.235, 0.1]],
  knight: [[0.27, 0.07], { lean: [0.24, 0.2, 0.44, 0.3] }, { lean: [0.26, 0.36, 0.17, 0.55] }],
  bishop: [
    [0.27, 0.07],
    { taper: [0.115, 0.19, 0.38] },
    [0.15, 0.05],
    { ball: 0.12 },
    { ball: 0.05 },
  ],
  queen: [[0.27, 0.07], { taper: [0.13, 0.2, 0.48] }, [0.165, 0.06], [0.14, 0.07], { ball: 0.065 }],
  king: [[0.27, 0.07], { taper: [0.135, 0.2, 0.54] }, [0.17, 0.06], [0.15, 0.08], { cross: 0.16 }],
};
// The position: Kasparov–Deep Blue, New York, 11 May 1997, game 6 (Caro-Kann, B17), after 16…Bc6 —
// that is after 1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nd7 5.Ng5 Ngf6 6.Bd3 e6 7.N1f3 h6 8.Nxe6 Qe7 9.O-O
// fxe6 10.Bg6+ Kd8 11.Bf4 b5 12.a4 Bb7 13.Re1 Nd5 14.Bg3 Kc8 15.axb5 cxb5 16.Qd3 Bc6. White's is the
// side near, on ranks 0 and 1; every square the score has emptied is left empty.
const POSITION = [
  [0, 0, "rook", true], // a1, e1 and g1: the machine has castled, and its queen is out at d3
  [4, 0, "rook", true],
  [6, 0, "king", true],
  [1, 1, "pawn", true],
  [2, 1, "pawn", true],
  [5, 1, "pawn", true],
  [6, 1, "pawn", true],
  [7, 1, "pawn", true],
  [3, 2, "queen", true],
  [5, 2, "knight", true],
  [6, 2, "bishop", true],
  [3, 3, "pawn", true],
  [1, 4, "pawn", false],
  [3, 4, "knight", false],
  [2, 5, "bishop", false],
  [4, 5, "pawn", false],
  [6, 5, "bishop", true], // the bishop on g6 that the hold sends to f5
  [7, 5, "pawn", false],
  [0, 6, "pawn", false],
  [3, 6, "knight", false],
  [4, 6, "queen", false], // the queen on e7 that the rook takes
  [6, 6, "pawn", false],
  [0, 7, "rook", false],
  [2, 7, "king", false],
  [5, 7, "bishop", false],
  [7, 7, "rook", false],
];
// The three plies the hold plays, keyed by the square a piece starts on: one square of travel each, a
// pulse to the move. The bishop goes out to f5 and is taken there; the rook runs the empty e-file and
// takes the queen on e7.
const MOVES = {
  "6,5": { path: [[5, 4]], on: [0] }, // 17.Bf5
  "4,5": { path: [[5, 4]], on: [1] }, // 17…exf5
  "4,0": { path: [[4, 6]], on: [2] }, // 18.Rxe7
};
// What each ply takes, keyed as MOVES is, and the pulse the taken piece leaves on: the bishop on f5, and
// the queen on e7.
const TAKEN = { "6,5": 1, "4,6": 2 };
// The rings, one to a move that lands on the board: paper for the machine's, wire for the champion's. The
// square f5 takes two in a row — the bishop's landing and the pawn that takes it — the second opening a
// frame after the first has closed.
const MARKS = [
  { at: [5, 4], on: 0, white: true },
  { at: [5, 4], on: 1, white: false },
  { at: [4, 6], on: 2, white: true },
];
const LIFT = 70; // px a piece is lifted off the board as it is carried
const TAKE = 120; // px a taken piece rises as it leaves: clear of the taker's own height
const GONE = 5; // frames a taken piece takes to leave
const FIRST = 18; // frames after the arrival pulse that the first ring is whole: the camera's push has landed
const EVERY = 13; // frames: a move to a pulse; one frame clear of CARRY + RING
const CARRY = 9; // frames a piece is carried for
const RING = 3; // frames the ring takes to open before a move, and to close on the piece after it
const LEAVE = 3; // frames into the taker's carry that a taken piece starts to go: it leaves as the taker charges
const clamp = (v) => Math.min(Math.max(v, 0), 1);
const within = (p) => clamp(p) * clamp(p) * (3 - 2 * clamp(p));
const between = (s, from, to) => clamp((s - from) / (to - from));

export function makeDeepBlue(THREE, { solid, line }) {
  const px = (n) => n * PIXEL;
  const across = FILES * SQUARE;
  const object = new THREE.Group();
  const board = new THREE.Group();
  board.rotation.set(-1.2, 0.3, 0);
  object.add(board);

  // The board: a dark base whose rim is its own, and sixty-four squares on it, paper and smoke — a1 smoke.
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
      const tile = new THREE.Mesh(square, solid((file + rank) % 2 ? "paper" : "smoke"));
      tile.position.set(px((file - 3.5) * SQUARE), px((rank - 3.5) * SQUARE), px(1));
      board.add(tile);
    }

  // A square's centre on the board.
  const squareOf = ([file, rank]) =>
    new THREE.Vector3(px((file - 3.5) * SQUARE), px((rank - 3.5) * SQUARE), 0);
  // A curved part is turned to flat faces: each triangle its own vertices, so each face is one tone.
  const flat = (geometry) => {
    const faces = geometry.index ? geometry.toNonIndexed() : geometry;
    faces.computeVertexNormals();
    return faces;
  };
  // A piece: its parts stacked up the board's normal, each a lit solid with a tone to a face. A dark piece
  // shows its tops in smoke: the champion's back rank stands against the void, where panel is lost.
  const piece = (kind, white) => {
    const token = new THREE.Group();
    const side = solid(white ? "paper" : "panel");
    const face = solid(white ? "paper" : "smoke"); // a turned part's top, a ball, a box's upper end
    const turned = [side, face, side]; // a cylinder's groups: its side, its top, its foot
    const boxed = [side, side, side, side, face, side]; // a box's groups: +x, -x, +y, -y, +z, -z
    const toward = white ? -1 : 1; // a knight leans toward its foe
    let top = px(1); // a hair above the squares' faces
    let neck = null;
    for (const part of PROFILES[kind]) {
      if (part.ball !== undefined) {
        const r = px(part.ball * SQUARE);
        const ball = new THREE.Mesh(flat(new THREE.IcosahedronGeometry(r, 1)), face);
        ball.position.z = top + r * 0.8; // a ball beds into the part under it
        token.add(ball);
        top += r * 1.6;
      } else if (part.cross !== undefined) {
        const h = px(part.cross * SQUARE);
        const upright = new THREE.Mesh(new THREE.BoxGeometry(px(5), px(5), h), side);
        const arm = new THREE.Mesh(new THREE.BoxGeometry(px(14), px(5), px(5)), side);
        upright.position.z = arm.position.z = top + h * 0.6;
        token.add(upright, arm);
        top += h;
      } else if (part.lean !== undefined) {
        const [w, d, h] = part.lean.slice(0, 3).map((v) => px(v * SQUARE));
        const box = new THREE.Mesh(new THREE.BoxGeometry(w, d, h).translate(0, 0, h / 2), boxed);
        box.rotation.x = toward * (part.lean[3] - (neck?.userData.lean ?? 0));
        box.position.z = neck ? neck.userData.height : top;
        (neck ?? token).add(box);
        box.userData = { lean: part.lean[3], height: h };
        neck = box;
        top += h;
      } else {
        const [r, h] = part.taper ?? [part[0], part[1]];
        const [r0, r1, rise] = (part.taper ?? [r, r, h]).map((v) => px(v * SQUARE));
        const disc = new THREE.Mesh(flat(new THREE.CylinderGeometry(r0, r1, rise, SIDES)), turned);
        disc.rotation.x = Math.PI / 2;
        disc.position.z = top + rise / 2;
        token.add(disc);
        top += rise;
      }
    }
    return token;
  };
  const pieces = [];
  const put = (at, kind, white) => {
    const token = piece(kind, white);
    token.position.copy(squareOf(at));
    board.add(token);
    const move = MOVES[at.join()];
    pieces.push({
      token,
      way: move ? [at, ...move.path] : [at],
      on: move?.on ?? [],
      taken: TAKEN[at.join()],
    });
  };
  for (const [file, rank, kind, white] of POSITION) put([file, rank], kind, white);

  // A ring marks the square a move lands on: a dark outline, so it reads on either tone of the board, and
  // inside it the move's own colour — paper, in a soft halo of its light, for the machine; wire, thinner,
  // for the champion. The rings write no depth: drawn far to near, a halo's front would otherwise hide
  // the outline and the core lying under it.
  const torus = (tube, color, opacity, z) => {
    const mesh = new THREE.Mesh(
      new THREE.TorusGeometry(px(0.62 * SQUARE), px(tube), 8, 56),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false }),
    );
    mesh.position.z = px(z);
    board.add(mesh);
    return mesh;
  };
  const rings = {
    true: [
      [torus(38, PALETTE.paper, 0.3, 4), 0.3],
      [torus(26, PALETTE.void, 0.75, 5), 0.75],
      [torus(12, PALETTE.paper, 1, 6), 1],
    ],
    false: [
      [torus(13, PALETTE.void, 0.65, 5), 0.65],
      [torus(5.5, PALETTE.wire, 1, 6), 1],
    ],
  };
  // The light a move leaves on the square it lands on: a soft disc under the ring, opening with it and
  // going with it — the board is lit where the machine has been, not only marked (stage2/C68), and the
  // champion's moves leave no light of the machine's. It is a gradient and not a circle, so it has no
  // edge to read as one.
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 128;
  const ctx = sprite.getContext("2d");
  const glow = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  glow.addColorStop(0, rgba(PALETTE.paper, 0.9));
  glow.addColorStop(0.45, rgba(PALETTE.paper, 0.36));
  glow.addColorStop(1, rgba(PALETTE.paper, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 128, 128);
  const pool = new THREE.Mesh(
    new THREE.PlaneGeometry(px(1.9 * SQUARE), px(1.9 * SQUARE)),
    new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(sprite),
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  pool.position.z = px(3);
  board.add(pool);

  // The park stands in clear sky above the board's far rim: a point of the scene the board is set
  // under, a square's width right of its centre.
  const park = new THREE.Vector3();
  board.position
    .copy(new THREE.Vector3(px(SQUARE), px(across / 2 + RIM / 2), 0).applyEuler(board.rotation))
    .negate()
    .add(new THREE.Vector3(0, px(-CLEAR), 0));

  // What every part shows at a frame of the hold. A move takes a pulse: its ring opens over RING frames
  // and is whole on the pulse, the piece is carried for CARRY from it, and the ring closes over RING. A
  // piece a move takes leaves at the pulse — it lifts and shrinks, and is gone before the taker lands.
  function play(since) {
    const pulse = (k) => FIRST + EVERY * k;
    for (const { token, way, on, taken } of pieces) {
      // The legs done, then the one under way: a piece stands at the end of every leg before it.
      const starts = on.map((k) => pulse(k));
      const done = starts.filter((start) => since >= start + CARRY).length;
      const carried = done < starts.length ? between(since, starts[done], starts[done] + CARRY) : 0;
      const [from, to] = [way[done], way[done + 1] ?? way[done]];
      const u = within(carried);
      token.position.copy(
        squareOf([from[0] + (to[0] - from[0]) * u, from[1] + (to[1] - from[1]) * u]),
      );
      token.position.z = px(LIFT * Math.sin(carried * Math.PI));
      const leaving =
        taken === undefined ? 0 : between(since, pulse(taken) + LEAVE, pulse(taken) + LEAVE + GONE);
      token.visible = leaving < 1;
      if (leaving > 0) {
        token.position.z = px(TAKE * leaving);
        token.scale.setScalar(1 - 0.5 * leaving);
      }
    }
    const mark = MARKS.find(
      ({ on }) => since >= pulse(on) - RING && since < pulse(on) + CARRY + RING,
    );
    for (const white of [true, false])
      for (const [mesh, strength] of rings[white]) {
        const mine = mark?.white === white;
        const opens = mine ? between(since, pulse(mark.on) - RING, pulse(mark.on)) : 0;
        const closes = mine
          ? between(since, pulse(mark.on) + CARRY, pulse(mark.on) + CARRY + RING)
          : 1;
        if (mine) {
          mesh.position.x = squareOf(mark.at).x;
          mesh.position.y = squareOf(mark.at).y;
        }
        mesh.scale.setScalar(mine ? 1.5 - 0.5 * opens - 0.3 * closes : 0.001);
        mesh.material.opacity = strength * opens * (1 - closes);
      }
    pool.visible = Boolean(mark?.white);
    if (mark?.white) {
      const opens = between(since, pulse(mark.on) - RING, pulse(mark.on));
      const closes = between(since, pulse(mark.on) + CARRY, pulse(mark.on) + CARRY + RING);
      pool.position.x = squareOf(mark.at).x;
      pool.position.y = squareOf(mark.at).y;
      pool.scale.setScalar(0.7 + 0.55 * opens);
      pool.material.opacity = 0.22 * opens * (1 - closes);
    }
  }

  return { object, park, play };
}
