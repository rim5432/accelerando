// Stage 5 · probe s15-continent · the baked world assembled into a three.js scene.
//
// The land and its keel are one skin a chunk, the trees merge by super-cell, the water, the falls and the clouds are
// each one mesh. There is no sea, no water ring, no haze ring and no horizon veil: beyond the rim the world is air,
// and the only water on screen is the rivers, the lakes and the falls off the rim.
//
// The light is the cut island's (`island-view.js`), in linear light: the atlas texel decoded sRGB→linear, the sky's
// cool light from above and the sun's warm light where a face looks to it and nothing stands between (the verdict
// baked per face), the sun's broad glint and the sky's sheen scaled by texel luma, and a dark line where faces meet —
// and, as the cut's, no fog: the far side of the continent is as clear as the near. A face's normal is read off the
// picture itself, so no normal is carried. This module owns no renderer and no clock; `update(camera, t)` is the only
// per-frame writer, and `t` moves only the water and the clouds, each closed in the instant.
//
// The birth: every vertex carries its column's birth byte (mesh.js), and `birth(framesSinceFirst)` opens the
// generation at that frame — columns not yet born discard, those rising stand lower by the law's lift and wear the
// island's ring of light, and past the far start a rise takes longer from deeper. The law's geometry comes in
// `options.law` (birth.js's law; its start, axis, rise, lift, far are read here). `options.sky` and `options.clouds`
// (true by default) drop the sky sphere and the cloud deck, so the view can mount under another sky.
//
// The film's copy adds the island's wash (stage5/A36): `setBloom(u)` swells the land's own light, and
// `setFlood(u)` bleaches it to the gate's paper — the island's radial law at the continent's radius, ten times
// the island's (rim first, middle last); the water and the falls flat, as the island's are. Nothing but a
// uniform changes per instant.

import { ATLAS_COLS, ATLAS_HEIGHT, ATLAS_WIDTH, buildAtlas } from "./atlas.js";
import { BIRTH_SPAN } from "./birth.js";
import { CELL_PX, SKY, TILE_PX } from "./config.js";
import { buildFalls, buildSolidChunk, buildTreeChunk, buildWater, chunkGrid, CH } from "./mesh.js";
import { makeNoise } from "./noise.js";
import { CHUNK, KEY_WORLD } from "/film/systems/lit.js";

const TREE_SUPER = 4; // chunks a side whose trees go into one merged mesh
const STRIDE = 12; // bytes a vertex carries beside its place
// the far rule as the island cut has it (`island-birth.js` · FAR): past this many blocks along the axis the rise
// lengthens by frames and deepens by blocks a block, to the caps
const FAR = [30, 0.125, 0.2, 60, 16];

