# Stage 3 · Evidence

The proof of correspondence for the act's two nodes, one ledger row per slot. The measured
rows trace to `reference/03_motion/camera.csv`, `frames.csv`, `head_runs.csv`, `hud.csv` and
`reference/11_aesthetics/imagery/stills.csv`; the frames were read off
`reference/00_source/original.mp4` through `reference/09_scripts/stills.py`, sheets under
`work/evidence/` (gitignored, committed nowhere). A slot whose row lacks arrival, hold and
departure frames admits no camera choice (`stage1/design/constraints.md` · K16).

Read by [`plan.md`](plan.md) · T2.2 (Slot 4), T3.2 (Slot 5). Admitted as a page by
[`choices.md`](choices.md) · C8; bound by [`constraints.md`](constraints.md) · K16, K18, K20; the
reasons are [`rationale.md`](rationale.md) · R29, R21, R23, R25.

The capture is 480×852 at 30 fps; pixels are capture pixels, ×2.25 for the film's 1080×1920. The
speeds in the Camera cell are the note's, quoted with its phase (`camera.md` § 2 row n, phase
t0–t1): dx, dy px/s, zoom %/s, roll °/s, tagged `[note]`. The f range and the ok count are ours,
recomputed from `reference/03_motion/camera.csv` over inliers ≥ 0.5 (`reference/03_motion/camera.csv` f a–b, ok n/N): per-frame mean ×30
for px/s, zoom ×3000 for %/s, roll ×30 for °/s. No mean is attributed to a range that does not
produce it: where our recomputation over that range differs from the note by more than a tenth,
the cell adds `[recomputed: …]` in brackets; where the fit passes fewer than a third of the
frames, the cell says so and keeps the note's phase value as the only speed. Where the fit fails
outright the phase row is cited and the failure is marked. Set extents — the bands and the
reference measures — live in [`space.md`](space.md); this ledger's own rows record our measured
readings against them (below, *Device extent at the hold*). The fifth change step, `focusEnd`, is
read off the
clock as committed in [`film/timing.js`](../../../film/timing.js); a change to the clock's focus
phase moves it, so the ledger is regenerated in that commit. The working tree's +3 is another
session's `film/`, not chased here.

