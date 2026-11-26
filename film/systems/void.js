// The sky: stars at infinity, so a ride along the curve does not displace them. Their places are
// fixed once by a seeded generator; nothing here reads a clock or a chance.
import { PALETTE } from "./tokens.js";

let seed = 1950;
const chance = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

export function makeStars(width, height, count = 150) {
  return Array.from({ length: count }, () => ({
    x: chance() * width,
    y: chance() * height,
    r: 0.6 + chance() * 1.5,
    a: 0.25 + chance() * 0.6,
  }));
}

export function drawStars(ctx, stars) {
  // Every draw starts from an empty canvas: a layer that draws over its last draw carries state.
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.fillStyle = PALETTE.paper;
  for (const star of stars) {
    ctx.globalAlpha = star.a;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
