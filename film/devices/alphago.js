// The AlphaGo node's device: a Go board lying level on the world's plane, stones coming down onto it one after
// another through the hold, as the original's do, and then the one move the node makes — a black stone that
// falls from high above the board through the dive, seats at the macro, and the ring of light that spreads from
// it across the board (stage3/T3.1, C22; the slot's path and its records). It is written in the device's frame
// (systems/camera.js · deviceFrame): x across the film, y the world's up, z toward the viewer at the hold, the
// board's centre at the path's own `x` and `z`. A length is in px of the board, an intersection in (file, rank),
// file 1 the left and rank 1 the far side.
//
// Its verb is *play*, its claim *beats Lee Sedol four to one in Seoul*. The board's arrival, the camera's
// push, dive and rise are the path's, not the device's: the plate never moves by itself, and once the rise has
// carried it out of the picture it is not drawn again — the rig's stand looks back over where it lies.
//
// Every state is a pure function of the film's frame: no clock, no chance, nothing kept between frames.
import { PIXEL } from "/film/systems/camera.js";
import { PALETTE } from "/film/systems/tokens.js";
import { NODES } from "/film/timing.js";

const LINES = 19; // intersections a side
const PITCH = 47.1; // px between lines: eighteen cells over 89 % of the face, the rest bare wood
const GRID = PITCH * (LINES - 1);
const FACE = 950;
const THICK = 64; // the slab's, below the top face: 1.3 cells, as the original's side shows at the macro
const STONE_R = 22; // a stone's radius: 0.94 of a cell
const STONE_H = 9; // half its thickness: a lens 18 px tall, its rim 9 px above the face
const RING_R = 104; // the ring's radius at full spread: 2.2 cells
const RING_SIGMA = 4.2; // its glow's: a cream core that thins out over 12 px
const WARMTH = 0.6; // of `amber` in the board's top, the rest `dust` (aesthetic.md · Slot 5 · The imagery)

// The frames are the node's own, f400–f496, each read off the original's through the uniform mapping of its
// 136 frames onto our 96 (ours 400 + (theirs − 357) × 96/136).
const ARRIVE = 416; // the clock's arrival pulse: the hold's first frame; `play` is called with the frames since it
const ENTRY = 410.6; // the board's first frame (the original's f372): there all at once, nearly twice the hold's size, all blur
const EXIT = 477.9; // the frame after its last (the original's f466): out of the picture by the rise, it is not drawn again
const DROP = 2.2; // a stone's fall, in frames, from DROP_H
const DROP_H = 90;

// The stones standing at the end of the hold, read off the original's f396 intersection by intersection
// (the reference's board, 2026-11-28): (file, rank, black, the frame it comes down at — 0 for those already
// standing when the board arrives). Thirteen come down in the first burst, one a frame; seven after three
// frames' pause. The original's order does not alternate, so this is its staging, not a game's record.
const POSITION = [
  [3, 4, 1, 0],
  [9, 3, 1, 0],
  [16, 4, 1, 0],
  [3, 14, 1, 0],
  [13, 16, 1, 0],
  [14, 17, 1, 0],
  [15, 16, 1, 0],
  [16, 15, 1, 0],
  [4, 10, 0, 0],
  [4, 16, 0, 0],
  [6, 17, 0, 0],
  [15, 17, 0, 0],
  [16, 17, 0, 0],
  [17, 14, 0, 0],
  [17, 16, 0, 0],
  [3, 16, 1, 414.8],
  [2, 16, 1, 415.9],
  [2, 17, 1, 416.3],
  [3, 15, 0, 416.6],
  [4, 15, 1, 417.6],
  [2, 15, 0, 418.3],
  [4, 17, 1, 419.0],
  [4, 18, 1, 419.7],
  [2, 14, 0, 420.2],
  [5, 16, 0, 420.6],
  [3, 13, 0, 421.0],
  [10, 16, 1, 421.3],
  [3, 7, 0, 423.7],
  [5, 4, 1, 424.0],
  [17, 6, 0, 424.4],
  [17, 5, 1, 424.8],
  [16, 6, 0, 425.4],
  [14, 4, 1, 425.9],
  [16, 9, 0, 426.3],
];
// The move's stone: black, on the fifth line from the right and the middle row (the original's macro, read
// against its lattice). It shows from the hold's last frames as a point that grows to a stone, hangs about
// 600 px over the board through the push (three of the original's push frames put its ray within 2–24 px of
// the vertical over the seat), drops to 260 px as the dive begins, sinks slowly while the camera keeps it a
// little above the middle of the picture, and seats with the last 70 px in under a frame. The heights are the
// original's, read back along the ray through the stone (path2, keyfall).
const KEY = [15, 10];
const KEY_FALL = [
  // film frame, px above the board
  [424, 620],
  [437, 600],
  [440.6, 290],
  [444.6, 225],
  [448, 142],
  [450.6, 68],
  [451.5, 0],
];
const KEY_GROW = [
  // film frame, the stone's size against its own
  [424, 0.15],
  [430, 1],
];

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
const smooth = (p) => {
  const u = clamp01(p);
  return u * u * (3 - 2 * u);
};

