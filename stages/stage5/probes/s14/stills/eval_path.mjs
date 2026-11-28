// Throwaway eval: sample the s14 path module off the clock for the T5.2 record. Not part of the
// delivered composition; run with node from the probe root:
//   node stills/eval_path.mjs
import * as THREE from "../assets/lib/three.module.js";
import { makePath } from "../path.js";

const path = makePath({ film: { fps: 30 } });
const FPS = 30;
const DT = 1 / 60;
const FOV = 38 * Math.PI / 180;
const H = 1920;
const halfTan = Math.tan(FOV / 2);

const SEGS = [
  { name: "A fill", from: 0, to: 1.449 },
  { name: "B glide", from: 1.449, to: 3.338 },
  { name: "C dive", from: 3.338, to: 5.3333 },
];

function project(p, point) {
  const forward = p.target.clone().sub(p.position).normalize();
  const right = new THREE.Vector3().crossVectors(forward, p.up).normalize();
  const v = point.clone().sub(p.position);
  const depth = v.dot(forward);
  const x = (v.dot(right) / depth) * (H / 2) / halfTan;
  const y = (v.dot(p.up) / depth) * (H / 2) / halfTan;
  return { x, y, depth };
}

const site = new THREE.Vector3(0, 0.25, 0);
const samples = [];
for (let t = 0; t <= path.duration + 1e-9; t += DT) {
  const p = path.poseAt(t);
  const d = p.position.distanceTo(p.target);
  const s = project(p, site);
  samples.push({ t, p, d, zoom: p.zoom, roll: p.rollDeg, sx: s.x, sy: s.y });
}

function rate(a, b, key) {
  return (b[key] - a[key]) / (b.t - a.t);
}

for (const seg of SEGS) {
  const inside = samples.filter((s) => s.t >= seg.from - 1e-9 && s.t <= seg.to + 1e-9);
  const a = inside[0];
  const b = inside[inside.length - 1];
  const vPos = a.p.position.clone().sub(b.p.position).divideScalar(b.t - a.t);
  const screenDx = rate(a, b, "sx");
  const screenDy = rate(a, b, "sy");
  const zoomRate = 100 * rate(a, b, "zoom") / a.zoom; // %/s
  const rollRate = rate(a, b, "roll"); // °/s
  const dollyRate = rate(a, b, "d"); // u/s
  console.log(
    JSON.stringify({
      seg: seg.name,
      span: Number((b.t - a.t).toFixed(4)),
      posU: { x: Number(vPos.x.toFixed(3)), y: Number(vPos.y.toFixed(3)), z: Number(vPos.z.toFixed(3)) },
      dollyU: Number(dollyRate.toFixed(3)),
      screenPxS: { dx: Number(screenDx.toFixed(1)), dy: Number(screenDy.toFixed(1)) },
      zoomPctS: Number(zoomRate.toFixed(2)),
      rollDegS: Number(rollRate.toFixed(2)),
      zoomEnd: Number(b.zoom.toFixed(3)),
      rollEnd: Number(b.roll.toFixed(2)),
      dEnd: Number(b.d.toFixed(3)),
    }),
  );
}

// Key instants at the reference anchors mapped onto the new clock.
const anchors = [
  { label: "arrive f1656", t: (1656 - 1568) / 30 },
  { label: "hold f1686", t: (1686 - 1568) / 30 },
  { label: "tail f1710", t: (1710 - 1568) / 30 },
];
for (const a of anchors) {
  const p = path.poseAt(a.t);
  const d = p.position.distanceTo(p.target);
  console.log(
    JSON.stringify({
      anchor: a.label,
      t: Number(a.t.toFixed(4)),
      beat: p.beat,
      zoom: Number(p.zoom.toFixed(3)),
      roll: Number(p.rollDeg.toFixed(2)),
      d: Number(d.toFixed(3)),
      az: "see keys",
    }),
  );
}

// Per-frame extrema over each segment: peak roll rate, peak zoom rate.
for (const seg of SEGS) {
  const inside = samples.filter((s) => s.t >= seg.from - 1e-9 && s.t <= seg.to + 1e-9);
  let maxRoll = 0;
  let maxZoom = 0;
  for (let i = 1; i < inside.length; i++) {
    const r = Math.abs(rate(inside[i - 1], inside[i], "roll"));
    const z = Math.abs(100 * rate(inside[i - 1], inside[i], "zoom") / inside[i - 1].zoom);
    maxRoll = Math.max(maxRoll, r);
    maxZoom = Math.max(maxZoom, z);
  }
  console.log(JSON.stringify({ seg: seg.name, peakRollDegS: Number(maxRoll.toFixed(2)), peakZoomPctS: Number(maxZoom.toFixed(2)) }));
}
