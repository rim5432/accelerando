// The sky: stars in four bands of depth behind the curve's plane, each a point of the one world,
// carried to the film's canvas through the camera's pose at every frame, and the nearest of them out
// of focus — soft discs. A star is drawn between where the camera's exposure opened and where it
// closed, so its trail is the camera's own speed at that star: a dot in a hold, long and near in a
// ride or a pull. Their places are laid out once by a seeded generator; nothing here reads a clock.
import { FILM } from "/film/timing.js";
import { LENS, skyBox } from "./camera.js";
import { PALETTE, rgba } from "./tokens.js";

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
// The exposure, in seconds: the look's middle tier, 0.43 of a frame (frame.md · Motion look). The
// camera's pose is continuous from frame to frame — every move leaves where the last came to rest —
// so an exposure may cross a frame's edge.
const SHUTTER = 0.43 / FILM.fps;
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
  return { rig, bands, soft, sparks, sprite: disc() };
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
          if (was && was(x, y, z, a).front && Math.hypot(b.x - a.x, b.y - a.y) >= width)
            rain.push(a.x, a.y, b.x, b.y);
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
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
}
