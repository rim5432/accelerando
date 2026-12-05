// Scene 15's camera on the continent's shuttle line, authored in the island's own frame (the pixel island's start
// block on the dot, near (0.14, 2.5, 0.03); the film's camera stands at −z), as `pose` strings in the flat device
// frame's px. The craft leaves slot 14's raised overlook with its speed and its acceleration, swoops down over the pixel
// island, glides across it, and launches off its far shore onto the continent's line (the probe s15-continent's
// path.js) at the line's own start; from there it is the line on its own clock.
// usage: node tools/line15.mjs <root as file URL> <probe dir> facts | place | bridge | col | fall | poses | poses16 | poses17
//   facts, place, bridge, col, fall print the readings; poses, poses16, poses17 print the three slots' `pose` keys for
//   tools/patch15.py. Every number the law needs is an environment variable with its default in the line that reads it.
//   From the worktree's root: sh stages/stage5/probes/s15-continent/tools/regen.sh writes the whole chain.
import { registerHooks } from "node:module";
import { pathToFileURL } from "node:url";

const [root, probeDir, mode = "facts"] = process.argv.slice(2);
if (!root?.startsWith("file:") || !probeDir) {
  console.error("usage: node line15.mjs <root as file URL> <probe dir> facts|bridge|poses");
  process.exit(2);
}
globalThis.document = { documentElement: { style: { setProperty() {} } } };
registerHooks({
  resolve(specifier, context, next) {
    return specifier.startsWith("/")
      ? { url: root + specifier, shortCircuit: true }
      : next(specifier, context);
  },
});
const THREE = await import(`${root}/assets/lib/three.module.js`);
const { FILM, NODES } = await import(`${root}/film/timing.js`);
const { PIXEL, makeCameraSystem } = await import(`${root}/film/systems/camera.js`);
const { GROUND_Y, DOT_Y, BIRTH_CENTRE } = await import(`${root}/film/devices/world-seed.js`);
const { islandModel } = await import(`${root}/film/devices/island-model.js`);
const pdir = pathToFileURL(probeDir.replaceAll("\\", "/") + "/").href;
const { buildWorld } = await import(new URL("modules/field.js", pdir));
const { makePath } = await import(new URL("path.js", pdir));
const DEG = 180 / Math.PI;
const FPS = FILM.fps;

const rig = makeCameraSystem(THREE);
const s13 = NODES.find((n) => n.id === "s13");
const s15 = NODES.find((n) => n.id === "s15");
const F0 = s15.f0;
const flat = rig.deviceFrame(s15);
const dock = rig.stationFrameAt((s13.change.arrive + 1) / FILM.fps);
const park = new THREE.Vector3(0, flat.origin.y - dock.origin.y - GROUND_Y, 0);
const origin = flat.origin.clone().sub(park); // world = origin + (−x, y, −z) of this frame
const toIsland = (w) => {
  const d = w.clone().sub(origin);
  return new THREE.Vector3(-d.x, d.y, -d.z);
};
const toFlat = (a) =>
  new THREE.Vector3(-a.x, a.y, -a.z)
    .divideScalar(PIXEL)
    .add(park.clone().negate().divideScalar(PIXEL));

// the pixel island's blocks in this frame, by the mount's own chain (one-world.js)
const { keyAboutY } = await import(`${root}/film/systems/lit.js`);
const TURN = (-20 * Math.PI) / 180;
const model = islandModel({ sun: keyAboutY(TURN) });
const BLOCK = 15 / model.radius;
const R = flat.basis.clone().transpose().multiply(dock.basis);
const BIRTH = (() => {
  const q = dock.origin
    .clone()
    .add(new THREE.Vector3(BIRTH_CENTRE[0], DOT_Y, BIRTH_CENTRE[1]).applyMatrix4(R))
    .sub(flat.origin)
    .applyMatrix4(flat.basis.clone().transpose())
    .add(park);
  return new THREE.Vector3(-q.x, q.y, -q.z);
})();
const startTop = model.start.map((v, i) => v + (i === 1 ? 0.5 : 0));
const UP = new THREE.Vector3(0, 1, 0);
const blockAt = (b) =>
  new THREE.Vector3(b.x - startTop[0], b.y - startTop[1], b.z - startTop[2])
    .multiplyScalar(BLOCK)
    .applyAxisAngle(UP, TURN)
    .add(BIRTH);
const tops = new Map(); // this frame's xz, half-unit cells → the top of the stack
let minX = 1e9,
  maxX = -1e9,
  minZ = 1e9,
  maxZ = -1e9,
  crown = -1e9;
