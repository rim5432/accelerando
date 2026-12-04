# The film's set grammar — what each set affords

> The film has one camera and twenty-two sets. This page says what a set is made of, where it sits
> in depth, what holds it up and what it hangs over, and which moves its geometry makes available.
> It is reference, not a stage's design page: stage 1's plan and choices admit it, and no
> reproduction stage re-decides it. A set that stands in a node is chosen in that node's `space.md`
> and admitted in its `choices.md`; a move is chosen in its `camera.md`. Grammar: [`space.md`](space.md) (this page)
> and [`camera.md`](camera.md). Per-node readings: the reproduction stages' own pages.
>
> **Reached from** [`plan.md`](../../stages/stage1/design/plan.md) · *Design pages*, by T3 and T10. **Decided by**
> [`choices.md`](../../stages/stage1/design/choices.md) · C60. **Bound by** [`constraints.md`](../../stages/stage1/design/constraints.md) · K15.
> **Answers to** [`rationale.md`](../../stages/stage1/design/rationale.md) · R74, R77. It is reference: stage 1's
> plan reads it, and it decides nothing by itself.

## The one rule the film keeps

**A set is a thing to stand in front of, not a place to be in — except twice.** The camera is a
spectator at a station: the station sits in empty space and the camera faces it (measured, § 5 of
`reference/08_notes/camera.md`: each station fills about half to four fifths of the frame's width and
the camera only nudges in). The two exceptions are the world, where the camera is inside it at
ground level (0.0–1.5, 56.9–62.6, 90.3–91.3 *still*), and the tunnel, where it is locked inside the
ring (25.5–29.4 *inferred* from a treadmill of racks rather than a camera move). Every other set is
furniture: flat, lit, floating, and read from the front.

## Seven set families

Each family is a shape of geometry, and each geometry decides which moves are not invented.

| Family | What it is made of | Members in the film | The moves it affords | Why | Our stages |
|---|---|---|---|---|---|
| **Flat station** | one plane, lit, floating on black; things stand on it or under it | perceptron grid slab; chessboard; chat panel; equation plane | **frontal hold + push**; **lateral glide** along the far edge; **pull-back** to show it whole | a plane has no interior, so travel changes only its size; its far edge and its rim give a line to slide along; a push is the one way to add pressure without moving the frame | 2 · 3 · 8 · 18 |
| **Board with a rim** | the flat station plus pieces on it and a perimeter to cross | chessboard and pieces; Go board and stones | **push to the rim, then slide**; **dive with roll, then skim, then hold** | the pieces give a macro scale, the rim gives a crossing, and crossing a board is the only move that reads a *position* rather than a picture | 3 · 5 |
| **Volume** | a body with depth: cube stack, lattice dome, hollow column, tube chain, search tree, solids, mesh sphere | alexnet's cubes; transformer's dome; gpt-3's column; alphafold's chain; reasoning's tree; self-build's solids; world-seed's sphere | **lift or drop** past it; **rise past it and look down**; **near-hold while it grows or folds** | a volume is read by parallax and by the order its layers cross the frame; only vertical travel separates layers that are stacked, and only a rise can turn a surface into a shell | 4 · 6 · 7 · 10 · 11 · 13 · 14 |
| **Interior** | the camera inside a structure that surrounds it | the ring of racks around the dust core | **locked hold with a radial stream**; the rack wall as the only moving surface | with no far side there is no push and no pull that reads; the volume is shown by what streams outward from the centre while the ring holds | 9 |
| **World** | terrain with a ground plane, a horizon of sorts, and a camera at player height | the island (0.0–1.5, 90.3–91.3); the generated world (56.9–63.2) | **fly-through**; **crane up**; **pull-back to a disc**; **dive back into the canopy** | a ground plane is the only set with a distance to travel *over*: parallax is free, so the camera can move continuously and the world keeps a scale | 0 · 1 · 15 · 17 · 21 |
| **Paper** | a drawn figure on a plane, lines and labels and nothing lit | the plane figure (41.3–46.7) | **long hold with a very slow push** | a diagram is read at one distance; any move but a creep would ask the viewer to re-read the labels. The hold *is* the claim | 12 |
| **Void** | no set at all: black space with an odometer, a head, streaks, or text | rewind's stop; the black hold after the fall; the credit on black; the axis curve's surround | **hold**; **whip with roll** through it; **pull-back into it**; **dive out of it** | with nothing to measure against, only the rate of change reads: a whip reads as a whip because the streaks are the only surface, and a hold reads as a hold because the HUD keeps its place | 1 · 17 · 19 · 20 |

The families are not ranks: the film meets them in order — flat stations to 13.6, the board's rim and
its macro skim to 16.0, volumes from 16.1 to 34.4, the tree and the paper figure from 34.5 to 46.7,
solids, sphere and world from 46.7 to 63.2, and the void with the curve from 64.8 to 91.3. *Still*
read on [`reference/05_sheets/`](../05_sheets); times from `07_timeline/nodes.csv`.

## Depth bands

The film uses three bands and one overlay. Ours keeps the same three, declared per node in each
stage's `space.md`.

