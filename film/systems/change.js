// The node change, read from one row of the table (stage2/K10): every step is a function of the
// instant and that row alone, and every system that plays a part reads it here.
import { CHANGE, FILM, frameOf } from "/film/timing.js";
import { clamp01, progress } from "/film/systems/math.js";

// The lengths the row does not carry, each on the grid's fractions — a pulse is sixteen frames.
export const STEPS = {
  showFor: 8, // frames a date takes to come in where a window first shows one
  glyphFor: 2, // frames a decoded glyph takes to come in; one more arrives each frame
  subFor: 8, // frames the subtitle takes to come in, from the title's first glyph
  launch: 2, // frames the change holds before the head leaves: a burst's blink, then its boom
};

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

// What a node's change has done by an instant, continuous in the frame so a smear can be drawn:
// `clear` the old copy's exit, `roll` and `gap` the year's and the head's progress to the arrival,
// `decoded` the title's glyphs, `since` frames since the arrival (negative through the dash),
// `pushFor` the push in frames.
export function changeAt(node, t) {
  // The instant in frames, continuous, but anchored on the frame it names: 128 / 30 is the 128th.
  const whole = frameOf(t);
  const frame = whole + clamp01(t * FILM.fps - whole);
  const change = changeOf(node);
  return {
    clear: progress(frame + 1, change.clear, change.clearEnd),
    roll: progress(frame, change.clear, change.arrive),
    gap: progress(frame, change.clear + STEPS.launch, change.arrive),
    decoded: frame - change.decode + 1,
    since: frame - change.arrive,
    pushFor: change.focusEnd - change.arrive,
  };
}
