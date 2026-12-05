// Stage 5 · slots 14–18 · one world. Two terrains stand in the same mount: slot 14's pixel island, born from its
// corner from f1688 and whole by f1786 (island-model.js, island-view.js, island-birth.js); and the continent, a
// 601 × 601 Minecraft-style world at half a unit a block — eight biomes, twenty materials, an r 300 block rim,
// broken keel and islets — built once from seed 1728 (devices/continent/). The continent grows out of the island's far
// shore from f1756 — the site itself stands in the void, 75 blocks off the nearest land — its front keyed to stay
// 85–108 blocks ahead of the camera that flies it, and is whole by f1912 (stage5/C77); its shore is the island's far
// shore, so the cut never shows a second birth. The island keeps its own square tiles; the continent's faces are flat,
// one tone a tile, the generation grid over them.
//
// The camera is the table's path (STORYBOARD · Frames 14–17). Slot 14 keeps the stand through the lineage's last
// cycles, cranes up and back to an overlook off the island's corner while the island paves itself in, then lifts
// 18 u into the join and holds there. Slot 15 takes that lift mid-move over the island — the island whole under
// the craft, its underside and skyline readable, the lens opening from 38° to 66° — and descends to the continent's
// river mouth; from there it is the probe's own line, up the river through the lake and the gorge to the col
// (f1790–f1875), then lifts off it and climbs to a 460 u rest above the range's north side. Slot 16 holds that
// top-down rest with the whole continent and the island at its foot, the land's own light gathering after the
// world has been seen, and carries the open lens through the white gate. Slot 17 drops out of the white over the
// continent's north slope and turns under black to the stand slot 18 opens on; the lens closes to 38° there. Slot
// 18 raises the same pixel island, whole, under the proof's last state — no second terrain.
//
// The sky is one sky for both bodies: dark brown over the island's birth, blue through the continent's flight,
// pale as the light gathers, white at the gate, black space round the island's return. The bloom is the world's
// own light: a gradient, not a speckle (K6); the halo is fitted to the continent's body after f2004, not to a
// bounding box, so the step out of the white is the world in a rim of light with the corners dark.
//
// The mount contract is film/layers/world.html: object, park, play, sharp, flat, soft, facts.
// `play(since)` takes frames since the arrival pulse and is a closed form of `since` alone
// (K2, K8); it also sets the world's sky and light for that instant. Nothing carries state from
// the frame before. Every random value is seeded arithmetic on integers — no Math.random, no clock.
import { BIRTH_CENTRE, BIRTH_FRAME, DOT_Y, GROUND_Y, headAbove } from "/film/devices/world-seed.js";
import { islandModel } from "/film/devices/island-model.js";
import { birthOf, birthSpan, paceOf, settleSpan } from "/film/devices/island-birth.js";
import { makeIslandView } from "/film/devices/island-view.js";
import { BLOCK as CONTINENT_BLOCK } from "/film/devices/continent/config.js";
import { birthTimes } from "/film/devices/continent/birth.js";
import { buildWorld } from "/film/devices/continent/field.js";
import { bakeShade } from "/film/devices/continent/shade.js";
import { makeWorldView } from "/film/devices/continent/view.js";
import { BIRTH as CONTINENT_BIRTH, PLACE } from "/film/devices/continent/place.js";
import { LENS, makeCameraSystem } from "/film/systems/camera.js";
import { FILM, GATES, NODES } from "/film/timing.js";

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

