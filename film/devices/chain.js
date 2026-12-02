// Stage 4 · slot 10 · AlphaFold, 2024.10: the chain that folds by itself (stage4/T6.1). Clauses:
// stage4/A31–A34. Authored in the station's frame (`systems/camera.js`), the origin at the bundle's
// centre; a length is in film px at the station's depth. Every state is a function of the frame's
// time alone.
import { PIXEL } from "/film/systems/camera.js";
import { FILM, NODES } from "/film/timing.js";
import { PALETTE } from "/film/systems/tokens.js";
import { S10_TRACE } from "/film/devices/chain-trace.js";

const N = 840; // rings along the chain — ~20 rings a loop, so the fold reads as curved tube, not chords
const SIDES = 24; // vertices to a ring of the tube
const RADIUS = 14; // px at 1080P: the tube's radius; the reference's strands measure 16 px across at 480, i.e. 34 px here
const FOLD_LUMINANCE = [0.20, 0.30]; // A54: high-curvature segments gain 20–30% luminance on the tube's own light.
const FOLD_RIM_PX = 1.5; // A54: the curved fold carries a 1.5 px rim on the same material.
const EMBER_FOR = 6; // A54: the compression holds its ember edge for six frames.
const CAP_PX = [2, 3]; // A55: each free end closes with a 2–3 px paper cap.
const CAP_WIDTH = (CAP_PX[0] + CAP_PX[1]) / 2;

// The node's own window, frames since the arrival pulse: f0 − arrive … f1 − arrive. The mount
// skips a device whose outer object is hidden before `play` runs, and a seek jumps straight to the
// target frame, so the outer object stays visible for the whole composition; the window gate lives
// on the inner body group instead (the racks/panel pattern).
const NODE = NODES.find((node) => node.id === "s10");
const WINDOW_IN = NODE.f0 - NODE.change.arrive;
const WINDOW_OUT = NODE.f1 - NODE.change.arrive;

// Fold anchors in local frames k = f − 976 (the window's own clock). The zigzag stands on k0; the
// arrival pulse is k16; the fold is quick — the reference goes from the standing S to the bundle
// inside a second, around k43 — and the bundle then holds for three quarters of the window; the
// leave opens 15 frames (half a second, the reference's own beat) before the window's end and runs
// out exactly at f1120, so the frame is empty by the time the next node draws.
const K_ARRIVE = 16;
const K_BUNDLE = 50;
const K_LEAVE_FOR = 15;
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

