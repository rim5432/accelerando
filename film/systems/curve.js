// The curve: the clock made solid (stage0/K19). A date's `u` decides its window, not its height;
// the run and rise are the framing's (stage2/A30–A31).
//
// The run is eight units to a year. A station's frame is six units wide, and the camera's legs
// between stations need the room; at a quarter of a unit a year the origin lay under the
// Perceptron's slab (stage2/A16).
import { CLOCK, FILM } from "/film/timing.js";
import { PALETTE } from "./tokens.js";

const STEEPNESS = 12; // over the span: the rise doubles about every four years and a half of the run
export const RUN = 160; // world units from the origin to the end
export const RISE = 240; // world units
const TUBE_RADIUS = 1.5; // px of the film, at every depth: a 3 px line with a 2 px core inside it (frame.md · Materials)

export const heightAt = (s) => (Math.exp(STEEPNESS * s) - 1) / (Math.exp(STEEPNESS) - 1);
export const shadeAt = (y) => 0.55 + 0.45 * Math.min(Math.max(y / RISE, 0), 1); // of the tube's colour: the last years brightest
export const paramAtHeight = (y) =>
  Math.log(1 + (y / RISE) * (Math.exp(STEEPNESS) - 1)) / STEEPNESS; // heightAt, read the other way
export const paramOf = (node) => (node.at - CLOCK.base) / CLOCK.span;

export function makeCurve(THREE) {
  const pointAt = (s) => new THREE.Vector3(s * RUN, heightAt(s) * RISE, 0);
  const tangentAt = (s) =>
    pointAt(Math.min(s + 1e-4, 1))
      .sub(pointAt(Math.max(s - 1e-4, 0)))
      .normalize();
  return { pointAt, tangentAt };
}

