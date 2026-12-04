# Probe s15-continent · the continent (v4)

Status (2026-12-05): **the continent cut has a current segment, f1668–2224, 558 f / 18.600 s, in
the 12,101,748 B share encode archived at `../../../../renders/stage5/final-check5-share.mp4`
(1080 × 1920, 30 fps, 558 f); the 72,614,054 B master was on the sandbox shelf and was removed
with the land. `final-check4` was the pre-survey twin, same camera and light, and its K6
readings stand.** The entry was re-rendered after s14's crane and overlook were raised 18 u. The
continent is mounted by `one-world.js` from f1712 and is whole when it enters: `BIRTH.first` 1620,
front 0–30 f, jitter 2 plus a one-block max filter, so f1728 has no newborn comb; walls wait for
the later of their two columns. s15's line is re-authored from the shore to the col and the lift,
entered 18 u high on s14's raised descent and bridged over the island; the pre-raise cut (1080p,
69,031,566 B) was on the sandbox shelf and is superseded; it and its 540p companion were removed
with the 2026-12-05 land. The hookup landed as `2503a67`; `final-check5` was sent to the
owner's Feishu self-chat on 2026-12-04, and the owner's read is pending. The survey trial
(`C76`, `plan.md` · T7.4) adds a 32-block macro-chunk band over the finished continent
(f1960–2004, z 40 → −300, no vertex moved); its `scan-preview5.mp4` preview was on the sandbox shelf and is not carried into the trunk; the
rendered cut carries the survey.
The look is
[`../../design/aesthetic.md`](../../design/aesthetic.md) · Slot 15, A27–A33 continent reading; the measure and the
open list are [`../../../../reference/nodes/stage5/node15/space.md`](../../../../reference/nodes/stage5/node15/space.md) ·
The continent. This page is the probe's operational note: what it is, what runs, what is open.

## What it is

A floating continent ten times the cut island's width — `R = 300` blocks, `BLOCK = 0.5 u`, a 601 × 601 grid — in the
cut's own art: its block pitch, its twenty tiles — the cut's fifteen copied bit for bit, five new ones in the same
language — its tree silhouettes, its sky and its linear light. Beyond the rim is air; the land ends in cliffs, a rock keel hangs
under it, and falls leave the rim. There is no sea, no haze ring and no fog.

The geography is grown, not laid out: a rim of headlands and bays, hill country under one ridged range that stands on
a high floor, a river traced down the route's own valley through a lake and a gorge to both rims, its tributaries
traced off the drainage and relaxed into courses, depressions filled into fifty lakes and ponds, snow in fields above
a wandering line, bare rock on every ledge of two blocks or more and above a rock line, meadow, wood, birch wood,
taiga, a dry south-west and two cherry groves by climate. The sun is in the east-south-east, high enough that a
hillside keeps its west face.

## The cut's segment

f1668–2224, 558 f / 18.600 s; the 72,614,054 B master was on the sandbox shelf and was removed
with the land; the 12,101,748 B share encode is archived at
`../../../../renders/stage5/final-check5-share.mp4`; `final-check4` was the pre-survey twin
(72,633,731 B). The pre-raise render (1080p, 69,031,566 B, 556 f / 18.533 s) was on the sandbox
shelf and is superseded; it and its 540p companion were removed with the 2026-12-05 land. The four seams
f1728 / 1888 / 2048 / 2208 are continuous; 0 page errors on the final segment. K6: 22.2 % before
the gate at f2038, 100 % paper f2039–2047, 23.4 % at f2048; f2036 keeps 0.9 % pure paper. The
segment's own line: 275.8 u over 160 f, peak 2.39 u/f (71.8 u/s) at f1835, entered
18 u high on s14's raised descent with a 76.8 u bridge over the island (f1728–1790.8); s16
climbs to a 460 u rest (420.6 u, peak 6.58 u/f at f1933–f1936); s17 dives 335 u / 126 f, turn
135.96 u, minClear 17.66 at f2193, PITCH 0.35, largest view step 4.72° a frame. The segment is
re-cut by `tools/line15.mjs` → `patch15.py` → `tools/clock/generate.py` → `seams.mjs`.

