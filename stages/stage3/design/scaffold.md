# Stage 3 · Scaffold — what each task built that must not survive it

A scaffold sheet, peer to [`plan.md`](plan.md), carried by this stage as stage 2 piloted it
(`C30`). The plan carries what each task builds; this sheet carries what of that process must
leave, the step that removes it, and the state of its removal. One `E<n>` answers one `T<n>`:
`E1` to `T1`, `E3` to `T3`. A task that built no scaffolding says `none`; a task whose
scaffolding still stands names the stage that pays its exit — and, while that stage's plan is
open, the line in it.

It decides nothing and binds nothing. Every row's judgment is a `C` row — `C31`, and the change
that replaced each stand-in; its reason is that row's own in [`rationale.md`](rationale.md),
which this stage numbers as `R<n>` rows, each *Answers* cell naming the `K` or `C` it explains. The row
carries the schedule, not the argument. It is read from the plan's header, with the plan at the
gate, and checked by [`../../../tools/stage_check.py`](../../../tools/stage_check.py) rule `X`.

**What is scaffolding.** A *stand-in* — geometry, numbers, a face or a comment standing in the
film's tree or code for the real thing; a *placeholder* — a bed, a clip or a copy the real thing
replaces; a *trial* — a pattern, a variant or an effect built and not kept; a *copy* — a second
copy of the film's files, a tree or a loose module; a *bench file* — a reader, a rig, a frame
table, a working still or a copy of the film, under `work/`, which leaves with the period that
task's cycle ended; a *fixture* — a control or a span built to prove a test. The six kinds are
stage 2's (`stage2/C118`–`C122`, `C127`); the comment stand-in is `stage2/C128` under `K21`.

**What is not.** A probe is evidence, and its own stand-in content stays with it
(`stage2/C123`): [`../probes/head/`](../probes/head/), [`../probes/set4/`](../probes/set4/) and
[`../probes/set5/`](../probes/set5/) stand before the batch and are cited by the plan. A check
is not a fixture: `T1.3`'s seek test, `T3.6`'s read in width and in height. A tool is the proof
of the means: [`tools/picture.py`](../../../tools/picture.py),
[`../snapshots/extent_ref.py`](../snapshots/extent_ref.py), and the film's own mechanisms
(`film/systems/wake.js`).
A record this stage writes — a page, a ledger row, a log row, a still under
[`../snapshots/`](../snapshots/), a render the log names — is what the stage was opened for and
stays. A finding is a debt or an `E` row in the stage that owns the file, not scaffolding here.

**The act's own copy.** The branch `stage/3-s3b` and its worktree `stages/stage3/films/wt1` are a copy of the film — and a period's copy, not a task's: this ledger is one `E` to one `T`, and the copy answers the act rather than one of its tasks, so it is booked where periods are booked, [`choices.md`](choices.md) · C54 and [`policy.md`](policy.md) · Period. It retires with the gate: the act itself lives on the trunk.

## The exits

