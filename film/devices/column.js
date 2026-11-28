// Slot 7 · GPT-3 — the model's own structure copied, slice on slice (stage4/T3.1–T3.3). Authored in the
// station's frame (systems/camera.js): x across the picture, y up it, z toward the camera, the origin
// at the head's park; a length is in pixels of the film at the station's depth.
//
// The first six slices are slot 6's, the six its last frame left with the head on the fifth — same
// slots, same pitch, the `ember` seam on the top wafer alone — and they are carried: the world layer
// mounts this device on the head's live frame, so through the approach the stack holds its place on
// the film while the world streams past it.
//
// Its verb is *scale*. The first new slice drops slowly and each next one sooner: the cadence closes
// on a square root — two new slices by k32, twelve by k64, forty-eight by the window's end, one a
// frame at the last. The foot grows down all the while. The column rises on a power of the time, never
// a pitch in a frame (a crisp hold cannot blur a faster slide, and the seams would read as going the
// other way), so the top passes out of the frame near k105 while the foot is still in it; what rises
// under the HUD's band dissolves as it goes. Each new gap seam lights as its slice lands — one added
// parameter per seam. The rain falls only between layers: a streak stays in its own gap and never
// crosses a lit seam. No opaque face: bright wire on black, the seams the only light on the plates.
import { FILM } from "/film/timing.js";
import { PIXEL } from "/film/systems/camera.js";
import { PALETTE } from "/film/systems/tokens.js";

// The wafer, copied unchanged from slot 6: one thin plate, same outline. The inherited top slice keeps
// its ember seam; every other slice carries the bright white seam. The width is fixed at the wafer's —
// the column must never read as a half-frame wall.
const WAFER_W = 260;
const WAFER_H = 20;
const WAFER_T = 3;
const SEAM_W = WAFER_W - 24;
const SEAM_H = 5;

// The inherited stack: six slices on the first frame, the six slot 6 leaves on its last. Their pitches
// are slot 6's; every slice born here takes the one pitch, the floor where two seams still read as two.
const INHERITED = 6;
const GAPS = [44, 39, 36, 34, 34];
const GAP_LATE = 32;
const pitchAt = (j) => (j < GAPS.length ? GAPS[j] : GAP_LATE);

// Birth, window frames k (k0 = the window's first frame): the first new slice shows at FIRST and each
// next one sooner, the count a square root of the time since — so the first waits longest and the last
// three arrive in the final frames.
const WINDOW_FRAMES = 111;
const FIRST = 18;
const NEW = 48;
const SLICES = INHERITED + NEW;
const birth = [
  ...Array(INHERITED).fill(0),
  ...Array.from(
    { length: NEW },
    (_, n) => FIRST + (WINDOW_FRAMES - FIRST) * Math.sqrt(n / (NEW - 1)),
  ),
];
// When a new slice settles into its slot: it drops in over the time since the one before it showed.
const settle = (j) => birth[j] + Math.max(1, birth[j] - birth[j - 1]);

// The climb: the column rises CLIMB_END px by the window's end, on a power of the time, so the hold
// opens still and the leave is the column's own take-off. The crown passes the frame's top near k105.
const TOP0 = 160; // the top slice's centre on the first frame: slot 6's last
const CLIMB_END = 1300;
const CLIMB_POWER = 2.2;

// The veil: station px of height across which a slice fades as it rises under the HUD's band, so the
// copy above stays readable and the column reads as passing behind it. Read at ×1.00 the column is
// whole below the subtitle and gone by the title's band; the hold's push moves it a little nearer.
const VEIL = [520, 820];

// The rain: seeded streaks, each held inside its own layer gap. It falls between slices; it never
// spans a seam, and it comes in over the first frames so the seam from slot 6 is unbroken.
const RAIN = 64;
const RAIN_LEN = 30;
const RAIN_SLANT = 7;
const RAIN_SPEED = 620; // px/s
const STREAK = 0.28;
const RAIN_IN = 8;
const GROUND = -1600; // an unborn gap's lower bound, below the frame

