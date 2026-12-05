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

// Frames after 1716, by a column's straight distance from the site: the world grows out of the island's far shore and
// the front runs ahead of the camera that flies it. The site itself stands in the void — the nearest land column is
// 75 blocks from it — so the table opens at the shore, and it opens late: the shore is born at f1756, the first
// frame the camera has the coast in view, and its wire stands from f1738. The keys hold the front 85–108 blocks
// ahead of the camera's own distance along the axis (the probe's `line15.mjs front`) — close enough that the
// blueprint's band is 60–70 px tall at the flight's height — and the far rim (603 blocks out) is reached at f1912,
// so slot 16's top-down rest stands over a whole world. `radial` turns the law from the old plane front to this
// distance; `rise`/`lift` are one pace for the whole land (no far rule), and `grid` is the blueprint's lead and the
// wire's fade after the fill.
export const BIRTH = {
  first: 1716,
  radial: true,
  axis: [-0.2056, -0.9786],
  front: [
    [75, 40],
    [95, 48],
    [115, 56],
    [135, 64],
    [155, 72],
    [180, 80],
    [215, 88],
    [265, 100],
    [320, 112],
    [375, 124],
    [425, 136],
    [470, 148],
    [510, 160],
    [550, 172],
    [590, 180],
    [640, 188],
  ],
  jitter: 4,
  checker: 3,
  seed: 1728,
  rise: 28,
  lift: 16,
  far: [1e6, 0, 0, 1e6, 0],
  grid: { lead: 18, fade: 8 },
};