// The curve as the film draws it: emissive, brighter where steep — brightness follows height, so
// the last years are brightest and the origin dimmest — with a 2 px core in the tube (frame.md ·
// Light, Materials). One radius at every depth: the tube is built a unit wide, and its shader brings
// every ring to `TUBE_RADIUS` px about the ring's centre.
//
// Until the reveal only the ridden stretch draws, running off-screen behind the head; the stretch
// ahead is clipped ring by ring, not deleted, so the whole geometry stands ready for the pull-back.
// `setWindow(cut, reveal, dim)`: with `reveal` false every ring past `cut` is moved out of the clip.
export function makeCurveTube(THREE, curve, segments = 320) {
  const path = new THREE.CatmullRomCurve3(
    Array.from({ length: 161 }, (_, i) => curve.pointAt(i / 160)),
  );
  const SIDES = 9; // vertices to a ring of the tube
  const tubes = [];
  // The ring's clock place, read back off its own height: the tube is built on an arc-length spline,
  // whose run and height both bunch up near the steep end, so neither the ring's x nor its index
  // lines up with the clock parameter the head rides on. Height is monotonic in the clock, so invert
  // the height curve to name each ring's place on the clock.
  const HEIGHT_K = Math.exp(STEEPNESS) - 1;
  const sAtY = (y) => Math.log(1 + Math.min(Math.max(y / RISE, 0), 1) * HEIGHT_K) / STEEPNESS;
  const tube = (radius, color, lift) => {
    const geometry = new THREE.TubeGeometry(path, segments, 1, SIDES - 1, false);
    const rings = geometry.getAttribute("position").count / SIDES;
    const centres = new Float32Array(rings * SIDES * 3);
    const places = new Float32Array(rings * SIDES * 3);
    const shades = new Float32Array(rings * SIDES * 3);
    const centre = new THREE.Vector3();
    for (let i = 0; i < rings; i++) {
      path.getPointAt(i / segments, centre);
      const shade = shadeAt(centre.y) + lift;
      const place = sAtY(centre.y);
      for (let j = 0; j < SIDES; j++) {
        centres.set([centre.x, centre.y, centre.z], (i * SIDES + j) * 3);
        places.set([place, 0, 0], (i * SIDES + j) * 3);
        shades.set([color.r * shade, color.g * shade, color.b * shade], (i * SIDES + j) * 3);
      }
    }
    geometry.setAttribute("centre", new THREE.BufferAttribute(centres, 3));
    geometry.setAttribute("place", new THREE.BufferAttribute(places, 3));
    geometry.setAttribute("shade", new THREE.BufferAttribute(shades, 3));
    const mesh = new THREE.Mesh(
      geometry,
      new THREE.ShaderMaterial({
        uniforms: {
          radius: { value: radius },
          frame: { value: [FILM.width, FILM.height] },
          cut: { value: 1 },
          reveal: { value: 1 },
          dim: { value: 1 },
          ember: { value: new THREE.Color(PALETTE.ember) },
        },
        vertexShader: `
          attribute vec3 centre;
          attribute vec3 place;
          attribute vec3 shade;
          uniform float radius;
          uniform vec2 frame;
          uniform float cut;
          uniform float reveal;
          varying vec3 vShade;
          varying float vPlace;
          void main() {
            vec4 c = projectionMatrix * modelViewMatrix * vec4(centre, 1.0);
            vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            vec2 toPx = 0.5 * frame;
            vec2 dir = normalize((p.xy / p.w - c.xy / c.w) * toPx);
            c.xy += dir * radius / toPx * c.w;
            vShade = shade;
            vPlace = place.x;
            // Rings past the head's clock place are moved out of the clip until the reveal opens
            // the whole tube; the place is the ring's own clock parameter, not its spline index.
            if (reveal < 0.5 && place.x > cut) {
              gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
              return;
            }
            gl_Position = c;
          }`,
        fragmentShader: `
          varying vec3 vShade;
          varying float vPlace;
          uniform float cut;
          uniform float reveal;
          uniform float dim;
          uniform vec3 ember;
          void main() {
            // The road behind the head keeps the head's heat for a moment and gives it up: the red
            // the dot has just laid, then the pale thread it leaves (C53).
            vec3 colour = vShade;
            if (reveal < 0.5) {
              float heat = 1.0 - smoothstep(0.0, 0.0045, max(cut - vPlace, 0.0));
              colour = mix(vShade, ember, heat * 0.9);
            }
            gl_FragColor = vec4(colour, dim);
            #include <colorspace_fragment>
          }`,
        transparent: true,
      }),
    );
    mesh.frustumCulled = false;
    tubes.push(mesh);
    return mesh;
  };
  // The road is a pale thread, not a pink rule (C53): at the reference's 2017 dash the stretch
  // behind the dot is a near-white hair with a warm cast (206/183/180 at 480), and the red belongs to
  // the streak the head has just laid, not to the road. The pink stays in the cast.
  const core = new THREE.Color(PALETTE.core);
  const pink = new THREE.Color(PALETTE.beamPink).lerp(core, 0.6);
  const group = new THREE.Group();
  group.add(tube(TUBE_RADIUS, pink, 0));
  group.add(tube(TUBE_RADIUS - 0.5, pink.clone().lerp(core, 0.7), 0.15));
  // The window: `cut` the head's place on the clock, `reveal` true from the reveal slot on, and
  // `dim` how much of the ridden stretch still shows — the head parks off the curve on a device, so
  // a stub left at the cut hangs in the empty frame beside the dot and reads as a scratch.
  group.setWindow = (cut, reveal, dim = 1) => {
    group.visible = reveal || dim > 0;
    if (!group.visible) return;
    for (const mesh of tubes) {
      mesh.material.uniforms.cut.value = cut;
      mesh.material.uniforms.reveal.value = reveal ? 1 : 0;
      mesh.material.uniforms.dim.value = dim;
    }
  };
  return group;
}

