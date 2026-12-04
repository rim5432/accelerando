// Where the continent stands in the pixel island's own frame, and the law its land is born under. One reading with
// the camera line's generator (the probe s15-continent's tools/line15.mjs): change the two together. Blocks are the
// continent's, half a unit each; the island's centre is the site, and the shuttle line's start lies 66 blocks ahead
// of it along its own heading; the continent's base stands half a unit above the island's origin, so the cape's
// shore lies two blocks under the island's near plain.
export const PLACE = {
  site: [64.5696, 304.59],
  phi: (157.1354 * Math.PI) / 180,
  y0: 0.5,
  centre: [-8.9664, 10.6845],
  from: 1712,
};

// Frames after 1620, by a column's distance from the site along the axis. The front is spent before the continent
// is shown: the world stands whole when it enters at 1712, and the island's own birth is the only generation on
// screen. The front stays short and the jitter small, so the columns still wait for their neighbours; a long front
// at this size read as a comb of single columns.
export const BIRTH = {
  first: 1620,
  axis: [-0.2056, -0.9786],
  front: [
    [-30, 0],
    [0, 10],
    [30, 15],
    [70, 20],
    [150, 25],
    [250, 28],
    [330, 30],
  ],
  jitter: 2,
  seed: 1728,
};