| Slot · node · our window · reference window | Arrival (f, s) | Hold (f, s) | Departure (f, s) | Still (f, s) | Set observed (frames) | Camera measured (`[note]` = `camera.md` § 2 row, its phase value; ours = `camera.csv` f range, ok n/N; `[recomputed: …]` where the range does not reproduce the note) | RE source | Our side | Difference | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| Slot 4 · AlexNet, 2012 · ours f304–400, 10.133–13.333 s · reference f291–357, 9.700–11.900 s | f309, 10.300 s — blurred halftone cat enters mid-frame | f345, 11.500 s — still in the lift's easing; second hold f351, 11.700 s | f355, 11.833 s — reverse underway; next slot first f357, 11.900 s | f345, 11.500 s (`stills.csv` f345) | f290, 9.667 s: slot 3's chessboard still leaving; f309: cat plane, head below-left; f345: three labelled bars upper right, two dotted cube stacks below; f351: long bar grown to the bright head; f355: assembly reversing, blurred streaks; f357: stack leaving upward. Sheet `work/evidence/s3-4.jpg` | [`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2 · row 3. Incoming: `reference/03_motion/camera.csv` f291–301, ok 0/11, fit fails. Lift — note row 3 (lift 10.4–11.8): dx −7, dy +384 px/s (peak 1,053), zoom +3 %/s, roll +1 °/s `[note]`; `reference/03_motion/camera.csv` f312–354, ok 32/43 `[recomputed: dx −0.5 px/frame ≈ −15 px/s, dy +10.8 px/frame ≈ +324 px/s; zoom +3.4 %/s, roll +0.5 °/s]`. Leave — note row 3 (reverse at 11.8): dx −195, dy −470 px/s, zoom +3 %/s, roll +1 °/s `[note]`; `reference/03_motion/camera.csv` f355–357, ok 1/3 `[recomputed: dx −10.2 px/frame ≈ −307 px/s, dy −21.8 px/frame ≈ −654 px/s; zoom +14.0 %/s, roll +0.2 °/s]` | Krizhevsky, Sutskever, Hinton, NeurIPS 2012; ILSVRC-2012 index (`STORYBOARD.md` · Frame 4) | *Designed.* `timing.js` s04 `camera` null; change 304 / 308 / 312 / 320 / 325; `u` 0.663359. No camera row written · owner C9, C12, K18 | The lift-and-leave shape is kept; speed, peak, zoom and roll are ours to settle inside the grammar's band. Our copy pairs 15.3 % against 26.2 %; no in-world CJK label on frame | designed |
| Slot 5 · AlphaGo, 2016 · ours f400–496, 13.333–16.533 s · reference f357–492, 11.900–16.400 s | f372, 12.400 s — board pops in blurred | Board hold f381, 12.700 s; macro hold f435, 14.500 s | f448, 14.933 s — rise begun, board tilting away; next slot first f492, 16.400 s | f438, 14.600 s (`stills.csv` f438) | f356, 11.867 s: slot 4's stack leaving in rain; f372: blurred board entering; f381: whole board oblique, two corner stone groups; f399: slow push; f405: dive, board tilted; f427: skim, stones as bodies, no rim; f435 / f438: ring around the black stone, near stones soft; f448: board receding; f492: empty dotted arc, slot 6 beginning. Sheet `work/evidence/s3-5.jpg` | [`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2 · row 4. Drop — note row 4 (drop 11.9–12.6): dx +86, dy −284 px/s, zoom −77 %/s, roll −2 °/s `[note]`; `reference/03_motion/camera.csv` f357–378, ok 4/22 (recomputed +86.5, −284.2 px/s; −76.7 %/s; −1.8 °/s, matches). Hold — note row 4 (hold 12.7–13.1): dx −3, dy +1 px/s, zoom +2 %/s, roll 0 `[note]`; `reference/03_motion/camera.csv` f379–392, ok 14/14 (hold noise: fit −1.1, −0.6 px/s; +0.1 %/s; 0.0 °/s). Push — note row 4 (slow push 13.1–13.4): dx −42, dy +21 px/s, zoom +50 %/s, roll 0 `[note]`; `reference/03_motion/camera.csv` f393–401, ok 9/9 `[recomputed: dx −1.1 px/frame ≈ −34 px/s, dy +0.6 px/frame ≈ +17 px/s; zoom +35.8 %/s, roll −0.2 °/s]`. Dive — note row 4 (dive 13.4–13.6): dx +302, dy −114 px/s (peak 1,077), zoom +144 %/s, roll −24 °/s `[note]`; `reference/03_motion/camera.csv` f402–407, ok 6/6 (recomputed +302.4, −114.0 px/s; +144.1 %/s; −24.1 °/s, matches). Skim — note row 4 (skim 13.6–14.4; the speed is the 14.2–14.4 slice): dx +20, dy −607 px/s, zoom +1 %/s, roll −1 °/s `[note]`; `reference/03_motion/camera.csv` f408–431, ok 3/24 — under a third pass, the note's phase value is the only speed `[recomputed over f408–431: dx −0.2 px/frame ≈ −5 px/s, dy −26.3 px/frame ≈ −790 px/s; zoom +3.2 %/s, roll +0.7 °/s]`; `reference/03_motion/camera.csv` f408–441, ok 13/34 (skim + macro hold). Macro hold — note row 4 (hold 14.4–14.7): dx +9, dy −2 px/s, zoom 0 %/s, roll −1 °/s `[note]`; `reference/03_motion/camera.csv` f432–441, ok 10/10 (recomputed +8.8, −2.0 px/s; −0.5 %/s; −0.6 °/s, matches). Rise — note row 4 (rise 14.7–16.0): dx −209, dy +506 px/s (`stars`), zoom −6 %/s, roll +4 °/s `[note]`; `reference/03_motion/camera.csv` f442–480, ok 7/39 — under a third pass; the `stars` value is the only speed, the fit does not reproduce it | Google, 2016-03-08; DeepMind (`STORYBOARD.md` · Frame 5) | *Built.* `timing.js` s05 carries a `camera` row: nine beats (arrive 411–415, hold 416–423, push 424–431, dive 432–435, skim 436–448, macro 449–459, rise 460–477, out to 496); change 400 / 404 / 408 / 416 / 424; `u` 0.744354. The reference's 136 frames are compressed into our 96 at k = 96/136 (`design/camera.md` · Compression) · owner C10, K18 | The five-beat path is kept as shape; speeds, zoom and roll are ours to settle. The dive's roll is the look's one named dive roll. The ring is staging; the move is unnamed; board and stones are matte lit solids, no gloss | designed |

## Slot 5 state boundaries — T3.2 · C10, K17

The skim and the hold are separate states inside one node; their frames stand on their own
boundaries, not described generically (`reference/08_notes/camera.md` § 2 · row 4;
`reference/03_motion/camera.csv`; `frames.csv`).

| State | Reference frames | Reference time | Evidence frame |
|---|---|---|---|
| Drop | f357–378 | 11.900–12.600 s | f372, 12.400 s |
| Hold | f379–392 | 12.633–13.067 s | f381, 12.700 s |
| Slow push | f393–401 | 13.100–13.367 s | f399, 13.300 s |
| Dive | f402–407 | 13.400–13.567 s | f405, 13.500 s |
| Skim | f408–431 | 13.600–14.367 s | f427, 14.233 s |
| Macro hold | f432–441 | 14.400–14.700 s | f435, 14.500 s; still f438, 14.600 s |
| Rise | f442–480 | 14.733–16.000 s | f448, 14.933 s |

The per-state means, zoom, roll and inlier counts are the ledger row's *Camera measured* cell,
not repeated here.

## Device extent at the hold — T2.6 · T3.6 · C9, C12, C10 · K20

The two gates read the station's bounding box in both axes, against the two bands in
[`space.md`](space.md) · Slot 4 / Slot 5. The earlier read kept width only; these rows carry the
height as a measured number too, and a pass needs both axes.

| Slot · node | Beat (frame · s) | Width band (`space.md`) | Height band (`space.md`, aim middle) | Width measured | Height measured | Status |
|---|---|---|---|---|---|---|
| Slot 4 · AlexNet | f345 · 11.500 s, the climb | aim ≈ 69 % | 39.5–99.6 %, aim ≈ 60 % | 761 px = 70.5 % of 1,080 | 1,112 px = 57.9 % of 1,920 | **passes**, on the rebuilt device ([`choices.md`](choices.md) · C19; [`../runtime/log.md`](../runtime/log.md) · L15): width 1.5 points over its aim, height 2.1 under its middle and inside the band. Before the rebuild 739 px = 68.4 % wide and 422 px = 22.0 % high, failing height |
| Slot 5 · AlphaGo | f424 · 14.133 s, the settled hold (reference f380 12.667 s / f399 13.300 s) | 60–88 %, aim ≈ 69 % | 25.2–85.1 %, aim ≈ 60 % | 966 px = 89.4 % of 1,080 (edges 55 → 1,020) | 910 px = 47.4 % of 1,920 (edges 667 → 1,576) | **passes on both axes, with the width ceiling re-priced**; the top is 22 px above the reference's 689 — 48.5 % inside 25.2–85.1 %, and 99.4 % of the reference hold's own 972 px width, 0.6 points under it and 1.2 inside the device's ceiling at its ×1.03 stand (978 px = 90.6 %, [`space.md`](space.md) · Slot 5 · Extent); the reference's own hold measures 972 × 949 px: this is 99.4 % of its width and 96 % of its height, and the mid-row pitch is 48–49 px against the reference's 46–50; the box is the board's own warm hue (`work/stage3/s05/plate.py`), not `bbox.py`'s void threshold, which counts the sky's stars (1,035 px wide on the same frame). The hold's frames 14.0 and 14.133 read 966 × 910 and 964 × 911 (tops 667, 662) — one still after the knock's scope and the stand push were closed; 13.867 is the settle, 976 × 929 at 632 The clock row it replaces read `f381 · 14.700 s`: f381 in the reference is 12.700 s, and our 14.700 s is f441, so the frame and the clock named different instants. The plate now sits below the frame's centre (centre (533, 1,164) against the reference's (540, 1,164)) |

