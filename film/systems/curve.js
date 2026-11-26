// The curve: one object in 3D, the clock made solid (stage0/K19). Its run is the span laid along
// x, a year to a length; its height is the exponential the history is told on — a straight, low
// line through the first act, bending after 2005 and rising almost vertically at the end, as the
// reference's own line is in its scenes and when it is shown whole (stage2/C34). A date's place on
// the clock, the table's `u`, decides its window and not its height.
import { CLOCK } from "/film/timing.js";
import { PALETTE } from "./tokens.js";

const STEEPNESS = 12; // over the span: the rise doubles about every four years and a half of the run
export const RUN = 20; // world units from the origin to the end
export const RISE = 30; // world units
const TUBE_RADIUS = 0.009; // about three pixels at a station, the 2 px core inside it (frame.md · Materials)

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
export function makeCurveTube(THREE, curve, segments = 320) {
  const path = new THREE.CatmullRomCurve3(
    Array.from({ length: 161 }, (_, i) => curve.pointAt(i / 160)),
  );
  const shadeAt = (y) => 0.35 + 0.65 * Math.min(Math.max(y / RISE, 0), 1);
  const tube = (radius, color, lift) => {
    const geometry = new THREE.TubeGeometry(path, segments, radius, 8, false);
    const position = geometry.getAttribute("position");
    const colors = new Float32Array(position.count * 3);
    for (let i = 0; i < position.count; i++) {
      const shade = shadeAt(position.getY(i)) + lift;
      colors.set([color.r * shade, color.g * shade, color.b * shade], i * 3);
    }
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ vertexColors: true }));
    mesh.frustumCulled = false;
    return mesh;
  };
  const pink = new THREE.Color(PALETTE.beamPink);
  const group = new THREE.Group();
  group.add(tube(TUBE_RADIUS, pink, 0));
  group.add(tube(TUBE_RADIUS / 2, pink.clone().lerp(new THREE.Color(PALETTE.core), 0.6), 0.15));
  return group;
}
