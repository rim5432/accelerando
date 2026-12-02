# The film's camera grammar — one camera, eight moves, and the set that chooses them

> One camera, no cuts, twenty-two stations. This page says which move a set makes available, at what
> speed, with which anchors, and where the eight rules of the reference's own reading are applied and
> where they are bent. It is reference, not a stage's design page: stage 1's plan and choices admit it,
> and no reproduction stage re-decides it. A node's camera is chosen in its stage's `camera.md` and
> admitted in its `choices.md`. Sets: [`space.md`](space.md). Per-node shot lists: the reproduction
> stages' pages. Measured evidence for every number here:
> [`reference/08_notes/camera.md`](../08_notes/camera.md).
>
> **Reached from** [`plan.md`](../../stages/stage1/design/plan.md) · *Design pages*, by T3 and T10. **Decided by**
> [`choices.md`](../../stages/stage1/design/choices.md) · C61, C67, C69. **Bound by** [`constraints.md`](../../stages/stage1/design/constraints.md) ·
> K17, K19. **Answers to** [`rationale.md`](../../stages/stage1/design/rationale.md) · R75, R83, R87, R85, R88. It is
> reference: stage 1's plan reads it, and it decides nothing by itself.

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
(*measured* per gap, [`reference/08_notes/camera.md`](../08_notes/camera.md) § 3). The streak direction is the head's line, not the old set's.
Ours names, per node, which of the four kinds it uses — **warp** (a station change), **rise** and
**drop** (a vertical hand-off between volumes), **fall** (the erasures) — and the gap is the
`change.clear → change.arrive` interval of the timing table, never a cut.

## The film's camera arc, shot by shot

These are the camera's own states across the twenty-two nodes — where it stands, how much of the
frame the subject fills, how far it travels. What the sequence means is [`aesthetic.md`](../../stages/stage1/design/aesthetic.md)'s
to read.

- **The opening is the ending's miniature** (*still*; the line's identity is *inferred*): ground
  level on the island, a drop back to a disc on a thin line at 1.5 s, one more pull-back into black
  at 1.9–2.2 — the steep part of the curve, shown 80 s before it is named.
- **The subject grows and the camera keeps its distance**: slab, board, photo, board, dome, column,
  panel, each filling half to four fifths of the frame's width (*measured* extent, `space.md`).
- **Inside, then macro, then ground again**: Compute Race is the first interior, AlphaGo's skim the
  only macro, and the world at 56.9 is the second time the camera is at ground level.
- **The world scene repeats the opening's moves**: the same fly-through, a crane up, a pull-back to
  a disc, then the flash and the fall.
- **The longest travel runs along the beam**: down it 73.9–78.4 (×0.42), up it 78.4–81.2 (×3.3).
- **The loop lands**: ×57 over 2.9 s, decelerating into the first frame's glide, HUD off on both
  sides of the seam.

## The rig, and the camera's own path

Everything above is the camera read on the screen — speeds, zoom, roll, what holds still. This
section gives the camera as an object in the film's world: where it stands, what it looks at, how
far, which way is up, and what its own path through space is. It is **not** the film's clock curve
([`reference/07_timeline/axis.md`](../07_timeline/axis.md) — the exponential the dates
sit on) and **not** the film's arc of shot sizes told above; it is the camera's trajectory P(t), which the set's
geometry pays for (C69).

**The world frame.** x is the curve's run (0–160 units, eight units a year), y its rise (0–240), z
toward the viewer; the curve is the plane curve P(s) = (160s, 240·(e^{12s} − 1)/(e^{12} − 1), 0), and
a station is a point of it.

**The station frame.** Origin at the head's point; the picture's right `across` and up `along` are
the plane's axes rotated by the roll: roll = anchor + ¼·(tangent angle − anchor) − 20°, so the picture
leans one quarter of the curve's turn and never follows the head's kick. The anchor is the tangent at
the first node that takes a change (slot 2, s = 0.104), where roll = −19.98°; at s = 1 it is +1.72°.

**The pose.** Lens 38° (near 0.05, far 500). At magnification 1 the camera stands 15.5 units from the
station on a fixed direction 16° left of, and 9° above, the station's normal; the frame there is
10.674 units high, so 1 px of our 1920 is 0.00556 units and 179.9 px/unit is the scale at a station's
depth. Magnification is a **dolly along that ray**: position = target + view/zoom, hence
d(t) = 15.4008/zoom(t) and px/unit = 179.9·zoom at the station.

