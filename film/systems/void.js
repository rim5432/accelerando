// The sky: stars in four depth bands behind the curve's plane, carried through the camera's pose
// each frame; the nearest are out of focus. A star is drawn between the exposure's open and close,
// so its trail is the camera's speed. Places are seeded; nothing here reads a clock.
import { FILM, NODES, frameOf, nodeAtFrame } from "/film/timing.js";
import { LENS, PIXEL, skyBox } from "./camera.js";
import { OPEN, PALETTE, rgba } from "./tokens.js";

// A band: depth range, density over its whole box, dot width and brightness. The far band barely
// moves in a ride; the near one crosses the frame in a third of it. Densities are the sky's counts over
// twenty units, so a hold's sky is what it was when the run grew eightfold (stage2/A4).
// `pow` is the trail-share exponent: the far bands move little, so their short trails keep a softer
// exponent and survive as short strokes instead of being cut to dots; the near bands keep the
// square-root law (stage2/C131 · sys-28). Densities, sizes and seeded places hold.
const BANDS = [
  { depth: [250, 600], density: 0.0828, size: 2, alpha: 0.5, pow: 1 / 3 },
  { depth: [35, 100], density: 0.206, size: 3, alpha: 0.66, pow: 1 / 3 },
  { depth: [5, 14], density: 2.03, size: 4, alpha: 0.85, pow: 1 / 2 },
  { depth: [0.6, 4.5], density: 1.28, size: 3.2, alpha: 0.8, pow: 1 / 2 }, // the nearest: a dash's long streaks
];
const SHADES = [0.55, 0.8, 1]; // of a band's brightness, one to each star
const LARGE = 1 / 7; // of a band's stars are large, at twice the width
// The nearest stars are out of focus: soft discs, wide and faint, the first to streak when the
// camera moves.
const BOKEH = { depth: [1.5, 4], density: 0.046, radius: [5, 12], alpha: [0.28, 0.6] };
// The twinkle: points few enough to draw one at a time, each on its own phase and rate, so a hold's
// sky moves without a clock; low enough that the frame never whitens.
const TWINKLE = {
  depth: [6, 42],
  count: 150,
  radius: [2.5, 7],
  rate: [0.55, 1.7],
  alpha: [0.1, 0.4],
};
// The air around the subject: a soft ellipse of the picture's pixels about the device's centre, the
// air thinned to `least` at the middle and full at the rim — no light added, none taken from the
// subject (stage2/A4). The shape is keyed by slot: the Perceptron's slab is 78 px above the
// head's park, Deep Blue's board 149 px above it and a little to its right.
const CLEARING = {
  s02: { up: 78, right: 0, rx: 500, ry: 380, least: 0.12 },
  s03: { up: 149, right: -18, rx: 620, ry: 470, least: 0.12 },
};
const CLEAR_IN = 8; // frames the clearing opens over, from the arrival
const CLEAR_OUT = 4; // frames it closes over, into the dash that leaves
// The fade (stage4/C46): what the sky keeps over a slot — `keep` of its stars at `light` of theirs.
// The sky is thinned, not darkened: a clearing emptied the middle and heaped the rest at the corners;
// dimming left as many dots, only greyer. What a slot keeps comes in over the crossing's first frames.
const FADE = {
  s06: { keep: 0.2, light: 0.6 },
  s07: { keep: 0.15, light: 0.5 },
  // A tunnel has no sky behind it: slot 9's empties as its camera leaves the window before's hold after the
  // vapour (`from`, a film frame in that window) and comes back over its tear (`till`) — else its stars show
  // between the near courses and fill the film once the tunnel is flung (stage4/C68).
  s09: { keep: 0, light: 0, from: 834, till: 968 },
  // Slot 11 (stage5/design/space.md · Slot 11): the reference's field is a scatter of fine specks
  // behind the wire, not the act's bokeh fog — the tree is the only bright thing at the hold, so
  // the sky keeps a fifth of its stars at four fifths of their light.
  s11: { keep: 0.22, light: 0.78 },
  // Slots 13 and 14 (stage5 · slot 13's device): the reference's sky there is black — sampled (1,1,1) at
  // f1425 and f1600 — with a scatter of faint specks behind the wire; the wire is the only thing alight.
  s13: { keep: 0.08, light: 0.4 },
  s14: { keep: 0.08, light: 0.55 },
  // Slot 17 falls out of the island into the black gate (stage5 · slot 17): no star shows on the frame before the
  // gate, so the step is the gate's alone; slot 18 opens on the gate's black and the sky comes back to it as a
  // scatter of faint specks, the last node's ground (stage5/A39).
  s17: { keep: 0, light: 0 },
  s18: { keep: 0.25, light: 0.6 },
  // The frame's two void slots (stage 6): a sparse sky of small dots, as the reference's credit and its
  // reveal hold, the soft discs all but gone (`soft`, the share they keep beside the bands').
  s19: { keep: 0.3, light: 0.9, soft: 0.08 },
  s20: { keep: 0.25, soft: 0.08 },
};
const FADE_IN = 8; // frames
// The rain (stage4/C41): where the reference draws a layer of streaks while a device arrives or leaves
// under a still camera, keyed by slot as the clearing is, in frames about the arrival pulse. A streak
// is a thing of the seeded sky — its place, speed and length are drawn once — and its fall is the
const RAIN = {
  s06: {
    windows: [
      [-16, -10],
      [68, 112],
    ],
  },
  // Slot 7's runs through the horn's life and out of its launch: a few more streaks.
  s07: { windows: [[-4, 120]], count: 80 },
  // Slots 13 and 14 (stage5 · slot 13's device), in frames about each arrival pulse: the trails of the hand-over
  // into 13, the rain on its two sink pulses (40–70 streaks plainly read at 3x, the second the lighter), and
  // 14's rain under the seed down to the dive.
  s13: {
    windows: [
      [-22, 6, 2],
      [66, 76, 3.4],
      [114, 124, 2.2],
    ],
  },
  s14: { windows: [[-24, 108]] },
};
const RAIN_COUNT = 44;
const RAIN_SPEED = [1500, 2600]; // px/s, down the film
const RAIN_SLANT = 0.24; // of its fall, to the left: the camera climbs to the right, the rain falls from where it goes
const RAIN_LENGTH = [40, 120];
const RAIN_ALPHA = [0.09, 0.26];
const RAIN_FADE = [6, 16]; // frames it comes in over, and goes
// The exposure, in seconds. The camera's pose is continuous from frame to frame — every move leaves
// where the last came to rest — so an exposure may cross a frame's edge.
const SHUTTER = OPEN / FILM.fps;
// The frame's rectangle, turned by any roll and tilted by the camera's lean, fits in a square of this
// many of its half-heights.
const FRAME_MARGIN = 1.5 * Math.tan((LENS.fov * Math.PI) / 360);

