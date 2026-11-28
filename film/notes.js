// The notes (stage2/C79): a device's own words, under the window's copy, for a beat of its
// performance — not the narrator's. A note is not a node's copy: the window's title and subtitle are
// the claim, and a note is what the thing in the frame says while it does what the claim says. It
// holds the HUD's line row (top 680) and appears and goes by opacity alone, so the HUD still never
// moves (K6). The clock's grammar has no line for one yet — the generator writes the windows, not
// these — so they are kept here, by node id, and the debt is C79's.
export const NOTES = {
  // The Perceptron at its second swing: the line settles, goes green, and the machine says it.
  s02: { text: "Got it.", from: 204, to: 220 },
  // The board at the win (stage2/C88): the rook lands on e7 and the queen is gone, and the frame says
  // it as a finish line — two words snapped in at the take, two frames, and still standing when the
  // board leaves. It runs past the node on purpose: the cut ends it, not a fade.
  s03: { text: "AI wins.", from: 293, to: 320, in: 2 },
  // AlexNet's last word, once the stack has gone up and the frame is empty: the machine names the
  // cat — the one thing the class layer's bars cannot say. `Almost.` is the hesitation, in the metal
  // grey; `It's Cat.` is the verdict, in the alert red. The cut ends it, rather than a fade.
  s04: {
    text: "Almost. It's Cat.",
    parts: [{ text: "Almost. ", dim: true }, { text: "It's Cat." }],
    from: 388,
    to: 404,
    in: 2,
  },
};
