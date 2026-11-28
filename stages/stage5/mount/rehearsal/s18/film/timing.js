// Rehearsal mirror · slot s18 only (film f2208–2432, 224 f / 7.4667 s).
//
// This is a trimmed copy of the committed clock for the mount rehearsal. The row's mounted
// `camera.path` lives in `/film/systems/s18-path.js` (the generated pose table); the root
// timing.js row it will be pasted into is the one requested in `requests/s18.md`.
// The mounted camera.path lives in /film/systems/s18-path.js (self-contained, no cycle back here).
export const FILM = { width: 1080, height: 1920, fps: 30, frames: 224, duration: 7.4667 };

// Clock curve constants carried from the committed clock; curve.js reads CLOCK at load.
export const CLOCK = {
  k: 0.021541,
  span: 76.75,
  base: 1950,
  r: 3.5,
  speed: 2.165221,
  floor: 5,
  pulse: 16,
  bar: 64,
};

export const NODES = [
  {
    slot: 18,
    id: "s18",
    kind: "free",
    f0: 2208,
    f1: 2432,
    u: 1.0,
    at: 2026.75,
    name: "Navier–Stokes",
    date: "2026.09.01 → 09.08",
    dateTo: null,
    dateAt: null,
    title: "Navier–Stokes",
    sub: "10,000 agents, 88 hours; unconfirmed, disputed.",
    lines: null,
    change: null,
    camera: { path: null },
  },
];

export const GATES = [];
export const HUD_EXIT = { f0: 2528, f1: 2549 };

export function frameOf(t) {
  return Math.min(Math.max(Math.floor(t * FILM.fps + 0.0015), 0), FILM.frames - 1);
}

export function nodeAtFrame(frame) {
  for (const node of NODES) if (frame >= node.f0 && frame < node.f1) return node;
  return null;
}

export function nodeAt(t) {
  return nodeAtFrame(frameOf(t));
}
