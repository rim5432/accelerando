// Stage 5 · probe s15-continent · the three macro cameras, solved from the world's own silhouette.
//
// Pure geometry: no three.js, no renderer, no clock. A pose is an eye, a target, an up and a fov. The distance is
// not typed: the world's silhouette — the rim ring, and every column's top and keel on a stride, the islets with them
// — is projected, and the eye is backed off and the aim moved until the whole of it fills `fill` of the half-frame.
// `heroPose` is the high three-quarter from the south-south-east, the sun's side, where the geography reads as land;
// `keelPose` is the low three-quarter from the same side, the eye under the base level, where the continent reads as
// a thing hanging in the sky; `topPose` looks straight down, north up. A bearing is a compass one: 0 is north (−z),
// 90 east (+x). The page holds one camera for each of the three seconds after its flight, so the probe is one
// composition.

export const STILLS = 3; // s after the flight, one a camera

const DEG = Math.PI / 180;
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];

function silhouette(world, stride = 6) {
  const pts = [];
  for (let b = 0; b < 360; b += 3) {
    const r = world.rimAt(180 - b) - 2;
    const x = Math.sin(b * DEG) * r;
    const z = -Math.cos(b * DEG) * r;
    pts.push([x, world.heightAt(x, z), z]);
  }
  const R = world.scale.R;
  for (let z = -R; z <= R; z += stride)
    for (let x = -R; x <= R; x += stride) {
      const i = world.at(x, z);
      if (world.inside[i]) pts.push([x, world.heights[i], z], [x, world.bottom[i], z]);
    }
  return pts;
}

function centre(world) {
  let x = 0;
  let z = 0;
  let n = 0;
  for (let i = 0; i < world.inside.length; i++)
    if (world.inside[i] && !world.isle[i]) {
      x += world.xOf(i);
      z += world.zOf(i);
      n++;
    }
  return [x / n, 4, z / n];
}

// Blocks in, blocks out. `dir` is the unit vector from the aim to the eye; `right` and `up` frame the image.
function fit(world, { dir, right, up, fov, fill, aim }) {
  const pts = silhouette(world);
  const tan = Math.tan((fov / 2) * DEG);
  const aspect = 16 / 9;
  const B = world.scale.BLOCK;
  let d = world.scale.R * 2;
  const target = [...aim];
  for (let pass = 0; pass < 30; pass++) {
    const eye = target.map((v, i) => v + dir[i] * d);
    const lo = [Infinity, Infinity];
    const hi = [-Infinity, -Infinity];
    for (const p of pts) {
      const q = sub(p, eye);
      const depth = -dot(q, dir);
      const nx = dot(q, right) / (depth * tan * aspect);
      const ny = dot(q, up) / (depth * tan);
      lo[0] = Math.min(lo[0], nx);
      hi[0] = Math.max(hi[0], nx);
      lo[1] = Math.min(lo[1], ny);
      hi[1] = Math.max(hi[1], ny);
    }
    const half = Math.max(hi[0] - lo[0], hi[1] - lo[1]) / 2;
    const shift = [((lo[0] + hi[0]) / 2) * tan * aspect * d, ((lo[1] + hi[1]) / 2) * tan * d];
    for (let i = 0; i < 3; i++) target[i] += right[i] * shift[0] + up[i] * shift[1];
    d *= (half / fill) ** 0.8;
  }
  const eye = target.map((v, i) => (v + dir[i] * d) * B);
  return { position: eye, target: target.map((v) => v * B), fov, dist: d * B };
}

function threeQuarter(world, kind, { bearing, elev, fov, fill }) {
  const b = bearing * DEG;
  const dir = [
    Math.sin(b) * Math.cos(elev * DEG),
    Math.sin(elev * DEG),
    -Math.cos(b) * Math.cos(elev * DEG),
  ];
  const right = [-Math.cos(b), 0, -Math.sin(b)];
  const up = cross(
    right,
    dir.map((v) => -v),
  );
  return { kind, bearing, up, ...fit(world, { dir, right, up, fov, fill, aim: centre(world) }) };
}

export function heroPose(world, { bearing = 160, elev = 30, fov = 34, fill = 0.9 } = {}) {
  return threeQuarter(world, "hero", { bearing, elev, fov, fill });
}

export function keelPose(world, { bearing = 150, elev = -9, fov = 36, fill = 0.88 } = {}) {
  return threeQuarter(world, "keel", { bearing, elev, fov, fill });
}

export function topPose(world, { fov = 30, fill = 0.92 } = {}) {
  return {
    kind: "top",
    bearing: 0,
    up: [0, 0, -1], // north (−z) to the top of the frame
    ...fit(world, {
      dir: [0, 1, 0],
      right: [1, 0, 0],
      up: [0, 0, -1],
      fov,
      fill,
      aim: centre(world),
    }),
  };
}

export function poseAt(t, world) {
  return t < 1 ? heroPose(world) : t < 2 ? keelPose(world) : topPose(world);
}
