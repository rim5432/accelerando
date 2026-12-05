// The notes (stage2/C79): a device's own words at a beat of its performance, under the window's
// copy. They hold the HUD's line row (top 680) and move by opacity alone (stage2/K6), keyed by node id.
export const NOTES = {
  s02: { text: "Got it.", from: 204, to: 220 },
  // s03: the win lands on e7; two frames in, then still when the board leaves; the cut ends it.
  s03: { text: "AI wins.", from: 293, to: 320, in: 2 },
  // s04: AlexNet names the cat; "Almost." is the hesitation, dim; "It's Cat." the verdict; cut, not fade.
  s04: {
    text: "Almost. It's Cat.",
    parts: [{ text: "Almost. ", dim: true }, { text: "It's Cat." }],
    from: 388,
    to: 404,
    in: 2,
  },
  // s05: the words leave as the seat takes the stone — the ring is the board's answer, the words
  // the device's (stage3/C50); no word of the window's copy changes.
  s05: { text: "Not a human move.", from: 424, to: 452, in: 2 },
  // s09: gone before the hold ends (stage4/A69), in the note's own ember.
  s09: { text: "More GPUs!", from: 910, to: 946, in: 2, out: 4 },
  // s10: an inscription on the object, not a line the device speaks — two lines right against the
  // coin (stage4/C87), arriving under the coin's own fade and leaving before it does.
  s10: {
    lines: ["THE NOBEL PRIZE", "IN CHEMISTRY"],
    place: { top: 1580, right: 247, size: 30, lead: 40, track: 0.17 },
    from: 1002,
    to: 1114,
    in: 42,
    out: 20,
    ease: true,
    flare: false,
  },
};
