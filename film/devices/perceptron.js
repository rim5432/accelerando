// The Perceptron's device: a dark grid slab carrying ring-nodes of two sizes, a magazine of inputs
// feeding it, and what it does with them (stage2/T12.1). It is authored in the station's frame
// (systems/camera.js): x across the picture, y up it, z toward the camera, the origin at the head's
// park — the middle of the slab's lower edge, where the beam docks — and a length is in pixels of the
// film at the station's depth.
//
// Its verb is *fire*, and the claim is *failed guesses correct its weights until it sorts*. The
// machine is a line that divides: a bright bar across the slab is its weights, and the rings are what
// it sorts — small ones to the left of it, large ones to the right. The head crashes into the slab
// with the rings scattered, five of them on the wrong side, and they light at the contact. The rings
// on their own side gather into their clusters; a magazine at the slab's lower corner is loaded with
// eight inputs, and every pulse draws one in along the dock: a square leaves the stack, lands at the
// wires' root and is sent along them — the pulse is the input, and its trial is the verdict it comes
// back with (stage2/C68). A ring on the wrong side lights `amber` at the trial's verdict and stays
// lit — a failed guess held — until, after the next trial, the line swings past it and carries it
// over to its own side, white again: two swings, each clearing what the pulses before it lit, and
// nothing lit while anything is held. After the second, every pulse finds nothing wrong and the
// rings answer with a wave of white: it sorts. Every state is a function of the frames since the
// head arrived.
import { PIXEL } from "/film/systems/camera.js";
import { PALETTE, rgba } from "/film/systems/tokens.js";

const WIDTH = 440;
const HEIGHT = 240;
const EDGE = 78; // the slab's centre above the head: its lower edge rests on the park
const SMALL = 13; // a small ring's radius
const LARGE = 20;
const FIRST = 16; // frames after the arrival pulse that the first pulse of the hold comes
const TRIAL = 16; // frames: a trial to a pulse
const SWING = 6; // frames a correction takes: the line swings, and the rings it passes cross over
const GATHER = [2, 16]; // frames after the arrival that the rings on their own side gather in
// Each correction: when its rings light — the verdict on the trial the pulse before ran — and when the
// line swings for them, after the next trial.
const CORRECTIONS = [
  { lit: FIRST + 8, swing: FIRST + 22 },
  { lit: FIRST + 40, swing: FIRST + 54 },
];
const LINE = [-30, -10, 8].map((d) => (d * Math.PI) / 180); // the line's lean: at the crash, after each swing
const WEIGHT = [0.35, 0.6, 0.9]; // the wires', as each correction leaves them
// The magazine: a stack of inputs at the slab's lower corner, one drawn in each trial. A chip is a
// square of the film's own ink; the tray under it is a solid, so the stack reads as a thing the
// machine is fed from, not as numbers appearing.
const CHIPS = 8;
const TRAY = { x: -WIDTH / 2 + 34, y: -HEIGHT / 2 + 26, gap: 22 };
const FEED = 4; // frames a chip takes from the stack to the wires' root
const ROOT = [-120, 0, 44]; // where the wires begin, in the slab's units
// A ring: its radius, where it lies scattered at the crash, the slot it is sorted into, and its
// correction (none for a ring already on its own side). Small rings end on the left, large on the right.
const RINGS = [
  { r: SMALL, from: [-70, -50], to: [-154, -20] },
  { r: SMALL, from: [-40, 60], to: [-120, -20] },
  { r: SMALL, from: [-150, 60], to: [-86, -20] },
  { r: SMALL, from: [110, 60], to: [-154, 20], fix: 0 },
  { r: SMALL, from: [-20, 10], to: [-120, 20] },
  { r: SMALL, from: [150, -40], to: [-86, 20], fix: 1 },
  { r: LARGE, from: [60, 75], to: [95, -46] },
  { r: LARGE, from: [-110, -55], to: [145, -46], fix: 0 },
  { r: LARGE, from: [170, -60], to: [95, 0] },
  { r: LARGE, from: [40, 60], to: [145, 0] },
  { r: LARGE, from: [-40, -80], to: [95, 46], fix: 1 },
  { r: LARGE, from: [-170, 70], to: [145, 46], fix: 1 },
];
const clamp = (v) => Math.min(Math.max(v, 0), 1);
const within = (p) => clamp(p) * clamp(p) * (3 - 2 * clamp(p));
const between = (s, from, to) => clamp((s - from) / (to - from));