**Method.** The extent is read on the device's own probe frame at the film's own pose and depth
for that beat (`probes/set4`, `probes/set5`): threshold the frame against the void `#06070B`, and
take the non-void mask's horizontal and vertical span as the box. Two things are kept out of the
extent, or the box is the frame: the HUD's three bands (year, title, subtitle), whose top strip is
zeroed before thresholding; and the star field, whose sparse dots are dropped by the dense-row and
-column cut the extent reads through. Width and height are read separately, in pixels and as a
share of the 1,080 width and the 1,920 height. The repeatable run is
[`../snapshots/bbox.py`](../snapshots/bbox.py) `measure`;
the bands and the height's middle aim are [`space.md`](space.md) · Slot 4 / Slot 5. A row passes
only when both axes are in band: a width inside its band does not pass it if the height is out.

## Notes

- Both slots are `designed`: the reference frames above are evidence of the original's
  correspondence, not a build of ours. The `camera` field in `timing.js` is null for s04 and
  s05; the slots have not been rendered.
- The reference's in-world labels and its move-37 narrative are recorded here as evidence of
  how the original arranged the node; they are not our copy (`correspondence.md` rows 4–5).
## Slot 5 · The camera against the original — T3.2 · C22, K18

Ours beside the original at the instants the uniform mapping puts on ours (k = 96/136): stills of
the root composition at HEAD `3a71e2a` with the node's change and nothing else, paired with the
original's frames. The far edge is its height in the picture at x = 0 and x = 479 of the
original's 480 × 852; the stone is the move's own, its centre.