// The land's vertex: the column's age against its birth byte sets whether it is drawn, how far it still stands
// below its place (smootherstep up, longer and deeper along the axis past the far start), and the generation's
// ring on its faces — a crest just after the lift with an echo behind it, on the rise's clock as the island's is.
const VERTEX = /* glsl */ `
  attribute vec2 aUv;
  attribute vec3 aTile;
  attribute vec2 aLight;
  attribute vec3 aTint;
  attribute float aFlag;
  attribute float aBirth;
  uniform float uBorn;
  uniform vec2 uBirthOrigin;
  uniform vec2 uBirthDir;
  uniform float uBirthRadial; // 1: the front is the straight distance from the origin; 0: its projection on the direction
  uniform vec4 uBirthRise; // frames a rise takes near the start, a block past the far start, its cap, where the far rule begins
  uniform vec4 uBirthLift; // blocks a column stands down near the start, a block past the far start, its cap, -
  varying vec2 vUv;
  varying vec3 vTile;
  varying vec2 vLight;
  varying vec3 vTint;
  varying float vFlag;
  varying vec3 vWorld;
  varying float vAge;
  varying float vRing;
  varying float vRad; // blocks from the land's centre, for the wash's radial law
  void main() {
    vUv = aUv;
    vTile = aTile;
    vLight = aLight;
    vTint = aTint;
    vFlag = aFlag;
    vRad = length(position.xz);
    float age = uBorn - aBirth * ${(BIRTH_SPAN / 255).toFixed(6)};
    float along = uBirthRadial > 0.5 ? length(position.xz - uBirthOrigin) : dot(position.xz - uBirthOrigin, uBirthDir);
    float beyond = max(0.0, along - uBirthRise.w);
    float rise = min(uBirthRise.z, uBirthRise.x + beyond * uBirthRise.y);
    float lift = min(uBirthLift.z, uBirthLift.x + beyond * uBirthLift.y);
    float u = clamp(age / rise, 0.0, 1.0);
    vAge = age;
    float r1 = age - 0.05 * rise;
    float r2 = age - 0.15 * rise;
    vRing = step(0.0, age) * (exp(-(r1 * r1) / 4.0) + 0.12 * exp(-(r2 * r2) / 12.0));
    float sunk = lift * (1.0 - u * u * u * (u * (u * 6.0 - 15.0) + 10.0));
    vec4 world = modelMatrix * vec4(position - vec3(0.0, sunk, 0.0), 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

// The clouds keep the plain vertex: they never take a birth.
const CLOUD_VERTEX = /* glsl */ `
  attribute vec2 aUv;
  attribute vec3 aTile;
  attribute vec2 aLight;
  attribute vec3 aTint;
  attribute float aFlag;
  varying vec2 vUv;
  varying vec3 vTile;
  varying vec2 vLight;
  varying vec3 vTint;
  varying float vFlag;
  varying vec3 vWorld;
  void main() {
    vUv = aUv;
    vTile = aTile;
    vLight = aLight;
    vTint = aTint;
    vFlag = aFlag;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

// The face's normal from the picture: a front face's own, turned on a back one.
const NORMAL = /* glsl */ `
  vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
  if (!gl_FrontFacing) n = -n;
`;

const BLOCK = /* glsl */ `
  ${CHUNK}
  uniform sampler2D uAtlas;
  uniform vec2 uAtlasSize;
  uniform float uCell;
  uniform float uTile;
  uniform float uOff;
  uniform float uCols;
  uniform float uScanChunk; // macro-chunk side in world units: 32 blocks across, 16 u
  uniform float uScanZ; // the survey front in world z
  uniform float uScanAmt; // 0 off, 1 at the middle of the scan
  uniform float uScanWidth; // the lit band's half-width, world units
  uniform vec3 uSun;
  uniform vec3 uSky;
  uniform vec3 uCam;
  uniform float uBloom;
  uniform float uFlood;
  uniform vec3 uPaper;
  uniform vec3 uWire; // the generation grid's own line: every drawn line that is not the beam
  uniform float uGridLead; // frames a column's wire stands over the void before it is born
  uniform float uGridFade; // frames the wire stays on a filled face
  varying vec2 vUv;
  varying vec3 vTile;
  varying vec2 vLight;
  varying vec3 vTint;
  varying float vFlag;
  varying vec3 vWorld;
  varying float vAge;
  varying float vRing;
  varying float vRad;
  void main() {
    if (vAge < -uGridLead) discard; // the column is not yet a blueprint: nothing of it is drawn, sky reads through
    ${NORMAL}
    // the normal picks top, side or bottom from the tile triple; the uv maps onto the 16 px picture in its cell
    float tileId = n.y > 0.5 ? vTile.x : (n.y < -0.5 ? vTile.z : vTile.y);
    vec2 cellUv = (vec2(mod(tileId, uCols), floor(tileId / uCols)) * uCell + uOff + vec2(vUv.x, 1.0 - vUv.y) * uTile) / uAtlasSize;
    vec4 tex = texture2D(uAtlas, cellUv);
    // a texel stored as light alone takes its column's grass colour
    vec3 albedo = tex.a < 0.5 ? tex.rgb * pow(vTint, vec3(2.2)) * 1.24 : tex.rgb;
    // the sky's cool light from above, the sun's warm light where a face looks to it and nothing stands between, and
    // the cloud sea under the world throwing its own up at whatever faces it
    // three tones a face (stage5/C99): a plane takes one step of the sun, never a gradient across it — the top the
    // brightest, the walls that look to the sun the middle tone, the walls that turn from it the darkest
    float d = dot(n, uSun);
    float lit = (d > 0.67 ? 1.0 : (d > 0.0 ? 0.6 : 0.15)) * vLight.y;
    vec3 col = albedo * vLight.x * (0.46 * (0.62 + 0.38 * n.y) * vec3(0.8, 0.87, 1.0) + 0.7 * lit * vec3(1.0, 0.96, 0.88) + 0.55 * max(-n.y, 0.0) * vec3(0.93, 0.96, 1.0));
    // a plane's edge a single pixel darker, gone before a block is too small on the screen to hold one
    float e = min(min(vUv.x, vUv.y), min(1.0 - vUv.x, 1.0 - vUv.y));
    float w = fwidth(vUv.x) + fwidth(vUv.y);
    float hold = 1.0 - smoothstep(0.07, 0.22, w);
    col *= 1.0 - 0.2 * (1.0 - smoothstep(0.0, 0.07, e)) * hold;
    // the generation grid: the block's own wire. A column wears it from uGridLead frames before its birth — the
    // blueprint, the wire alone over the void — and for uGridFade frames after the fill, thinning as the world settles.
    float grid = (1.0 - smoothstep(0.015, 0.085, e)) * hold;
    if (vAge < 0.0) {
      // the blueprint: the land's own shape as a ghost of the sky, its top faces wearing the wire. The walls stand
      // as plain ghost — a see-through blueprint piles the grid of everything behind it into a white haze
      // (stage5/T14.2), and the reference's blueprint is a pale surface with a grid on it, not a cage.
      gl_FragColor = vec4(n.y > 0.5 && grid >= 0.5 ? uWire : mix(uSky, uWire, 0.22), 1.0);
      #include <colorspace_fragment>
      return;
    }
    col = mix(col, uWire, grid * (1.0 - smoothstep(0.0, uGridFade, vAge)));
    // the survey (stage5/T12 trial): a diagonal wave of 32-block macro-chunks crossing the land from north to
    // south. The whole continent stays put; the wave is light on the top faces and a dark seam on the chunk
    // edges, so it reads as blocks being laid without a column rising or a hole opening.
    if (uScanAmt > 0.001 && n.y > 0.4) {
      float cx = (floor(vWorld.x / uScanChunk) + 0.5) * uScanChunk;
      float cz = (floor(vWorld.z / uScanChunk) + 0.5) * uScanChunk;
      float jitter = fract(sin(dot(vec2(cx, cz), vec2(12.9898, 78.233))) * 43758.5453);
      float d = uScanZ - cz + 0.28 * cx + (jitter - 0.5) * 10.0;
      float band = exp(-(d * d) / (uScanWidth * uScanWidth)) * uScanAmt;
      float cq = (d - 7.0) / 3.5;
      float crest = exp(-(cq * cq)) * uScanAmt; // a thin bright lip on the leading edge
      float fx = mod(vWorld.x, uScanChunk);
      float fz = mod(vWorld.z, uScanChunk);
      float edge = min(min(fx, uScanChunk - fx), min(fz, uScanChunk - fz));
      float seam = 1.0 - smoothstep(0.60, 1.50, edge);
      float tone = 0.45 + 0.55 * jitter; // each chunk takes its own brightness: a wave of tiles, not a sheet of fog
      col = mix(col, vec3(1.0, 0.95, 0.82), 0.04 * uScanAmt + band * (0.14 + 0.22 * tone) + 0.24 * crest);
      col = mix(col, vec3(0.08, 0.11, 0.08), seam * (0.06 * uScanAmt + 0.38 * band));
    }
    // the generation's light (the island's): rings on a newborn block's own faces for its first four frames,
    // and the front's crest with its echo riding the rise, never the whole block white. Up close the rings
    // pull back so newborn columns read as blocks, not snow; the crest stays on the tops, walls carry less.
    float g = (1.0 - smoothstep(0.0, 4.0, vAge)) * step(0.0, vAge);
    float rings = 0.5 + 0.5 * cos(9.0 * length(vUv - 0.5) - 2.2 * vAge);
    float near = mix(0.3, 1.0, smoothstep(4.0, 60.0, length(uCam - vWorld)));
    float upright = 1.0 - min(abs(n.y), 1.0);
    float gen = max(vRing, 0.6 * g * rings) * (1.0 - 0.55 * upright) * near;
    col = mix(col, vec3(1.0), 0.55 * gen) + 0.08 * gen;
    // the wash to the gate (stage5/A36, the island's own law at the continent's radius): added light from the
    // middle out, then the bleach, rim first and middle last
    col += uBloom * uBloom * (0.9 - 0.45 * smoothstep(0.0, 160.0, vRad)) * vec3(1.0, 0.98, 0.94);
    float from = 0.6 * (1.0 - smoothstep(100.0, 280.0, vRad));
    col = mix(col, uPaper, smoothstep(from, from + 0.4, uFlood));
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

// The cut's water (`island-view.js`), three trains of waves crossing on the instant's clock, the sky by the angle of
// view and the sun's glint broken up by them; then what the cut had not — a face where a river steps (rapids), and a
// fall's sheet, streaked down its length and thinning to spray.
const WATER = /* glsl */ `
  ${CHUNK}
  uniform float uT;
  uniform float uBlock;
  uniform vec3 uSun;
  uniform vec3 uTop;
  uniform vec3 uMid;
  uniform vec3 uBot;
  uniform vec3 uDeep;
  uniform vec3 uCam;
  uniform float uBloom;
  uniform float uFlood;
  uniform vec3 uPaper;
  uniform vec3 uWire;
  uniform float uGridLead;
  uniform float uGridFade;
  uniform float uScanChunk;
  uniform float uScanZ;
  uniform float uScanAmt;
  uniform float uScanWidth;
  varying vec2 vUv;
  varying vec2 vLight;
  varying float vFlag;
  varying vec3 vWorld;
  varying float vAge;
  void main() {
    if (vAge < -uGridLead) discard; // the column is not yet a blueprint: nothing of it is drawn, sky reads through
    vec3 V = normalize(uCam - vWorld);
    ${NORMAL}
    float fall = step(1.5, vFlag);
    float rapids = step(0.5, vFlag) * (1.0 - fall);
    if (fall > 0.5) {
      // streaks that run down the sheet, thin at the lip and whitening to spray at the foot
      float rush = fract(vUv.y * 46.0 - uT * 2.1 + sin(vUv.x * 41.0) * 0.09 + sin(vUv.x * 13.0 + vUv.y * 9.0) * 0.06);
      float band = smoothstep(0.0, 0.3, rush) * (1.0 - smoothstep(0.5, 1.0, rush));
      float edge = smoothstep(0.0, 0.12, vUv.x) * smoothstep(0.0, 0.12, 1.0 - vUv.x);
      float fade = (1.0 - smoothstep(0.3, 1.0, vUv.y)) * smoothstep(0.0, 0.06, vUv.y);
      vec3 col = mix(uDeep * 1.5, vec3(1.0), 0.3 + 0.35 * band + 0.3 * vUv.y) * (0.82 + 0.18 * litDay(n, uSun));
      col += uBloom * uBloom * 0.9 * vec3(1.0, 0.98, 0.94);
      col = mix(col, uPaper, uFlood);
      gl_FragColor = vec4(col, (0.2 + 0.42 * band) * edge * fade);
      #include <colorspace_fragment>
      return;
    }
    // the water: one flat tone of the world's own blue, a step lighter where a river steps, and the generation
    // grid over it as on the land — the blueprint before the fill, the wire thinning after it
    float e = min(min(vUv.x, vUv.y), min(1.0 - vUv.x, 1.0 - vUv.y));
    float w = fwidth(vUv.x) + fwidth(vUv.y);
    float hold = 1.0 - smoothstep(0.07, 0.22, w);
    float grid = (1.0 - smoothstep(0.015, 0.085, e)) * hold;
    if (vAge < 0.0) {
      if (grid < 0.5) discard;
      gl_FragColor = vec4(uWire, 1.0);
      #include <colorspace_fragment>
      return;
    }
    vec3 col = uDeep * (1.0 + 0.35 * rapids);
    col = mix(col, uWire, grid * (1.0 - smoothstep(0.0, uGridFade, vAge)));
    col += uBloom * uBloom * 0.9 * vec3(1.0, 0.98, 0.94);
    col = mix(col, uPaper, uFlood);
    // the survey crosses the water too: the same macro-chunks, a paler sheet and a dark seam at their edges
    if (uScanAmt > 0.001 && n.y > 0.4) {
      float cx = (floor(vWorld.x / uScanChunk) + 0.5) * uScanChunk;
      float cz = (floor(vWorld.z / uScanChunk) + 0.5) * uScanChunk;
      float jitter = fract(sin(dot(vec2(cx, cz), vec2(12.9898, 78.233))) * 43758.5453);
      float d = uScanZ - cz + 0.28 * cx + (jitter - 0.5) * 10.0;
      float band = exp(-(d * d) / (uScanWidth * uScanWidth)) * uScanAmt;
      float cq = (d - 7.0) / 3.5;
      float crest = exp(-(cq * cq)) * uScanAmt;
      float fx = mod(vWorld.x, uScanChunk);
      float fz = mod(vWorld.z, uScanChunk);
      float edge = min(min(fx, uScanChunk - fx), min(fz, uScanChunk - fz));
      float seam = 1.0 - smoothstep(0.60, 1.50, edge);
      float tone = 0.45 + 0.55 * jitter;
      col = mix(col, vec3(1.0, 0.96, 0.84), 0.01 * uScanAmt + band * (0.02 + 0.06 * tone) + 0.02 * crest);
      col = mix(col, vec3(0.05, 0.15, 0.26), seam * (0.03 * uScanAmt + 0.12 * band));
    }
    gl_FragColor = vec4(col, 0.86);
    #include <colorspace_fragment>
  }
`;

// A cloud's faces by their turn: the top white in the sun, the underside the sky's own grey-blue; thinning with
// distance so the deck has no far edge.
const CLOUD = /* glsl */ `
  ${CHUNK}
  uniform vec3 uSun;
  uniform vec3 uSky;
  uniform vec3 uCam;
  uniform float uFar;
  varying vec2 vUv;
  varying vec2 vLight;
  varying float vFlag;
  varying vec3 vWorld;
  void main() {
    ${NORMAL}
    float lit = litDay(n, uSun);
    float under = max(-n.y, 0.0);
    vec3 col = vec3(1.0) * (0.84 + 0.16 * lit);
    col = mix(col, uSky * 1.08, under * 0.62 + (1.0 - max(n.y, 0.0)) * 0.14);
    float dist = length(uCam - vWorld);
    gl_FragColor = vec4(col, 0.94 * (1.0 - smoothstep(uFar * 0.55, uFar, dist)));
    #include <colorspace_fragment>
  }
`;

// The cut's three stops by view direction, and its sun: a white disc with a soft halo where the light comes from.
const SKY_VERTEX = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const SKY_FRAGMENT = /* glsl */ `
  ${CHUNK}
  uniform vec3 uTop;
  uniform vec3 uMid;
  uniform vec3 uBot;
  uniform vec3 uSun;
  varying vec3 vDir;
  void main() {
    vec3 d = normalize(vDir);
    vec3 col = d.y >= 0.0 ? mix(uMid, uTop, smoothstep(0.0, 0.6, d.y)) : mix(uMid, uBot, smoothstep(0.0, -0.4, d.y));
    float s = litDay(d, uSun);
    float disc = smoothstep(0.99988, 0.99994, s);
    float halo = 0.5 * pow(s, 220.0) + 0.14 * pow(s, 12.0);
    gl_FragColor = vec4(mix(col, vec3(1.0), disc) + halo * vec3(1.0, 0.97, 0.9), 1.0);
    #include <colorspace_fragment>
  }
`;

// ---- geometry ----------------------------------------------------------------------------------

function geometryOf(THREE, out) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(out.positions, 3));
  const buf = new THREE.InterleavedBuffer(out.data, STRIDE);
  // the uv, the two lights and the tint are fractions stored as bytes; a tile and a birth are numbers, read whole
  const attr = (name, size, offset, normalized = true) =>
    g.setAttribute(name, new THREE.InterleavedBufferAttribute(buf, size, offset, normalized));
  attr("aUv", 2, 0);
  attr("aTile", 3, 2, false);
  attr("aLight", 2, 5);
  attr("aTint", 3, 7);
  attr("aFlag", 1, 10);
  attr("aBirth", 1, 11, false);
  g.setIndex(new THREE.BufferAttribute(out.indices, 1));
  g.computeBoundingSphere();
  return g;
}

// Several chunk outputs into one record, indices re-based onto the merged vertex range.
function mergeOuts(outs) {
  const sum = (k) => outs.reduce((s, o) => s + o[k].length, 0);
  const positions = new Float32Array(sum("positions"));
  const data = new Uint8Array(sum("data"));
  const indices = new Uint32Array(sum("indices"));
  const po = [0, 0, 0];
  let vo = 0;
  for (const o of outs) {
    positions.set(o.positions, po[0]);
    data.set(o.data, po[1]);
    for (let j = 0; j < o.indices.length; j++) indices[po[2] + j] = o.indices[j] + vo;
    po[0] += o.positions.length;
    po[1] += o.data.length;
    po[2] += o.indices.length;
    vo += o.positions.length / 3;
  }
  return { positions, data, indices, quads: vo / 4 };
}

// One cloud layer: a lattice of flat cells where a noise field says cloud, merged into slabs along x. `hole` is the
// radius about the world kept clear, `drift` the layer's travel east in blocks.
function cloudLayer(noise, { y, thick, cell, span, over, hole = 0, drift = 0 }) {
  const n = Math.round((span * 2) / cell);
  const on = [];
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const x = -span + (i + 0.5) * cell;
      const z = -span + (j + 0.5) * cell;
      const v =
        noise.fbm((x + drift) / (cell * 7) + 4.1, z / (cell * 7) - 2.7, 3) +
        0.14 * noise.fbm((x + drift) / (cell * 1.5) - 9, z / (cell * 1.5) + 6, 2);
      on[j * n + i] = Math.hypot(x, z) > hole && v > over;
    }
  const positions = [];
  const data = [];
  const indices = [];
  const quad = (a, b, c, d, kind) => {
    const o = positions.length / 3;
    for (const p of [a, b, c, d]) {
      positions.push(...p);
      data.push(0, 0, 0, 0, 0, 255, 255, 0, 0, 0, kind, 255);
    }
    indices.push(o, o + 1, o + 2, o, o + 2, o + 3);
  };
  const at = (i, j) => i >= 0 && i < n && j >= 0 && j < n && on[j * n + i];
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      if (!at(i, j)) continue;
      let i2 = i;
      while (at(i2 + 1, j)) i2++;
      const x0 = -span + i * cell + drift;
      const x1 = -span + (i2 + 1) * cell + drift;
      const z0 = -span + j * cell;
      const z1 = z0 + cell;
      const y1 = y + thick;
      quad([x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], 0);
      quad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 1);
      if (!at(i, j - 1)) quad([x0, y, z0], [x0, y1, z0], [x1, y1, z0], [x1, y, z0], 2);
      if (!at(i, j + 1)) quad([x1, y, z1], [x1, y1, z1], [x0, y1, z1], [x0, y, z1], 2);
      if (!at(i - 1, j)) quad([x0, y, z1], [x0, y1, z1], [x0, y1, z0], [x0, y, z0], 2);
      if (!at(i2 + 1, j)) quad([x1, y, z0], [x1, y1, z0], [x1, y1, z1], [x1, y, z1], 2);
      i = i2;
    }
  return {
    positions: new Float32Array(positions),
    data: new Uint8Array(data),
    indices: new Uint32Array(indices),
  };
}

// ---- assembly ----------------------------------------------------------------------------------

export function makeWorldView(THREE, world, shade, options = {}) {
  const { law = null, sky = true, clouds = true } = options;
  const S = world.scale;
  const G = chunkGrid(S.R);
  const object = new THREE.Group();

  // The atlas painted once from config's tile list. Marked sRGB so the sampler decodes to linear; nearest up close,
  // mipmapped far off, edge margin repeated so no mip bleeds a neighbour.
  const atlas = buildAtlas();
  const atlasTex = new THREE.DataTexture(atlas.data, atlas.width, atlas.height, THREE.RGBAFormat);
  atlasTex.colorSpace = THREE.SRGBColorSpace;
  atlasTex.magFilter = THREE.NearestFilter;
  atlasTex.minFilter = THREE.NearestMipmapLinearFilter;
  atlasTex.anisotropy = 8;
  atlasTex.flipY = false;
  atlasTex.needsUpdate = true;

  const sun = new THREE.Vector3(...KEY_WORLD).normalize(); // the film's one sun, fixed in the world (systems/lit.js)
  const far = law?.far ?? FAR; // blocks past which the rise lengthens, frames and blocks a block, and the caps
  const shared = {
    uSun: { value: sun },
    uSky: { value: new THREE.Color(SKY.mid) },
    uCam: { value: new THREE.Vector3() },
    uBlock: { value: S.BLOCK }, // the world's places arrive in units; the water's waves are a block's
    // the generation: everything settled until birth(t) opens it at t frames since the first column
    uBorn: { value: 1e4 },
    uBirthOrigin: { value: new THREE.Vector2(...(law?.start ?? [0, 0])) },
    uBirthDir: { value: new THREE.Vector2(...(law?.axis ?? [0, -1])) },
    uBirthRadial: { value: law?.radial ? 1 : 0 },
    uBirthRise: { value: new THREE.Vector4(law?.rise ?? 40, far[1], far[3], far[0]) },
    uBirthLift: { value: new THREE.Vector4(law?.lift ?? 10, far[2], far[4], 0) },
    // the generation grid (stage5/C77): the block's own wire, from the blueprint before the fill to its fade after
    uWire: { value: new THREE.Color("#FFFFFF") }, // every drawn line that is not the beam: the reference's blueprint is white, not grey
    uGridLead: { value: law?.grid?.lead ?? 10 },
    uGridFade: { value: law?.grid?.fade ?? 40 },
    // the survey: macro-chunks lit as a wave, no geometry moved
    uScanChunk: { value: 16 },
    uScanZ: { value: 0 },
    uScanAmt: { value: 0 },
    uScanWidth: { value: 14 }, // the lit band: about one macro-chunk, so the wave reads as a row of tiles
    // the wash (stage5/A36): set at the instant, never read from the frame before
    uBloom: { value: 0 },
    uFlood: { value: 0 },
    uPaper: { value: new THREE.Color("#F5F2EC") }, // the gate's paper: the wash lands where the gate takes over
  };
  const atlasUniforms = {
    uAtlas: { value: atlasTex },
    uAtlasSize: { value: new THREE.Vector2(ATLAS_WIDTH, ATLAS_HEIGHT) },
    uCell: { value: CELL_PX },
    uTile: { value: TILE_PX },
    uOff: { value: (CELL_PX - TILE_PX) / 2 },
    uCols: { value: ATLAS_COLS },
  };
  const material = (fragmentShader, rest = {}, uniforms = {}, vertexShader = VERTEX) =>
    new THREE.ShaderMaterial({
      ...rest,
      uniforms: { ...shared, ...uniforms },
      vertexShader,
      fragmentShader,
    });
  const solidMat = material(BLOCK, { side: THREE.FrontSide }, atlasUniforms);
  const waterMat = material(
    WATER,
    { transparent: true, depthWrite: false, side: THREE.DoubleSide },
    {
      uT: { value: 0 },
      uTop: { value: new THREE.Color(SKY.top) },
      uMid: { value: new THREE.Color(SKY.mid) },
      uBot: { value: new THREE.Color(SKY.bot) },
      uDeep: { value: new THREE.Color("#4E7FA8") }, // the world's water token: one water for the island's ponds and the continent's lakes
    },
  );
  // the cloud deck takes the plain vertex: no birth ever moves it; the sky exists only when asked for
  const cloudMat = clouds
    ? material(
        CLOUD,
        { transparent: true, side: THREE.DoubleSide },
        { uFar: { value: 3000 } },
        CLOUD_VERTEX,
      )
    : null;
  const skyMat = sky
    ? new THREE.ShaderMaterial({
        uniforms: {
          uTop: { value: new THREE.Color(SKY.top) },
          uMid: { value: new THREE.Color(SKY.mid) },
          uBot: { value: new THREE.Color(SKY.bot) },
          uSun: { value: sun },
        },
        vertexShader: SKY_VERTEX,
        fragmentShader: SKY_FRAGMENT,
        side: THREE.BackSide,
        depthWrite: false,
      })
    : null;

  // 1 · the land and its keel, one mesh a chunk; the trees merged by super-cell
  let solidQuads = 0;
  const treeCells = new Map();
  for (let cx = 0; cx < G; cx++)
    for (let cz = 0; cz < G; cz++) {
      const solidOut = buildSolidChunk(world, shade, cx, cz);
      if (solidOut.indices.length) {
        object.add(new THREE.Mesh(geometryOf(THREE, solidOut), solidMat));
        solidQuads += solidOut.quads;
      }
      const treeOut = buildTreeChunk(world, shade, cx, cz);
      if (!treeOut.indices.length) continue;
      const key = `${Math.floor(cx / TREE_SUPER)}:${Math.floor(cz / TREE_SUPER)}`;
      if (!treeCells.has(key)) treeCells.set(key, []);
      treeCells.get(key).push(treeOut);
    }
  let treeQuads = 0;
  for (const outs of treeCells.values()) {
    const merged = mergeOuts(outs);
    object.add(new THREE.Mesh(geometryOf(THREE, merged), solidMat));
    treeQuads += merged.quads;
  }

  // 2 · water, the falls, the clouds
  const waterOut = buildWater(world, shade);
  const waterMesh = new THREE.Mesh(geometryOf(THREE, waterOut), waterMat);
  waterMesh.renderOrder = 2;
  object.add(waterMesh);
  const fallOut = buildFalls(world);
  const fallMat = material(
    WATER,
    { transparent: true, depthWrite: false, side: THREE.DoubleSide },
    waterMat.uniforms,
  );
  const fallMesh = new THREE.Mesh(geometryOf(THREE, fallOut), fallMat);
  fallMesh.renderOrder = 3;
  object.add(fallMesh);

  let cloudMesh = null;
  let cloudQuads = 0;
  if (clouds) {
    const noise = makeNoise(1728 + 91);
    // broken cloud far under the world, small-celled and in clumps with blue between, so that it reads as sky and not
    // as ground
    const deck = cloudLayer(noise, { y: -520, thick: 7, cell: 15, span: 2600, over: 0.08 });
    cloudMesh = new THREE.Mesh(geometryOf(THREE, deck), cloudMat);
    cloudMesh.renderOrder = 1;
    object.add(cloudMesh);
    cloudQuads = deck.quads;
  }

  // 3 · the sky: a sphere about everything, back side, drawn first, no depth write
  if (sky) {
    const skyMesh = new THREE.Mesh(new THREE.SphereGeometry(3600, 32, 16), skyMat);
    skyMesh.renderOrder = -100;
    skyMesh.frustumCulled = false;
    object.add(skyMesh);
  }

  object.scale.setScalar(S.BLOCK);

  const stats = {
    chunks: G * G,
    chunkSide: CH,
    treeMeshes: treeCells.size,
    quads: solidQuads + treeQuads + waterOut.quads + fallOut.quads + cloudQuads,
    solidQuads,
    treeQuads,
    waterQuads: waterOut.quads,
    fallQuads: fallOut.quads,
    cloudQuads,
    world: world.stats,
  };

  // The eye's place in the world, read once a frame; `t` moves the water and the clouds.
  function update(camera, t) {
    shared.uCam.value.copy(camera.position);
    waterMat.uniforms.uT.value = t;
    if (cloudMesh) cloudMesh.position.x = 4 * t;
  }
  function setSky(top, mid, bot) {
    for (const m of [skyMat, waterMat]) {
      if (!m) continue;
      m.uniforms.uTop.value.set(top);
      m.uniforms.uMid.value.set(mid);
      m.uniforms.uBot.value.set(bot);
    }
    shared.uSky.value.set(mid);
  }

  return {
    object,
    update,
    setSky,
    stats,
    birth: (framesSinceFirst) => (shared.uBorn.value = framesSinceFirst),
    setScan: (z, amt) => {
      shared.uScanZ.value = z;
      shared.uScanAmt.value = amt;
    },
    setBloom: (u) => (shared.uBloom.value = u),
    setFlood: (u) => (shared.uFlood.value = u),
  };
}
