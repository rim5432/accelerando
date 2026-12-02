# Stage 1 · Constraints

*In force* is what this stage builds under. *Hands on* is what the stages after it build on,
written as the stage closes. A row is a command and a path, with the way it is checked. Why
each row holds is in [`rationale.md`](rationale.md), under the same ID.

A row is changed as [`roadmap.md`](../../roadmap.md) says: corrected here, and recorded in
[`choices.md`](choices.md) as a *change* that names it.

The film's definition — the spine, the target format, and that nothing captured from the
reference ships — is in [`AGENTS.md`](../../../AGENTS.md) and is not repeated here.

## In force while the stage is built

The rows the stage before handed on are cited as `stage0/K1`; the rest are this stage's own.

| ID | Constraint | Check |
|---|---|---|
| stage0/K1 | The film is the target format: 1080 × 1920, 30 fps, 91.3 s | The windows the design shows add up to 91.3 s |
| stage0/K5 | Nothing captured from the reference is used. Our copy, our credit and our claims are ours, and a string of the reference's is quoted only as the reference's | A search of the design files for the reference's strings finds each one marked as the reference's |
| K1 | Every window of our film is generated. The node table carries dates and no durations: each window is the output of the clock — the curve, the speed law and the grid — and of nothing else | A search of the node table for a duration column is empty; the clock, worked by hand on three nodes, gives the windows the storyboard shows |
| K2 | Every node answers its four questions in writing: what it claims; what verb its device performs; why the camera looks as it does; how it joins its neighbours | The node's block in `STORYBOARD.md` has the four fields filled |
| K3 | Each node is first written as the original's design, then marked kept, changed or replaced | The node's block carries one of the three marks |
| K4 | No decision rests on an open question of the reference or on a capability stage 0 did not prove | Each row of `choices.md` names its evidence: a file under `reference/` that is not its open questions, or a row of stage 0's log. Where there is neither, the row says *match later* or *depart now* |
| K5 | Every departure from the reference is written where a verifier will look: the node's block, the brief, or `choices.md` | [`rebuild-verify.md`](../../../agents/guides/rebuild-verify.md), step 2, finds each one |
| K6 | The design writes no code and mounts nothing in `index.html` | The stage's commits touch none of `index.html`, `compositions/`, `assets/` or a stage's features |
| K12 | Every date, number and claim of our copy — the HUD's and the world's — names a source that was opened. The reference is not a source: its last six scenes date from 2026, and what they say is checked again | The node table's source column is full; a row whose source was not opened is not built |

## Hands on

_Confirmed with the design on 2026-11-26, at the open; corrected as the stage closes._

| ID | Constraint | Check |
|---|---|---|
| K7 | Every node a stage builds is a row of the node table: `BRIEF.md` and `STORYBOARD.md`, at the root | A node built that is not a row is a change to this row |
| K8 | Every time a layer reads is the output of the clock, as the front matter of `STORYBOARD.md` specifies it | The table equals the generator's output when the generator is run again, and a search of the layers for a duration of their own is empty |
| K9 | The acts, their batches, the slice's two nodes and each stage's hardest move are as the table of [`roadmap.md`](../../roadmap.md) says — the table this stage rewrites | The plan of each stage after this one names a batch of that table, and no other |
| K10 | The look every composition reads is `frame.md`: the palette, light as meaning, one lighting model to a material family, and type as files that ship | At a gate, a composition that sets a colour, a light or a face not named there does not pass |
| K11 | Every sound event is a line of the event map in the front matter of `STORYBOARD.md`: the moment, and what it marks | A sound that has no line is not placed |
| K13 | Every node built carries the copy the node table gives it, and no figure appears on screen that the node's source does not state | The block's strings and the built frame's strings are the same strings; a figure not in the node's source is a change to this row |
| K14 | The look this stage routes is read from [`aesthetic.md`](aesthetic.md) — the constitution, the act sections (*The look*, *The expression*, *The turn*) and the 22-slot index. The page decides nothing: a build that sets an object, a material, a camera number or a copy the page does not name is a row of `choices.md` | The gate's stills are set beside the page's sections for each node; no object, material, camera or copy in a frame lacks its section |
| K15 | A set dimension lives in a stage's `space.md` and a camera magnitude in its `camera.md`, and nowhere else: `aesthetic.md` and `plan.md` carry neither, and the grammar's bands live only in this stage's [`space.md`](../../../reference/grammar/space.md) and [`camera.md`](../../../reference/grammar/camera.md) | A search of every `design/aesthetic.md` and `design/plan.md` for `px/s`, `%/s`, `°/s` and for a station's pixel extent is empty; a number in two pages is a change to this row |
| K16 | No node's camera is chosen before its `evidence.md` row is complete: arrival, hold and departure frames with their times, the still, the measured row, our side and the difference. A slot whose row lacks them admits no camera row and is marked unresolved | Each slot's ledger row carries eleven cells and three frame numbers; a `camera.md` slot whose ledger row is short is a change to this row, and `python tools/docs_links.py` runs over the ledger's citations |
| K17 | The plan is the entry to every explanatory page: a reproduction stage's [`plan.md`](plan.md) carries a *Design pages* table naming each page, what it explains, the task IDs that read it and the `C`/`K` rows that admit and bind it; and every page names back the plan's task IDs, the `C` rows that decide it, the `K` rows that bind it and the rationale row of each | A page reachable from no plan line is an orphan and fails; a plan line that restates a page's value is a change to `K15`; `python tools/docs_links.py` resolves the plan's page links and the page's plan links with no unresolved link on either side |
| K18 | Every explanatory page cites its owner: each section of `space.md`, `camera.md`, `evidence.md` and `aesthetic.md` names the `C` row that decides it and the `K` row it answers; a value a page cannot trace to a row is not its value but a debt, and is written as one with its payer | Spot-check: pick a numbered value in `space.md`, `camera.md` or `evidence.md`, follow its `C` and `K` citations, and the row that set it is found; a value with no row behind it is a change to this row |
| K19 | The camera's own path is a path and not a feeling: every reproduction stage's `camera.md` gives, per node, the station's point and its s, the poses at the start, the arrival and the hold with d(t), the roll, the curve's own curvature at the station, the path's length, the frames where a derivative breaks, and the screen reading; every figure is labelled computed from the model, measured on the capture, or designed, and a designed move the model cannot yet pose is a debt with a payer | Check: a slot whose *Camera path curve* block lacks one of the seven; a 3-D reference path claimed from a screen-only capture; an unlabelled number; or a designed move recorded as posed |
| K20 | The film's code is written by the stage that owns the file and read here for design and comment hygiene: file and module documentation at the top; comments only where they carry a why, a constraint, a pitfall or a non-obvious decision; one concern to a module; a shared helper or clock value has one owner; no dead code and no narration | Each stage's gate reads its `film/` files against [`plan.md`](plan.md) · *Code maintenance*; a finding is a debt row in the paying stage's [`choices.md`](choices.md), and this stage's commits touch no `film/` file (K6) |
| K21 | A comment that retells a stage's plan, rationale, aesthetic, a scene's story or a `C`/`K` chain is a *stand-in of the record*, not a comment: it owes an `E` row in the stage that owns the file, and exits at that stage's line. A comment that carries a local why, a constraint, a pitfall or a non-obvious decision stays | Each stage's `design/scaffold.md` carries an `E` row for the narration comments on its own `film/` files, with the exit and a check; a comment whose sentence reads unchanged in a stage page, or whose `C`/`K` citation carries a paragraph of the record, is a finding against this row; this stage's commits touch no `film/` file (K6) |