for (const b of model.blocks) {
  const a = blockAt(b);
  const key = `${Math.round(a.x * 2)},${Math.round(a.z * 2)}`;
  tops.set(key, Math.max(tops.get(key) ?? -1e9, a.y + BLOCK / 2));
  minX = Math.min(minX, a.x);
  maxX = Math.max(maxX, a.x);
  minZ = Math.min(minZ, a.z);
  maxZ = Math.max(maxZ, a.z);
  crown = Math.max(crown, a.y + BLOCK / 2);
}
const topAt = (x, z) => tops.get(`${Math.round(x * 2)},${Math.round(z * 2)}`) ?? -1e9;
const centre = new THREE.Vector3((minX + maxX) / 2, 0, (minZ + maxZ) / 2);

// the seam, read from the table as it stands: slot 14's last keys
const at = (f) => rig.poseAt((f - 0.5) / FPS);
const P = (f) => toIsland(at(f).position);
const T = (f) => toIsland(at(f).target);
const v3 = (a, b, frames) =>
  b
    .clone()
    .sub(a)
    .multiplyScalar(FPS / frames);
const P0 = P(F0);
const V0 = v3(P(F0 - 3), P0, 3);
const A0 = v3(v3(P(F0 - 6), P(F0 - 3), 3), V0, 3);
const yawOf = (g) => Math.atan2(g.x, g.z);
const pitchOf = (g) => Math.asin(Math.max(-1, Math.min(1, g.y)));
const d0 = V0.clone().normalize();
const v0 = V0.length();
const a0 = Math.max(1, A0.dot(d0));

// the continent, its line, and where the island stands off its south shore
const world = buildWorld({ R: 300 });
const path = makePath(world);
const CB = world.scale.BLOCK;
const NI = world.N;
const CR = world.scale.R;
const landAt = (x, z) => world.inside[(Math.round(x) + CR) * NI + Math.round(z) + CR] === 1;
const HEADING = (Number(process.env.HEADING ?? -11) * Math.PI) / 180; // the craft's heading at the line's start, this frame's yaw
const Y0 = Number(process.env.Y0 ?? 0.5); // the continent's base level in this frame's units
const CLEAR = Number(process.env.CLEAR ?? 3); // the craft's least height over any ground
const GLIDE = Number(process.env.GLIDE ?? 33); // the glide's speed over the island
const A_MAX = Number(process.env.AMAX ?? 50); // the launch's peak acceleration
const TAIL = Number(process.env.TAIL ?? 0.3); // seconds past the join the last of the seam's look is gone
const lineAt = (t) => path.poseAt(Math.max(0, Math.min(t, path.facts.turn[2])));
const lineDir = (t) => {
  const e = 1 / 600;
  const a = lineAt(t + e).position,
    b = lineAt(t - e).position;
  return new THREE.Vector3(a[0] - b[0], a[1] - b[1], a[2] - b[2]).normalize();
};
const START = lineDir(0.05);
const hLine = new THREE.Vector3(START.x, 0, START.z).normalize();
const phi = HEADING - yawOf(hLine);
const rot = new THREE.Matrix3().set(
  Math.cos(phi),
  0,
  Math.sin(phi),
  0,
  1,
  0,
  -Math.sin(phi),
  0,
  Math.cos(phi),
);
const inv = rot.clone().transpose();
const toBlocks = (p) => new THREE.Vector3(p[0] / CB, p[1] / CB, p[2] / CB); // the line's u → blocks
const SITE = new THREE.Vector3(); // the island's centre, continent blocks
const nearestLand = (site) => {
  let d = 1e9;
  for (let a = 0; a < 360; a += 2) {
    const r = (a * Math.PI) / 180;
    for (let k = 28; k < 110; k += 1) {
      if (landAt(Math.round(site.x + Math.sin(r) * k), Math.round(site.z - Math.cos(r) * k))) {
        d = Math.min(d, k);
        break;
      }
    }
  }
  return d;
};
const GAP = Number(process.env.GAP ?? 6); // at least this many blocks of air round the island's thirty
let BACK = Number(process.env.BACK ?? 66);
for (; BACK < 200; BACK += 2) {
  SITE.copy(toBlocks(lineAt(0).position)).addScaledVector(hLine, -BACK);
  if (process.env.BACK || nearestLand(SITE) >= 30 + GAP) break;
}
const toIslandC = (b) =>
  new THREE.Vector3(b.x - SITE.x, b.y, b.z - SITE.z)
    .applyMatrix3(rot)
    .multiplyScalar(CB)
    .add(new THREE.Vector3(centre.x, Y0, centre.z));
const toContinent = (a) =>
  new THREE.Vector3(a.x - centre.x, 0, a.z - centre.z)
    .applyMatrix3(inv)
    .divideScalar(CB)
    .add(new THREE.Vector3(SITE.x, 0, SITE.z));
const groundAt = (x, z) => {
  const b = toContinent(new THREE.Vector3(x, 0, z));
  const bx = Math.round(b.x),
    bz = Math.round(b.z);
  const continent = landAt(bx, bz) ? Y0 + world.heightAt(bx, bz) * CB : -1e9;
  return Math.max(topAt(x, z), continent);
};

