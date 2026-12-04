// Probe s15-continent · the shuttle's line: ten seconds, level and steady. It starts off the south shore already
// flying, goes up the river and over the lake, climbs through the gorge to the col and down to the north cape, leaves
// past the rim, swings round to the east and comes to rest under the island's east shoulder with all of it in the
// frame. The horizon is level and near one height throughout: no bank, and the head follows the ground's climb and fall
// only a little. Over the land the gaze is the line's own, so the ground streams straight back and the gorge is flown
// head-on; the head turns only once the land is behind it — from the rim to the rest, to the left, at one rate with soft
// corners — which brings the island in from the frame's left and sets it in the middle.
//
// `makePath(world)` returns one immutable route. `poseAt(t)` for t in [0, DURATION] returns `{ position, target, up,
// fov, roll, speed, beat }` in world units (u); the page drops `position` straight into `camera.position` and aims
// `target` with `up` rolled about the gaze. Over the land the line is the river's own course eased into long curves;
// off the rim it is a half turn of one radius that leaves on the same heading. Every sample's height is cut against the
// live ground, the water over it and the tree crowns beside it, and looks ahead for the climb, so the camera never
// follows a sagging curve into a ridge or a crown; past the rim it falls on its own curve to the rest.
//
// Speed: already flying at the first frame, a ramp to the cruise, the cruise until a long brake that ends at rest;
// the distance under that profile is solved to the line's length. No clock, no chance: the same t gives the same pose
// on every seek.

export const DURATION = 10;
const T_IN = 0.6; // s, the ramp to the cruise
const T_BRAKE = 2.2; // s, the brake to rest
const T_STOP = 8.8; // s, at rest
const END_Y = -34; // blocks, the eye's height at rest: under the base level, so the keel is seen from below
const CRUISE_FOV = 62;
const DRIFT_FROM = 1.2; // s: from here the head leans off the line to the left, a little
const DRIFT_RATE = 11; // degrees a second of lean over the land
const DRIFT_IN = 0.8; // s the lean takes to come up to its rate
const LIFT_LEAD = 0.6; // s before the rim the head starts up to the sky
const SKY = 18; // degrees above level the head holds through the beat of sky
// the head's rate in degrees a second by seconds after the rim: off the lean, up and across the beat of sky, where
// there is nothing to judder, and down to the island's pace before it is in the frame
const HEAD = [
  [0, 11],
  [0.15, 30],
  [0.45, 80],
  [0.9, 80],
  [1.4, 20],
  [3.2, 12],
  [4.7, 8],
];
const AIM_Y = 10; // blocks: the height of the island its heart is centred on
const STIFFNESS = 22; // samples: a bend of the river's course shorter than this is not followed
const PITCH = -7; // degrees below level the head holds over the land
const PITCH_GAIN = 0.3; // how much of the line's climb and fall the head follows
const PITCH_BAND = 4; // degrees either side of PITCH that following may reach
const EXIT_R = 0.5; // radii of the half turn off the rim
const EXIT_LEAD = 0.1; // radii the line runs straight on past the cape before it turns

const smooth = (a, b, v) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const wrap = (d) => {
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  return d;
};
const DEG = Math.PI / 180;
// the lean's angle by time: its rate rises over DRIFT_IN, then holds
const drift = (t) => {
  const s = clamp((t - DRIFT_FROM) / DRIFT_IN, 0, 1);
  return DRIFT_RATE * (DRIFT_IN * (s ** 3 - s ** 4 / 2) + Math.max(0, t - DRIFT_FROM - DRIFT_IN));
};
const headRate = (s) => {
  let i = 0;
  while (i < HEAD.length - 2 && s > HEAD[i + 1][0]) i++;
  const [t0, r0] = HEAD[i];
  const [t1, r1] = HEAD[i + 1];
  return r0 + (r1 - r0) * clamp((s - t0) / (t1 - t0 || 1), 0, 1);
};
// a curve through keys in time — [seconds, value], in order — Hermite between them on Catmull-Rom slopes, so its rate
// never steps at a key
const keyed = (keys) => {
  const slope = keys.map((_, i) => {
    const a = keys[Math.max(0, i - 1)];
    const b = keys[Math.min(keys.length - 1, i + 1)];
    return (b[1] - a[1]) / (b[0] - a[0] || 1);
  });
  return (t) => {
    let i = 0;
    while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
    const [t0, v0] = keys[i];
    const [t1, v1] = keys[i + 1];
    const span = t1 - t0 || 1;
    const u = clamp((t - t0) / span, 0, 1);
    const u2 = u * u;
    const u3 = u2 * u;
    return (
      (2 * u3 - 3 * u2 + 1) * v0 +
      (u3 - 2 * u2 + u) * span * slope[i] +
      (-2 * u3 + 3 * u2) * v1 +
      (u3 - u2) * span * slope[i + 1]
    );
  };
};

