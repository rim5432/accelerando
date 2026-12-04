// Stage 5 · probe s15-continent · the continent as a natural landform: a mask, a noise relief,
// the water that drains it, and the materials and trees that follow from height, slope and
// climate.
//
// One grid of columns (x east, z south, y up in blocks; the land's base level is y = 0), each
// step typed arrays over it: mask → relief → the valley, lake basin and gorge along the route →
// the keel under it → depressions filled, flow directions, accumulation → the river on the route,
// the tributaries traced off the grid and relaxed into courses → block heights → surface
// materials, grass tints, trees → the falls where a river leaves the rim. A column is solid from
// `bottom` up to `heights`, its top face at `heights`; water, where there is any, stands to
// `waterY`. Nothing reads a clock, and nothing rolls outside the seeded noise.

import {
  BIOME,
  FOREST,
  GRASS,
  LAYOUT,
  MAT,
  RIVER,
  SEED,
  TREE,
  TREE_KINDS,
  X10,
  roll,
  scaleOf,
} from "./config.js";
import { makeNoise } from "./noise.js";
import { makeRoute } from "./route.js";

export const NONE = -32768;

const smooth = (a, b, v) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const linear = (hex) => [1, 3, 5].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2);
const mix3 = (a, b, t) => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

// A min-heap of (key, column) on two flat arrays: the flood's frontier.
function floodHeap() {
  const key = [];
  const val = [];
  let size = 0;
  const swap = (a, b) => {
    const k = key[a];
    key[a] = key[b];
    key[b] = k;
    const v = val[a];
    val[a] = val[b];
    val[b] = v;
  };
  return {
    get size() {
      return size;
    },
    push(k, v) {
      let i = size++;
      key[i] = k;
      val[i] = v;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (key[p] <= key[i]) break;
        swap(p, i);
        i = p;
      }
    },
    pop() {
      const head = [key[0], val[0]];
      size--;
      if (size > 0) {
        key[0] = key[size];
        val[0] = val[size];
        let i = 0;
        for (;;) {
          const l = i * 2 + 1;
          const r = l + 1;
          let m = i;
          if (l < size && key[l] < key[m]) m = l;
          if (r < size && key[r] < key[m]) m = r;
          if (m === i) break;
          swap(m, i);
          i = m;
        }
      }
      return head;
    },
  };
}

// Distance in blocks from every column to the nearest column of a mask, by a chamfer walk.
function distanceTo(mask, N, R) {
  const d = new Float32Array(N * N);
  const FAR = 1e6;
  const D = Math.SQRT2;
  for (let i = 0; i < d.length; i++) d[i] = mask[i] ? 0 : FAR;
  for (let x = -R; x <= R; x++)
    for (let z = -R; z <= R; z++) {
      const i = (x + R) * N + (z + R);
      if (d[i] === 0) continue;
      let v = d[i];
      if (x > -R) v = Math.min(v, d[i - N] + 1);
      if (z > -R) v = Math.min(v, d[i - 1] + 1);
      if (x > -R && z > -R) v = Math.min(v, d[i - N - 1] + D);
      if (x < R && z > -R) v = Math.min(v, d[i + N - 1] + D);
      d[i] = v;
    }
  for (let x = R; x >= -R; x--)
    for (let z = R; z >= -R; z--) {
      const i = (x + R) * N + (z + R);
      if (d[i] === 0) continue;
      let v = d[i];
      if (x < R) v = Math.min(v, d[i + N] + 1);
      if (z < R) v = Math.min(v, d[i + 1] + 1);
      if (x < R && z < R) v = Math.min(v, d[i + N + 1] + D);
      if (x > -R && z < R) v = Math.min(v, d[i - N + 1] + D);
      d[i] = v;
    }
  return d;
}

// A land-only box blur: void columns count for nothing, so the rim reads its neighbours. Each
// pass is one sweep of a running window along z, then the same sweep again — the first wrote its
// sums transposed, so the second runs along x.
function blurLand(src, inside, N, R, radius, passes) {
  let a = src;
  const size = N * N;
  const sweep = (field, masked) => {
    const sum = new Float32Array(size);
    const cnt = new Float32Array(size);
    for (let u = -R; u <= R; u++) {
      let s = 0;
      let c = 0;
      const row = (u + R) * N;
      for (let v = -R - radius; v <= R + radius; v++) {
        if (v + radius <= R) {
          const j = row + (v + radius + R);
          if (!masked || inside[j]) {
            s += field[j];
            c++;
          }
        }
        if (v - radius - 1 >= -R) {
          const j = row + (v - radius - 1 + R);
          if (!masked || inside[j]) {
            s -= field[j];
            c--;
          }
        }
        if (v >= -R) {
          sum[(v + R) * N + (u + R)] = s;
          cnt[(v + R) * N + (u + R)] = c;
        }
      }
    }
    return { sum, cnt };
  };
  for (let p = 0; p < passes; p++) {
    const one = sweep(a, true);
    const twoSum = sweep(one.sum, false).sum;
    const twoCnt = sweep(one.cnt, false).sum;
    a = new Float32Array(size);
    for (let i = 0; i < size; i++) a[i] = twoCnt[i] > 0 ? twoSum[i] / twoCnt[i] : 0;
  }
  return a;
}

