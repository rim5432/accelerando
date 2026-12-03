# Stage 6 · node analyses

> One folder per slot; the act's shared space is below. The expression stays in
> [`../../stages/stage6/design/aesthetic.md`](../../../stages/stage6/design/aesthetic.md).

| Slot | Node | Set | Camera | Evidence | Numbers |
|---|---|---|---|---|---|
| 0 | [node0](node0/README.md) | [space.md](node0/space.md) | [camera.md](node0/camera.md) | [evidence.md](node0/evidence.md) | [numbers.csv](node0/numbers.csv) |
| 1 | [node1](node1/README.md) | [space.md](node1/space.md) | [camera.md](node1/camera.md) | [evidence.md](node1/evidence.md) | [numbers.csv](node1/numbers.csv) |
| 19 | [node19](node19/README.md) | [space.md](node19/space.md) | [camera.md](node19/camera.md) | [evidence.md](node19/evidence.md) | [numbers.csv](node19/numbers.csv) |
| 20 | [node20](node20/README.md) | [space.md](node20/space.md) | [camera.md](node20/camera.md) | [evidence.md](node20/evidence.md) | [numbers.csv](node20/numbers.csv) |
| 21 | [node21](node21/README.md) | [space.md](node21/space.md) | [camera.md](node21/camera.md) | [evidence.md](node21/evidence.md) | [numbers.csv](node21/numbers.csv) |

## The act's space

# Stage 6 · Space — what stands in the frame, and what it affords

> The act holds both ends of three families: the World twice (slots 0 and 21), the Void twice
> (slots 1 and 19), and the curve (slot 20), the only place the void is a place. This page says
> what stands in each slot, at what extent, in which depth band, on what support and over what
> void. It decides nothing: a row is admitted in [`choices.md`](../../../stages/stage6/design/choices.md); the move the set
> affords is named in `camera.md`. Grammar: [`reference/grammar/space.md`](../../grammar/space.md),
> cited and not restated.
>
> **Reads.** Plan: [`plan.md`](../../../stages/stage6/design/plan.md) · T1.5, T2.4, T3.4, T4.6, T5.4. Admitted:
> [`choices.md`](../../../stages/stage6/design/choices.md) · C7. Bound: [`constraints.md`](../../../stages/stage6/design/constraints.md) · K13. Why:
> [`rationale.md`](../../../stages/stage6/design/rationale.md) · C7, K13.

## The act's space, in one paragraph

The five slots open and close the film. Two are the same world: the island the film opens on
(slot 0) and the island it dives back into (slot 21), one set entered from inside and reached
again from outside. Two are black with a pointer: the rewind's odometer and head (slot 1) and
the credit's label and head (slot 19). The fifth is the beam, shown whole as the exponential curve
in the void (slot 20), standing where the void up to now has held nothing.
One new device module is built here — the axis's dates,
`stages/stage6/films/wt1/film/devices/curve-axis.js`, mounted in the worktree, unlanded
([`choices.md`](../../../stages/stage6/design/choices.md) · C35); the world is the stage 5 build reused (`stage5/K10`), and the
curve is the film's own object, `film/systems/curve.js` (`K11`, corrected by
[`choices.md`](../../../stages/stage6/design/choices.md) · C23).

## The island, once (slots 0 and 21)

The island is the film's given World set (`reference/grammar/space.md` · *World*): voxel terrain —
green block hills, block trees, sandy cliffs, blue water — with a cone of strata columns below
the surface. Its tokens are the four world tokens `leaf`, `loam`, `water`, `sky`
([`frame.md`](../../../frame.md) · *Palette*); the history nodes are built things in space,
not landscape. What hangs under the disc is this stage's own answer, the strata cone
([`choices.md`](../../../stages/stage6/design/choices.md) · C4; `K9`); the capture cannot say whether the reference's underside is geometry
or a trail ([`reference/08_notes/open-questions.md`](../../08_notes/open-questions.md) § 8).

The two stands differ in three things, and the rows below say where:

- **Camera height.** Slot 0 opens at player height over the terrain, inside the canopy.
  Slot 21 arrives from outside the world, descends through the canopy, and levels out to the
  same player height.
