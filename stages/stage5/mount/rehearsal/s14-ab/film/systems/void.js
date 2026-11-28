// The sky: stars in four bands of depth behind the curve's plane, each a point of the one world,
// carried to the film's canvas through the camera's pose at every frame, and the nearest of them out
// of focus — soft discs. A star is drawn between where the camera's exposure opened and where it
// closed, so its trail is the camera's own speed at that star: a dot in a hold, long and near in a
// ride or a pull. Their places are laid out once by a seeded generator; nothing here reads a clock.
import { FILM, NODES, frameOf, nodeAtFrame } from "/film/timing.js";
import { LENS, PIXEL, skyBox } from "./camera.js";
import { OPEN, PALETTE, rgba } from "./tokens.js";

// A band: its range of depth behind the plane, how many stars a unit of its plane carries, and the
// dot's width and brightness on the canvas. The far band is near enough to infinity that a ride
// barely carries it; the near one crosses the frame in a third of a ride. A count is the density over
// the band's whole box, of which a hold shows a twentieth to a half: the densities are the counts
// C45 set over the run of twenty units, so a hold's sky is what it was when the run grew eightfold
// (stage2/C59).
const BANDS = [
  { depth: [250, 600], density: 0.0828, size: 2, alpha: 0.5 },
  { depth: [35, 100], density: 0.206, size: 3, alpha: 0.66 },
  { depth: [5, 14], density: 2.03, size: 4, alpha: 0.85 },
  { depth: [0.6, 4.5], density: 1.28, size: 3.2, alpha: 0.8 }, // the nearest: a dash's long streaks
];
const SHADES = [0.55, 0.8, 1]; // of a band's brightness, one to each star
const LARGE = 1 / 7; // of a band's stars are large, at twice the width
// The nearest stars are out of focus: soft discs, wide and faint, the first to streak when the camera
// moves and the only stars a tight stand has many of.
const BOKEH = { depth: [1.5, 4], density: 0.046, radius: [5, 12], alpha: [0.28, 0.6] };
// The twinkle: stars close enough to read as points and few enough to be drawn one at a time, each
// breathing on its own phase and rate, so a hold's sky moves without a clock and without a flicker
// across the frame. Their brightness' low half is the point: a sky that only dims is a lens, not air.
const TWINKLE = {
  depth: [6, 42],
  count: 150,
  radius: [2.5, 7],
  rate: [0.55, 1.7],
  alpha: [0.1, 0.4],
};
// The air around what a frame is showing: a device stands in the sky through its node's hold, and the
// stars inside its silhouette read as dust on its face. A clearing is the void's own — a soft ellipse
// of the picture's pixels about the device's centre, the air thinned to `least` at its middle and full
// again at its rim: no light added, none taken from the subject (stage2/C76). The shape is keyed by
// slot as the devices are authored: the Perceptron's slab is 78 px above the head's park, Deep Blue's
// Deep Blue's board 149 px above it and a little to its right. A device that fills the frame takes a
// clearing nearly as large and a plateau over most of it: the reference keeps these two scenes dark
// (its Transformer at 13 of 100, its GPT-3 at 9), and the stars would stand over all they show.
const CLEARING = {
  s02: { up: 78, right: 0, rx: 500, ry: 380, least: 0.12 },
  s03: { up: 149, right: -18, rx: 620, ry: 470, least: 0.12 },
  s06: { up: 130, right: -80, rx: 900, ry: 1500, least: 0.04, plateau: 0.72 }, // the dome, wider than the frame; tall enough that the rise keeps the frame dark
  s07: { up: 360, right: -60, rx: 900, ry: 1500, least: 0.04, plateau: 0.72 }, // the column from its landing to under the HUD
};
const CLEAR_IN = 8; // frames the clearing opens over, from the arrival
const CLEAR_OUT = 4; // frames it closes over, into the dash that leaves
// The rain (stage4/C41): where the reference draws a layer of streaks while a device arrives or leaves
// under a still camera, keyed by slot as the clearing is, in frames about the arrival pulse. A streak
// is a thing of the seeded sky — its place, speed and length are drawn once — and its fall is the
// instant's, so a frame sought alone draws the rain the film does.
const RAIN = {
  s06: [
    [-16, -10],
    [68, 112],
  ],
  s07: [[-4, 66]],
};
const RAIN_COUNT = 44;
const RAIN_SPEED = [1500, 2600]; // px/s, down the film
const RAIN_SLANT = 0.24; // of its fall, to the left: the camera climbs to the right, the rain falls from where it goes
const RAIN_LENGTH = [40, 120];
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
  const own = CLEARING[node.id];
  // A node that crosses to its stand (table `camera.arrive`) holds its own clearing open from its
  // window's first frame — through the dash about its head, so the fling is dark as the reference's is,
  // and on into the hold, which it comes to with its air already thin (stage4/C41).
  const crossing = own && node.camera?.arrive;
  const shape = crossing
    ? own
    : leaving
      ? NODES[node.slot - 1] && CLEARING[NODES[node.slot - 1].id]
      : own;
  if (!shape) return null;
  const open = crossing
    ? 1
    : leaving
      ? Math.max(0, 1 - (frame - node.f0) / CLEAR_OUT)
      : Math.min(1, since / CLEAR_IN);
  if (open <= 0) return null;
  const origin = crossing && leaving ? sky.rig.headAt(t) : sky.rig.stationFrameAt(t).origin;
  const e = sky.rig.stationFrameAt(t).basis.elements;
  const x = origin.x + e[0] * shape.right * PIXEL + e[4] * shape.up * PIXEL;
  const y = origin.y + e[1] * shape.right * PIXEL + e[5] * shape.up * PIXEL;
  const z = origin.z + e[2] * shape.right * PIXEL + e[6] * shape.up * PIXEL;
  const centre = project(x, y, z, {});
  if (!centre.front) return null;
  const zoom = sky.rig.moveAt(t).zoom;
  return {
    x: centre.x,
    y: centre.y,
    rx: shape.rx * zoom,
    ry: shape.ry * zoom,
    least: shape.least,
    plateau: shape.plateau ?? 0,
    open,
  };
}

