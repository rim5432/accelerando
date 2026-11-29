// Where the film is on the curve at an instant. A window opens on its change: the head holds, leaves
// the node before and dashes to this node's station — up to speed in a few frames, at speed into the
// arrival pulse — and holds there. The device is in the world throughout; change.js holds the places.
import { frameOf, nodeAtFrame } from "/film/timing.js";
import { changeAt } from "/film/systems/change.js";
import { paramOf } from "./curve.js";

// The dash is an impulse, not a lean: as a thing struck, the head is up to its speed within a few
// frames and holds it into the crash.
const START = 0.12; // of the dash: how soon it is at that speed
const dash = (p) =>
  (p - START * (1 - Math.exp(-p / START))) / (1 - START * (1 - Math.exp(-1 / START)));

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