| Ours | Original | Far edge, original | Far edge, ours (the path's) | The move's stone, original (x, y) | The move's stone, ours | Read |
|---|---|---|---|---|---|---|
| f411 | f373 | 328, 331 | 329, 327 | not yet shown | not yet shown | the board's first frames: level, the same size |
| f424 | f391 | 308, 309 | 310, 309 | — | — | the hold: every stone within 5 px of its place, read on the still |
| f433 | f404 | 270, 269 | ≈ 275, 272 | 358, 480 | 356, 484 | the push: the stones along the far side within 2 px |
| f445 | f421 | 469, 546 | 465, 540 | 250, 352 | 247, 348 | the dive: the far side's stones within 5 px, the near stones soft in both |
| f452 | f431 | 302, 345 | 337, 382 | 245, 413 | 246, 412 | the landing: the ring opening about the stone; our far edge 35 px low, between its keys |
| f456 | f436 | 304, 347 | 308, 349 | 242, 410 | 249, 420 | the macro: the ring 2.2 cells, the slab's side under the near edge |
| f466 | f450 | 751, 791 | 750, 790 | 203, 568 (f455) | 207, 570 | the rise's first half: the move's stone and the white beside it within 9 px |
| f471 | f458 | 812, 856 | 813, 858 | 190, 640 | 193, 642 | the rise: the far side's line held, the near stones gone below |
| f477 | f466 | 833, 873 | 828, 861 | — | — | the rise: the last of the board at the frame's bottom |
| f486 | f479 | stars and the head | stars and the head | — | — | the exit |

Differences held, not closed: the slab's side stands about 100 px lower at the macro's left than
the original's (the lens, `C22` · 6); the head's glow is a disc of its own where the original's is a
point on a line (the beam layer); the sky's dust is far denser than the original's (the void layer);
the copy types a beat behind (the HUD layer); and slot 4's outlined decks stand in the hold's
upper left (slot 4's device, `T2`). None is this node's file.

## Slot 5 · The camera against the original, second read — T3.2 · C25, K18

The path read a second time and the board rebuilt (`C25`). The same instrument as the row above, on
stills of the film in a clean worktree at `9e940ab` with this change's files alone: the far edge's
height at x = 40 and x = 440 of the original's 480 × 852, and the stones' own widths. Each original
frame is named by k = 96/136 from ours.

| Ours | Original | Far edge, ours | Far edge, original | Difference | Read |
|---|---|---|---|---|---|
| f411 | f372.6 | — | — | — | the arrival: at the right place (the geometry's 328/326 against the original's about 330/333) but all smear — no edge to read under the cut |
| f413 | f375.4 | 316.8, 314.0 | 318.0, 317.8 | 1.2, 3.8 | the first sharp frame after the cut |
| f415 | f378.3 | 312.8, 309.3 | 310.6, 308.6 | 2.2, 0.7 | the hold settling |
| f420 | f385.3 | 308.1, 309.8 | 309.9, 308.8 | 1.8, 1.0 | the hold |
| f424 | f391.0 | 316.3, 309.6 | 309.6, 309.0 | 6.7, 0.6 | the push's first frame |
| f435 | f406.6 | 238.8, 252.5 | 228.0, 252.7 | 10.8, 0.2 | the dive; the left edge 10.8 px high |
| f445 | f421.0 | 475.2, 538.7 | 474.4, 539.3 | 0.8, 0.6 | the dive's end |
| f451 | f429.2 | 349.6, 386.3 | 345.5, 383.0 | 4.1, 3.3 | the last glide frame |
| f452 | f431.0 | 308.5, 347.0 | 304.9, 341.7 | 3.6, 5.3 | the macro's first frame, still |
| f459 | f441.0 | 304.6, 343.4 | 309.0, 344.9 | 4.4, 1.5 | the macro, the ring out across the board |
| f463 | f446.0 | 327.2, 363.2 | 324.1, 360.2 | 3.1, 3.0 | the rise; the ring gone |
| f468 | f453.0 | 416.6, 455.7 | 408.1, 445.4 | 8.5, 10.3 | the rise's last frames |

The board at the hold (f424 against the original's f391), measured the same way on both: the
stones' median width 20 px against 19; the lattice's dark runs 2 px against 2; the wood's median
BGR 130, 179, 210 against 135, 175, 199 — the appearance the first read called 20 % heavy is
inside 5 % in every axis. The ring, on the same pair: an opaque band, 106 px at its open (2.25 cells)
running out to 250 px by f463, half-width 5 → 11; at f453 its width across the seat's row 108 px,
at f459 45 against the original's 47 at f441, gone by f463 where the original's last readable is 23 px.

Not closed and not called closed: the ring's inner edge is softer than the original's, a bloom where
the original's is a line; the move's stone against the sky is black on black, so its 385 px hang reads
only once it crosses the board's lit face, where the original's grey smudge reads throughout; the
arrival's frame itself cannot be read; the dive's left edge and the rise's end keep 8–10 px; and
the slab's side still stands lower at the macro's left, the lens's own limit (`C22` · 6).
## Slot 5 · The head's glow — T3.3 · C28

The glow read before and after `glowZoom(t)`, on the beam layer's own stills at 1:1, with the
weak-red mask's box as the measure (the core and the halo together, the hairline excluded):

| Beat | Before | After | The original |
|---|---|---|---|
| 13.850 s, the arrival's close stand | 260 × 260 px disc | a point with its hairline | f376–f378: a point and a hairline |
| 14.000 s, the hold | 234 × 234 px at (633, 431) | 86 × 86 px at (630, 435) | f391 99 × 86 at (630, 410) |
| 4.000 s, the burst; 11.500 s, slot 4 | as built | as built | unchanged |

The lens read 6.97 where the head stood at ×0.94: the path's target is an aim point 2.2 u under
the camera, not the head, and `moveAt()` answers for the path by its distance from that point.
`glowZoom(t)` projects the head and the point 0.01 u to its right through the same projector the
set is drawn with and divides their apart in px by `STATION_SCALE` = 1/`PIXEL`; at slot 5 that
is 170 px per unit against the station's 179.9. A move that is not a path still returns
`move.zoom`, so slots 2–4 keep the number they had, checked at 4.0 and 11.5.

**Not closed, and not this change's:** every arrival draws the impact's eight rings (`C44` kept
them), where the original's arrival shows a halo and no rings.

## Slot 5 · The copy, word for word — T3.4

`film/timing.js`'s `s05` against `STORYBOARD.md`'s Frame 5, read on the stills at 13.75, 13.85,
14.0, 14.467, 15.2 and 15.867:

| The field | `timing.js` | `STORYBOARD.md` | On the frame |
|---|---|---|---|
| Year | `2016` | `2016` | an odometer rolling from 2012 — 2015 at 13.85 s is the roll; f416 lands 2016 |
| Title | `AlphaGo` | `"AlphaGo"` | the decoder's word, the same eight letters |
| Subtitle | `Beats Lee Sedol four to one in Seoul.` | the same | the same, full stop included |

The move is unnamed and the board carries no in-world label, as `C12` has it. The layer's font
is a Latin-only subset, so no CJK can reach the frame. The year's 2015 at 13.85 is the reel
turning and not a wrong string — the odometer's last digit is the one that moves last.

**The one debt this check names.** At the push the board's top rises to row 579 (14.467 s, f434)
and the subtitle's whole row stands on the wood for about a third of a second — 14.35 to 14.65,
87 % of that band tan at 14.40 and 89 % at 14.50, clear again by 14.70. The HUD's three bands are
stage 2's anchor and the original's own HUD sits 130–200 px higher (its year at 94–119, title
149–168, subtitle 188–207 of 852). The anchor is a film-level value and not this stage's to move:
**owed to stage 8**, or to the next opening of the HUD's anchors. The ink-on-wood ratios measured across that overlap (wood median RGB 210,179,130, L ≈ 0.476): `smoke` ≈ 1.08 : 1, `paper` ≈ 1.79 : 1, `ember` ≈ 1.94 : 1 — none reaches AA 4.5 : 1 or large-text 3 : 1; the numbers go to stage 8 with the debt, the bands are not moved here.

## Slot 5 · The effects, read on the beats — T3.5

`film/timing.js`'s beats after the re-key are arrive 411–415, hold 416–425, push 426–437,
dive 438–444, skim 445–451, macro 452–459, rise 460–477; the readings below are at their frames.

| Effect | The read |
|---|---|
| The stones' landing | 13.9 → 14.233: black components 13, 14, 15, 15, 17, 18, 19; white 9, 12, 12, 12, 14, 16, 16. At 14.233 the board carries 35 — 18 black, the move's key stone, and 16 white — as `C23` counted, from `alphago.js`'s `POSITION` (403.8–426.3, the lands' frames) |
| The ring | open f452.2: radius 22 → 70 (f453.6) → 106 (f455.8) → 172 (f460) → 250 (f463, gone); half-width 5 → 9 → 11; gain 0 → 0.75 → 0.6 → 0.3 → 0. Total 452.2 → 463 = 10.8 frames = 0.36 s, the grid's k = 0.7059 against the original's fifteen frames. The stills at 15.133 and 15.2 show the cream ellipse on the board's plane about the (15,10) stone, and 15.433 has it gone |
| The defocus band | 15.2, a Laplacian variance through the bands between the near edge and the far one (x 120–520), near to far: 2289, 845, 170, 24, 5.6, 5.8, 4.1, 4.8, 1.7 — the near band soft first, the far band never; 14.933 reads the same way, its first bands 420, 517, 378, 579 against the far ones' 2.7, 9.5, 1.9 |
| The exit | tan pixels 106,533 at 15.867 → 13,428 at 15.9 → 7,658 at 15.933 → 0 at 16.0; luma 23.3, 13.0, 13.5, 15.5, 17.1 — a smear over three frames and a darkening, never a fade to black (`K8`) |
| The shutter's tiers | `post.js` `shutterAt(rig, t)`, computed on the rig: hold 1, push 4, dive 8, skim 4, macro 1, rise 4, the rise's tail 8, the exit 8 |

Time boundaries are taken by frame number, since a beat's last drawn frame and its first blank
can be two samples of one instant: the exit's `EXIT` is 477.9 and the board's last edge still
shows at 15.933 (f478), which is the smear the beat wants.

## The S3b material, read on the beats — W1–W3 · C38–C45

The second period's pile, read on its own stills (`snapshots/s3b-W1-*.jpg`, `s3b-W2-*.jpg`,
`s3b-W3-*.jpg`). Numbers are film px at the beat's own pose and depth; a bbox Δ of 0 means the
outline did not move.

| Material | The read |
|---|---|
| The print's ink area (`C38`) | Mean ink area 1.000; rest dot Ø 9.822 px; a cell's dot runs 8.302–11.086 px (rad 0.845–1.129); widest dot half-width 5.543 < pitch/2 6.296. The 3,240 instances are the device's own, zero new draws. bbox: 10.667 s 1,066 × 1,155 (−2 / 0), 11.500 s 761 × 1,112 (0 / 0), 12.100 s 470 × 928 (0 / −1) |
| The comb's light (`C39`) | Gain `min(1, dot / (dot + smear))`; at rest 1.0, the clamp never binds. The smear caps three rows — `COMB_ROWS = 3`, 38.0 px (`3 · 760 / 60`) — not a 760 px wash across the face |
| The ring's inner line (`C41`) | Inner edge a fwidth step; the outer smoothstep kept. Half-width keys Δ0 (open 106 / f453 108 / f459 17.64 / f463 gone); visible feather `2(w+e)` → `2w+e`: f453 16.24 → 13.24, f459 23.64 → 20.64, −3.00 board px (macro ≈ −1.5 px) |
| The hold's stillness (`C45`) | s05's middle pose copied to f417 / f420 / f423; f417–423 slides 0.0 px/frame on tier 1. The key count, the path, and every zoom and roll landing are unchanged |
| The hang, the patch, the seats (`C42`, `C43`) | Hang albedo `panel` ↔ `smoke` at `HANG_MIX = 0.5`; board patch alpha 0.30 → 0.16 (0.55 stop 0.10 → 0.06, `PATCH_PAD = 0.12`); seat ellipse `SEAT_R = 0.9 · STONE_R = 19.8 px`, Ø 39.6 ≤ the stone trace Ø 44, `SEAT_ALPHA = 0.12`. bbox: 14.500 s 1,080 × 1,240 (Δ0 / 0), 15.200 s 1,080 × 1,180 (Δ0 / 0) |

## Slot 5 · The sheen, the dust, the board's answer — W6 · C47–C49

Read on the seconds the rows above read, so a Δ is against `C38`'s and `C43`'s numbers.

| Material | The read |
|---|---|
| The board's sheen (`C47`) | At 14.5 s (the macro) the face's median luma 189 → 194 of 255 by the `K6` mask, the void's 7 at both. Gloss 0.10 face / 0.03 side / 0.18 black / 0.14 white, rim 0.045 / 0.06 / 0.06 / 0.05 — under a fifth of the chessboard's lightest piece (0.55) and a quarter of its lightest rim (0.22), `stage2/C113`. A first pass at 0.26 / 0.20 on the stones read as moulded plastic and does not stand |
| The dust (`C48`) | 264 motes in one draw: 19 seats × 10, the key stone's 26 on its 385 px fall, 48 drifting (6–44 px height, `frame × 0.021`); `DUST_GAIN` 0.14; sizes 3.0–8.0 / 3.2–7.8 / 2.4–4.6 px; tone `dust` lerped 45 % to `paper`; `DUST_AMBIENT_R` 392 against the face's half-width 475, so no mote stands outside the footprint |
| The board's answer (`C49`) | A soft ring leaves each seat at 17 px a frame, its alpha ceiling 0.55, `TOUCH_GAIN` 0.24; the 19 stones that land answer and the key's fall does not — the ring is its answer; `spill` at `RING_SPILL` 0.055, alive only while the ring is. Both quads carry the rim mask, so neither crosses the footprint |
| The outline | bbox at 11.5 / 12.1 / 14.5 / 15.2 s: 761 × 1,112 (Δ0 / 0), 470 × 928 (0 / 0), 1,080 × 1,240 (0 / 0), 1,080 × 1,180 (0 / 0) — the same four rows `C38` and `C43` read |
| The signal that does not work | Raising the lattice's ink near a seat cannot glow: the line lays `panel` over the wood, so alpha only deepens it. Withdrawn whole; the shader stands byte-identical |

## Slot 5 · The ember and the words — W7 · C50, C51

| Material | The read |
|---|---|
| The ember (`C50`) | Edge ring in `ember`, band 0.66–1.0 of the sprite's radius, sprite Ø `2.8 · STONE_R · keySize(f)`, its band opening just past the rim and falling away outward; opacity `0.62 + 0.3 · pulse`, `pulse = 0.5 + 0.5 · sin(f · 0.52) · cos(f · 0.19 + 0.9)`; the body takes at most 6 % of `ember` over the panel-to-smoke hang; killed across the last three frames before f452.2. Two first passes do not stand: an additive `beam-pink` disc saturated to a flat pink circle on the wood, a 0.38 body tint read as a red stone, and a 2.15 × ring laid its band inside the stone's own disc where only a hairline survived |
| The note (`C51`) | "Not a human move.", `from` 424, `to` 452, `in` 2; the note row (top 680) in the dot's red; craft reads it 0.49 s against a 1.27 s floor and warns, as it does on the four notes before it |
| The outline | bbox 14.5 s 1,080 × 1,240 (Δ0 / 0), 15.2 s 1,080 × 1,180 (0 / 0) — the same rows `C43` read |
| The switch-off | at 15.067 s (f452) the sprite is out and the stone is black on the board; the ring opens on the same frame, so the answer and the silence are one frame |

| The trace (`C52`) | The ridden stretch cools over 3 frames of the landing (was 12); the wake covers `TRAIL` 0.12 s, cools in `WAKE` 6 frames, stands at `WAKE_LIGHT` 0.15 and folds its band in `BAND_REST` 4. At 13.88 (f416) the hair runs from the dot into the board's top edge, straight, 3–4 px wide; at 14.0 (f424) it is gone; at 17.2 (the next whip) it reads at the reference's length, not off the frame. Reference read on `reference/00_source/original.mp4`: r402 ≈ 40 px at 480 (90 at 1080), r406 ≈ 230 px at 480 (520 at 1080), 3.5–4.5 px wide, nothing by r422–426 |
| The trace's colour (`C53`) | The road's strands lerp `beam-pink` 0.6 and 0.7 toward `core`; the last 0.0045 of the clock behind the head tints toward `ember` at 0.9; the wake runs `ember` into `ember` lerped 0.3 toward `core` at `1.3 · u^1.1`; the sparks sit 1–6 px off at 1.4–2.8 px, pale and 0.3 light. At 13.887 the thread crosses the copy as a pale hair with a warm cast, its head end red; at 16.933 the red runs from the dot into the pale thread with no joint between them; at 14.0 it is gone. Reference read at 480: f470 no thread, f500 pale hair 206/183/180 by the frame's edge and 240/133/124 beside the head |
| The merge (`C54`) | Nine commits landed on the trunk (`e597067`) and the merge was read on a clean checkout of it, not on the working tree: `check` passed — 0 errors, 8 warnings, contrast 29/29, audio 0 / 0. Rendered 13.6–17.8 from that checkout: 13.867 and 15.2 are the sample the person approved to the eye — ring, sparks and stones where they were; 16.933 carries trunk's newer word graph, entering earlier than the branch's copy, which is trunk's to say |
`r`n## Open debts carried out of S3b

Each entry: what it is, why it is not done now, and who picks it up. None moved an outline or a
beat in this period.

- **Eight contact rings on the head's depth.** The arrival's eight rings still balloon by the
  picture law the halo used before `C28`; the same `glowZoom` projector that sized the halo could
  size them, on the `C44` element that is kept. Drafted this period and reverted; held for the
  person to see before another pass. *Who:* this stage's beam hand, at its next opening.
- **Deck slice-by-slice — withdrawn.** The 42 existing struts per echo were drafted to reveal over
  the echo's own eight-frame rise; the f345 bbox moved 761 × 1,112 → 677 × 1,059 (width −84,
  height −53). The outline moves, which the hard boundary forbids; withdrawn in `e3ce516`, not
  rebuilt here. *Who:* the T2 set hand, if a later period retries inside the unchanged outline.
