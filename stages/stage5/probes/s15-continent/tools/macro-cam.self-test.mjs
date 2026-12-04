// Probe s15-continent · headless macro-cam self-test. Run from the probe folder:
//   node tools/macro-cam.self-test.mjs
//
// Builds the x10 world, solves the three poses and prints them: the eye and the aim in units, and the distance.
import { pathToFileURL } from "node:url";
import { buildWorld } from "../modules/field.js";
import { heroPose, keelPose, topPose } from "./macro-cam.js";

const world = buildWorld({ R: 300 });
const round = (v) => (Array.isArray(v) ? v.map(round) : Math.round(v * 10) / 10);
for (const [name, pose] of [
  ["hero 3/4", heroPose(world)],
  ["keel 3/4", keelPose(world)],
  ["top-down", topPose(world)],
])
  console.log(
    name,
    JSON.stringify({
      position: round(pose.position),
      target: round(pose.target),
      up: pose.up.map((v) => Math.round(v * 1000) / 1000),
      fov: pose.fov,
      dist: round(pose.dist),
    }),
  );

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (!isMain) throw new Error("macro-cam self-test must be run directly");
