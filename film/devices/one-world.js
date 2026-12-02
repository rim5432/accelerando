// Stage 5 · slot 15 · the world whole, at the slot's own read — and slot 14's island, born. The terrain is
// the block world of devices/island-model.js — a Minecraft-style floating island built once from a seed, pure
// data — drawn here through devices/island-view.js at half a unit a block, a disc of edge radius DISC_R, turned
// half about inside the mount and turned so its corner stands on the dot. It rises column by column from that
// corner, each at its own time (island-birth.js): a front across the whole island from f1688 while the camera
// holds its overlook — the dot at the frame's lower left, the ground paving itself in toward the upper right —
// the near ground in place before the camera lands on it, the last column in place by f1786, before the lift.
//
// The camera is the table's path (STORYBOARD · Frame 15): the stand through the implosion, a crane up and back
// to an overlook over the start edge that holds while the near ground paves itself in, a descent onto the plain,
// a glide over it toward the pond, a lift off it, turning right, to a beat of sky as the sun crosses, then a
// pull-back to the island seen whole, broadside from its start's side — the film's curve through its centre, the
// head above it, the trail hanging under it, all there since the head's return (systems/curve.js, kept lit
// through slots 14–16). The island is never out of focus and never fogged: its blocks are sharp to the last frame.
//
// The sky's stages are the capture's, read off the decoder, cool throughout: a dark brown dawn as the island is
// born, a dusk held while it paves so the generation's light reads against it, a clear blue through the glide, pale
// as the sun crosses the all-sky beat, dark slate as the island recedes, black space round it in the hold. The bloom
// is the island's own light: a glow that swells from it toward the gate — a gradient, not a speckle (K6).
//
// The mount contract is film/layers/world.html: object, park, play, sharp, flat, soft, facts.
// `play(since)` takes frames since the arrival pulse and is a closed form of `since` alone
// (K2, K8); it also sets the island's sky and light for that instant. Nothing carries state from
// the frame before. Every random value is seeded arithmetic on integers — no Math.random, no clock.
import { BIRTH_CENTRE, BIRTH_FRAME, DOT_Y, GROUND_Y, headAbove } from "/film/devices/world-seed.js";
import { islandModel } from "/film/devices/island-model.js";
import { birthOf, birthSpan, paceOf, settleSpan } from "/film/devices/island-birth.js";
import { makeIslandView } from "/film/devices/island-view.js";
import { makeCameraSystem } from "/film/systems/camera.js";
import { FILM, NODES } from "/film/timing.js";

const DISC_R = 15; // the island's edge radius, world units: half a unit a block, the camera line set on it
const TURN = (-20 * Math.PI) / 180; // the island's heading in its own frame: from its corner at the dot toward the upper right

// The sun: a white disc with a soft halo crossing the all-sky beat (f1830–1851), top-right to top-left, the
// beat the lift's pitch-up holds. Film frames and film px from the frame's top-left, off the capture's arc
// (r 45–48 at 480 wide, a tenth of the frame).
const SUN = {
  keys: [
    { f: 1830.5, x: 900, y: 620, r: 100 },
    { f: 1838, x: 620, y: 1030, r: 110 },
    { f: 1844, x: 380, y: 1000, r: 110 },
    { f: 1851, x: 110, y: 600, r: 100 },
  ],
  halo: 2.4,
};

// The sky's stages, film frames — decoder samples: a dark brown dawn as the island is born (the original
// f1687–1696), a dusk held through the paving so the generation's light reads against it, day breaking under the
// descent, a clear blue through the glide, pale as the sun crosses, dark slate as the island recedes, black space
// round the held island. Before f1686 the quad draws nothing and the void's stars stand behind the birth.
const SKY = [
  { f: 1690, top: "#150D0B", mid: "#2A1A14", bot: "#4A2E22" },
  { f: 1722, top: "#221A1B", mid: "#3E2E29", bot: "#62483B" },
  { f: 1762, top: "#5E8AC6", mid: "#84A6D0", bot: "#A6BEDC" },
  { f: 1800, top: "#6A94C4", mid: "#8FAFCE", bot: "#A2BCD4" },
  { f: 1830, top: "#BDC1D3", mid: "#CBCEd9", bot: "#A3AEC6" },
  { f: 1842, top: "#979EBB", mid: "#C3C6D1", bot: "#AEB2C8" },
  { f: 1852, top: "#6C7C8E", mid: "#6C7C8E", bot: "#6C7C8E" },
  { f: 1862, top: "#1C2836", mid: "#1C2836", bot: "#1C2836" },
  { f: 1876, top: "#040609", mid: "#040609", bot: "#040609" },
];

