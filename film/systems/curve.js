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
  const shadeAt = (y) => 0.55 + 0.45 * Math.min(Math.max(y / RISE, 0), 1);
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
