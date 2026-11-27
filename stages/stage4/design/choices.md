# Stage 4 · Choices

One row per decision, in order, newest last:

- a *choice*;
- a *change* to a constraint, naming its ID — a later stage writes an earlier stage's as
  `stage0/K3`;
- a *debt*: what the stage leaves undone, and the stage that pays it;
- a *system* row: a change to [`roadmap.md`](../../roadmap.md) made while this stage was open.

Why each was taken is in [`rationale.md`](rationale.md), under the same ID.

The rows below were taken in writing the stage's design, before it opened, with the reference's
nodes standing in for ours. Each is confirmed, changed or dropped when the stage opens, and a
change is a row of its own.

Corrected on 2026-11-26, after the audit of the designs, at the person's ask; each correction
is a row in [`stage0/design/choices.md`](../../stage0/design/choices.md) · C17–C26.

| ID | Date | Kind | The question | What was on the table | Taken | Changes |
|---|---|---|---|---|---|---|
| C1 | 2026-11-26 | choice | How many batches the act is made in, as the reference stands in for it | One to a node; three — the structures that rise, the interface and the inside, the drawn structures | Three: a batch ends where the stack changes | [`plan.md`](plan.md) · *The reference's act* |
| C2 | 2026-11-26 | choice | What the head probe is | Nothing before the first batch; the treadmill inside the ring; ink laid while the camera moves; both | Both | [`plan.md`](plan.md) · T1 |
| C3 | 2026-11-26 | choice | Where the ink lives | A line of the 2D layer, following the head; a line of the 3D scene, revealed by arc length | A line of the 3D scene: it stays on the object while the camera moves | `constraints.md` · K7 |
| C4 | 2026-11-26 | choice | How the inside of a device is made | A camera that orbits inside it; a treadmill of instances, with a camera that does not move | The treadmill: the opening at the centre stands still, which is what says *inside* | [`plan.md`](plan.md) · T1.1 |
| C5 | 2026-11-26 | choice | When the act's tasks are cut | Now, from the reference's nodes; when the stage opens, from the design's node table | When the stage opens. The nodes here are the reference's, for illustration | [`plan.md`](plan.md) · *Tasks* |
| C6 | 2026-11-27 | system | Whether this stage has a page for its look | The five records only, the look folded into `rationale.md`; or a sixth document, `design/aesthetic.md`, that is a design page and not a record | **The sixth, as a design page.** The five records still carry consistency; the page reads the five built nodes' look and expression and decides nothing. Stage 2's `aesthetic.md` is the node-brief precedent; the plan's top pointer names it, and `K11` binds its use | [`plan.md`](plan.md) · top pointer; [`aesthetic.md`](aesthetic.md); [`constraints.md`](constraints.md) · K11; [`../../roadmap.md`](../../roadmap.md) · the look page; [`../../stage2/design/aesthetic.md`](../../stage2/design/aesthetic.md) |
| C7 | 2026-11-27 | system | Whether the act's five stations have their own set page | The set descriptions folded into `aesthetic.md`; or a `design/space.md`, a design page carrying each station's geometry, extent, depth band, support, light and affordance | **The set page.** `space.md` holds every station dimension so no other page repeats one (stage 1 · K15); it cites the stage 1 grammar and decides no move | [`space.md`](space.md); [`plan.md`](plan.md) · *Staging and camera*; [`constraints.md`](constraints.md) · K12; [`../../roadmap.md`](../../roadmap.md) · the five design pages |
| C8 | 2026-11-27 | system | Whether the act's five slots have their own camera page | The moves folded into `aesthetic.md` and the plan; or a `design/camera.md`, a design page carrying each slot's shot list, states, measured reference row, anchors and transition out | **The camera page.** `camera.md` holds every camera magnitude; it is written after its slot's evidence row (K17) and cites the stage 1 move grammar | [`camera.md`](camera.md); [`plan.md`](plan.md) · *Staging and camera*; [`constraints.md`](constraints.md) · K13, K14, K16; [`../../roadmap.md`](../../roadmap.md) · the five design pages |
| C9 | 2026-11-27 | system | Whether the act's correspondence has its own ledger | The proof folded into the camera page; or a `design/evidence.md`, an eleven-column ledger row per slot: frames, times, still, set observed, measured row, RE source, our side, difference, status | **The ledger.** `evidence.md` is the only page that claims correspondence; it decides nothing, and a short row admits no camera row (K17) | [`evidence.md`](evidence.md); [`constraints.md`](constraints.md) · K17; [`../../roadmap.md`](../../roadmap.md) · the five design pages |
| C10 | 2026-11-27 | choice | Which set family and move slot 6, Transformer, pairs with | A flat station held frontally; a Volume shell risen past and looked down on | **Volume, the film's only shell.** The lattice dome is a body with depth; the affordance is a rise past it and a look down, with a near-hold while the shell weaves | [`space.md`](space.md) · Slot 6; [`camera.md`](camera.md) · Slot 6; [`evidence.md`](evidence.md) · Slot 6 |
| C11 | 2026-11-27 | choice | Which set family and move slot 7, GPT-3, pairs with, given the capture cannot separate camera ride from column rise | A camera that climbs the shaft; a held camera with the column rising past it | **Volume, the film's only still volume.** The camera holds; the content streams upward. The capture's ambiguity is recorded in the ledger, not resolved by a travel | [`space.md`](space.md) · Slot 7; [`camera.md`](camera.md) · Slot 7; [`evidence.md`](evidence.md) · Slot 7 |
| C12 | 2026-11-27 | choice | Which set family and move slot 8, ChatGPT, pairs with | A volume turned to face the camera; a Flat station held frontally with the settled push | **Flat station.** The panel is one plane in the station band; the hold carries the settled push, and the panel drops out the bottom at the leave | [`space.md`](space.md) · Slot 8; [`camera.md`](camera.md) · Slot 8; [`evidence.md`](evidence.md) · Slot 8 |
| C13 | 2026-11-27 | choice | Which set family and move slot 9, Aurora, pairs with | A camera that orbits the ring; an Interior held locked, the racks streaming outward as a treadmill | **Interior, the film's first enclosed space.** The camera holds inside; the wall is the only moving surface. The treadmill stays *inferred*, defended from the fit's low inlier count and the fixed opening | [`space.md`](space.md) · Slot 9; [`camera.md`](camera.md) · Slot 9; [`evidence.md`](evidence.md) · Slot 9 |
| C14 | 2026-11-27 | choice | Which set family and move slot 10, AlphaFold, pairs with | A pull-back to show the bundle whole; a Volume near-hold while the chain folds, then a release and glide | **Volume, tube chain.** The near-hold reads the self-fold; only after it does the release carry the bundle out to the join | [`space.md`](space.md) · Slot 10; [`camera.md`](camera.md) · Slot 10; [`evidence.md`](evidence.md) · Slot 10 |