if (mode === "place") {
  const f = (n) => +n.toFixed(4);
  console.log(
    JSON.stringify({
      site: [f(SITE.x), f(SITE.z)],
      phi: f(phi * DEG),
      y0: Y0,
      back: BACK,
      heading: f(HEADING * DEG),
      centre: [f(centre.x), f(centre.z)],
      start: toBlocks(lineAt(0).position).toArray().map(f),
      lineHeading: hLine.toArray().map(f),
      lineFacts: path.facts,
    }),
  );
  process.exit(0);
}

if (mode === "front") {
  // The camera's place on the continent's blocks, for keying the birth's front to the camera: `d` along the
  // birth axis from the site, `r` the straight distance from it, `y` the height. Read with place.js · BIRTH.
  const { BIRTH: CONTINENT_BIRTH } = await import(`${root}/film/devices/continent/place.js`);
  const [ax, az] = CONTINENT_BIRTH.axis;
  const rows = [];
  for (let f = 1704; f <= 1904; f += 4) {
    const b = toContinent(P(f));
    const dx = b.x - SITE.x;
    const dz = b.z - SITE.z;
    rows.push(
      `${f} d=${(dx * ax + dz * az).toFixed(1)} r=${Math.hypot(dx, dz).toFixed(1)} y=${b.y.toFixed(1)}`,
    );
  }
  console.log(rows.join("\n"));
  process.exit(0);
}

if (mode === "facts") {
  const f = (n) => n.toFixed(2);
  console.log(
    "origin",
    origin.toArray().map(f).join(","),
    "PIXEL",
    PIXEL,
    "BIRTH",
    BIRTH.toArray().map(f).join(","),
  );
  console.log(
    "island bounds x",
    f(minX),
    f(maxX),
    "z",
    f(minZ),
    f(maxZ),
    "centre",
    centre.toArray().map(f).join(","),
    "crown",
    f(crown),
    "blocks",
    model.blocks.length,
  );
  console.log(
    "P0",
    P0.toArray().map(f).join(","),
    "V0",
    V0.toArray().map(f).join(","),
    "|V0|",
    f(v0),
    "a0",
    f(a0),
    "d0 yaw",
    f(yawOf(d0) * DEG),
    "pitch",
    f(pitchOf(d0) * DEG),
  );
  const g0 = T(F0).clone().sub(P0).normalize();
  console.log("gaze0 yaw", f(yawOf(g0) * DEG), "pitch", f(pitchOf(g0) * DEG));
  for (const [name, dir] of [
    ["d0", d0],
    ["heading", new THREE.Vector3(Math.sin(HEADING), 0, Math.cos(HEADING))],
  ]) {
    const rows = [];
    for (let s = 0; s <= 60; s += 3)
      rows.push(`${s}:${topAt(P0.x + dir.x * s, P0.z + dir.z * s).toFixed(1)}`);
    console.log(`island top along ${name} from P0 (s:top)`, rows.join(" "));
  }
  console.log(
    "BACK blocks",
    BACK,
    "site",
    SITE.toArray().map(f).join(","),
    "nearest land",
    nearestLand(SITE),
    "phi deg",
    f(phi * DEG),
    "line start",
    toBlocks(lineAt(0).position).toArray().map(f).join(","),
    "line speed at 0",
    f(lineAt(0).speed),
  );
  const j = toIslandC(toBlocks(lineAt(0).position));
  console.log(
    "join in this frame",
    j.toArray().map(f).join(","),
    "chord",
    f(j.clone().sub(P0).length()),
    "ground under join",
    f(groundAt(j.x, j.z)),
    "dot",
    BIRTH.toArray().map(f).join(","),
  );
  process.exit(0);
}