const clamp = (v) => Math.min(Math.max(v, 0), 1);
const within = (p) => {
  const q = clamp(p);
  return q * q * (3 - 2 * q);
};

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

  // One wafer per slot: a wire outline and its seam, no opaque body. The shape is identical down the
  // stack; only the pitch differs per slot so the mid-stack compresses.
  const waferGeo = new THREE.BoxGeometry(px(WAFER_W), px(WAFER_H), px(WAFER_T));
  const waferEdges = new THREE.EdgesGeometry(waferGeo);
  const slices = [];
  for (let j = 0; j < SLICES; j++) {
    const group = new THREE.Group();
    const edgeMat = line(0.55);
    const edge = new THREE.LineSegments(waferEdges, edgeMat);
    // Only the inherited top slice (j0) carries the ember binding; every other slice — inherited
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
    slices.push({ group, edgeMat, seamMat, isHead });
  }

  // The gap seams: one horizontal bright line per boundary a new slice makes. Each lights when its
  // lower slice lands — the parameter that slice adds — and holds lit afterwards, full-bright additive
  // white, drawn in front of the outlines so a seam reads as one added parameter. The inherited six
  // took no parameter: their boundaries stay dark, as they are in slot 6's last frame.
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

  // The park is the origin: slot 6 left the head on the fifth wafer, and the stack is the same object
  // here, so the head keeps that place on it through the carry and the hold.
  const park = new THREE.Vector3();

  // Where a thing stands on the film's terms as it rises under the HUD: whole below the band's foot,
  // gone by its top.
  const veil = (y) => 1 - clamp((y - VEIL[0]) / (VEIL[1] - VEIL[0]));

  // Every slice's place at instant k: the top slice's centre rides the climb from TOP0 — the centre
  // slot 6 left it at — and each slice hangs its pitch below the one above, so the inherited six stand
  // in slot 6's own slots; a boundary is halfway between two centres.
  const seamY = new Array(SLICES).fill(0);
  function layout(k) {
    const climb = CLIMB_END * clamp(k / WINDOW_FRAMES) ** CLIMB_POWER;
    let center = TOP0 + climb;
    for (let j = 0; j < SLICES; j++) {
      const born = k >= birth[j];
      // A new slice drops in from below its slot; the inherited six are already in theirs.
      const drop = j < INHERITED || !born ? 0 : 1 - within((k - birth[j]) / (settle(j) - birth[j]));
      const at = center - drop * pitchAt(j) * 1.4;
      const seen = born ? veil(at) : 0;
      slices[j].group.position.y = px(at);
      slices[j].group.visible = seen > 0 && at > -2400;
      slices[j].edgeMat.opacity = 0.55 * seen;
      slices[j].seamMat.opacity = (slices[j].isHead ? 0.9 : 1.0) * seen;
      seamY[j] = center - pitchAt(j) / 2; // boundary between slice j and slice j+1
      center -= pitchAt(j);
    }
  }

  // `since` is frames after the arrival pulse, continuous in the instant; the window-local frame k is
  // since plus the arrival offset (CHANGE.arrive − node.f0).
  function play(since) {
    const k = since + 16;
    const tLocal = k / FILM.fps;
    layout(k);

    // Gap seams: a new boundary lights as its lower slice settles, over three frames, then holds.
    for (let j = 0; j < seams.length; j++) {
      if (j + 1 < INHERITED || k < settle(j + 1)) {
        seams[j].visible = false;
        continue;
      }
      const landed = k - settle(j + 1);
      seams[j].visible = true;
      seams[j].position.y = px(seamY[j]);
      seams[j].material.opacity = within(landed / 3) * veil(seamY[j]);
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
    rainMat.opacity = STREAK * within(k / RAIN_IN);
  }

  return { object, park, play, sharp: new THREE.Vector3(0, px(pitchAt(0) / 2), 0) };
}
