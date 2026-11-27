// The notes (stage2/C79): a device's own words, under the window's copy, for a beat of its
// performance — not the narrator's. A note is not a node's copy: the window's title and subtitle are
// the claim, and a note is what the thing in the frame says while it does what the claim says. It
// holds the HUD's line row (top 680) and appears and goes by opacity alone, so the HUD still never
// moves (K6). The clock's grammar has no line for one yet — the generator writes the windows, not
// these — so they are kept here, by node id, and the debt is C79's.
export const NOTES = {
  // The Perceptron at its second swing: the line settles, goes green, and the machine says it.
  s02: { text: "Got it.", from: 204, to: 220 },
  // The board at the win (stage2/C87): the machine's ring opens on e7, the rook takes the queen, and
  // the game's own result stands under the copy — the notation a scoresheet writes when White wins,
  // not a sentence: the subtitle already says the match, and this is the game.
  s03: { text: "1–0", from: 292, to: 304 },
};
