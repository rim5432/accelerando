# Stage 1 · Scaffold — what each task built that must not survive it

A basic document, peer to [`plan.md`](plan.md), carried by this stage as the standard's own
application (`C87`). The plan carries what each task builds; this sheet carries what of that process
must leave, the step that removes it, and the state of its removal. One `E<n>` answers one `T<n>`:
`E1` to `T1`, `E12` to `T12`. A task that built no scaffolding says `none`; a task whose scaffolding
still stands names the stage that pays its exit.

It decides nothing and binds nothing. Every row's judgment is a `C` row and its reason an `R`
row; the row carries the schedule, not the argument. It is read from the plan's header, with the
plan at the gate, and checked by [`../../../tools/stage_check.py`](../../../tools/stage_check.py)
rule `X`.

**What is scaffolding.** A *stand-in* — geometry, numbers, a face or a comment that stands in the
film's tree or code for the real thing; a *placeholder* — a bed, a clip or a copy the real thing
replaces; a *trial* — a pattern, a variant or an effect built and not kept; a *copy* — a second copy
of the film's files, a tree or a loose module; a *fixture* — a control or a span built to prove a
test. The five kinds are stage 2's (`stage2/C118`–`C122`); the comment stand-in is `stage2/C128`
under `K21`.

**What is not.** A record this stage writes — a page, a table, a plan, a root file, a gate package —
is what the stage was opened for and stays. A finding is not scaffolding: it is a debt or an `E`
row in the stage that owns the file. This stage writes no code (`K6`).

## The exits

| E | Answers | The scaffolding, and where it was built | Exits at | Decision | Reason | State | Check |
|---|---|---|---|---|---|---|---|
| E1 | T1 | None — the acts, the node table and the claims are the record; no stand-in was built here | — | `C87` | `R110` | none | — |
| E2 | T2 | None — the clock, the curve and the windows are the record; the probe's numbers were stage 0's evidence, not a stand-in built here | — | `C87` | `R110` | none | — |
| E3 | T3 | None — the red point and the camera grammar are the record; the probe's stand-ins were handed on as `C42`'s debt, not kept here | — | `C87` | `R110` | none | — |
| E4 | T4 | None — the look is the record; its values live in the page, not in a stand-in tree | — | `C87` | `R110` | none | — |
| E5 | T5 | None — the sound is decided here; the temp bed is stage 2's and stage 9's (`C41`), not this stage's | — | `C87` | `R110` | none | — |
| E6 | T6 | None — the credit is the record | — | `C87` | `R110` | none | — |
| E7 | T7 | None — the build order is the record | — | `C87` | `R110` | none | — |
| E8 | T8 | None — the six carried questions are the record; an answer left open is a debt, not scaffolding | — | `C87` | `R110` | none | — |
| E9 | T9 | None — `BRIEF.md`, `STORYBOARD.md` and `frame.md` are the record | — | `C87` | `R110` | none | — |
| E10 | T10 | None — the roadmap's table and stages 2 to 6's plans are the record | — | `C87` | `R110` | none | — |
| E11 | T11 | None — the gate package is the record; there is no separate sign-off to remove | — | `C87` | `R110` | none | — |
| E12 | T12 | The comment exits — the narration comments the reading finds in `film/`; the five retired at `stage2/T15.3`, and every remaining entry in *The comment exits* below | `stage2/T15.3` (the first batch); each remaining entry names its own payer's pass | `C87`, `C86` | `R110` | standing — stage2 pays | `grep -c 'depth.js — depth-of-field inside one canvas' film/systems/depth.js` = 0 |

### The comment exits

The entries under `E12`, one line to a file. *What leaves* is the narration — the sentence that still
reads in a stage page; the local why, a unit, an order or a pitfall stays. *Goes to* is the page and
section that already carries the sentence: if it has no such entry, the row is a debt to write it
before the comment leaves. A payer is the stage that owns the file; its line is named when that stage
opens the pass.

| # | File | What leaves | Goes to | Payer | State |
|---|---|---|---|---|---|
| 1 | `film/devices/perceptron.js` | The device story in the header — the rings, the magazine, the strike | `stage2/aesthetic.md` · Slot 2 · The look, The expression | `stage2/T15.3` | retired |
| 2 | `film/systems/camera.js` | The arrival story — the two legs, the recoil, the attend | `stage2/camera.md` · Slot 2, Slot 3 | `stage2/T15.3` | retired |
| 3 | `film/systems/journey.js` | The window/dash story in the header | `stage2/camera.md` · Slot 2, Slot 3; `stage2/aesthetic.md` · The stage | `stage2/T15.3` | retired |
| 4 | `film/notes.js` | The paragraph under each note | `stage2/aesthetic.md` · Slot 2 · The look (**“Got it.”**), Slot 3 · The look (**“AI wins.”**) | `stage2/T15.3` | retired |
| 5 | `film/layers/world.html` | The mount and curve-window stories | `stage2/space.md` · Slot 2, Slot 3; `stage2/aesthetic.md` · The stage, The curve | `stage2/T15.3` | retired |
| 6 | `film/systems/change.js` | The opening change story; keep the `STEPS` units and the no-change fallback | `stage2/aesthetic.md` · The stage | stage 2, next comment pass | standing |
| 7 | `film/systems/curve.js` | The two-paragraph shape/run story; keep the eight-units-a-year and the station-leg reason | `stage2/aesthetic.md` · The curve | stage 2, next comment pass | standing |
| 8 | `film/systems/beam.js` | The beam and trail story; keep `YAW`, `WAKE`, `BAND_REST` and their reasons | `stage2/aesthetic.md` · The stage | stage 2, next comment pass | standing |
| 9 | `film/systems/hud.js` | The three-field reel story; keep `RING` and the note-beat reason | `stage2/aesthetic.md` · The stage, Slot 2, Slot 3 | stage 2, next comment pass | standing |
| 10 | `film/systems/void.js` | The sky and star story; keep the band densities and the camera-speed trail | `stage2/aesthetic.md` · The stage | stage 2, next comment pass | standing |
| 11 | `film/devices/deepblue.js` | The game and position story in the header; keep the board frame, the three moves and the score | `stage2/aesthetic.md` · Slot 3 · The look, The expression | stage 2, next comment pass | standing |
| 12 | `film/systems/depth.js` | The depth-model essay; keep the one-sided model, the seek contract and the injected `THREE` | `stage3/aesthetic.md` · Slot 4 · The look; Slot 5 · The look | stage 3, its gate | standing |
| 13 | `film/devices/voxel-world.js` | The island story in the header; keep its frame and seeded places | `stage5/aesthetic.md` · The stage; Slot 15 · One Prompt | stage 5, its gate | standing |
| 14 | `film/devices/transformer.js` | The architecture story in the header; keep the block and attention invariants | `stage4/aesthetic.md` · Slot 6 · Transformer | stage 4, its gate | standing |
| 15 | `film/devices/alphago.js` | The game story in the header; keep the board and stone invariants | `stage3/aesthetic.md` · Slot 5 · AlphaGo | stage 3, its gate | standing |

## Standing

Eleven rows are `none`; one stands. `E1`–`E11` say this stage's tasks built the record, and the
record stays. `E12` stands because the reading found the one class this sheet can name without
owning the file — the comment stand-in — and its first batch is retired while the rest are waiting
on their stage's pass. A row that would stand beside `E12` would mean a task of this stage built
something other than what it was opened to write.
