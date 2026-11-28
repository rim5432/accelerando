// Slot 7 · GPT-3 — the model's own structure copied, slice on slice (stage4/T3.1–T3.3). The head
// holds the inherited six-slice stack and climbs one notch at a time; underneath, the same wafer
// keeps dropping in — this is our structure copied into a column, only the head-climbs / column-
// grows-along mechanism. Authored in the station's frame (systems/camera.js): x across the picture,
// y up it, z toward the camera, the origin at the head's park; a length is in pixels of the film at
// the station's depth.
//
// Its verb is *scale*. The first new slice drops slowly; from the third the cadence accelerates, the
// pitches compress, and the mid-stack becomes too many slices to count. Each gap seam lights as its
// slice lands — one added parameter per seam. The head keeps climbing, the base keeps growing
// downward, and the crown exits the top before the window ends. The rain falls only between layers: a
// streak stays in its own gap and never crosses a lit seam. There is no tunnel shell — no cylinder
// wall, no crown ring. No opaque face: bright wire on black, the seams the only light on the plates.
import { FILM } from "/film/timing.js";
import { PIXEL } from "/film/systems/camera.js";
import { PALETTE } from "/film/systems/tokens.js";

// The wafer, copied unchanged from slot 6: one thin plate, same outline. The inherited head slice
// keeps its ember seam; every other slice carries the bright white seam. The width is fixed at the
// wafer's — the stack must never read as a half-frame wall.
const WAFER_W = 260;
const WAFER_H = 20;
const WAFER_T = 3;
const SEAM_W = WAFER_W - 24;
const SEAM_H = 5;

// The inherited stack: six slices on the first frame, the same six slot 6 leaves on its last frame.
// Gap pitches, the shared stack language: 44 to start, then 39 / 36 / 34 / 34, and 32 once compressed
// (floor 30–34, uncountable).
const GAPS = [44, 39, 36, 34, 34];
const GAP_LATE = 32;
const pitchAt = (j) => (j < GAPS.length ? GAPS[j] : GAP_LATE);

// Birth cadence, window frames. The first six are already held; slice 6 (the first new one) drops
// over 18 frames, slice 7 holds at 14, slice 8 at 10, afterwards 8 — the acceleration lands on the
// third new slice.
const BIRTH_GAP = [0, 0, 0, 0, 0, 0, 18, 14, 10];
const BIRTH_LATE = 8;
const SLICES = 30; // generous; off-frame slices stay invisible

// The climb: the held stack rides up, slow across the hold and accelerating into the leave; the
// crown passes the frame's top between f700 and f712, the base still growing below.
const TOP0 = 160; // top slice's centre on the first frame, matching slot 6's wafer
const CLIMB_END = 190; // px the crown rigidly rises by the window's end; kept under the base's
// downward growth so the net bottom still descends ≥120 px by f720
const CLIMB_POWER = 1.35;
const WINDOW_FRAMES = 111;

// The rain: seeded streaks, each held inside its own layer gap. It falls between slices; it never
// spans a seam.
const RAIN = 64;
const RAIN_LEN = 30;
const RAIN_SLANT = 7;
const RAIN_SPEED = 620; // px/s
const STREAK = 0.28;
const GROUND = -1600; // an unborn gap's lower bound, below the frame

const clamp = (v) => Math.min(Math.max(v, 0), 1);
const within = (p) => {
  const q = clamp(p);
  return q * q * (3 - 2 * q);
};

// Birth frame of every slice, a closed form of the cadence — no clock read, no state carried.
const birth = [0];
for (let j = 1; j < SLICES; j++) {
  birth[j] = birth[j - 1] + (j < BIRTH_GAP.length ? BIRTH_GAP[j] : BIRTH_LATE);
}