// The bloom: the island's own light, swelling out of it over the hold's last sixteen frames (since 128–144) —
// its blocks flood with light from the middle and a glow gathers about its silhouette (island-view.js · setBloom): a
// gradient of light about the blocks, never a grid of cubes and never a sheet laid over the frame. The wash
// stops below the gate's white at the window's last frame (K6); the gate carries the peak.
const BLOOM = { from: 128, ramp: 16, to: 0.9 };

const smooth01 = (u) => {
  const v = Math.min(Math.max(u, 0), 1);
  return v * v * (3 - 2 * v);
};

function hexMix(a, b, u) {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ch = (sa, sb) => Math.round(sa + (sb - sa) * u);
  return `#${(
    (ch((pa >> 16) & 255, (pb >> 16) & 255) << 16) |
    (ch((pa >> 8) & 255, (pb >> 8) & 255) << 8) |
    ch(pa & 255, pb & 255)
  )
    .toString(16)
    .padStart(6, "0")}`;
}

const stopsAt = (stops, frame) => {
  let i = 0;
  while (i < stops.length - 2 && frame >= stops[i + 1].f) i++;
  const a = stops[i];
  const b = stops[i + 1];
  const u = smooth01((frame - a.f) / (b.f - a.f));
  return { a, b, u };
};

// The sky's three stops at the instant — a vertical gradient the sky canvas paints.
export function skyAt(frame) {
  const { a, b, u } = stopsAt(SKY, frame);
  return {
    top: hexMix(a.top, b.top, u),
    mid: hexMix(a.mid, b.mid, u),
    bot: hexMix(a.bot, b.bot, u),
  };
}

// Seeded star field, film px: fixed positions and weights; the sky canvas draws them at the
// alpha `starAlphaAt` gives. Screen-fixed — the sky is at infinity, no parallax.
export const STARS = (() => {
  let s = 1999;
  const rand = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const field = [];
  for (let i = 0; i < 130; i++)
    field.push({
      x: Math.round(rand() * 1080),
      y: Math.round(rand() * rand() * 1500),
      w: rand() < 0.2 ? 2 : 1,
      a: 0.3 + rand() * 0.6,
    });
  return field;
})();

export function starAlphaAt(frame) {
  return smooth01((frame - 1846) / 10);
}

// The sun disc's place and strength at the instant, film px; null when the sun is out.
export function sunAt(frame) {
  const keys = SUN.keys;
  if (frame <= keys[0].f || frame >= keys[keys.length - 1].f) return null;
  let i = 0;
  while (i < keys.length - 2 && frame >= keys[i + 1].f) i++;
  const a = keys[i];
  const b = keys[i + 1];
  const u = (frame - a.f) / (b.f - a.f);
  const alpha =
    smooth01((frame - keys[0].f) / 1.5) *
    (1 - smooth01((frame - (keys[keys.length - 1].f - 2)) / 2)) *
    0.98;
  return {
    x: Math.round(a.x + (b.x - a.x) * u),
    y: Math.round(a.y + (b.y - a.y) * u),
    r: Math.round(a.r + (b.r - a.r) * u),
    alpha,
  };
}