// What the frame takes in of a plane `depth` behind the curve's plane, at an instant: the box a star
// must lie in to be in the picture. A band's box is many frames wide now, and a frame shows little of it.
function windowAt(rig, t, depth) {
  const { position, target } = rig.poseAt(t);
  const reach = (-depth - position.z) / (target.z - position.z);
  const half = FRAME_MARGIN * reach * position.distanceTo(target);
  return {
    x0: position.x + (target.x - position.x) * reach - half,
    y0: position.y + (target.y - position.y) * reach - half,
    x1: position.x + (target.x - position.x) * reach + half,
    y1: position.y + (target.y - position.y) * reach + half,
  };
}

// Where a frame's subject stands on the film, and how much sky it clears: the centre is a point of the
// station's frame — the device's own place above the head's park — so it is projected through the same
// pose as the stars, and its radii are pixels of that frame, which grow with the magnification as the
// device does. The clearing opens from the arrival and closes over the first frames of the dash that
// leaves, while the device is still the thing the camera is drawing back from.
function clearingOf(sky, t, project) {
  const frame = frameOf(t);
  const node = nodeAtFrame(frame);
  const since = node.change ? frame - node.change.arrive : 0;
  const leaving = since < 0;
  const shape = leaving
    ? NODES[node.slot - 1] && CLEARING[NODES[node.slot - 1].id]
    : CLEARING[node.id];
  if (!shape) return null;
  const open = leaving
    ? Math.max(0, 1 - (frame - node.f0) / CLEAR_OUT)
    : Math.min(1, since / CLEAR_IN);
  if (open <= 0) return null;
  const station = sky.rig.stationFrameAt(t);
  const e = station.basis.elements;
  const x = station.origin.x + e[0] * shape.right * PIXEL + e[4] * shape.up * PIXEL;
  const y = station.origin.y + e[1] * shape.right * PIXEL + e[5] * shape.up * PIXEL;
  const z = station.origin.z + e[2] * shape.right * PIXEL + e[6] * shape.up * PIXEL;
  const centre = project(x, y, z, {});
  if (!centre.front) return null;
  const zoom = sky.rig.moveAt(t).zoom;
  return {
    x: centre.x,
    y: centre.y,
    rx: shape.rx * zoom,
    ry: shape.ry * zoom,
    least: shape.least,
    open,
  };
}

