// Where the film is on the curve at an instant. A window opens on its change: the head leaves the
// node before and dashes to this node's station through the gap — slow off its stand, fastest into the
// next, so that it crashes on the arrival pulse (stage2/C11, C34) — and holds there for the rest of the
// window. The device it crashes into is in the world throughout. The change's places are the row's own
// (systems/change.js).
import { frameOf, nodeAtFrame } from "/film/timing.js";
import { changeAt } from "/film/systems/change.js";
import { paramOf } from "./curve.js";

const dash = (p) => p ** 3;

export function journeyAt(t) {
  const node = nodeAtFrame(frameOf(t));
  const from = node.slot > 0 ? nodeAtFrame(node.f0 - 1) : node;
  // Continuous in the instant, not stepped by the frame: a smear is drawn between two instants
  // inside one frame, and the head is somewhere between its frames there.
  const progress = changeAt(node, t).gap;
  const s0 = paramOf(from);
  return {
    node,
    progress,
    from: s0,
    s: s0 + (paramOf(node) - s0) * dash(progress),
  };
}
