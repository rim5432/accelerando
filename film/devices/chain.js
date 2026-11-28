// Slot 10 · AlphaFold, 2024.10 — the protein's chain that folds by itself (stage4/T6.1).
//
// One open emissive tube strung as the chain, authored in the station's frame (systems/camera.js):
// x across the picture, y up it, z toward the camera, the origin at the bundle's centre; a length is
// in pixels of the film at the station's depth. One material (`strand`), one tube radius; the tube
// family's own 2 px core sits inside it (frame.md · Materials 4). The tube is emissive along its
// length and brighter where the curve is steep — a ring's brightness follows its local curvature.
//
// The verb is *fold*. On the window's first frame the chain stands wide as one unfolded serpentine
// in the mid band; through the hold it contracts by itself in one continuous motion into the folded
// bundle; the two free ends trail the bundle's lower left. There is no intermediate anchor that
// re-parameterises the fold: every frame's geometry is the same A→C blend of the window's instant.
// The bundle turns slowly only after it has formed. At the leave the bundle releases and drops out
// lower-left as a stretched smear, then dark — no fade, no wipe, no per-window visibility toggle,
// no focus-out. Every state is a function of the frame's time alone.
import { PIXEL } from "/film/systems/camera.js";
import { FILM } from "/film/timing.js";
import { PALETTE } from "/film/systems/tokens.js";

const N = 97; // rings along the chain
const SIDES = 8; // vertices to a ring
const OUTER = 2.4; // px: the tube's line weight at every framing
const CORE = 1.5; // px: the 2 px core inside the tube

// Fold anchors in local frames k = f − 976 (the window's own clock). The zigzag stands on k0; the
// arrival pulse is k16; the mid-fold reads at k44; the bundle holds from k72; the leave opens k108.
const K_ARRIVE = 16;
const K_BUNDLE = 72;
const K_HOLD_END = 108;
const K_LEAVE = 108;
const K_LEAVE_FOR = 24;

const clamp = (v) => Math.min(Math.max(v, 0), 1);
const within = (p) => {
  const q = clamp(p);
  return q * q * (3 - 2 * q);
};
const between = (s, from, to) => clamp((s - from) / (to - from));

// Seeded layout: the jitter and weave are a closed form of the seed, never a clock read.
let seed = 2024;
const lcg = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// The unfolded strand: one continuous serpentine top to lower-left, a single line the eye follows
// end to end, crossing the mid band wide. Runs alternate sides on a smooth S; the rounded corners
// connect the runs so no strip reads detached.
const A_CTRL = [
  [400, 620, 10],
  [-400, 400, -10],
  [400, 180, 10],
  [-400, -40, -10],
  [360, -300, 10],
  [-340, -760, -10],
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

// The folded bundle: one strand wound as a barrel of overlapping helices around the origin, its two
// free ends trailed off the bundle's lower left. The fold is a single A→C blend; no B anchor.
function buildAnchors() {
  const zig = resample(A_CTRL, N);
  const A = zig.map((p) => [
    p[0] + (lcg() - 0.5) * 24,
    p[1] + (lcg() - 0.5) * 24,
    p[2] + (lcg() - 0.5) * 40,
  ]);

  const C = [];
  const TURNS = 12;
  const R = 360; // local px: coil radius
  const SPREAD = 1640; // local px: full vertical spread of the barrel
  const YOFF = -116; // drop the barrel into the mid-to-lower band
  const TX = 0.18; // tilt the coil off the vertical, so its loops do not project as level rings
  const TZ = -0.12;
  const cX = Math.cos(TX);
  const sX = Math.sin(TX);
  const cZ = Math.cos(TZ);
  const sZ = Math.sin(TZ);
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    const theta = t * TURNS * Math.PI * 2;
    const r = R * (0.68 + 0.32 * Math.sin(i * 0.55 + 1.2));
    let x = r * Math.cos(theta) + 18 * Math.sin(i * 1.7);
    let y = (t - 0.5) * SPREAD + YOFF + 30 * Math.sin(i * 0.8);
    let z = r * Math.sin(theta) * 0.9 + 16 * Math.sin(i * 1.1);
    // Tilt the coil about the station origin; loops slant and overlap instead of stacking level.
    const y1 = y * cX - z * sX;
    const z1 = y * sX + z * cX;
    const x2 = x * cZ - y1 * sZ;
    const y2 = x * sZ + y1 * cZ;
    x = x2;
    y = y2;
    z = z1;
    // The free ends trail off the bundle's lower left, not into its centre.
    const endF = Math.max(within((9 - i) / 9), within((9 - (N - 1 - i)) / 9));
    x += (-300 - x) * endF;
    y += (-620 - y) * endF;
    z += (-10 - z) * endF;
    C.push([x, y, z]);
  }
  // Match the zigzag's ring order top→bottom: the coil was built bottom→top, so reverse it, or
  // each fold chord would swap ends through the centre and the bbox would knot then re-spread.
  C.reverse();

  return { A, C };
}

