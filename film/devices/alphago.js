// The board is written in the device's frame (systems/camera.js · deviceFrame): x across the film,
// y the world's up, z toward the viewer at the hold, the board's centre at the path's own `x` and
// `z`. A length is in px of the board, an intersection in (file, rank), file 1 the left and rank 1
// the far side.
//
// The board's arrival, the camera's push, dive and rise are the path's, not the device's: the plate never
// moves by itself, and once the rise has carried it out of the picture it is not drawn again — the rig's
// stand looks back over where it lies.
//
// Every state is a pure function of the film's frame: no clock, no chance, nothing kept between frames.
import { PIXEL } from "/film/systems/camera.js";
import { DOF_RADIUS_MAX } from "/film/systems/depth.js";
import { PALETTE } from "/film/systems/tokens.js";
import { NODES } from "/film/timing.js";

const LINES = 19; // intersections a side
const PITCH = 47.1; // px between lines: eighteen cells over 89 % of the face, the rest bare wood
const GRID = PITCH * (LINES - 1);
const FACE = 950;
const THICK = 64; // the slab's, below the top face: 1.3 cells, as the original's side shows at the macro
const STONE_R = 22; // a stone's radius: 0.94 of a cell
const STONE_H = 9; // half its thickness: a lens 18 px tall, its rim 9 px above the face
const RING_R = 106; // the ring's radius once it has opened: 2.25 cells
const RING_OUT = 250; // and once it has run out over the board, thin and gone
const LINE = 3; // a lattice line's width
const POINT = 3.4; // a star point's radius
const INK = 0.75; // how much of `panel` the lattice lays over the wood (C23.5)
const WARMTH = 0.6; // of `amber` in the board's top, the rest `dust` (aesthetic.md · Slot 5 · The imagery)
// The slab's own contact patch: 12 % beyond the footprint, centre alpha 0.16, the 0.55 stop 0.06
// (camera.md · choice 9; board · P6). One flat plane under the foot, no ground, no second caster.
const PATCH_PAD = 0.12;
const PATCH_CENTRE = 0.16;
const PATCH_STOP = 0.06;
// Each seated stone's seat ellipse: its radius stays inside the stone's own footprint, one tone at
// ≈0.12 on the face (stones · P3).
const SEAT_R = STONE_R * 0.9;
const SEAT_ALPHA = 0.12;
// The hang lifts one token step toward `smoke` at full height, and drops back to `panel` at the seat.
const HANG_MIX = 0.5;

// The board's substance (C47). `frame.md` · Light gives the lit solid no specular, one exception for
// the chessboard, and `aesthetic.md` · A24 refused the reference's gloss here in the same breath; the
// person asked this board for a finish, so slot 5 takes a second exception, bounded: a broad sheen and
// a grazing rim, both far under the chessboard's lobes (C113: pieces at 0.55–1.15 gloss, 0.22–0.4 rim).
// The sheen is the material's own `gloss` — a lobe of the one key — never a second light.
const SHEEN = {
  board: 0.1, // the slab's top: a lacquered face catching the key across it
  side: 0.03, // its sides, a seventh darker, catch almost nothing
  black: 0.18, // a lens of black stone: the rim of its dome holds a highlight
  white: 0.2, // the same, one step softer on paper
};
const RIM = {
  board: 0.045, // the top's far edge, where the face turns away at the skim
  side: 0.1, // the slab's cut edges: what a thick slab is read by
  black: 0.06,
  white: 0.05,
};

// The dust off the seats (C48): square `dust` sprites, additive, screen-px sized (frame.md · Materials 3;
// Light, the particles' one term), no shadow, no second light. A stone's fall is 2.2 frames and 90 px,
// so its kick is small: it is read at the skim, not at the hold. The move's stone falls 385 px and takes
// the fuller burst. Ambient motes stay inside the footprint, so the board's extent is still the board's.
const DUST_KICK = 10; // per stone that lands inside the window
const DUST_KEY = 26; // the move's stone, on its seat
const DUST_AMBIENT = 48; // motes hovering over the face, never outside it
const DUST_GAIN = 0.14; // a particle's contribution; stacked overlap runs toward `dust`, never to white
const DUST_AMBIENT_Y = [6, 44]; // px over the face
const DUST_AMBIENT_R = 392; // the far edge of the wood is 475: the motes keep 83 px clear of it