const NB = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
];

export function buildWorld({ R = X10, seed = SEED } = {}) {
  const S = scaleOf(R);
  const N = S.N;
  const K = S.k;
  const size = N * N;
  const { fbm, ridged } = makeNoise(seed);
  const at = (x, z) => (x + R) * N + (z + R);
  const inGrid = (x, z) => x >= -R && x <= R && z >= -R && z <= R;
  const xOf = (i) => Math.floor(i / N) - R;
  const zOf = (i) => (i % N) - R;
  const islets = LAYOUT.islets.map((o) => ({ x: o.x * R, z: o.z * R, r: o.r * Math.max(K, 0.6) }));
  const lobes = LAYOUT.lobes.map((l) => ({
    ...l,
    a: (l.deg * Math.PI) / 180,
    s: (l.sigma * Math.PI) / 180,
  }));
  const route = makeRoute(R, K);

  // ---- mask: the continent and its islets, how far each column stands from the rim, and whether
  // that rim is a soft shore or a sheer cliff -------------------------------------------------
  const inside = new Uint8Array(size);
  const isle = new Uint8Array(size); // 0 the continent, 1… an islet
  const cliffF = new Float32Array(size); // 0 a soft shore … 1 a sheer cliff
  for (let x = -R; x <= R; x++) {
    for (let z = -R; z <= R; z++) {
      const i = at(x, z);
      const th = Math.atan2(x, z);
      const cx = Math.cos(th) * 1.9;
      const cz = Math.sin(th) * 1.9;
      let rimR = 0.78 + 0.14 * fbm(cx + 5.2, cz - 3.3, 3);
      for (const l of lobes) {
        const da = Math.atan2(Math.sin(th - l.a), Math.cos(th - l.a));
        rimR += l.push * Math.exp(-((da / l.s) ** 2));
      }
      const wx = x + 26 * K * fbm(x / (110 * K) + 3.1, z / (110 * K) - 1.7, 3);
      const wz = z + 26 * K * fbm(x / (110 * K) - 8.4, z / (110 * K) + 6.2, 3);
      const wob = 44 * K * fbm(x / (230 * K) + 40.5, z / (230 * K) - 22.2, 2);
      let m = rimR * R - Math.hypot(wx, wz) + wob;
      for (let k = 0; k < islets.length; k++) {
        const o = islets[k];
        const r = o.r * (0.72 + 0.28 * fbm(x / 23 + k * 9.1, z / 23 - k * 4.7, 2));
        const mi = r - Math.hypot(x - o.x, z - o.z);
        if (mi > m) {
          m = mi;
          isle[i] = k + 1;
        }
      }
      if (isle[i]) cliffF[i] = 0.5;
      else {
        // cliffs north and west, shores south and east: the range meets a wall of air, the warm
        // side comes down to sand
        const bias =
          0.6 * smooth(0.15, 0.75, -z / R) -
          0.6 * smooth(0.2, 0.8, z / R) +
          0.45 * smooth(0.15, 0.75, -x / R) -
          0.3 * smooth(0.2, 0.8, x / R);
        cliffF[i] = smooth(-0.25, 0.45, fbm(cx * 0.7 + 61.3, cz * 0.7 - 9.8, 2) + bias);
      }
      inside[i] = m > 0 ? 1 : 0;
    }
  }
  const dist = distanceTo(
    inside.map((v) => 1 - v),
    N,
    R,
  );

  // ---- relief: hill country and plains under a range of ridged peaks, the whole falling to the rim -----
  const hf = new Float32Array(size);
  for (let x = -R; x <= R; x++) {
    for (let z = -R; z <= R; z++) {
      const i = at(x, z);
      if (!inside[i]) continue;
      const d = dist[i];
      // the long swell and a short broken detail: without the short one every hillside is one ruled stair
      const detail =
        2.5 * fbm(x / 21 + 5.5, z / 21 + 9.9, 3) + 1.0 * fbm(x / 6.5 - 30.2, z / 6.5 + 14.8, 2);
      if (isle[i]) {
        const lump = 8 * (0.5 + 0.5 * fbm(x / 16 + isle[i] * 3.3, z / 16 - isle[i] * 5.1, 2));
        hf[i] = 3.5 + (lump + detail) * smooth(0, 16, d);
        continue;
      }
      const regional = smooth(-0.1, 0.45, fbm(x / (170 * K) + 7.3, z / (170 * K) - 3.9, 2));
      const hills =
        (6 + 34 * regional) * (0.45 + 0.55 * fbm(x / (64 * K) + 21.9, z / (64 * K) + 13.3, 4));
      const c = fbm(x / (250 * K) + 100.3, z / (250 * K) + 71.1, 3);
      let g = 0;
      for (const l of LAYOUT.massif) {
        const gx = (x - l.x * R) / (l.sx * R);
        const gz = (z - l.z * R) / (l.sz * R);
        g = Math.max(g, l.w * Math.exp(-(gx * gx + gz * gz)));
      }
      const mt = smooth(-0.08, 0.5, 0.75 * c + 1.05 * g - 0.25);
      const rg = ridged(x / (78 * K) + 7.7, z / (78 * K) - 3.1, 4);
      // the range stands on a high floor and the ridges rise from it: no bowl inside it, only crests and the
      // notches between them
      const mount = mt ** 1.3 * 0.46 * R * (0.55 + 0.45 * rg ** 1.4);
      const h = 5 + (1 - mt) * hills + detail + mount;
      const rimH = 3.5 + cliffF[i] * (9 + 0.5 * hills + 22 * smooth(0, 0.5, mt));
      // the cliff's foot wanders: buttresses and recesses, not one turned wall
      const foot =
        (82 - 70 * cliffF[i]) *
        K *
        (0.55 + 0.9 * (0.5 + 0.5 * fbm(x / 23 + 80.1, z / 23 - 12.6, 2)));
      hf[i] = rimH + (h - rimH) * smooth(0, foot, d);
    }
  }

  // ---- the route's ground: a valley with a lake in it, climbing into a gorge through the range -------
  const REACH = Math.round(72 * K);
  const BASIN = 34 * K;
  const FLOOR = 10; // blocks either side of the line that are held to the gorge's own cross-section
  const cap = new Float32Array(size).fill(Infinity);
  const lift = new Float32Array(size).fill(-Infinity);
  const nearest = new Float32Array(size).fill(1e9);
  const wallNoise = makeNoise(seed + 17);
  for (const p of route.pts) {
    const gorge = route.gorge(p.u);
    const v = route.lakeV(p.s);
    const dip = v >= 0 ? LAYOUT.lakeDepth * K * Math.sin(Math.PI * v) : 0;
    const shelve = v >= 0 ? 1 - 0.6 * Math.sin(Math.PI * v) : 1;
    // the gorge's walls steepen and ease along its length, so the cut is not one ruled trench
    const steep = 2 * (0.8 + 0.4 * wallNoise.fbm(p.s / 45 + 3.1, 7.7, 2));
    const power = 1.15 + 0.2 * wallNoise.fbm(p.s / 60 - 5.2, 9.1, 2);
    const ix = Math.round(p.x);
    const iz = Math.round(p.z);
    for (let dx = -REACH; dx <= REACH; dx++)
      for (let dz = -REACH; dz <= REACH; dz++) {
        if (!inGrid(ix + dx, iz + dz)) continue;
        const j = at(ix + dx, iz + dz);
        if (!inside[j] || isle[j]) continue;
        const d = Math.hypot(dx, dz) + 0.5;
        const cut =
          shelve * ((1 - gorge) * (0.32 * d + 0.014 * d * d) + gorge * steep * d ** power);
        // a gorge's wall is not a cut slope: the rock swells and hollows, and gives way in ledges a few blocks deep
        const step = 7 + 3 * fbm((ix + dx) / 60 + 12.5, (iz + dz) / 60 + 3.3, 2);
        const q = (cut - 8) / step;
        const wall =
          cut < 8 || gorge < 0.5
            ? cut
            : 8 +
              step * (Math.floor(q) + Math.min(1, Math.max(0, (q - Math.floor(q) - 0.55) / 0.3)));
        // the floor is not a ruled surface: a short noise breaks the basin's rim into bays
        const rough =
          2.2 *
            fbm((ix + dx) / 17 + 400.3, (iz + dz) / 17 - 400.9, 2) *
            (v >= 0 ? 1 : 0.4 + gorge) +
          gorge * Math.min(cut, 45) * 0.24 * fbm((ix + dx) / 23 - 60.5, (iz + dz) / 23 + 18.2, 3);
        const c = p.y - dip * Math.max(0, 1 - (d / BASIN) ** 2) + wall + rough;
        if (c < hf[j] && c < cap[j]) cap[j] = c;
        // the floor's own width is brought to the cross-section, up as well as down — from the nearest
        // point of the line, so the floor never rises away from it — where the rock alone would leave a pit
        if (gorge >= 1 && d <= FLOOR && d < nearest[j]) {
          nearest[j] = d;
          lift[j] = c;
        }
      }
  }
  for (let i = 0; i < size; i++)
    if (inside[i]) {
      if (lift[i] > -Infinity && hf[i] < lift[i]) hf[i] = lift[i];
      if (cap[i] < hf[i]) hf[i] = cap[i];
    }

  // ---- the keel: rock under the land, a lip at the rim and its full depth under the range -------------
  const hb = blurLand(hf, inside, N, R, Math.round(22 * K), 1);
  const bottom = new Int16Array(size);
  for (let x = -R; x <= R; x++) {
    for (let z = -R; z <= R; z++) {
      const i = at(x, z);
      if (!inside[i]) continue;
      const keel = smooth(0, 26 * K * (isle[i] ? 0.45 : 1), dist[i]);
      // the depth follows ridges, so the underside is roots and gullies and not one turned cone
      const roots = 0.72 + 0.5 * ridged(x / (95 * K) + 11.3, z / (95 * K) - 7.7, 3);
      const lump = (0.62 + 0.36 * fbm(x / (150 * K) + 9.4, z / (150 * K) + 77.7, 3)) * roots;
      const crag = smooth(0.15, 0.6, keel) * 7 * fbm(x / 38 + 3.3, z / 38 - 44.1, 2);
      let b = -(3 + keel * (9 + 1.45 * Math.max(0, hb[i])) * lump) + crag;
      if (!isle[i])
        for (const s of LAYOUT.spires) {
          const q = 1 - Math.hypot(x - s.x * R, z - s.z * R) / (s.r * Math.max(K, 0.5));
          if (q > 0) b -= s.drop * q * q * K;
        }
      bottom[i] = Math.floor(b);
    }
  }

  // ---- water: depressions filled so every column drains, then where the drainage runs -----------------
  const EPS = 1e-3;
  const hfill = new Float32Array(size);
  const seen = new Uint8Array(size);
  const land = [];
  const heap = floodHeap();
  for (let x = -R; x <= R; x++)
    for (let z = -R; z <= R; z++) {
      const i = at(x, z);
      if (!inside[i]) continue;
      land.push(i);
      for (const [dx, dz] of NB)
        if (!inGrid(x + dx, z + dz) || !inside[at(x + dx, z + dz)]) {
          hfill[i] = hf[i];
          seen[i] = 1;
          heap.push(hf[i], i);
          break;
        }
    }
  while (heap.size) {
    const [h, i] = heap.pop();
    const x = xOf(i);
    const z = zOf(i);
    for (const [dx, dz] of NB) {
      if (!inGrid(x + dx, z + dz)) continue;
      const j = at(x + dx, z + dz);
      if (!inside[j] || seen[j]) continue;
      seen[j] = 1;
      // a column lower than the ground it drains through is raised a hair above it, so the
      // filled surface always falls toward the spill
      hfill[j] = hf[j] > h ? hf[j] : h + EPS;
      heap.push(hfill[j], j);
    }
  }
  const jitter = new Float32Array(size);
  for (const i of land) jitter[i] = 0.02 * fbm(xOf(i) / 7 + 300.5, zOf(i) / 7 - 300.5, 2);
  const flow = new Int32Array(size).fill(-1);
  const spill = new Int8Array(size).fill(-1);
  for (const i of land) {
    const x = xOf(i);
    const z = zOf(i);
    let best = -1;
    let slope = 1e-9;
    let out = -1;
    let outDot = -2;
    for (let k = 0; k < 8; k++) {
      const nx = x + NB[k][0];
      const nz = z + NB[k][1];
      if (!inGrid(nx, nz)) continue;
      const j = at(nx, nz);
      if (!inside[j]) {
        const dot = NB[k][0] * x + NB[k][1] * z;
        if (dot > outDot) {
          outDot = dot;
          out = k;
        }
        continue;
      }
      if (isle[j] !== isle[i]) continue;
      const s = (hfill[i] + jitter[i] - hfill[j] - jitter[j]) / (k < 4 ? 1 : Math.SQRT2);
      if (s > slope) {
        slope = s;
        best = j;
      }
    }
    if (best >= 0) flow[i] = best;
    else if (out >= 0) {
      flow[i] = i;
      spill[i] = out;
    }
  }
  const acc = new Float32Array(size);
  for (const i of land) acc[i] = 1;
  for (const i of [...land].sort((a, b) => hfill[b] - hfill[a])) {
    const j = flow[i];
    if (j >= 0 && j !== i) acc[j] += acc[i];
  }

  // ---- rivers: the channel's bed, water level and bank ----------------------------------------------
  const lake = new Uint8Array(size);
  const riverW = new Uint8Array(size);
  const chan = new Float32Array(size).fill(Infinity);
  const water = new Float32Array(size).fill(Infinity);
  const levee = new Float32Array(size).fill(-Infinity);
  const falls = [];
  for (const i of land) {
    if (isle[i] || hfill[i] - hf[i] <= 2.4) continue;
    lake[i] = 1;
    water[i] = hfill[i] - 0.15;
  }
  for (const i of land)
    if (!isle[i] && !lake[i] && acc[i] >= RIVER.start * K * K)
      riverW[i] = 1 + RIVER.classes.filter((c) => acc[i] >= c * K * K).length;

  // One cross-section of a channel at a point: the bed deepest on the line, the water's level,
  // and the level a shore column is lifted to if it lies lower than the water.
  const stamp = (x, z, w, level, lift) => {
    const reach = w + 2;
    for (let dx = -reach; dx <= reach; dx++)
      for (let dz = -reach; dz <= reach; dz++) {
        const dd = Math.hypot(dx, dz);
        if (dd > reach || !inGrid(x + dx, z + dz)) continue;
        const j = at(x + dx, z + dz);
        if (!inside[j] || lake[j]) continue;
        if (dd <= w + 0.5) {
          const t = dd / (w + 0.5);
          const bed = level - RIVER.depth[w - 1] * (1 - 0.7 * t * t);
          if (bed < chan[j]) chan[j] = bed;
          if (level < water[j]) water[j] = level;
        } else if (lift > levee[j]) levee[j] = lift;
      }
  };
  // The channel, the lift of its shore, and the fall where the line leaves the rim.
  const course = (xs, zs, lv, ws) => {
    for (let k = 0; k < xs.length; k++)
      stamp(
        Math.round(xs[k] - 0.5),
        Math.round(zs[k] - 0.5),
        ws[k],
        lv[k],
        lv[k] + RIVER.bank - 0.5,
      );
  };

  // The river on the route: its level falls from the col both ways and never rises, so it runs
  // through the lake's outlet and off both rims. Meandered off the line outside the gorge.
  const P = route.pts;
  const U = route.controlU;
  const widthAt = (u) => (u < U[9] ? (u < U[3] ? 4 : u < U[7] ? 3 : 2) : u < U[12] ? 1 : 2);
  const run = (from, to, step, start) => {
    let lvl = start;
    for (let k = from; step > 0 ? k <= to : k >= to; k += step) {
      lvl = Math.min(lvl - 0.012, P[k].y - RIVER.bank);
      riverLevel[k] = lvl;
    }
  };
  const riverLevel = new Float32Array(P.length).fill(Infinity);
  const kOut = P.findIndex((p) => p.s >= route.lakeFrom);
  const kIn = P.findIndex((p) => p.s >= route.lakeTo) - 1;
  const colLevel = P[route.kCol].y - RIVER.bank;
  riverLevel[route.kCol] = colLevel;
  run(route.kCol - 1, kIn - 1, -1, colLevel);
  run(route.kCol + 1, P.length - 1, 1, colLevel);
  run(kOut + 1, 0, -1, P[kOut].y - RIVER.bank);
  {
    const xs = [];
    const zs = [];
    const lv = [];
    const ws = [];
    P.forEach((p, k) => {
      if (!(riverLevel[k] < Infinity)) return;
      const a = P[Math.min(k + 1, P.length - 1)];
      const b = P[Math.max(k - 1, 0)];
      const tx = a.x - b.x;
      const tz = a.z - b.z;
      const tl = Math.hypot(tx, tz) || 1;
      const w = widthAt(p.u);
      const off =
        (1 - route.gorge(p.u)) * (1 + 0.6 * w) * Math.sin((p.s * 2 * Math.PI) / (34 + 6 * w) + 1.3);
      xs.push(p.x + (-tz / tl) * off);
      zs.push(p.z + (tx / tl) * off);
      lv.push(riverLevel[k]);
      ws.push(w);
    });
    course(xs, zs, lv, ws);
    for (const side of [1, -1]) {
      let k = side > 0 ? P.length - 1 : 0;
      while (k !== route.kCol && !inside[at(Math.round(P[k].x), Math.round(P[k].z))]) k -= side;
      const a = P[k];
      const b = P[k - side];
      falls.push({
        x: Math.round(a.x),
        z: Math.round(a.z),
        fx: a.x - b.x,
        fz: a.z - b.z,
        w: widthAt(a.u),
        top: Math.floor(riverLevel[k]),
        route: true,
      });
    }
  }

  // The tributaries: each traced from its source down the filled surface to a junction, the lake
  // or the rim, then meandered and relaxed into a course, so the grid's diagonals never show.
  const hasUp = new Uint8Array(size);
  for (const i of land) if (riverW[i] && flow[i] >= 0) hasUp[flow[i]] = 1;
  const visited = new Uint8Array(size);
  for (const src of land) {
    if (!riverW[src] || hasUp[src] || visited[src]) continue;
    const path = [];
    let i = src;
    for (;;) {
      if (visited[i] || (path.length && (lake[i] || chan[i] < Infinity))) break;
      visited[i] = 1;
      path.push(i);
      const j = flow[i];
      if (j < 0 || j === i || !riverW[j]) break;
      i = j;
    }
    if (!path.length) continue;
    const n = path.length;
    const xs = new Float64Array(n);
    const zs = new Float64Array(n);
    const lv = new Float64Array(n);
    const ws = new Uint8Array(n);
    for (let k = 0; k < n; k++) {
      xs[k] = xOf(path[k]) + 0.5;
      zs[k] = zOf(path[k]) + 0.5;
      lv[k] = hfill[path[k]] - RIVER.bank;
      ws[k] = riverW[path[k]];
    }
    if (n >= 8) {
      const w = ws[n - 1];
      const lam = 26 + 8 * w;
      const phase = 6.283 * roll(xOf(src), zOf(src), seed + 41);
      const ox = new Float64Array(n);
      const oz = new Float64Array(n);
      for (let k = 1; k < n - 1; k++) {
        const tx = xs[k + 1] - xs[k - 1];
        const tz = zs[k + 1] - zs[k - 1];
        const tl = Math.hypot(tx, tz) || 1;
        const o =
          Math.min(5, 0.8 + 0.9 * w) *
          Math.sin((k * 6.283) / lam + phase) *
          smooth(0, 10, Math.min(k, n - 1 - k));
        ox[k] = (-tz / tl) * o;
        oz[k] = (tx / tl) * o;
      }
      for (let k = 1; k < n - 1; k++) {
        xs[k] += ox[k];
        zs[k] += oz[k];
      }
      for (let pass = 0; pass < 4; pass++)
        for (let k = 1; k < n - 1; k++) {
          xs[k] = (xs[k - 1] + 2 * xs[k] + xs[k + 1]) / 4;
          zs[k] = (zs[k - 1] + 2 * zs[k] + zs[k + 1]) / 4;
        }
    }
    course(xs, zs, lv, ws);
    const end = path[n - 1];
    // only a river of some size leaves a fall: a brook seeps over the lip
    if (spill[end] >= 0 && ws[n - 1] >= 2)
      falls.push({
        x: xOf(end),
        z: zOf(end),
        fx: NB[spill[end]][0],
        fz: NB[spill[end]][1],
        w: ws[n - 1],
        top: Math.floor(lv[n - 1]),
      });
  }
  for (const i of land) {
    if (chan[i] < Infinity) hf[i] = Math.min(hf[i], chan[i]);
    else if (!lake[i] && levee[i] > -Infinity && hf[i] < levee[i]) hf[i] = levee[i];
  }

  // ---- block heights -------------------------------------------------------------------------------
  const heights = new Int16Array(size);
  const waterY = new Int16Array(size).fill(NONE);
  for (const i of land) {
    heights[i] = Math.floor(hf[i]);
    if (water[i] < Infinity) {
      const wy = Math.floor(water[i] - 0.02);
      if (wy > heights[i]) waterY[i] = wy;
    }
  }
  const toWater = distanceTo(
    waterY.map((v) => (v === NONE ? 0 : 1)),
    N,
    R,
  );

  // ---- climate, surface, grass colour, trees --------------------------------------------------------
  const G = Object.fromEntries(Object.entries(GRASS).map(([k, v]) => [k, linear(v)]));
  const rise = new Uint8Array(size);
  const mats = new Uint8Array(size);
  const biomes = new Uint8Array(size);
  const tint = new Float32Array(size * 3);
  const trees = [];
  const stats = {
    columns: land.length,
    isletColumns: 0,
    peak: 0,
    deepest: 0,
    riverCells: [0, 0, 0, 0],
    routeCells: 0,
    lakeCells: 0,
    lakes: 0,
    falls: falls.length,
    trees: [0, 0, 0, 0],
    byBiome: new Array(8).fill(0),
    byMat: new Array(20).fill(0),
  };
  // the snow lies in fields, not along a ruled line: the line wanders a block in thirty
  const snowAt = (x, z, t) =>
    0.36 * R * (0.92 + 0.12 * t) + 0.03 * R * fbm(x / (0.154 * R) + 500, z / (0.154 * R) - 500, 2);
  // above this the grass gives way to bare rock; a ledge of two blocks or more is rock at any height
  const rockAt = (x, z) =>
    0.27 * R * (0.9 + 0.2 * fbm(x / (0.4 * R) + 31.7, z / (0.4 * R) + 8.2, 2));
  const lakeSeen = new Uint8Array(size);
  let peakAt = [0, 0];
  for (const i of land) {
    const x = xOf(i);
    const z = zOf(i);
    const h = heights[i];
    if (isle[i]) stats.isletColumns++;
    if (h > stats.peak) {
      stats.peak = h;
      peakAt = [x, z];
    }
    stats.deepest = Math.min(stats.deepest, bottom[i]);
    if (riverW[i]) stats.riverCells[riverW[i] - 1]++;
    if (chan[i] < Infinity) stats.routeCells++;
    if (lake[i] && !lakeSeen[i]) {
      stats.lakes++;
      const queue = [i];
      lakeSeen[i] = 1;
      while (queue.length) {
        const q = queue.pop();
        stats.lakeCells++;
        const qx = xOf(q);
        const qz = zOf(q);
        for (const [dx, dz] of NB) {
          if (!inGrid(qx + dx, qz + dz)) continue;
          const j = at(qx + dx, qz + dz);
          if (lake[j] && !lakeSeen[j]) {
            lakeSeen[j] = 1;
            queue.push(j);
          }
        }
      }
    }

    let steep = 0;
    for (let k = 0; k < 4; k++) {
      if (!inGrid(x + NB[k][0], z + NB[k][1])) continue;
      const j = at(x + NB[k][0], z + NB[k][1]);
      if (!inside[j]) continue;
      steep = Math.max(steep, h - Math.max(heights[j], waterY[j]));
    }
    rise[i] = steep;

    const wet = waterY[i] !== NONE;
    const temp = Math.min(
      1,
      Math.max(0, 0.5 + 0.75 * (z / R) + 0.5 * fbm(x / (240 * K) + 61, z / (240 * K) - 17, 3)),
    );
    const snow = snowAt(x, z, temp);
    const humid = Math.min(
      1,
      Math.max(
        0,
        0.5 +
          0.9 * fbm(x / (200 * K) - 44, z / (200 * K) + 28.5, 3) +
          (toWater[i] < 18 ? 0.35 : 0) -
          0.45 * smooth(snow - 30, snow, h),
      ),
    );
    let colour = mix3(G.meadow, G.forest, smooth(0.42, 0.72, humid));
    colour = mix3(colour, G.taiga, 1 - smooth(0.2, 0.4, temp));
    colour = mix3(colour, G.dry, smooth(0.62, 0.84, temp) * (1 - smooth(0.3, 0.5, humid)));
    colour = mix3(colour, G.cold, smooth(snow - 24, snow - 8, h));
    const grain = 0.96 + 0.08 * roll(x, z, seed + 3);
    tint[i * 3] = colour[0] * grain;
    tint[i * 3 + 1] = colour[1] * grain;
    tint[i * 3 + 2] = colour[2] * grain;

    const cherry = fbm(x / (150 * K) + 900.3, z / (150 * K) + 300.7, 2);
    let biome = BIOME.MEADOW;
    if (h >= snow - 6) biome = BIOME.SNOW;
    else if (temp < 0.34) biome = BIOME.TAIGA;
    else if (temp > 0.7 && humid < 0.36) biome = BIOME.DRY;
    else if (cherry > 0.42 && temp > 0.45) biome = BIOME.CHERRY;
    else if (humid > 0.62)
      biome = fbm(x / (150 * K) + 700, z / (150 * K) + 11, 2) > 0.08 ? BIOME.BIRCH : BIOME.FOREST;

    let mat = MAT.grass;
    const rollBed = roll(x, z, seed + 5);
    const rock = rollBed < 0.6 ? MAT.stone : rollBed < 0.82 ? MAT.andesite : MAT.gravel;
    if (wet)
      mat =
        h > 30 ? (rollBed < 0.6 ? MAT.stone : MAT.gravel) : rollBed < 0.55 ? MAT.sand : MAT.gravel;
    else if (h >= snow) mat = steep >= 3 ? MAT.snowy_stone : MAT.snow;
    else if (h >= rockAt(x, z) || steep >= 2) mat = rock;
    else if (steep === 1 && h >= rockAt(x, z) - 14 && rollBed < 0.6) mat = MAT.stone;
    else if (dist[i] < 5 + 5 * roll(x, 0, seed + 9) && h <= 8 && cliffF[i] < 0.5)
      mat = rollBed < 0.8 ? MAT.sand : MAT.gravel;
    else if (dist[i] < 3 && cliffF[i] > 0.5) mat = MAT.stone;
    if (mat !== MAT.grass && biome !== BIOME.SNOW) biome = BIOME.ROCK;
    mats[i] = mat;
    biomes[i] = biome;
    stats.byBiome[biome]++;
    stats.byMat[mat]++;

    if (mat !== MAT.grass || steep > 1 || h > 0.25 * R || dist[i] < 4 || toWater[i] <= 2) continue;
    const forest = FOREST[biome];
    const grove =
      biome === BIOME.FOREST || biome === BIOME.BIRCH || biome === BIOME.TAIGA
        ? 0.35 + 1.3 * smooth(-0.22, 0.28, fbm(x / 46 + 77.7, z / 46 - 33.1, 2))
        : 1;
    // a crest of the hash gives none touching and none in rows — one tree in nine columns at
    // most — and a second roll thins the crests to the biome's density
    if (roll(x, z, seed + 31) >= Math.min(1, 9 * forest.p * grove)) continue;
    const chance = roll(x, z, seed + 1);
    let crest = true;
    for (const [dx, dz] of NB)
      if (roll(x + dx, z + dz, seed + 1) > chance) {
        crest = false;
        break;
      }
    if (!crest) continue;
    const pick = roll(x, z, seed + 21);
    let kind = TREE_KINDS.length - 1;
    let sum = 0;
    for (let k = 0; k < TREE_KINDS.length; k++) {
      sum += forest.kinds[k];
      if (pick < sum) {
        kind = k;
        break;
      }
    }
    const spec = TREE[TREE_KINDS[kind]];
    trees.push(x, z, h, kind, roll(x, z, seed + 23) < 0.35 ? spec.tall : spec.t);
    stats.trees[kind]++;
  }

  const depth = new Int16Array(size);
  for (const i of land) depth[i] = heights[i] - bottom[i];
  const round = (v) => Math.round(v);
  const inGridR = (x, z) => inGrid(round(x), round(z));

  // The surface a camera clears at a point: the ground, the water over it, or nothing over the void.
  const groundAt = (x, z) => {
    if (!inGridR(x, z)) return -1e3;
    const i = at(round(x), round(z));
    return inside[i] ? Math.max(heights[i], waterY[i]) : -1e3;
  };
  const rimAt = (deg) => {
    const a = (deg * Math.PI) / 180;
    let r = 0;
    for (let q = 0; q <= R; q += 0.5) {
      if (
        !inGridR(Math.sin(a) * q, Math.cos(a) * q) ||
        !inside[at(round(Math.sin(a) * q), round(Math.cos(a) * q))]
      )
        break;
      r = q;
    }
    return r;
  };

  return {
    scale: S,
    seed,
    N,
    heights,
    bottom,
    depth,
    waterY,
    riverW,
    lake,
    mats,
    biomes,
    tint,
    inside,
    isle,
    dist,
    cliffF,
    acc,
    flow,
    trees: new Float64Array(trees),
    falls,
    route,
    at,
    heightAt: (x, z) => (inGridR(x, z) ? heights[at(round(x), round(z))] : -1e3),
    matAt: (x, z) => (inGridR(x, z) ? mats[at(round(x), round(z))] : 0),
    biomeAt: (x, z) => (inGridR(x, z) ? biomes[at(round(x), round(z))] : 0),
    groundAt,
    rimAt,
    xOf,
    zOf,
    landmarks: [
      { name: "peak", x: peakAt[0], z: peakAt[1], kind: "peak" },
      ...falls.map((f, k) => ({ name: `fall-${k + 1}`, x: f.x, z: f.z, kind: "fall" })),
    ],
    stats,
  };
}