// The trail behind a dock (stage4/C68): the stretch of the curve the head has ridden, drawn as light rather
// than as the tube's thread — a filament with a hot root: a bright core inside a soft warm glow that gathers
// at the head and thins toward the frame's edge, and pulses of light that stream back along it. A ribbon
// that faces the film: each ring is the curve's own point at a clock place, a twenty-thousandth of the clock
// apart where the head docks, so the ring past the cut slides back onto it and the trail leaves the head
// itself.
//   trail.set(cut, since, off): `cut` the head's place; `since` the frames since the arrival pulse, negative
//   through the dash; `off` how far the head is off its dock and riding. The trail is lit back to the frame's
//   edge from the moment the head rides and through the slot; the pulses stream from the pulse. The law's
//   `flow` and `stream` are still zero through the dash, so a pulse is pinned to the line instead: each
//   stands a third of a life behind the dock, lights as the fresh trail reaches it, and the ride slides the
//   line back across it until the phase takes over at the hold — the pulses already run in the dash.
export function makeCurveTrail(THREE, curve, at) {
  const NEAR = 0.0065; // of the clock behind the dock at the fine step: as far as the frame sees
  const FAR = 0.03; // of the clock: where the ribbon ends, well past the frame's edge
  const LIT = FAR + 0.002; // of the clock: how far back the light reaches once the head rides
  const STREAM = 8; // frames after the pulse the beads take to come up to their light
  const TAPER = 0.013; // of the clock: the profiles' reach, about the mid-line
  const SPAN = 0.019; // of the clock: a pulse's life, about the visible stretch, three to a cycle
  const SIGMA = 0.00095; // of the clock: a pulse's length, a comet some 50 px long at the dock
  const places = [];
  for (let d = FAR; d > NEAR; d -= 0.0005) places.push(at - d);
  for (let d = NEAR; d >= 0; d -= 0.00002) places.push(at - d);
  const points = [...places.map((s) => curve.pointAt(s)), curve.pointAt(at + 0.0001)];
  const n = places.length;
  const centre = new Float32Array(n * 2 * 3);
  const behind = new Float32Array(n * 2 * 4);
  const ahead = new Float32Array(n * 2 * 4);
  const place = new Float32Array(n * 2);
  const across = new Float32Array(n * 2);
  const index = [];
  points.slice(0, n).forEach((point, i) => {
    const was = points[i - 1] ?? point;
    const next = points[i + 1];
    for (let side = 0; side < 2; side++) {
      const v = i * 2 + side;
      centre.set([point.x, point.y, point.z], v * 3);
      behind.set([was.x, was.y, was.z, places[i - 1] ?? places[i]], v * 4);
      ahead.set([next.x, next.y, next.z, places[i + 1] ?? at + 0.0001], v * 4);
      place[v] = places[i];
      across[v] = side ? 1 : -1;
    }
    if (i < n - 1) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  });
  const ribbon = ({ radius, sigN, sigF, strength, knotSig, beads, tint, lift }) => {
    const geometry = new THREE.BufferGeometry();
    for (const [name, array, size] of [
      ["centre", centre, 3],
      ["behind", behind, 4],
      ["ahead", ahead, 4],
      ["place", place, 1],
      ["across", across, 1],
    ])
      geometry.setAttribute(name, new THREE.BufferAttribute(array, size));
    geometry.setIndex(index);
    const mesh = new THREE.Mesh(
      geometry,
      new THREE.ShaderMaterial({
        uniforms: {
          frame: { value: [FILM.width, FILM.height] },
          cut: { value: 1 },
          lit: { value: 0 },
          flow: { value: 0 },
          stream: { value: 0 },
          dock: { value: at }, // of the clock: the place the head parks on, the pulses' anchor
          radius: { value: radius },
          sigN: { value: sigN }, // px of the cross profile's spread at the head
          sigF: { value: sigF }, // px of the spread at the frame's edge
          taperD: { value: TAPER },
          span: { value: SPAN },
          sigma: { value: SIGMA },
          strength: { value: strength },
          knotSig: { value: knotSig }, // px of a pulse's own spread across the line
          beads: { value: beads },
          tint: { value: new THREE.Color(...tint) },
          lift: { value: lift }, // how far past the tint the head's own heat drives the colour
        },
        vertexShader: `
          attribute vec3 centre;
          attribute vec4 behind;
          attribute vec4 ahead;
          attribute float place;
          attribute float across;
          uniform vec2 frame;
          uniform float cut;
          uniform float radius;
          varying float vD;
          varying float vAcross;
          void main() {
            float p = place;
            vec3 at = centre;
            // A ring past the head is gone; the first before it slides forward onto the cut, so the trail
            // leaves the head itself and not a ring's step short of it.
            if (p > cut) {
              gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
              return;
            }
            if (ahead.w > cut) {
              at = mix(centre, ahead.xyz, (cut - p) / (ahead.w - p));
              p = cut;
            }
            vec4 c = projectionMatrix * modelViewMatrix * vec4(at, 1.0);
            vec4 b = projectionMatrix * modelViewMatrix * vec4(behind.xyz, 1.0);
            vec4 n = projectionMatrix * modelViewMatrix * vec4(ahead.xyz, 1.0);
            vec2 toPx = 0.5 * frame;
            vec2 along = n.xy / n.w * toPx - b.xy / b.w * toPx;
            along = dot(along, along) > 1e-6 ? normalize(along) : vec2(0.0, 1.0);
            c.xy += vec2(-along.y, along.x) * across * radius / toPx * c.w;
            vD = cut - p;
            vAcross = across;
            gl_Position = c;
          }`,
        fragmentShader: `
          uniform float cut;
          uniform float lit;
          uniform float flow;
          uniform float stream;
          uniform float dock;
          uniform float taperD;
          uniform float span;
          uniform float sigma;
          uniform float radius;
          uniform float sigN;
          uniform float sigF;
          uniform float strength;
          uniform float knotSig;
          uniform float beads;
          uniform vec3 tint;
          uniform float lift;
          varying float vD;
          varying float vAcross;
          void main() {
            // The light reaches back along the trail from the head: what the head has laid, and no further.
            float on = 1.0 - smoothstep(lit - 0.0006, lit, vD);
            // A gaussian cross profile, gathered at the head and thinned to the edge: the strip's own rim
            // sits where the profile is already zero, so the ribbon reads as light, not as a band.
            float sig = mix(sigN, sigF, smoothstep(0.0, taperD, vD));
            float body = exp(-0.5 * vAcross * vAcross * radius * radius / (sig * sig));
            // A hot root under the head, then a gentle fall to the frame's edge: a filament, not a rule.
            float amp = mix(1.0, 0.82, smoothstep(0.0, 0.02, vD));
            float heat = exp(-vD * 450.0);
            // The stream: three pulses a life apart in phase, born at the head and spent as they go; each
            // carries a soft coat of its own on the wide ribbon. Through the dash the phase is frozen at
            // zero and the pulses stand where they were laid, gated by how far the head is short of the
            // dock; from the pulse on, flow drives them.
            float behind = max(0.0, dock - cut);
            float gate = max(stream, smoothstep(0.0, 0.0006, behind));
            float knot = 0.0;
            for (int i = 0; i < 3; i++) {
              float u = fract(flow / 0.42 + float(i) / 3.0) * span;
              float d = (vD - u + behind) / sigma;
              float env = smoothstep(0.0, 0.08, u / span) * (1.0 - smoothstep(0.62, 1.0, u / span));
              knot += exp(-d * d) * env;
            }
            knot *= gate;
            float a = min(1.25, strength * on * body * amp * (1.0 + beads * knot));
            // The ribbon composites over the tunnel's dark through a shutter that averages and
            // un-premultiplies, so the tint carries the colour the eye sees and the hot zone lives only
            // where the head has just been (C53): ember-leaning white at the head, the pale thread along
            // the run, a pulse its own whiter light.
            float h = min(1.0, heat * 1.35);
            vec3 hot = mix(vec3(1.0, 0.62, 0.5), vec3(1.0, 0.94, 0.9), h);
            vec3 colour = mix(tint, hot * lift, h) * (1.0 + 1.2 * knot);
            gl_FragColor = vec4(mix(colour, vec3(1.0, 0.97, 0.93), min(1.0, knot)), a);
            #include <colorspace_fragment>
          }`,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        // The strip's perpendicular is a fixed quarter-turn off its run, so with the ring's two
        // sides taken in index order every triangle winds back-facing — one sidedness culls the
        // whole ribbon (stage4/C68).
        side: THREE.DoubleSide,
      }),
    );
    mesh.frustumCulled = false;
    return mesh;
  };
  const group = new THREE.Group();
  const glow = ribbon({
    radius: 26,
    sigN: 6.5,
    sigF: 3.6,
    strength: 0.12,
    knotSig: 11,
    beads: 1.1,
    tint: [0.55, 0.36, 0.26],
    lift: 1.1,
  });
  const hair = ribbon({
    radius: 8,
    sigN: 1.05,
    sigF: 0.85,
    strength: 0.35,
    knotSig: 3,
    beads: 1.6,
    tint: [0.72, 0.69, 0.66],
    lift: 1.6,
  });
  group.add(glow, hair);
  group.visible = false;
  group.set = (cut, since, off) => {
    const lit = off * LIT;
    group.visible = lit > 0;
    for (const mesh of [glow, hair]) {
      const { uniforms } = mesh.material;
      uniforms.cut.value = cut;
      uniforms.lit.value = lit;
      uniforms.flow.value = Math.max(0, since) / FILM.fps;
      uniforms.stream.value = THREE.MathUtils.smoothstep(since, 0, STREAM);
    }
  };
  return group;
}