// A clearing's veil: a disc whose alpha is a cosine bell — `dim` at its middle, nothing at its rim, so
// no line shows where the air stops being thin. Baked at 64 px and drawn scaled, cached by its
// strength: the clearing opens over eight frames and a hold makes one or two of them.
const VEILS = new Map();
// A veil is baked at 128 px and cached by its strength and its plateau — the share of its radius over
// which the ink is taken evenly before the cosine brings it back. A plateau of none is the bell
// stage 2 set; a device that fills the frame takes one, or the stars stand over most of it.
function veilOf(dim, plateau) {
  const strength = Math.max(0, Math.min(32, Math.round(dim * 32))) / 32;
  const key = Math.round(strength * 32) * 16 + Math.round(plateau * 10);
  let veil = VEILS.get(key);
  if (veil) return veil;
  veil = document.createElement("canvas");
  veil.width = veil.height = 128;
  const ctx = veil.getContext("2d");
  const bell = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  const off = (r) =>
    r < plateau ? 1 : 0.5 + 0.5 * Math.cos((Math.PI * (r - plateau)) / (1 - plateau));
  for (let i = 0; i <= 32; i++) {
    const r = i / 32;
    bell.addColorStop(r, `rgba(0, 0, 0, ${strength * off(r)})`);
  }
  ctx.fillStyle = bell;
  ctx.fillRect(0, 0, 128, 128);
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
  const wet = Array.from({ length: RAIN_COUNT }, () => ({
    x: chance() * (FILM.width + RAIN_SLANT * FILM.height),
    phase: chance(),
    speed: between(RAIN_SPEED),
    length: between(RAIN_LENGTH),
    alpha: 0.09 + 0.17 * chance(),
  }));
  return { rig, bands, soft, sparks, wet, sprite: disc() };
}