// One curve over the frames: the value at each key, eased between them — zero slope at no key but the first
// and the last, so a fall accelerates and a spread never stops dead.
function curve(keys) {
  return (f) => {
    if (f <= keys[0][0]) return keys[0][1];
    for (let i = 0; i < keys.length - 1; i++) {
      const [f0, v0] = keys[i];
      const [f1, v1] = keys[i + 1];
      if (f <= f1) return v0 + (v1 - v0) * smooth((f - f0) / (f1 - f0));
    }
    return keys[keys.length - 1][1];
  };
}

// The same by straight lengths: for a fall whose speed is read frame by frame, where an ease at every key
// would stop the stone at each of them.
function line(keys) {
  return (f) => {
    if (f <= keys[0][0]) return keys[0][1];
    for (let i = 0; i < keys.length - 1; i++) {
      const [f0, v0] = keys[i];
      const [f1, v1] = keys[i + 1];
      if (f <= f1) return v0 + ((v1 - v0) * (f - f0)) / (f1 - f0);
    }
    return keys[keys.length - 1][1];
  };
}

// A stone: a lens. Its profile is a superellipse's, so the rim is an edge and the crown a dome, and the
// rim point is given twice to break the normal there.
function lensGeometry(THREE, px) {
  const points = [];
  const steps = 12;
  const rim = (u) => STONE_R * u;
  const height = (u) => STONE_H * (1 - u ** 1.6) ** (1 / 1.6);
  for (let i = 0; i <= steps; i++) points.push([rim(i / steps), -height(i / steps)]);
  for (let i = steps; i >= 0; i--) points.push([rim(i / steps), height(i / steps)]);
  return new THREE.LatheGeometry(
    points.map(([r, h]) => new THREE.Vector2(px(r), px(h))),
    28,
  );
}

