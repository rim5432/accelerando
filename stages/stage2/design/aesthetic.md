# Stage 2 · Aesthetic brief — the look of the two nodes

This is the fifth design page of stage 2, beside [`plan.md`](plan.md) (what is built),
[`choices.md`](choices.md) (what was decided), [`rationale.md`](rationale.md) (why), and
[`constraints.md`](constraints.md) (how it is checked). It is the content-facing brief for the two
nodes this stage builds: slot 2, Perceptron, 1958, and slot 3, Deep Blue, 1997. It decides nothing
by itself: a decision it names is a row in `choices.md`.

The reference is evidence, not a model. Its reading is
[`reference/11_aesthetics/imagery/readings.md`](../../../reference/11_aesthetics/imagery/readings.md)
§ 2–3; its nodes are [`reference/07_timeline/nodes.csv`](../../../reference/07_timeline/nodes.csv)
nodes 2–3 (`idx` 2–3). Our copy, camera and device are [`STORYBOARD.md`](../../../STORYBOARD.md) Frames 2–3,
[`stage1/design/choices.md`](../../stage1/design/choices.md) C9–C10, and [`plan.md`](plan.md) T12.
The film-wide look is [`frame.md`](../../../frame.md); the four carriers are
[`constraints.md`](constraints.md) K16; the curve is
[`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md) and
[`tools/clock/generate.py`](../../../tools/clock/generate.py).

The reference speaks Chinese; ours speaks English ([`BRIEF.md`](../../../BRIEF.md) ·
*Customizations*; [`frame.md`](../../../frame.md) · *Type*; [`choices.md`](choices.md) C24). The
reference's HUD is not translated into ours: the copy is a different sentence. The script strings in
the tables are the script's English, not its Chinese HUD; the comparison is between the two
arguments, not the two languages.

The stills that agree the look are stand-in geometry ([`choices.md`](choices.md) C26; T4.1); the
verbs below are T12's, and the camera is T5.2's. The stills can show the placing, the palette and the
light; they cannot show the motion.

## The stage

The act *Our games* opens with two machines: one that learns, one that wins. The stage's job is the
grammar: an arrival that is a guess, a hold that attends, a leave that flings; a board that rises, a
push that follows, a ring that marks the move. The two nodes are one batch: the fling that leaves
slot 2 is the arrival of slot 3 ([`STORYBOARD.md`](../../../STORYBOARD.md) · Frames 2–3, *joins*;
[`constraints.md`](constraints.md) K10; T11).

The stage's look is the film's first built look: no world tokens, no landscape; lit solids in the
void; `paper`, `wire`, `ember`, with `panel` and `void` as grounds; one face
([`frame.md`](../../../frame.md) · *Palette*, *Materials*, *Type*). The stage's expression is the
first test of K16: the curve is seen (the dates bunch), the window is the date's density (112 then
80 frames, not a faster cut), the device is one verb (*fire*, *move*), and the scale rises (the slab
is small, the board larger).

## Slot 2 · Perceptron · 1958 · 3.733–7.467

**The content.** 1958 · "Perceptron" · "Failed guesses correct its weights until it sorts." The
window is 112–224, 112 frames. The source is the Cornell news of the 1958 demonstration and
Rosenblatt's paper ([`STORYBOARD.md`](../../../STORYBOARD.md) Frame 2). The claim is the operation,
not the class: a guess, a failure, a correction.

**The imagery.** The slab is the first built thing after the world: a lectern, a blackboard, a
weight matrix, a sheet of graph paper. The rings are the film's first eyes: not dots, but rings with
an interior; each is an eye or a coin. The red is the beam's head, not a tint on the nodes —
[`frame.md`](../../../frame.md) gives `ember` to the beam alone, one accent per node. The failed
guess is not painted; it is the slab's overshoot and the copy. The void is the lecture hall. The
ring is the film's recurring mark: in slot 3 it becomes a white move ring on a board; in slot 5 it
marks move 37. Here it is still an eye, not yet a marker. The slab rhymes with the board that
follows: both are flat, lit, held at a distance; the slab is thin, the board square.

**The animation language.** The verb is *fire*. The scene is an arrival that guesses:

- the camera warps in; the slab overshoots and settles;
- the date lands; the title decodes; the subtitle fades;
- the hold is a push of −1 %/s; the head parks below the slab;
- the clusters are wired across the slab; the wire is `wire`, not red;
- 7.467 the discs and the slab are flung up-left.

The grammar is guess → overshoot → settle → hold → fling. The slab's overshoot is the failed guess;
the settle is the correction; the hold is the lesson; the fling is the next node. The slab is heavy;
the rings are light; the head is the only `ember`. The type is part of the animation: the date lands,
the title decodes, the subtitle fades; the HUD holds while the world moves.

**The camera language.** The camera is above the slab: 9° above the station, the station at 57 %
of the frame's height ([`choices.md`](choices.md) C25). It warps in, holds, and pushes at −1 %/s.
The viewer is a lecturer above the diagram, not a student inside it. The slab's overshoot is the
device's guess; the camera's hold is attention. The push is not an invasion: the slab stays small in
the void. The camera's restraint is the modesty of the origin.

**The expression.** The imagery gives the machine a face (rings as eyes), the animation gives it an
operation (guess, fail, correct), the camera gives it a stance (a lecturer above, watching). Together
they carry the copy: failed guesses correct the weights until it sorts. The red is the spine, not the
error; the error is the overshoot, the correction is the settle. What is withheld: the third cluster,
the weights' values, the direction of the error. The viewer must bring the idea of a classifier; the
copy names the rule, the image shows the correction.

**What we borrow, what we change.**

| Element | Reference (node 2) | Ours (slot 2) | Where |
|---|---|---|---|
| Copy | "A neural network that learns from its own mistakes" | "Failed guesses correct its weights until it sorts." | [`STORYBOARD.md`](../../../STORYBOARD.md) Frame 2; [`stage1/design/choices.md`](../../stage1/design/choices.md) C9 |
| Device | grid slab, two clusters of ring nodes | grid slab, two ring-node clusters wired across it | [`STORYBOARD.md`](../../../STORYBOARD.md) Frame 2; T12.1 |
| Camera | hold; the slab swings in | warp in; the slab overshoots and settles; hold with a −1 %/s push | [`STORYBOARD.md`](../../../STORYBOARD.md) Frame 2; [`choices.md`](choices.md) C25; T5.2 |
| Material | dark grid | lit solid, flat faces, no texture | [`frame.md`](../../../frame.md) · *Materials* 1; T12.1 |
| Red | a red tint on the small cluster | `ember` on the beam's head only; no tint on the nodes | [`frame.md`](../../../frame.md) · *Palette*; T12.1 |
| Face | the reference's own | IBM Plex Sans, tabular digits | [`choices.md`](choices.md) C24; [`frame.md`](../../../frame.md) · *Type* |
| Window | 2.8 s (RE) | 3.733 s, 112 f | [`STORYBOARD.md`](../../../STORYBOARD.md); [`tools/clock/generate.py`](../../../tools/clock/generate.py); K1 |

We borrow the slab, the two clusters, the wiring and the head below. We change the copy from a class
to an operation, the camera from a hold to a guess that overshoots and settles, the material from a
dark grid to a lit solid, and the red from a tint on the nodes to the beam's head alone. The cost:
the overshoot can read as a camera error if the settle is too slow; the push can soften the slab;
the rings at 1080p can read as decoration if the grid is too fine.

**The curve.** The window is 112 frames, 3.733 s; the next is 80 frames, 2.667 s. The difference is
the date density, not a faster cut ([`BRIEF.md`](../../../BRIEF.md) · *Intent*; K16 · the window).
1958 sits near the beginning of the bend; the window is long; the camera's push is −1 %/s, a slow
attention that matches it. The curve's height is checked in K16: at s = 0.25 / 0.50 / 0.75 the tube
is 0.121 / 0.304 / 0.581 of the rise, not the chord's 0.25 / 0.50 / 0.75. The stage's still must show
the tube leaving the chord; the camera is posed by the curve (T5.2;
[`film/systems/camera.js`](../../../film/systems/camera.js)).

**The failure / the check.** The failure is a flat grid, dots, and a copy that says *failed guesses*
while the image says nothing; the overshoot reads as a camera error; the push reads as a product
shot. The check: a hold still (T4.1) shows the two clusters, the head below the slab, and the HUD's
three bands; a strip across 3.7–7.5 shows the warp, the slab's overshoot and settle, and the push;
the copy is the node's own ([`constraints.md`](constraints.md) K13); the curve's height is off the
chord (K16); the still is seen and agreed before T5 (K15).

## Slot 3 · Deep Blue · 1997 · 7.467–10.133

**The content.** 1997 · "Deep Blue" · "Beats the reigning world champion, 3.5 to 2.5." The window
is 224–304, 80 frames. The source is IBM's history and THINK
([`STORYBOARD.md`](../../../STORYBOARD.md) Frame 3). The claim is a result, not a first: the score
is the human half; the move is the machine's half.

**The imagery.** The board is a map, a terrain, a stage: a lit solid in the void, not a collector's
table. The pieces are tokens, not bodies: flat, one tone per plane, no gloss. The white ring is the
move, not a ripple: the second ring in the film, now a marker. The board rises from below like a
stage; the slab from slot 2 is flung up-left, so the two nodes hand off their objects. The warm
wood of the reference is gone; the board is `paper`, `panel`, `void`; the ring is `wire`; the only
red is the beam's head. The machine's win is cold.

**The animation language.** The verb is *move*. The scene is a board that arrives:

- the slab is flung up-left; the board rises from below;
- the date lands; the title decodes; the subtitle fades;
- the camera pushes to ×1.42 and slides; the head is carried right and up;
- a white ring marks the move;
- the board tips away up-right under blur.

The grammar is arrival → rise → push/slide → ring → tip-away. The board rises like a stage; the
push is the attention; the ring is the move; the tip-away is the leave. The pieces are still; the
camera moves; the ring is the only event. The type is part of the animation: the date, the title,
the subtitle; the HUD holds.

**The camera language.** The camera is above the board: 9° above the station, the station at 57 %
([`choices.md`](choices.md) C25). The board rises from below; the camera pushes to ×1.42 and slides;
the head is carried right and up. The viewer is a referee at the table, not a pawn inside the game.
The reference puts the viewer at pawn height; ours puts the viewer above the board. The push is the
film's attention, not the machine's aggression; the slide is the move.

**The expression.** The imagery makes the board a map, the animation makes the win a move, the camera
makes the viewer a referee. Together they carry the copy: the machine beats the champion 3.5 to 2.5.
The score is in the copy; the move is in the ring; the win is quiet, not a blow. What is withheld:
the pieces' identities, the game's tension; the viewer must bring chess. The reference's ring is a
ripple of surprise; ours is a mark of the move.

**What we borrow, what we change.**

| Element | Reference (node 3) | Ours (slot 3) | Where |
|---|---|---|---|
| Copy | "A computer beats the world chess champion for the first time" | "Beats the reigning world champion, 3.5 to 2.5." | [`STORYBOARD.md`](../../../STORYBOARD.md) Frame 3; [`stage1/design/choices.md`](../../stage1/design/choices.md) C10 |
| Device | chessboard, pieces, a white ring | chessboard, a white move ring | [`STORYBOARD.md`](../../../STORYBOARD.md) Frame 3; T12.2 |
| Camera | pawn height; push ×1.4 | the board rises; push ×1.42 and slide | [`STORYBOARD.md`](../../../STORYBOARD.md) Frame 3; [`choices.md`](choices.md) C25; T5.2 |
| Material | warm wood, glossy pieces | lit solid, flat faces, no specular | [`frame.md`](../../../frame.md) · *Materials* 1; T12.2 |
| Palette | wood, cream | `paper`, `panel`, `void`; `wire` ring | [`frame.md`](../../../frame.md) · *Palette*; T12.2 |
| Window | 3.4 s (RE) | 2.667 s, 80 f | [`STORYBOARD.md`](../../../STORYBOARD.md); [`tools/clock/generate.py`](../../../tools/clock/generate.py); K1 |

We borrow the board, the pieces, the white ring and the verb *move*. We change the copy from a first
to a score, the camera from pawn height to above the board, the material from warm wood to a lit
solid, and the palette from wood/cream to `paper`/`panel`/`void`. The cost: without the wood, the
board can read as a diagram, not a game; the ring can be missed at 1080p if it is too thin; the push
can read as a product shot if the slide is too fast.

**The curve.** The window is 80 frames, 2.667 s; the previous is 112, the next shorter. The difference
is the date density. 1997 is 39 years after 1958; the window is 32 frames shorter; the camera's push
×1.42 is the scale's first step, not a faster cut. The curve's height is checked in K16; the stage's
still must show the tube leaving the chord; the camera is posed by the curve (T5.2).

**The failure / the check.** The failure is a checkerboard diagram, tokens, and a ring decoration:
the win is only in the copy; the push is a product shot; the rise is a lift. The check: a hold still
shows the board, the white ring and the head; a strip across 7.5–10.1 shows the rise, the push ×1.42,
the slide, the tip-away; the copy is the node's own ([`constraints.md`](constraints.md) K13); the
curve's height is off the chord (K16); the HUD's three bands are in place (K11); the still is seen
and agreed before T5 (K15).

## Sources

| What | Where |
|---|---|
| Our copy, camera, device, verb, joins | [`STORYBOARD.md`](../../../STORYBOARD.md) · Frames 2–3 |
| The design's node table | [`stage1/design/choices.md`](../../stage1/design/choices.md) · C9–C10 |
| The build of the two nodes | [`plan.md`](plan.md) · T12.1–T12.2; [`choices.md`](choices.md) · C24–C26 |
| The checks | [`constraints.md`](constraints.md) · K10, K11, K13, K15, K16 |
| The film-wide look | [`frame.md`](../../../frame.md) · *Palette*, *Light*, *Materials*, *Type*, *Motion look* |
| The film's argument | [`BRIEF.md`](../../../BRIEF.md) · *Intent*, *Customizations* |
| The reference's reading | [`reference/11_aesthetics/imagery/readings.md`](../../../reference/11_aesthetics/imagery/readings.md) · § 2–3 |
| The reference's nodes | [`reference/07_timeline/nodes.csv`](../../../reference/07_timeline/nodes.csv) · nodes 2–3 (`idx` 2–3) |
| The reference's camera and effects | [`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) · § 4–5; [`effects.md`](../../../reference/08_notes/effects.md) · E15b |
| The curve | [`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md); [`tools/clock/generate.py`](../../../tools/clock/generate.py); [`constraints.md`](constraints.md) · K16 |
