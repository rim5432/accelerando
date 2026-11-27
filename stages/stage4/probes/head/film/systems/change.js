// The node change, read from one row of the table (stage2/K10): its steps as functions of the instant
// and of that row alone. A window opens on its change — the old copy clears and the year starts to
// roll while the head dashes, its trail lit; the new title decodes from the offbeat; on the arrival
// pulse the head crashes into the device, and the camera pushes onto it over the row's own frames
// (stage2/C11, C35). Every system that plays a part reads it from here, and none keeps a step of its own.
import { CHANGE, FILM, frameOf } from "/film/timing.js";

// The lengths the row does not carry, each on the grid's fractions — a pulse is sixteen frames.
export const STEPS = {
  showFor: 8, // frames a date takes to come in where a window first shows one
  glyphFor: 2, // frames a decoded glyph takes to come in; one more arrives each frame
  subFor: 8, // frames the subtitle takes to come in, from the title's first glyph
  launch: 2, // frames the change holds before the head leaves: a burst's blink, then its boom
};

const between = (frame, from, to) => Math.min(Math.max((frame - from) / (to - from), 0), 1);

// A node that says no change of its own still opens on the standard one's places.
const changes = new Map();
function changeOf(node) {
  if (node.change) return node.change;
  if (!changes.has(node))
    changes.set(node, {
      clear: node.f0,
      clearEnd: node.f0 + CHANGE.clearFor,
      decode: node.f0 + CHANGE.decode,
      arrive: node.f0 + CHANGE.arrive,
      focusEnd: node.f0 + CHANGE.focusFor,
    });
  return changes.get(node);
}

// What a node's change has done by an instant. `clear` is how far the old copy has gone; `roll` the
// year's from the window's first frame and `gap` the head's from its launch, both to the arrival pulse, continuous in
// the instant so that a smear can be drawn inside a frame; `decoded` counts the title's glyphs, the
// first at one; `since` is the frames since the arrival pulse, negative through the dash; `pushFor` is
// the push onto the device, in frames.
export function changeAt(node, t) {
  // The instant in frames, continuous, but anchored on the frame it names: 128 / 30 is the 128th.
  const whole = frameOf(t);
  const frame = whole + Math.min(Math.max(t * FILM.fps - whole, 0), 1);
  const change = changeOf(node);
  return {
    clear: between(frame + 1, change.clear, change.clearEnd),
    roll: between(frame, change.clear, change.arrive),
    gap: between(frame, change.clear + STEPS.launch, change.arrive),
    decoded: frame - change.decode + 1,
    since: frame - change.arrive,
    pushFor: change.focusEnd - change.arrive,
  };
}
