// Slot 10 · AlphaFold, 2024.10 — the protein's chain that folds by itself (stage4/T6.1).
//
// One open tube strung as the chain, authored in the station's frame (systems/camera.js):
// x across the picture, y up it, z toward the camera, the origin at the bundle's centre; a length is
// in pixels of the film at the station's depth. The tube is a real swept section — a ring strip
// round a Catmull-Rom centreline, a 10 px radius at 1080P (20 px diameter, the original's ≈9 px at
// 480P ×2.25) — with a lit matte surface and the key from above-left, not a flat line mesh.
//
// The verb is *fold*. On the window's first frame the chain stands wide as one unfolded serpentine
// in the mid band; through the hold it contracts by itself in one continuous motion into the folded
// bundle; the two free ends trail the bundle's lower left. There is no intermediate anchor that
// re-parameterises the fold: every frame's geometry is the same A→C blend of the window's instant,
// so the bbox only contracts — it does not knot and stand up again. The bundle turns slowly only
// after it has formed. At the leave the bundle releases and drops out lower-left as a stretched
// smear, then dark — no fade, no wipe, no per-window visibility toggle, no focus-out. Every state
// is a function of the frame's time alone.
import { PIXEL } from "/film/systems/camera.js";
import { FILM, NODES } from "/film/timing.js";
import { PALETTE } from "/film/systems/tokens.js";

const N = 840; // rings along the chain — ~20 rings a loop, so the fold reads as curved tube, not chords
const SIDES = 12; // vertices to a ring of the tube
const RADIUS = 10; // screen px at 1080P: the tube's radius (20 px diameter, the original's ≈20.3)

// The node's own window, frames since the arrival pulse: f0 − arrive … f1 − arrive. The mount
// skips a device whose outer object is hidden before `play` runs, and a seek jumps straight to the
// target frame, so the outer object stays visible for the whole composition; the window gate lives
// on the inner body group instead (the racks/panel pattern).
const NODE = NODES.find((node) => node.id === "s10");
const WINDOW_IN = NODE.f0 - NODE.change.arrive;
const WINDOW_OUT = NODE.f1 - NODE.change.arrive;

// Fold anchors in local frames k = f − 976 (the window's own clock). The zigzag stands on k0; the
// arrival pulse is k16; the fold runs through nearly the whole window and reads as a bundle at k112,
// the way the original's chain folds by itself from 31.0 s to its release, not in the first third;
// the hold lasts to the leave; the leave opens with 18 frames (0.6 s) left to the window's end,
// gone at f1120 rather than before it.
const K_ARRIVE = 16;
const K_BUNDLE = 112;
const K_LEAVE_FOR = 18;
// k = since + K_ARRIVE, so the window's last frame is k = WINDOW_OUT + K_ARRIVE; the leave opens
// K_LEAVE_FOR frames before it and finishes at the window's end, not earlier.
const K_LEAVE = WINDOW_OUT + K_ARRIVE - K_LEAVE_FOR;
const K_HOLD_END = K_LEAVE;

const clamp = (v) => Math.min(Math.max(v, 0), 1);
const within = (p) => {
  const q = clamp(p);
  return q * q * (3 - 2 * q);
};
const between = (s, from, to) => clamp((s - from) / (to - from));

// Moving-average corner cutting: eases the control polygon before the spline resample so no sharp
// chord-to-chord corner survives into the tube axis. Endpoints are held.
function avgPass(pts, iters) {
  let out = pts;
  for (let k = 0; k < iters; k++) {
    const next = [out[0]];
    for (let i = 1; i < out.length - 1; i++) {
      next.push([
        0.25 * out[i - 1][0] + 0.5 * out[i][0] + 0.25 * out[i + 1][0],
        0.25 * out[i - 1][1] + 0.5 * out[i][1] + 0.25 * out[i + 1][1],
        0.25 * out[i - 1][2] + 0.5 * out[i][2] + 0.25 * out[i + 1][2],
      ]);
    }
    next.push(out[out.length - 1]);
    out = next;
  }
  return out;
}

