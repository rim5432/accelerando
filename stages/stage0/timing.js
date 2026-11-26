// The one timing table — plan.md · T7.3.
//
// Stage 0's copy, and it holds stand-in rows: stage 1 designs the real ones. What stage 0 fixes is
// the shape, because every layer reads this file and no layer may type these numbers a second
// time. A change to one row here has to move frames in every layer that shows that moment.

export const FILM = {
  width: 1080,
  height: 1920,
  fps: 30,
  duration: 91.3, // seconds; 2,739 frames at 30 fps
};

// The film's shutter opening, in frames. The 2D layers draw their smear from this one number;
// the 3D effects take it as a factory parameter. It is a property of the film, not of a layer.
export const SHUTTER_FRAMES = 0.43;

// Each node is a stretch of the film: from t0 up to, not including, t1.
// date, title and sub are what the HUD shows there; the date is the one that rolls (C15).
export const NODES = [
  {
    id: "n01",
    t0: 0.0,
    t1: 9.4,
    date: "1958",
    title: "STAND-IN ONE",
    sub: "the table, not the film",
  },
  {
    id: "n02",
    t0: 9.4,
    t1: 21.0,
    date: "1969",
    title: "STAND-IN TWO",
    sub: "a row moves every layer",
  },
  {
    id: "n03",
    t0: 21.0,
    t1: 36.2,
    date: "1981",
    title: "STAND-IN THREE",
    sub: "the void, the device, the beam",
  },
  { id: "n04", t0: 36.2, t1: 54.7, date: "1994", title: "STAND-IN FOUR", sub: "the HUD above it" },
  {
    id: "n05",
    t0: 54.7,
    t1: 73.5,
    date: "2008",
    title: "STAND-IN FIVE",
    sub: "and the gate over all of it",
  },
  { id: "n06", t0: 73.5, t1: 91.3, date: "2026", title: "STAND-IN SIX", sub: "to the last frame" },
];

// A gate is a hard cut to the colour, held for its whole frames, and a hard cut back. No
// dissolve. The run is in frames, not seconds: 73.2 + 0.4 adds to 73.60000000000001, which
// would hold one frame too many at the end. The design's gates are frame runs too.
export const GATES = [
  { id: "g01", f0: 1365, f1: 1375, kind: "white" },
  { id: "g02", f0: 2067, f1: 2077, kind: "white" },
  { id: "g03", f0: 2730, f1: 2739, kind: "black" },
];

// The node holding an instant, or null in a gap. Half-open on the left so instants that fall on
// a boundary are read once, and the last node ends with the film.
export function nodeAt(nodes, t) {
  for (const node of nodes) if (t >= node.t0 && t < node.t1) return node;
  return null;
}

// The gate covering an instant, or null. In frames, for the reason above.
export function gateAt(gates, t) {
  const frame = Math.floor(t * FILM.fps + 1e-6);
  for (const gate of gates) if (frame >= gate.f0 && frame < gate.f1) return gate;
  return null;
}
