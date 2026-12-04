// The wake: the trail the head leaves through a dash, and the embers off it, in the world rather
// than on the picture (stage3/T3.3 · C26). The beam layer's trail was drawn at the head's projected
// place — a ribbon whose width was an index ramp in picture px — so it measured the same whether the
// stretch stood near the camera or far behind the board: at the slot 5 arrival the line ran across
// the board's face, over the year, and its sparks sat at one size on top of both, and the shot read
// flat. A trail is a thing of the world: the set cuts it off where the set stands in front of it,
// and its thickness answers to its depth.
//
// Both come from the stretch `systems/beam.js` already names (`trailAt`, `sparksAt`):
//   - the ribbon: a camera-facing band along the head's last TRAIL seconds, a hair at its tail and
//     full at the head, `beam-pink` at the tail and `core` at the head, its light falling away once
//     the head has struck (the band is the motion, the line the light's wake — C107);
//   - the embers: the sparks as points of the world, dropped where the head was, each with its own
//     size, the ones further off smaller and the board in front of them hiding them.
//
// Widths are named in picture px at a station's depth and brought to the world where the point
// stands (a station's px is `PIXEL`; a px at any depth is `depth / reach`). The attenuation is
// softened by `EYE` — a light's trail reads at a hair's width through a dash, and a thickness that
// fell off with the full inverse of depth vanished at the whip (stage3/C26).
import { FILM } from "/film/timing.js";
import { LENS, PIXEL } from "./camera.js";
import { PALETTE } from "./tokens.js";

const RINGS = 41; // vertices along the ribbon: the trail's SAMPLES + 1
const HEAD_PX = 2.4; // px across the ribbon's half-width at the head, at a station's depth
const TAIL_PX = 0; // the same at its tail: the ribbon narrows to a point, it leaves rather than cuts
const TAIL_BEND = 1.3; // the taper's shape: the tail thins faster than it runs
const EYE = 0.45; // of the inverse depth the width answers to: 1 is a world of true thickness, 0 a picture's
const HEAD_CORE = 0.8; // of the ribbon's length where the head's white has taken the band
const WAKE_LIGHT = 0.15; // how much of the ribbon's light stands once the head has struck (the line), for the six frames it is given (C52)
const WAKE = 6; // frames the trail takes to cool once the head stops (mirrors beam.js · WAKE)
const RING_HOLD = 6; // frames the head-side rings hold past the tail's cool-out: the stretch cools end to end, not as one dimming pass (stage2/C131 · sys-09)
const WIDEST = 7; // px, the ribbon's half-width at its widest: a burst's tight stand must not draw a stick