// The board answering a stone (C49): a stone's landing sends a soft ring of light out across the face —
// the wood taking the weight of it, widening and dying well inside a cell — and the ring's own light
// warms the face under it. Neither adds a mark of its own: the ripple is light on the lacquer, not a
// drawn line, and the spill dies before the slab's edge, so the extent stays the board's.
const TOUCH_SPAN = 9; // frames a landing's ripple lives
const TOUCH_SPEED = 17; // px of the board a ripple travels in a frame
const TOUCH_GAIN = 0.24; // a landing's light on the face, at its ring
const RING_SPILL = 0.055; // the ring's light on the face, against the ring's own gain

// The frames are the node's own, f400–f496, each read off the original's through the uniform mapping of its
// 136 frames onto our 96 (ours 400 + (theirs − 357) × 96/136).
const ARRIVE = 416; // the clock's arrival pulse: the hold's first frame; `play` is called with the frames since it
const ENTRY = 410.3; // the board's first drawn instant: between f410 and f411, where the shutter is shut, so f411 opens
// on the board already there, seven tenths larger than the hold and all blur (the original's f372), and the camera's
// jump to it is never drawn
const EXIT = 477.9; // the frame after its last (the original's f466): out of the picture by the rise, it is not drawn again
const DROP = 2.2; // a stone's fall, in frames, from DROP_H
const DROP_H = 90;
const RING_OPEN = 452.2; // the ring's first frame, the stone's seating (the original's f431)
const RING_END = 463; // the frame after its last (the original's f446)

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
// against its lattice). It shows from the hold's last frames as a point that grows to a stone, hangs 385 px over
// the board through the push, drops as the dive begins, sinks while the camera keeps it a little above the middle
// of the picture, and seats with the last 70 px in under a frame. The heights are the original's, read back along
// the ray through the stone to the vertical over its seat, at the poses mid.py gives its frames.
const KEY = [15, 10];
const KEY_FALL = [
  // film frame, px above the board
  [424, 385],
  [436.6, 385],
  [438.7, 350],
  [440.9, 257],
  [443, 251],
  [445.1, 212],
  [447.2, 164],
  [448.6, 125],
  [450, 69],
  [451.4, 13],
  [452.2, 0],
];
const KEY_GROW = [
  // film frame, the stone's size against its own
  [424, 0.15],
  [428.5, 0.5],
  [431.5, 0.8],
  [434, 1],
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

// What a plane lying on the board knows of itself: each fragment's place in px of the board.
const BOARD_VERTEX = `
  varying vec2 vBoard;
  void main() {
    vBoard = position.xy / ${PIXEL.toFixed(6)};
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;

export function makeAlphaGo(THREE, materials) {
  const px = (n) => n * PIXEL;
  const object = new THREE.Group();
  const board = new THREE.Group();
  const path = NODES.find((n) => n.id === "s05")?.camera?.path;
  board.position.set(px(path?.x ?? 0), 0, px(path?.z ?? 0));
  object.add(board);
  const plate = new THREE.Group();
  board.add(plate);

  // The slab is one lit solid: its top in dust warmed toward amber, its sides the same wood, a tone each by the
  // look's key and fill — the sides a seventh darker, so the fill does not blow them white. Square edges; no
  // rim, no bevel, no shadow on a floor. The top is the box's own face: a face laid a hair over the box would
  // fight it in depth where the macro looks along it.
  const wood = new THREE.Color(PALETTE.dust).lerp(new THREE.Color(PALETTE.amber), WARMTH);
  // The sides a seventh darker, so the fill does not blow them white; the top carries the finish (C47).
  const side = materials.solid(wood.clone().multiplyScalar(0.86), {
    gloss: SHEEN.side,
    rim: RIM.side,
  });
  const top = materials.solid(wood.clone(), { gloss: SHEEN.board, rim: RIM.board });
  const slab = new THREE.Mesh(new THREE.BoxGeometry(px(FACE), px(THICK), px(FACE)), [
    side,
    side,
    top,
    side,
    side,
    side,
  ]);
  slab.position.y = px(-THICK / 2);
  plate.add(slab);

  // The contact patch under the slab's foot: a soft darkening hugging the footprint, not a cast
  // shadow on a floor. It rides the plate out the rise (board · P17), and its soft edge fades clear
  // around the slab's outline.
  const patchHalf = (FACE * (1 + PATCH_PAD)) / 2;
  const patch = new THREE.Mesh(
    new THREE.PlaneGeometry(px(2 * patchHalf), px(2 * patchHalf)),
    new THREE.ShaderMaterial({
      uniforms: {
        tone: { value: new THREE.Color(PALETTE.panel) },
        centre: { value: PATCH_CENTRE },
        stop: { value: PATCH_STOP },
        radius: { value: patchHalf },
      },
      vertexShader: BOARD_VERTEX,
      fragmentShader: `
        uniform vec3 tone;
        uniform float centre;
        uniform float stop;
        uniform float radius;
        varying vec2 vBoard;
        void main() {
          float r = length(vBoard) / radius;
          float a = mix(centre, stop, smoothstep(0.0, 0.55, r));
          a *= 1.0 - smoothstep(0.55, 1.0, r);
          gl_FragColor = vec4(tone, a);
          #include <colorspace_fragment>
        }`,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -4,
    }),
  );
  patch.rotation.x = -Math.PI / 2;
  patch.position.y = px(-THICK - 0.3);
  plate.add(patch);

  // The lattice and its nine points are drawn in one plane over the face, a set width in px of the board and
  // anti-aliased by the pixel's own footprint: at the macro's grazing view a line is a third of a px deep, and
  // a mesh that thin, a hair over the face, breaks into dots. The offset keeps it in front of the face in depth.
  const lattice = new THREE.Mesh(
    new THREE.PlaneGeometry(px(FACE), px(FACE)),
    new THREE.ShaderMaterial({
      uniforms: {
        tone: { value: new THREE.Color(PALETTE.panel) },
        pitch: { value: PITCH },
        span: { value: GRID / 2 },
        line: { value: LINE / 2 },
        point: { value: POINT },
      },
      vertexShader: BOARD_VERTEX,
      fragmentShader: `
        uniform vec3 tone;
        uniform float pitch;
        uniform float span;
        uniform float line;
        uniform float point;
        varying vec2 vBoard;
        // A band of half-width w about d from its centre: whole inside, none outside, shared by the px it falls across.
        float band(float d, float w) {
          return clamp((w - d) / fwidth(d) + 0.5, 0.0, 1.0);
        }
        void main() {
          vec2 cell = (vBoard + span) / pitch;
          if (min(cell.x, cell.y) < 0.0 || max(cell.x, cell.y) > ${LINES - 1}.0) discard;
          vec2 toLine = abs(fract(cell + 0.5) - 0.5) * pitch;
          float a = max(band(toLine.x, line), band(toLine.y, line));
          float toPoint = length((fract((cell - 3.0) / 6.0 + 0.5) - 0.5) * 6.0 * pitch);
          gl_FragColor = vec4(tone, max(a, band(toPoint, point)) * ${INK});
          #include <colorspace_fragment>
        }`,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -4,
    }),
  );
  lattice.rotation.x = -Math.PI / 2;
  lattice.position.y = px(0.3);
  lattice.renderOrder = 1;
  plate.add(lattice);

  const at = (n) => (n - 1 - (LINES - 1) / 2) * PITCH; // a file or a rank, counted from 1, as the stones are
  const square = ([file, rank]) => new THREE.Vector3(px(at(file)), 0, px(at(rank)));

  // Stones are lit solids with a stone's finish (C47): black in `panel`, white in `paper` — a lens
  // whose dome and rim hold the key's lobe, one material each for the thirty-five and one clone for the
  // move's stone, whose albedo walks from `panel` toward `smoke` while it hangs (stones · P4).
  const lens = lensGeometry(THREE, px);
  const black = materials.solid("panel", { gloss: SHEEN.black, rim: RIM.black });
  const white = materials.solid("paper", { gloss: SHEEN.white, rim: RIM.white });
  // The move's stone carries its own albedo: a panel/smoke mix while it hangs over the sky, back to
  // panel at the seat (stones · P4). Tokens only — no rim, no specular, no second light.
  const hang = black.clone();
  hang.uniforms.head = black.uniforms.head;
  const panelTone = new THREE.Color(PALETTE.panel);
  const smokeTone = new THREE.Color(PALETTE.smoke);
  const emberTone = new THREE.Color(PALETTE.ember);
  const stone = (seat, isBlack, mat = isBlack ? black : white) => {
    const mesh = new THREE.Mesh(lens, mat);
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

  // A flat seat ellipse under each seated stone: a one-tone darker footprint on the board's own face,
  // inside the stone's outline — an occlusion read, not a cast shadow (stones · P3). One instanced
  // mesh, one draw; the ellipse appears only once the stone has landed, and rides the plate out.
  const seatSpots = POSITION.map(([file, rank, , lands]) => ({ file, rank, lands })).concat([
    { file: KEY[0], rank: KEY[1], lands: RING_OPEN },
  ]);
  const seatGeo = new THREE.PlaneGeometry(px(2 * SEAT_R), px(2 * SEAT_R));
  seatGeo.rotateX(-Math.PI / 2);
  const seats = new THREE.InstancedMesh(
    seatGeo,
    new THREE.ShaderMaterial({
      uniforms: {
        tone: { value: new THREE.Color(PALETTE.panel) },
        alpha: { value: SEAT_ALPHA },
        radius: { value: SEAT_R },
      },
      vertexShader: `
        varying vec2 vSeat;
        void main() {
          vSeat = position.xz / ${PIXEL.toFixed(6)};
          #include <begin_vertex>
          #include <project_vertex>
        }`,
      fragmentShader: `
        uniform vec3 tone;
        uniform float alpha;
        uniform float radius;
        varying vec2 vSeat;
        void main() {
          float r = length(vSeat) / radius;
          float a = alpha * (1.0 - smoothstep(0.0, 1.0, r));
          gl_FragColor = vec4(tone, a);
          #include <colorspace_fragment>
        }`,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -4,
    }),
    seatSpots.length,
  );
  seats.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  seats.frustumCulled = false;
  seats.renderOrder = 1;
  plate.add(seats);
  const seatDummy = new THREE.Object3D();

  const keyStone = stone(KEY, true, hang);
  const keyHeight = line(KEY_FALL);
  const keySize = curve(KEY_GROW);

  // The ember on the move's stone while it is in the air (C50): a red edging that pulses on the fall
  // and is gone the frame the seat takes it. A ring, not a disc — the centre is clear, so the stone
  // keeps its own black body and only its rim goes hot; the body takes a little of the ember too, and
  // `C42`'s panel-to-smoke hang stays as the base mix.
  const ember = (() => {
    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d");
    const v = parseInt(PALETTE.ember.slice(1), 16);
    const rgba = (a) => `rgba(${(v >> 16) & 255}, ${(v >> 8) & 255}, ${v & 255}, ${a})`;
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, rgba(0));
    grad.addColorStop(0.66, rgba(0));
    grad.addColorStop(0.75, rgba(1));
    grad.addColorStop(0.87, rgba(0.22));
    grad.addColorStop(1, rgba(0));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: new THREE.CanvasTexture(canvas),
        depthWrite: false,
        transparent: true,
        opacity: 0,
      }),
    );
    sprite.visible = false;
    sprite.renderOrder = 4;
    plate.add(sprite);
    return sprite;
  })();

  // The ring: a band of light on the board's plane, laid over what is under it — white, covering the lines it
  // crosses, as the original's does. It opens from the stone in a frame and a half to a little over two cells,
  // runs out across the board from the macro on, and widens, thins and fades as it goes.
  const extent = RING_OUT + 24;
  const ring = new THREE.Mesh(
    new THREE.PlaneGeometry(px(2 * extent), px(2 * extent)),
    new THREE.ShaderMaterial({
      uniforms: {
        radius: { value: 0 },
        width: { value: 0 },
        edge: { value: 3 },
        tone: { value: new THREE.Color(PALETTE.paper) },
        gain: { value: 0 },
      },
      vertexShader: BOARD_VERTEX,
      fragmentShader: `
        uniform float radius;
        uniform float width;
        uniform float edge;
        uniform vec3 tone;
        uniform float gain;
        varying vec2 vBoard;
        void main() {
          float d = length(vBoard) - radius; // signed: <0 inside the ring, >0 outside
          // Inner edge a step on the band's inner radius, fwidth AA; the outer edge keeps its falloff (C23 · 4; K7).
          float inner = clamp((width + d) / fwidth(d) + 0.5, 0.0, 1.0);
          float outer = 1.0 - smoothstep(width - edge, width + edge, d);
          float a = gain * inner * outer;
          gl_FragColor = vec4(tone, a);
          #include <colorspace_fragment>
        }`,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -8,
    }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.copy(square(KEY)).setY(px(0.6));
  ring.renderOrder = 2;
  plate.add(ring);

  // The ring's spill on the lacquer (C49): the band's light spread wide under it, warming the face as
  // it runs out — and dying before the wood's edge, so the frame's extent stays the board's own.
  const spill = new THREE.Mesh(
    new THREE.PlaneGeometry(px(2 * extent), px(2 * extent)),
    new THREE.ShaderMaterial({
      uniforms: {
        radius: { value: 0 },
        width: { value: 0 },
        gain: { value: 0 },
        tone: { value: new THREE.Color(PALETTE.paper) },
        spill: { value: RING_SPILL },
        reach: { value: FACE / 2 },
      },
      vertexShader: BOARD_VERTEX,
      fragmentShader: `
        uniform float radius;
        uniform float width;
        uniform float gain;
        uniform vec3 tone;
        uniform float spill;
        uniform float reach;
        varying vec2 vBoard;
        void main() {
          float d = abs(length(vBoard) - radius);
          float spread = 34.0 + width * 4.0;
          float a = gain * spill * exp(-(d / spread) * (d / spread));
          float edge = 1.0 - smoothstep(reach - 52.0, reach - 8.0, max(abs(vBoard.x), abs(vBoard.y)));
          gl_FragColor = vec4(tone, a * edge);
          #include <colorspace_fragment>
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -6,
    }),
  );
  spill.rotation.x = -Math.PI / 2;
  spill.position.copy(square(KEY)).setY(px(0.45));
  spill.renderOrder = 1;
  plate.add(spill);

  // The face answering a landing (C49): a soft ripple of `paper` light running out from the seat a stone
  // has just taken, four landings at once at most — the wood's own reply, not a second ring.
  const touch = new THREE.Mesh(
    new THREE.PlaneGeometry(px(FACE), px(FACE)),
    new THREE.ShaderMaterial({
      uniforms: {
        tone: { value: new THREE.Color(PALETTE.paper) },
        hits: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, 0, 0)) },
        speed: { value: TOUCH_SPEED },
        gain: { value: TOUCH_GAIN },
        reach: { value: FACE / 2 },
      },
      vertexShader: BOARD_VERTEX,
      fragmentShader: `
        uniform vec3 tone;
        uniform vec4 hits[4];
        uniform float speed;
        uniform float gain;
        uniform float reach;
        varying vec2 vBoard;
        void main() {
          float a = 0.0;
          for (int i = 0; i < 4; i++) {
            vec4 h = hits[i];
            if (h.w <= 0.0) continue;
            float d = length(vBoard - h.xy);
            float r = h.z * speed;
            a += h.w * gain * exp(-pow((d - r) / 12.0, 2.0)) * exp(-h.z / 3.4);
          }
          float edge = 1.0 - smoothstep(reach - 52.0, reach - 8.0, max(abs(vBoard.x), abs(vBoard.y)));
          gl_FragColor = vec4(tone, min(0.55, a) * edge);
          #include <colorspace_fragment>
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -5,
    }),
  );
  touch.rotation.x = -Math.PI / 2;
  touch.position.y = px(0.4);
  touch.renderOrder = 1;
  plate.add(touch);

  // The dust off the seats (C48). One Points, one draw: each mote is a square `dust` sprite, additive,
  // sized in screen px, its place a closed form of the film's frame — no clock, no chance at play time.
  // A stone that seats inside the window lifts its own small cloud; the move's stone, falling 385 px,
  // lifts the fuller one; and a hundred and fifty motes hover over the wood, inside its footprint,
  // so the air reads alive without reaching past the board's edge.
  const seats5 = POSITION.map(([file, rank, , lands]) => ({
    x: at(file),
    z: at(rank),
    lands,
  })).filter((s) => s.lands > 0);
  const moteCount = seats5.length * DUST_KICK + DUST_KEY + DUST_AMBIENT;
  let moteUniforms = null;
  {
    let seed = 2016;
    const chance = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const seat = new Float32Array(moteCount * 2);
    const lands = new Float32Array(moteCount);
    const delay = new Float32Array(moteCount);
    const life = new Float32Array(moteCount);
    const ang = new Float32Array(moteCount);
    const reach = new Float32Array(moteCount); // a kick's start radius, an ambient mote's drift
    const spread = new Float32Array(moteCount);
    const lift = new Float32Array(moteCount); // a kick's height, an ambient mote's altitude
    const size = new Float32Array(moteCount);
    const bright = new Float32Array(moteCount);
    const kind = new Float32Array(moteCount); // 0 a kick, 1 the hovering air
    const phase = new Float32Array(moteCount);
    let k = 0;
    const put = (x, z, land, d, l, a, r, sp, h, sz, br, kd, ph) => {
      seat[2 * k] = x;
      seat[2 * k + 1] = z;
      lands[k] = land;
      delay[k] = d;
      life[k] = l;
      ang[k] = a;
      reach[k] = r;
      spread[k] = sp;
      lift[k] = h;
      size[k] = sz;
      bright[k] = br;
      kind[k] = kd;
      phase[k] = ph;
      k++;
    };
    for (const s of seats5) {
      for (let i = 0; i < DUST_KICK; i++) {
        put(
          s.x,
          s.z,
          s.lands,
          chance() * 1.4,
          9 + chance() * 11,
          chance() * Math.PI * 2,
          4 + chance() * 16,
          10 + chance() * 30,
          8 + chance() * 40,
          3.0 + chance() * 5.0,
          0.45 + chance() * 0.3,
          0,
          0,
        );
      }
    }
    for (let i = 0; i < DUST_KEY; i++) {
      put(
        at(KEY[0]),
        at(KEY[1]),
        RING_OPEN,
        chance() * 1.2,
        12 + chance() * 12,
        chance() * Math.PI * 2,
        6 + chance() * 34,
        20 + chance() * 50,
        16 + chance() * 42,
        3.2 + chance() * 4.6,
        0.5 + chance() * 0.3,
        0,
        0,
      );
    }
    for (let i = 0; i < DUST_AMBIENT; i++) {
      const r = DUST_AMBIENT_R * Math.sqrt(chance());
      const a = chance() * Math.PI * 2;
      put(
        Math.cos(a) * r,
        Math.sin(a) * r,
        -1e6,
        0,
        1e6,
        0,
        8 + chance() * 26,
        0,
        DUST_AMBIENT_Y[0] + chance() * (DUST_AMBIENT_Y[1] - DUST_AMBIENT_Y[0]),
        2.4 + chance() * 2.2,
        0.08 + chance() * 0.05,
        1,
        chance() * Math.PI * 2,
      );
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(moteCount * 3), 3));
    moteGeo.setAttribute("aSeat", new THREE.BufferAttribute(seat, 2));
    moteGeo.setAttribute("aLands", new THREE.BufferAttribute(lands, 1));
    moteGeo.setAttribute("aDelay", new THREE.BufferAttribute(delay, 1));
    moteGeo.setAttribute("aLife", new THREE.BufferAttribute(life, 1));
    moteGeo.setAttribute("aAng", new THREE.BufferAttribute(ang, 1));
    moteGeo.setAttribute("aReach", new THREE.BufferAttribute(reach, 1));
    moteGeo.setAttribute("aSpread", new THREE.BufferAttribute(spread, 1));
    moteGeo.setAttribute("aLift", new THREE.BufferAttribute(lift, 1));
    moteGeo.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    moteGeo.setAttribute("aBright", new THREE.BufferAttribute(bright, 1));
    moteGeo.setAttribute("aKind", new THREE.BufferAttribute(kind, 1));
    moteGeo.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));
    const moteMat = new THREE.ShaderMaterial({
      uniforms: {
        frame: { value: 0 },
        pixel: { value: PIXEL },
        // The motes sit one step off the wood: `dust` warmed toward `paper` so the air reads pale over
        // the lacquer, not as gold specks on it (C48).
        tone: {
          value: new THREE.Color(PALETTE.dust).lerp(new THREE.Color(PALETTE.paper), 0.45),
        },
        gain: { value: DUST_GAIN },
      },
      vertexShader: `
        uniform float frame;
        uniform float pixel;
        uniform float gain;
        attribute vec2 aSeat;
        attribute float aLands;
        attribute float aDelay;
        attribute float aLife;
        attribute float aAng;
        attribute float aReach;
        attribute float aSpread;
        attribute float aLift;
        attribute float aSize;
        attribute float aBright;
        attribute float aKind;
        attribute float aPhase;
        varying float vAlpha;
        void main() {
          vec3 p;
          float size = aSize;
          if (aKind < 0.5) {
            float age = frame - aLands - aDelay;
            if (age < 0.0 || age > aLife) {
              vAlpha = 0.0;
              gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
              gl_PointSize = 0.0;
              return;
            }
            float u = age / aLife;
            float r = aReach + aSpread * (1.0 - (1.0 - u) * (1.0 - u));
            float y = aLift * sin(3.14159265 * pow(u, 0.72)) + 1.0;
            p = vec3((aSeat.x + cos(aAng) * r) * pixel, y * pixel, (aSeat.y + sin(aAng) * r) * pixel);
            vAlpha = aBright * pow(1.0 - u, 2.0) * gain;
            size = aSize * (1.0 - 0.35 * u);
          } else {
            p = vec3(
              (aSeat.x + sin(aPhase + frame * 0.021) * aReach) * pixel,
              aLift * pixel,
              (aSeat.y + cos(aPhase * 0.7 + frame * 0.019) * aReach) * pixel
            );
            vAlpha = aBright * gain;
          }
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = size;
        }`,
      fragmentShader: `
        uniform vec3 tone;
        varying float vAlpha;
        void main() {
          // Square sprite (frame.md · Materials 3), additive, its gain set so that stacked overlap runs
          // toward dust and never to white (Light · the particles' one term).
          gl_FragColor = vec4(tone * vAlpha, 1.0);
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    motes.frustumCulled = false;
    motes.renderOrder = 3;
    plate.add(motes);
    moteUniforms = moteMat.uniforms;
  }
  // film frame, px of the board: the ring's radius, its band's half-width, and its gain
  const ringRadius = curve([
    [RING_OPEN, STONE_R],
    [453.6, 70],
    [455.8, RING_R],
    [460, 172],
    [RING_END, RING_OUT],
  ]);
  const ringWidth = curve([
    [RING_OPEN, 5],
    [460, 9],
    [RING_END, 11],
  ]);
  const ringGain = curve([
    [RING_OPEN, 0],
    [453.6, 0.75],
    [457.9, 0.6],
    [460, 0.3],
    [RING_END, 0],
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
    // Two waves, incommensurate, so the ember's pulse never reads as a metronome.
    const pulse = 0.5 + 0.5 * Math.sin(f * 0.52) * Math.cos(f * 0.19 + 0.9);
    if (keyStone.visible) {
      keyStone.position.y = px(STONE_H * keySize(f) + keyHeight(f));
      keyStone.scale.setScalar(keySize(f));
      // The hang lifts toward `smoke` with its height above the face, and returns to `panel` at the seat.
      const air = clamp01(keyHeight(f) / KEY_FALL[0][1]);
      // The body takes a breath of the ember while it is in the air and gives it back at the seat
      // (C50): a twentieth at most, so the stone stays black and the red reads as light on it.
      hang.uniforms.albedo.value
        .copy(panelTone)
        .lerp(smokeTone, air * HANG_MIX)
        .lerp(emberTone, 0.06 * (0.4 + 0.6 * pulse) * air);
    }
    // The edge carries the red: visible while the stone is in the air, gone the frame the seat takes
    // it, and killed over its last three frames (C50).
    ember.visible = f >= KEY_FALL[0][0] && f < RING_OPEN;
    if (ember.visible) {
      const wide = STONE_R * keySize(f) * 2.15;
      ember.position.copy(keyStone.position);
      ember.scale.set(px(wide), px(wide), 1);
      ember.material.opacity = (0.55 + 0.3 * pulse) * clamp01((RING_OPEN - f) / 3);
    }
    for (let i = 0; i < seatSpots.length; i++) {
      const spot = seatSpots[i];
      const seated = f >= spot.lands;
      const p = square([spot.file, spot.rank]);
      seatDummy.position.set(p.x, px(0.3), p.z);
      seatDummy.scale.setScalar(seated ? 1 : 0.0001);
      seatDummy.updateMatrix();
      seats.setMatrixAt(i, seatDummy.matrix);
    }
    seats.instanceMatrix.needsUpdate = true;
    ring.visible = f >= RING_OPEN && f < RING_END;
    if (ring.visible) {
      ring.material.uniforms.radius.value = ringRadius(f);
      ring.material.uniforms.width.value = ringWidth(f);
      ring.material.uniforms.gain.value = ringGain(f);
    }
    // The ring's spill on the lacquer, the same band and gain, dying with it (C49).
    const ringGainNow = ring.visible ? ringGain(f) : 0;
    spill.visible = ringGainNow > 0.002;
    if (spill.visible) {
      spill.material.uniforms.radius.value = ringRadius(f);
      spill.material.uniforms.width.value = ringWidth(f);
      spill.material.uniforms.gain.value = ringGainNow;
    }
    // The board answering each landing: the ripple still running from the seats last taken, the newest
    // four of them (C49).
    const live = [];
    for (const s of seats5) {
      const age = f - s.lands;
      if (age >= 0 && age < TOUCH_SPAN) live.push([s.x, -s.z, age, 1]);
    }
    if (live.length > 1) live.sort((a, b) => a[2] - b[2]);
    const slots = touch.material.uniforms.hits.value;
    for (let i = 0; i < 4; i++) {
      if (live[i]) slots[i].set(live[i][0], live[i][1], live[i][2], live[i][3]);
      else slots[i].set(0, 0, 0, 0);
    }
    // The dust reads the film's own frame; every mote is a closed form of it (C48).
    if (moteUniforms) moteUniforms.frame.value = f;
  }

  // Where the hold is soft: the plate is cut in the look's widest blur at its first frame and is sharp by the
  // hold's, as the original's arrival is; the near band opens again through the dive, is widest from the macro
  // into the rise, and closes as the board leaves.
  const soft = curve([
    [ENTRY, DOF_RADIUS_MAX],
    [ARRIVE, 0],
    [428, 0],
    [437, 6],
    [446, 10],
    [452, 13],
    [459, 13],
    [474, 0],
  ]);

  // Where the hold is sharp: the move's seat, in the object's frame — and the same point carried up with the
  // stone while it hangs, so the stone is sharp and the board softens only nearer than it.
  const sharp = square(KEY).add(board.position);
  const follow = (f) =>
    sharp.clone().setY(px(f < KEY_FALL[0][0] ? 0 : STONE_H * keySize(f) + keyHeight(f)));

  return {
    object,
    park: new THREE.Vector3(),
    play,
    sharp,
    follow,
    focus: sharp.clone(),
    flat: true,
    soft,
    // The board's arrival is the path's own: the arrival pulse rocks nothing.
    knock: { frames: 1 },
  };
}
