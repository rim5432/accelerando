// The GPT-3 node's device: a tall hollow column of fine verticals, an open ring at its crown, and
// the rain through the shaft (stage4/T3.1–T3.3). Authored in the station's frame (systems/camera.js):
// x across the picture, y up it, z toward the camera, the origin at the head's park; a length is in
// pixels of the film at the station's depth.
//
// Its verb is *scale*: the column grows upward past the climbing head, and the open ring climbs the
// shaft. The station frame holds; the content rises. The shaft is one still volume in the lower band
// on the window's first frame, and across the hold it slides past the frame — the station does not
// move, the content does. At the leave the ring exits the top as a smear into rain-streaks, then dark.
// No fade, no per-window visibility toggle: the exit is the shaft's own rise and stretch, not a
// switch. The rain is the wall's motion: fine streaks stream vertically through the shaft, leaning
// with the rise. Every state is a function of the frame's time alone.
import { FILM } from "/film/timing.js";
import { PIXEL } from "/film/systems/camera.js";
import { PALETTE } from "/film/systems/tokens.js";

const R = 265; // px: the column's radius at the station's depth (diameter ≈ 49 %W at the hold)
const VERTICALS = 28; // lines around the wall of the cylinder
const SHAFT_BOTTOM = -4000; // px below the crown: a long run, so the rising shaft never runs out
const RING_TUBE = 2.6; // px: the crown ring's wire
const RAIN = 76; // streaks through the shaft
const RAIN_SPAN = 2200; // px the rain cycles over
const RAIN_SPEED = 620; // px/s: a streak falls
const RAIN_LEN = 30; // px: a streak's length
const RAIN_SLANT = 7; // px: the top leans off the bottom, the fall's own lean
const STREAK = 0.28; // rain line opacity

// The rise, in station-frame px up the shaft, one eased function of the window's instant: the crown
// climbs once, continuously, from the lower band to the top. No segment anchors to reset against, no
// modulo, no frame quantization — a power ease-in: slow across the hold, accelerating into the leave.
const RISE_START = -450; // px: crown's park on the first frame, lower band
const RISE_END = 1300; // px: crown's exit height, past the top by the leave
const RISE_POWER = 2.2; // ease-in exponent: the column grows upward, fastest off the top
const RISE_FRAMES = 111; // k of the window's last frame (f719 − f608)

const clamp = (v) => Math.min(Math.max(v, 0), 1);
const between = (s, from, to) => clamp((s - from) / (to - from));