// The bridge: a quintic Hermite from the seam to the line's start, straight in curvature at both ends (the seam's
// path is straight; so is the line's own entry), walked by its own length under three phases — the seam's
// acceleration falling off as a square, a glide at one speed, a launch onto the line's own start speed.
const M = 1200;
const J = toIslandC(toBlocks(lineAt(0).position));
const dirJ = new THREE.Vector3(START.x, START.y, START.z).applyMatrix3(rot);
const C = J.clone().sub(P0).length();
const vS = lineAt(0).speed;
const lawFor = (SB) => {
  const T1 = (3 * (GLIDE - v0)) / a0;
  const L1 = v0 * T1 + (a0 * T1 * T1) / 4;
  const dv = vS - GLIDE;
  const T3 = Math.max(1.5 * (dv / A_MAX), 0.2);
  const L3 = (GLIDE + dv / 2) * T3;
  const T2 = (SB - L1 - L3) / GLIDE;
  const pos = (t) => {
    if (t < T1) return v0 * t + a0 * t * t * (1 / 2 - t / (3 * T1) + (t * t) / (12 * T1 * T1));
    if (t < T1 + T2) return L1 + GLIDE * (t - T1);
    const w = Math.min(1, (t - T1 - T2) / T3);
    return L1 + GLIDE * T2 + GLIDE * (t - T1 - T2) + dv * T3 * (w ** 3 - w ** 4 / 2);
  };
  const speed = (t) => {
    if (t < T1) return v0 + a0 * t * (1 - t / T1 + (t * t) / (3 * T1 * T1));
    if (t < T1 + T2) return GLIDE;
    const w = Math.min(1, (t - T1 - T2) / T3);
    return GLIDE + dv * (3 * w * w - 2 * w ** 3);
  };
  return { T1, T2, T3, T: T1 + T2 + T3, pos, speed };
};
const quintic = (u, p0, m0, p1, m1) => {
  const u3 = u ** 3,
    u4 = u3 * u,
    u5 = u4 * u;
  return p0
    .clone()
    .multiplyScalar(1 - 10 * u3 + 15 * u4 - 6 * u5)
    .addScaledVector(m0, u - 6 * u3 + 8 * u4 - 3 * u5)
    .addScaledVector(p1, 10 * u3 - 15 * u4 + 6 * u5)
    .addScaledVector(m1, -4 * u3 + 7 * u4 - 3 * u5);
};
const build = (k0, k1) => {
  const pts = [];
  for (let i = 0; i <= M; i++)
    pts.push(
      quintic(i / M, P0, d0.clone().multiplyScalar(k0 * C), J, dirJ.clone().multiplyScalar(k1 * C)),
    );
  const arc = [0];
  for (let i = 1; i <= M; i++) arc.push(arc[i - 1] + pts[i].distanceTo(pts[i - 1]));
  return { k0, k1, pts, arc, len: arc[M] };
};
const timeOf = (B, LAW, s) => {
  // the first moment the law's distance comes up to s
  let lo = 0,
    hi = LAW.T;
  for (let k = 0; k < 50; k++) {
    const mid = (lo + hi) / 2;
    if (LAW.pos(mid) < s) lo = mid;
    else hi = mid;
  }
  return lo;
};
const judge = (B) => {
  const LAW = lawFor(B.len);
  let minClear = 1e9,
    worst = null,
    minRadius = 1e9,
    maxRate = 0,
    rateAt = 0,
    flips = 0,
    prev = 0;
  const { pts, arc } = B;
  for (let i = 1; i < M; i++) {
    const p = pts[i];
    const c = p.y - groundAt(p.x, p.z);
    if (c < minClear) ((minClear = c), (worst = p.clone()));
    const a = pts[i - 1],
      b = pts[i],
      d = pts[i + 1];
    const ab = b.clone().sub(a),
      bd = d.clone().sub(b),
      ad = d.clone().sub(a);
    const radius =
      (ab.length() * bd.length() * ad.length()) / (ab.clone().cross(bd).length() * 2 || 1e-9);
    if (radius < minRadius) minRadius = radius;
    const t = timeOf(B, LAW, arc[i]);
    const rate = (LAW.speed(t) / radius) * DEG;
    if (rate > maxRate) ((maxRate = rate), (rateAt = t));
    const slope = bd.y / Math.hypot(bd.x, bd.z);
    if (Math.abs(slope) > 0.02 && Math.abs(prev) > 0.02 && Math.sign(slope) !== Math.sign(prev))
      flips++;
    prev = slope;
  }
  return {
    ...B,
    LAW,
    minClear,
    worst,
    minRadius,
    maxRate,
    rateAt,
    flips,
    ok: LAW.T2 >= 0 && minClear >= CLEAR,
  };
};
const K0 = Number(process.env.K0 ?? 0.5);
const K1 = Number(process.env.K1 ?? 1.3);
let B;
if (K0 > 0 && K1 > 0) B = judge(build(K0, K1));
else {
  let best = null;
  const all = [];
  const step = Number(process.env.STEP ?? 0.05);
  for (let k0 = 0.2; k0 <= 1.01; k0 += step)
    for (let k1 = 0.2; k1 <= 2.51; k1 += step) {
      const r = judge(build(k0, k1));
      const score = r.ok
        ? r.maxRate
        : 1e6 + Math.max(0, CLEAR - r.minClear) * 1e3 + Math.max(0, -r.LAW.T2) * 1e3;
      all.push({ score, r });
      if (!best || score < best.score) best = { score, r };
    }
  for (const { r } of all.sort((x, y) => x.score - y.score).slice(0, Number(process.env.SHOW ?? 0)))
    console.error(
      `k ${r.k0.toFixed(2)} ${r.k1.toFixed(2)} len ${r.len.toFixed(1)} T2 ${r.LAW.T2.toFixed(2)} clear ${r.minClear.toFixed(2)} radius ${r.minRadius.toFixed(0)} rate ${r.maxRate.toFixed(0)} ok ${r.ok}`,
    );
  B = best.r;
}
const LAW = B.LAW;
const T_B = LAW.T;
const atArc = (s) => {
  const { pts, arc } = B;
  let l = 0,
    h = M;
  while (h - l > 1) {
    const mid = (l + h) >> 1;
    if (arc[mid] < s) l = mid;
    else h = mid;
  }
  return pts[l]
    .clone()
    .lerp(pts[h], Math.max(0, Math.min(1, (s - arc[l]) / (arc[h] - arc[l] || 1))));
};
const FJ = F0 + T_B * FPS;