## The line

Ten seconds, one take, level: the horizon never tilts — there is no bank — and it keeps near one height over the land,
the head following the ground's climb and fall only a little. The shuttle starts off the south shore already flying and
goes up the river, over the lake, through the gorge head-on and over the col, down to the north cape. From 1.2 s the
head leans off the line to the left, 11° a second; leaving the gorge it lifts to a beat of sky; past the rim, while the
craft begins a half turn to the right and the island is behind it, the head crosses that sky fast — there is nothing
in the frame to judder — and is down to the island's pace before the island slides in from the lower left. The head is
down to a few degrees a second by 7.5 s and holds the island's heart from 8.6 s; the craft brakes to rest at 8.8 s under
the east shoulder, and the island is never out of the frame from 4.9 s on.

| | v2 | v3 | v4 |
|---|---|---|---|
| continent | R 150 · rim 75 u | R 300 · rim 117–150 u | R 300 |
| line | about 25 u/s | 515 u at 69.9 u/s | 547 u at 71.6 u/s |
| bank | — | up to ±38° | none: the horizon is level |
| the gorge | — | flown side-on, the head already turned | head-on |
| the head | a look-back at rest, after 1.5 s of sky | a 1.8 s turn from the lake, 120°/s at its fastest | a lean of 23° over the land, a lift to the sky, one left turn after the rim |
| brake / rest | — | 7.1–7.8 s / 7.8–9.0 s | 6.6–8.8 s / 8.8–10.0 s |

How the line is made (`path.js`): over the land it is the river's own course under a smoothing spline, clamped to the
course in place and heading at the cape, so what joins on there carries the same tangent — a bend of the river shorter
than 22 samples is cut, a longer one followed; off the rim it is a half turn of one radius, 0.5 R, that leaves on the
same heading. The height is cut from a soft floor — the ground with the clearance, raised under what is ahead and
under what has just been left, each on a slope that gives out before the window's edge — averaged into a glide and held
off the ground by a soft maximum: no step of bed or crown is followed, none is flown through. The line is walked by its
own length as flown, so the climb costs what it costs at one speed. The head's rate after the rim is a table by seconds
read off the rim, and it never goes past the island's heart: the brake cannot leave the turn unfinished.

## Current measure (x10)

Read without a browser by `node tools/measure.mjs 300`:

| | value |
|---|---|
| land columns | 181,003 on the continent, 1,251 on four islets |
| peak / keel | 140 blocks (70 u) / −116 blocks |
| lakes | 50 (5,466 columns); river 1,521 columns; 4 falls (2 on the route, 2 natural) |
| trees | 5,123 — oak 2,316 · birch 1,723 · spruce 719 · cherry 365 |
| biomes | meadow 16.1 % · forest 25.1 % · birch 15.4 % · taiga 7.1 % · snow 4.2 % · dry 3.7 % · cherry 4.8 % · rock, sand and shore 23.5 % |
| mesh | 1,188,289 quads — land and keel 770,386 · trees 400,633 · water 17,262 · falls 8; 131 MB of vertex data; 0 faults |
| build in node | field 1.8–7.4 s · shade 0.1–0.3 s · mesh 0.7–2.6 s (by the machine's load) |
| line | cruise 71.6 u/s · length 547 u · over the north rim 3.69 s · nearest crown 5.38 blocks |

The largest step any frame takes at thirty a second:

| | v3 | v4 |
|---|---|---|
| the head's turn over the land | — | 15°/s |
| the head's turn with the island in the frame | 120°/s | 20°/s |
| the head's turn over the beat of sky | — | 80°/s |
| the head's pitch | — | 26°/s (lifting to the sky) |
| the line's own heading | — | 61°/s (the river's first bend, the half turn) |
| climb · brake | a 3.5-block step at the fall's lip | 32.5 u/s · 49 u/s² |

## Files

- `film/devices/continent/` — the cut copy: the same field, atlas, mesh, shade, view and birth, mounted by
  `film/devices/one-world.js`; this page's `modules/` is the R&D copy.
