// Slot 10 · AlphaFold, 2024.10 — the protein's chain that folds by itself (stage4/T6.1).
//
// One open emissive tube strung as the chain, authored in the station's frame (systems/camera.js):
// x across the picture, y up it, z toward the camera, the origin at the bundle's centre; a length is
// in pixels of the film at the station's depth. One material (`strand`), one tube radius; the tube
// family's own 2 px core sits inside it (frame.md · Materials 4). The tube is emissive along its
// length and brighter where the curve is steep — a ring's brightness follows its local curvature.
//
// The verb is *fold*. On the window's first frame the chain stands wide as an unfolded zigzag;
// through the hold it contracts by itself through the mid-fold into a folded bundle; the two free
// ends trail the bundle's lower left. The bundle turns slowly while it folds. At the leave the
// bundle releases and drops out lower-left as a stretched smear, then dark — no fade, no wipe, no
// per-window visibility toggle, no focus-out. Every state is a function of the frame's time alone.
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
const K_MID = 44;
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

// The unfolded zigzag: a wide serpentine across the mid band, its free end at the lower left.
const A_CTRL = [
  [400, 360, 20],
  [-400, 190, -20],
  [400, 20, 20],
  [-400, -150, -20],
  [360, -320, 20],
  [-280, -420, -20],
];

function resample(ctrl, n) {
  const segs = [];
  let total = 0;
  for (let i = 0; i < ctrl.length - 1; i++) {
    const dx = ctrl[i + 1][0] - ctrl[i][0];
    const dy = ctrl[i + 1][1] - ctrl[i][1];
    const dz = ctrl[i + 1][2] - ctrl[i][2];
    const l = Math.hypot(dx, dy, dz);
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
      ctrl[i][0] + (ctrl[i + 1][0] - ctrl[i][0]) * u,
      ctrl[i][1] + (ctrl[i + 1][1] - ctrl[i][1]) * u,
      ctrl[i][2] + (ctrl[i + 1][2] - ctrl[i][2]) * u,
    ]);
  }
  return out;
}

// The folded bundle: a tight barrel of helical weave around the origin, its two free ends trailed to
// the lower left. The mid-fold sits between the two, pulled halfway in.
function buildAnchors() {
  const zig = resample(A_CTRL, N);
  const A = zig.map((p) => [
    p[0] + (lcg() - 0.5) * 32,
    p[1] + (lcg() - 0.5) * 32,
    p[2] + (lcg() - 0.5) * 60,
  ]);

  const C = [];
  const TURNS = 7;
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    const theta = t * TURNS * Math.PI * 2;
    const r = 120 * (0.85 + 0.15 * Math.sin(i * 0.7));
    let x = r * Math.cos(theta) + (lcg() - 0.5) * 32;
    let y = (t - 0.5) * 520 + 18 * Math.sin(i * 0.9);
    let z = r * Math.sin(theta) * 0.8 + (lcg() - 0.5) * 32;
    // The free ends trail off the bundle's lower left, not into its centre.
    const endF = Math.max(within((9 - i) / 9), within((9 - (N - 1 - i)) / 9));
    x += (-210 - x) * endF;
    y += (-300 - y) * endF;
    z += (-10 - z) * endF;
    C.push([x, y, z]);
  }

  const B = A.map((a, i) => [
    a[0] * 0.6 + C[i][0] * 0.4,
    a[1] * 0.6 + C[i][1] * 0.4,
    a[2] * 0.6 + C[i][2] * 0.4,
  ]);
  return { A, B, C };
}

export function makeChain(THREE) {
  const px = (n) => n * PIXEL;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const { A, B, C } = buildAnchors();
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

  // The chain's centres at frame k, in local station px. Exposed for the module-side measurement.
  function pointsAt(k) {
    const f1 = between(k, K_ARRIVE, K_MID);
    const f2 = between(k, K_MID, K_BUNDLE);
    for (let i = 0; i < N; i++) {
      let a;
      let b;
      if (k < K_MID) {
        a = A[i];
        b = B[i];
      } else {
        a = B[i];
        b = C[i];
      }
      const g = k < K_MID ? within(f1) : within(f2);
      P[i].set(a[0] + (b[0] - a[0]) * g, a[1] + (b[1] - a[1]) * g, a[2] + (b[2] - a[2]) * g);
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

  function play(since, tLocal) {
    const k = Math.round(tLocal * FILM.fps);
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

    // The bundle turns slowly while it folds; the station frame itself holds still.
    const turn = between(k, K_MID, K_HOLD_END) * 0.18;
    body.rotation.y = turn;

    // The leave: the bundle releases and drops out lower-left, stretching into a smear, then dark.
    const leave = within(between(k, K_LEAVE, K_LEAVE + K_LEAVE_FOR));
    body.position.set(px(-320 * leave), px(-620 * leave), 0);
    body.scale.set(1, 1 + 1.8 * leave, 1);
    const opacity = 1 - leave;
    outer.mat.uniforms.opacity.value = opacity;
    inner.mat.uniforms.opacity.value = opacity;
    outer.mesh.visible = opacity > 0.02;
    inner.mesh.visible = opacity > 0.02;

    void since;
  }

  // The park: the bundle's centre, the station's origin.
  const park = V(0, 0, 0);
  return { object, park, play, pointsAt, geometry: { N, SIDES, OUTER, CORE } };
}