// The exit. On the line the craft spends its cruise to a walk over the col's approach, so it lifts off the line at
// the col slowly, with the line's heading and nothing stepping at either end; then a quintic to rest — place, speed
// and acceleration still at the top — above the range's north side, high enough that the whole continent stands in
// the portrait frame with the pixel island at its foot, and never past the north rim on the way.
const COL_T = Number(process.env.COL ?? 2.75);
const T_DEC = Number(process.env.TDEC ?? 1.9); // the line's own time from which the cruise is spent
const V_EXIT = Number(process.env.VEXIT ?? 35); // the speed it lifts off the line with
const vC = path.facts.cruise;
const T_DEC_SPAN = (2 * vC * (COL_T - T_DEC)) / (vC + V_EXIT); // seconds the spending takes
const dec = (x) => {
  const w = Math.min(1, x / T_DEC_SPAN);
  return vC * x + (V_EXIT - vC) * T_DEC_SPAN * (w ** 3 - w ** 4 / 2);
};
const lineTime = (t) => (t <= T_DEC ? t : T_DEC + dec(t - T_DEC) / vC); // seconds on the line's clock → its own time
const F_C = FJ + (T_DEC + T_DEC_SPAN) * FPS;
const F_R = Number(process.env.REST ?? 1996);
const P_C = toIslandC(toBlocks(lineAt(COL_T).position));
const DIR_C = lineDir(COL_T);
const H_C = new THREE.Vector3(DIR_C.x, 0, DIR_C.z).normalize().applyMatrix3(rot);
const V_C = new THREE.Vector3(DIR_C.x, DIR_C.y, DIR_C.z).applyMatrix3(rot).multiplyScalar(V_EXIT);
const BACK_OFF = Number(process.env.BACKOFF ?? 35); // the rest's ground point, back along the heading from the col (u)
const HEIGHT = Number(process.env.HEIGHT ?? 460); // the rest's height over the continent's base (u)
const P_R = P_C.clone()
  .setY(Y0 + HEIGHT)
  .addScaledVector(H_C, -BACK_OFF);
const T_R = (F_R - F_C) / FPS;
const posAt = (ff) => {
  const t = (ff - F0) / FPS;
  if (ff < FJ) return atArc(LAW.pos(Math.max(0, Math.min(t, T_B))));
  if (ff < F_C) return toIslandC(toBlocks(lineAt(lineTime(t - T_B)).position));
  return quintic(
    Math.max(0, Math.min(1, (ff - F_C) / (T_R * FPS))),
    P_C,
    V_C.clone().multiplyScalar(T_R),
    P_R,
    new THREE.Vector3(),
  );
};

// the gaze: the line's own, with the seam's look decaying out of it — yaw and pitch, each with the seam's rate
const e = 1 / 300;
const gazeLine = (t) => {
  const p = lineAt(t);
  return new THREE.Vector3(
    p.target[0] - p.position[0],
    p.target[1] - p.position[1],
    p.target[2] - p.position[2],
  )
    .applyMatrix3(rot)
    .normalize();
};
const wrap = (a) => a - 2 * Math.PI * Math.round(a / (2 * Math.PI));
const g0 = T(F0).clone().sub(P0).normalize();
const gPrev = T(F0 - 3)
  .clone()
  .sub(P(F0 - 3))
  .normalize();