- **Head light on the print.** The print is an instanced field; `frame.md` · Light rules that
  family no shadow casting, so landing the 40 px spill on the dots needs a second light path. Not
  built. *Who:* the light/look hand at a later pass.
- **RAIN table, s04 leave and s05 entry/rise.** The 44-drop seeded system carries the s06/s07
  rows only; s04's vertical leave out of the print's comb and s05's leaning-up entry/rise are
  described by the pages but absent from the table. Deferred this period. *Who:* the rain/void hand
  with stage 9's event map.
- **Air's near band into the world depth pass.** The board's own dust is now the device's
  (`C48`), but the air remains a picture layer with no depth: its motes soften by a picture law,
  not through the gather's depth law, and stand over the board. It is the only idea that closes
  residual (4), but it rides a new pass row and was held out of this pile. Deferred. *Who:* the
  T2.5 / T3.5 effects hand.
- **Decode tick not mounted.** `C46`'s CSD writes the Tick and Accent at f312, but the score is
  not on the render's audio path; the tick is inaudible until stage 9 mounts the sound
  (`stage2/K8`). *Who:* stage 9.
- **The label's ≈44 px Type size.** The `cat` label reads 43.75 ≈ 44 px on screen, between the
  act's three Type sizes; a new size is a C row under Materials 6/Type, costed both ways and not
  built. *Who:* the Type/look hand at a later opening.