| E | Answers | The scaffolding, and where it was built | Exits at | Decision | Reason | State | Check |
|---|---|---|---|---|---|---|---|
| E1 | T1 | The head probe's copy pass and one comment: the sealed set — `work/stage3/sealed/probes-2026-11-29/`, the copies of the film each of the three probes runs on, taken 2026-11-29 ([`film/systems/depth.js`](../../../film/systems/depth.js)'s header writes the rule the copy answered to) — and the depth-model essay in that same header, which stood in the code for [`aesthetic.md`](aesthetic.md) · Slot 4 · The look ([`../../stage1/design/scaffold.md`](../../stage1/design/scaffold.md) · E12, row 12). Not scaffolding: [`../probes/head/`](../probes/head/) and its own stand-in content, which stay (`stage2/C123`); `T1.3`'s seek test, which is a check | `C31`, 2026-11-29 — the essay cut from the header in the stage's tree (`c703c64`), the sealed set removed with the bench | `C30`, `C31` | [`rationale.md`](rationale.md) · R49, R50 | retired | in the film's tree, read in the sandbox before land and on trunk after: `grep -c "The stack's own blur is a CSS filter" film/systems/depth.js` = 0, `grep -c "seek contract" film/systems/depth.js` = 1; `test ! -d work/stage3/sealed`; what stays: `test -f stages/stage3/probes/head/index.html -a -f stages/stage3/probes/head/probe.json` |
| E2 | T2 | Slot 4's stand-ins before `C19`, and the bench they were read on: the hand-drawn halftone cat on an opaque card, two dotted cube stacks beside it, and the 4.6-unit lift ([`film/systems/camera.js`](../../../film/systems/camera.js) · `LIFT_UP`), before the real photograph and 3.55; the bench — `work/s4_analyze.py`, `s4_bbox.py`, `s4_core_probe.py`, `s4_corr_check.py`, `s4_curve_check.py`, `s4_phase_stats.py`, the `aes_*.jpg` stills and `work/measure2.txt` at `work/`'s root; the S3b slot-4 bench, `work/stage3/s3b/notes/alexnet-print.md` and `notes/alexnet-column.md`, read out against `C38`, `C39` | `C19`, in its own change (L15) — the set and the lift; the bench at the gate, 2026-11-29 | `C30`, `C31`, `C19` | [`rationale.md`](rationale.md) · R40, R49, R50 | retired | today: `grep -ci "halftone" film/devices/alexnet.js` = 0, `grep -ci "cube" film/devices/alexnet.js` = 0, `grep -c "const LIFT_UP = 3.55" film/systems/camera.js` = 1; at the gate: `test ! -e work/s4_analyze.py -a ! -e work/s4_bbox.py -a ! -e work/s4_core_probe.py -a ! -e work/s4_corr_check.py -a ! -e work/s4_curve_check.py -a ! -e work/s4_phase_stats.py -a ! -e work/aes_a.jpg -a ! -e work/measure2.txt -a ! -e work/stage3/s3b/notes/alexnet-print.md -a ! -e work/stage3/s3b/notes/alexnet-column.md` |
| E3 | T3 | Slot 5's replaced reads, its comment, its bench and one root copy: a first stone list of 26 and a ring four cells wide before `C23`'s 35 and 2.2; the first read's thirty keys before `C25`'s second read; `drawTrail` and `BAND` in [`film/layers/beam.html`](../../../film/layers/beam.html) before `C27`'s world wake; `GLOW × √moveAt(t).zoom` before `C28`'s head depth; the game story in [`film/devices/alphago.js`](../../../film/devices/alphago.js)'s header ([`../../stage1/design/scaffold.md`](../../stage1/design/scaffold.md) · E12, row 15); the reference bench [`work/re-board/`](../../../work/re-board/), the rigs in [`work/stage3/s05/`](../../../work/stage3/s05/), the `s5_*.py` scripts at `work/`'s root; and `stage3_rationale_head.md` at the root, a copy of [`rationale.md`](rationale.md)'s head, removed 2026-11-29; the S3b slot-5 and shared bench — `notes/alphago-board.md`, `notes/alphago-stones.md`, `notes/audio.md`, `notes/beam-wake.md`, `notes/camera-motion.md`, `notes/evidence-line.md`, `notes/field-particles.md`, `notes/hud-type.md`, `notes/post-depth.md`, `notes/seams.md`, and `harvest.md` — listed in *The S3b bench* | `C23`, `C25`, `C27`, `C28`, each in its own change; the comment cut 2026-11-29 (`c703c64`); the bench and the root copy at the gate, 2026-11-29 | `C30`, `C31`, `C23`, `C25`, `C27`, `C28` | [`rationale.md`](rationale.md) · R43, R45, R46, R47, R49, R50 | retired | in the film's tree, read in the sandbox before land and on trunk after: `grep -c "RING_R = 106" film/devices/alphago.js` = 1, `grep -c "Its verb is" film/devices/alphago.js` = 0, `grep -c "drawTrail" film/layers/beam.html` = 0, `grep -c "function glowZoom" film/layers/beam.html` = 1; `test ! -e stage3_rationale_head.md -a ! -d work/stage3/s05/rendered -a ! -d work/stage3/s05/debug -a ! -d work/stage3/s05/sweep/film -a ! -d work/stage3/s05/live/film -a ! -e work/stage3/s05/world.bak.html -a ! -d work/stage3/s3b` |

