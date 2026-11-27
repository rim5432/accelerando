// Stage 4 head probe · T1.2, the ink (slot 6, Transformer, stand-in).
//
// A line laid onto an object while the camera moves: the ink is a line of the 3D
// scene, its vertices authored in the box's own local frame and revealed by arc
// length, so it rides the object through the turn and the drift and cannot slide
// off. This is a stand-in for the slot-6 woven shell; the real outline arc, the
// strut base and the title plane are owed to the slot-6 node task.
//
// Authored in the station's frame (systems/camera.js). The box turns and drifts in
// `play(frames)`; the ink and its anchor are children of the box group, so their
// world positions follow the box's matrix. Every state is a function of the frames
// since the beat opened: no state is kept between frames.
import { PALETTE } from "/film/systems/tokens.js";

const BOX = 2.2; // side of the stand-in box, world units
const HALF = BOX / 2;
const POINTS = 140; // vertices along the ink
const TURNS = 2.5; // winds around the box's side faces
const DRAW_FRAMES = 54; // frames the ink takes to lay down
const EPS = 0.02; // u the line stands off the face, so it does not z-fight

export function makeStandWeave(THREE, { solid, line }) {
  const object = new THREE.Group();
  const drift = new THREE.Group();
  const box = new THREE.Group();
  object.add(drift);
  drift.add(box);

  // The stand-in object: a panel box with a wire edge.
  const body = new THREE.Mesh(new THREE.BoxGeometry(BOX, BOX, BOX), solid("panel"));
  body.add(new THREE.LineSegments(new THREE.EdgesGeometry(body.geometry), line(0.7)));
  box.add(body);

  // The ink: a square helix on the box's four side faces. At each sample the
  // dominant horizontal axis decides the face, and the other coordinate is scaled
  // onto that face's plane, so every vertex sits on the surface rather than in a
  // circle through the corners.
  const pts = [];
  for (let i = 0; i < POINTS; i++) {
    const u = i / (POINTS - 1);
    const a = 2 * Math.PI * TURNS * u;
    const c = Math.cos(a);
    const s = Math.sin(a);
    let x;
    let z;
    if (Math.abs(c) >= Math.abs(s)) {
      x = HALF * Math.sign(c);
      z = HALF * (s / Math.abs(c));
    } else {
      z = HALF * Math.sign(s);
      x = HALF * (c / Math.abs(s));
    }
    const y = HALF * (2 * u - 1);
    pts.push(new THREE.Vector3(x, y, z + EPS * Math.sign(z || 1)));
  }
  const inkGeo = new THREE.BufferGeometry().setFromPoints(pts);
  const ink = new THREE.Line(
    inkGeo,
    new THREE.LineBasicMaterial({ color: PALETTE.beamPink, transparent: true, opacity: 1 }),
  );
  box.add(ink);

  // The anchor: the ink's authored end point, a core dot on the same face. The ink
  // end and this point are one local vertex, so their projections coincide through
  // any move.
  const anchor = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 12, 8),
    new THREE.MeshBasicMaterial({ color: PALETTE.core }),
  );
  anchor.position.copy(pts[POINTS - 1]);
  box.add(anchor);

  const park = new THREE.Vector3();
  const inkEndLocal = pts[POINTS - 1].clone();

  // The object turns and drifts; the ink rides with it. The line reveals by arc
  // length: the draw range grows from the first vertex to the last.
  function play(frames) {
    box.rotation.y = 0.02 * frames;
    box.rotation.x = 0.006 * frames;
    drift.position.set(
      0.3 * Math.sin((frames / 30) * 0.8),
      0.2 * Math.sin((frames / 30) * 1.1 + 1),
      0,
    );
    const f = Math.min(Math.max(frames / DRAW_FRAMES, 0), 1);
    inkGeo.setDrawRange(0, Math.max(2, Math.floor(POINTS * f)));
  }

  return { object, box, park, play, inkEndLocal, anchor };
}