export function makeAlphaGo(THREE, materials) {
  const px = (n) => n * PIXEL;
  const object = new THREE.Group();
  const board = new THREE.Group();
  const path = NODES.find((n) => n.id === "s05")?.camera?.path;
  board.position.set(px(path?.x ?? 0), 0, px(path?.z ?? 0));
  object.add(board);
  const plate = new THREE.Group();
  board.add(plate);

  // The slab is one lit solid: its top in dust warmed toward amber, its sides the same wood, a tone
  // each by the look's key and fill. Square edges; no rim, no bevel, no shadow on a floor.
  const wood = new THREE.Color(PALETTE.dust).lerp(new THREE.Color(PALETTE.amber), WARMTH);
  // The sides are the fill's own tone: the same wood a seventh darker, so the fill does not blow it white.
  const slab = new THREE.Mesh(
    new THREE.BoxGeometry(px(FACE), px(THICK), px(FACE)),
    materials.solid(wood.clone().multiplyScalar(0.86)),
  );
  slab.position.y = px(-THICK / 2);
  plate.add(slab);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(px(FACE), px(FACE)), materials.solid(wood));
  face.rotation.x = -Math.PI / 2;
  face.position.y = px(0.05);
  plate.add(face);

  // The lattice and its nine points are drawn lines in `panel`, laid a third of a pixel over the face.
  const ink = new THREE.MeshBasicMaterial({
    color: PALETTE.panel,
    transparent: true,
    opacity: 0.75,
    depthWrite: false,
  });
  const LINE = 1.4;
  const flat = (geometry, x, z) => {
    geometry.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(geometry, ink);
    mesh.position.set(px(x), px(0.3), px(z));
    plate.add(mesh);
  };
  const grid = (i) => (i - (LINES - 1) / 2) * PITCH; // a lattice's line, counted from 0
  const at = (n) => grid(n - 1); // a file or a rank, counted from 1, as the stones are
  for (let i = 0; i < LINES; i++) {
    flat(new THREE.PlaneGeometry(px(GRID + LINE), px(LINE)), 0, grid(i));
    flat(new THREE.PlaneGeometry(px(LINE), px(GRID + LINE)), grid(i), 0);
  }
  for (const i of [3, 9, 15])
    for (const j of [3, 9, 15]) flat(new THREE.CircleGeometry(px(3.4), 16), grid(i), grid(j));

  const square = ([file, rank]) => new THREE.Vector3(px(at(file)), 0, px(at(rank)));

  // Stones are matte lit solids: black in `panel`, white in `paper`, each shaded by the look alone.
  const lens = lensGeometry(THREE, px);
  const black = materials.solid("panel");
  const white = materials.solid("paper");
  const stone = (seat, isBlack) => {
    const mesh = new THREE.Mesh(lens, isBlack ? black : white);
    mesh.position.copy(square(seat)).setY(px(STONE_H));
    plate.add(mesh);
    return mesh;
  };
  const drops = POSITION.filter(([, , , lands]) => lands > 0).map(
    ([file, rank, isBlack, lands]) => ({
      mesh: stone([file, rank], isBlack),
      lands,
    }),
  );
  POSITION.filter(([, , , lands]) => !lands).forEach(([file, rank, isBlack]) =>
    stone([file, rank], isBlack),
  );

  const keyStone = stone(KEY, true);
  const keyHeight = line(KEY_FALL);
  const keySize = curve(KEY_GROW);

  // The ring: light laid on the board's plane and added to what is under it — a cream core that thins out
  // over twelve px, its far arc dimmer than its near, since the board is seen from low. Its width is in px of
  // the board whatever its radius.
  const extent = RING_R + 4 * RING_SIGMA;
  const ring = new THREE.Mesh(
    new THREE.PlaneGeometry(px(2 * extent), px(2 * extent)),
    new THREE.ShaderMaterial({
      uniforms: {
        radius: { value: 0 },
        sigma: { value: RING_SIGMA },
        extent: { value: extent },
        tone: { value: new THREE.Color(PALETTE.paper) },
        gain: { value: 0 },
      },
      vertexShader: `
        varying vec2 vBoard;
        void main() {
          vBoard = (position.xy) / ${PIXEL.toFixed(6)};
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        uniform float radius;
        uniform float sigma;
        uniform vec3 tone;
        uniform float gain;
        varying vec2 vBoard;
        void main() {
          float d = length(vBoard) - radius;
          float near = 1.0 - 0.45 * smoothstep(-radius, radius, vBoard.y);
          float a = exp(-0.5 * d * d / (sigma * sigma)) * gain * near;
          gl_FragColor = vec4(tone * a, a);
          #include <colorspace_fragment>
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.copy(square(KEY)).setY(px(0.6));
  plate.add(ring);
  const ringRadius = curve([
    [452.2, STONE_R],
    [455.8, RING_R],
  ]);
  const ringGain = curve([
    [452.2, 0],
    [453.6, 0.55],
    [461.4, 0.55],
    [465.6, 0],
  ]);

  function play(since) {
    const f = since + ARRIVE;
    plate.visible = f >= ENTRY && f < EXIT;
    if (!plate.visible) return;
    for (const { mesh, lands } of drops) {
      // A stone comes down from DROP_H, faster as it goes, and is seated at its frame.
      const u = clamp01((f - (lands - DROP)) / DROP);
      mesh.visible = u > 0;
      mesh.position.y = px(STONE_H + DROP_H * (1 - u) ** 2);
    }
    keyStone.visible = f >= KEY_FALL[0][0];
    if (keyStone.visible) {
      keyStone.position.y = px(STONE_H * keySize(f) + keyHeight(f));
      keyStone.scale.setScalar(keySize(f));
    }
    ring.visible = f >= 452.2 && f < 465.6;
    if (ring.visible) {
      ring.material.uniforms.radius.value = ringRadius(f);
      ring.material.uniforms.gain.value = ringGain(f);
    }
  }

  // Where the hold is soft: the near band opens through the push and the dive, is widest at the macro — the
  // move's stone sharp, the stones a cell nearer and the far side already soft — and closes through the rise.
  const soft = curve([
    [428, 0],
    [437, 6],
    [446, 10],
    [452, 13],
    [459, 13],
    [474, 0],
  ]);

  // Where the hold is sharp: the move's seat, in the object's frame.
  const sharp = square(KEY).add(board.position);

  return {
    object,
    park: new THREE.Vector3(),
    play,
    sharp,
    focus: sharp.clone(),
    flat: true,
    soft,
    // The board's arrival is the path's own: the arrival pulse rocks nothing.
    knock: { frames: 1 },
  };
}