### The stand-in and the change that replaced it

One line to each stand-in, so the row above can be read without the change beside it. The
replacement is the exit: the `C` row that names what replaced the stand-in leaves the stand-in
behind it, and a tree that still carries it says that change did not happen.

| # | Stand-in | Built at | Replaced by | Change | In the tree |
|---|---|---|---|---|---|
| 1 | The hand-drawn halftone cat on an opaque card, two dotted cube stacks | T2.1 | One real photograph, translucent, printed a 54 × 60 grid of palette mixes into `film/devices/alexnet-picture.js` | `C19` | gone — `grep -ci "halftone" film/devices/alexnet.js` = 0 |
| 2 | The 4.6-unit lift | T2.2 | 3.55 (`LIFT_UP`), the head's own scale at the hold | `C19` | gone — `grep -c "const LIFT_UP = 3.55" film/systems/camera.js` = 1 |
| 3 | A first stone list of 26, a ring four cells wide | T3.1 | 35 stones, a ring 2.2 cells at its open | `C23` | gone — `grep -c "RING_R = 106" film/devices/alphago.js` = 1 |
| 4 | The first read's thirty keys, and the tracker that made them | T3.2 | The second read's path, 0.2 to 10.8 px anywhere an edge can be read | `C25` | the keys gone; the tracker was scratch (`work/re-board/_tracer_ours.py`), never in the tree |
| 5 | `drawTrail` and `BAND`, the trail as a picture | T3.3 | `film/systems/wake.js`: a band of 41 rings and 56 embers in the world, depth-tested | `C27` | gone — `grep -c "drawTrail" film/layers/beam.html` = 0 |
| 6 | `GLOW × √moveAt(t).zoom`, the lens's zoom as the head's size | T3.3 | `glowZoom(t)`: the head projected, its px per unit against the station's | `C28` | gone — `grep -c "function glowZoom" film/layers/beam.html` = 1 |

### What left with the bench

The bench is where the act was read; the exits above are the reads that outlived their day. On
2026-11-29 the day's copies, dumps and drafts went, 80 items and 91.2 MB: `s05/live/film` and
`s05/sweep/film` with `sweep/lib` — the stale mirror [the node pages](../../../reference/nodes/stage3/README.md) names — the 95
frame dumps in `s05/rendered/all`, the 17 debug masks and quads in `s05/debug`, the seven
`shots*` working stills, `world.bak.html`, `s05/slot5-new.md` and `renders-draft.md`, the sealed
probe set, and the `s4_*`, `s5_*` and `aes*` scripts and stills at `work/`'s root.

What stays is what a run is proved by: the readers and rigs (`s05/analyze.py`, `sweep.mjs`,
`plate.py`, `camera-head.js`, the `sweep/*.mjs` the log and `camera.md` cite), the six settled
stills and their strip in `s05/final/`, `sweep-final.txt`, and [`work/re-board/`](../../../work/re-board/),
whose `ref/f00xxx.png` frames [`../snapshots/extent_ref.py`](../snapshots/extent_ref.py) reads
and whose tables and reports `camera.md` and the log cite.

### The S3b bench

The second period's twelve lens notes (in the period's `notes` folder) and its harvest sheet, read
out before the gate. Each candidate settled to built (`C38`–`C45`), recorded in
[the node pages](../../../reference/nodes/stage3/README.md) · Open debts, or refused; the notes were scratch for the pile, not
the film, and leave with the period. The harvest sheet was deleted last.