const base0 = gazeLine(0);
const off0 = [wrap(yawOf(g0) - yawOf(base0)), pitchOf(g0) - pitchOf(base0)];
const offR0 = [
  wrap(yawOf(g0) - yawOf(gPrev)) * (FPS / 3) - wrap(yawOf(gazeLine(e)) - yawOf(base0)) / e,
  (pitchOf(g0) - pitchOf(gPrev)) * (FPS / 3) - (pitchOf(gazeLine(e)) - pitchOf(base0)) / e,
];
const TG = T_B + TAIL;
const offAt = (t) => {
  const u = Math.max(0, Math.min(1, t / TG));
  const h00 = 2 * u ** 3 - 3 * u ** 2 + 1,
    h10 = u ** 3 - 2 * u ** 2 + u;
  return off0.map((o, i) => o * h00 + offR0[i] * TG * h10);
};
const G_C = gazeLine(COL_T);
const PITCH_C = pitchOf(G_C);
const YAW_RATE_C = wrap(yawOf(gazeLine(COL_T + e)) - yawOf(G_C)) / e;
const F_TILT = F_R - Number(process.env.TILTBYPREP ?? 70); // the frame the view is straight down (early enough that the climb frames the land, not the void)
const gazeAt = (t) => {
  const ff = F0 + t * FPS;
  if (ff > F_C) {
    const s = Math.max(0, Math.min(1, (ff - F_C) / (F_TILT - F_C)));
    const w = Math.min(1, t - (F_C - F0) / FPS);
    const yaw = yawOf(G_C) + YAW_RATE_C * (w - w * w + w ** 3 / 3); // the line's lean, spending itself in a second
    const q = s ** 0.6; // front-loaded: the land stays in the picture while the craft is still near it
    const pitch = PITCH_C + ((-89.7 * Math.PI) / 180 - PITCH_C) * (3 * q * q - 2 * q ** 3);
    return new THREE.Vector3(
      Math.sin(yaw) * Math.cos(pitch),
      Math.sin(pitch),
      Math.cos(yaw) * Math.cos(pitch),
    );
  }
  const o = offAt(t);
  const b = gazeLine(ff < FJ ? 0 : Math.max(0, lineTime(t - T_B)));
  const yaw = yawOf(b) + o[0],
    pitch = pitchOf(b) + o[1];
  return new THREE.Vector3(
    Math.sin(yaw) * Math.cos(pitch),
    Math.sin(pitch),
    Math.cos(yaw) * Math.cos(pitch),
  );
};

if (mode === "bridge") {
  const f = (n) => n.toFixed(2);
  console.log(
    "v0",
    f(v0),
    "a0",
    f(a0),
    "glide",
    f(GLIDE),
    "vS",
    f(vS),
    "| T1",
    f(LAW.T1),
    "T2",
    f(LAW.T2),
    "T3",
    f(LAW.T3),
    "T_B",
    f(T_B),
    "FJ",
    FJ.toFixed(1),
    "| len",
    f(B.len),
    "K",
    f(B.k0),
    f(B.k1),
    "chord",
    f(C),
  );
  console.log(
    "minClear",
    f(B.minClear),
    "at",
    B.worst.toArray().map(f).join(","),
    "minRadius",
    f(B.minRadius),
    "maxPathRate deg/s",
    f(B.maxRate),
    "at t",
    f(B.rateAt),
    "slopeFlips",
    B.flips,
    "| BACK",
    BACK,
    "site",
    SITE.toArray().map(f).join(","),
    "nearest land",
    nearestLand(SITE),
    "phi",
    f(phi * DEG),
  );
  console.log(
    "offset0 yaw/pitch deg",
    f(off0[0] * DEG),
    f(off0[1] * DEG),
    "rates deg/s",
    f(offR0[0] * DEG),
    f(offR0[1] * DEG),
  );
  let py = null,
    pp = null,
    my = 0,
    mp = 0,
    pv = null,
    ma = 0,
    mv = 0,
    pvv = null,
    worstG = null;
  const END = Number(process.env.END ?? s15.f1);
  for (let ff = F0; ff <= END; ff += 1) {
    const t = (ff - F0) / FPS;
    const g = gazeAt(t);
    const y = yawOf(g) * DEG,
      p = pitchOf(g) * DEG;
    if (py !== null) {
      if (Math.abs(y - py) * FPS > my) ((my = Math.abs(y - py) * FPS), (worstG = ["yaw", ff]));
      mp = Math.max(mp, Math.abs(p - pp) * FPS);
    }
    py = y;
    pp = p;
    const q = posAt(ff);
    if (pv) {
      const v = q.distanceTo(pv) * FPS;
      if (v > mv) mv = v;
      if (pvv !== null) ma = Math.max(ma, Math.abs(v - pvv) * FPS);
      pvv = v;
    }
    pv = q;
    if (ff % 6 === 0 && (ff <= FJ + 12 || ff >= F_C - 6)) {
      const tl = ff < FJ ? "" : ff < F_C ? " line t " + lineTime(t - T_B).toFixed(2) : " exit";
      console.log(
        " f",
        ff,
        "p",
        q.toArray().map(f).join(","),
        "clear",
        f(q.y - groundAt(q.x, q.z)),
        "yaw",
        f(y),
        "pitch",
        f(p),
        tl,
      );
    }
  }
  console.log(
    "gaze rates deg/s: yaw",
    f(my),
    JSON.stringify(worstG),
    "pitch",
    f(mp),
    "| speed u/s max",
    f(mv),
    "accel u/s² max",
    f(ma),
    "| col at f",
    F_C.toFixed(1),
    "rest at f",
    F_R,
    "T_R",
    f(T_R),
    "rest pos",
    P_R.toArray().map(f).join(","),
  );
  const tanV = Math.tan((Number(process.env.LENS ?? 66) * Math.PI) / 360);
  console.log(
    `rest frame (lens ${process.env.LENS ?? 66}): half-height u`,
    f(tanV * HEIGHT),
    "half-width u",
    f((tanV * HEIGHT * 9) / 16),
  );
  process.exit(0);
}

