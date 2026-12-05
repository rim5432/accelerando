// Stage 5 · C77 · the radial birth law, checked without a browser: the build's cost, the front against the camera's
// own distance from the site, and the share of the land born at each key frame.
//
//   node stages/stage5/probes/s15-continent/tools/birth-check.mjs <file:///D:/myhyperframes/accelerando>

const root = process.argv[2] ?? "file:///D:/myhyperframes/accelerando";
const { buildWorld } = await import(`${root}/film/devices/continent/field.js`);
const { birthTimes, BIRTH_SPAN } = await import(`${root}/film/devices/continent/birth.js`);
const { BIRTH, PLACE } = await import(`${root}/film/devices/continent/place.js`);

const LAW = {
  start: PLACE.site,
  axis: BIRTH.axis,
  radial: BIRTH.radial,
  front: BIRTH.front,
  jitter: BIRTH.jitter,
  seed: BIRTH.seed,
};

let t = performance.now();
const world = buildWorld({ R: 300 });
const tWorld = performance.now() - t;
t = performance.now();
world.birth = birthTimes(world, LAW);
const tBirth = performance.now() - t;

let land = 0;
let lo = Infinity;
let hi = -Infinity;
for (let i = 0; i < world.inside.length; i++) {
  if (!world.inside[i]) continue;
  land++;
  lo = Math.min(lo, world.birth[i]);
  hi = Math.max(hi, world.birth[i]);
}
console.log(`world ${tWorld.toFixed(0)} ms · birth ${tBirth.toFixed(0)} ms · land columns ${land}`);
console.log(
  `birth frames since first: min ${lo.toFixed(1)} max ${hi.toFixed(1)} (byte span ${BIRTH_SPAN})`,
);

// the camera's distance along the axis from the site, blocks, read off the probe's front table (line15.mjs front)
const CAM = [
  [1716, -74.0],
  [1728, -69.3],
  [1768, -1.0],
  [1780, 26.7],
  [1792, 68.8],
  [1800, 100.7],
  [1812, 155.6],
  [1824, 212.4],
  [1836, 269.4],
  [1848, 322.0],
  [1860, 369.9],
  [1872, 409.1],
  [1884, 438.6],
  [1888, 446.2],
  [1896, 463.2],
  [1904, 471.5],
];
// the front's radius at a frame: the key table read backwards
const radiusAt = (since) => {
  const f = BIRTH.front;
  if (since <= f[0][1]) return f[0][0];
  const last = f[f.length - 1];
  if (since >= last[1]) return last[0];
  for (let k = 0; k < f.length - 1; k++) {
    const [d0, f0] = f[k];
    const [d1, f1] = f[k + 1];
    if (since <= f1) {
      const u = (since - f0) / (f1 - f0);
      return d0 + (d1 - d0) * u;
    }
  }
  return last[0];
};
console.log("frame  cam d  front r  ahead  born%  blueprint%");
for (const [frame, d] of CAM) {
  const since = frame - BIRTH.first;
  let born = 0;
  let blue = 0;
  for (let i = 0; i < world.inside.length; i++) {
    if (!world.inside[i]) continue;
    if (world.birth[i] <= since) born++;
    else if (world.birth[i] <= since + BIRTH.grid.lead) blue++;
  }
  const fr = radiusAt(since);
  console.log(
    `${frame}  ${d.toFixed(1).padStart(6)}  ${fr.toFixed(1).padStart(6)}  ${(fr - d).toFixed(1).padStart(6)}  ${((100 * born) / land).toFixed(1).padStart(5)}  ${((100 * blue) / land).toFixed(1).padStart(5)}`,
  );
}
