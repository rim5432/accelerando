// The curve: one object in 3D, the clock made solid (stage0/K19). Its height is the date's place,
// 0 at the base year and 1 a span later — the table's `u`; its run is the span laid along x.
import { CLOCK } from "/stages/stage2/timing.js";
import { PALETTE } from "./tokens.js";

const STEEPNESS = CLOCK.k * CLOCK.span;
const RUN = 20; // world units from the origin to the end
const RISE = 30; // world units
const TUBE_RADIUS = 0.0025; // about four pixels at a station: a thin line, by frame.md's *Beam*

export const heightAt = (s) => (Math.exp(STEEPNESS * s) - 1) / (Math.exp(STEEPNESS) - 1);
export const paramOf = (node) => (node.at - CLOCK.base) / CLOCK.span;

export function makeCurve(THREE) {
  const pointAt = (s) => new THREE.Vector3(s * RUN, heightAt(s) * RISE, 0);
  const tangentAt = (s) =>
    pointAt(Math.min(s + 1e-4, 1))
      .sub(pointAt(Math.max(s - 1e-4, 0)))
      .normalize();
  const normalAt = (s) => {
    const t = tangentAt(s);
    return new THREE.Vector3(-t.y, t.x, 0);
  };
  return { pointAt, tangentAt, normalAt };
}

// The curve as the film draws it: emissive along its length, brighter where it is steep — the
// segment's brightness follows its height, so the last years are the brightest thing in the frame
// and the origin the dimmest (frame.md · Light).
export function makeCurveTube(THREE, curve, segments = 320) {
  const path = new THREE.CatmullRomCurve3(
    Array.from({ length: 161 }, (_, i) => curve.pointAt(i / 160)),
  );
  const geometry = new THREE.TubeGeometry(path, segments, TUBE_RADIUS, 8, false);
  const position = geometry.getAttribute("position");
  const color = new THREE.Color(PALETTE.beamPink);
  const colors = new Float32Array(position.count * 3);
  for (let i = 0; i < position.count; i++) {
    const shade = 0.35 + 0.65 * Math.min(Math.max(position.getY(i) / RISE, 0), 1);
    colors.set([color.r * shade, color.g * shade, color.b * shade], i * 3);
  }
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const tube = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ vertexColors: true }));
  tube.frustumCulled = false;
  return tube;
}
