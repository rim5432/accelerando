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
export function makeCurveTube(THREE, curve, segments = 320) {
  const path = new THREE.CatmullRomCurve3(
    Array.from({ length: 161 }, (_, i) => curve.pointAt(i / 160)),
  );
  const SIDES = 9; // vertices to a ring of the tube
  const shadeAt = (y) => 0.55 + 0.45 * Math.min(Math.max(y / RISE, 0), 1);
  const tube = (radius, color, lift) => {
    const geometry = new THREE.TubeGeometry(path, segments, 1, SIDES - 1, false);
    const rings = geometry.getAttribute("position").count / SIDES;
    const centres = new Float32Array(rings * SIDES * 3);
    const shades = new Float32Array(rings * SIDES * 3);
    const centre = new THREE.Vector3();
    for (let i = 0; i < rings; i++) {
      path.getPointAt(i / segments, centre);
      const shade = shadeAt(centre.y) + lift;
      for (let j = 0; j < SIDES; j++) {
        centres.set([centre.x, centre.y, centre.z], (i * SIDES + j) * 3);
        shades.set([color.r * shade, color.g * shade, color.b * shade], (i * SIDES + j) * 3);
      }
    }
    geometry.setAttribute("centre", new THREE.BufferAttribute(centres, 3));
    geometry.setAttribute("shade", new THREE.BufferAttribute(shades, 3));
    const mesh = new THREE.Mesh(
      geometry,
      new THREE.ShaderMaterial({
        uniforms: { radius: { value: radius }, frame: { value: [FILM.width, FILM.height] } },
        vertexShader: `
          attribute vec3 centre;
          attribute vec3 shade;
          uniform float radius;
          uniform vec2 frame;
          varying vec3 vShade;
          void main() {
            vec4 c = projectionMatrix * modelViewMatrix * vec4(centre, 1.0);
            vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            vec2 toPx = 0.5 * frame;
            vec2 dir = normalize((p.xy / p.w - c.xy / c.w) * toPx);
            c.xy += dir * radius / toPx * c.w;
            vShade = shade;
            gl_Position = c;
          }`,
        fragmentShader: `
          varying vec3 vShade;
          void main() {
            gl_FragColor = vec4(vShade, 1.0);
            #include <colorspace_fragment>
          }`,
      }),
    );
    mesh.frustumCulled = false;
    return mesh;
  };
  const pink = new THREE.Color(PALETTE.beamPink);
  const group = new THREE.Group();
  group.add(tube(TUBE_RADIUS, pink, 0));
  group.add(tube(TUBE_RADIUS - 0.5, pink.clone().lerp(new THREE.Color(PALETTE.core), 0.6), 0.15));
  return group;
}
