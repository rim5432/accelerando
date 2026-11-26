# Stage 0 · The aesthetic of the ground

> **The one question.** Can this stack do it, and at what cost?

The film's look is not a style. It is what the stack can prove. Stage 0's aesthetic is the
aesthetic of the provable: a frame measured, a cost known, a limit named, a debt with a payer.
The ground is beautiful when nothing in it is asserted that cannot be checked.

This is the fifth design page of stage 0, beside [`plan.md`](plan.md),
[`choices.md`](choices.md), [`rationale.md`](rationale.md) and [`constraints.md`](constraints.md).
It decides nothing by itself: a decision it names is a row in `choices.md`; C70 is the row that
admits the page. It is not the film's look. The look is stage 1's [`frame.md`](../../../frame.md)
(C59). This page says what the look is measured against.

## The object is not the film

`plan.md` opens with the sentence that keeps this page honest: *the object of this stage is not
the film. It is what the film will be rendered through.* The toolchain, a render path for each
layer, the engineering skeleton. No scene is built.

A look-book asks what a frame feels like. The ground asks what can be rendered, at which frame,
at what cost, with what proof. The film's beauty will be designed in stage 1 and built in stages
2–6; the ground's beauty is the possibility of that beauty — the conditions under which a frame
can be trusted before anyone has decided what it shows.

This is why the page is a philosophy and not a mood board. A mood board is a claim about a look;
the ground is a claim about what a look can survive. The first aesthetic act of this stage is not
a frame. It is the decision to measure before designing, and to leave the scene unbuilt until the
measurement holds.

## The frame is a unit of proof

K1 fixes the frame: 1080 × 1920, 30 fps, 91.3 s. K2 fixes what a frame is: *every frame is
computed from its time alone: nothing carried from the frame before, seeded randomness only, no
clock.* The seek test (T7.6) finds no differing pixel; a frame asked for on its own equals the
same frame played in order.

The frame is therefore not a picture. It is a reproducible unit. The one take is not a recording;
it is a function. Its beauty is exactness: the film can be sought, cut, resumed, reviewed, and the
same frame comes back. A frame that depends on the one before it is a frame that cannot be edited,
and a film that cannot be edited cannot be made at this length.

K3 gives the film one table; K4 gives it one world, one camera, and five layers in the order void,
world, beam, gate, HUD (C69). The film's grammar of time is one table; its grammar of space is one
world. The ground proves both before a node uses either.

The cost is part of the frame. K7 asks each layer to be proven at the target format with the
effect it wears, and its cost at draft and at delivery, measured. A frame that cannot be paid for
cannot be shot. The price is not a budget line added afterwards; it is a property of the frame,
taken on K17's single lane, where a measurement beside another render is void.

## The beauty of the receipt

K7's receipt is not paperwork. It is the form of the ground: each layer proven at the target
format with the effect it wears, its cost at draft and at delivery, and the row that holds the
number. C41 puts the receipts in order — the root's receipt covers the five stand-ins together
(`stage0/L18`), and each layer's own receipt is written by the stage that builds it. C66 says what
the gate is: the package is the reading, not a separate sign-off.

The rows are the evidence: L18's five-layer receipt, L44's single-draw costs, L24 to L30 as the
two-draw record, L43's segment, L45's parallel render, L53's table, L57's gate re-read. The
ground's beauty is the record. A number that can be checked is a material; a number that cannot
is a claim. A film that can be checked is more beautiful than one that can only be praised.

The receipt has a second consequence: the cost per frame decides what the film can afford to
show. The ground's beauty is affordable. A look that costs more than the film can pay is a look
that will be simplified later, in the least visible place, by whoever runs out of time.

## The refusals

The look's constitution — one red, one white, one black; flat lit solids; no texture; no dissolve
— is written in [`frame.md`](../../../frame.md) by stage 1 (C59). This page does not choose it.
The ground refuses the shortcuts that would make it unprovable.

K5 refuses every captured file, frame and sound of the reference; K6 keeps a probe out of the
film; K2 refuses the clock and the unseeded random; K12 refuses `data-motion-blur` on the 3D
canvas, because the stack's blur cannot see content moving under a still transform; K16 refuses a
media element without an `id`; K14 refuses to call 240,000 boxes settled; K19 refuses a second
curve. C53 and C54 name what is still owed, rather than pretending the effects are finished.

These refusals are not purism. They are the conditions of the proof. A captured reference would
make the look a copy; a clock would make the frame unrepeatable; a random would make the seek
differ; a second curve would make the world two; a stand-in shipped would make the ground a lie.

The subtraction is the aesthetic. The ground is beautiful because it leaves things out before
they become style — not because it has taste, but because a thing left out cannot contradict a
measurement.

## The hard steps

The gates are hard steps, not dissolves: one white, one black, and the HUD's own exit. At 45.65 s
the stand-in HUD meets white at 1:1 (K18); stage 1 decides the contrast against the white-out, and
the date crosses the black while the subtitle does not ([`frame.md`](../../../frame.md)). The edge
is the beauty: a step that lands on the exact frame, not a blend that hides the seam.

