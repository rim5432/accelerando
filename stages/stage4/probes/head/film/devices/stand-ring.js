// Stage 4 head probe · T1.1, the treadmill (slot 9, Aurora, stand-in).
//
// A ring of crude box slabs streaming radially outward past a fixed opening at the
// centre of the station's frame. The station's pose does not change across the
// strip: the opening stays at the frame's centre while the instances travel. This
// is a stand-in for the slot-9 rack wall; the real set's instancing, lit-slot marks
// and unresolved dust core are owed to the slot-9 node task.
//
// Authored in the station's frame (systems/camera.js): x across the picture, y up
// it, z toward the camera, the origin at the opening's centre. Lengths are world
// units at the station's depth. Every position is a function of the frames since
// the beat opened: the device carries no state between frames, so a seek draws the
// frame from its time alone.
import { PALETTE, rgba } from "/film/systems/tokens.js";

const SPOKES = 36; // angular columns of slabs around the opening
const LAYERS = 3; // depth bands the slabs ride in
const INNER = 1.05; // u: radius where a slab enters past the opening
const OUTER = 8.0; // u: radius where a slab leaves past the perimeter
const RANGE = OUTER - INNER;
const SPEED = 1.5 / 30; // u per frame, outward along the spoke
const SLAB = { w: 0.5, h: 1.6, d: 0.2 };
const OPENING = 0.62; // u: radius of the fixed opening at the centre

export function makeStandRing(THREE, { solid, line }) {
  const object = new THREE.Group();

  // Deterministic seed, laid out once: the phases decide where each slab is on the
  // treadmill, and nothing here reads a clock at play time.
  let seed = 2023;
  const chance = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const slabs = [];
  const geo = new THREE.BoxGeometry(SLAB.w, SLAB.h, SLAB.d);
  const body = solid("panel");
  for (let k = 0; k < SPOKES; k++) {
    for (let j = 0; j < LAYERS; j++) {
      const mesh = new THREE.Mesh(geo, body);
      mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), line(0.6)));
      const theta = (k / SPOKES) * Math.PI * 2 + j * 0.09;
      const phase = chance() * RANGE;
      const z = (j - (LAYERS - 1) / 2) * 0.7;
      object.add(mesh);
      slabs.push({ mesh, theta, phase, z });
    }
  }

  // The fixed opening: a dark disc with a wire rim at the station origin. It never
  // travels; its centre is the point the pose-constancy reading is taken on.
  const rim = new THREE.Mesh(new THREE.TorusGeometry(OPENING, 0.035, 8, 48), line(1));
  object.add(rim);
  const disc = new THREE.Mesh(
    new THREE.CircleGeometry(OPENING * 0.96, 48),
    new THREE.MeshBasicMaterial({ color: PALETTE.void, transparent: true, opacity: 0.9 }),
  );
  disc.position.z = -0.02;
  object.add(disc);

  // The unresolved core: a faint soft spot at the opening's centre, the stand-in
  // for the dust cloud the real slot leaves unresolved.
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 64;
  const ctx = sprite.getContext("2d");
  const glow = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  glow.addColorStop(0, rgba(PALETTE.core, 0.8));
  glow.addColorStop(0.5, rgba(PALETTE.core, 0.25));
  glow.addColorStop(1, rgba(PALETTE.core, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 64, 64);
  const core = new THREE.Mesh(
    new THREE.PlaneGeometry(1.1, 1.1),
    new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(sprite),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  core.position.z = 0.03;
  object.add(core);

  // The park is the opening's own centre: the ring is symmetric about the origin.
  const park = new THREE.Vector3();

  // Every slab rides its spoke outward, recycling past the outer radius back to the
  // inner one. The opening, the rim and the core stay put through the beat.
  function play(frames) {
    for (const { mesh, theta, phase, z } of slabs) {
      const rho = INNER + ((phase + SPEED * frames) % RANGE);
      mesh.position.set(Math.cos(theta) * rho, Math.sin(theta) * rho, z);
      mesh.rotation.set(0, 0, theta + Math.PI / 2);
    }
  }

  return { object, park, play };
}