// Seeded layout: the jitter and weave are a closed form of the seed, never a clock read.
let seed = 2024;
const lcg = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// The unfolded strand: one continuous serpentine top to lower-left, a single tube the eye follows
// end to end, crossing the mid band wide. Runs alternate sides on a smooth S; the rounded corners
// connect the runs so no strip reads detached.
const A_CTRL = [
  [360, 600, 10],
  [-360, 380, -10],
  [360, 160, 10],
  [-360, -60, -10],
  [330, -300, 10],
  [-330, -620, -10],
];

// Catmull-Rom through the controls, resampled to n rings by arc length: rounded corners, one line.
function resample(ctrl, n) {
  const ext = [ctrl[0], ...ctrl, ctrl[ctrl.length - 1]];
  const sampled = [];
  const SUB = 12;
  for (let i = 0; i < ctrl.length - 1; i++) {
    const p0 = ext[i];
    const p1 = ext[i + 1];
    const p2 = ext[i + 2];
    const p3 = ext[i + 3];
    for (let s = 0; s < SUB; s++) {
      const t = s / SUB;
      const t2 = t * t;
      const t3 = t2 * t;
      const q = [0, 1, 2].map(
        (c) =>
          0.5 *
          (2 * p1[c] +
            (-p0[c] + p2[c]) * t +
            (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 +
            (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t3),
      );
      sampled.push(q);
    }
  }
  sampled.push(ctrl[ctrl.length - 1]);
  const segs = [];
  let total = 0;
  for (let i = 0; i < sampled.length - 1; i++) {
    const l = Math.hypot(
      sampled[i + 1][0] - sampled[i][0],
      sampled[i + 1][1] - sampled[i][1],
      sampled[i + 1][2] - sampled[i][2],
    );
    segs.push(l);
    total += l;
  }
  const out = [];
  for (let k = 0; k < n; k++) {
    const d = (total * k) / (n - 1);
    let acc = 0;
    let i = 0;
    while (i < segs.length - 1 && acc + segs[i] < d) {
      acc += segs[i];
      i++;
    }
    const u = segs[i] === 0 ? 0 : (d - acc) / segs[i];
    out.push([
      sampled[i][0] + (sampled[i + 1][0] - sampled[i][0]) * u,
      sampled[i][1] + (sampled[i + 1][1] - sampled[i][1]) * u,
      sampled[i][2] + (sampled[i + 1][2] - sampled[i][2]) * u,
    ]);
  }
  return out;
}

// Lengthwise ramp: the body is blue (`water`) lightening to cyan (`sky`) toward one end; the two
// free ends carry the warm and green tips (`amber`, `leaf`) the original shows. Stops are fractions
// of the strand's length, top end → lower-left end. Hex strings here; the THREE.Colours are built
// inside the factory, where THREE is in scope.
const RAMP = [
  [0, PALETTE.amber],
  [0.012, "#6E9BC4"], // the amber end is a tip, not a ribbon: 1.2 % of the strand, as the original
  [0.86, "#6E9BC4"],
  [0.975, "#7398B7"], // water tinted 35 % toward sky; never a pale strand
  [0.99, PALETTE.leaf],
  [1, PALETTE.leaf],
];

// The folded bundle: one strand packed as a dense scribble knot in a loose box, its two free ends
// trailed off the bundle's lower left. The fold is a single A→C blend; no B anchor. Rings run
// top→bottom, matching the zigzag's order, so every fold chord stays inside the contracted
// footprint instead of swapping ends through the centre.
function buildAnchors() {
  const zig = resample(A_CTRL, N);
  const A = zig.map((p) => [
    p[0] + (lcg() - 0.5) * 24,
    p[1] + (lcg() - 0.5) * 24,
    p[2] + (lcg() - 0.5) * 40,
  ]);

  // The folded bundle: an irregular crumple of overlapping curls, not a corrugated sheet. Seeded
  // loop centers scatter through the box; each loop winds a different-radius curl, so the strand
  // crosses its own loops at many angles. The last few loops are tight short curls in the lower
  // third. A moving-average pass rounds the control polygon before the Catmull resample so the
  // tube axis carries no sharp chord-to-chord corner. Both free ends trail off the lower left.
  const BW = 300; // local px: box half-width
  const BH = 340; // local px: box half-height
  const BZ = 60; // local px: box depth
  const TW = 0.555 * FILM.width; // target bundle width: the tube's own 22 px makes the measured bbox 66 %W, the reference's 65.8
  const TH = 0.52 * FILM.height; // target bundle height, station px
  const LOOPS = 42;
  const PER = 12; // control points per loop
  const raw = [];
  let prev = null;
  for (let l = 0; l < LOOPS; l++) {
    const lower = l >= LOOPS - 6; // tight curls in the lower third
    const broad = lcg() < 0.16; // a few wide loops against the tight ones
    const cx = (lcg() * 2 - 1) * BW * 0.9;
    const cy = lower ? -BH * 0.45 - lcg() * BH * 0.4 : (lcg() * 2 - 1) * BH * 0.85;
    const base = lower ? 0.22 + 0.3 * lcg() : broad ? 0.9 + 0.25 * lcg() : 0.25 + 0.55 * lcg();
    // One tweak over pass 5: shrink every loop to 0.52–0.74 of its pass-5 radius; the centre
    // spread stays wide so the curls still fill the box, and the tighter radius is what lifts the
    // crossings toward the original's lace without thickening the strand.
    const shrink = 0.52 + 0.22 * lcg();
    const r = base * 95 * shrink;
    const turns = 0.75 + lcg() * 0.55;
    const startA = prev === null ? lcg() * Math.PI * 2 : Math.atan2(prev.y - cy, prev.x - cx);
    for (let j = 0; j < PER; j++) {
      const u = PER === 1 ? 0 : j / (PER - 1);
      const a = startA + u * turns * Math.PI * 2;
      const rr = r * (0.8 + 0.4 * lcg());
      raw.push([
        cx + rr * Math.cos(a) + (lcg() - 0.5) * 12,
        cy + rr * Math.sin(a) + (lcg() - 0.5) * 12,
        (lcg() - 0.5) * BZ * 2,
      ]);
    }
    prev = {
      x: cx + r * Math.cos(startA + turns * Math.PI * 2),
      y: cy + r * Math.sin(startA + turns * Math.PI * 2),
    };
  }
  const resampled = avgPass(resample(avgPass(raw, 5), N), 12);
  // Normalise the projected curve onto the target box: one scale + translate per axis restores the
  // footprint after corner removal, without changing the loop count or the crossing count.
  let x0 = Infinity;
  let x1 = -Infinity;
  let y0 = Infinity;
  let y1 = -Infinity;
  for (const p of resampled) {
    x0 = Math.min(x0, p[0]);
    x1 = Math.max(x1, p[0]);
    y0 = Math.min(y0, p[1]);
    y1 = Math.max(y1, p[1]);
  }
  const nsx = TW / (x1 - x0);
  const nsy = TH / (y1 - y0);
  const ncx = (x0 + x1) / 2;
  const ncy = (y0 + y1) / 2;
  const smooth = resampled.map((p) => [(p[0] - ncx) * nsx, (p[1] - ncy) * nsy, p[2]]);
  const C = smooth.map((p, i) => {
    const endF = Math.max(within((16 - i) / 16), within((16 - (N - 1 - i)) / 16));
    // The amber/leaf ends tuck into the pile near the bundle's lower edge: the anchor sits inside
    // the normalized box, so the tips read as the strand's last bit, not a trailing ribbon.
    return [p[0] + (-160 - p[0]) * endF, p[1] + (-280 - p[1]) * endF, p[2] + (-10 - p[2]) * endF];
  });

  return { A, C };
}

export function makeChain(THREE) {
  const px = (n) => n * PIXEL;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const { A, C } = buildAnchors();
  const object = new THREE.Group();
  // The outer object is the device's placed frame: it stays visible for the whole composition, so
  // the mount's stand loop does not skip the device before `play` runs on a seek. The window gate
  // and the leave drop live on the inner body group instead.
  object.visible = true;
  const body = new THREE.Group();
  object.add(body);

  // One tube mesh: a ring strip round the centreline. The vertex shader pulls every ring out to
  // `radius` px round its centre on screen (the film's curve-tube model), wherever the camera stands;
  // the fragment shades the lit solid's key/fill law over the lengthwise ramp.
  const geo = new THREE.BufferGeometry();
  const count = N * SIDES;
  const position = new Float32Array(count * 3);
  const centre = new Float32Array(count * 3);
  const normal = new Float32Array(count * 3);
  const shade = new Float32Array(count * 3);
  geo.setAttribute("position", new THREE.BufferAttribute(position, 3));
  geo.setAttribute("centre", new THREE.BufferAttribute(centre, 3));
  geo.setAttribute("normal", new THREE.BufferAttribute(normal, 3));
  geo.setAttribute("shade", new THREE.BufferAttribute(shade, 3));
  const index = [];
  for (let i = 0; i < N - 1; i++) {
    for (let j = 0; j < SIDES; j++) {
      const a = i * SIDES + j;
      const b = i * SIDES + ((j + 1) % SIDES);
      const c = (i + 1) * SIDES + j;
      const d = (i + 1) * SIDES + ((j + 1) % SIDES);
      index.push(a, c, b, b, c, d);
    }
  }
  geo.setIndex(index);

  const mat = new THREE.ShaderMaterial({
    transparent: true,
    uniforms: {
      radius: { value: RADIUS },
      frame: { value: [FILM.width, FILM.height] },
      opacity: { value: 1 },
    },
    vertexShader: `
      attribute vec3 centre;
      attribute vec3 shade;
      uniform float radius;
      uniform vec2 frame;
      varying vec3 vNormal;
      varying vec3 vShade;
      void main() {
        vec4 c = projectionMatrix * modelViewMatrix * vec4(centre, 1.0);
        vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        vec2 toPx = 0.5 * frame;
        vec2 dir = normalize((p.xy / p.w - c.xy / c.w) * toPx);
        c.xy += dir * radius / toPx * c.w;
        vNormal = normalMatrix * normal;
        vShade = shade;
        gl_Position = c;
      }`,
    fragmentShader: `
      uniform float opacity;
      varying vec3 vNormal;
      varying vec3 vShade;
      // The lit solid's law (systems/materials.js): key from above-left, a third of it from the
      // right, no rim, no specular gloss.
      const vec3 KEY = vec3(-0.447, 0.744, 0.496);
      const vec3 FILL = vec3(0.937, 0.141, 0.328);
      void main() {
        vec3 n = normalize(vNormal);
        float tone = 0.85 + 0.5 * max(dot(n, KEY), 0.0) + max(dot(n, FILL), 0.0) / 3.0;
        gl_FragColor = vec4(vShade * tone, opacity);
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  body.add(mesh);

  // Current chain centres in station px, reused every frame.
  const P = Array.from({ length: N }, () => V(0, 0, 0));
  const T = Array.from({ length: N }, () => V(0, 0, 0));
  const Nrm = Array.from({ length: N }, () => V(0, 0, 0));
  const Bin = Array.from({ length: N }, () => V(0, 0, 0));
  const refY = V(0, 1, 0);
  const refX = V(1, 0, 0);
  const col = new THREE.Color();
  const rampColors = RAMP.map(([t, hex]) => [t, new THREE.Color(hex)]);
  const rampAt = (t, out) => {
    for (let s = 0; s < rampColors.length - 1; s++) {
      const [t0, c0] = rampColors[s];
      const [t1, c1] = rampColors[s + 1];
      if (t <= t1) {
        const u = (t - t0) / (t1 - t0);
        return out.copy(c0).lerp(c1, clamp(u));
      }
    }
    return out.copy(rampColors[rampColors.length - 1][1]);
  };

  // The ramp is fixed by ring index; it is filled once, not per frame.
  for (let i = 0; i < N; i++) {
    rampAt(i / (N - 1), col);
    for (let j = 0; j < SIDES; j++) {
      const o = i * SIDES + j;
      shade[o * 3] = col.r;
      shade[o * 3 + 1] = col.g;
      shade[o * 3 + 2] = col.b;
    }
  }

  // The chain's centres at frame k, in local station px. One continuous contraction A→C; the
  // mid-fold is a point along the same blend, not a second anchor. Exposed for measurement.
  function pointsAt(k) {
    const g = within(between(k, K_ARRIVE, K_BUNDLE));
    for (let i = 0; i < N; i++) {
      P[i].set(
        A[i][0] + (C[i][0] - A[i][0]) * g,
        A[i][1] + (C[i][1] - A[i][1]) * g,
        A[i][2] + (C[i][2] - A[i][2]) * g,
      );
    }
    return P;
  }

  function fillTube() {
    const pos = geo.attributes.position.array;
    const cen = geo.attributes.centre.array;
    const nrm = geo.attributes.normal.array;
    for (let i = 0; i < N; i++) {
      const cx = px(P[i].x);
      const cy = px(P[i].y);
      const cz = px(P[i].z);
      for (let j = 0; j < SIDES; j++) {
        const o = i * SIDES + j;
        const th = (j / SIDES) * Math.PI * 2;
        const off = Nrm[i]
          .clone()
          .multiplyScalar(Math.cos(th))
          .addScaledVector(Bin[i], Math.sin(th));
        pos[o * 3] = cx + off.x * PIXEL;
        pos[o * 3 + 1] = cy + off.y * PIXEL;
        pos[o * 3 + 2] = cz + off.z * PIXEL;
        cen[o * 3] = cx;
        cen[o * 3 + 1] = cy;
        cen[o * 3 + 2] = cz;
        nrm[o * 3] = off.x;
        nrm[o * 3 + 1] = off.y;
        nrm[o * 3 + 2] = off.z;
      }
    }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.centre.needsUpdate = true;
    geo.attributes.normal.needsUpdate = true;
  }

  function play(since, ride) {
    // The window gate lives on the inner body: outside f0..f1 the body does not draw, while the
    // outer object stays visible so the mount keeps the device mounted through a seek.
    body.visible = since >= WINDOW_IN && since < WINDOW_OUT;
    if (!body.visible) return;

    // The film clock calls play(since) with the frames since the arrival pulse; the probe's
    // window-local frame k is since plus the arrival offset (CHANGE.arrive - node.f0).
    const k = Math.round(since + K_ARRIVE);
    pointsAt(k);

    // Tangents and stable ring frames along the chain.
    for (let i = 0; i < N; i++) {
      const p0 = P[Math.max(0, i - 1)];
      const p1 = P[Math.min(N - 1, i + 1)];
      T[i].subVectors(p1, p0).normalize();
      const ref = Math.abs(T[i].y) > 0.95 ? refX : refY;
      Nrm[i].crossVectors(T[i], ref).normalize();
      Bin[i].crossVectors(T[i], Nrm[i]);
    }

    fillTube();

    // The bundle turns slowly only after it has formed; the station frame itself holds still.
    const turn = between(k, K_BUNDLE, K_HOLD_END) * 0.12;
    body.rotation.y = turn;

    // The leave: the bundle releases and drops out lower-left, stretching into a smear, then dark.
    const leave = within(between(k, K_LEAVE, K_LEAVE + K_LEAVE_FOR));
    body.position.set(px(-260 * leave), px(-1150 * leave), 0);
    // Through the dash the strand rides in with its head off its park, instead of waiting at the
    // off-frame station; ride is zero from the pulse on. The probe passes a number here, so only a
    // real vector rides.
    if (ride && typeof ride.clone === "function") {
      body.position.add(ride.clone().applyQuaternion(object.quaternion.clone().invert()));
    }
    body.scale.set(1, 1 + 1.8 * leave, 1);
    const opacity = 1 - leave;
    mat.uniforms.opacity.value = opacity;
    mesh.visible = opacity > 0.02;
  }

  // Park hidden before the first seek, mirroring the other self-gated devices.
  play(-100);

  // The park: the bundle's centre, the station's origin.
  const park = V(0, 0, 0);
  return { object, park, play, pointsAt, geometry: { N, SIDES, RADIUS } };
}