**The aim.** target = foot + along·(y·PIXEL/zoom) + across·(x·PIXEL/zoom): the aim's offset is held in
screen pixels while the camera dollies, so a device keeps its place on the film as it is magnified.

**The path's derivatives.** With V fixed at a station and turning only with the roll,
P(t) = T(t) + V/zoom(t), so P′ = T′ − V·zoom′/zoom² and P″ = T″ + V·(2·zoom′²/zoom³ − zoom″/zoom²).
T′ = J·P_c′(s)·ṡ, J the roll's rotation, and the track's own curvature is the plane curve's,
κ_c(s) = |x′y″ − y′x″| / (x′² + y′²)^{3/2} with x′ = 160 and y′ = 240·12·e^{12s}/(e^{12} − 1): 0 at
the origin, its maximum 0.0155 u⁻¹ at s = 0.808 (a 64-unit radius, AlexNet's station), 0.0002 at
s = 1.

**The easing, and where it breaks.** Smoothstep for the push and the aim's lead; a cubic-out for the
draw-back from the crash; a squared log-space dolly for the dive, so the camera leaves the wide at rest
and is fastest on the crash frame; a linear creep; the head's dash is an impulse (at its speed within
0.12 of the gap). The derivative breaks where the phases meet: the gap's start, 0.07 and 0.55 of the
dash, the arrival pulse, the end of the draw-back, the end of the breath, and the push's end. The
draw-back's and the breath's frame counts are the module's, not this page's.

**Smooth, and where it is not.** In a hold with a fixed zoom the path is a point or a straight dolly
and κ = 0. All curvature is at the dash — the pull-back and the dive — and at the push, where the
aim's offset moves in screen space. The spatial path is not a spline: it is a straight dolly plus a
tracked aim, and the smoothness the eye reads is the screen's, not the path's.

**The screen projection of the same path.** px/unit = 179.9·zoom, so the path reads at ×0.30 during
a dash and ×2.2 at the crash, the film's widest; the scale change is the zoom column's %/s, and
parallax is the depth separation — a point 6 units behind the station is seen at 0.72 of the station's
scale at zoom 1.

**What the reference gives.** The screen only: `camera.csv` (dx, dy, zoom, roll per frame) and
`head_runs.csv` (the head's screen positions). The capture cannot separate the camera's motion from
the devices', so a 3-D reference path is **not recoverable** and is never claimed; the reference's
path is measured on the screen and unresolved in depth.

**What each family's path is.** A flat station affords a hold on the normal or a dolly along it, and
no lateral travel — a plane has no depth to slide through. A board with a rim affords a push along the
normal to the rim, then a slide in the plane. A volume affords a lift or a drop along the stack, since
its layers are separated only by vertical travel. An interior affords a locked radial: the ring
surrounds the camera, so no travel reads. A world affords a fly-through along its own axis. Paper
affords a long hold at one scale. A void affords a pull-back to the whole and a dive to one point,
because it has no surface to hold.

**Per node.** Each reproduction stage's [`node pages`](../nodes/stage3/README.md) carries, for its
own nodes, the *Camera path curve* block this section defines (K19): the station's point and its s,
the poses at the start, the arrival and the hold, d(t), the roll, κ_c at the station, the path's
length as the track's arc plus the dolly, the frames where the derivative breaks, the screen reading,
and a debt where a designed move is not yet expressible. Slots 0, 16, 17, 19, 20 and 21 stand at one
point today: the reveal's pull-back and the loop's dive are designed and not yet posed by the module,
and stage 6 records them as owed.

## What this camera never does

No cut. No roll outside a named move. No travel sideways except a named glide. No push past ×1.42
inside a node. No move of the HUD. No second camera, no lens change, no depth-of-field rack outside
a node's declared focus move. A node that wants one of these is not a node of this film.

## Sources

| What | Where |
|---|---|
| The eight moves and their bands | [`reference/08_notes/camera.md`](../08_notes/camera.md) § 1 |
| Per-scene speeds, zoom, roll, and what holds still | same, § 2 |
| Gaps: streaks, star drift, old device, head | same, § 3 |
| The HUD's fixity, the park table, the head's rides | same, § 4 |
| The arc, the ×1.42 limit, ×1/75 and ×57 | same, § 5 |
| The eight rules | same, *For our rebuild* |
| Measured per-frame rows | [`reference/03_motion/camera.csv`](../03_motion/camera.csv), [`frames.csv`](../03_motion/frames.csv), [`head_runs.csv`](../03_motion/head_runs.csv), [`hud.csv`](../03_motion/hud.csv) |