// The unfolded strand: one continuous serpentine top to lower-left, a single tube the eye follows
// end to end, crossing the wide band. Read off the reference's standing frames (30.2 s): the top
// run is the longest, the hook at the right falls close under it, then three shorter runs tighten
// toward the lower edge, and the two ends (amber first, pale last) sit at the left and lower right.
const A_CTRL = [
  [-330, 600, -14],
  [380, 350, 12],
  [-350, 40, -10],
  [425, -170, 14],
  [-330, -400, -12],
  [330, -730, 10],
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

// Lengthwise ramp: the body is a deep cobalt (`water` held dark), its lit top edge the only bright
// blue the strand shows; the two free ends carry the warm and green tips (`amber`, `leaf`). Stops are
// fractions of the strand's length, top end → lower-left end. Hex strings here; the THREE.Colours are
// built inside the factory, where THREE is in scope.
const RAMP = [
  [0, PALETTE.amber],
  [0.012, "#3B5A9B"], // the amber end is a tip, not a ribbon: 1.2 % of the strand, as the original
  [0.86, "#3B5A9B"],
  [0.975, "#4A6DA8"], // water lifted a little toward sky at the pale end; never a pale strand
  [0.99, PALETTE.leaf],
  [1, PALETTE.leaf],
];

// The folded bundle: one strand packed as a dense scribble knot in a loose box, its two free ends
// trailed off the bundle's lower left. The fold is a single A→C blend; no B anchor. Rings run
// top→bottom, matching the zigzag's order, so every fold chord stays inside the contracted
// footprint instead of swapping ends through the centre.
function buildAnchors() {
  const zig = resample(A_CTRL, N);
  // The standing S is the reference's own size, not the generator's: at 30.2 s its zigzag measures
  // 400 x 665 of that 480 x 852 picture — 83 %W by 78 %H — and sits on the frame's centre line.
  // No per-ring scatter: the strand is a tube lying in the picture plane, so a scatter in z is a
  // tilt of every ring and reads as a caterpillar outline. Three corner passes round the spline.
  const aCx = 37;
  const aCy = -65;
  const aSx = 1.16;
  const aSy = 1.13;
  const A = avgPass(
    // Flat: the zigzag is a 2D drawing, and a z on its controls tilts each ring into a visible wave.
    zig.map((p) => [aCx + (p[0] - aCx) * aSx, aCy + (p[1] - aCy) * aSy, 0]),
    3,
  );
  // The reference's S is a freehand stroke, not a polyline: its five runs carry a small, steady
  // wander, about 3 px at 480 with a 90 px beat and a 1.4 px one at 35 px. Two fixed sines normal to
  // each point's tangent keep it deterministic frame to frame.
  for (let i = 0; i < A.length; i++) {
    const p0 = A[Math.max(0, i - 1)];
    const p1 = A[Math.min(A.length - 1, i + 1)];
    const tx = p1[0] - p0[0];
    const ty = p1[1] - p0[1];
    const tl = Math.hypot(tx, ty) || 1;
    const wx = -ty / tl;
    const wy = tx / tl;
    const s = i / (A.length - 1);
    const off =
      (Math.sin(s * 5 * Math.PI * 2) * 6 + Math.sin(s * 13 * Math.PI * 2) * 2.4) *
      (FILM.width / 480) *
      PIXEL;
    A[i][0] += wx * off;
    A[i][1] += wy * off;
  }

  // The bundle is the reference's own tangle, not a procedural approximation: the centreline was
  // traced off the reference frame at 32.50 s (film/devices/chain-trace.js — threshold, thin,
  // one depth-first walk of the skeleton) and is mapped here from that picture's pixels into the
  // station's frame. Its silhouette, its crossing count and its two tips are the original's; the
  // tube's own radius and shading are the film's. The z weave is shallow: the pile is a plate of
  // tubes seen from the front, not a ball.
  const refW = 480;
  const refH = 852;
  const TH = 0.525 * FILM.height; // target bundle height: the reference's tangle is 447 of 852, 23 px under the centre
  const LIFT = -0.028 * FILM.height; // px from the park: the reference's bundle sits just under the frame's centre
  const zoom = FILM.width / refW;
  const mapped = S10_TRACE.map(([x, y]) => [(x - refW / 2) * zoom, (refH / 2 - y) * zoom, 0]);
  let x0 = Infinity;
  let x1 = -Infinity;
  let y0 = Infinity;
  let y1 = -Infinity;
  for (const p of mapped) {
    x0 = Math.min(x0, p[0]);
    x1 = Math.max(x1, p[0]);
    y0 = Math.min(y0, p[1]);
    y1 = Math.max(y1, p[1]);
  }
  const nsx = TH / (y1 - y0);
  const nsy = nsx; // one uniform zoom
  const nsxw = nsx * 1.08; // +8 % across: the traced skeleton runs a shade narrower than the tube's outer edge
  const ncx = (x0 + x1) / 2;
  const ncy = (y0 + y1) / 2;
  const ctrl = mapped.map((p) => [(p[0] - ncx) * nsxw, (p[1] - ncy) * nsy + LIFT, p[2]]);
  // The traced skeleton is a staircase: its corners are pixel steps, far tighter than the
  // reference's loops, and a thick tube would read them as elbows. Cut the corners on the control
  // polygon first (its spacing is about 9 px of the reference picture), then spline and ease.
  const C = avgPass(resample(ctrl, N), 3);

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

  // One tube mesh: a ring strip round the centreline, laid out on the CPU at RADIUS px and projected
  // as it stands; the fragment shades the lit solid's key/fill law over the lengthwise ramp.
  const geo = new THREE.BufferGeometry();
  const count = N * SIDES;
  const CAP_RINGS = 2;
  const capVerts = 2 * CAP_RINGS * SIDES;
  const verts = count + capVerts;
  const position = new Float32Array(verts * 3);
  const centre = new Float32Array(verts * 3);
  const normal = new Float32Array(verts * 3);
  const shade = new Float32Array(verts * 3);
  const fold = new Float32Array(verts);
  geo.setAttribute("position", new THREE.BufferAttribute(position, 3));
  geo.setAttribute("centre", new THREE.BufferAttribute(centre, 3));
  geo.setAttribute("normal", new THREE.BufferAttribute(normal, 3));
  geo.setAttribute("shade", new THREE.BufferAttribute(shade, 3));
  geo.setAttribute("fold", new THREE.BufferAttribute(fold, 1));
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
  const capVertex = (end, ring, j) =>
    count + end * CAP_RINGS * SIDES + ring * SIDES + ((j + SIDES) % SIDES);
  for (let end = 0; end < 2; end++) {
    for (let j = 0; j < SIDES; j++) {
      const inner = capVertex(end, 0, j);
      const outer = capVertex(end, 1, j);
      const innerNext = capVertex(end, 0, j + 1);
      const outerNext = capVertex(end, 1, j + 1);
      index.push(inner, outer, innerNext, outer, outerNext, innerNext);
    }
  }
  geo.setIndex(index);

  const mat = new THREE.ShaderMaterial({
    transparent: true,
    side: THREE.DoubleSide,
    uniforms: {
      opacity: { value: 1 },
      ember: { value: new THREE.Color(PALETTE.ember) },
      emberEdge: { value: 0 },
      rimPx: { value: FOLD_RIM_PX },
      foldLift: { value: new THREE.Vector2(FOLD_LUMINANCE[0], FOLD_LUMINANCE[1]) },
    },
    vertexShader: `
      attribute vec3 centre;
      attribute vec3 shade;
      attribute float fold;
      varying vec3 vNormal;
      varying vec3 vShade;
      varying vec3 vView;
      varying float vFold;
      void main() {
        // The ring's vertices already sit on a 3D circle square to the centreline — radius laid out on
        // the CPU — so the shader only has to project it. (Drawing the ring as a screen-space disc
        // instead folded the strip over on every bend and read as a row of knuckles down the strand.)
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalMatrix * normal;
        vShade = shade;
        vView = mv.xyz;
        vFold = fold;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform float opacity;
      uniform vec3 ember;
      uniform float emberEdge;
      uniform float rimPx;
      uniform vec2 foldLift;
      varying vec3 vNormal;
      varying vec3 vShade;
      varying vec3 vView;
      varying float vFold;
      // The lit solid's law (systems/materials.js): key from above-left, a third of it from the
      // right, no rim, no specular gloss. The chain is a deep cobalt tube, so its ambient floor
      // sits low and the key carries further, the way the reference's tube goes near-black on the
      // underside and bright pale blue along its lit top edge.
      const vec3 KEY = vec3(-0.447, 0.744, 0.496);
      const vec3 FILL = vec3(0.937, 0.141, 0.328);
      void main() {
        vec3 n = normalize(vNormal);
        vec3 eye = normalize(-vView);
        float fold = clamp(vFold, 0.0, 1.0);
        // The reference's tube spans a wide range — p10 is near-black, p97 a pale blue — so the key
        // carries further than the general law's solid: still a plain lambert term, no gloss added.
        float key = max(dot(n, KEY), 0.0);
        float tone = 0.72 + 2.8 * key + 2.0 * pow(key, 5.0);
        tone *= 1.0 + mix(foldLift.x, foldLift.y, fold);
        // The reference's tube carries a pale blue edge along its whole lit side — an edge light, not a
        // gloss hotspot: it follows the top of every ring and never blooms, so it is mixed in flat.
        vec3 edge = vec3(0.62, 0.74, 0.93);
        float hi = 0.85 * pow(min(key / 0.78, 1.0), 3.0);
        vec3 lit = mix(vShade * tone, edge, hi);
        float facing = abs(dot(n, eye));
        float width = max(fwidth(facing), 1e-4);
        float rim = (1.0 - smoothstep(0.0, rimPx * width, facing)) * fold;
        lit += edge * rim * 0.35;
        lit = mix(lit, ember, clamp(emberEdge, 0.0, 1.0) * rim);
        gl_FragColor = vec4(lit, opacity);
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  body.add(mesh);

  // The exit's wake. The reference does not dissolve the bundle: it draws it out into a streak, and a
  // streak is the thing plus its own recent past. So two ghosts of the same tube stand a couple of
  // instants behind the mass — narrower and dimmer than it — and ride the outer object, where the
  // window gate cannot cut them.
  const wake = [3].map((lag, i) => {
    const wakeMat = mat.clone();
    wakeMat.uniforms.opacity = { value: 0 };
    const ghost = new THREE.Mesh(geo, wakeMat);
    ghost.frustumCulled = false;
    ghost.visible = false;
    object.add(ghost);
    return { lag, mesh: ghost, mat: wakeMat, alpha: [0.22, 0.16][i] };
  });

  // Current chain centres in station px, reused every frame.
  const P = Array.from({ length: N }, () => V(0, 0, 0));
  const T = Array.from({ length: N }, () => V(0, 0, 0));
  const Nrm = Array.from({ length: N }, () => V(0, 0, 0));
  const Bin = Array.from({ length: N }, () => V(0, 0, 0));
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
  const paper = new THREE.Color(PALETTE.paper);
  for (let o = count; o < verts; o++) {
    shade[o * 3] = paper.r;
    shade[o * 3 + 1] = paper.g;
    shade[o * 3 + 2] = paper.b;
  }

  // The chain's centres at frame k, in local station px. One continuous contraction A→C; the
  // mid-fold is a point along the same blend, not a second anchor. The collapse runs down the strand
  // rather than happening everywhere at once: the reference's S folds from its top end, and a uniform
  // blend reads as a dissolve — the whole S is half-tangled at once instead of curling in. Exposed for
  // measurement.
  const FOLD_AFTER = 14; // frames the S stands once the crash has cleared, before the collapse
  const FOLD_STAGGER = 10; // frames between the top ring reaching C and the last one
  const FOLD_START = K_ARRIVE + FOLD_AFTER;
  const FOLD_SPAN = K_BUNDLE - FOLD_START - FOLD_STAGGER;
  function pointsAt(k) {
    for (let i = 0; i < N; i++) {
      const g = within(
        between(
          k,
          FOLD_START + (i / (N - 1)) * FOLD_STAGGER,
          FOLD_START + FOLD_SPAN + (i / (N - 1)) * FOLD_STAGGER,
        ),
      );
      P[i].set(
        A[i][0] + (C[i][0] - A[i][0]) * g,
        A[i][1] + (C[i][1] - A[i][1]) * g,
        A[i][2] + (C[i][2] - A[i][2]) * g,
      );
      // A hair of depth along the strand's order: every self-crossing of the bundle is otherwise
      // coplanar, and two coplanar surfaces fight for the pixel, which is what the little hard flaps
      // at the overlaps were. 24 px over the whole strand is invisible in a perspective camera.
      P[i].z += (i / (N - 1)) * 24;
    }
    return P;
  }

  function fillTube() {
    const pos = geo.attributes.position.array;
    const cen = geo.attributes.centre.array;
    const nrm = geo.attributes.normal.array;
    const foldAttr = geo.attributes.fold.array;
    // The ring widths, from the centreline's local radius of turn: on a 5 px hairpin the tube comes
    // out thinner, which is what keeps the strip from folding over itself there. The raw series is
    // noisy — a ring's circumradius jumps from point to point — and a jump in width is a sawtooth
    // along the tube's edge, so the series is run through two smoothing passes before it is used.
    let ww = new Float32Array(N);
    let curve = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const a = P[Math.max(0, i - 1)];
      const b = P[i];
      const c = P[Math.min(N - 1, i + 1)];
      const v1x = b.x - a.x;
      const v1y = b.y - a.y;
      const v2x = c.x - b.x;
      const v2y = c.y - b.y;
      const la = Math.hypot(v1x, v1y);
      const lc = Math.hypot(v2x, v2y);
      const lb = Math.hypot(c.x - a.x, c.y - a.y);
      const area2 = Math.abs(v1x * v2y - v1y * v2x);
      const dot = v1x * v2x + v1y * v2y;
      const rc = area2 > 1e-3 ? (la * lc * lb) / (2 * area2) : 1e9;
      ww[i] = Math.max(0.88, Math.min(1, rc / (RADIUS * 1.6)));
      curve[i] = clamp(Math.atan2(2 * area2, dot) / 0.35);
    }
    for (let pass = 0; pass < 2; pass++) {
      const nextW = new Float32Array(N);
      const nextCurve = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        const l = Math.max(0, i - 1);
        const r = Math.min(N - 1, i + 1);
        nextW[i] = 0.25 * ww[l] + 0.5 * ww[i] + 0.25 * ww[r];
        nextCurve[i] = 0.25 * curve[l] + 0.5 * curve[i] + 0.25 * curve[r];
      }
      ww = nextW;
      curve = nextCurve;
    }
    for (let i = 0; i < N; i++) {
      const cx = px(P[i].x);
      const cy = px(P[i].y);
      const cz = px(P[i].z);
      const w = ww[i];
      for (let j = 0; j < SIDES; j++) {
        const o = i * SIDES + j;
        const th = (j / SIDES) * Math.PI * 2;
        const off = Nrm[i]
          .clone()
          .multiplyScalar(Math.cos(th))
          .addScaledVector(Bin[i], Math.sin(th));
        pos[o * 3] = cx + off.x * PIXEL * RADIUS * w;
        pos[o * 3 + 1] = cy + off.y * PIXEL * RADIUS * w;
        pos[o * 3 + 2] = cz + off.z * PIXEL * RADIUS * w;
        cen[o * 3] = cx;
        cen[o * 3 + 1] = cy;
        cen[o * 3 + 2] = cz;
        nrm[o * 3] = off.x;
        nrm[o * 3 + 1] = off.y;
        nrm[o * 3 + 2] = off.z;
        foldAttr[o] = curve[i];
      }
    }
    const capOutward = [T[0].clone().negate(), T[N - 1].clone()];
    for (let end = 0; end < 2; end++) {
      const i = end === 0 ? 0 : N - 1;
      const cx = px(P[i].x);
      const cy = px(P[i].y);
      const cz = px(P[i].z);
      const outerR = PIXEL * RADIUS * ww[i];
      const innerR = Math.max(0, outerR - CAP_WIDTH * PIXEL);
      for (let j = 0; j < SIDES; j++) {
        const th = (j / SIDES) * Math.PI * 2;
        const off = Nrm[i]
          .clone()
          .multiplyScalar(Math.cos(th))
          .addScaledVector(Bin[i], Math.sin(th));
        for (let ring = 0; ring < CAP_RINGS; ring++) {
          const o = count + end * CAP_RINGS * SIDES + ring * SIDES + j;
          const radius = ring === 0 ? innerR : outerR;
          pos[o * 3] = cx + off.x * radius;
          pos[o * 3 + 1] = cy + off.y * radius;
          pos[o * 3 + 2] = cz + off.z * radius;
          cen[o * 3] = cx;
          cen[o * 3 + 1] = cy;
          cen[o * 3 + 2] = cz;
          nrm[o * 3] = capOutward[end].x;
          nrm[o * 3 + 1] = capOutward[end].y;
          nrm[o * 3 + 2] = capOutward[end].z;
          foldAttr[o] = 0;
        }
      }
    }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.centre.needsUpdate = true;
    geo.attributes.normal.needsUpdate = true;
    geo.attributes.fold.needsUpdate = true;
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

    // The strand is a tube lying in the picture plane: its ring is the tangent's perpendicular in
    // x/y plus the plate's own z. Frames therefore never twist — a 3D frame carried down a traced
    // path flips at the hairpins and shows as facets and fins — and the shading of every ring is the
    // lit cylinder's law, which is what the reference's tube is.
    for (let i = 0; i < N; i++) {
      const p0 = P[Math.max(0, i - 1)];
      const p1 = P[Math.min(N - 1, i + 1)];
      T[i].subVectors(p1, p0).normalize();
      Nrm[i].set(-T[i].y, T[i].x, 0).normalize();
      Bin[i].set(0, 0, 1);
    }

    fillTube();
    mat.uniforms.emberEdge.value = within(between(k, K_BUNDLE, K_BUNDLE + EMBER_FOR));

    // The bundle turns slowly only after it has formed; the station frame itself holds still.
    const turn = between(k, K_BUNDLE, K_HOLD_END) * 0.12;
    body.rotation.y = turn;

    // The leave is not a dissolve. In the reference the bundle never dims: it lets go, is drawn out
    // into a long vertical trail as it rushes the lens, and leaves the frame by geometry — its own
    // last beat (33.8 s) is a smear that fills the lower left, and a tenth of a second later the
    // frame is empty. So the mass lengthens down the frame and falls out of it; opacity stays 1
    // throughout, and the strand's own stretch is the tail it leaves behind.
    const lv = within(between(k, K_LEAVE, K_LEAVE + K_LEAVE_FOR));
    const pose = (v) => ({
      x: px(-260 * v * v),
      y: px(-4200 * v * v),
      sx: 1 + 0.9 * v,
      sy: 1 + 3.6 * v,
    });
    const now = pose(lv);
    body.position.set(now.x, now.y, 0);
    // Through the dash the strand rides in with its head off its park, instead of waiting at the
    // off-frame station; ride is zero from the pulse on. The probe passes a number here, so only a
    // real vector rides.
    if (ride && typeof ride.clone === "function") {
      body.position.add(ride.clone().applyQuaternion(object.quaternion.clone().invert()));
    }
    body.scale.set(now.sx, now.sy, 1);
    mat.uniforms.opacity.value = 1;
    mesh.visible = lv < 1;

    // The wake, readable only once the mass is moving fast enough to leave one.
    const wakeOn = within((lv - 0.12) / 0.25);
    for (const t of wake) {
      const back = within(lv - t.lag / K_LEAVE_FOR);
      const was = pose(back);
      t.mesh.position.set(was.x, was.y, 0);
      t.mesh.scale.set(was.sx * 0.55, was.sy, 1);
      t.mesh.rotation.y = turn;
      t.mat.uniforms.opacity.value = t.alpha * wakeOn;
      t.mesh.visible = wakeOn > 0.01;
    }
  }

  // The leave's slide in station px a frame, named for the shutter (stage4/C39): the fall runs
  // 1500 px at speed, so the world's slide is under the smear threshold and the device's own is not —
  // without this the exit is a clean silhouette sliding down, not the reference's streaked mass.
  function speed(since) {
    const k = since + K_ARRIVE;
    const lv = within(between(k, K_LEAVE, K_LEAVE + K_LEAVE_FOR));
    return 900 * lv;
  }

  // Park hidden before the first seek, mirroring the other self-gated devices.
  play(-100);

  // The park: the bundle's centre, the station's origin.
  const park = V(0, 0, 0);
  return { object, park, play, pointsAt, speed, geometry: { N, SIDES, RADIUS } };
}
