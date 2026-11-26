// The sky: stars in three bands of depth behind the curve's plane, each a point of the one world,
// carried to the film's canvas through the camera's pose at every frame, and the nearest of them out
// of focus — soft discs. A star is drawn between where the camera's exposure opened and where it
// closed, so its trail is the camera's own speed at that star: a dot in a hold, long and near in a
// ride or a pull. Their places are laid out once by a seeded generator; nothing here reads a clock.
import { FILM } from "/film/timing.js";
import { skyBox } from "./camera.js";
import { PALETTE, rgba } from "./tokens.js";

// A band: its range of depth behind the plane, how many stars, and the dot's width and brightness on
// the canvas. The far band is near enough to infinity that a ride barely carries it; the near one
// crosses the frame in a third of a ride. A count fills the band's whole box, of which a hold shows
// a twentieth to a half.
const BANDS = [
  { depth: [250, 600], count: 2600, size: 2, alpha: 0.5 },
  { depth: [35, 100], count: 900, size: 3, alpha: 0.66 },
  { depth: [5, 14], count: 5200, size: 4, alpha: 0.85 },
  { depth: [0.6, 4.5], count: 3000, size: 3.2, alpha: 0.8 }, // the nearest: a dash's long streaks
];
const SHADES = [0.55, 0.8, 1]; // of a band's brightness, one to each star
const LARGE = 1 / 7; // of a band's stars are large, at twice the width
// The nearest stars are out of focus: soft discs, wide and faint, the first to streak when the camera
// moves and the only stars a tight stand has many of.
const BOKEH = { depth: [1.5, 4], count: 110, radius: [5, 12], alpha: [0.28, 0.6] };
// The exposure, in seconds: the look's middle tier, 0.43 of a frame (frame.md · Motion look). The
// camera's pose is continuous from frame to frame — every move leaves where the last came to rest —
// so an exposure may cross a frame's edge.
const SHUTTER = 0.43 / FILM.fps;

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
    for (let i = 0; i < band.count; i++) {
      const xyz = stars[Math.floor(chance() * SHADES.length)][chance() < LARGE ? 1 : 0];
      xyz.push(box.x0 + chance() * box.width, box.y0 + chance() * box.height, -between(band.depth));
    }
    return { ...band, stars: stars.map((pair) => pair.map((xyz) => Float32Array.from(xyz))) };
  });
  const box = skyBox(BOKEH.depth[0]);
  const soft = Array.from({ length: BOKEH.count }, () => ({
    x: box.x0 + chance() * box.width,
    y: box.y0 + chance() * box.height,
    z: -between(BOKEH.depth),
    r: between(BOKEH.radius),
    alpha: between(BOKEH.alpha),
  }));
  return { rig, bands, soft, sprite: disc() };
}

export function drawSky(ctx, sky, t) {
  // Every draw starts from an empty canvas: a layer that draws over its last draw carries state.
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  const now = sky.rig.projectorAt(t);
  const was = t >= SHUTTER && sky.rig.projectorAt(t - SHUTTER);
  const a = {};
  const b = {};
  const rain = [];
  ctx.fillStyle = ctx.strokeStyle = PALETTE.paper;
  ctx.lineCap = "butt";
  for (const { size, alpha, stars } of sky.bands)
    for (let shade = 0; shade < SHADES.length; shade++)
      for (let large = 0; large < 2; large++) {
        const xyz = stars[shade][large];
        const width = size * (large ? 2 : 1);
        ctx.lineWidth = width;
        ctx.globalAlpha = alpha * SHADES[shade];
        rain.length = 0;
        ctx.beginPath();
        for (let i = 0; i < xyz.length; i += 3) {
          const x = xyz[i];
          const y = xyz[i + 1];
          const z = xyz[i + 2];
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
  // A soft disc is drawn along its trail as the same disc stretched.
  ctx.globalCompositeOperation = "lighter";
  for (const star of sky.soft) {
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