// A seeded stream, so the rain's place and jitter are a closed form of the seed, not a clock read.
function seeded() {
  let s = 1950;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

export function makeColumn(THREE, materials = {}) {
  const px = (n) => n * PIXEL;
  const line =
    materials.line ??
    ((opacity) =>
      new THREE.LineBasicMaterial({
        color: PALETTE.wire,
        transparent: true,
        opacity,
        depthWrite: false,
      }));
  const object = new THREE.Group();
  const stack = new THREE.Group();
  object.add(stack);

  // One wafer per slot: a wire outline and the inherited ember seam, no opaque body. The shape is
  // identical down the stack; only the pitch differs per slot so the mid-stack compresses.
  const waferGeo = new THREE.BoxGeometry(px(WAFER_W), px(WAFER_H), px(WAFER_T));
  const waferEdges = new THREE.EdgesGeometry(waferGeo);
  const slices = [];
  for (let j = 0; j < SLICES; j++) {
    const group = new THREE.Group();
    const edgeMat = line(0.55);
    const edge = new THREE.LineSegments(waferEdges, edgeMat);
    // Only the inherited head slice (j0) carries the ember binding; every later slice — inherited
    // copies and new drops alike — carries the full-bright white paper seam, additive, in front.
    const isHead = j === 0;
    const seamMat = new THREE.MeshBasicMaterial({
      color: isHead ? PALETTE.ember : PALETTE.paper,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
    });
    const seam = new THREE.Mesh(new THREE.PlaneGeometry(px(SEAM_W), px(SEAM_H)), seamMat);
    seam.position.z = px(WAFER_T / 2 + 1);
    seam.renderOrder = isHead ? 5 : 6;
    group.add(edge, seam);
    group.visible = false;
    stack.add(group);
    slices.push({
      group,
      edgeMat,
      seamMat,
      isHead,
      slotY: TOP0 - GAPS.slice(0, j).reduce((a, g) => a + g, 0),
    });
  }

  // The gap seams: one horizontal bright line per boundary. Each lights when its lower slice lands —
  // the parameter that slice adds — and holds lit afterwards, full-bright additive white, drawn in
  // front of the outlines so a seam reads as one added parameter.
  const seams = [];
  for (let j = 0; j < SLICES - 1; j++) {
    const geo = new THREE.BufferGeometry().setAttribute(
      "position",
      new THREE.Float32BufferAttribute([-px(WAFER_W / 2), 0, 0, px(WAFER_W / 2), 0, 0], 3),
    );
    const mat = new THREE.LineBasicMaterial({
      color: PALETTE.paper,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const seam = new THREE.Line(geo, mat);
    seam.renderOrder = 6;
    seam.visible = false;
    stack.add(seam);
    seams.push(seam);
  }

  // The rain: one streak per gap. Each streak wraps inside its own gap's current bounds, so a segment
  // never reaches across a seam. The rain rides the object, not the climbing stack.
  const rand = seeded();
  const rainBase = [];
  const rainPos = [];
  for (let j = 0; j < RAIN; j++) {
    const x = (rand() - 0.5) * WAFER_W * 0.9;
    const z = (rand() - 0.5) * WAFER_T;
    const phase = rand() * 2000;
    const speed = RAIN_SPEED + (rand() - 0.5) * 240;
    rainBase.push({ x, z, phase, speed, gap: j % (SLICES - 1) });
    rainPos.push(px(x), 0, px(z), px(x - RAIN_SLANT), 0, px(z));
  }
  const rainMat = line(STREAK);
  rainMat.color.set(PALETTE.smoke);
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute("position", new THREE.Float32BufferAttribute(rainPos, 3));
  const rain = new THREE.LineSegments(rainGeo, rainMat);
  rain.renderOrder = 2;
  object.add(rain);

  // The park: the stack's axis just under the crown, where the head's climb passes.
  // Frame-level alignment (align/align2.mjs): at the f624 hold the inherited six-slice stack must sit
  // where the s06 last frame (f607) left it. The f624 pose's sensitivity is 2.2337 screen px per
  // station px; the before residual was dx +260.00, dy +434.98 (506.76 px). Converted to station
  // local px and negated for the mount formula world = origin + basis·(p − park), the park holds
  // (−116.4, +194.7, 0). After correction the f624 stack center lands on the f607 center with a 0 px
  // residual; the f608 approach dash stays off-frame by camera travel, which is not a park matter.
  const park = new THREE.Vector3(px(-116.4), px(194.7), 0);

  // Boundary y of every gap seam at instant k: the top slice rides the climb; each slice hangs its
  // pitch below the one above.
  const seamY = new Array(SLICES).fill(0);
  function layout(k) {
    const climb = CLIMB_END * clamp(k / WINDOW_FRAMES) ** CLIMB_POWER;
    const topY = TOP0 + climb;
    let edge = topY;
    for (let j = 0; j < SLICES; j++) {
      const born = k >= birth[j];
      const gap = j === 0 ? 0 : birth[j] - birth[j - 1];
      // A new slice drops in from below its slot, settling over its own birth gap.
      const drop = born ? 1 - within((k - birth[j]) / Math.max(1, gap)) : 0;
      const slot = edge - pitchAt(j) / 2;
      const center = slot - drop * pitchAt(j) * 1.4;
      slices[j].group.position.y = px(center);
      slices[j].group.visible = born && center > -2400 && center < 1500;
      slices[j].edgeMat.opacity = born ? 0.55 : 0;
      slices[j].seamMat.opacity = born ? (slices[j].isHead ? 0.9 : 1.0) : 0;
      edge -= pitchAt(j);
      seamY[j] = edge; // boundary between slice j and slice j+1
    }
    return topY;
  }

  // `since` is frames after the arrival pulse; the window-local frame k is since plus the arrival
  // offset (CHANGE.arrive − node.f0).
  function play(since) {
    const k = Math.round(since + 16);
    const tLocal = k / FILM.fps;
    layout(k);

    // Gap seams: a boundary lights three frames after its lower slice lands, then holds full-bright.
    for (let j = 0; j < seams.length; j++) {
      const landed = k - birth[j + 1];
      const on = landed >= 0;
      seams[j].visible = on;
      if (!on) continue;
      const lit = within(landed / 3);
      seams[j].position.y = px(seamY[j]);
      seams[j].material.opacity = lit;
    }

    // Rain: each streak falls inside its own gap, wrapped between that gap's two seams (or the ground
    // bound if the lower slice has not landed). The segment is clipped to the gap, so it never crosses
    // a lit seam.
    const liveGaps = Math.max(1, birth.filter((b) => k >= b).length - 1);
    const pos = rainGeo.attributes.position.array;
    for (let j = 0; j < RAIN; j++) {
      const b = rainBase[j];
      const gap = Math.min(b.gap, liveGaps - 1);
      const top = seamY[gap];
      const bottom = gap + 1 < liveGaps ? seamY[gap + 1] : GROUND;
      const span = Math.max(40, top - bottom);
      const y = bottom + ((((b.phase - b.speed * tLocal) % span) + span) % span);
      const i = j * 6;
      pos[i] = px(b.x);
      pos[i + 1] = px(Math.min(top - RAIN_LEN / 2, y + RAIN_LEN / 2));
      pos[i + 2] = px(b.z);
      pos[i + 3] = px(b.x - RAIN_SLANT);
      pos[i + 4] = px(Math.max(bottom + RAIN_LEN / 2, y - RAIN_LEN / 2));
      pos[i + 5] = px(b.z);
    }
    rainGeo.attributes.position.needsUpdate = true;
    rainMat.opacity = STREAK;
  }

  return { object, park, play, sharp: new THREE.Vector3(0, px(pitchAt(0) / 2), 0) };
}