// Scene 17, the fall: out of the white on scene 16's last key, at rest; a vertical drop on the smootherstep's own
// integral (so it leaves from nothing and arrives at the turn's speed with no step of speed); a turn from straight
// down to level whose heading eases in and out, over the col and down the range's north slope, the last of it under
// black; the view straight down while the ground streams down the picture, then pitching up. Heights are over the
// continent's base; the heading is the drop's own plane.
const s17 = NODES.find((n) => n.id === "s17");
const F17 = s17.f0;
const Y1 = Y0 + Number(process.env.Y1 ?? 125); // where the turn starts
const YB = Y0 + Number(process.env.YB ?? 45); // where the turn ends, level
const UD = Number(process.env.UD ?? 126); // frames of the vertical drop
const KB = Number(process.env.KB ?? 0); // the turn's bias: 0 symmetric, more turns sooner
const VIEW1 = Number(process.env.VIEW1 ?? 48); // the view's depression at the turn's end, degrees
const PITCH = Number(process.env.PITCH ?? 0.35); // the share of the turn from which the view pitches up
const ROLL = Number(process.env.ROLL ?? 0); // a bank about the view, degrees, in with the pitch
const smoother = (x) => {
  const v = Math.min(Math.max(x, 0), 1);
  return v * v * v * (v * (v * 6 - 15) + 10);
};
const fell = (tau) => {
  const v = Math.min(Math.max(tau, 0), 1);
  return (v ** 4 * (v * v - 3 * v + 2.5)) / 0.5;
};
const head = (tau) => (Math.PI / 2) * smoother(tau) ** (1 / (1 + KB));
const NF = 400;
let dropF = 0,
  advF = 0;
for (let i = 0; i < NF; i++) {
  dropF += Math.cos(head((i + 0.5) / NF)) / NF;
  advF += Math.sin(head((i + 0.5) / NF)) / NF;
}
const LT = (Y1 - YB) / dropF;
const LD = P_R.y - Y1;
const V17 = (2 * LD) / UD;
const F_END = 2196;
const UPV = new THREE.Vector3(0, 1, 0);
const fallPose = (u) => {
  if (u <= UD) return { p: new THREE.Vector3(P_R.x, P_R.y - LD * fell(u / UD), P_R.z), tau: 0 };
  const l = (u - UD) * V17;
  if (l >= LT) {
    const run = l - LT;
    const w = smoother((u - UD - LT / V17) / Math.max(1e-6, F_END - F17 - UD - LT / V17));
    return {
      p: new THREE.Vector3(P_R.x, YB + 2 * w, P_R.z).addScaledVector(H_C, advF * LT + run),
      tau: 1,
    };
  }
  const n = 60;
  const p = new THREE.Vector3(P_R.x, Y1, P_R.z);
  for (let i = 0; i < n; i++) {
    const h = head((l / LT) * ((i + 0.5) / n));
    p.addScaledVector(H_C, (Math.sin(h) * l) / n);
    p.y -= (Math.cos(h) * l) / n;
  }
  return { p, tau: l / LT };
};
const fallView = (u, tau) => {
  const l = Math.max((u - UD) * V17, 0);
  let dep = Math.PI / 2;
  if (tau > PITCH)
    dep =
      Math.PI / 2 - (Math.PI / 2 - (VIEW1 * Math.PI) / 180) * smoother((tau - PITCH) / (1 - PITCH));
  if (l > LT) dep = ((VIEW1 - 12) * Math.PI) / 180;
  const fwd = H_C.clone().multiplyScalar(Math.cos(dep)).addScaledVector(UPV, -Math.sin(dep));
  const up = H_C.clone().multiplyScalar(Math.sin(dep)).addScaledVector(UPV, Math.cos(dep));
  const roll = ((tau > PITCH ? ROLL * smoother((tau - PITCH) / (1 - PITCH)) : 0) * Math.PI) / 180;
  return {
    fwd,
    up: up
      .multiplyScalar(Math.cos(roll))
      .addScaledVector(new THREE.Vector3().crossVectors(fwd, up), Math.sin(roll))
      .normalize(),
  };
};
const stand = rig.poseAt(2224 / FPS + 1e-6, true); // the law at slot 18's dock
const STAND = { p: toIsland(stand.position), t: toIsland(stand.target) };

