# Stage 3 · Space

The two stations of act *Our games* — slot 4, AlexNet (2012), and slot 5, AlphaGo
(2016) — what stands in each and what the geometry affords. The grammar of set families,
extent bands and depth bands is stage 1's, cited not restated
([`stage1/design/space.md`](../../stage1/design/space.md)); the frame-by-frame evidence is
this stage's [`evidence.md`](evidence.md). A station not yet built is marked *designed*.

Read by [`plan.md`](plan.md) · T2.1 (Slot 4), T3.1 (Slot 5). Admitted as a page by
[`choices.md`](choices.md) · C6; each station chosen by C9, C12 (Slot 4), C10 (Slot 5); bound
by [`constraints.md`](constraints.md) · K13, K20; the reasons are
[`rationale.md`](rationale.md) · R27, R30, R33, R31, R18, R25.

Both stations float on the act's black void; neither has a floor, a room, a scale reference
or colour carried as evidence (stage 1 · The ground). This act carries the film's only macro
shot: slot 5's skim reads the Go stones at body scale, and that scale is measured below.

## Slot 4 · AlexNet, 2012 · designed — T2.1 · C9, C12, C19, K13

- **Station.** The slot's own set, in the family **Volume** (stage 1 · Space, Volume): one real
  photograph — a kitten, our own, CC0 ([`assets/img/README.md`](../../../assets/img/README.md)) —
  printed as a translucent screen of dots; above it four copies of the same print, each smaller,
  coarser and grey, each fronting a deck of outlined slices; on top the readout, a board of dot
  rows and three class bars. The print, its copies and the readout are one stacked assembly
  ([`choices.md`](choices.md) · C19; [`STORYBOARD.md`](../../../STORYBOARD.md) · Frame 4).
- **Geometry.** One column, read from below: the photograph nearest, 680 × 760 px of the
  station's frame on 54 × 60 cells; each copy above it on a face 0.70 of the one below (490 × 548,
  343 × 383, 240 × 268 and 168 × 188 px) with 45 px of clear sky between them, its eight slices
  receding up and to the right behind it; the readout's board, 290 × 190 px, on top with the
  three bars across it, the long one growing to the bright head
  ([`film/devices/alexnet.js`](../../../film/devices/alexnet.js); [`choices.md`](choices.md) · C19).
  The print's ink reads in dot area, not alpha alone: a cell's dot grows with its own tone, the
  alpha fixed, the mean coverage held 1.000 (`C38`).
- **Extent on screen.** From `frames.csv` `obj_*` at the reference still:
  - f345, 11.500 s: bbox x0 0, y0 337, x1 333, y1 851 capture px — 333/480 ≈ 69 % of frame
    width, band 39.5 %–99.6 % of frame height.
  - f309, 10.300 s, arrival: bbox 73,375–468,823 — ≈ 82 % of frame width.
  - f351, 11.700 s, second hold: bbox 19,357–351,851 — ≈ 69 % of frame width.
- **Depth band.** The print near; each copy's deck a step further back, its slices receding
  up and to the right; the readout far. The banding holds through the lift, and the near band
  softens first on any focus pull (stage 1 · The depth bands; `frame.md` · Motion look, Depth blur).
- **Support · ground · void.** The assembly floats on void `#06070B` with star particles;
  no ground, no pedestal, no cast shadow on a floor.
- **Light.** One key and a third-fill from the right, no rim, in the lit-solid model's
  direction (`frame.md` · Light, The lit solid). The photo takes the act's one warm organic
  surface; the cubes and bars take the cold smoke and wire family.
- **Occlusion.** The readout reads above the copies; each copy sits above the one below it. The
  head parks on the kitten's left eye — 0.395 across and 0.413 down the photograph — as the
  reference's head waits on the cat's eye (f326; [`choices.md`](choices.md) · C19;
  `head_runs.csv` stretch 6: parks f320 at 245,659; eases to 251,715 across f321–325).
- **Entrance · exit.** Arrives from the upper left out of slot 3's board sweep; leaves in a
  vertical rain as the assembly breaks into streaks
  ([`STORYBOARD.md`](../../../STORYBOARD.md) · Frame 4, joins).
- **Rhymes.** The photo plane rhymes plane against plane with the paper figure late in the film
  (41.3–46.7 s), the other flat station read from the front (stage 1 · Rhymes, Plane against
  plane); the station itself is a volume, and the act's two boards pair slot 3 and slot 5, not
  this slot.
- **What it affords.** The column stands one part above another — the print, its copies, the
  readout — and parts stacked one above another are separated only by vertical travel;
  horizontal travel would slide them past unread (stage 1 · Space, Volume). A lift through the
  column passes each copy as it is born out of the one below, so the layers read as drawn out of
  the photograph itself and the readout at the top settles as the classification the set
  performs; the leave at the node's end takes the top away first and hands the rain to the next
  board. The geometry does not decide the move — that is [`camera.md`](camera.md).

## Slot 5 · AlphaGo, 2016 · designed — T3.1 · C10, K13

- **Station.** The slot's own set, in the family **Board with a rim** (stage 1 · Space), opened
  to the family's macro close-up: a thick Go board slab with grid lines, stones played one
  after another on it, a thin ring blooming from one black stone. The slab and the stones are
  one station; no second board sits behind it ([`STORYBOARD.md`](../../../STORYBOARD.md) ·
  Frame 5).
