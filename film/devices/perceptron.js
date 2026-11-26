// The Perceptron's device as T4.1's stand-in: a dark grid slab with two clusters of ring-nodes wired
// across it, the head parked below it. It is authored in the station's frame (systems/camera.js):
// x across the picture, y up it, z toward the camera, the origin at the head; a length is in pixels
// of the film at the station's depth. The device that performs is T12's; the palette, the light and
// the placing are the look's.
import { PIXEL } from "/film/systems/camera.js";
import { PALETTE } from "/film/systems/tokens.js";

const WIDTH = 440;
const HEIGHT = 240;
const COLUMNS = 12;
const ROWS = 6;
const CLUSTERS = [-120, 120];

export function makePerceptron(THREE, { solid, line }) {
  const device = new THREE.Group();
  const slab = new THREE.Group();
  const segments = (points, material) =>
    new THREE.LineSegments(
      new THREE.BufferGeometry().setAttribute(
        "position",
        new THREE.Float32BufferAttribute(
          points.map((n) => n * PIXEL),
          3,
        ),
      ),
      material,
    );

  const board = new THREE.Mesh(
    new THREE.BoxGeometry(WIDTH * PIXEL, HEIGHT * PIXEL, 16 * PIXEL),
    solid("panel"),
  );
  board.add(new THREE.LineSegments(new THREE.EdgesGeometry(board.geometry), line(0.6)));
  slab.add(board);

  const lattice = [];
  for (let i = 1; i < COLUMNS; i++) {
    const x = -WIDTH / 2 + (i * WIDTH) / COLUMNS;
    lattice.push(x, -HEIGHT / 2, 9, x, HEIGHT / 2, 9);
  }
  for (let j = 1; j < ROWS; j++) {
    const y = -HEIGHT / 2 + (j * HEIGHT) / ROWS;
    lattice.push(-WIDTH / 2, y, 9, WIDTH / 2, y, 9);
  }
  slab.add(segments(lattice, line(0.3)));

  // Six rings to a cluster, and a wire from every node of one to every node of the other.
  const ring = new THREE.TorusGeometry(22 * PIXEL, 4.5 * PIXEL, 8, 32);
  const drawn = new THREE.MeshBasicMaterial({ color: PALETTE.wire });
  const nodes = CLUSTERS.flatMap((side) =>
    Array.from({ length: 6 }, (_, k) => {
      const at = new THREE.Vector3(
        (side + (k % 2) * 42 - 21) * PIXEL,
        (2 - Math.floor(k / 2)) * 45 * PIXEL,
        42 * PIXEL,
      );
      const mesh = new THREE.Mesh(ring, drawn);
      mesh.position.copy(at);
      slab.add(mesh);
      return at;
    }),
  );
  const wires = [];
  for (const from of nodes.slice(0, 6))
    for (const to of nodes.slice(6)) wires.push(from.x, from.y, from.z, to.x, to.y, to.z);
  slab.add(
    new THREE.LineSegments(
      new THREE.BufferGeometry().setAttribute(
        "position",
        new THREE.Float32BufferAttribute(wires, 3),
      ),
      line(0.22),
    ),
  );

  slab.rotation.set(-0.9, 0.22, 0);
  slab.position.y = 150 * PIXEL;
  device.add(slab);
  return device;
}