// How hard it rains at an instant: the openest of the node's windows.
function rainAt(node, frame) {
  if (!node?.change || !RAIN[node.id]) return 0;
  const since = frame - node.change.arrive;
  return Math.max(
    0,
    ...RAIN[node.id].map(([from, to]) =>
      Math.min((since - from) / RAIN_FADE[0], (to - since) / RAIN_FADE[1]),
    ),
  );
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
  // brightness and whiten the frame (stage2/C59): the share of them drawn is the square of the
  // magnification, so the light a frame carries is the same at every stand, in fewer, brighter stars.
  const share = Math.min(1, sky.rig.moveAt(t).zoom ** 2);
  for (const { size, alpha, stars, depth } of sky.bands) {
    const { x0, y0, x1, y1 } = seen(depth[1]);
    for (let shade = 0; shade < SHADES.length; shade++)
      for (let large = 0; large < 2; large++) {
        const xyz = stars[shade][large];
        const width = size * (large ? 2 : 1);
        ctx.lineWidth = width;
        ctx.globalAlpha = alpha * SHADES[shade];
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
          // times a hold's: as trails lengthen the share of them falls with the square root of the
          // stretch, and a dash is a few bright streaks on the void, not a white one (stage2/C81).
          if (xyz[i + 3] * Math.sqrt(Math.max(1, trail / width)) >= share) continue;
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
      spark.keep >= share ||
      spark.x < near.x0 ||
      spark.x > near.x1 ||
      spark.y < near.y0 ||
      spark.y > near.y1
    )
      continue;
    if (!now(spark.x, spark.y, spark.z, b).front) continue;
    const breath = 0.5 + 0.5 * Math.sin(2 * Math.PI * (spark.rate * t + spark.phase));
    ctx.globalAlpha = spark.alpha * (0.25 + 0.75 * breath);
    ctx.drawImage(sky.sprite, b.x - spark.r, b.y - spark.r, 2 * spark.r, 2 * spark.r);
  }
  const room = seen(BOKEH.depth[1]);
  for (const star of sky.soft) {
    if (
      star.keep >= share ||
      star.x < room.x0 ||
      star.x > room.x1 ||
      star.y < room.y0 ||
      star.y > room.y1
    )
      continue;
    if (!now(star.x, star.y, star.z, b).front) continue;
    ctx.globalAlpha = star.alpha;
    const moved = was && was(star.x, star.y, star.z, a).front && Math.hypot(b.x - a.x, b.y - a.y);
    if (star.keep * Math.sqrt(Math.max(1, moved / star.r)) >= share) continue;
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
  const wet = rainAt(nodeAtFrame(frameOf(t)), frameOf(t));
  if (wet > 0) {
    ctx.globalCompositeOperation = "source-over";
    ctx.lineCap = "round";
    ctx.lineWidth = 1.4;
    for (const drop of sky.wet) {
      const span = FILM.height + drop.length;
      const head = ((drop.phase * span + drop.speed * t) % span) - drop.length;
      const x = drop.x - RAIN_SLANT * head;
      ctx.globalAlpha = drop.alpha * wet;
      ctx.beginPath();
      ctx.moveTo(x, head);
      ctx.lineTo(x + RAIN_SLANT * drop.length, head - drop.length);
      ctx.stroke();
    }
  }
  // The air thins where the frame is showing something: the sky's ink is taken away over the device
  // and its neighbourhood, so the field reads sparser about the subject and the subject reads. It is
  // a cosine bell, not a plate with a rim — the ink goes at the middle and comes back at the edge with
  // no line where it stops, and the frame's corners keep their stars.
  const clearing = clearingOf(sky, t, now);
  if (clearing) {
    const { x, y, rx, ry, least, plateau, open } = clearing;
    const dim = (1 - least) * open;
    // The bell is baked at its own size and drawn scaled: a radial gradient used through a scale is
    // painted in the space it was made in and comes out empty, so the veil is a sprite, cached by its
    // strength — one 64 px disc, its alpha a cosine from the middle to the rim.
    const veil = veilOf(dim, plateau);
    ctx.globalCompositeOperation = "destination-out";
    ctx.globalAlpha = 1;
    ctx.drawImage(veil, x - rx, y - ry, 2 * rx, 2 * ry);
  }
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
}