The order is a hard step too: void, world, beam, gate, HUD (K4; C69). The HUD is above the gate,
because the date crosses the black; the gate is above the beam; the beam is above the world. The
film's one take is the spine, and the stack is the sentence that keeps it one shot.

The hardest move is the camera on the curve: five moves over the flat field, plus the edge-on
station, the ride between stations, and the pull-back off the axis (K9; T11 to T14). The ground
proves the pose and its price; the curve's own numbers are stand-ins (C49). The beauty here is not
the curve; it is that the curve can be ridden before its shape is decided.

The hard sound is the media pipeline, not the music. T8.2 places an `<audio>` with an `id` and a
`data-start`; the id-less case fails `check` at error level, while the render is audible (C33,
C44). The rule binds the gate, not the sound. The ground proves the placement, not the mood.

## The sound's ground

T8.2 is the whole of stage 0's sound: one element, one `id`, one start, and a file the project
holds. The three failures — `media_missing_data_start`, `media_missing_id`, `audio_src_not_found`
— are the grammar of the pipeline. The middle one is the interesting one: its message claims the
audio will be silent, and L37 measures a click at 2.667 s from an id-less element. The check is
the truth; the message is not. The foundation's honesty about that difference is part of its
aesthetic.

The film's grid is already fixed elsewhere: 112.5 bpm, a 16-frame pulse, no whoosh or riser, no
music that tells you how to feel ([`BRIEF.md`](../../../BRIEF.md)). The chord is stage 2's and
stage 9's; the ground does not write it. The ground writes the placement — one file, one start,
one row — so that when the chord arrives it can be found in the timeline, not only heard.

## The limit

The ground is invisible when it works. Its failures are visible: a beautiful frame with no
receipt; a cost that is hidden; a debt with no payer; a stand-in that ships; a probe that becomes
the film; a reference that becomes the source; a number taken beside another render (K17); a
"five documents" that becomes a sixth gate package (C46). The last is this page's own risk; C70
keeps it a design page, not a package.

What is not yet true is named, and each has a payer:

| Debt | What is not yet true | Payer |
|---|---|---|
| C34 | 240,000 boxes is an upper bound; 2.008 capture and 2.197 wall seconds a frame at draft | stage 3's device layer, on L44's ladder |
| C49 | every number of the curve probe is a stand-in | stage 1's clock and curve; stage 2's camera |
| C53 | the 3D focus pull is not rendered; no frame carries both effects | stage 3's device layer |
| C54 | shutter frames at N≥1 resolve without antialiasing | stage 8's final-quality render |
| C62 | stills before the one-draw path are re-taken; the seam is re-tested | stage 2's slice |

The debt is the condition of the beauty. The film can be made because the debts are named; a debt
with a payer is a plan, and a debt without one is a hope. The ground's honesty is not a confession
of weakness. It is the reason the film can be built at all.

The limit of this page is its own: it is a philosophy, not a look. It cannot tell you what the
film looks like; it can tell you what the look must be able to survive. It is written before the
look exists, and the reader should not mistake it for the look. A foundation that claims a look it
cannot render; a film that ships a stand-in; a cost that is "about"; a debt that is "later" with
no payer — those are the failures the check exists to catch.

## The hand-off

C40 lifts what the design is bound by into stage 1's plan: ten bullets, each tied to the row that
proves it. C59 lets stage 1 write `frame.md` while stage 0 finishes its last lane; the look is the
design's, not the ground's. Stage 2's T1 mounts the systems inside the world; stage 3's device
layer owns the arrival and the camera's real ranges; stage 8 grades the look and pays the shutter's
edges; stage 9 places the sound; stage 10 delivers.

The ground's aesthetic is the contract. Every stage after this one receives a condition and a
debt. The condition is what it may assume because this stage measured it; the debt is what it may
not assume because this stage did not. A stage that receives neither is a stage building on air.

A foundation is beautiful when the film it makes possible no longer needs to mention it.

## Sources

- Stage 0's own: [`plan.md`](plan.md) (object, *Done means*, tasks), [`constraints.md`](constraints.md)
  (K1–K19), [`choices.md`](choices.md) (C15, C21, C33, C34, C39, C41, C44, C46, C49, C53, C54,
  C62, C66, C69, C70), [`rationale.md`](rationale.md), and [`log.md`](../runtime/log.md) (L18,
  L24–L30, L37, L43, L44, L45, L53, L57).
- The film's definition: [`AGENTS.md`](../../../AGENTS.md) (the spine, the target format),
  [`BRIEF.md`](../../../BRIEF.md) (one take, no narration, no music that tells you how to feel,
  the grid), [`frame.md`](../../../frame.md) (the look stage 1 writes), and
  [`STORYBOARD.md`](../../../STORYBOARD.md).
- The reference reading: [`reference/11_aesthetics/`](../../../reference/11_aesthetics/) —
  evidence, not a model.
- The precedent: [`stage2/design/aesthetic.md`](../../stage2/design/aesthetic.md) — the content
  brief this page is not.
