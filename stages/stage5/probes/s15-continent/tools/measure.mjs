// Probe s15-continent · what the world, its mesh and the line measure, read without a browser. Run from the probe
// folder:
//   node tools/measure.mjs [R] [frame]
//
// Builds the world, bakes its light, draws every chunk's data, solves the line and prints one JSON object: the field's
// own stats, the quads by kind and the megabytes they take, the line's facts (cruise, length, the rim exit, the head's
// turn, the brake, the nearest crown), the fastest the gaze, the yaw, the pitch and the line's own heading move in a
// frame at thirty a second, and the time each stage took. A third argv attaches the birth law (birth.js: a paving from
// the south shore north) and reports it: the first and last birth frame and the share of land columns born by `frame`.
import { pathToFileURL } from "node:url";
import { buildAtlas } from "../modules/atlas.js";
import { BIRTH_SPAN, birthTimes } from "../modules/birth.js";
import { buildWorld } from "../modules/field.js";
import {
  buildFalls,
  buildSolidChunk,
  buildTreeChunk,
  buildWater,
  chunkGrid,
} from "../modules/mesh.js";
import { bakeShade } from "../modules/shade.js";
import { DURATION, makePath } from "../path.js";

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (!isMain) throw new Error("measure must be run directly");

const R = Number(process.argv[2] ?? 300);
const bornBy = process.argv[3] != null ? Number(process.argv[3]) : null;
let t = performance.now();
const world = buildWorld({ R });
const fieldMs = Math.round(performance.now() - t);
t = performance.now();
const shade = bakeShade(world);
const shadeMs = Math.round(performance.now() - t);

// the birth law the page does not set: from the south shore the front paves north, easing out, the whole land
// reached inside the byte's span; attached only when a frame is asked, so the plain run reads the settled world
let birth = null;
if (bornBy != null) {
  const k = R / 300;
  birth = birthTimes(world, {
    start: [0, world.rimAt(0) - 4],
    axis: [0, -1],
    front: [
      [0, 0],
      [10 * k, 4],
      [30 * k, 12],
      [70 * k, 26],
      [130 * k, 48],
      [210 * k, 82],
      [310 * k, 126],
      [430 * k, 176],
      [560 * k, 214],
    ],
    jitter: 8,
    seed: world.seed + 5,
    rise: 40,
    lift: 10,
    far: [40, 0.14, 0.22, 70, 18],
  });
  world.birth = birth;
}
t = performance.now();

// every mesh drawn as the view draws it; a vertex that is not a finite number or an index past its own mesh is a fault
const quads = { solid: 0, trees: 0, water: 0, falls: 0 };
let faults = 0;
const check = (out, kind) => {
  quads[kind] += out.quads;
  for (const v of out.positions) if (!Number.isFinite(v)) faults++;
  const count = out.positions.length / 3;
  for (const i of out.indices) if (i >= count) faults++;
};
const G = chunkGrid(R);
for (let cx = 0; cx < G; cx++)
  for (let cz = 0; cz < G; cz++) {
    check(buildSolidChunk(world, shade, cx, cz), "solid");
    check(buildTreeChunk(world, shade, cx, cz), "trees");
  }
check(buildWater(world, shade), "water");
check(buildFalls(world), "falls");
const atlas = buildAtlas();
const meshMs = Math.round(performance.now() - t);

// how fast the head and the line move, read a frame at a time at thirty a second: the largest step any frame takes —
// over the land, over the beat of sky after the rim, and once the island is coming into the frame
const path = makePath(world);
const rimExit = path.facts.rimExit;
const rates = {
  gaze: 0,
  yaw: 0,
  yawLand: 0,
  yawIsland: 0,
  pitch: 0,
  pitchLand: 0,
  heading: 0,
  climb: 0,
  accel: 0,
};
const deg = (v) => (Math.abs(v) * 180) / Math.PI;
const turn = (d) => Math.atan2(Math.sin(d), Math.cos(d));
const pose = (time) => {
  const p = path.poseAt(time);
  const d = [p.target[0] - p.position[0], p.target[1] - p.position[1], p.target[2] - p.position[2]];
  const l = Math.hypot(...d);
  const u = d.map((v) => v / l);
  return { p, u, yaw: Math.atan2(u[0], -u[2]), pitch: Math.asin(u[1]), v: 0, heading: 0 };
};
let a = pose(0);
for (let time = 1 / 30; time <= DURATION; time += 1 / 30) {
  const b = pose(time);
  const step = [0, 1, 2].map((i) => b.p.position[i] - a.p.position[i]);
  b.v = Math.hypot(...step) * 30;
  b.heading = b.v > 1 ? Math.atan2(step[0], -step[2]) : a.heading;
  const cos = Math.min(
    1,
    b.u.reduce((s, v, i) => s + v * a.u[i], 0),
  );
  const yaw = deg(turn(b.yaw - a.yaw)) * 30;
  const pitch = deg(b.pitch - a.pitch) * 30;
  rates.gaze = Math.max(rates.gaze, deg(Math.acos(cos)) * 30);
  rates.yaw = Math.max(rates.yaw, yaw);
  rates.pitch = Math.max(rates.pitch, pitch);
  if (time < rimExit) {
    rates.yawLand = Math.max(rates.yawLand, yaw);
    rates.pitchLand = Math.max(rates.pitchLand, pitch);
  }
  if (time >= rimExit + 1.45) rates.yawIsland = Math.max(rates.yawIsland, yaw);
  if (b.v > 1 && a.v > 1)
    rates.heading = Math.max(rates.heading, deg(turn(b.heading - a.heading)) * 30);
  rates.climb = Math.max(rates.climb, Math.abs(step[1]) * 30);
  if (time > 2 / 30) rates.accel = Math.max(rates.accel, Math.abs(b.v - a.v) * 30);
  a = b;
}
const total = quads.solid + quads.trees + quads.water + quads.falls;

// the law's reach over the land columns: first and last birth frame, and the share born by the frame asked for
let birthStats = null;
if (birth) {
  let first = Infinity;
  let last = -Infinity;
  let born = 0;
  let n = 0;
  for (let i = 0; i < birth.length; i++) {
    if (!world.inside[i]) continue;
    n++;
    if (birth[i] < first) first = birth[i];
    if (birth[i] > last) last = birth[i];
    if (birth[i] <= bornBy) born++;
  }
  birthStats = {
    span: BIRTH_SPAN,
    first: Math.round(first * 10) / 10,
    last: Math.round(last * 10) / 10,
    bornByFrame: bornBy,
    share: Math.round((born / n) * 1000) / 10,
  };
}

console.log(
  JSON.stringify(
    {
      R,
      ms: { field: fieldMs, shade: shadeMs, mesh: meshMs },
      quads,
      // bytes a quad: 4 vertices × (12 place + 12 data bytes) + 6 indices × 4
      vertexMB: Math.round((total * 120) / 1048576),
      faults,
      birth: birthStats ?? undefined,
      atlas: [atlas.width, atlas.height],
      world: world.stats,
      line: path.facts,
      // degrees a second, except climb (u/s) and accel (u/s²); the land's and the island's are the same read kept to
      // before the rim and to after the beat of sky
      rates: Object.fromEntries(
        Object.entries(rates).map(([k, v]) => [k, Math.round(v * 10) / 10]),
      ),
    },
    null,
    1,
  ),
);
