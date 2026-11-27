# Stage 6 · Camera — where it stands, and how the space moves it

> One camera, the film's frame: the opening's glide, the rewind's hold, the credit's climb, the
> reveal's pull-back, the loop's dive and landing. This page names the move per slot, its states,
> speeds, anchors and transitions, and why the set entails it. It decides nothing: a move is
> admitted in [`choices.md`](choices.md). Grammar and bands:
> [`stage1/design/camera.md`](../../stage1/design/camera.md), cited and not restated.

Speeds are content speeds at the frame centre, capture pixels of the 480 × 852 frame; ours is
×2.25 in 1080 × 1920. Means over the passing frames, a peak in brackets where a spike hides
behind the mean (*measured* from [`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv)
and [`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2; *still* on the
tiles in `work/evidence/`).

## The act's camera, in one paragraph

Five slots, three holds and two turns. The opening glides, drops back and leaves; the rewind
holds on black; the credit climbs and pulls back; the reveal pulls back through the widest shot
in the film and holds dead for two seconds; the loop dives and levels into the opening's glide.
The two large scale changes are the turns: the reveal's ×1/75 over 4.0 s and the loop's ×57
dive, with the two-second dead hold between them (`stage1/design/camera.md` · *Scale, and where
it is allowed*). One path crosses the seam; there is no cut.

## Slot 0 · Opening world · 2026 · 0.000–2.133

### The shot list

| State | Frames | Time (s) | Content x, y (px/s) | Zoom (%/s) | Roll (°/s) | Anchor | Reveals · hides |
|---|---|---|---|---|---|---|---|
| fly-through glide | f0–45 | 0.000–1.500 (ref 0.0–1.5) | 0, +150 at first; then left and down, up to −210, +150 (noisy) | — | — | no head; the world inside | terrain streams past; no horizon; year absent until 1.4 |
| drop back | f45–57 | 1.500–1.900 (ref 1.5–1.9) | one frame passes | — | — | — | underside columns come into view; a thin line hangs below the disc |
| pull-back leave | f57–63 | 1.900–2.100 (ref 1.9–2.2) | +9, −255 (peak 440) | −129 (peak −227) | −3 | head absent until 2.4 | disc recedes and tumbles out lower-left; black from 2.2 |

Fit note: the fly-through has no passing rows (`ok` 6/45, unreliable; `diff_world` 0.08–0.11);
the drop back passes one frame (`ok` 1/13). The pull-back's rows are read with the rewind in
§ 2 row 0b.

Measured scale: the disc pulls back to **×0.67** by the slot's end
([`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 5, the world scene's
pull-back).

### Why this move, and not another

The ground plane is the only set with a distance to travel *over* (`space.md` · Slot 0, *What it
affords*; grammar *World*): parallax is free, so the glide at player height supplies the scale
the film otherwise lacks. A frontal hold would leave the terrain as a texture with no travel in
it; a lift would read as leaving before the world has stood. The drop back turns the place into
a disc on the line — the steep part of the curve, shown before it is named
([`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 5). Ours takes the
same two phases from `timing.js` `s00` arrival f0 to its leave f64.

### The leave

Pull-back gap 1.9–2.4: the island's own columns stretch vertically; the star dots are not
measurable; the head is absent until 2.4 (`reference/08_notes/camera.md` § 3, gap
1.9–2.4). The black hands to slot 1.

## Slot 1 · Rewind · 2026 → 1950 · 2.133–3.733

### The shot list

| State | Frames | Time (s) | Content x, y (px/s) | Zoom (%/s) | Roll (°/s) | Anchor | Reveals · hides |
|---|---|---|---|---|---|---|---|
| pull-back tail | f64–66 | 2.133–2.200 (ref 1.9–2.2) | +9, −255 (peak 440) | −129 (peak −227) | −3 | head absent until 2.4 | the last of the disc tumbles out lower-left; black by 2.2 |
| hold | f66–105 | 2.200–3.500 (ref 2.2–3.5) | −11, +7 | +4 | 0 | head parks at (144, 461) from 3.2 s | vertical beam at x = 240; year rolls 2026 → 1950; one reversed slab flashes past; stars still |

Fit note: pull-back `ok` 3/10; hold `ok` 14/40.

**The move starts before the node does.** The rewind's camera move begins at 1.5 s, not 2.0
([`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2, *Where the skeleton
moves*): the drop back at 1.5 and the pull-back at 1.9 precede the rewind window, which opens at
2.0. The glide and drop are booked to slot 0; the pull-back's tail sits in this slot's first
frames, and the ledger carries that split.

### Why this move, and not another

With no set in frame, only the rate of change reads (`space.md` · Slot 1, *What it affords*;
grammar *Void*). The hold keeps the odometer's place while the year rolls; the pull-back that
precedes it is what turns the world into an object. A lateral glide would slide a set that is not
there; a second pull-back inside the hold would compete with the year.

### The leave

Ring burst round the head at 3.5; the head leads down-left, peak 1,400 px/s; the gap 3.5–4.0
carries diagonal dashes at 15°–20° with the star dots at 0.9 px/frame
([`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 3, gap 3.5–4.0). The
close burst on the head at the origin is owed to this stage and stands in for it now
(`stage2/C37`).

## Slot 19 · The credit · 2026.09.27 · 81.067–84.267

### The shot list

| State | Frames | Time (s) | Content x, y (px/s) | Zoom (%/s) | Roll (°/s) | Anchor | Reveals · hides |
|---|---|---|---|---|---|---|---|
| climb | f2370–2436 | 79.000–81.200 (ref 78.4–81.2) | −60, +325 (peak 687) | +42 (×3.3; peak +82) | +1 | head descends steadily at 237 px/s to (101, 443) | terrain drops out below by 79.6; the label sits beside the head |
| hold | f2437–2449 | 81.233–81.633 (ref 81.2–81.6) | 0, +5 | 0 | 0 | head parked at (101, 443) | the two lines hold |
| pull-back | f2450–2468 | 81.667–82.267 (ref 81.6–82.3) | +165, −67 | −52 | +1 | head slides to (237, 427) | the line carried toward the curve |

Fit note: climb `ok` 84/85; hold and pull-back `ok` 34/34.

### Why this move, and not another

The head's own label is the station's point (`space.md` · Slot 19, *What it affords*), so the
climb rides the line the film has ridden and signs it from below; the head descends to its label
rather than the device drawing one. The hold lets the two lines be read; the pull-back is the
first move toward the whole curve. A frontal push would enlarge a label that is already the
HUD's own face.

### The leave

The head parks at (236, 427) and becomes the fixed point of the reveal's pull-back
(82.3–83.4, [`reference/03_motion/head_runs.csv`](../../../reference/03_motion/head_runs.csv)
stretch 51). The credit lines and the year fade into the reveal's first frames; the HUD exit is
`HUD_EXIT` f2528–2549 in `film/timing.js`.

## Slot 20 · The reveal · no date · 84.267–89.600

### The shot list

| State | Frames | Time (s) | Content x, y (px/s) | Zoom (%/s) | Roll (°/s) | Anchor | Reveals · hides |
|---|---|---|---|---|---|---|---|
| pull-back | f2469–2517 | 82.300–83.900 (ref 82.3–83.9) | +6, −85 | −64 (×0.34) | 0 | head parked at (236, 426), the fixed point | HUD fades 82.3–83.0; the line still edge-on |
| warp | f2517–2589 | 83.900–86.300 (ref 83.9–86.3) | +249, −751 (peak −1,030); then +44, −152 | −169 (peak −262; ×0.052); then −41 (×0.69) | 0 | head gone after 85.7 | content rushes up in vertical streaks; orbs climb the beam; the island disc enters below; the line bends into a J at 85.3–85.7 and relaxes into the curve |
| dead hold | f2589–2649 | 86.300–88.300 (ref 86.3–88.3) | 0, −1 | −1 | 0 | no head, no HUD | the whole curve on screen |
| dive start | f2652–2682 | 88.400–89.400 (ref 88.4–89.4) | row 17, booked to slot 21 | — | 0 | — | the disc at the curve's last node begins to grow |

Fit note: pull-back `ok` 47/49; warp `ok` 62/73; dead hold `ok` 61/61.

The measured scale: the pull-back compounds to about **×1/75 over 4.0 s** (82.3–86.3), the warp
peak **×0.052**, easing to ×0.69; the dead hold is **two seconds** (86.3–88.3)
([`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2 row 16, § 5;
[`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md) · *The closing curve*).

### Why this move, and not another

The curve is the only object in the void (`space.md` · Slot 20, *What it affords*), so pulling
back to show it whole is the one move that reads the argument as a shape; the head's last park
is the fixed point the shrink holds to. The turn from edge-on to face-on runs late in the pull,
so place, angle and glow carry across the instant (`K5`). The dead hold lets the graph be read;
any travel in it would compete with the stillness the claim needs. A frontal hold on the line
would never show it as a curve.

### The leave

The dive begins at 88.4, inside the reference's reveal window; our split books its build to slot
21 (`plan.md` · T5.1). The head does not return after 85.7
([`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 4).

## Slot 21 · The loop · no date · 89.600–91.300

### The shot list

| State | Frames | Time (s) | Content x, y (px/s) | Zoom (%/s) | Roll (°/s) | Anchor | Reveals · hides |
|---|---|---|---|---|---|---|---|
| dive | f2682–2712 | 89.400–90.400 (ref 88.4–90.4) | −116, +342 (peak 1,355) | +80 (peak +427; **×57**) | 0 | no head | disc fills the frame by 90.1; blurred pass through the canopy 90.2–90.4 |
| level-out | f2712–2738 | 90.400–91.267 (ref 90.4–91.3) | +2, +700 easing to +390; then 0, +150 | +52; then +26 | +2; then −7 | — | slows 22 → 13 px/frame over the last 0.2 s; levels into the opening glide |
| seam | f2738 → f0 | 91.267 → 0.000 | dx 0.42, dy 6.6 px/frame (12.5, 198.0 px/s); mad 21.1 luma | — | — | — | position continuous; speed nearly: head pair f0→f1 dy 5.04 px/frame (151.1 px/s); tail last pair f2737→2738 dy 12.74 (382.1) |

Fit note: dive `ok` 38/61; level-out `ok` 11/26. The dive's zoom rate doubles every 0.2 s, from
+3 to +270 %/s; the compound over 88.4–91.3 is **×57**
([`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2 row 17, § 5).

### Why this move, and not another

The loop needs a landing, not a cut (`space.md` · Slot 21, *What it affords*; grammar rule 7):
the dive commits to the last node, and the level-out decelerates into the opening's own glide. A
cut back to frame 0 would advertise the loop; a stop at the level-out would read as a freeze. The
seam is one path's pose on both sides (`K2`); the reference's step in speed is kept as the
capture's own defect, and ours is taken continuous in position and in speed (`C3`, `K3`).

### The leave

None. The seam is the slot's end: f2738 steps into f0, HUD off on both sides (`K4`).

## What the camera refuses

- **No cut.** Every leave is the grammar's transition kind, inside the `change.clear →
  change.arrive` interval; the loop lands on one path.
- **Roll only where named.** Roll appears in the pull-back tail (−3 °/s), the credit climb and
  pull-back (+1 °/s), and the level-out (+2 then −7 °/s); every other slot is roll-free.
- **No sideways travel** except a named glide; the real travel in this act is vertical.
- **No push past ×1.4 inside a node.** The ×1/75 and ×57 are the act's turns, not inside-scene
  pushes (`stage3/K11`; grammar rule 8).
- **No second camera, no lens change, no depth-of-field rack** outside a node's declared focus
  move.
- **No move a set does not entail.** A hold in the void, a climb on the line, a pull-back to the
  whole curve, a dive to the last node; nothing else is admitted here.

## Sources

| What | Where |
|---|---|
| The eight moves, the bands, the eight rules, the two turns | [`stage1/design/camera.md`](../../stage1/design/camera.md) |
| Per-scene speeds, zoom, roll, anchors, what holds still | [`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2, § 4, § 5 |
| The gaps and the streaks | same, § 3 |
| Per-frame camera rows | [`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv) |
| The head's parks and rides | [`reference/03_motion/head_runs.csv`](../../../reference/03_motion/head_runs.csv) |
| The seam's measured drift and luma | [`reference/03_motion/stars.csv`](../../../reference/03_motion/stars.csv) · seam, head and tail rows |
| The closing curve's shape | [`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md) · *The closing curve* |
| Our windows and the HUD exit | [`film/timing.js`](../../../film/timing.js) `s00`, `s01`, `s19`, `s20`, `s21`, `HUD_EXIT` |
| The evidence tiles | `work/evidence/s6-0.jpg`, `s6-1.jpg`, `s6-19.jpg`, `s6-20.jpg`, `s6-21.jpg`, `s6-seam.jpg` |
