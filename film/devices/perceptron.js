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
const WIRE = [0.13, 0.24, 0.36]; // the web's even light, as each correction leaves it
const PATH = 0.34; // the light a trial's own path carries over the web
// The line learns when the second swing has landed: its angle is the last one, and the square it
// leans on sorts. The beat after it is the machine's own — the line goes green for a moment and the
// face answers with a ring (stage2/C79, C80).
const LEARN = CORRECTIONS[1].swing + SWING; // 76: the second swing's last frame
const GREEN = 12; // frames the green holds before the white wave takes the frame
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
  const quiet = new THREE.Color(PALETTE.leaf); // the verdict's green (stage2/C79)
  const object = new THREE.Group();
  const slab = new THREE.Group();
  slab.scale.setScalar(1.12); // the close-up is measured against the reference's board: it fills more of the frame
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
    new THREE.LineBasicMaterial({ color: PALETTE.paper, transparent: true, opacity: 0.6 }),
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
  const drawn = (points, opacity, color = PALETTE.wire) => {
    const mesh = new THREE.LineSegments(
      new THREE.BufferGeometry().setAttribute(
        "position",
        new THREE.Float32BufferAttribute(points.map(px), 3),
      ),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity }),
    );
    slab.add(mesh);
    return mesh;
  };
  drawn(lattice, 0.75);
  // The face's own grain: a half-cell lattice under the cell lines, and the crossings of the cell
  // lines as the grid's own points. A face of one tone with one lattice reads as a hole cut in the
  // sky; these three tiers give the eye something to measure the surface by (stage2/C79).
  const half = [];
  for (let i = 1; i < 24; i++) {
    const x = -WIDTH / 2 + (i * WIDTH) / 24;
    half.push(x, -HEIGHT / 2, 9, x, HEIGHT / 2, 9);
  }
  for (let j = 1; j < 12; j++) {
    const y = -HEIGHT / 2 + (j * HEIGHT) / 12;
    half.push(-WIDTH / 2, y, 9, WIDTH / 2, y, 9);
  }
  drawn(half, 0.18);
  const nodes = [];
  for (let i = 1; i < 12; i++)
    for (let j = 1; j < 6; j++)
      nodes.push(-WIDTH / 2 + (i * WIDTH) / 12, -HEIGHT / 2 + (j * HEIGHT) / 6, 9.4);
  const grain = new THREE.Points(
    new THREE.BufferGeometry().setAttribute(
      "position",
      new THREE.Float32BufferAttribute(nodes.map(px), 3),
    ),
    new THREE.PointsMaterial({
      color: PALETTE.dust,
      size: px(3),
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  slab.add(grain);
  // The top edge takes the key: a second line of the edge's light, so the slab reads as a thing with
  // a face rather than a silhouette.
  drawn([-WIDTH / 2, HEIGHT / 2, 9, WIDTH / 2, HEIGHT / 2, 9], 0.42);
  // The grid's own answer at the learn: the cell lines take the verdict's green for a moment, so the
  // bench itself is seen to understand and not only the rule on it (stage2/C79).
  const flush = drawn(
    lattice.map((value, i) => (i % 3 === 2 ? value + 0.04 : value)),
    0,
    PALETTE.leaf,
  );

  // A halo is light with no edge: one white gradient, tinted per use, so a ring's light can follow its
  // ring from ink to amber to white without a texture per state. A shape that carries its own edge
  // instead — the bar's old box, the rings' old second torus — reads as a second object beside the
  // first, which is what the close-up showed (stage2/L28).
  const gradient = (() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext("2d");
    const glow = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    // No knee anywhere in the falloff: a radial gradient with a mid stop reads as a second outline
    // around the shape it lights, which is exactly the "second object" this halo replaced.
    const stops = [
      [0, 1],
      [0.12, 0.66],
      [0.25, 0.4],
      [0.38, 0.22],
      [0.52, 0.11],
      [0.68, 0.045],
      [0.85, 0.012],
      [1, 0],
    ];
    stops.forEach(([at, a]) => glow.addColorStop(at, `rgba(255,255,255,${a})`));
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(canvas);
  })();
  const halo = (w, h) =>
    new THREE.Mesh(
      new THREE.PlaneGeometry(px(w), px(h)),
      new THREE.MeshBasicMaterial({
        map: gradient,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
  // The bar's light is a capsule, not a box: bright down its middle, gone at its width and its ends.
  const capsule = (() => {
    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    const data = ctx.createImageData(64, size);
    for (let y = 0; y < size; y++)
      for (let x = 0; x < 64; x++) {
        const across = (x + 0.5) / 64 - 0.5;
        const end = Math.min((y + 0.5) / size, 1 - (y + 0.5) / size) / 0.09;
        const a = Math.exp(-(across * across) / 0.06) * Math.min(1, end);
        const i = 4 * (y * 64 + x);
        data.data[i] = 255;
        data.data[i + 1] = 255;
        data.data[i + 2] = 255;
        data.data[i + 3] = Math.round(a * 255);
      }
    ctx.putImageData(data, 0, 0);
    return new THREE.CanvasTexture(canvas);
  })();

  // The rings, scattered at the crash — each with a halo of its own light, so a node reads at the
  // close-up and the board does not go flat between the pulses; a wire from every small ring's slot to
  // every large one's, one line each, so a trial can light the path it runs instead of the whole web;
  // the line that divides, with its own light swung with it; a pulse that goes into the root and out
  // along a wire as each trial opens — the wires' own colour lit: amber is a failed guess's, and
  // nothing else on the slab wears it (stage2/C59, C68, C72).
  const rings = RINGS.map(({ r, from }) => {
    const mesh = new THREE.Mesh(
      new THREE.TorusGeometry(px(r), px(r * 0.21), 20, 48),
      new THREE.MeshBasicMaterial({ color: PALETTE.wire }),
    );
    const lit = halo(r * 3.8, r * 3.8);
    lit.position.z = px(-3);
    // A second, wider pool under the first: what the reference's cells have and a clean torus lacks is
    // a spill past its own edge — the bloom that makes a node read as lit matter instead of a shape.
    const spill = halo(r * 6.4, r * 6.4);
    spill.position.z = px(-3.4);
    mesh.add(lit, spill);
    mesh.position.set(px(from[0]), px(from[1]), px(42));
    slab.add(mesh);
    return mesh;
  });
  const slot = (k) => RINGS[k].to;
  const links = [];
  for (let k = 0; k < 6; k++)
    for (let j = 0; j < 6; j++)
      links.push({ k, j, mesh: drawn([...slot(k), 42, ...slot(6 + j), 42], WIRE[0]) });
  const pulses = RINGS.slice(6).map((_, j) => {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(px(7), 12, 8),
      new THREE.MeshBasicMaterial({ color: PALETTE.paper }),
    );
    const lit = halo(46, 46);
    mesh.add(lit);
    mesh.userData.went = new THREE.Vector3(px(slot(j)[0]), px(slot(j)[1]), px(46));
    mesh.userData.to = new THREE.Vector3(px(slot(6 + j)[0]), px(slot(6 + j)[1]), px(46));
    slab.add(mesh);
    return mesh;
  });
  // The bar is the weights, and its light must swing with it: the old glow was a box that stayed
  // upright while the rule leaned, and the close-up read it as a grey column beside the line.
  const rule = new THREE.Group();
  rule.position.z = px(46);
  slab.add(rule);
  const bar = new THREE.Mesh(
    new THREE.BoxGeometry(px(4), px(300), px(2)),
    new THREE.MeshBasicMaterial({ color: PALETTE.paper }),
  );
  rule.add(bar);
  const barGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(px(36), px(316)),
    new THREE.MeshBasicMaterial({
      map: capsule,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  barGlow.position.z = px(-1);
  rule.add(barGlow);
  // The machine's own answer at the learn: a ring of green runs out over the face from the rule.
  const ripple = new THREE.Mesh(
    new THREE.TorusGeometry(px(118), px(2.6), 6, 72),
    new THREE.MeshBasicMaterial({
      color: PALETTE.leaf,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  ripple.position.z = px(43);
  slab.add(ripple);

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
    // The verdict: the line goes green as it settles, holds a breath, and is the weights' white again
    // by the time the rings answer.
    const green =
      between(since, LEARN - 1, LEARN + 1) * (1 - between(since, LEARN + 2, LEARN + GREEN));
    rule.rotation.z = LINE[0] + (LINE[1] - LINE[0]) * swung[0] + (LINE[2] - LINE[1]) * swung[1];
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
      const lit = mesh.children[0];
      lit.material.color.copy(mesh.material.color);
      lit.material.opacity = 0.22 + 0.4 * Math.max(wrong, wave) + 0.14 * contact + 0.12 * green;
      const spill = mesh.children[1];
      spill.material.color.copy(mesh.material.color);
      spill.material.opacity = 0.4 * lit.material.opacity;
    });
    pulses.forEach((mesh) => {
      mesh.scale.setScalar(travel > 0 && travel < 1 ? Math.sin(travel * Math.PI) : 0.001);
      // The input goes in at the root and out along the wire it has weight on: half the run to the
      // small ring's slot, half along the wire to the large one's.
      const half = travel < 0.4 ? 0 : 1;
      const u = within(travel < 0.4 ? travel / 0.4 : (travel - 0.4) / 0.6);
      const from = new THREE.Vector3(px(ROOT[0]), px(ROOT[1]), px(ROOT[2]));
      mesh.position
        .copy(half ? mesh.userData.went : from)
        .lerp(half ? mesh.userData.to : mesh.userData.went, u);
      mesh.children[0].material.opacity = 0.35 * Math.sin(travel * Math.PI);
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
    links.forEach(({ k, j, mesh }) => {
      const on = k === j && travel > 0 ? Math.sin(travel * Math.PI) : 0; // the path the trial runs
      mesh.material.opacity =
        WIRE[0] + (WIRE[1] - WIRE[0]) * swung[0] + (WIRE[2] - WIRE[1]) * swung[1] + PATH * on;
      mesh.material.color
        .copy(ink)
        .lerp(white, on)
        .lerp(quiet, green * 0.7);
    });
    bar.material.color.copy(white).lerp(quiet, green);
    barGlow.material.color.copy(white).lerp(quiet, green);
    flush.material.opacity = 0.3 * green;
    barGlow.material.opacity = 0.26 + 0.12 * Math.sin(travel * Math.PI) + 0.36 * green;
    // The answer runs out from the rule in green, over the face, and is gone before the wave answers.
    const ru = between(since, LEARN, LEARN + 14);
    ripple.visible = since >= LEARN && ru < 1;
    if (ripple.visible) {
      ripple.scale.setScalar(0.16 + 0.84 * ru);
      ripple.material.opacity = 0.5 * (1 - ru) * (1 - ru);
    }
    pool.material.opacity = 0.1 + 0.16 * Math.sin(travel * Math.PI);
    slab.rotation.y = 0.22 + 0.1 * clamp(since / 96); // the slab turns a little through the hold
  }

  return { object, park: new THREE.Vector3(), play };
}
