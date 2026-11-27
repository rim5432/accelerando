# Stage 1 · Camera — one camera, eight moves, and the set that chooses them

> One camera, no cuts, twenty-two stations. This page says which move a set makes available, at what
> speed, with which anchors, and where the eight rules of the reference's own reading are applied and
> where they are bent. It decides nothing: a node's camera is chosen in its stage's `camera.md` and
> admitted in its `choices.md`. Sets: [`space.md`](space.md). Per-node shot lists: the reproduction
> stages' pages. Measured evidence for every number here:
> [`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md).

## The camera in one paragraph

It holds far more than it travels: 1,660 of 2,738 frame pairs fit one shift-scale-roll move
(*measured*), and the longest scenes pass with no motion at all — ChatGPT 21.4–24.4, IMO Gold
41.3–46.6, the black hold 65.0–66.7, the curve 86.3–88.3 — because the device does the moving. About
a dozen times it really travels, and the real travel is vertical. Between stations the world stands
still and a streak layer does the work. Ours keeps that ratio: per act, a handful of moves and a
majority of holds, and no move that a set does not ask for.

## The grammar: set → move → why

The left column is `space.md`'s family. Nothing in the middle column is available to a family that
does not have the geometry for it.

| Set family | The move it affords | Band (*measured* on the capture, px/s at frame centre; ×2.25 for ours) | Why the set entails it |
|---|---|---|---|
| **Flat station** | **frontal hold with a slow push** | push +2 to +5 %/s, travel under 5 px/s | a plane has no depth to travel through; a push adds pressure and keeps the frame's geometry |
| | **lateral glide along the far edge** | 70–250 px/s; roll 2–10 °/s | the rim is a line; sliding along it reads the plane's width, which a push cannot |
| | **pull-back to show it whole** | −17 to −80 %/s | the plane is the object; shrinking reveals its extent and its relation to the void |
| **Board with a rim** | **push to ×1.42, then slide along the board** | push +17 %/s; glide 70–250 px/s | a board is read as a *position*: the rim gives the crossing, the push gives the near rank |
| | **dive with roll, then skim, then hold** | dive +144 %/s, roll −24 °/s; skim +20, −607 px/s | the pieces give a macro scale, so the only way to read them as stones is to get down among them and then stop |
| **Volume** | **lift or drop past it** | 230–900 px/s; zoom near 0; rain tilted along the motion | stacked layers are separated only by vertical travel; horizontal travel would slide them past unread |
| | **rise past it and look down** | 225–450 px/s easing | a shell is a surface until the camera is above it; the rise turns the dome into a volume |
| | **near-hold while it grows or folds** | under 22 px/s; zoom +3 to +5 %/s | the object performs; a camera move would compete with the verb |
| **Interior** | **locked hold with a radial stream** | fit unreliable; head moves 400–1,500 px/s | no far side: the only surface that can move is the wall, and it streams outward from the centre |
| **World** | **fly-through at ground level** | vertical 150 px/s near terrain; parallax everywhere | a ground plane gives a distance to travel *over*; parallax supplies the scale the film otherwise lacks |
| | **crane up, then pull-back to a disc** | −29 to −39 %/s | the world is the only set that can be left from above |
| | **dive back into the canopy** | +80 %/s compounding to ×57 over 2.9 s | the loop needs a landing, not a cut |
| **Paper** | **long hold with a very slow push** | +2 %/s, ×1.13 over 5.3 s | a labelled diagram is read at one distance; any other move asks for a re-read |
| **Void** | **hold** | under 5 px/s | nothing to measure against but the HUD's place |
| | **whip with roll** | 600–3,800 px/s; roll +87 °/s once | with no set, rate of change is the only surface |
| | **pull-back into it, or dive out of it** | −169 %/s; +80 to +270 %/s | the void is the place the curve lives in at the end |

## The eight moves, as our bands

*designed* from the measured bands above, in 1080 × 1920 pixels per second:

| Move | Ours | Limit that makes it a move |
|---|---|---|
| **Hold** | under 11 px/s, push ≤ 5 %/s | a hold with a push is the default state of a node |
| **Warp between stations** | 0.3–1.0 s inside `change.clear → change.arrive` | devices 900–3,375 px/s, streaks along the head's line, stars still |
| **Lift / drop** | 517–2,025 px/s vertical | rain drawn along the motion |
| **Lateral glide** | 158–563 px/s, roll 2–10 °/s | stars stay dots |
| **Dive / punch** | +35 to +270 %/s; peak +1,400 %/s at the turns | roll allowed only where named |
| **Pull-back** | −17 to −80 %/s inside a node; −380 %/s sustained at the turns | the fixed point is the head's park or the axis point |
| **Whip with roll** | 1,350–8,550 px/s, roll up to 195 °/s | once per act at most |
| **Fly-through** | 340 px/s near terrain, parallax everywhere | world sets only |

## Scale, and where it is allowed

A station fills one half to four fifths of the frame's width at its hold and may be approached to
×1.42 and no closer (*measured*: the largest inside-scene push is Deep Blue's ×1.42; then ×1.13
at IMO Gold, ×1.07 at ChatGPT). The large changes belong to the turns: ×1/75 over 4.0 s at the
reveal (82.3–86.3), ×57 over 2.9 s at the loop (88.4–91.3), with two seconds of dead hold between
them (*measured*). Ours keeps ×1.4 inside a node and puts everything larger at the act's turns —
and ×1.42, the reference's own ceiling, is reachable only by a node that records the bend as a row
of its own `choices.md` (C67). No node exceeds ×1.42: a frame that does is a debt, not a reading.

## The eight rules — applied, or bent where

| Rule (the reference's own, `camera.md` · *For our rebuild*) | Where we apply it | Where the film bends it, and we follow |
|---|---|---|
| 1 Hold while the device works | every node's hold | AlphaGo's dive (13.4–13.6) and skim (13.6–14.4): the device works *and* the camera moves, because the set's pieces are only readable from inside the board |
| 2 Two anchors: HUD and parked head | every node | the head is world-fixed only sometimes: in Deep Blue's push it moves with the content and about twice as fast in x; at the axis pull-back it holds its screen place while everything shrinks |
| 3 Ride the line between stations, keep the sky still | every gap | the ride is *inferred*: the earlier reading (travel is only an overlay) was withdrawn 2026-11-26; the stars measure the sky, not the camera |
| 4 Save real travel for vertical moves | lifts, drops, the fall, the loop's dive | the two whips (61.0–62.5, 63.5–64.7) are sideways and violent, once each |
| 5 Spend roll rarely | glides 2–10 °/s | −24 °/s in AlphaGo's dive, +87 °/s in the fall after the flash: two bends, both named, both at a turn |
| 6 Pull back to reveal, dive in to commit, ease both | the reveal and the loop | — applied as stated, ×1/75 and ×57 |
| 7 Make the loop a landing, not a cut | slot 21 | the seam is continuous in position, not quite in speed: 6.6 px/frame across it, 5 on the opening's first pair (*measured*) |
| 8 Keep large scale changes for the turns | inside a node, ×1.4 at most; ×1.42 only where the node records the bend, and never past it (C67) | — applied as stated |

## Anchors

- **The HUD does not move.** The year's centre is x = 240 on the capture in all 1,770 legible
  frames, through every push, dive, whip and warp; the title's bottom row is 171–172 and the
  subtitle's band 174–199 in every settled frame (*measured*, `hud.csv`). Ours: x = 540, rows ×2.25,
  fixed for the whole film; the HUD is off at both ends of the loop (fades in at 1.4 s, out at
  82.3–83.0).
- **The head parks on the device.** It sits on a point that belongs to the set (the park table in
  `camera.md` § 4), re-aims in 0.2–0.5 s over 100–600 px at 400–1,500 px/s (peak 2,800), and leaves
  and returns by an edge. It rides on its own only twice: up past the solids at 175 px/s, down to its
  credit label at 237 px/s.
- **It is absent when the world takes over**: 57.1–64.7, 69.5–73.4, 51.4–55.0, and after 85.7.

## Transitions

A gap lasts 0.3–1.0 s and has four parts: the head darts to the next park, the old set is flung off
under blur, a streak layer flickers redrawn every frame, the new set arrives from an edge
(*measured* per gap, `camera.md` § 3). The streak direction is the head's line, not the old set's.
Ours names, per node, which of the four kinds it uses — **warp** (a station change), **rise** and
**drop** (a vertical hand-off between volumes), **fall** (the erasures) — and the gap is the
`change.clear → change.arrive` interval of the timing table, never a cut.

## The arc, as the camera tells it

- **The opening is a miniature of the ending** (*still*; the line's identity is *inferred*): ground
  level on the island, a drop back to a disc on a thin line at 1.5 s, one more pull-back into black
  at 1.9–2.2 — the steep part of the curve, shown 80 s before it is named.
- **The subject grows and the camera keeps its distance**: slab, board, photo, board, dome, column,
  panel, each filling half to four fifths of the frame's width.
- **Inside, then macro, then ground again**: Compute Race is the first interior, AlphaGo's skim the
  only macro, and the world at 56.9 is the second time the camera is at ground level.
- **The world scene repeats the opening and answers it**: the same fly-through, a crane up, a
  pull-back to a disc, then the flash and the fall.
- **The longest travel runs along the beam**: down it 73.9–78.4 (×0.42), up it 78.4–81.2 (×3.3).
- **The loop lands**: ×57 over 2.9 s, decelerating into the first frame's glide, HUD off on both
  sides of the seam.

## What this camera never does

No cut. No roll outside a named move. No travel sideways except a named glide. No push past ×1.42
inside a node. No move of the HUD. No second camera, no lens change, no depth-of-field rack outside
a node's declared focus move. A node that wants one of these is not a node of this film.

## Sources

| What | Where |
|---|---|
| The eight moves and their bands | [`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 1 |
| Per-scene speeds, zoom, roll, and what holds still | same, § 2 |
| Gaps: streaks, star drift, old device, head | same, § 3 |
| The HUD's fixity, the park table, the head's rides | same, § 4 |
| The arc, the ×1.42 limit, ×1/75 and ×57 | same, § 5 |
| The eight rules | same, *For our rebuild* |
| Measured per-frame rows | [`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv), [`frames.csv`](../../../reference/03_motion/frames.csv), [`head_runs.csv`](../../../reference/03_motion/head_runs.csv), [`hud.csv`](../../../reference/03_motion/hud.csv) |
