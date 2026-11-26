// Where the film is on the curve at an instant. A window opens on its change: the head leaves the
// node before and dashes to this node's station through the gap — slow off its stand, fastest into
// the next, so that it crashes on the arrival pulse (stage2/C11, C34) — and holds there for the rest
// of the window. The device it crashes into is in the world throughout.
import { CHANGE, FILM, frameOf, nodeAtFrame } from "/film/timing.js";
import { paramOf } from "./curve.js";

const dash = (p) => p ** 3;

export function journeyAt(t) {
  const frame = frameOf(t);
  const node = nodeAtFrame(frame);
  const from = node.slot > 0 ? nodeAtFrame(node.f0 - 1) : node;
  // Continuous in the instant, not stepped by the frame: a smear is drawn between two instants
  // inside one frame, and the head is somewhere between its frames there.
  const progress = Math.min(Math.max((t * FILM.fps - node.f0) / CHANGE.arrive, 0), 1);
  const s0 = paramOf(from);
  return {
    frame,
    node,
    phase: frame < node.f0 + CHANGE.arrive ? "gap" : "hold",
    progress,
    from: s0,
    s: s0 + (paramOf(node) - s0) * dash(progress),
  };
}