- **Canopy.** Slot 0 is already among the trees; slot 21 passes through them on the way down.
- **HUD.** Slot 0 carries the year alone, late and low, with no title and no subtitle
  (`film/timing.js` `s00`, `dateAt` 42). Slot 21 carries no HUD on either side of the seam
  (`K4`; [`reference/08_notes/camera.md`](../../08_notes/camera.md) § 4).

The rhyme is the loop: the film's first and last frames are one place
([`reference/03_motion/stars.csv`](../../03_motion/stars.csv) · seam row;
[`reference/grammar/space.md`](../../grammar/space.md) · *Set rhymes*, *The island twice*).

## The stations

Extent is a percentage of the capture frame's width from `frames.csv` `obj_x0…obj_x1`
at the hold (±2 %); the capture-to-ours frame mapping is `camera.md` · top,
and the frame's own dimensions are [`frame.md`](../../../frame.md). *Measured* on the capture;
*designed* where the row states our own geometry.

| Slot | Set | Geometry | Extent on screen | Depth band | Support · ground · void | Light | What it affords |
|---|---|---|---|---|---|---|---|
| 0 | World · the opening island · 2026 · T1.5 | The island above, shared paragraph; block hills and trees, cliffs to one side, water, the strata cone below; no horizon line (*designed* on the world tokens) | Ground-level hold: `obj_x0=0`, `obj_x1=479` — 100.0 % of width, `obj_y0=215`, `obj_y1=851` (*measured*, f18 0.600 s; f30 1.000 s same). Pull-back disc: `obj_x0=0`, `obj_x1=253` — 52.7 % width, `obj_y0=311`, `obj_y1=711` (*measured*, f63 2.100 s; f62 62.3 %) | Station: terrain; Void: stars and sky behind; Screen: the year alone | Ground: the terrain plane, the one ground in this slot. Support: none under the disc — it floats on the line. Void: black and stars around | Daylight tokens on the lit solid; flat faces, no specular; the sky still through the glide. The world's material fogs to `sky` between its near and far distances, and the disc stand sits near the far end — the probe re-homes that fog toward `void` for the stand, and the mount pays ([`choices.md`](../../../stages/stage6/design/choices.md) · C26) | **Fly-through at ground level** over the plane; **drop back** until the island reads as a whole disc on the line; the leave that hands to the rewind. Cited grammar: *World* (`reference/grammar/space.md` · World) |
| 1 | Void · the rewind · 2026 → 1950 · T2.4 | No set. The odometer's year reel (2026 → 1950) in the screen band; the beam's red head swelling near centre-left; one reversed Perceptron grid slab as a single object out of time; backward star streaks (*designed*; the slab is the only later device, `stage1/design/choices.md` · C8) | No station bbox. At the hold f93 (3.100 s) the measured `obj_*` tracks the head and the year only: `obj_x0=0`, `obj_y0=294`, `obj_x1=455`, `obj_y1=694` (obj_n 1419) — the head, the year and the beam inside the frame, not a set; the head's tip sits at (154, 452) and the beam at (138, 436) (*measured*, [`reference/03_motion/frames.csv`](../../03_motion/frames.csv) f93) | Void: stars, streaks, head; Screen: the odometer reel | Ground: none. Support: none. Void: the black field the head and streaks ride in | The only warm is the head (`ember` at rest, `core` at the head); the rest is `void`; streaks are segments of the star field | **Hold** on black with the odometer and the head; the **pull-back** that flings the island out precedes the hold; the leave launches the first node with the ring burst. Cited grammar: *Void* (`reference/grammar/space.md` · Void) |
| 19 | Void · the credit · the date is `stage1/C26`'s, not the reference's 09.27 · T3.4 | No set. The beam's head with its own label; the two credit lines typed in the screen band; sparse stars; the terrain has dropped out below (*designed*; the copy is ours, `K8`) | No station bbox. At the hold f2445 (81.500 s) the measured `obj_*` tracks head and label only (*measured*, f2440 `obj_x0=0`, `obj_x1=411` includes the beam line; the head parks at (101, 443) from 81.233 s, `camera.md` · Slot 19) | Void: stars, beam, head; Screen: the two credit lines | Ground: none. Support: the beam line the head sits on. Void: black around | Flat ink on the HUD's face, no glow on the type; the head is the beam's `core`, the line `beam-pink` | **Climb up the line** the film has ridden; **hold** while the lines type; the **pull-back** that hands to the reveal. Cited grammar: *Void* (`reference/grammar/space.md` · Void) |
| 20 | The curve · the reveal · T4.6 | One 3D exponential tube, no flat backdrop; the island disc its last node; the axis labelled 1950 · 1970 · 1990 · 2010 · 2026; the parked places sit on the curve at the nodes' places (`K6`). The film's own module, `film/systems/curve.js`, mounted by the film's world layer in the stage's worktree, unlanded (`K11`, corrected by [`choices.md`](../../../stages/stage6/design/choices.md) · C23, C35) (*probe*) | Hold: `obj_x0=83`, `obj_x1=399` — 65.8 % width; `obj_y0=220`, `obj_y1=650` — 50.5 % height (*measured*, f2610 87.000 s; f2650 88.333 s same). Edge-on arrival f2484: `obj_x0=2`, `obj_x1=384`; f2550 5.6 % width as the line opens. Ours at the rest: the curve's box x 21.0–79.0 % W, y 26.0–75.0 % H, the stand 711.0 u off the curve's plane (*probe*, posecheck) | Station: the curve and its five date planes, things of the world (`C35`); Void: the empty black around it — here the void is a place; Screen: none | Ground: none. Support: the curve stands in the void on its own; no plinth. Void: the black the curve opens against | The tube is emissive along its length, brighter where the curve is steep; no shadow, no reflection; one tube radius, a 2 px core ([`frame.md`](../../../frame.md) · *Materials* 4; *Light*, the curve's tube) | **Pull-back to show it whole**; the **turn** from edge-on to face-on; the **dead hold** on the whole argument; the **dive out** at its last node. Cited grammar: the World's last node and the Void's surround (`reference/grammar/space.md` · World, Void) |
| 21 | World · the loop · no date · T5.4 | The island above, shared paragraph, re-entered through the canopy; the four world tokens again; no second world, no new device (*designed*) | Arrival disc f2682 (89.400 s): `obj_x0=314`, `obj_x1=378` — 13.3 % width. Canopy pass f2700: `obj_x0=236`, `obj_x1=479` — 50.6 %. Level-out and last frame: `obj_x0=0`, `obj_x1=479` — 100.0 % width, `obj_y0=215`, `obj_y1=851` (*measured*, f2712 90.400 s; f2738 91.267 s — the bbox matches f0 exactly) | Station: terrain; Void: sky behind; Screen: none | Ground: the terrain plane, same stand as slot 0. Support: none on arrival. Void: the dive comes out of the black | Daylight tokens, lit solid, flat faces; the sky switches on under the dive (`reference/08_notes/effects.md` · E16) | **Dive back into the canopy**; **level-out** into the opening's own glide; the seam lands on slot 0's stand — a landing, not a cut. Cited grammar: *World* (`reference/grammar/space.md` · World) |

### Why the two island extents differ

The ground-level reading (slot 0 hold 100.0 % width; slot 21 level-out 100.0 %) is the camera
**inside** the world: the terrain plane fills the frame and there is no horizon to read
against. The disc reading (slot 0 pull-back 52.7 % width; slot 21 arrival 13.3 %) is the
camera **outside** it: the whole floating island is a station against the void, so its extent
is the disc against black. The two are one set at two positions in depth, not two scales of
the same picture. The other pull-back disc on record, 62.5–63.2 s, is the world scene's rise
(`reference/grammar/camera.md` · *crane up, then pull-back to a disc*); it belongs to stage 5, not
this act.

## The depth bands

Per the grammar's three bands plus overlay (`reference/grammar/space.md` · *Depth bands*):

- **Screen.** The year in slot 0; the odometer reel in slot 1; the two credit lines in slot 19.
  Fixed boxes, never transformed, never smeared but for the
  odometer's own reels (`stage2/K6`).
- **Station.** The island (0, 21), the head and label (1, 19), the curve and its five date
  planes, things of the world as mounted (`C35`) (20).
- **Void.** Stars, streaks, the beam line, the dust. It drifts under 1 px/frame in the holds
  and never parallaxes with a station's travel.
- **Overlay.** The beam's line, the streaks, the head's glow: drawn above the world, below the
  HUD (`reference/grammar/space.md` · *Depth bands* · Overlay).

## Entrance and exit

- **Slot 0** is the film's first frame: the world stands from frame 0, not faded in. It leaves
  up-left under the pull-back, the disc tumbling out lower-left, black by 2.2 s
  ([`reference/08_notes/camera.md`](../../08_notes/camera.md) § 3, gap 1.9–2.4).
- **Slot 1** holds the black origin; its leave is the ring burst round the head, launching the
  first node — that burst close-up is owed to this stage and stands in for it now
  (`stage2/C37`).
- **Slot 19** climbs the line, holds, pulls back; the credit lines and the year fade into the
  reveal's first frames (`HUD_EXIT` f2528–2549, `film/timing.js`).
- **Slot 20** holds the whole curve, then the dive leaves at its last node; the head is gone
  after 85.7 s and does not return ([`reference/08_notes/camera.md`](../../08_notes/camera.md) § 4).
- **Slot 21** has no exit: it levels into slot 0's first frame. The seam is one path's landing
  (`K2`, `K3`), not a cut.

## Set rhymes

- **The island twice.** Opening and loop are one world, entered from inside and reached from
  outside; the rhyme is the loop (`reference/grammar/space.md` · *Set rhymes* · *The island twice*).
- **The line under the disc and the curve.** The thin line under the opening's disc is revealed
  in slot 20 as the curve, and the island is its last node (*inferred* identification,
  [`reference/08_notes/camera.md`](../../08_notes/camera.md) § 5).
- **The void twice.** Slot 1 holds the origin, slot 19 the signature; both are black with a
  pointer and no set. They bracket the history, not each other's look.

## What the space refuses

- **No second world.** Slot 21 reuses the stage 5 island; no new terrain is built here
  (`stage5/K10`).
- **No graph backdrop.** The curve is a 3D tube in the void; no flat plane, no grid, no drawn
  axes behind it (`stage1/design/choices.md` · C27).
- **No room, no horizon.** The world slots are ground level over terrain; there is no ceiling,
  no interior, and no horizon reading the capture does not give.
- **No device in the void slots.** Slots 1 and 19 carry an odometer, a head, a label and
  streaks; no station floats in them.
- **No per-node marker on the curve.** The axis says the five dates and nothing else: no marker
  per node, no pulse (`stage1/design/choices.md` · C27).

## Sources

| What | Where |
|---|---|
| The set families, the bands, the rhymes, the world's affordances | [`reference/grammar/space.md`](../../grammar/space.md) |
| Station extents on screen, per hold | [`reference/03_motion/frames.csv`](../../03_motion/frames.csv) `obj_*` |
| The head's parks and rides | [`reference/03_motion/head_runs.csv`](../../03_motion/head_runs.csv) |
| The seam's measured frame against the first | [`reference/03_motion/stars.csv`](../../03_motion/stars.csv) · seam row |
| Node windows, devices, verbs | [`reference/07_timeline/nodes.csv`](../../07_timeline/nodes.csv) idx 0, 1, 19–21 |
| What each set looks like on the capture | [`reference/11_aesthetics/imagery/readings.md`](../../11_aesthetics/imagery/readings.md) § 0, 1, 19–21 |
| Our windows, lines, HUD exit | [`film/timing.js`](../../../film/timing.js) `s00`, `s01`, `s19`, `s20`, `s21`, `HUD_EXIT` |
| The world tokens and the tube's material | [`frame.md`](../../../frame.md) · *Palette*, *Materials*, *Light* |
| The underside open item | [`reference/08_notes/open-questions.md`](../../08_notes/open-questions.md) § 8 |
