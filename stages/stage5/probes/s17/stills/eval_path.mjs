// Throwaway eval: sample the s17 path module off the clock for the T8.2 record. Not part of the
// delivered composition; run with node from the probe root.
import { makePath } from "../path.js";

const path = makePath({ film: { fps: 30 } });
const ts = [0, 0.6, 1.5, 2.0, 2.8667, 3.6, 4.3, 4.6, 4.8, 4.9333, 5.15, 5.3];

console.log("booked", JSON.stringify(path.booked));
for (const t of ts) {
  const p = path.poseAt(t);
  const d = p.position.distanceTo(p.target);
  console.log(
    JSON.stringify({
      t: t.toFixed(4),
      beat: p.beat,
      segment: p.segment,
      zoom: Number(p.zoom.toFixed(4)),
      rollDeg: Number(p.rollDeg.toFixed(3)),
      rollRateDegS: Number(p.rollRateDegS.toFixed(2)),
      aimX: Number(p.aimXPx.toFixed(1)),
      aimY: Number(p.aimYPx.toFixed(1)),
      d: Number(d.toFixed(4)),
      track: p.track,
      dolly: p.dolly,
      rigV: p.rigV,
      rigA: p.rigA,
      samples: p.samples,
    }),
  );
}

// Roll extrema over A, and the eight instant times for a whip frame (mirrors index.html).
let maxRoll = 0;
let minRoll = 0;
for (let i = 0; i <= 129; i++) {
  const p = path.poseAt(i / 30);
  maxRoll = Math.max(maxRoll, p.rollDeg);
  minRoll = Math.min(minRoll, p.rollDeg);
}
console.log("rollExtremes", { max: Number(maxRoll.toFixed(2)), min: Number(minRoll.toFixed(2)) });

const OPEN = 2.5;
function instantsAt(t, samples) {
  if (samples === 1) return [t];
  return Array.from(
    { length: samples },
    (_, k) => t - ((OPEN / 30) * (k + 0.5)) / samples,
  );
}
const whip = path.poseAt(1.5);
console.log("instants@1.5", instantsAt(1.5, whip.samples).map((x) => Number(x.toFixed(4))));
