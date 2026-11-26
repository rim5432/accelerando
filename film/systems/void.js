// The sky: stars in three bands of depth behind the curve's plane, each a point of the one world,
// carried to the film's canvas through the camera's pose at every frame. A star is drawn between
// where the camera's exposure opened and where it closed, so its trail is the camera's own speed at
// that star: a dot in a hold, long and near in a ride or a pull. Their places are laid out once by a
// seeded generator; nothing here reads a clock.
import { FILM, nodeAt } from "/film/timing.js";
import { skyBox } from "./camera.js";
import { PALETTE } from "./tokens.js";

// A band: its range of depth behind the plane, how many stars, and the dot's width and brightness on
// the canvas. The far band is near enough to infinity that a ride barely carries it; the near one
// crosses the frame in a third of a ride. A count fills the band's whole box, of which a hold shows
// a twentieth to a half.
const BANDS = [
  { depth: [250, 600], count: 700, size: 1.4, alpha: 0.34 },
  { depth: [35, 100], count: 140, size: 1.9, alpha: 0.5 },
  { depth: [5, 14], count: 1000, size: 2.6, alpha: 0.66 },
];
const SHADES = [0.55, 0.8, 1]; // of a band's brightness, one to each star
// The exposure, in seconds: the look's middle tier, 0.43 of a frame (frame.md · Motion look). A
// warp's first frame takes none: its pose opens from a pull-back the window before did not end in,
// so the exposure before it lies at another stand.
const SHUTTER = 0.43 / FILM.fps;

export function makeSky(rig) {
  let seed = 1950;
  const chance = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const bands = BANDS.map((band) => {
    const box = skyBox(band.depth[0]); // the nearest of the band sees the least of it
    const stars = SHADES.map(() => []);
    for (let i = 0; i < band.count; i++) {
      const shade = Math.floor(chance() * SHADES.length);
      const depth = band.depth[0] + chance() * (band.depth[1] - band.depth[0]);
      const x = box.x0 + chance() * box.width;
      const y = box.y0 + chance() * box.height;
      stars[shade].push(x, y, -depth);
    }
    return { ...band, stars: stars.map((xyz) => Float32Array.from(xyz)) };
  });
  return { rig, bands };
}

export function drawSky(ctx, sky, t) {
  // Every draw starts from an empty canvas: a layer that draws over its last draw carries state.
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  const now = sky.rig.projectorAt(t);
  const warpOpens = sky.rig.moveAt(t).kind === "warp" && t * FILM.fps - nodeAt(t).f0 < 1;
  const was = t >= SHUTTER && !warpOpens && sky.rig.projectorAt(t - SHUTTER);
  const a = {};
  const b = {};
  const rain = [];
  ctx.fillStyle = ctx.strokeStyle = PALETTE.paper;
  ctx.lineCap = "butt";
  for (const band of sky.bands) {
    ctx.lineWidth = band.size;
    band.stars.forEach((xyz, shade) => {
      ctx.globalAlpha = band.alpha * SHADES[shade];
      rain.length = 0;
      for (let i = 0; i < xyz.length; i += 3) {
        const x = xyz[i];
        const y = xyz[i + 1];
        const z = xyz[i + 2];
        if (!now(x, y, z, b).front) continue;
        if (was && was(x, y, z, a).front && Math.hypot(b.x - a.x, b.y - a.y) >= band.size)
          rain.push(a.x, a.y, b.x, b.y);
        else ctx.fillRect(b.x - band.size / 2, b.y - band.size / 2, band.size, band.size);
      }
      ctx.beginPath();
      for (let i = 0; i < rain.length; i += 4) {
        ctx.moveTo(rain[i], rain[i + 1]);
        ctx.lineTo(rain[i + 2], rain[i + 3]);
      }
      ctx.stroke();
    });
  }
  ctx.globalAlpha = 1;
}