if (mode === "fall") {
  const f = (n) => n.toFixed(2);
  console.log(
    "drop",
    f(LD),
    "u over",
    UD,
    "f, end speed",
    f(V17),
    "u/f; turn length",
    f(LT),
    "advance",
    f(advF * LT),
    "drop",
    f(Y1 - YB),
    "fractions",
    f(dropF),
    f(advF),
    "takes",
    f(LT / V17),
    "f from f",
    F17 + UD,
  );
  let minClear = 1e9,
    worst = null,
    maxRate = 0,
    pf = null;
  for (let u = 0; u <= F_END - F17; u += 1) {
    const { p, tau } = fallPose(u);
    const c = p.y - groundAt(p.x, p.z);
    if (u > 2 && c < minClear) ((minClear = c), (worst = [F17 + u, p.clone()]));
    const v = fallView(u, tau);
    if (pf) maxRate = Math.max(maxRate, Math.acos(Math.min(1, v.fwd.dot(pf))) * DEG);
    pf = v.fwd;
    if (u % 12 === 0 || (u >= UD - 2 && u <= UD + 24))
      console.log(
        " f",
        F17 + u,
        "p",
        p.toArray().map(f).join(","),
        "clear",
        f(c),
        "heading below",
        f((head(tau) * 180) / Math.PI),
        "view down",
        f((Math.asin(Math.max(-1, Math.min(1, -v.fwd.y))) * 180) / Math.PI),
      );
  }
  console.log(
    "minClear",
    f(minClear),
    "at f",
    worst[0],
    worst[1].toArray().map(f).join(","),
    "| view turn deg/s",
    f(maxRate),
    "| stand",
    STAND.p.toArray().map(f).join(","),
    STAND.t.toArray().map(f).join(","),
  );
  process.exit(0);
}

// the keys, every third frame, in the flat device frame's px: scene 15's after the seam, scene 16's from its first frame
const L = 20; // the target stands this far ahead, as the table's other keys
const px = (v) =>
  v
    .toArray()
    .map((n) => Math.round(n * 10) / 10)
    .join(",");
const px0 = (v) =>
  v
    .toArray()
    .map((n) => Math.round(n * 1000) / 1000)
    .join(",");
const range = (a, b, step) =>
  Array.from({ length: Math.floor((b - a) / step) + 1 }, (_, i) => a + i * step);
if (mode === "poses") {
  for (const ff of [...range(F0 + 3, s15.f1 - 1, 3), s15.f1]) {
    const t = (ff - F0) / FPS;
    let p = posAt(ff);
    if (ff === F0 + 3) p = P0.clone().addScaledVector(V0, 3 / FPS); // the seam's own speed, kept exactly
    console.log(
      `pose f${ff} p ${px(toFlat(p))} t ${px(toFlat(p.clone().addScaledVector(gazeAt(t), L)))} r 0 u 0,1,0;`,
    );
  }
}
const HEADING_UP = new THREE.Vector3(-H_C.x, 0, -H_C.z); // the heading as the table writes a direction: the island is turned half about
if (mode === "poses16") {
  const s16 = NODES.find((n) => n.id === "s16");
  for (const ff of [...range(s16.f0, s16.f1 - 1, 3), s16.f1]) {
    const t = (ff - F0) / FPS;
    const p = posAt(ff);
    console.log(
      `pose f${ff} p ${px(toFlat(p))} t ${px(toFlat(p.clone().addScaledVector(gazeAt(t), L)))} r 0 u ${px(HEADING_UP.clone().multiplyScalar(100))};`,
    );
  }
}
if (mode === "poses17") {
  // the fall's last key is held on the gate's first frame: a centred tangent at its end would reach for the stand and
  // lurch the three lit frames before the black
  for (const ff of [...range(F17, F_END, 3), F_END, 2205, s17.f1]) {
    if (ff === F17) {
      console.log(
        `pose f${ff} p ${px(toFlat(P_R))} t ${px(toFlat(P_R.clone().addScaledVector(gazeAt((F_R - F0) / FPS), L)))} r 0 u ${px(HEADING_UP.clone().multiplyScalar(100))};`,
      );
      continue;
    }
    if (ff > F_END) {
      // slot 18's keys are written in its own device frame, which stands elsewhere: the same world pose, in this one's
      // (a direction needs no change: both frames are the world's axes)
      console.log(
        `pose f${ff} p ${px0(toFlat(STAND.p))} t ${px0(toFlat(STAND.t))} r 0 u ${px0(stand.up)};`,
      );
      continue;
    }
    const u = Math.min(ff, F_END - 1) - F17;
    const { p, tau } = fallPose(u);
    const v = fallView(u, tau);
    console.log(
      `pose f${ff} p ${px(toFlat(p))} t ${px(toFlat(p.clone().addScaledVector(v.fwd, L)))} r 0 u ${px0(new THREE.Vector3(-v.up.x, v.up.y, -v.up.z))};`,
    );
  }
}