- **Geometry.** The board plane carries two corner groups of black and white stones; the ring
  lies on the board's plane and spreads from the landed stone. At the hold the board is seen
  obliquely, rim and near edge in view; at the skim the camera is at stone level and the slab
  edge leaves the frame.
- **Extent on screen.** The reference's own frames, read as its board's warm hue
  (`../snapshots/extent_ref.py`; corrected from `frames.csv`'s `obj_*` by `C29`), and the band
  each is judged against (`C29`):
  - f381, 12.700 s, board hold: bbox 25,307–456,727 — 432/480 = 90.0 % of the frame's width,
    421/852 = 49.4 % of its height, the top at 36.0 % and the bottom at 85.3 %.
  - f399, 13.300 s, slow push: bbox 0,295–465,745 — 466/480 = 97.1 % of the width, its top
    at 34.6 % and its bottom at 87.4 %.
  - f405, 13.500 s, dive: bbox 0,258–479,828 — the plane fills the frame's width, 571 px = 67.0 %
    of its height.
  - f427, 14.233 s, skim: bbox 0,396–479,851; f435, 14.500 s, macro hold: bbox 0,307–479,851
    — the board plane fills the frame width, no rim or edge in frame.
  - The band: the device's box must sit within 60–88 % of the frame's width, aim ≈ 69 %, and
    25.2–85.1 % of its height, aim ≈ 60 %. The width ceiling is re-priced here: 88 % was the
    station's own 950 px priced at 1:1, and the built hold stands at ×1.03, so the ceiling that
    binds the hold is the device's own 978 px = 90.6 % of the frame. The original's hold is
    972 px = 90.0 %. Our hold reads 966 px = 89.4 % — 99.4 % of the original's width, 0.6
    points under it, 1.2 inside our own ceiling. We hold tighter than the reference; the 88 %
    figure judged the board at 1:1 and no longer judges the hold (`evidence.md` · Extent;
    `camera.md` · Slot 5 · 3).
- **Depth band.** Board slab mid at the hold; stones near at the skim, the ring on the stone
  plane. The near band softens first under the depth blur, the far band never, so a skim
  across the board reads as a skim (`frame.md` · Motion look, Depth blur).
- **Support · ground · void.** The slab floats on the void; no ground, no table, no shadow on
  a floor. Its median brightness stands apart from the dark field, as the reference's board
  does (`constraints.md` · K6). Two contact marks share one footprint law: the slab's own 12 %
  patch (centre alpha 0.16, 0.55 stop 0.06, `PATCH_PAD = 0.12`) and each seated stone's ellipse
  (`SEAT_R = 0.9 · STONE_R = 19.8 px`, Ø 39.6 ≤ the trace Ø 44, `SEAT_ALPHA = 0.12`); they are
  tuned as a pair so the stones do not read pasted onto the floating slab (`C43`).
- **Light.** The lit-solid model's key and third-fill, no rim; board and stones are matte lit
  solids, one tone per plane, no specular (`frame.md` · Light, Materials 1).
- **Occlusion.** At the skim the nearest stones soften and leave the frame's lower band; the
  board rim is occluded by the close framing. The head parks clear above the far rim at the
  board hold, then rides to the right edge for the macro hold
  (`head_runs.csv` stretch 7: parks 380–394 at 279,179 → 277,177; moves 395–432 to
  479,301; parks 433–441 at the right edge 479,300; leaves 442–470 to 170,795).
- **Entrance · exit.** Arrives out of slot 4's rain; leaves upward through a rise, the board
  dropping below the frame and the rain leaning with the motion
  ([`STORYBOARD.md`](../../../STORYBOARD.md) · Frame 5, joins).
- **Rhymes.** The second of the film's two boards, with slot 3's chessboard (stage 1 ·
  Rhymes): that one reads pawn-height pieces from just above, this one reads stones at body
  level. The macro skim has no earlier station to rhyme with.
- **What it affords.** The oblique hold lets the whole board read as a map; lowering to stone
  level turns the stones into bodies across a plain, which is what the skim exploits; the
  ring on one stone gives the dive and the macro hold their centre. The geometry does not
  decide the move — that is [`camera.md`](camera.md).
- **Read again (`C23`).** The board as the original shows it, at 3× to 8×, on 2026-11-28: 950 px
  square and **64 px thick** (1.3 cells, from the height of its side at the macro's right end);
  its face in `dust` and `amber` at 0.6, its sides the same wood a seventh darker under the fill;
  the lattice in `panel` at 0.75. **Thirty-five stones** stand at the end of the hold — eighteen
  black, seventeen white — and fifteen of them come down while the camera holds or pushes,
  one a frame ([`film/devices/alphago.js`](../../../film/devices/alphago.js) · `POSITION`). The
  move's stone is black at **(15,10)** — the fifth line from the right, the middle row — and the
  ring that spreads from it is **2.2 cells** wide, 104 px, a cream glow added to the board. The
  stones are matte lit solids still: the original's are domed and glossy, and the look allows no
  specular ([`aesthetic.md`](aesthetic.md) · Slot 5; `K6`, `K12`). The board is drawn from its
  first frame to the frame after its last (`C24`, a change to `K13`).