export function makeChain(THREE) {
  const px = (n) => n * PIXEL;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const { A, C } = buildAnchors();
  const object = new THREE.Group();
  // The body carries the fold's turn and the leave's drop; the outer object keeps the station
  // placement, so the leave offset never wipes it.
  const body = new THREE.Group();
  object.add(body);

  const strand = new THREE.Color(PALETTE.strand);
  const paper = new THREE.Color(PALETTE.core);

  // One tube mesh: a custom ring strip, the shader pulling every ring out to `radius` px round its
  // centre on screen (the film's curve-tube model), wherever the camera stands.
  function tubeMesh(radius, lift, core) {
    const geo = new THREE.BufferGeometry();
    const count = N * SIDES;
    const position = new Float32Array(count * 3);
    const centre = new Float32Array(count * 3);
    const shade = new Float32Array(count * 3);
    geo.setAttribute("position", new THREE.BufferAttribute(position, 3));
    geo.setAttribute("centre", new THREE.BufferAttribute(centre, 3));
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
        radius: { value: radius },
        frame: { value: [FILM.width, FILM.height] },
        opacity: { value: 1 },
      },
      vertexShader: `
        attribute vec3 centre;
        attribute vec3 shade;
        uniform float radius;
        uniform vec2 frame;
        varying vec3 vShade;
        void main() {
          vec4 c = projectionMatrix * modelViewMatrix * vec4(centre, 1.0);
          vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          vec2 toPx = 0.5 * frame;
          vec2 dir = normalize((p.xy / p.w - c.xy / c.w) * toPx);
          c.xy += dir * radius / toPx * c.w;
          vShade = shade;
          gl_Position = c;
        }`,
      fragmentShader: `
        uniform float opacity;
        varying vec3 vShade;
        void main() {
          gl_FragColor = vec4(vShade, opacity);
          #include <colorspace_fragment>
        }`,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.frustumCulled = false;
    body.add(mesh);
    return { mesh, geo, mat, lift, core };
  }

  const outer = tubeMesh(OUTER, 0, false);
  const inner = tubeMesh(CORE, 0.15, true);

  // Current chain centres in station px, reused every frame.
  const P = Array.from({ length: N }, () => V(0, 0, 0));
  const T = Array.from({ length: N }, () => V(0, 0, 0));
  const Nrm = Array.from({ length: N }, () => V(0, 0, 0));
  const Bin = Array.from({ length: N }, () => V(0, 0, 0));
  const refY = V(0, 1, 0);
  const refX = V(1, 0, 0);
  const col = new THREE.Color();

  // The chain's centres at frame k, in local station px. One continuous contraction A→C; the
  // mid-fold (k44) is a point along the same blend, not a second anchor. Exposed for measurement.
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

  function fillTube(tube, curvature) {
    const pos = tube.geo.attributes.position.array;
    const cen = tube.geo.attributes.centre.array;
    const sha = tube.geo.attributes.shade.array;
    const coreCol = strand.clone().lerp(paper, 0.6);
    for (let i = 0; i < N; i++) {
      const base = 0.55 + 0.45 * curvature[i] + tube.lift;
      col.copy(tube.core ? coreCol : strand).multiplyScalar(base);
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
        sha[o * 3] = col.r;
        sha[o * 3 + 1] = col.g;
        sha[o * 3 + 2] = col.b;
      }
    }
    tube.geo.attributes.position.needsUpdate = true;
    tube.geo.attributes.centre.needsUpdate = true;
    tube.geo.attributes.shade.needsUpdate = true;
  }

  function play(since) {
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

    // Curvature: the turn between neighbouring tangents, normalized over the chain, so the steep
    // bends read brighter along the emissive length.
    const curvature = new Array(N).fill(0);
    let max = 1e-6;
    for (let i = 1; i < N; i++) {
      curvature[i] = T[i].distanceTo(T[i - 1]);
      if (curvature[i] > max) max = curvature[i];
    }
    for (let i = 0; i < N; i++) curvature[i] /= max;

    fillTube(outer, curvature);
    fillTube(inner, curvature);

    // The bundle turns slowly only after it has formed; the station frame itself holds still.
    const turn = between(k, K_BUNDLE, K_HOLD_END) * 0.12;
    body.rotation.y = turn;

    // The leave: the bundle releases and drops out lower-left, stretching into a smear, then dark.
    const leave = within(between(k, K_LEAVE, K_LEAVE + K_LEAVE_FOR));
    body.position.set(px(-430 * leave), px(-620 * leave), 0);
    body.scale.set(1, 1 + 1.8 * leave, 1);
    const opacity = 1 - leave;
    outer.mat.uniforms.opacity.value = opacity;
    inner.mat.uniforms.opacity.value = opacity;
    outer.mesh.visible = opacity > 0.02;
    inner.mesh.visible = opacity > 0.02;
  }

  // The park: the bundle's centre, the station's origin.
  const park = V(0, 0, 0);
  return { object, park, play, pointsAt, geometry: { N, SIDES, OUTER, CORE } };
}