// The wash over slot 16, from its first frame to the gate's: one share of the window gone by, eased in (`power`: slow
// to gather, quick to close). The island's own bloom swells through the rise (`bloom`: until which share, from BLOOM.to
// to `end`); late, its blocks bleach to the gate's paper (`bleach`) while a halo lights about its outline and then
// spreads (`halo`: from which share it spreads, how steeply, and its width beyond the outline, in the island's own
// radii, as it lights and at the gate; it lights as it grows, full by a third of its spread) — a tail that thins into
// the dark with no edge of its own, short of the frame's corners: the gate carries the peak (K6).
const HOLD = NODES.find((n) => n.id === "s16");
const GATE = GATES.find((gate) => gate.kind === "white");
const WASH = {
  power: 1.6,
  bloom: { until: 0.8, end: 1.05 },
  bleach: [0.86, 1.02],
  halo: { from: 0.4, power: 3, width: [0.12, 0.6] },
  // the continent's halo (one-world.js · fitHaloToContinent): its outline so many of the land's spread about its
  // centre, its tail so many island-radii wide at the full — a glow about the body, short of the frame's corners
  continent: { spread: 1.5, tail: 4 },
};
// Out of the white, over slot 17 (stage5/A37): the wash sinks back — the blocks take their colour again, the bloom
// eases and the halo draws in to the rim of light the island hangs in; then, through the drop, the light drains
// (`bloom`, `halo`: as it hangs and as the camera nears the ground; `gone`: the frame the rim is out by), so the
// ground opens clear under the camera with no veil on it (stage5/A31).
const FALL = NODES.find((n) => n.id === "s17");
const SETTLE = { frames: 18, flood: 0.12, bloom: [0.7, 0.25], halo: [0.55, 0.22], gone: 110 };
// The return under slot 18: the frame the island is back in the picture, the frame it is at rest by, how far below its
// place it starts, and the light it carries there (`bloom` the glow about its blocks, `flood` the light in them).
const RETURN = { f0: 2372, till: 2412, drop: 16, bloom: 0.2, flood: 0.1 };
export const ISLAND_RETURN = RETURN.f0; // the mount's gate reads it (film/layers/world.html)
// The light that swells out of the land (stage5 · slot 16): with the continent under the line the whole world is
// seen in its colours through the climb and at the rest, and the light gathers from the rest to the gate — over the
// frames the wash takes to reach the land's rim, so the two arrive together.
const LIGHT = { from: 2004, over: 28 };
// The survey (stage5/T12 trial): after slot 16 settles, a diagonal wave of 32-block macro-chunks crosses the
// continent from north to south. It is light and seam only — the land never moves — so it cannot bring back the
// birth's columns or holes; it ends before the wash takes the frame.
const SCAN = { f0: 1960, f1: 2004, z0: 40, z1: -300 };
const scanAt = (frame) => {
  const p = Math.min(Math.max((frame - SCAN.f0) / (SCAN.f1 - SCAN.f0), 0), 1);
  const ramp = Math.min(Math.max((frame - SCAN.f0) / 8, 0), 1);
  const fade = Math.min(Math.max((SCAN.f1 - frame) / 8, 0), 1);
  return [SCAN.z0 + (SCAN.z1 - SCAN.z0) * p, ramp * fade];
};
const BLACK = GATES.find((gate) => gate.kind === "black");
const between = (a, b, u) => a + (b - a) * u;