| Bench file | Lens | Settled to |
|---|---|---|
| `harvest.md` | The twelve lenses' index, conflicts and zero-risk constants | The record above; removed last |
| `alexnet-print.md` | The print: cells, ink, tone, dot area, settle, comb, rim | Built: `C38` (ink as area), `C39` (comb light); debt: the head light on the print |
| `alexnet-column.md` | Echo decks, slices, strands, readout, bars, label, spark | Deck slice draft withdrawn in `e3ce516` (the outline moved); the rest recorded |
| `alphago-board.md` | Slab, lattice plane, ring, contact patch, tilt-out | Built: `C40` (lattice), `C41` (ring line), `C43` (patch) |
| `alphago-stones.md` | Position, drops, hang, seat, crown/skirt | Built: `C42` (hang step), `C43` (seat ellipse) |
| `audio.md` | Orchestra sections and event-map lines for the two slots | `C46`; debt: the tick is scored but not on the render audio path |
| `beam-wake.md` | Parks and aim, glow depth, wake, eight rings | The rings' head-depth draft reverted, debt; the wake stands from `C27` |
| `camera-motion.md` | Keys, holds, derivatives, the one roll, the rise | Built: `C45` (hold stillness by key) |
| `evidence-line.md` | Six residuals and band edges, closed or re-priced | `C37`; the roundness gap recorded as a DIVERGE |
| `field-particles.md` | Star field, air ranks, instanced-field law, dust clamp | Debt: the air's near band into the depth pass, deferred |
| `hud-type.md` | Odometer, title, subtitle, bands, note, label size | Contrast ratios to the stage-8 debt; the ≈44 px label size recorded, not built |
| `post-depth.md` | Depth pass, blur bands, DOF, instants, exit smear, air | Built: `C44` (shutter tier cap); debt: the air near band deferred |
| `seams.md` | 3→4, 4→5, 5→6 gaps, rain, recoil, out beats | Debt: the RAIN table's s04 leave and s05 entry/rise rows, deferred |

## Standing

None. All three rows are `retired`: the film's tree carries no stand-in, no copy of the film and
no header story, and the bench's copies and dumps are gone. What is left under `work/stage3/` is
the instruments, six stills and one list; the S3b bench (thirteen files) left at this closeout, and
`work/re-board/` is the reference's own frames, not the film's. A row that
stood beside these would mean a task of this stage built something other than what it was opened to
write.

## The boundary

This sheet is answerable for the three tasks of this stage and for nothing else. Named here so
that no stand is left to be guessed at:

- `work/stage4/`, `work/evidence/`, `work/root/` and the `_*` and `s6_*` files at `work/`'s root
  are other stages' bench and the house's.
- `assets/audio/temp/track.wav` is stage 2's `E2` and stage 9 pays it; this stage plays against
  it and copies nothing into the tree — the copy in the stage's worktree stood ignored by Git
  while it stood, and went with the land.
- `film/systems/depth.js`, `camera.js`, `beam.js`, `wake.js`, `film/devices/alexnet.js`,
  `alexnet-picture.js` and `alphago.js` are the film's code: the plan's tasks own them, and a
  comment was the only part of them this sheet could schedule — the two it held are now cut.
- [`../snapshots/`](../snapshots/) holds this stage's stills and `extent_ref.py`, its instrument:
  the stills are the record's, and the two the check reads (`C28-glow.jpg`,
  `C29-macro-copy-off.jpg`) are cited by the log.
- `stages/stage2/`'s `C118`–`C128` are the classes this sheet applies; it cites them and copies
  neither their rows nor their exits.

## The check

Rule `X` of [`../../../tools/stage_check.py`](../../../tools/stage_check.py) runs on this file
whenever the records are checked. It asks: one `E` row for each task the plan carries and none
for a task it has not; every `C` named in a row a row of [`choices.md`](choices.md) and an `R` whose
*Answers* names it, a row of [`rationale.md`](rationale.md); a state of `retired`, `none` or `standing`, with a `standing` row naming the
stage that pays it and a line of that stage's plan; and a check on every row that is not
`none`. The commands above are written from the repository's root and read there; before the land they
were run in the stage's worktree, where the two comments and `drawTrail` stood only until the
merge took them out.