- `modules/config.js` — the contract: scale and presets, biomes, materials, the tile list and base colours, the
  sky and the sun, the layout (the range's lobes, the rim's lobes, the islets, the spires, the route).
- `modules/noise.js`, `modules/route.js` — seeded Perlin and its sums; the route's closed spline.
- `modules/field.js` — the mask, the relief, the route's valley, lake basin and gorge, the keel, the drainage, the
  rivers, the climate, the surface, the grass tint, the trees, the falls.
- `modules/shade.js` — the sun's verdict on every face and the sky it sees, baked from the heightmap.
- `modules/mesh.js` — raw triangle data: a skin a chunk, the merged tree cells, the water, the falls.
- `modules/atlas.js` — the tile painter.
- `modules/view.js` — the three.js assembly: the block, water, fall, cloud and sky shaders.
- `path.js` — the shuttle's line and its closed-form pose.
- `tools/line15.mjs` — the cut's s15 / s16 / s17 lines and their `fall` read; `tools/patch15.py` — writes the keys
  back to `STORYBOARD.md` and asserts the four seams; `tools/regen.sh` — the one chain: poses → patch → clock →
  seams; `tools/seams.mjs`, `tools/measure.mjs`, `tools/speed.mjs`, `tools/picture.mjs` — the read-outs.
- `index.html` — the 1920 × 1080 moving proof: the flight for ten seconds, then the three still cameras for a second
  each.
- `tools/macro-cam.js` — the three macro cameras, solved from the world's silhouette; `tools/measure.mjs` — the
  numbers above.
- `stills/preview-hero-960.png`, `stills/preview-keel-960.png`, `stills/preview-top-960.png` — the three stills at
  960 × 540; `stills/macro-*-3840.png` — the same at 3840 × 2160.

## Commands

The numbers, headless:

```bash
node tools/measure.mjs 300
node tools/macro-cam.self-test.mjs
```

Frames, stills and the clip run through the pinned CLI, one render at a time on stage 5's lane
(`stages/stage5/snapshots/lane.ps1`), from the worktree's root after `. ./tools/env.sh`:

```bash
npx hyperframes@0.9.94 snapshot stages/stage5/probes/s15-continent --at 1.5,3,9.5 --no-end --json   # frames; 10, 11, 12 = the stills
cd stages/stage5/probes/s15-continent && npx hyperframes render . --quality looks --sdr --start 0 --end 10 --output <clip.mp4>
npx hyperframes render . --format png-sequence --fps 1 --resolution landscape-4k --output <dir>   # frames 10–12: the stills
```

## Open

1. **The owner's read of the cut.** The current segment (f1668–2224, 558 f / 18.600 s) is
   archived as the 12,101,748 B share encode at `../../../../renders/stage5/final-check5-share.mp4` and was sent on 2026-12-04; `final-check4`
   was the pre-survey twin. The pre-raise 540p cut was removed. The questions put to them:
   does the 18 u rise read as a smooth crane, is the f1728 island framing too close, is the
   460 u rest the right scale, does the s17 end hold its edge after the 0.35 pitch, does the
   HUD smoke row read cleanly on the lit ground, and does the 32-block survey read as a wave.
2. **The cut copy.** `film/devices/continent/` carries the same field, atlas, mesh, shade, view and birth; `one-world.js`
   mounts it from f1712. The probe's `modules/` stays the R&D copy; the two must not drift.
3. **The hookup into slot 15.** The mount is landed on the trunk as `2503a67`. The slot's 5.33 s line is re-authored from
   the shore to the col at f1875, entered 18 u high on s14's raised descent and bridged over the island; the lens opens from 38° to 66° and s16 climbs to the 460 u rest. Owed: the owner's read. The four seams are checked; the pre-raise
   cut has 0 page errors.
4. **The far side.** From below the base level the last frame shows the cliffs, the keel and the peaks, not the land;
   a rest that showed both would sit higher and farther.
5. **The hills.** A hillside of one-block steps still reads as contour lines from the high three-quarter.