const smooth01 = (u) => {
  const v = Math.min(Math.max(u, 0), 1);
  return v * v * (3 - 2 * v);
};
const quintic = (u) => {
  const v = Math.min(Math.max(u, 0), 1);
  return v * v * v * (v * (v * 6 - 15) + 10);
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
        glow: { value: new THREE.Vector3(0.12, 0, 0) }, // the halo's width beyond the outline, in the island's radii; its strength; how round it has grown
        centre: { value: new THREE.Vector2() }, // the island's centre on the picture, film px
        unit: { value: 1 }, // film px a world unit takes at the island's depth
        extent: { value: new THREE.Vector2(1, 1) }, // the island's half-extents on the picture, world units
        paper: { value: new THREE.Color("#F5F2EC") }, // the gate's own: the wash lands where the gate takes over
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.999999, 1.0); // at the far plane: a nearer value hides all that stands beyond 333 u
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 top;
        uniform vec3 mid;
        uniform vec3 bot;
        uniform vec4 sun;
        uniform vec2 size;
        uniform float air;
        uniform vec3 glow;
        uniform vec2 centre;
        uniform float unit;
        uniform vec2 extent;
        uniform vec3 paper;
        varying vec2 vUv;
        void main() {
          vec3 sky = vUv.y < 0.5 ? mix(bot, mid, vUv.y * 2.0) : mix(mid, top, (vUv.y - 0.5) * 2.0);
          vec2 px = vec2(vUv.x * size.x, (1.0 - vUv.y) * size.y); // film px from the frame's top-left
          vec2 rel = (px - centre) / unit; // from the island's centre, world units at its depth
          vec2 oval = rel / extent; // the island's own radii: its outline as the hold's camera sees it
          float afar = length(mix(oval, rel / extent.x, glow.z)); // its own shape as it lights, round as it spreads
          float tail = max(afar - 1.0, 0.0) / glow.x; // beyond the outline, in the halo's widths
          sky = mix(sky, paper, glow.y * exp(-3.0 * tail * tail));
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
    // The continent, from its first frame to the black gate — through slot 17's fall, out with the island as
    // the camera throws them both off the picture, and the gate covers.
    continent.visible = frame >= PLACE.from && frame < BLACK.f0;
    if (continent.visible) {
      if (!continentView) buildContinent();
      continentView.birth(frame - CONTINENT_BIRTH.first);
      const [scanZ, scanAmt] = scanAt(frame);
      continentView.setScan(scanZ, scanAmt);
      continentView.setSky(now.top, now.mid, now.bot); // the one sky: its water mirrors what the island's does
    }
    lastSince = since;
    // The wash: the share of slot 16 gone by to the gate, eased in.
    const gone = Math.min(Math.max((frame - HOLD.f0) / (GATE.f0 - HOLD.f0), 0), 1);
    const wash = gone ** WASH.power;
    const { bloom, bleach, halo } = WASH;
    // `back`: how far the wash has sunk back since the gate; `off`: how far the light has drained since.
    const back = smooth01((frame - FALL.f0) / SETTLE.frames);
    const off = smooth01((frame - FALL.f0 - SETTLE.frames) / (SETTLE.gone - SETTLE.frames));
    // `again`: how far the island has risen back under slot 18, from below its place to rest in it.
    const again = quintic((frame - RETURN.f0) / (RETURN.till - RETURN.f0));
    const light = smooth01((frame - LIGHT.from) / LIGHT.over); // 1 from LIGHT's end on: slots 17 and 18 as before
    const bloomAt =
      light *
      between(
        between(
          between(
            BLOOM.to * smooth01((since - BLOOM.from) / BLOOM.ramp) +
              (bloom.end - BLOOM.to) * smooth01(wash / bloom.until),
            SETTLE.bloom[0],
            back,
          ),
          SETTLE.bloom[1],
          off,
        ),
        RETURN.bloom,
        again,
      );
    const floodAt = between(
      between(smooth01((wash - bleach[0]) / (bleach[1] - bleach[0])), SETTLE.flood, back),
      RETURN.flood,
      again,
    );
    view.setBloom(bloomAt);
    view.setFlood(floodAt);
    if (continentView) {
      continentView.setBloom(bloomAt); // the island's own wash (stage5/A36), the same value this instant
      continentView.setFlood(floodAt);
    }
    const spread = Math.min(Math.max((wash - halo.from) / (1 - halo.from), 0), 1) ** halo.power;
    sky.material.uniforms.glow.value.set(
      between(between(halo.width[0], halo.width[1], spread), SETTLE.halo[1], back) * haloScale,
      between(smooth01(spread / 0.35), SETTLE.halo[0], back) * (1 - off),
      spread,
    );
    sky.material.uniforms.top.value.set(now.top);
    sky.material.uniforms.mid.value.set(now.mid);
    sky.material.uniforms.bot.value.set(now.bot);
    // The sky quad is the island's own sky through its day; under slot 18 it stays out, and the void's stars stand.
    sky.material.uniforms.air.value = frame >= BLACK.f0 ? 0 : smooth01((frame - 1686) / 8);
    const sun = sunAt(frame);
    sky.material.uniforms.sun.value.set(
      sun ? sun.x : -1e4,
      sun ? sun.y : -1e4,
      sun?.r ?? 1,
      sun?.alpha ?? 0,
    );
    // The rise: from its return's first frame the mount has set the island at its place for this instant; it starts a
    // drop below and rises to rest there — the frame's alone. Before that frame the island stands in its place, as
    // slots 15–17 have it: the drop is the return's, and taken without the gate it lowers the whole island.
    if (frame >= RETURN.f0) object.position.y -= RETURN.drop * (1 - again);
  }

  // The island in its own frame, turned half about inside the mount's; the sky is the frame's own.
  const island = new THREE.Group();
  island.rotation.y = Math.PI;
  island.add(view.object);

  // The continent under slot 15's line (place.js): the world, its light, its meshes and its view are seconds of
  // work, so they stand up on the first instant of their own and no earlier frame — no span start, no load —
  // pays for them. From then on the continent is a pure function of the instant (K2, K8). The birth law is
  // CONTINENT_BIRTH's: the world grows out of the site in every direction, the front keyed to stay ahead of the
  // camera that flies it, one pace for the whole land and the generation grid's own lead and fade (stage5/C77).
  // The wash (stage5/A36) reaches it through the same values the island's takes, in and out — slot 16's swell and
  // bleach, slot 17's sink back and drain — and its water reads the island's sky, so there is one sky over the one
  // world.
  const LAW = {
    start: PLACE.site,
    axis: CONTINENT_BIRTH.axis,
    radial: CONTINENT_BIRTH.radial,
    front: CONTINENT_BIRTH.front,
    jitter: CONTINENT_BIRTH.jitter,
    checker: CONTINENT_BIRTH.checker,
    seed: CONTINENT_BIRTH.seed,
    rise: CONTINENT_BIRTH.rise,
    lift: CONTINENT_BIRTH.lift,
    far: CONTINENT_BIRTH.far,
    grid: CONTINENT_BIRTH.grid,
  };
  let continentView = null;
  let lastSince = -1744; // the last instant play ran at, frames since the pulse: `pass` feeds the view with it
  const buildContinent = () => {
    const world = buildWorld({ R: 300 });
    world.birth = birthTimes(world, LAW); // before meshing: the mesh bakes the birth to a byte
    continentView = makeWorldView(THREE, world, bakeShade(world), {
      law: LAW,
      sky: false,
      clouds: false,
    });
    // A block b stands at centre + Ry(phi)·(b − site)·CONTINENT_BLOCK: the view scales by the block itself
    // (makeWorldView), so it is offset by the site at that block and the group stays at the island's unit.
    continentView.object.position.set(
      -PLACE.site[0] * CONTINENT_BLOCK,
      0,
      -PLACE.site[1] * CONTINENT_BLOCK,
    );
    continent.add(continentView.object);
    fitHaloToContinent(world); // the halo leaves the island's small box: it rings the whole continent from here on
  };
  const continent = new THREE.Group();
  continent.position.set(PLACE.centre[0], PLACE.y0, PLACE.centre[1]);
  continent.rotation.y = PLACE.phi;
  continent.visible = false;
  island.add(continent);

  const object = new THREE.Group();
  object.add(sky, island);

  // The halo's frame: the subject's outline as the camera sees it at slot 16's rest — its box on that picture, the
  // world point at the box's centre and a world unit at its depth — fitted from the table's resting pose
  // and the mount's own placement (film/layers/world.html). As the sky is drawn the centre is carried to the picture
  // again through the live camera, so the halo stands on its subject wherever the camera is. The island's blocks fit
  // it until the continent stands; the rest holds the whole continent with the island small at its foot, so the fit
  // is then taken again from the continent's own box — the glow rings what the wash bleaches (stage5 · slot 16).
  const rest = rig.poseAt((HOLD.camera.path.poses.at(-1).f - 1) / FILM.fps + 1e-6);
  object.quaternion.setFromRotationMatrix(flat.basis);
  object.position.copy(flat.origin).sub(park.clone().applyQuaternion(object.quaternion));
  object.updateMatrixWorld(true);
  const lens = new THREE.PerspectiveCamera(LENS.fov, FILM.width / FILM.height, LENS.near, LENS.far);
  rig.applyPose(lens, rest);
  const read = new THREE.Vector3();
  const matrix = new THREE.Matrix4();
  const box = new THREE.Box2();
  let depth = 0;
  let count = 0;
  for (let i = 0; i < view.mesh.count; i += 3) {
    read
      .setFromMatrixPosition(matrix.fromArray(view.mesh.instanceMatrix.array, i * 16))
      .applyMatrix4(view.mesh.matrixWorld);
    depth -= read.clone().applyMatrix4(lens.matrixWorldInverse).z;
    box.expandByPoint(read.project(lens));
    count++;
  }
  depth /= count;
  const tan = Math.tan((LENS.fov * Math.PI) / 360);
  const centre = new THREE.Vector3();
  const halo = sky.material.uniforms;
  let haloScale = 1; // the width is named in the island's radii: a wider subject keeps it a width of the world
  const fitHalo = (half, at) => {
    centre.copy(
      object.worldToLocal(
        new THREE.Vector3(at.x, at.y, 0.5)
          .unproject(lens)
          .sub(lens.position)
          .normalize()
          .multiplyScalar(depth)
          .add(lens.position),
      ),
    );
    halo.extent.value.set(half.x * depth * tan * (FILM.width / FILM.height), half.y * depth * tan);
  };
  fitHalo(
    new THREE.Vector2((box.max.x - box.min.x) / 2, (box.max.y - box.min.y) / 2),
    box.getCenter(new THREE.Vector2()),
  );
  // The continent's re-fit: the land's own columns through the same rest pose — its centre where they are centred
  // on the picture, its outline WASH.continent.spread of their spread about that (the body: its box would take the
  // whole frame), its depth their mean.
  const fitHaloToContinent = (world) => {
    continentView.object.updateWorldMatrix(true, false);
    const sum = new THREE.Vector2();
    const square = new THREE.Vector2();
    depth = 0;
    let count = 0;
    for (let i = 0; i < world.inside.length; i += 3) {
      if (!world.inside[i] && !world.isle[i]) continue;
      read.set(world.xOf(i), world.heights[i], world.zOf(i));
      continentView.object.localToWorld(read);
      depth -= read.clone().applyMatrix4(lens.matrixWorldInverse).z;
      read.project(lens);
      sum.x += read.x;
      sum.y += read.y;
      square.x += read.x * read.x;
      square.y += read.y * read.y;
      count++;
    }
    depth /= count;
    const at = sum.divideScalar(count);
    const spread = square.divideScalar(count).sub(at.clone().multiply(at));
    spread.set(Math.sqrt(spread.x), Math.sqrt(spread.y)); // Vector2 has no map: a throw here leaves the build's frame empty
    fitHalo(spread.multiplyScalar(WASH.continent.spread), at);
    haloScale = (WASH.continent.tail * DISC_R) / halo.extent.value.x; // a land's rim is a broader light than an isle's
  };
  sky.onBeforeRender = (renderer, scene, camera) => {
    const at = object.localToWorld(read.copy(centre));
    const far = -at.clone().applyMatrix4(camera.matrixWorldInverse).z;
    at.project(camera);
    halo.centre.value.set(((at.x + 1) / 2) * FILM.width, ((1 - at.y) / 2) * FILM.height);
    halo.unit.value =
      FILM.height / 2 / (Math.tan(((camera.fov ?? LENS.fov) * Math.PI) / 360) * far); // the lens the table names this instant
  };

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
    wash: WASH,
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
    // The continent's view reads the eye once its pose stands (as the probe's update does): the camera is
    // world, `t` the instant's seconds — the water's waves and nothing else move on it.
    pass: (_renderer, camera) => {
      if (continentView) continentView.update(camera, lastSince / FILM.fps);
    },
    pen: (since) => (since + 1744 >= BLACK.f0 ? null : headAbove(rig)), // from slot 18 the head is the rig's own
    sharp,
    flat: true,
    soft: () => 0,
    facts: moduleFacts,
  };
}
