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
// the front runs at the camera's nose. The site itself stands in the void — the nearest land column is 75 blocks from
// it — so the table opens at the shore, and it opens late: the shore is born at f1746, so its wire stands from f1728,
// slot 15's first frame, and never in slot 14's shot. While the camera crosses the pixel island the front creeps out
// at 0.9 blocks a frame; from the moment the camera leaves it (f1794) the front runs 60 blocks ahead of the camera's
// own distance along the axis (the probe's `line15.mjs front`, read through work/rebuild-15-21/front_keys.py) — the
// old law held it 85–108 blocks out and left the camera over finished land; 36 blocks put the camera inside the
// blueprint and the frame went white. The far rim (640 blocks) is reached at f1912, so slot 16's top-down rest
// stands over a whole world. `radial` turns the law from the old plane front to this distance. `rise`/`lift` are one
// pace for the whole land (no far rule), and they are short — 10 frames, 8 blocks — because a front at the nose only
// reads if the ground is up before the camera is over it: the old 28/16 stacked in the distance and forced the front
// out. `grid` is the blueprint's lead and the wire's fade after the fill.
export const BIRTH = {
  first: 1716,
  radial: true,
  axis: [-0.2056, -0.9786],
  front: [
    [75.0, 30],
    [82.2, 38],
    [89.4, 46],
    [96.6, 54],
    [103.8, 62],
    [111.0, 70],
    [136.6, 78],
    [169.4, 86],
    [205.9, 94],
    [243.9, 102],
    [281.8, 110],
    [319.8, 118],
    [356.5, 126],
    [390.2, 134],
    [422.1, 142],
    [450.0, 150],
    [473.4, 158],
    [492.8, 166],
    [640.0, 196],
  ],
  jitter: 4,
  checker: 3,
  seed: 1728,
  rise: 10,
  lift: 8,
  far: [1e6, 0, 0, 1e6, 0],
  grid: { lead: 12, fade: 8 },
};