// A polyline walked back onto samples a block apart by arc length.
function resample(xs, zs) {
  const ox = [xs[0]];
  const oz = [zs[0]];
  let walked = 0;
  let next = 1;
  for (let i = 1; i < xs.length; i++) {
    const dx = xs[i] - xs[i - 1];
    const dz = zs[i] - zs[i - 1];
    const len = Math.hypot(dx, dz);
    while (next <= walked + len) {
      const f = (next - walked) / len;
      ox.push(xs[i - 1] + dx * f);
      oz.push(zs[i - 1] + dz * f);
      next++;
    }
    walked += len;
  }
  ox.push(xs[xs.length - 1]);
  oz.push(zs[zs.length - 1]);
  return { x: ox, z: oz };
}

// The least-bending line through a course of samples a block apart: the one that least squares what it bends and how
// far it leaves the course. Both ends are held to the course in place and heading, so what joins on there carries the
// same tangent; a bend shorter than `stiffness` samples is cut, a longer one followed.
function eased(course, stiffness) {
  const N = course.length - 1;
  const mu = stiffness ** 4;
  const free = (k) => k >= 2 && k <= N - 2;
  const fourth = (v, k) => {
    const d = (j) => v[j - 1] - 2 * v[j] + v[j + 1];
    return d(k - 1) - 2 * d(k) + d(k + 1);
  };
  const apply = (v) => {
    const o = new Float64Array(N + 1);
    for (let k = 2; k <= N - 2; k++) o[k] = v[k] + mu * fourth(v, k);
    return o;
  };
  const dot = (u, v) => {
    let s = 0;
    for (let k = 2; k <= N - 2; k++) s += u[k] * v[k];
    return s;
  };
  return ["x", "z"].map((axis) => {
    const r = Float64Array.from(course, (p) => p[axis]);
    const held = Float64Array.from(r, (v, k) => (free(k) ? 0 : v));
    const x = Float64Array.from(held);
    const h = apply(held);
    const resid = new Float64Array(N + 1);
    for (let k = 2; k <= N - 2; k++) resid[k] = r[k] - h[k];
    const p = Float64Array.from(resid);
    let rho = dot(resid, resid);
    for (let it = 0; it < 5000 && rho > 1e-14; it++) {
      const q = apply(p);
      const alpha = rho / dot(p, q);
      for (let k = 2; k <= N - 2; k++) {
        x[k] += alpha * p[k];
        resid[k] -= alpha * q[k];
      }
      const next = dot(resid, resid);
      for (let k = 2; k <= N - 2; k++) p[k] = resid[k] + (next / rho) * p[k];
      rho = next;
    }
    return x;
  });
}

const averaged = (v, half, passes) => {
  let src = Float64Array.from(v);
  for (let pass = 0; pass < passes; pass++) {
    const out = new Float64Array(v.length);
    for (let k = 0; k < v.length; k++) {
      let s = 0;
      const a = Math.max(0, k - half);
      const b = Math.min(v.length - 1, k + half);
      for (let j = a; j <= b; j++) s += src[j];
      out[k] = s / (b - a + 1);
    }
    src = out;
  }
  return src;
};
// the greater of two, met smoothly: never under either, and level with the greater one a width away
const softMax = (a, b, width) => (a + b + Math.hypot(a - b, width)) / 2;
// the last index of a non-decreasing table whose value is not past `v`
const under = (table, v) => {
  let lo = 0;
  let hi = table.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (table[mid] <= v) lo = mid;
    else hi = mid;
  }
  return lo;
};