// A clearing's veil: a disc whose alpha is a cosine bell — `dim` at its middle, nothing at its rim, so
// no line shows where the air stops being thin. Baked at 64 px and drawn scaled, cached by its
// strength: the clearing opens over eight frames and a hold makes one or two of them.
const VEILS = new Map();
function veilOf(dim) {
  const key = Math.max(0, Math.min(32, Math.round(dim * 32)));
  let veil = VEILS.get(key);
  if (veil) return veil;
  veil = document.createElement("canvas");
  veil.width = veil.height = 64;
  const ctx = veil.getContext("2d");
  const bell = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  for (let i = 0; i <= 10; i++) {
    const r = i / 10;
    bell.addColorStop(r, `rgba(0, 0, 0, ${(key / 32) * (0.5 + 0.5 * Math.cos(Math.PI * r))})`);
  }
  ctx.fillStyle = bell;
  ctx.fillRect(0, 0, 64, 64);
  VEILS.set(key, veil);
  return veil;
}

function disc() {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 64;
  const ctx = sprite.getContext("2d");
  const glow = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  glow.addColorStop(0, rgba(PALETTE.paper, 0.9));
  glow.addColorStop(0.45, rgba(PALETTE.paper, 0.5));
  glow.addColorStop(1, rgba(PALETTE.paper, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 64, 64);
  return sprite;
}

export function makeSky(rig) {
  let seed = 1950;
  const chance = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const between = ([low, high]) => low + chance() * (high - low);
  const bands = BANDS.map((band) => {
    const box = skyBox(band.depth[0]); // the nearest of the band sees the least of it
    const stars = SHADES.map(() => [[], []]);
    const count = Math.round(box.width * box.height * band.density);
    for (let i = 0; i < count; i++) {
      const xyz = stars[Math.floor(chance() * SHADES.length)][chance() < LARGE ? 1 : 0];
      // A star's fourth number is its place in the share a framing draws (drawSky).
      xyz.push(
        box.x0 + chance() * box.width,
        box.y0 + chance() * box.height,
        -between(band.depth),
        chance(),
      );
    }
    return { ...band, stars: stars.map((pair) => pair.map((xyz) => Float32Array.from(xyz))) };
  });
  const box = skyBox(BOKEH.depth[0]);
  const soft = Array.from({ length: Math.round(box.width * box.height * BOKEH.density) }, () => ({
    x: box.x0 + chance() * box.width,
    y: box.y0 + chance() * box.height,
    z: -between(BOKEH.depth),
    r: between(BOKEH.radius),
    alpha: between(BOKEH.alpha),
    keep: chance(),
  }));
  const near = skyBox(TWINKLE.depth[0]);
  const sparks = Array.from({ length: TWINKLE.count }, () => ({
    x: near.x0 + chance() * near.width,
    y: near.y0 + chance() * near.height,
    z: -between(TWINKLE.depth),
    r: between(TWINKLE.radius),
    alpha: between(TWINKLE.alpha),
    rate: between(TWINKLE.rate),
    phase: chance(),
    keep: chance(),
  }));
  const wet = Array.from(
    { length: Math.max(...Object.values(RAIN).map((slot) => slot.count ?? RAIN_COUNT)) },
    () => ({
      x: chance() * (FILM.width + RAIN_SLANT * FILM.height),
      phase: chance(),
      speed: chance(), // where it stands between its slot's speeds, as its length and light below
      length: chance(),
      light: chance(),
    }),
  );
  return { rig, bands, soft, sparks, wet, sprite: disc() };
}

// How hard it rains at an instant: the openest of the node's windows.
function rainAt(node, frame) {
  const slot = node?.change && RAIN[node.id];
  if (!slot) return 0;
  const since = frame - node.change.arrive;
  return Math.max(
    0,
    ...slot.windows.map(
      ([from, to, gain = 1]) =>
        gain * Math.min((since - from) / RAIN_FADE[0], (to - since) / RAIN_FADE[1]),
    ),
  );
}

const WHOLE = { keep: 1, light: 1, soft: 1 };
const mix = (a, b, u) => ({
  keep: a.keep + (b.keep - a.keep) * u,
  light: a.light + (b.light - a.light) * u,
  soft: (a.soft ?? 1) + ((b.soft ?? 1) - (a.soft ?? 1)) * u,
});
const over = (frame, from) => Math.min(1, Math.max(0, (frame - from) / FADE_IN));
// What the sky keeps at an instant: a slot that fades takes its share from FADE_IN frames into its
// window, from whatever the slot before kept, and every other slot keeps all of it. A fade that opens
// in the window before its slot (`from`) starts from the whole sky there.
function fadingOf(frame) {
  const node = nodeAtFrame(frame);
  const own = FADE[node?.id];
  if (own) {
    const was = own.from === undefined ? (FADE[NODES[node.slot - 1]?.id] ?? WHOLE) : WHOLE;
    const kept = mix(was, own, over(frame, own.from ?? node.f0));
    return own.till === undefined ? kept : mix(kept, WHOLE, over(frame, own.till));
  }
  const next = FADE[NODES[node.slot + 1]?.id];
  return next?.from === undefined || frame < next.from
    ? WHOLE
    : mix(WHOLE, next, over(frame, next.from));
}

export function drawSky(ctx, sky, t) {
  // Every draw starts from an empty canvas: a layer that draws over its last draw carries state.
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  const now = sky.rig.projectorAt(t);
  const was = t >= SHUTTER && sky.rig.projectorAt(t - SHUTTER);
  const a = {};
  const b = {};
  const rain = [];
  // The frame's extent on a band's farthest plane, over the whole exposure: a star outside it at
  // both ends is in no part of the picture.
  const seen = (depth) => {
    const here = windowAt(sky.rig, t, depth);
    if (!was) return here;
    const ago = windowAt(sky.rig, t - SHUTTER, depth);
    return {
      x0: Math.min(here.x0, ago.x0),
      y0: Math.min(here.y0, ago.y0),
      x1: Math.max(here.x1, ago.x1),
      y1: Math.max(here.y1, ago.y1),
    };
  };
  ctx.fillStyle = ctx.strokeStyle = PALETTE.paper;
  ctx.lineCap = "butt";
  // A dot is sized in pixels, so a wide framing would hold many times a hold's stars at a hold's
  // brightness and whiten the frame (stage2/A4): the share of them drawn is the square of the
  // magnification, so the light a frame carries is the same at every stand, in fewer, brighter stars.
  const fade = fadingOf(frameOf(t));
  const share = Math.min(1, sky.rig.moveAt(t).zoom ** 2) * fade.keep;
  const soft = share * (fade.soft ?? 1);
  for (const { size, alpha, stars, depth, pow } of sky.bands) {
    const { x0, y0, x1, y1 } = seen(depth[1]);
    for (let shade = 0; shade < SHADES.length; shade++)
      for (let large = 0; large < 2; large++) {
        const xyz = stars[shade][large];
        const width = size * (large ? 2 : 1);
        ctx.lineWidth = width;
        ctx.globalAlpha = alpha * SHADES[shade] * fade.light;
        rain.length = 0;
        ctx.beginPath();
        for (let i = 0; i < xyz.length; i += 4) {
          const x = xyz[i];
          const y = xyz[i + 1];
          const z = xyz[i + 2];
          if (xyz[i + 3] >= share || x < x0 || x > x1 || y < y0 || y > y1) continue;
          if (!now(x, y, z, b).front) continue;
          const trail = was && was(x, y, z, a).front ? Math.hypot(b.x - a.x, b.y - a.y) : 0;
          // A trail is its dot's light along its length, so a frame of trails carries that many
          // times a hold's: as trails lengthen the share of them falls with the stretch's share
          // exponent, and a dash is a few bright streaks on the void, not a white one (stage2/A2).
          if (xyz[i + 3] * Math.pow(Math.max(1, trail / width), pow) >= share) continue;
          if (trail >= width) rain.push(a.x, a.y, b.x, b.y);
          else {
            ctx.moveTo(b.x + width / 2, b.y);
            ctx.arc(b.x, b.y, width / 2, 0, 2 * Math.PI);
          }
        }
        for (let i = 0; i < rain.length; i += 4) {
          ctx.moveTo(rain[i], rain[i + 1]);
          ctx.lineTo(rain[i + 2], rain[i + 3]);
        }
        ctx.stroke();
      }
  }
  // A soft disc is drawn along its trail as the same disc stretched.
  ctx.globalCompositeOperation = "lighter";
  // The twinkle, one star at a time: each breathes on its own phase and rate, low enough that the
  // frame never whitens. These are points, and their trail is left to the bands — a stretched point
  // reads as a scratch on the glass.
  const near = seen(TWINKLE.depth[1]);
  for (const spark of sky.sparks) {
    if (
      spark.keep >= soft ||
      spark.x < near.x0 ||
      spark.x > near.x1 ||
      spark.y < near.y0 ||
      spark.y > near.y1
    )
      continue;
    if (!now(spark.x, spark.y, spark.z, b).front) continue;
    const breath = 0.5 + 0.5 * Math.sin(2 * Math.PI * (spark.rate * t + spark.phase));
    ctx.globalAlpha = spark.alpha * (0.25 + 0.75 * breath) * fade.light;
    ctx.drawImage(sky.sprite, b.x - spark.r, b.y - spark.r, 2 * spark.r, 2 * spark.r);
  }
  const room = seen(BOKEH.depth[1]);
  for (const star of sky.soft) {
    if (
      star.keep >= soft ||
      star.x < room.x0 ||
      star.x > room.x1 ||
      star.y < room.y0 ||
      star.y > room.y1
    )
      continue;
    if (!now(star.x, star.y, star.z, b).front) continue;
    ctx.globalAlpha = star.alpha * fade.light;
    const moved = was && was(star.x, star.y, star.z, a).front && Math.hypot(b.x - a.x, b.y - a.y);
    if (star.keep * Math.sqrt(Math.max(1, moved / star.r)) >= soft) continue;
    if (!moved) {
      ctx.drawImage(sky.sprite, b.x - star.r, b.y - star.r, 2 * star.r, 2 * star.r);
      continue;
    }
    ctx.save();
    ctx.translate(a.x, a.y);
    ctx.rotate(Math.atan2(b.y - a.y, b.x - a.x));
    ctx.drawImage(sky.sprite, -star.r, -star.r, moved + 2 * star.r, 2 * star.r);
    ctx.restore();
  }
  // The rain: streaks of the film's own pixels, falling down it through the windows a node names.
  const node = nodeAtFrame(frameOf(t));
  const wet = rainAt(node, frameOf(t));
  if (wet > 0) {
    const slot = RAIN[node.id];
    const count = slot.count ?? RAIN_COUNT;
    const [speed, length, light] = [
      slot.speed ?? RAIN_SPEED,
      slot.length ?? RAIN_LENGTH,
      slot.alpha ?? RAIN_ALPHA,
    ];
    ctx.globalCompositeOperation = "source-over";
    ctx.lineCap = "round";
    ctx.lineWidth = 1.4;
    for (const drop of sky.wet.slice(0, count)) {
      const run = length[0] + (length[1] - length[0]) * drop.length;
      const span = FILM.height + run;
      const head =
        ((drop.phase * span + (speed[0] + (speed[1] - speed[0]) * drop.speed) * t) % span) - run;
      const x = drop.x - RAIN_SLANT * head;
      ctx.globalAlpha = (light[0] + (light[1] - light[0]) * drop.light) * wet;
      ctx.beginPath();
      ctx.moveTo(x, head);
      ctx.lineTo(x + RAIN_SLANT * run, head - run);
      ctx.stroke();
    }
  }
  // The air thins where the frame is showing something: the sky's ink is taken away over the device
  // and its neighbourhood, so the field reads sparser about the subject and the subject reads. It is
  // a cosine bell, not a plate with a rim — the ink goes at the middle and comes back at the edge with
  // no line where it stops, and the frame's corners keep their stars.
  const clearing = clearingOf(sky, t, now);
  if (clearing) {
    const { x, y, rx, ry, least, open } = clearing;
    const dim = (1 - least) * open;
    // The bell is baked at its own size and drawn scaled: a radial gradient used through a scale is
    // painted in the space it was made in and comes out empty, so the veil is a sprite, cached by its
    // strength — one 64 px disc, its alpha a cosine from the middle to the rim.
    const veil = veilOf(dim);
    ctx.globalCompositeOperation = "destination-out";
    ctx.globalAlpha = 1;
    ctx.drawImage(veil, x - rx, y - ry, 2 * rx, 2 * ry);
  }
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
}