// A seeded stream, so the rain's place and jitter are a closed form of the seed, not a clock read.
function seeded() {
  let s = 1950;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

// The shaft's rise at instant k (continuous frames into the window): a single monotone ease-in.
function riseAt(k) {
  const p = clamp(k / RISE_FRAMES);
  return RISE_START + (RISE_END - RISE_START) * p ** RISE_POWER;
}

export function makeColumn(THREE, { line }) {
  const px = (n) => n * PIXEL;
  const object = new THREE.Group();
  const shaft = new THREE.Group();
  object.add(shaft);

  // The wall: two ranks of fine verticals, the front arc bright wire, the back arc dimmer smoke so
  // the hollow reads through the open mouth.
  const front = [];
  const back = [];
  for (let j = 0; j < VERTICALS; j++) {
    const th = (j / VERTICALS) * Math.PI * 2;
    const x = px(R * Math.cos(th));
    const z = px(R * Math.sin(th));
    const seg = [x, px(SHAFT_BOTTOM), z, x, 0, z];
    (z >= 0 ? front : back).push(...seg);
  }
  const frontMat = line(0.85);
  frontMat.color.set(PALETTE.wire);
  const frontGeo = new THREE.BufferGeometry();
  frontGeo.setAttribute("position", new THREE.Float32BufferAttribute(front, 3));
  const frontLines = new THREE.LineSegments(frontGeo, frontMat);
  shaft.add(frontLines);

  const backMat = line(0.32);
  backMat.color.set(PALETTE.smoke);
  const backGeo = new THREE.BufferGeometry();
  backGeo.setAttribute("position", new THREE.Float32BufferAttribute(back, 3));
  const backLines = new THREE.LineSegments(backGeo, backMat);
  shaft.add(backLines);

  // The open ring crown: a horizontal wire ring at the shaft's top.
  const ringMat = line(1);
  ringMat.color.set(PALETTE.strand);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(px(R), px(RING_TUBE), 6, 64), ringMat);
  ring.rotation.x = Math.PI / 2;
  shaft.add(ring);

  // The rain through the shaft: seeded streaks falling the length of the band, each a short segment
  // whose top leans off the bottom. The rain rides the object, not the rising shaft.
  const rand = seeded();
  const rainBase = [];
  const rainPos = [];
  for (let j = 0; j < RAIN; j++) {
    const x = (rand() - 0.5) * 2 * R * 1.35;
    const z = (rand() - 0.5) * 2 * R * 0.9;
    const phase = rand() * RAIN_SPAN;
    const speed = RAIN_SPEED + (rand() - 0.5) * 240;
    rainBase.push({ x, z, phase, speed });
    rainPos.push(px(x), 0, px(z), px(x - RAIN_SLANT), 0, px(z));
  }
  const rainMat = line(STREAK);
  rainMat.color.set(PALETTE.smoke);
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute("position", new THREE.Float32BufferAttribute(rainPos, 3));
  const rain = new THREE.LineSegments(rainGeo, rainMat);
  object.add(rain);

  // The park: a point on the shaft's axis just under the crown, where the head's climb passes; the
  // axis sits slightly left of the frame's centre (space.md · 0.368 W).
  const park = new THREE.Vector3(px(140), px(-120), 0);

  // What every part shows at a frame. `since` is frames after the arrival pulse; `tLocal` is the
  // probe's local time in seconds, the rain's clock. The rise reads the continuous instant, not a
  // frame count.
  function play(since, tLocal) {
    const k = tLocal * FILM.fps;
    const oy = riseAt(k);
    shaft.position.y = px(oy);

    // The leave: from k96 the ring climbs out the top; the wall stretches into vertical streaks and
    // its wire thins with it, so the exit reads as a smear into rain-streaks, not a cut or a fade.
    const leave = between(k, 96, 111);
    shaft.scale.y = 1 + leave * 1.05;
    frontMat.opacity = 0.85 * (1 - leave);
    backMat.opacity = 0.32 * (1 - leave);
    ringMat.opacity = 1 * (1 - leave);
    ring.visible = ringMat.opacity > 0.02;
    frontLines.visible = frontMat.opacity > 0.02;
    backLines.visible = backMat.opacity > 0.02;

    // Rain: each streak falls through the span, wrapped, its segment top leaning against the fall.
    const pos = rainGeo.attributes.position.array;
    for (let j = 0; j < RAIN; j++) {
      const b = rainBase[j];
      const y =
        ((((b.phase - b.speed * tLocal) % RAIN_SPAN) + RAIN_SPAN) % RAIN_SPAN) - RAIN_SPAN / 2;
      const i = j * 6;
      pos[i] = px(b.x);
      pos[i + 1] = px(y + RAIN_LEN / 2);
      pos[i + 2] = px(b.z);
      pos[i + 3] = px(b.x - RAIN_SLANT);
      pos[i + 4] = px(y - RAIN_LEN / 2);
      pos[i + 5] = px(b.z);
    }
    rainGeo.attributes.position.needsUpdate = true;

    // The rain thins a little with the leave, leaving the streaks the shaft smeared into.
    rainMat.opacity = STREAK * (1 - leave * 0.35);
  }

  return { object, park, play, geometry: { R, SHAFT_BOTTOM, RING_TUBE } };
}