| Band | What sits in it | On the capture | On our render | What it obeys |
|---|---|---|---|---|
| **Screen** | HUD year, title, subtitle, chat text, beam labels, typed prompt | fixed boxes, measured in `03_motion/hud.csv`; the year, title and subtitle sit on one anchor line in every legible frame | the same anchor line, at our frame's scale (`frame.md`) | never moves, never occluded, never in the world's depth |
| **Station** | the set and its pieces | fills 1/2 to 4/5 of frame width at the hold | the same fraction (*designed*) | what it may be approached to is the camera's in-node bound (`camera.md` · Scale, rule 8) |
| **Void** | stars, dust, streaks, rain, the axis line | behind everything, and nearly still: the reference's star field drifts by a few tenths of a pixel a frame | the same, *designed* | never parallaxes with a station's travel; a ride does not displace it (`camera.md` · its parallax) |
| **Overlay** | streaks, rain, the beam's line, the glow | drawn above the world, below the HUD | same | carries the motion's direction; it is not evidence of the camera |

*Measured* for the screen band (`hud.csv`) and the station fraction (`frames.csv` `obj_*` over 22
holds); *inferred* for the void's parallax rule (`stars.csv` plus camera.md § 3).

## Support, ground and void

- **Support.** A station floats: no plinth, no floor, no shadow-catcher under it. What holds it up is
  the frame's composition alone. The plate it rests on, where one exists (chessboard, Go board), is
  part of the object.
- **Ground.** Only the two world sets have ground: a terrain plane the camera can be at eye height
  over. Everywhere else the bottom of the frame is black or empty sky.
- **The world's edge.** A world's ground ends at its own cliff or shore; beyond it is `void`, not a
  water plane. The cut's island and the continent it opens onto both obey this; the no-sea rule is
  a reading of the family, not a new set.
- **Void.** The default background is black, with stars as dots and dust as a field. It is a *place*
  only when the axis curve uses it as one (82.3–91.3).
- **Consequence for us.** A node's first frame shows its set: the set is present from the frame the
  clear ends, not faded in afterwards (`stage1/K15`).

## Entrance and exit

A set arrives from an edge and leaves by one, under blur, inside a gap; nothing cuts. The gap's
duration and its four parts are the camera's transition (`camera.md` · *Transitions*), measured
per gap in [`reference/08_notes/camera.md`](../08_notes/camera.md) § 3. The directions are set by the head's dart,
not by the set: the head leads to where the next set will stand, the old set is flung another way.
Ours keeps the rule and drops the theatre: the new set slides in along the head's line, the old one
leaves along a different edge, and the gap lasts the `change.clear → change.arrive` interval the
timing table already defines.

## Set rhymes

What pairs across the film, and why the pairing is not decoration:

- **The island twice.** The opening island is a cone of strata seen from the ground; the loop's last
  dive lands in the same canopy (*still*; the seam's measured speed is `camera.md` · Slot 21's block).
  What pairs is the loop: the film's first and last frames stand in one place.
- **The line under the island and the axis.** At 1.9–2.2 the island hangs on a thin vertical line;
  at 82.3–86.3 that line is revealed as the curve and the island is its last node (*inferred*
  identification, `camera.md` · its fifth note). What pairs is the line: the one the island
  hangs on is the one the dates run along.
- **Plane against plane.** The halftone photograph (10.4–11.8) and the paper figure (41.3–46.7) are
  both flat, both read from the front, both hold; one carries a picture, the other a figure.
  What pairs is the direction they are read from — front, at rest, twice.
- **Dome against tunnel.** The lattice dome is a structure seen from outside and above; the ring of
  racks is the same structure seen from inside. What pairs is the point of view: outside, then
  inside.
- **The world's two births.** The sphere that precipitates into an island (54.2–57.5) and the prompt
  that builds one (57.5–63.2) are one set made twice — once as matter, once as a written prompt.

## What the space refuses

- **No floor.** No set gets a ground plane except the two worlds; a station that needs one is wrong.
- **No room.** There is no interior with a ceiling except the tunnel ring; no set encloses the camera
  otherwise.
- **No scale reference.** Nothing in frame is a known object (no hands, no desks, no people). Every
  size is relative to the station beside it, which is why the station's fraction of frame width is the
  only ruler the film has.
- **No colour as evidence.** Our palette is `frame.md`'s; a set's colour never comes off the
  reference's capture.

## Sources

| What | Where |
|---|---|
| The eight moves, per scene, with measured speeds | [`reference/08_notes/camera.md`](../08_notes/camera.md) § 1–§ 2 |
| The gaps: what arrives, what leaves, how the head leads | same, § 3 |
| The fixed anchors: HUD, parked head | same, § 4 |
| The arc: opening as miniature of the ending, the station's distance | same, § 5 |
| Station extents on screen, per hold | [`reference/03_motion/frames.csv`](../03_motion/frames.csv) `obj_*` |
| HUD boxes and their fixed centre | [`reference/03_motion/hud.csv`](../03_motion/hud.csv) |
| Star drift per gap | [`reference/03_motion/stars.csv`](../03_motion/stars.csv) |
| Node windows, devices, verbs | [`reference/07_timeline/nodes.csv`](../07_timeline/nodes.csv) |
| One still per node | [`reference/11_aesthetics/imagery/stills.csv`](../11_aesthetics/imagery/stills.csv) |
| Contact sheets, the whole film at a glance | [`reference/05_sheets/`](../05_sheets) |
| How each set is most plausibly made | [`reference/08_notes/tech-stack.md`](../08_notes/tech-stack.md) § 8 |