export function makeWake(THREE, rig, beam, camera) {
  // The lens beats: a px at a depth is `depth / reach` at the lens the frame holds, so both
  // conversions read the camera's own fov — applyPose sets it before this update — not the default.
  const reachAt = () => FILM.height / 2 / Math.tan(((camera.fov ?? LENS.fov) * Math.PI) / 360);
  // A width named in px, as the world sees it where the point stands: a px at a depth, softened.
  const pxAt = (depth) => {
    const reach = reachAt();
    return Math.pow((PIXEL * reach) / Math.max(depth, 1e-3), EYE) * (depth / reach);
  };

  // The ribbon's buffers stand once; every instant rewrites them. Two vertices a ring (the band's
  // two sides), the ring's own light, and the strip's triangles. The colour runs pink at the tail
  // and white at the head, so the band reads as light and not as a line of paint.
  const positions = new Float32Array(RINGS * 2 * 3);
  const colours = new Float32Array(RINGS * 2 * 3);
  const lights = new Float32Array(RINGS * 2);
  // The streak the head lays is red and the road it leaves is pale (C53): ember at its tail, the head
  // hot toward core, so the seam between the two is where the red has already gone out.
  const ember = new THREE.Color(PALETTE.ember);
  const shades = [ember.clone(), ember.clone().lerp(new THREE.Color(PALETTE.core), 0.3)];
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("colour", new THREE.BufferAttribute(colours, 3));
  geometry.setAttribute("light", new THREE.BufferAttribute(lights, 1));
  const index = [];
  for (let k = 0; k < RINGS - 1; k++) {
    const a = k * 2;
    index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  geometry.setIndex(index);
  const ribbon = new THREE.Mesh(
    geometry,
    new THREE.ShaderMaterial({
      vertexShader: `
        attribute vec3 colour;
        attribute float light;
        varying vec3 vColour;
        varying float vLight;
        void main() {
          vColour = colour;
          vLight = light;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        varying vec3 vColour;
        varying float vLight;
        void main() {
          gl_FragColor = vec4(vColour, vLight);
          #include <colorspace_fragment>
        }`,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  ribbon.frustumCulled = false;

  // The embers: one point a spark, its place, its size in world units, its light. A point shader is
  // the only way to keep a size to a vertex — the built-in points draw every spark at one radius.
  const SPARKS = 56; // beam.js · SPARKS
  const slit = new Float32Array(SPARKS * 3);
  const sizes = new Float32Array(SPARKS);
  const alphas = new Float32Array(SPARKS);
  const sparks = new THREE.BufferGeometry();
  sparks.setAttribute("position", new THREE.BufferAttribute(slit, 3));
  sparks.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
  sparks.setAttribute("alpha", new THREE.BufferAttribute(alphas, 1));
  const emberMaterial = new THREE.ShaderMaterial({
    uniforms: { reach: { value: reachAt() } },
    vertexShader: `
        attribute float size;
        attribute float alpha;
        uniform float reach;
        varying float vAlpha;
        void main() {
          vAlpha = alpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * reach / -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,
    fragmentShader: `
        varying float vAlpha;
        void main() {
          vec2 c = gl_PointCoord - vec2(0.5);
          float r = dot(c, c);
          if (r > 0.25) discard;
          gl_FragColor = vec4(vec3(0.95, 0.86, 0.84), vAlpha * (1.0 - 2.0 * r)); // pale beads on the thread, as the reference has them (C53)
          #include <colorspace_fragment>
        }`,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const embers = new THREE.Points(sparks, emberMaterial);
  embers.frustumCulled = false;

  const group = new THREE.Group();
  group.add(ribbon, embers);
  group.visible = false;

  const left = new THREE.Vector3();
  const through = new THREE.Vector3();
  const across = new THREE.Vector3();
  const at = new THREE.Vector3();
  const ahead = new THREE.Vector3();
  const tint = new THREE.Color();

  function update(t) {
    emberMaterial.uniforms.reach.value = reachAt();
    const trail = beam.trailAt(t);
    const dust = beam.sparksAt(t);
    group.visible = Boolean(trail) || dust.length > 0;
    if (!group.visible) return;
    ribbon.visible = Boolean(trail);
    if (trail) {
      const { points, fade, live, since, cool, hold, light: lightOf } = trail;
      // A slot may name its own cooling (the clock's `trail`): the frames its wake takes to cool,
      // the frames its head-side rings hold past the tail, and the line's standing light. The film's
      // own are WAKE, RING_HOLD and WAKE_LIGHT.
      const coolFor = cool ?? WAKE;
      const holdFor = hold ?? RING_HOLD;
      const standFor = lightOf ?? WAKE_LIGHT;
      const last = points.length - 1;
      // The band is the motion and the line the wake (C107): while the dash lasts the band burns at
      // its own light, and once the head has struck only the line's faint light stands and cools.
      const light = fade * (standFor + (1 - standFor) * live);
      for (let k = 0; k <= last; k++) {
        at.copy(points[k]);
        ahead.copy(points[Math.min(k + 1, last)]);
        left.copy(points[Math.max(k - 1, 0)]);
        through.copy(ahead).sub(left).normalize();
        across.copy(camera.position).sub(at).normalize();
        left.copy(through).cross(across);
        if (left.lengthSq() < 1e-8) left.set(0, 1, 0).cross(through);
        left.normalize();
        const u = k / last;
        const depth = at.distanceTo(camera.position);
        const half = Math.min(
          WIDEST,
          pxAt(depth) * (TAIL_PX + (HEAD_PX - TAIL_PX) * Math.pow(u, TAIL_BEND)),
        );
        for (let side = 0; side < 2; side++) {
          const v = (k * 2 + side) * 3;
          positions[v] = at.x + left.x * half * (side ? -1 : 1);
          positions[v + 1] = at.y + left.y * half * (side ? -1 : 1);
          positions[v + 2] = at.z + left.z * half * (side ? -1 : 1);
        }
        // The tail leaves in nothing; the head burns core; a light that stopped would read as a stick.
        tint
          .copy(shades[0])
          .lerp(shades[1], Math.min(1, Math.max(0, (u - (1 - HEAD_CORE)) / HEAD_CORE)));
        // The tail lets go first: the head-side rings hold a short band past it, so the stretch
        // The ring is the head-side of the wake (C107): its beads stand past the tail and cool with it,
        // a window long the line, and a quarter of it the ring — while the band is the motion, and at
        // the hold the line alone (stage4/C46). The ring's light carries the line's own, so the wake's
        // brightest moment is its shortest, at the strike, and every frame of the cool has its own.
        // The hold and the cool scale the window's cooling (stage5 · s13).
        const ringAge = Math.max(0, since + holdFor * (1 - u));
        const ringFade = Math.max(0, 1 - ringAge / coolFor);
        const glow = light * ringFade * Math.min(1, 1.3 * Math.pow(u, 1.1));
        for (let side = 0; side < 2; side++) {
          const v = (k * 2 + side) * 3;
          colours[v] = tint.r;
          colours[v + 1] = tint.g;
          colours[v + 2] = tint.b;
          lights[k * 2 + side] = glow;
        }
      }
      geometry.attributes.position.needsUpdate = true;
      geometry.attributes.colour.needsUpdate = true;
      geometry.attributes.light.needsUpdate = true;
    }
    // The embers: their places are of the world, their sizes of the world, so a spark behind the board
    // is hidden and one further off is smaller. Their sideways reach is beam.js's, in station px.
    for (let i = 0; i < SPARKS; i++) {
      const spark = dust[i];
      if (!spark) {
        alphas[i] = 0;
        continue;
      }
      at.copy(spark.at);
      ahead.copy(spark.ahead);
      through.copy(ahead).sub(at).normalize();
      across.copy(camera.position).sub(at).normalize();
      left.copy(through).cross(across);
      if (left.lengthSq() < 1e-8) left.set(0, 1, 0).cross(through);
      left.normalize();
      const v = i * 3;
      const depth = at.distanceTo(camera.position);
      const offset = spark.off * pxAt(depth);
      slit[v] = at.x + left.x * offset;
      slit[v + 1] = at.y + left.y * offset;
      slit[v + 2] = at.z + left.z * offset;
      sizes[i] = pxAt(depth) * spark.size;
      alphas[i] = 0.3 * spark.left; // a shimmer on the thread, not beads beside it (C53)
    }
    sparks.attributes.position.needsUpdate = true;
    sparks.attributes.size.needsUpdate = true;
    sparks.attributes.alpha.needsUpdate = true;
  }

  return { object: group, update };
}