export function makePerceptron(THREE, { solid, line }) {
  const px = (n) => n * PIXEL;
  const ink = new THREE.Color(PALETTE.wire);
  const amber = new THREE.Color(PALETTE.amber);
  const white = new THREE.Color(PALETTE.paper);
  const object = new THREE.Group();
  const slab = new THREE.Group();
  slab.rotation.set(-0.9, 0.22, 0);
  slab.position.y = px(EDGE);
  object.add(slab);
  // A light is a disc of the ink with no edge: a sprite of the colour's own gradient, so a pool reads
  // as light on a face and not as a circle drawn on it.
  const light = (color, size) => {
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 128;
    const ctx = sprite.getContext("2d");
    const glow = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    glow.addColorStop(0, rgba(color, 0.9));
    glow.addColorStop(0.45, rgba(color, 0.36));
    glow.addColorStop(1, rgba(color, 0));
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 128, 128);
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(px(size), px(size)),
      new THREE.MeshBasicMaterial({
        map: new THREE.CanvasTexture(sprite),
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    slab.add(mesh);
    return mesh;
  };

  const board = new THREE.Mesh(
    new THREE.BoxGeometry(px(WIDTH), px(HEIGHT), px(16)),
    solid("panel"),
  );
  board.add(new THREE.LineSegments(new THREE.EdgesGeometry(board.geometry), line(0.8)));
  slab.add(board);
  // The board's working edge is its lower one, where the beam docks: a lit line along it, and the
  // head's own pool spilled on the deck about the park.
  const edge = new THREE.LineSegments(
    new THREE.BufferGeometry().setAttribute(
      "position",
      new THREE.Float32BufferAttribute(
        [px(-WIDTH / 2), px(-HEIGHT / 2), px(9), px(WIDTH / 2), px(-HEIGHT / 2), px(9)],
        3,
      ),
    ),
    new THREE.LineBasicMaterial({ color: PALETTE.paper, transparent: true, opacity: 0.5 }),
  );
  slab.add(edge);
  const pool = light(PALETTE.ember, 260);
  pool.position.set(0, px(-HEIGHT / 2 + 6), px(40));
  const lattice = [];
  for (let i = 1; i < 12; i++)
    lattice.push(
      -WIDTH / 2 + (i * WIDTH) / 12,
      -HEIGHT / 2,
      9,
      -WIDTH / 2 + (i * WIDTH) / 12,
      HEIGHT / 2,
      9,
    );
  for (let j = 1; j < 6; j++)
    lattice.push(
      -WIDTH / 2,
      -HEIGHT / 2 + (j * HEIGHT) / 6,
      9,
      WIDTH / 2,
      -HEIGHT / 2 + (j * HEIGHT) / 6,
      9,
    );
  const drawn = (points, opacity) => {
    const mesh = new THREE.LineSegments(
      new THREE.BufferGeometry().setAttribute(
        "position",
        new THREE.Float32BufferAttribute(points.map(px), 3),
      ),
      new THREE.LineBasicMaterial({ color: PALETTE.wire, transparent: true, opacity }),
    );
    slab.add(mesh);
    return mesh;
  };
  drawn(lattice, 0.62);

  // The rings, scattered at the crash — each with a halo of its own light, so a node reads at the
  // close-up and the board does not go flat between the pulses; a wire from every small ring's slot
  // to every large one's, drawn to the weights; the line that divides, with its own glow; a pulse
  // along the wires as each trial opens — the wires' own colour lit: amber is a failed guess's, and
  // nothing else on the slab wears it (stage2/C59, C68).
  const rings = RINGS.map(({ r, from }) => {
    const mesh = new THREE.Mesh(
      new THREE.TorusGeometry(px(r), px(r * 0.21), 8, 32),
      new THREE.MeshBasicMaterial({ color: PALETTE.wire }),
    );
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(px(r * 1.34), px(r * 0.07), 6, 32),
      new THREE.MeshBasicMaterial({
        color: PALETTE.paper,
        transparent: true,
        opacity: 0.16,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    mesh.add(halo);
    mesh.position.set(px(from[0]), px(from[1]), px(42));
    slab.add(mesh);
    return mesh;
  });
  const slot = (k) => RINGS[k].to;
  const wires = drawn(
    RINGS.slice(0, 6).flatMap((_, k) =>
      RINGS.slice(6).flatMap((__, j) => [...slot(k), 42, ...slot(6 + j), 42]),
    ),
    WEIGHT[0],
  );
  const pulses = RINGS.slice(6).map((_, j) => {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(px(8), 12, 8),
      new THREE.MeshBasicMaterial({ color: PALETTE.paper }),
    );
    mesh.userData.to = new THREE.Vector3(px(slot(6 + j)[0]), px(slot(6 + j)[1]), px(46));
    slab.add(mesh);
    return mesh;
  });
  const bar = new THREE.Mesh(
    new THREE.BoxGeometry(px(5), px(300), px(2)),
    new THREE.MeshBasicMaterial({ color: PALETTE.paper }),
  );
  bar.position.z = px(46);
  slab.add(bar);
  const barGlow = new THREE.Mesh(
    new THREE.BoxGeometry(px(16), px(300), px(1)),
    new THREE.MeshBasicMaterial({
      color: PALETTE.paper,
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  barGlow.position.z = px(45);
  slab.add(barGlow);

  // The magazine: a tray along the slab's own lower edge, its inputs stood in it in a row — the
  // machine is fed from a place, and the place is on the board, not floating beside it. A trial draws
  // the leftmost of what is left into the wires' root, and it is gone into the pulse it becomes.
  const trayWidth = (CHIPS - 1) * TRAY.gap + 24;
  const tray = new THREE.Mesh(new THREE.BoxGeometry(px(trayWidth), px(24), px(5)), solid("panel"));
  tray.add(new THREE.LineSegments(new THREE.EdgesGeometry(tray.geometry), line(0.55)));
  tray.position.set(px(TRAY.x + ((CHIPS - 1) * TRAY.gap) / 2), px(TRAY.y), px(37));
  slab.add(tray);
  const chips = Array.from({ length: CHIPS }, (_, k) => {
    const chip = new THREE.Mesh(
      new THREE.BoxGeometry(px(11), px(11), px(3)),
      new THREE.MeshBasicMaterial({ color: PALETTE.paper }),
    );
    chip.position.set(px(TRAY.x + k * TRAY.gap), px(TRAY.y), px(41));
    slab.add(chip);
    return chip;
  });

  // What every part shows at a frame of the hold.
  function play(since) {
    const trial = Math.floor((since - FIRST) / TRIAL); // under way; below zero before the first
    const s = since - FIRST - trial * TRIAL; // frames into it
    const swung = CORRECTIONS.map(({ swing }) => between(since, swing, swing + SWING));
    const contact = 1 - between(since, 0, 6); // the rings light where the head strikes
    const travel = trial >= 0 ? between(s, 4, 9) : 0; // the input runs the wires after it is drawn in
    bar.rotation.z = LINE[0] + (LINE[1] - LINE[0]) * swung[0] + (LINE[2] - LINE[1]) * swung[1];
    rings.forEach((mesh, k) => {
      const { from, to, fix } = RINGS[k];
      const gathered = fix === undefined ? between(since, GATHER[0], GATHER[1]) : swung[fix];
      // A ring on the wrong side is lit from its failed guess until the line has carried it over.
      const wrong =
        fix === undefined
          ? 0
          : between(since, CORRECTIONS[fix].lit, CORRECTIONS[fix].lit + 2) * (1 - gathered);
      // Once it sorts, every pulse is answered with a wave of white, small rings first.
      const crest = s - 9 - (k % 6) * 0.5;
      const wave = trial >= 4 ? between(crest, 0, 1) * (1 - between(crest, 3, 5)) : 0;
      mesh.position.set(
        px(from[0] + (to[0] - from[0]) * within(gathered)),
        px(from[1] + (to[1] - from[1]) * within(gathered)),
        px(42),
      );
      mesh.material.color
        .copy(ink)
        .lerp(amber, wrong)
        .lerp(white, Math.max(wave, contact * 0.8));
      mesh.scale.setScalar(1 + 0.3 * Math.max(wrong, wave, contact * 0.5));
    });
    pulses.forEach((mesh) => {
      mesh.scale.setScalar(travel > 0 && travel < 1 ? Math.sin(travel * Math.PI) : 0.001);
      mesh.position.set(px(ROOT[0]), px(ROOT[1]), px(ROOT[2])).lerp(mesh.userData.to, travel);
    });
    chips.forEach((chip, k) => {
      const start = FIRST + TRIAL * k; // the trial that draws this chip in
      const u = within(between(since, start, start + FEED));
      chip.visible = since < start + FEED;
      if (!chip.visible) return;
      const from = [TRAY.x + k * TRAY.gap, TRAY.y];
      chip.position.set(
        px(from[0] + (ROOT[0] - from[0]) * u),
        px(from[1] + (ROOT[1] - from[1]) * u),
        px(ROOT[2] - 3 + 6 * Math.sin(u * Math.PI)),
      );
      chip.scale.setScalar(1 - 0.6 * u);
    });
    wires.material.opacity =
      WEIGHT[0] +
      (WEIGHT[1] - WEIGHT[0]) * swung[0] +
      (WEIGHT[2] - WEIGHT[1]) * swung[1] +
      Math.sin(travel * Math.PI) * 0.35;
    barGlow.material.opacity = 0.1 + 0.2 * Math.sin(travel * Math.PI);
    pool.material.opacity = 0.1 + 0.16 * Math.sin(travel * Math.PI);
    slab.rotation.y = 0.22 + 0.1 * clamp(since / 96); // the slab turns a little through the hold
  }

  return { object, park: new THREE.Vector3(), play };
}
