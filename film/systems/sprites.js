// Things that face the film, drawn from the instant alone: a square, a disc or a ring of a half-width
// in px, or a streak — a capsule from `back` to `head`, two points of the device's frame, as long on
// the film as the distance between them. One geometry holds a fixed number of them, a quad each; a
// thing's place and look are rewritten every frame and nothing is carried (stage4/C46:
// devices/transformer.js, devices/column.js).
import { FILM } from "/film/timing.js";
import { PIXEL } from "/film/systems/camera.js";
import { PALETTE } from "/film/systems/tokens.js";

export const SQUARE = 0;
export const DISC = 1;
export const RING = 2;
export const WIRE = 0;
export const PAPER = 1;
export const EMBER = 2;
export const MOTE = 3;

export const inksOf = (THREE) => ({
  wire: { value: new THREE.Color(PALETTE.wire) },
  paper: { value: new THREE.Color(PALETTE.paper) },
  ember: { value: new THREE.Color(PALETTE.ember) },
  mote: { value: new THREE.Color(PALETTE.dust) },
});

// A device's stars are seeded, so their places are the film's from the first frame and never
// chance's; each breathes on its own phase and rate, read off the frames since its node's pulse.
export function seeded(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const breathOf = (m, s) =>
  0.5 + 0.5 * Math.sin(2 * Math.PI * (m.rate * (s / FILM.fps) + m.phase));

const VERTEX = `
  attribute vec2 corner;
  attribute vec4 look;
  attribute vec4 axis;
  attribute vec3 tail;
  uniform vec2 frame;
  uniform vec3 wire;
  uniform vec3 paper;
  uniform vec3 ember;
  uniform vec3 mote;
  uniform float nearOn;
  varying vec2 vCorner;
  varying vec3 vColor;
  varying vec4 vLook;
  varying float vRun;
  void main() {
    vec4 c = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    vec4 a = projectionMatrix * modelViewMatrix * vec4(tail, 1.0);
    vec2 toPx = 0.5 * frame;
    float run = 0.0;
    // A near thing carries the fraction of the lens' distance it stands at in axis.y (one at the
    // device's plane, a fifth near the lens); pushed out along the camera's ray, its offset from the
    // axis and its width both grow by that fraction's inverse, and its depth order does not matter
    // — the near air crosses in front of what it crosses (A56). Every other set carries zero.
    float k = axis.y > 0.0 && nearOn > 0.5 ? 1.0 / axis.y : 1.0;
    c.xy *= k;
    a.xy *= k;
    float halfPx = look.x * k;
    // A streak is laid between its two points as the film sees them; a thing else stands square to the
    // film about its place. vRun is half a streak's length in px.
    if (axis.w > 0.5) {
      vec2 head = c.xy / c.w * toPx;
      vec2 d = head - a.xy / a.w * toPx;
      run = 0.5 * length(d);
      d = run > 1e-4 ? d / (2.0 * run) : vec2(1.0, 0.0);
      c.xy = (head - d * run + corner.x * d * (run + halfPx) + corner.y * vec2(-d.y, d.x) * halfPx) / toPx * c.w;
    } else {
      c.xy += corner * halfPx / toPx * c.w;
    }
    vCorner = corner;
    vRun = run;
    vec3 ink = wire;
    if (look.z > 0.5) ink = paper;
    if (look.z > 1.5) ink = ember;
    if (look.z > 2.5) ink = mote;
    vColor = ink;
    // A thing near the lens is drawn wider and thinner at once: its share of the px grows with k,
    // and the lens cannot hold it in focus, so its ink comes down as it comes close (A56).
    vLook = vec4(halfPx, look.y * clamp(1.0 - (k - 1.0) / 22.0, 0.5, 1.0), look.z, look.w);
    gl_Position = c;
  }`;
const FRAGMENT = `
  varying vec2 vCorner;
  varying vec3 vColor;
  varying vec4 vLook;
  varying float vRun;
  void main() {
    float w = max(vLook.x, 0.001);
    float d;
    // In px of the thing: a streak is a disc swept along its run; the rest is read off its own square.
    if (vRun > 0.0) {
      vec2 q = vCorner * vec2(vRun + w, w);
      d = length(vec2(max(abs(q.x) - vRun, 0.0), q.y)) / w;
    } else {
      d = length(vCorner);
    }
    float shape;
    if (vLook.w < 0.5) {
      shape = smoothstep(1.0, 0.8, max(abs(vCorner.x), abs(vCorner.y)));
    } else if (vLook.w < 1.5) {
      shape = 0.35 * smoothstep(1.0, 0.0, d) + 0.65 * smoothstep(0.45, 0.0, d);
    } else {
      shape = smoothstep(0.8, 0.94, d) * smoothstep(1.0, 0.94, d);
    }
    // A streak is a comet: its whole ink at the head, thinned toward the tail it has left.
    if (vRun > 0.0) shape *= mix(0.12, 1.0, 0.5 * vCorner.x + 0.5);
    gl_FragColor = vec4(vColor, vLook.y * shape);
    #include <colorspace_fragment>
  }`;

// Where a streak's tail is: no farther than `long` px behind its head, so a fast thing is a bright
// head with a short tail and not a ray.
export const tailOf = (head, back, long) => {
  const d = head.map((c, k) => c - back[k]);
  const run = Math.hypot(...d);
  return run > long ? head.map((c, k) => c - (d[k] * long) / run) : back;
};

// `total` things, `inks` from `inksOf`, drawn in one blending at one order of the assembly. `put`
// sets a thing at a point; `streak` sets one from `back` to `head`. A length is in px of the device's
// frame. `clear` hides every thing, and `sync` is called once a frame, after the last `put`. A set
// that names `depthTest` is read against the world's solid things, so a light behind one is hidden
// (devices/column.js' horn); the rest draw through everything. A set that names `nearOn` is sized by
// its own depth against the device's plane, so a thing sent out past the lens grows on the way (A56).
export function makeSprites(
  THREE,
  inks,
  total,
  blending,
  order,
  depthTest = false,
  nearOn = false,
) {
  const place = new Float32Array(total * 4 * 3);
  const tail = new Float32Array(total * 4 * 3);
  const look = new Float32Array(total * 4 * 4);
  const axis = new Float32Array(total * 4 * 4);
  const corner = new Float32Array(total * 8);
  const indices = [];
  for (let i = 0; i < total; i++) {
    [-1, -1, 1, -1, -1, 1, 1, 1].forEach((c, j) => (corner[i * 8 + j] = c));
    indices.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 1, i * 4 + 3, i * 4 + 2);
  }
  const geometry = new THREE.BufferGeometry();
  for (const [name, array, size] of [
    ["position", place, 3],
    ["tail", tail, 3],
    ["look", look, 4],
    ["axis", axis, 4],
  ])
    geometry.setAttribute(
      name,
      new THREE.BufferAttribute(array, size).setUsage(THREE.DynamicDrawUsage),
    );
  geometry.setAttribute("corner", new THREE.BufferAttribute(corner, 2));
  geometry.setIndex(indices);
  const mesh = new THREE.Mesh(
    geometry,
    new THREE.ShaderMaterial({
      uniforms: {
        frame: { value: [FILM.width, FILM.height] },
        nearOn: { value: nearOn ? 1 : 0 },
        ...inks,
      },
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      transparent: true,
      depthWrite: false,
      depthTest,
      blending,
    }),
  );
  mesh.frustumCulled = false;
  mesh.renderOrder = order;
  const set = (i, head, back, width, alpha, ink, shape, nearF = 0) => {
    for (let j = 0; j < 4; j++) {
      const v = i * 4 + j;
      place.set([head[0] * PIXEL, head[1] * PIXEL, head[2] * PIXEL], v * 3);
      tail.set([back[0] * PIXEL, back[1] * PIXEL, back[2] * PIXEL], v * 3);
      look.set([width, alpha, ink, shape], v * 4);
      axis.set([0, nearF, 0, back === head ? 0 : 1], v * 4);
    }
  };
  return {
    mesh,
    put: (i, point, size, alpha, ink, shape = DISC, nearF = 0) =>
      set(i, point, point, size, alpha, ink, shape, nearF),
    streak: (i, head, back, width, alpha, ink, nearF = 0) =>
      set(i, head, back, width, alpha, ink, DISC, nearF),
    clear: () => look.fill(0),
    sync() {
      for (const name of ["position", "tail", "look", "axis"])
        geometry.attributes[name].needsUpdate = true;
    },
  };
}