## Slot 5 · The macro's claim with the copy off — T3.6

`stages/stage3/snapshots/C29-macro-copy-off.jpg`: the 15.2 s still with the copy's three bands
zeroed to the void and the picture blurred at σ 6 — the sound off and the picture blurred, as
the check asks. The board's stones and the cream ring about the (15,10) group still read, so
*stones placed and the ring about one group* is the device's and not the type's, and the
station performs *play* with its props alone.

Both axes, at the hold, against the original's own hold:

| | Ours, 14.0 s | The original, f381 | Read |
|---|---|---|---|
| Box | 57,692–1,018,1,631 | 25,307–456,727 | |
| Width | 962 px = 89.1 % of 1,080 (the face alone, 966 = 89.4 % of 1,080) | 432 px = 90.0 % of 480 | 0.6 points under the original's own 90.0 %, 1.2 inside the device's ceiling at its ×1.03 stand — we hold tighter than the reference ([`space.md`](space.md) · Slot 5 · Extent) |
| Height | 940 px = 49.0 % of 1,920 (the face alone, 910 = 47.4 %) | 421 px = 49.4 % of 852 | inside 25.2–85.1 %, 0.4 under the original's |

The two widths are the same box read two ways — with the slab's side and without — and they agree
to 0.3 points; the height's 30 px is the slab's side, which `space.md` counts as the station.

The height passes. The width is over `space.md`'s ceiling by 1.1 points and inside the original's
own hold by 0.9: the ceiling is the station's 950 px at 1:1, and the hold's ×1.03 stand puts it
over — the same reading `camera.md` · Slot 5 · 3 already records for f424. The band is not
widened here; the page's reference read is corrected instead (`C29`).
