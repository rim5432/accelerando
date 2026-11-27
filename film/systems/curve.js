// The curve: one object in 3D, the clock made solid (stage0/K19). Its run is the span laid along
// x, a year to a length; its height is the exponential the history is told on — a straight, low
// line through the first act, bending after 2005 and rising almost vertically at the end, as the
// reference's own line is in its scenes and when it is shown whole (stage2/C34). A date's place on
// the clock, the table's `u`, decides its window and not its height.
//
// The run is eight units to a year. A station's frame is six units wide, and the camera's legs
// between two stations — the draw-back that leaves, the travel, the dive that arrives — need room
// the first length did not give them: at a quarter of a unit a year the origin lay under the
// Perceptron's slab (stage2/C59). The rise keeps its ratio to the run, so the curve's shape, and
// every framing at a station, are what they were.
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

// The curve as the film draws it: emissive along its length, brighter where it is steep — the
// segment's brightness follows its height, so the last years are the brightest thing in the frame
// and the origin the dimmest — with a 2 px core inside the tube (frame.md · Light and Materials).
// One tube radius across the framings (frame.md · Materials): the tube is built a unit wide, and its
// vertex shader brings every ring of it in to a circle of `radius` px round the ring's centre, wherever
// the camera stands.
//
// Until the reveal the world curve is withheld: only the stretch the head has already ridden is drawn,
// running off-screen behind it; the stretch ahead of the head is clipped ring by ring, not deleted, so
// the whole geometry stands ready for the reveal's pull-back. `setWindow(cut, reveal, dim)` names the
// head's parameter `cut`; with `reveal` false every ring past `cut` is moved out of the clip, and with
// it true the whole tube draws as built.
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
          void main() {
            vec4 c = projectionMatrix * modelViewMatrix * vec4(centre, 1.0);
            vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            vec2 toPx = 0.5 * frame;
            vec2 dir = normalize((p.xy / p.w - c.xy / c.w) * toPx);
            c.xy += dir * radius / toPx * c.w;
            vShade = shade;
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
          uniform float dim;
          void main() {
            gl_FragColor = vec4(vShade, dim);
            #include <colorspace_fragment>
          }`,
        transparent: true,
      }),
    );
    mesh.frustumCulled = false;
    tubes.push(mesh);
    return mesh;
  };
  const pink = new THREE.Color(PALETTE.beamPink);
  const group = new THREE.Group();
  group.add(tube(TUBE_RADIUS, pink, 0));
  group.add(tube(TUBE_RADIUS - 0.5, pink.clone().lerp(new THREE.Color(PALETTE.core), 0.6), 0.15));
  // The window: `cut` the head's place on the clock, `reveal` true from the reveal slot on, and
  // `dim` how much of the ridden stretch still shows — the head parks off the curve on a device, so
  // a stub left at the cut hangs in the empty frame beside the dot and reads as a scratch (C91).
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