export function makeOneWorld(THREE) {
  // The mount's frames, read once. The island's own frame is the dock's (world-seed.js) turned half about. The
  // block the seed came down on is the island's corner — the generation's start — and it stands on the dot, on
  // the film's curve; the island's body lies from there toward the frame's upper right (TURN).
  const rig = makeCameraSystem(THREE);
  const flat = rig.deviceFrame(NODES.find((n) => n.id === "s15"));
  const dock = rig.stationFrameAt((NODES.find((n) => n.id === "s13").change.arrive + 1) / FILM.fps);
  const park = new THREE.Vector3(0, flat.origin.y - dock.origin.y - GROUND_Y, 0);
  const toIsland = (v) => {
    const q = dock.origin
      .clone()
      .add(
        new THREE.Vector3(...v).applyMatrix4(flat.basis.clone().transpose().multiply(dock.basis)),
      )
      .sub(flat.origin)
      .applyMatrix4(flat.basis.clone().transpose())
      .add(park);
    return [-q.x, q.y, -q.z];
  };
  const BIRTH = toIsland([BIRTH_CENTRE[0], DOT_Y, BIRTH_CENTRE[1]]);

  // The island at the disc's footprint, every block DISC_R / radius units: its start block's top on the dot, its
  // heading TURN inside the mount's frame — the camera line is written in the island's own frame.
  const model = islandModel();
  const BLOCK = DISC_R / model.radius;
  const UP = new THREE.Vector3(0, 1, 0);
  const view = makeIslandView(THREE, model, {
    scale: BLOCK,
    births: (b) => birthOf(b, model, { start: BIRTH_FRAME }),
    pace: (b) => paceOf(b, model),
  });
  const place = (x, y, z) =>
    new THREE.Vector3(x, y, z).multiplyScalar(BLOCK).applyAxisAngle(UP, TURN);
  view.object.rotation.y = TURN;
  view.object.position.copy(
    new THREE.Vector3(...BIRTH).sub(place(model.start[0], model.start[1] + 0.5, model.start[2])),
  );
  const crown = Math.max(...model.blocks.map((b) => b.y));

  // The slot's sky: the day's blues (SKY) and the sun's pass (SUN), a quad at the far plane behind the
  // field, drawn first of all; it takes the air only as the island's dawn arrives, so the void's stars
  // stand behind the birth.
  const sky = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      uniforms: {
        top: { value: new THREE.Color() },
        mid: { value: new THREE.Color() },
        bot: { value: new THREE.Color() },
        sun: { value: new THREE.Vector4(-1e4, -1e4, 1, 0) }, // film px from the frame's top-left, its radius, its light
        size: { value: new THREE.Vector2(FILM.width, FILM.height) },
        air: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.9999, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 top;
        uniform vec3 mid;
        uniform vec3 bot;
        uniform vec4 sun;
        uniform vec2 size;
        uniform float air;
        varying vec2 vUv;
        void main() {
          vec3 sky = vUv.y < 0.5 ? mix(bot, mid, vUv.y * 2.0) : mix(mid, top, (vUv.y - 0.5) * 2.0);
          vec2 px = vec2(vUv.x * size.x, (1.0 - vUv.y) * size.y); // film px from the frame's top-left
          float d = length(px - sun.xy) / sun.z;
          float disc = 1.0 - smoothstep(0.55, 1.0, d);
          float halo = 0.5 * (1.0 - smoothstep(0.0, 3.0, d)) * (1.0 - disc);
          gl_FragColor = vec4(mix(sky, vec3(1.0), disc * sun.w) + vec3(halo * sun.w), air);
          #include <colorspace_fragment>
        }
      `,
      transparent: true,
      depthWrite: false,
    }),
  );
  sky.frustumCulled = false;
  sky.renderOrder = -1e6;

  function play(since) {
    const frame = since + 1744;
    const now = skyAt(frame);
    view.setFrame(frame); // the birth: each block at its own frame, the water's waves on the same clock
    view.setSky(now.top, now.mid, now.bot); // the water mirrors the sky over it
    view.setBloom(BLOOM.to * smooth01((since - BLOOM.from) / BLOOM.ramp));
    sky.material.uniforms.top.value.set(now.top);
    sky.material.uniforms.mid.value.set(now.mid);
    sky.material.uniforms.bot.value.set(now.bot);
    sky.material.uniforms.air.value = smooth01((frame - 1686) / 8);
    const sun = sunAt(frame);
    sky.material.uniforms.sun.value.set(
      sun ? sun.x : -1e4,
      sun ? sun.y : -1e4,
      sun?.r ?? 1,
      sun?.alpha ?? 0,
    );
  }

  // The island in its own frame, turned half about inside the mount's; the sky is the frame's own.
  const island = new THREE.Group();
  island.rotation.y = Math.PI;
  island.add(view.object);
  const object = new THREE.Group();
  object.add(sky, island);

  const sharp = new THREE.Vector3(...BIRTH);

  const moduleFacts = {
    island: {
      block: BLOCK,
      blocks: model.blocks.length,
      columns: model.stats.columns,
      trees: model.stats.trees,
      start: model.start,
      crown,
      bottom: model.bottom,
    },
    birth: {
      first: BIRTH_FRAME,
      last: birthSpan(model, { start: BIRTH_FRAME }),
      settled: settleSpan(model, { start: BIRTH_FRAME }),
    },
    bloom: BLOOM,
    sky: SKY,
    sun: SUN,
    stars: STARS.length,
  };

  // Six-key mount contract (film/layers/world.html): object, park, play, sharp, flat, soft. The pen holds the
  // film's head where slot 14 left it, on the curve above the island (world-seed.js · headAbove). The island takes
  // no depth blur: the clock's focus pull would land mid-descent, and a blur over the field hazed every block.
  return {
    object,
    park,
    play,
    pen: () => headAbove(rig),
    sharp,
    flat: true,
    soft: () => 0,
    facts: moduleFacts,
  };
}
