// Deep Blue's device: a chessboard with the game on it, authored in the station's frame
// (systems/camera.js) — x across, y up, z toward the camera, origin at the head's park above the
// board's far rim; lengths in pixels at the station's depth. Its verb is *move*; the board stands at
// the position after Kasparov's 16…Bc6 and plays the three plies before the resignation
// (stage2/A22–A29, A34). Nothing is named on screen; the copy carries the score. Pieces are lit
// solids, flat, one tone to a plane, no gloss (frame.md · Materials); the board is paper and smoke.
// Every state is a function of the frames since the head arrived.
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
// The board's matter and its beats (stage2/A22–A25, A34).
const SHADE = 0.45; // the light taken under a piece's foot: it seats in the board, on the side the key leaves
const SEAT = 0.14; // the captured square's faint contact after the piece has gone: the seat held, not a hole
const HOP = { px: 8, delay: 1.2, frames: 14 }; // the strike's wave through the ranks: each rank hops in turn, the far rank first
const WAKE = { wide: 16, live: 0.6, rest: 0.24 }; // a move's path: its width, its light while the piece is carried and after
const BURST = { grains: [110, 180], air: 22, fall: 0.35 }; // a taken piece's dust: a piece's and the queen's, the frames it is up, its fall
const LIT = { mark: 0.22, rest: 0.1, win: 0.22 }; // a machine's move on its square: under the ring, left after it, and the win's left after it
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
    solid("panel", { rim: 0.14 }),
  );
  base.position.z = px(-5);
  base.add(new THREE.LineSegments(new THREE.EdgesGeometry(base.geometry), line(0.7)));
  board.add(base);
  // The squares are inlaid tiles, a hair proud of the base so the edge catches the key as a bevel;
  // the face carries a satin sheen (stage2/A24).
  const square = new THREE.BoxGeometry(px(SQUARE), px(SQUARE), px(3));
  for (let rank = 0; rank < FILES; rank++)
    for (let file = 0; file < FILES; file++) {
      const tile = new THREE.Mesh(
        square,
        solid((file + rank) % 2 ? "paper" : "smoke", { rim: 0.1 }),
      );
      tile.position.set(px((file - 3.5) * SQUARE), px((rank - 3.5) * SQUARE), px(1.5));
      board.add(tile);
    }
  // The face's satin (stage2/A24): a broad band of the key returned off the polished tiles — no
  // texture, only the finish, so the squares read as a surface and not as two inks.
  const sheen = (() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 64;
    const ctx = canvas.getContext("2d");
    const band = ctx.createLinearGradient(0, 64, 64, 0);
    band.addColorStop(0, "rgba(255,255,255,0)");
    band.addColorStop(0.4, "rgba(255,255,255,0)");
    band.addColorStop(0.5, "rgba(255,255,255,0.6)");
    band.addColorStop(0.6, "rgba(255,255,255,0)");
    band.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = band;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(canvas);
  })();
  const satin = new THREE.Mesh(
    new THREE.PlaneGeometry(px(across), px(across)),
    new THREE.MeshBasicMaterial({
      map: sheen,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  satin.position.z = px(3.2);
  board.add(satin);

  // The rim takes the key (stage2/A24): its top edge a line of light, so the board reads a
  // thing with a face and not a diagram laid on the void.
  const side = across / 2 + RIM;
  board.add(
    new THREE.LineSegments(
      new THREE.BufferGeometry().setAttribute(
        "position",
        new THREE.Float32BufferAttribute(
          [
            -side,
            -side,
            0.6,
            side,
            -side,
            0.6,
            side,
            -side,
            0.6,
            side,
            side,
            0.6,
            side,
            side,
            0.6,
            -side,
            side,
            0.6,
            -side,
            side,
            0.6,
            -side,
            -side,
            0.6,
          ].map(px),
          3,
        ),
      ),
      new THREE.LineBasicMaterial({ color: PALETTE.paper, transparent: true, opacity: 0.62 }),
    ),
  );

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
    const side = solid(white ? "paper" : "panel", {
      gloss: white ? 0.55 : 1.15,
      rim: white ? 0.22 : 0.4,
    });
    const face = solid(white ? "paper" : "smoke", { gloss: white ? 0.28 : 0.7, rim: 0.14 }); // a turned part's top, a ball, a box's upper end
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
  // A piece seats in the board (stage2/A24): a soft shade under its foot, toward the side the
  // key leaves. It stays while the piece lifts and goes with it when taken.
  const shadeOf = (() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 64;
    const ctx = canvas.getContext("2d");
    const glow = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    glow.addColorStop(0, "rgba(0,0,0,0.85)");
    glow.addColorStop(0.5, "rgba(0,0,0,0.4)");
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(canvas);
  })();
  const pieces = [];
  const put = (at, kind, white) => {
    const token = piece(kind, white);
    token.position.copy(squareOf(at));
    board.add(token);
    const foot = PROFILES[kind][0][0] * SQUARE * 2.6;
    const shade = new THREE.Mesh(
      new THREE.PlaneGeometry(px(foot), px(foot)),
      new THREE.MeshBasicMaterial({
        map: shadeOf,
        transparent: true,
        opacity: SHADE,
        depthWrite: false,
      }),
    );
    shade.position.set(token.position.x + px(6), token.position.y - px(6), px(2.3));
    board.add(shade);
    const move = MOVES[at.join()];
    pieces.push({
      token,
      shade,
      kind,
      white,
      way: move ? [at, ...move.path] : [at],
      on: move?.on ?? [],
      taken: TAKEN[at.join()],
      seat: at,
    });
  };
  for (const [file, rank, kind, white] of POSITION) put([file, rank], kind, white);

  // A mark on the square a move lands on (stage2/A24): a soft annulus in the move's light —
  // paper for the machine, wire for the champion — one clean edge inside it. Three concentric tori
  // would read as a target; the rings write no depth, so a halo's front cannot hide the edge under it.
  const annulus = (hex) => {
    const [r, g, b] = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext("2d");
    const data = ctx.createImageData(128, 128);
    for (let y = 0; y < 128; y++)
      for (let x = 0; x < 128; x++) {
        const reach = Math.hypot(x + 0.5 - 64, y + 0.5 - 64) / 64;
        const i = 4 * (y * 128 + x);
        data.data[i] = r;
        data.data[i + 1] = g;
        data.data[i + 2] = b;
        data.data[i + 3] = Math.round(255 * Math.exp(-(((reach - 0.62) / 0.11) ** 2) / 2));
      }
    ctx.putImageData(data, 0, 0);
    return new THREE.CanvasTexture(canvas);
  };
  const annuli = {};
  const halo = (hex, size) => {
    if (!annuli[hex]) annuli[hex] = annulus(hex);
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(px(size), px(size)),
      new THREE.MeshBasicMaterial({
        map: annuli[hex],
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    mesh.position.z = px(4);
    board.add(mesh);
    return mesh;
  };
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
      [halo(PALETTE.paper, 2 * SQUARE), 0.5],
      [torus(7, PALETTE.paper, 1, 6), 1],
    ],
    false: [
      [halo(PALETTE.wire, 1.7 * SQUARE), 0.4],
      [torus(3, PALETTE.wire, 1, 6), 1],
    ],
  };
  // The light a move leaves on its square (stage2/A23): a soft disc, opening with the ring
  // and staying after it, so the machine's path is read on the board by the win; the champion's moves
  // leave none of it.
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 128;
  const ctx = sprite.getContext("2d");
  const glow = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  glow.addColorStop(0, rgba(PALETTE.paper, 0.9));
  glow.addColorStop(0.45, rgba(PALETTE.paper, 0.36));
  glow.addColorStop(1, rgba(PALETTE.paper, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 128, 128);
  const pools = MARKS.map(() => {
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
    return pool;
  });
  // A move leaves a wake along its path (stage2/A25): a strip of the move's light — paper for
  // the machine, wire for the champion — bright while carried, a quiet line after.
  const wakeOf = (() => {
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 16;
    const ctx = canvas.getContext("2d");
    const data = ctx.createImageData(64, 16);
    for (let y = 0; y < 16; y++)
      for (let x = 0; x < 64; x++) {
        const along = (x + 0.5) / 64;
        const across = 1 - ((y + 0.5) / 8 - 1) ** 2;
        const i = 4 * (y * 64 + x);
        data.data[i] = data.data[i + 1] = data.data[i + 2] = 255;
        data.data[i + 3] = Math.round(255 * along * across * across);
      }
    ctx.putImageData(data, 0, 0);
    return new THREE.CanvasTexture(canvas);
  })();
  for (const moving of pieces)
    moving.wakes = moving.way.slice(1).map((to, leg) => {
      const a = squareOf(moving.way[leg]);
      const b = squareOf(to);
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(px(a.distanceTo(b)), px(WAKE.wide)),
        new THREE.MeshBasicMaterial({
          map: wakeOf,
          color: moving.white ? PALETTE.paper : PALETTE.wire,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      mesh.position.set((a.x + b.x) / 2, (a.y + b.y) / 2, px(2.6));
      mesh.rotation.z = Math.atan2(b.y - a.y, b.x - a.x);
      mesh.scale.setScalar(0.001);
      board.add(mesh);
      return mesh;
    });
  // A taken piece leaves as a burst (stage2/A25): dust — square sprites in pixels, each a closed
  // form of the frames since the take, throws seeded — and a ring of paper light on its square; the
  // queen's is the larger, because it is the win.
  let seed = 1997;
  const chance = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const bursts = pieces
    .filter(({ taken }) => taken !== undefined)
    .map(({ way, on, taken, kind }) => {
      const at = way[Math.min(on.filter((k) => k < taken).length, way.length - 1)];
      const queen = kind === "queen";
      const grains = Array.from({ length: BURST.grains[queen ? 1 : 0] }, () => {
        const angle = chance() * 2 * Math.PI;
        const run = 1.5 + chance() * 6;
        return {
          vx: Math.cos(angle) * run,
          vy: Math.sin(angle) * run,
          vz: 1.5 + chance() * 5,
          size: 2.5 + chance() * 3.5,
          bright: 0.35 + chance() * 0.5,
        };
      });
      const geo = new THREE.BufferGeometry();
      geo.setAttribute(
        "position",
        new THREE.BufferAttribute(new Float32Array(grains.length * 3), 3),
      );
      geo.setAttribute(
        "aSize",
        new THREE.Float32BufferAttribute(
          grains.map((grain) => grain.size),
          1,
        ),
      );
      geo.setAttribute(
        "aBright",
        new THREE.Float32BufferAttribute(
          grains.map((grain) => grain.bright),
          1,
        ),
      );
      geo.setDrawRange(0, 0);
      const points = new THREE.Points(
        geo,
        new THREE.ShaderMaterial({
          uniforms: { ink: { value: new THREE.Color(PALETTE.dust) }, fade: { value: 0 } },
          vertexShader: `
            attribute float aSize;
            attribute float aBright;
            varying float vBright;
            void main() {
              vBright = aBright;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
              gl_PointSize = aSize;
            }`,
          fragmentShader: `
            uniform vec3 ink;
            uniform float fade;
            varying float vBright;
            void main() {
              gl_FragColor = vec4(ink, vBright * fade);
              #include <colorspace_fragment>
            }`,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      board.add(points);
      const ring = halo(PALETTE.paper, 2 * SQUARE);
      ring.position.set(squareOf(at).x, squareOf(at).y, px(7));
      return { at, taken, queen, grains, geo, points, ring };
    });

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
    for (const { token, shade, way, on, taken, wakes, seat } of pieces) {
      // The legs done, then the one under way: a piece stands at the end of every leg before it.
      const starts = on.map((k) => pulse(k));
      const done = starts.filter((start) => since >= start + CARRY).length;
      const carried = done < starts.length ? between(since, starts[done], starts[done] + CARRY) : 0;
      const [from, to] = [way[done], way[done + 1] ?? way[done]];
      const u = within(carried);
      token.position.copy(
        squareOf([from[0] + (to[0] - from[0]) * u, from[1] + (to[1] - from[1]) * u]),
      );
      // The strike's wave (stage2/A34): the piece's rank hops in its turn, the far rank — under the
      // head's park — first, so the board is struck like a table and not swung like a card.
      const lag = (since - (FILES - 1 - from[1]) * HOP.delay) / HOP.frames;
      const hop = lag > 0 && lag < 1 ? 2 * HOP.px * Math.sin(Math.PI * lag) * (1 - lag) : 0;
      token.position.z = px(LIFT * Math.sin(carried * Math.PI) + hop);
      const leaving =
        taken === undefined ? 0 : between(since, pulse(taken) + LEAVE, pulse(taken) + LEAVE + GONE);
      token.visible = leaving < 1;
      if (leaving > 0) {
        token.position.z = px(TAKE * leaving);
        token.scale.setScalar(1 - 0.5 * leaving);
      }
      // Its shade stays on the square, thinning as the piece rises, and goes with the piece.
      // The captured piece's seat keeps a faint contact on its square after the leave: a place held.
      const lifted = Math.min(Math.max(token.position.z / px(LIFT), 0), 1);
      const gone = taken !== undefined && leaving >= 1;
      if (gone) {
        const home = squareOf(seat);
        shade.position.set(home.x + px(6), home.y - px(6), px(2.3));
        shade.material.opacity = SEAT;
        shade.scale.setScalar(1);
      } else {
        shade.position.set(token.position.x + px(6), token.position.y - px(6), px(2.3));
        shade.material.opacity = SHADE * (1 - 0.6 * lifted) * (1 - leaving);
        shade.scale.setScalar(leaving < 1 ? 1 + 0.3 * lifted : 0.001);
      }
      wakes.forEach((mesh, leg) => {
        const run = between(since, starts[leg], starts[leg] + CARRY);
        const lit =
          run > 0 && run < 1
            ? WAKE.live * Math.sin(Math.PI * run) + WAKE.rest * run
            : since >= starts[leg]
              ? WAKE.rest
              : 0;
        mesh.material.opacity = lit;
        mesh.scale.setScalar(lit > 0 ? 1 : 0.001);
      });
    }
    // A taken piece's burst: its dust up and falling, and the ring opening on its square.
    for (const { at, taken, queen, grains, geo, points, ring } of bursts) {
      const age = since - pulse(taken);
      const up = age >= 0 && age < BURST.air;
      geo.setDrawRange(0, up ? Infinity : 0);
      if (!up) {
        ring.scale.setScalar(0.001);
        continue;
      }
      const { x, y } = squareOf(at);
      grains.forEach((grain, k) =>
        geo.attributes.position.array.set(
          [
            x + px(grain.vx * age),
            y + px(grain.vy * age),
            px(Math.max(2, 24 + grain.vz * age - (BURST.fall / 2) * age * age)),
          ],
          3 * k,
        ),
      );
      geo.attributes.position.needsUpdate = true;
      points.material.uniforms.fade.value = (1 - age / BURST.air) ** 2;
      const open = between(age, 0, 9);
      ring.scale.setScalar(open < 1 ? (queen ? 0.5 : 0.4) + (queen ? 1.6 : 1.1) * open : 0.001);
      ring.material.opacity = (queen ? 0.8 : 0.6) * (1 - open) ** 1.5;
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
    // The light of each of the machine's marks on its square: opened with its ring, and left standing —
    // the quietest where the champion has since taken, the win's own the brightest.
    MARKS.forEach(({ at, on, white }, m) => {
      const opens = between(since, pulse(on) - RING, pulse(on));
      const closes = between(since, pulse(on) + CARRY, pulse(on) + CARRY + RING);
      const pool = pools[m];
      pool.position.x = squareOf(at).x;
      pool.position.y = squareOf(at).y;
      pool.scale.setScalar(0.7 + 0.55 * opens);
      pool.material.opacity = white
        ? LIT.mark * opens * (1 - closes) + (m === MARKS.length - 1 ? LIT.win : LIT.rest) * closes
        : 0;
    });
  }

  // Where the hold is sharp (stage2/A27): the square the machine's moves land on most, f5, lifted by
  // half a carried piece's rise — so a piece in the air over it is as sharp as one standing on it, the
  // near rank softens first and the far rank never (stage2/A27).
  board.updateMatrixWorld(true);
  const sharp = board.localToWorld(squareOf([4.75, 4]).setZ(px(LIFT / 2)));
  return { object, park, sharp, play };
}
