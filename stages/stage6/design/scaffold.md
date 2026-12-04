# Stage 6 · Scaffold — what each task built that must not survive it

A basic document, peer to [`plan.md`](plan.md), piloted at `stage2/C117` and taken here at
`C46`. The plan carries what each task builds; this sheet carries what of that process must leave,
the step that removes it, and the state of its removal. One `E<n>` answers one `T<n>`.

It decides nothing and binds nothing. Every row's judgment is a `C` row and its reason an
`R` row; the row carries the schedule, not the argument. Read from the plan's header, checked by
`tools/stage_check.py` rule X.

**What is scaffolding.** A stand-in, placeholder, trial, copy, bench file or fixture: the
working product of a task's run that is not the film and is not evidence. A probe is evidence and
stays; what it holds stays with it. A tool that takes a run stays. A device the film performs
stays. An output a log row cites stays.

## The exits

| E | Answers | The scaffolding, and where it was built | Exits at | Decision | Reason | State | Check |
|---|---|---|---|---|---|---|---|
| E1 | T1 | The opening probe's render cache — `stages/stage6/probes/s00/.hyperframes/` (48 files, 10.0 MB), build output under a stage folder (`K22`). The probe itself, its island copy and its pose/seam modules are evidence and stay. | — | C46 | — | retired — cleared 2026-12-05 | `test ! -d stages/stage6/probes/s00/.hyperframes` |
| E2 | T2 | The rewind probe's render cache — `stages/stage6/probes/s01/.hyperframes/` (68 files, 11.2 MB), and its empty `renders/` directory; both build output under a stage folder (`K22`). The probe and its modules stay. | — | C46 | — | retired — cleared 2026-12-05 | `test ! -d stages/stage6/probes/s01/.hyperframes && test ! -d stages/stage6/probes/s01/renders` |
| E3 | T3 | The mount worktree `stages/stage6/films/wt1/` (branch `stage/6`) that built the credit and the reveal, and the credit probe's render cache `stages/stage6/probes/s19/.hyperframes/` (87 files, 15.7 MB). The `_frame-line` readers are tools and stay; the clips on the shelf are evidence. | — | C46 | — | retired — worktree removed at land `adf10f1`; cache cleared 2026-12-05 | `test ! -d stages/stage6/films/wt1 && test ! -d stages/stage6/probes/s19/.hyperframes` |
| E4 | T4 | The reveal probe's render cache — `stages/stage6/probes/s20/.hyperframes/` (41 files, 2.9 MB). `film/devices/curve-axis.js` is the film's own device, not scaffolding. | — | C46 | — | retired — cleared 2026-12-05 | `test ! -d stages/stage6/probes/s20/.hyperframes` |
| E5 | T5 | The loop probe's render cache — `stages/stage6/probes/s21/.hyperframes/` (20 files, 3.3 MB). The probe and its pose/seam modules stay. | — | C46 | — | retired — cleared 2026-12-05 | `test ! -d stages/stage6/probes/s21/.hyperframes` |
| E6 | T6 | None in the tree. The hand-off is a reading of the five windows and their seam; the probes are evidence, the `_frame-line` readers are tools, and the landed credit/reveal are the film. | — | C46 | — | none | — |
