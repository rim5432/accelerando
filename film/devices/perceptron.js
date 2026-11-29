// The Perceptron's device: a dark grid slab with two ring clusters, a magazine of inputs and the rule
// that learns (stage2/T12.1). Authored in the station's frame (systems/camera.js): x across, y up,
// z toward the camera, origin at the head's park — the middle of the slab's lower edge, where the beam
// docks; lengths are film px at the station's depth.
//
// Verb *fire*; claim *failed guesses correct its weights until it sorts*. The bar is the weights; a
// ring on the wrong side lights `amber` on a failed guess and stays lit until a swing carries it over,
// white again. Two swings, each clearing what the pulses before it lit. Every state is a function of
// the frames since the head arrived; no history.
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
const RIM = 63; // slab-local y where the off-face rule meets the board's top silhouette on screen (C133, measured)
const WIRE = [0.13, 0.24, 0.36]; // the web's even light, as each correction leaves it
const PATH = 0.34; // the light a trial's own path carries over the web
const INTAKE = 0.12; // one light step the web's input-side links take while a chip feeds the root
const DUST_REST = 0.2; // the strike's grains that settle on the face instead of finishing the flight
const RESIDUE = 0.1; // the settled grains' faint tone on the face, held to the verdict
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
// The strike (stage2/C103): a front of light runs out over the grid from the park — a soft ring on
// the face, and the grid lines lit as it crosses them — and the impact kicks up dust that falls back
// on the face. Both are spent before the hold attends.
const WAKE_FOR = 11; // frames the front takes to the slab's far corner
const WAKE_BAND = 28; // px: half the width of the ring of light on the face
const WAKE_REST = 10; // frames the lit grid takes to settle once the front is gone
const GRAINS = 320;
const AIR = 30; // frames a grain is in the air
const FALL = 0.45; // px a frame a frame: the dust's pull back to the face
// The rule's light (stage2/C103): the ridge it stands as and the beads a failed guess returns to it as.
const WALL = 22; // px the ridge stands off the slab, bright at the face and gone at its top
const RETURN = 14; // frames an error takes from its ring to the rule: the swing waits for it
// The samples: small rings about the two clusters, the population the hero rings sort with. Their
// places are laid out once from a seed — in each crowd a scatter with none on another or on a hero
// ring's slot, clear of the rule's band; over the slab a scatter for the crash, each on its own side
// or, for one the rule must carry over, the other's (stage2/C103).
const SAMPLES = 30; // a crowd
const PITCH = 13; // px at the least between two samples
const CROWD = [
  { at: [-122, 0], rx: 94, ry: 60, wrong: [2, 4] }, // per correction: how many start on the wrong side
  { at: [120, 0], rx: 100, ry: 68, wrong: [2, 4] },
];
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
// A correction is a weight that has jumped, not a rule that leans (stage2/C111): the swing covers most
// of its angle at once and settles the rest — read as a step, not as a slide.

