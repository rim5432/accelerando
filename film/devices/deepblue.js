// Deep Blue's device as T4.1's stand-in: a chessboard of dark and light squares with one white ring
// on its far rank, the head above its right half. It is authored in the station's frame
// (systems/camera.js): x across the picture, y up it, z toward the camera, the origin at the head;
// a length is in pixels of the film at the station's depth. The board that plays is T12's; the
// palette, the light and the placing are the look's.
import { PIXEL } from "/film/systems/camera.js";
import { PALETTE } from "/film/systems/tokens.js";

const FILES = 8;
const SQUARE = 62;

export function makeDeepBlue(THREE, { solid, line }) {
  const device = new THREE.Group();
  const board = new THREE.Group();
  const across = FILES * SQUARE;

  const base = new THREE.Mesh(
    new THREE.BoxGeometry(across * PIXEL, across * PIXEL, 14 * PIXEL),
    solid("panel"),
  );
  base.position.z = -7 * PIXEL;
  base.add(new THREE.LineSegments(new THREE.EdgesGeometry(base.geometry), line(0.7)));
  board.add(base);

  const square = new THREE.BoxGeometry(SQUARE * PIXEL, SQUARE * PIXEL, 2 * PIXEL);
  for (let rank = 0; rank < FILES; rank++)
    for (let file = 0; file < FILES; file++) {
      if ((rank + file) % 2) continue;
      const light = new THREE.Mesh(square, solid("smoke"));
      light.position.set((file - 3.5) * SQUARE * PIXEL, (rank - 3.5) * SQUARE * PIXEL, PIXEL);
      board.add(light);
    }

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(25 * PIXEL, 4 * PIXEL, 8, 40),
    new THREE.MeshBasicMaterial({ color: PALETTE.paper }),
  );
  ring.position.set(0.5 * SQUARE * PIXEL, 3.5 * SQUARE * PIXEL, 8 * PIXEL);
  board.add(ring);

  board.rotation.set(-0.9, 0.3, 0);
  board.position.set(-80 * PIXEL, -315 * PIXEL, 0);
  device.add(board);
  return device;
}