export function makePath(world, { stiffness = STIFFNESS } = {}) {
  const B = world.scale.BLOCK;
  const R = world.scale.R;
  const P = world.route.pts;
  const M = P.length;
  const U = world.route.controlU;

  // ---- the line -------------------------------------------------------------------------------------
  const [cx, cz] = eased(P, stiffness);
  // the exit: straight on over the cape, then a half turn of one radius to the right, on to the far side of it
  const last = P[M - 1];
  const tx = last.x - P[M - 2].x;
  const tz = last.z - P[M - 2].z; // a block apart already: also the line's heading
  const rx = -tz;
  const rz = tx; // its right hand
  const cc = EXIT_R * R;
  const ox = last.x + tx * EXIT_LEAD * R + rx * cc;
  const oz = last.z + tz * EXIT_LEAD * R + rz * cc; // the turn's centre
  const px = [...cx];
  const pz = [...cz];
  for (let d = 1; d <= EXIT_LEAD * R; d++) (px.push(last.x + tx * d), pz.push(last.z + tz * d));
  for (let a = 0; a <= Math.PI + 1e-9; a += 1 / cc)
    (px.push(ox - rx * cc * Math.cos(a) + tx * cc * Math.sin(a)),
      pz.push(oz - rz * cc * Math.cos(a) + tz * cc * Math.sin(a)));
  const { x: X, z: Z } = resample(px, pz);
  const n = X.length;
  let kRim = M - 1;
  while (kRim > 0 && !world.inside[world.at(Math.round(X[kRim]), Math.round(Z[kRim]))]) kRim--;

  // ---- what the eye must clear ---------------------------------------------------------------------
  // The ground and the water under a patch ahead of each sample — a column either side in the gorge, where the floor
  // is narrow — the void read as the land's base level.
  const g = new Float64Array(n).fill(3.5);
  for (let k = 0; k < n; k++) {
    const i = world.at(Math.round(X[k]), Math.round(Z[k]));
    if (!world.inside[i]) continue;
    let m = 3.5;
    const side = k < M && world.route.gorge(P[Math.min(M - 1, k)].u) > 0.5 ? 1 : 2;
    for (let a = -side; a <= side; a += 1)
      for (let b = -1; b <= 4; b++) m = Math.max(m, world.groundAt(X[k] + a, Z[k] + b));
    g[k] = m;
  }
  // A crown beside the line lifts the floor over it: the camera goes over, never through.
  const trees = world.trees;
  const beside = (t, reach) => {
    // the samples within `reach` blocks of a tree: [first, last], or null
    const tx = trees[t] - 0.5;
    const tz = trees[t + 1] - 0.5;
    let best = 0;
    let bd = Infinity;
    for (let k = 0; k < n; k += 2) {
      const d = (X[k] - tx) ** 2 + (Z[k] - tz) ** 2;
      if (d < bd) {
        bd = d;
        best = k;
      }
    }
    return Math.sqrt(bd) > reach ? null : [Math.max(0, best - 5), Math.min(n - 1, best + 5)];
  };
  for (let t = 0; t < trees.length; t += 5) {
    const span = beside(t, 8);
    if (!span) continue;
    const tx = trees[t] - 0.5;
    const tz = trees[t + 1] - 0.5;
    const top = trees[t + 2] + trees[t + 4] + 2;
    for (let k = span[0]; k <= span[1]; k++)
      if (Math.hypot(X[k] - tx, Z[k] - tz) <= 5.5) g[k] = Math.max(g[k], top + 1.5);
  }

  // ---- the height -----------------------------------------------------------------------------------
  // The floor the eye's height is cut from: the ground under it with the clearance of the stretch, raised under what
  // is ahead — a wall, the climb to the col — and under what it has just left — a fall's lip — each on a slope that
  // gives out before the window's edge, so nothing steps in as it comes into range. The height is that floor averaged
  // into a glide, held off the ground by a soft minimum: no step of bed or crown is followed, none is flown through.
  const LOOK = 46;
  const edge = (d) => 40 * smooth(30, LOOK, d); // blocks the far end of the window loses
  const want = new Float64Array(n);
  for (let k = 0; k < kRim; k++) {
    let m = 3.5;
    for (let d = 0; d <= LOOK; d++) {
      if (k + d < n) m = Math.max(m, g[k + d] - 0.2 * d - edge(d));
      if (k - d >= 0) m = Math.max(m, g[k - d] - 0.3 * d - edge(d));
    }
    want[k] = m + (k < U[6] * M ? 9 : k < U[11] * M ? 8.5 : 9);
  }
  for (let k = kRim; k < n; k++) want[k] = want[kRim - 1];
  const Y = averaged(want, 24, 2);
  for (let k = 0; k < kRim; k++) Y[k] = softMax(Y[k], g[k] + 2.2, 3);
  // off the rim: a fall of the line's own, most of it in the turn, to the rest under the island's base level
  for (let k = kRim; k < n; k++)
    Y[k] = Y[kRim - 1] + (END_Y - Y[kRim - 1]) * smooth(0, 0.62, (k - kRim) / (n - 1 - kRim));
  // How near the flown line comes to any crown's bounding column, in blocks; anything under one is a hit.
  let minCrown = Infinity;
  for (let t = 0; t < trees.length; t += 5) {
    const span = beside(t, 14);
    if (!span) continue;
    const tx = trees[t] - 0.5;
    const tz = trees[t + 1] - 0.5;
    const foot = trees[t + 2];
    const top = foot + trees[t + 4] + 2;
    for (let k = span[0]; k <= span[1]; k++) {
      const side = Math.hypot(X[k] - tx, Z[k] - tz);
      const up = Y[k] < foot ? foot - Y[k] : Y[k] > top ? Y[k] - top : 0;
      minCrown = Math.min(minCrown, Math.hypot(Math.max(0, side - 2.5), up));
    }
  }

  // ---- the speed ------------------------------------------------------------------------------------
  // The line is walked by its own length as flown — the climb costs what it costs — at one speed.
  const S = new Float64Array(n);
  for (let k = 1; k < n; k++)
    S[k] = S[k - 1] + Math.hypot(X[k] - X[k - 1], Y[k] - Y[k - 1], Z[k] - Z[k - 1]);
  const t1 = T_STOP - T_BRAKE; // the cruise ends, the brake begins
  const shape = (t) =>
    t <= 0
      ? 0.8
      : t < T_IN
        ? 0.8 + 0.2 * smooth(0, T_IN, t)
        : t < t1
          ? 1
          : t < T_STOP
            ? 1 - smooth(t1, T_STOP, t)
            : 0;
  const DT = 1 / 240;
  const steps = Math.round(DURATION / DT);
  const cruise =
    S[n - 1] /
    Array.from({ length: steps }, (_, i) => shape((i + 0.5) * DT) * DT).reduce((a, b) => a + b, 0); // blocks a second
  const arc = new Float64Array(steps + 1);
  for (let i = 1; i <= steps; i++) arc[i] = arc[i - 1] + shape((i - 0.5) * DT) * cruise * DT;
  const arcAt = (t) => {
    const f = clamp(t, 0, DURATION) / DT;
    const i = Math.min(steps - 1, Math.floor(f));
    return arc[i] + (arc[i + 1] - arc[i]) * (f - i);
  };
  const tAt = (k) => {
    // the first moment the craft's distance comes up to the sample's: past the rest the distance no longer grows
    let lo = 0;
    let hi = steps;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (arc[mid] < S[k]) lo = mid;
      else hi = mid;
    }
    return (lo + (S[k] - arc[lo]) / (arc[hi] - arc[lo] || 1)) * DT;
  };

  // ---- the gaze -------------------------------------------------------------------------------------
  // Along the line as it runs from twelve to forty-four blocks ahead — averaged wide along the line, so the head
  // turns before a bend and is through it after, and never follows a kink — and pitched a little down; the line's own
  // climb and fall move it only a little, so the horizon keeps its height over the col.
  const chordYaw = (a, b) => Math.atan2(X[b] - X[a], -(Z[b] - Z[a]));
  const lineYaw = new Float64Array(n);
  const linePitch = new Float64Array(n);
  const glide = averaged(Y, 40, 2);
  for (let k = 0; k < n; k++) {
    const ka = Math.min(n - 1, k + 12);
    const kb = Math.min(n - 1, k + 44);
    lineYaw[k] = kb - ka >= 8 ? chordYaw(ka, kb) : chordYaw(Math.max(0, k - 22), n - 1);
    if (k > 0) lineYaw[k] = lineYaw[k - 1] + wrap(lineYaw[k] - lineYaw[k - 1]);
    const k0 = Math.max(0, k - 30);
    const k1 = Math.min(n - 1, k + 30);
    const slope = Math.atan((glide[k1] - glide[k0]) / (k1 - k0 || 1));
    linePitch[k] = PITCH * DEG + clamp(slope * PITCH_GAIN, -PITCH_BAND * DEG, PITCH_BAND * DEG);
  }
  const yaw = averaged(lineYaw, 40, 3);
  const pitch = Float64Array.from(linePitch);
  // The island's heart: the middle of its land, where the head ends up.
  let hx = 0;
  let hz = 0;
  let hc = 0;
  for (let i = 0; i < world.inside.length; i++)
    if (world.inside[i] && !world.isle[i]) {
      hx += world.xOf(i);
      hz += world.zOf(i);
      hc++;
    }
  const ax = hx / hc;
  const az = hz / hc;
  const endPitch = Math.atan2(AIM_Y - Y[n - 1], Math.hypot(ax - X[n - 1], az - Z[n - 1]));
  // Past the rim the head leaves the line and comes round to the left, the short way, onto the heart — and the island
  // is behind it for the first part of that turn, over nothing but sky. So the head leans off the line a little while
  // the land is still ahead; leaving the gorge it lifts to a beat of sky and crosses it fast — there is nothing there
  // to judder — then comes down as the island slides in from the left, and slows to a hold on the heart before the
  // craft is at rest. The head's rate is read from the rim's second, and it never goes past the heart, so the brake
  // cannot leave the turn unfinished.
  const tRim = tAt(kRim);
  for (let k = 0; k < kRim; k++) yaw[k] -= drift(tAt(k)) * DEG;
  const y0 = yaw[kRim - 1] / DEG;
  const near = (v, to) => v - 360 * Math.round((v - to) / 360); // a bearing in degrees, on the turn of the circle nearest `to`
  const bearing = (k) => Math.atan2(ax - X[k], -(az - Z[k])) / DEG;
  const endYaw = near(bearing(n - 1), y0 - 111);
  let k0 = kRim - 1;
  while (k0 > 0 && tAt(k0) > tRim - LIFT_LEAD) k0--;
  const lift = keyed([
    [tAt(k0), pitch[k0] / DEG],
    [tRim, 2],
    [tRim + 0.7, SKY],
    [tRim + 1.3, SKY],
    [tRim + 2.8, endPitch / DEG],
    [T_STOP, endPitch / DEG],
  ]);
  for (let k = k0; k < n; k++) pitch[k] = lift(tAt(k)) * DEG;
  for (let k = kRim; k < n; k++) {
    const t = tAt(k);
    yaw[k] = Math.max(
      yaw[k - 1] - headRate(t - tRim) * DEG * (t - tAt(k - 1)),
      near(bearing(k), y0 - 60) * DEG,
    );
  }

  const beatAt = (k) =>
    k >= kRim
      ? "out"
      : k >= U[11] * M
        ? "gorge"
        : k >= U[10] * M
          ? "col"
          : k >= U[8] * M
            ? "valley"
            : k >= U[5] * M
              ? "lake"
              : k >= U[1] * M
                ? "lowland"
                : "shore";

  // ---- the pose -------------------------------------------------------------------------------------
  function poseAt(t) {
    const tc = clamp(t, 0, DURATION);
    const a = arcAt(tc);
    const k = Math.min(n - 2, under(S, a));
    const f = clamp((a - S[k]) / (S[k + 1] - S[k] || 1), 0, 1);
    const x = X[k] + (X[k + 1] - X[k]) * f;
    const z = Z[k] + (Z[k + 1] - Z[k]) * f;
    const y = Y[k] + (Y[k + 1] - Y[k]) * f;
    const yawAt = yaw[k] + (yaw[k + 1] - yaw[k]) * f;
    const pitchAt = pitch[k] + (pitch[k + 1] - pitch[k]) * f;
    const gx = Math.sin(yawAt) * Math.cos(pitchAt);
    const gy = Math.sin(pitchAt);
    const gz = -Math.cos(yawAt) * Math.cos(pitchAt);
    return {
      position: [x * B, y * B, z * B],
      target: [(x + gx * 30) * B, (y + gy * 30) * B, (z + gz * 30) * B],
      up: [0, 1, 0], // world up: the horizon stays level, whatever the line does
      fov: CRUISE_FOV,
      roll: 0,
      speed: shape(tc) * cruise * B,
      beat: beatAt(k),
    };
  }

  return {
    poseAt,
    duration: DURATION,
    facts: {
      cruise: cruise * B, // u/s
      length: S[n - 1] * B, // u, the whole line as flown
      rimExit: tRim, // s, over the north rim
      drift: drift(tRim), // degrees the head has leaned left by the rim
      turn: [endYaw - y0, tRim, T_STOP], // degrees (negative: to the left) from the rim to the rest
      brake: [t1, T_STOP], // s
      minCrown, // blocks, the nearest the line comes to a crown
      end: poseAt(DURATION).position.map((v) => Math.round(v * 10) / 10),
    },
    line: { X, Y, Z, kRim, yaw, pitch },
  };
}