export function makePerceptron(THREE, { solid, line }) {
  const px = (n) => n * PIXEL;
  const snap = (p) => 1 - (1 - clamp(p)) ** 3;
  const ink = new THREE.Color(PALETTE.wire);
  const amber = new THREE.Color(PALETTE.amber);
  const white = new THREE.Color(PALETTE.paper);
  const quiet = new THREE.Color(PALETTE.leaf); // the verdict's green (stage2/C79)
  const soft = new THREE.Color(PALETTE.smoke); // a sample at rest: dimmer than the hero rings it sorts with
  const scattered = [];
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
  // The strike's front (stage2/C103): a ring of light on the face, running out from the park, and the
  // lattice once more behind it, each vertex carrying its reach from the park, lit where the front is
  // passing and dimly behind it. The front's place and the grid's rest are the instant's, so a frame
  // sought alone is the frame played to.
  const wake = { front: { value: px(-WAKE_BAND) }, rest: { value: 0 } };
  const inkOf = { value: new THREE.Color(PALETTE.paper) };
  const wave = new THREE.Mesh(
    new THREE.PlaneGeometry(px(WIDTH), px(HEIGHT)),
    new THREE.ShaderMaterial({
      uniforms: { ...wake, band: { value: px(WAKE_BAND) }, ink: inkOf },
      vertexShader: `
        varying vec2 vAt;
        void main() {
          vAt = position.xy;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        uniform float front;
        uniform float band;
        uniform float rest;
        uniform vec3 ink;
        varying vec2 vAt;
        void main() {
          float reach = length(vAt - vec2(0.0, ${px(-HEIGHT / 2)}));
          float lit = exp(-pow((reach - front) / band, 2.0));
          gl_FragColor = vec4(ink, lit * rest * 0.42);
          #include <colorspace_fragment>
        }`,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  wave.position.z = px(9.2);
  wave.scale.setScalar(0.001);
  slab.add(wave);
  const wakeGeo = new THREE.BufferGeometry();
  const reach = [];
  for (let i = 0; i < lattice.length; i += 3)
    reach.push(px(Math.hypot(lattice[i], lattice[i + 1] + HEIGHT / 2)));
  wakeGeo.setAttribute("position", new THREE.Float32BufferAttribute(lattice.map(px), 3));
  wakeGeo.setAttribute("reach", new THREE.Float32BufferAttribute(reach, 1));
  const grid = new THREE.LineSegments(
    wakeGeo,
    new THREE.ShaderMaterial({
      uniforms: { ...wake, band: { value: px(WAKE_BAND * 1.3) }, ink: inkOf },
      vertexShader: `
        attribute float reach;
        varying float vReach;
        void main() {
          vReach = reach;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        uniform float front;
        uniform float band;
        uniform float rest;
        uniform vec3 ink;
        varying float vReach;
        void main() {
          float lit = exp(-pow((vReach - front) / band, 2.0));
          float behind = smoothstep(front, front - 5.0 * band, vReach) * 0.32;
          gl_FragColor = vec4(ink, (lit + behind) * rest);
          #include <colorspace_fragment>
        }`,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  wakeGeo.setDrawRange(0, 0);
  slab.add(grid);
  // The impact's dust: square `dust` sprites in pixels of the film (frame.md · Materials), each a
  // closed form of the frames since the strike — thrown up off the struck edge, falling back on the
  // face and lying there until it fades. Their throws are laid out once from a seed.
  let seed = 1958;
  const chance = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const grains = Array.from({ length: GRAINS }, () => {
    const angle = (0.15 + chance() * 0.7) * Math.PI; // up the slab, off its struck edge
    const run = 1.5 + chance() * 5.5;
    return {
      vx: Math.cos(angle) * run,
      vy: Math.sin(angle) * run,
      vz: 4 + chance() * 8,
      x: (chance() - 0.5) * 220,
      size: 2.5 + chance() * 4,
      bright: 0.35 + chance() * 0.5,
      rest: chance() < DUST_REST,
    };
  });
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(GRAINS * 3), 3));
  dustGeo.setAttribute(
    "aSize",
    new THREE.Float32BufferAttribute(
      grains.map((g) => g.size),
      1,
    ),
  );
  dustGeo.setAttribute(
    "aBright",
    new THREE.Float32BufferAttribute(
      grains.map((g) => g.bright),
      1,
    ),
  );
  dustGeo.setAttribute(
    "aRest",
    new THREE.Float32BufferAttribute(
      grains.map((g) => g.rest),
      1,
    ),
  );
  const dust = new THREE.Points(
    dustGeo,
    new THREE.ShaderMaterial({
      uniforms: {
        ink: { value: new THREE.Color(PALETTE.dust) },
        fade: { value: 0 },
        residue: { value: RESIDUE },
        restHold: { value: 1 },
      },
      vertexShader: `
        attribute float aSize;
        attribute float aBright;
        attribute float aRest;
        varying float vBright;
        varying float vRest;
        void main() {
          vBright = aBright;
          vRest = aRest;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize;
        }`,
      fragmentShader: `
        uniform vec3 ink;
        uniform float fade;
        uniform float residue;
        uniform float restHold;
        varying float vBright;
        varying float vRest;
        void main() {
          float a = vRest > 0.5 ? vBright * max(fade, residue * restHold) : vBright * fade;
          gl_FragColor = vec4(ink, a);
          #include <colorspace_fragment>
        }`,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  dustGeo.setDrawRange(0, 0);
  slab.add(dust);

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
  const samples = [];
  CROWD.forEach(({ at, rx, ry, wrong }, side) => {
    const seats = [];
    for (let tries = 0; seats.length < SAMPLES && tries < 8000; tries++) {
      const angle = chance() * 2 * Math.PI;
      const rho = Math.sqrt(chance());
      const x = at[0] + Math.cos(angle) * rho * rx;
      const y = at[1] + Math.sin(angle) * rho * ry;
      const clear = (other, gap) => Math.hypot(x - other[0], y - other[1]) >= gap;
      if (Math.abs(x) < 34) continue;
      if (!RINGS.slice(6 * side, 6 * side + 6).every((ring) => clear(ring.to, ring.r + 8)))
        continue;
      if (!seats.every((seat) => clear(seat, PITCH))) continue;
      seats.push([x, y]);
    }
    seats.forEach(([x, y], j) => {
      const fix = j < wrong[0] ? 0 : j < wrong[0] + wrong[1] ? 1 : undefined;
      const sign = (side === 0 ? -1 : 1) * (fix === undefined ? 1 : -1);
      let from;
      do from = [sign * (22 + chance() * 183), (chance() - 0.5) * 208];
      while (scattered.some((other) => Math.hypot(from[0] - other[0], from[1] - other[1]) < 11));
      scattered.push(from);
      const mesh = new THREE.Mesh(
        new THREE.TorusGeometry(px(5), px(1.5), 6, 14),
        new THREE.MeshBasicMaterial({ color: PALETTE.smoke }),
      );
      mesh.position.set(px(from[0]), px(from[1]), px(40));
      mesh.userData = { from, to: [x, y], fix };
      slab.add(mesh);
      samples.push(mesh);
    });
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
  // The rule's two ends run out of ink (stage2/C133). The outer end fades to 0 just inside the
  // slab's rim over ~8 px, so it never hangs past the edge in the air; the inner end only softens
  // the capsule's hard cap over 2–3 px, its reach kept. The fade rides the bar's own material as an
  // end alpha on the existing geometry — no new part, layer or token; brightness, colour, the reach
  // on the board and the position keep their measured values.
  const END = {
    outerZero: { value: px(RIM) },
    outerRamp: { value: px(8) },
    innerZero: { value: px(-147.5) },
    innerRamp: { value: px(2.5) },
  };
  const inkEnds = (material) => {
    material.transparent = true;
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, END);
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nvarying float vAxis;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvAxis = position.y;");
      shader.fragmentShader = shader.fragmentShader
        .replace(
          "#include <common>",
          "#include <common>\nuniform float outerZero;\nuniform float outerRamp;\nuniform float innerZero;\nuniform float innerRamp;\nvarying float vAxis;",
        )
        .replace(
          "#include <color_fragment>",
          `#include <color_fragment>
        float endAlpha = 1.0;
        endAlpha *= 1.0 - smoothstep(outerZero, outerZero + outerRamp, vAxis);
        endAlpha *= smoothstep(innerZero - innerRamp, innerZero, vAxis);
        diffuseColor.a *= endAlpha;`,
        );
    };
  };
  const bar = new THREE.Mesh(
    new THREE.BoxGeometry(px(4), px(300), px(2)),
    new THREE.MeshBasicMaterial({ color: PALETTE.paper }),
  );
  inkEnds(bar.material);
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
  inkEnds(barGlow.material);
  barGlow.position.z = px(-1);
  rule.add(barGlow);
  // The rule's ridge (stage2/C103): the line's light stands off the slab as a low sheet — bright at
  // the face, gone at its top and at its ends — and swings with the bar. It keeps no place behind it
  // (stage2/C111): the weights are one line, and the board shows the one it holds now, not the path
  // it learned by.
  const sheet = (() => {
    const canvas = document.createElement("canvas");
    canvas.width = 32;
    canvas.height = 64;
    const ctx = canvas.getContext("2d");
    const data = ctx.createImageData(32, 64);
    for (let y = 0; y < 64; y++)
      for (let x = 0; x < 32; x++) {
        const up = 1 - (y + 0.5) / 64; // the canvas's bottom row is the sheet's foot
        const across = Math.min((x + 0.5) / 32, 1 - (x + 0.5) / 32) / 0.08;
        const i = 4 * (y * 32 + x);
        data.data[i] = data.data[i + 1] = data.data[i + 2] = 255;
        data.data[i + 3] = Math.round(255 * Math.exp(-up * 7) * Math.min(1, across));
      }
    ctx.putImageData(data, 0, 0);
    return new THREE.CanvasTexture(canvas);
  })();
  const wall = new THREE.Mesh(
    new THREE.PlaneGeometry(px(292), px(WALL)),
    new THREE.MeshBasicMaterial({
      map: sheet,
      color: PALETTE.paper,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
  );
  wall.rotation.x = Math.PI / 2;
  wall.position.z = px(WALL / 2);
  rule.add(wall);
  // A failed guess returns to the rule (stage2/C103): from each hero ring the guess lit, an amber bead
  // runs to the nearest point of the line and is gone into it as the line swings for that ring — the
  // error is what moves the weight. It gathers speed as it goes, and the line takes its colour while
  // it swings.
  const beads = RINGS.flatMap(({ from, fix }) => {
    if (fix === undefined) return [];
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(px(6), 10, 8),
      new THREE.MeshBasicMaterial({ color: PALETTE.amber }),
    );
    const lit = halo(46, 46);
    lit.material.color.set(PALETTE.amber);
    mesh.add(lit);
    mesh.scale.setScalar(0.001);
    slab.add(mesh);
    const along = { x: -Math.sin(LINE[fix]), y: Math.cos(LINE[fix]) };
    const reach = Math.max(-146, Math.min(146, from[0] * along.x + from[1] * along.y));
    return [{ mesh, from, fix, to: [along.x * reach, along.y * reach] }];
  });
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
    const swung = CORRECTIONS.map(({ swing }) => snap(between(since, swing, swing + SWING)));
    const contact = 1 - between(since, 0, 6); // the rings light where the head strikes
    const travel = trial >= 0 ? between(s, 4, 9) : 0; // the input runs the wires after it is drawn in
    const feed = trial >= 0 ? within(between(s, 0, FEED)) : 0; // the chip drawing in over the feed frames
    // The verdict: the line goes green as it settles, holds a breath, and is the weights' white again
    // by the time the rings answer.
    const green =
      between(since, LEARN - 1, LEARN + 1) * (1 - between(since, LEARN + 2, LEARN + GREEN));
    rule.rotation.z = LINE[0] + (LINE[1] - LINE[0]) * swung[0] + (LINE[2] - LINE[1]) * swung[1];
    // The outer ink-out rides the line's own lean: where the bar crosses the slab's rim in this
    // pose, it ends a hair inside it over the 8 px before the edge (stage2/C133). RIM is the
    // slab-local y where the off-face bar (z=46) meets the board's top silhouette on screen — the
    // rim itself sits at z=8 under the station's tilt, so the plain half-height overhangs the face.
    const th = rule.rotation.z;
    const vTop = RIM / Math.max(Math.cos(th), 0.2);
    const vSide = WIDTH / 2 / Math.max(Math.abs(Math.sin(th)), 0.3);
    END.outerZero.value = (Math.min(vTop, vSide) - 1) * PIXEL;
    // What a sorted thing shows — a hero ring or a sample: its place between scatter and slot, how
    // far it is lit for a failed guess, and where the wave's crest is at it.
    const sorted = ({ from, to, fix }, order) => {
      const gathered =
        fix === undefined ? within(between(since, GATHER[0], GATHER[1])) : swung[fix];
      const crest = s - 9 - order * 0.5;
      return {
        x: px(from[0] + (to[0] - from[0]) * gathered),
        y: px(from[1] + (to[1] - from[1]) * gathered),
        // A ring on the wrong side is lit from its failed guess until the line has carried it over.
        wrong:
          fix === undefined
            ? 0
            : between(since, CORRECTIONS[fix].lit, CORRECTIONS[fix].lit + 2) * (1 - gathered),
        // Once it sorts, every pulse is answered with a wave of white, small rings first.
        wave: trial >= 4 ? between(crest, 0, 1) * (1 - between(crest, 3, 5)) : 0,
      };
    };
    rings.forEach((mesh, k) => {
      const { x, y, wrong, wave } = sorted(RINGS[k], k % 6);
      mesh.position.set(x, y, px(42));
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
    samples.forEach((mesh, k) => {
      const { x, y, wrong, wave } = sorted(mesh.userData, k % 9);
      mesh.position.set(x, y, px(40));
      mesh.material.color
        .copy(soft)
        .lerp(amber, wrong)
        .lerp(white, Math.max(wave, contact * 0.6));
      mesh.scale.setScalar(1 + 0.4 * Math.max(wrong, wave, contact * 0.4));
    });
    // The strike (stage2/C103): the front runs out over the grid and the grid settles behind it;
    // the dust it kicked up falls back on the face and lies there as it fades.
    const waking = since >= 0 && since < WAKE_FOR + WAKE_REST;
    wakeGeo.setDrawRange(0, waking ? Infinity : 0);
    wave.scale.setScalar(waking ? 1 : 0.001);
    if (waking) {
      wake.front.value = px(Math.hypot(WIDTH / 2, HEIGHT) * within(since / WAKE_FOR));
      wake.rest.value = 1 - between(since, WAKE_FOR, WAKE_FOR + WAKE_REST);
    }
    const inAir = since >= 0 && since < AIR;
    dustGeo.setDrawRange(0, since >= 0 ? Infinity : 0);
    if (since >= 0) {
      // A fifth of the grains settle on the face: their age parks at where the flight landed, and the
      // residue holds to the verdict, thinning as the green flush takes the lattice.
      const restHold = 1 - between(since, LEARN, LEARN + GREEN);
      grains.forEach((grain, k) => {
        const age = grain.rest && since >= AIR ? AIR : since;
        const lift = Math.max(0, grain.vz * age - (FALL / 2) * age * age);
        dustGeo.attributes.position.array.set(
          [px(grain.x + grain.vx * age), px(-HEIGHT / 2 + grain.vy * age), px(9 + lift)],
          3 * k,
        );
      });
      dustGeo.attributes.position.needsUpdate = true;
      dust.material.uniforms.fade.value = inAir ? (1 - since / AIR) ** 2 : 0;
      dust.material.uniforms.restHold.value = restHold;
    }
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
      const intake = INTAKE * feed; // the web's input-side links answer as the chip reaches the root
      mesh.material.opacity =
        WIRE[0] +
        (WIRE[1] - WIRE[0]) * swung[0] +
        (WIRE[2] - WIRE[1]) * swung[1] +
        PATH * on +
        intake;
      mesh.material.color
        .copy(ink)
        .lerp(white, Math.max(on, 0.5 * feed))
        .lerp(quiet, green * 0.7);
    });
    bar.material.color.copy(white).lerp(quiet, green);
    // The rule's light (stage2/C103): amber while it takes an error and swings for it, green at the
    // verdict; the wall wears what the bar's light wears. No place behind it (stage2/C111): a perceptron
    // holds one line, so the swing is the whole of the correction and nothing of it stays.
    const warm = 0.6 * Math.max(Math.sin(Math.PI * swung[0]), Math.sin(Math.PI * swung[1]));
    barGlow.material.color.copy(white).lerp(amber, warm).lerp(quiet, green);
    wall.material.color.copy(barGlow.material.color);
    wall.material.opacity = 0.5 + 0.16 * Math.sin(travel * Math.PI) + 0.3 * green;
    beads.forEach(({ mesh, from, to, fix }) => {
      const u = between(since, CORRECTIONS[fix].swing - RETURN, CORRECTIONS[fix].swing);
      const run = u * u; // it gathers speed into the line
      mesh.scale.setScalar(u > 0 && u < 1 ? 1 : 0.001);
      mesh.position.set(
        px(from[0] + (to[0] - from[0]) * run),
        px(from[1] + (to[1] - from[1]) * run),
        px(48),
      );
      mesh.children[0].material.opacity = 0.7 * Math.sin(run * Math.PI);
    });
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

  // Where the hold is sharp (stage2/C106): the rule, a little below its middle. The slab's face tilts to
  // the camera, so its far half is crisp and the near band — the tray, the struck edge — softens first,
  // the rings on the face staying sharp.
  slab.updateMatrixWorld(true);
  const sharp = slab.localToWorld(new THREE.Vector3(0, px(-30), px(46)));
  return { object, park: new THREE.Vector3(), sharp, play };
}
