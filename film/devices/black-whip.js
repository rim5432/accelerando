// Stage 5 · slot 17 · the void's streak field. Clauses: stage5/A39 (the second erasure: after
// the dive the station band is empty, the void band is black space with the origin at the
// centre), stage5/A40 (the fall is a dive, not a fade; the whip carries the act's one exception
// roll), stage5/A41 (the streak field is the only surface the whip reads against: a suspended air
// field in the station frame, not a level tabletop; `wire`, `strand`, `smoke` only — no `dust`,
// no `paper`; additive at a low per-line alpha so the averaged pass does not wash to white),
// stage5/A42 (the blurred lower band carries the dragged world; the three-token streaks stay only
// as the upper void's faint air lines).
//
// Mount contract (film/layers/world.html L104 destructure `{ object, park, play, sharp, flat,
// soft }`): this module answers all six keys.
//   - `object`  the LineSegments field, added to the world scene as one group.
//   - `park`    the head dock at the origin, over the g02 black dip; the beam layer parks its
//               real head here.
//   - `play`    seek-pure no-op: the smear the whip reads is the shutter's sweep through the
//               frame's instants, not a state carried from the frame before.
//   - `sharp`   null: the field names no focus point; DOF stays on the rig's own rest depth.
//   - `flat`    false: a suspended air field in the station frame, not a level tabletop board.
//   - `soft`    null: no device-owned depth-blur curve.
//
// This device draws no ember of its own: the probe's 2D head-layer ember is a stand-in that must
// not be doubled against the beam layer's real head.
//
// Tokens: `wire`, `strand`, `smoke` only — no `dust`, no `paper`. The lines accumulate
// additively into the half-float shutter target; the per-line alpha stays low and the tones are
// the muted wire/strand/smoke family so the whip's eight-instant average does not wash to white.
//
// Stand-in: streak count, spread, lengths, token split and seed are stand-in numbers owed to the
// mount batch, stage5/T11. The film's star/air system and the real beam field wait for the mount.

import { PALETTE } from "/film/systems/tokens.js";

const SEED = 2048;
const COUNT = 240;
// The lower band carries the blurred terrain pass; the rest are the open void's passing streaks.
// Both sit in the upper void above the terrain line; the band itself carries no additive lines
// (stage5/A42).
const TERRAIN_BAND = { y0: 1.0, y1: 3.0, count: 80 };

const TOKENS = ["wire", "strand", "smoke"];

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hexRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function round3(n) {
  return Math.round(n * 1000) / 1000;
}

/**
 * Build the s17 streak field.
 * @param {object} THREE  the three.js namespace handed in by the world layer.
 * @param {object} [materials] the film materials bundle (`{ solid, line, head }`,
 *   systems/materials.js); accepted for call-signature parity. The field's own additive line
 *   material follows the promoted probe; `materials.line(opacity)` stays available for a
 *   later retune.
 */
export function makeBlackWhip(THREE, materials) {
  const rng = mulberry32(SEED);
  const positions = new Float32Array(COUNT * 2 * 3);
  const colors = new Float32Array(COUNT * 2 * 3);
  const byToken = { wire: 0, strand: 0, smoke: 0 };

  const rgb = {
    wire: hexRgb(PALETTE.wire),
    strand: hexRgb(PALETTE.strand),
    smoke: hexRgb(PALETTE.smoke),
  };

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  for (let k = 0; k < COUNT; k++) {
    const inBand = k >= COUNT - TERRAIN_BAND.count;
    // Centre: a disc around the origin, pushed back from the near plane; the band sits low.
    const angle = rng() * Math.PI * 2;
    const radius = 2.5 + rng() * 8.5;
    const cx = Math.cos(angle) * radius;
    // All air lines stay in the upper void above the terrain line; the upper void reads dark
    // and the streaks only faint.
    const cy = inBand
      ? TERRAIN_BAND.y0 + rng() * (TERRAIN_BAND.y1 - TERRAIN_BAND.y0)
      : 3.0 + rng() * 3.5;
    const cz = -1.5 - rng() * 5.5;
    // Direction: mostly tangent to the centre, jittered; the terrain band reads more horizontal.
    const dirBase = inBand ? 0 : angle + Math.PI / 2;
    const dir = dirBase + (rng() - 0.5) * 1.2;
    const half = 0.35 + rng() * (inBand ? 0.9 : 0.6);

    const i6 = k * 6;
    positions[i6] = cx - Math.cos(dir) * half;
    positions[i6 + 1] = cy - Math.sin(dir) * half;
    positions[i6 + 2] = cz;
    positions[i6 + 3] = cx + Math.cos(dir) * half;
    positions[i6 + 4] = cy + Math.sin(dir) * half;
    positions[i6 + 5] = cz;

    const pick = rng();
    const token = pick < 0.5 ? "wire" : pick < 0.8 ? "strand" : "smoke";
    byToken[token] += 1;
    const [r, g, b] = rgb[token];
    colors[i6] = r / 255;
    colors[i6 + 1] = g / 255;
    colors[i6 + 2] = b / 255;
    colors[i6 + 3] = r / 255;
    colors[i6 + 4] = g / 255;
    colors[i6 + 5] = b / 255;

    minX = Math.min(minX, positions[i6], positions[i6 + 3]);
    maxX = Math.max(maxX, positions[i6], positions[i6 + 3]);
    minY = Math.min(minY, positions[i6 + 1], positions[i6 + 4]);
    maxY = Math.max(maxY, positions[i6 + 1], positions[i6 + 4]);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const material = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.28,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const object = new THREE.LineSegments(geometry, material);
  object.frustumCulled = false;

  // The head dock: origin over the dip. The real head is the beam layer's; nothing here draws
  // an ember.
  const park = new THREE.Vector3(0, 0, 0);
  // Seek-pure: no per-frame verb. Kept as a contract key; the field does not animate.
  const play = () => {};

  const facts = {
    count: COUNT,
    byToken,
    seed: SEED,
    tokens: TOKENS,
    extent: {
      min: [round3(minX), round3(minY), -7],
      max: [round3(maxX), round3(maxY), -1.5],
    },
    terrainBand: TERRAIN_BAND.count,
    standIn:
      "streak count, spread, length, token split and seed; the film's star/air system waits for the mount (C24)",
  };

  return {
    object,
    park,
    play,
    sharp: null,
    flat: false,
    soft: null,
    count: COUNT,
    byToken,
    facts,
  };
}
