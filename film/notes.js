// The notes (stage2/C79, C128): a device's own words at a beat of its performance, under the window's
// copy. They hold the HUD's line row (top 680) and move by opacity alone (K6); by node id until the
// clock carries a note row (C79's debt).
export const NOTES = {
  // s02: the second swing settles; the machine says it.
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
};
