# Stage 6 · Scaffold — the exit ledger

This stage applies the standard in [`stage1`](../stage1/design/scaffold.md) · `C87`, taken here at
`C46`. An `E` row is one exit contract: identity and place, the exit (who pays and when), state,
and one check; evidence, tools and the film's code that must not be swept are named in the row.
One `E<n>` answers one `T<n>`. The state is the scaffolding's, not the task's. The **Reason** cell
is `—` because this stage's rationale is the earlier `C`-keyed form: `C46` is answered there and no
`R` row is owed.

## The exits

| E | Answers | Scaffold — identity, place, and what stays | Exits at | Decision | Reason | State | Check |
|---|---|---|---|---|---|---|---|
| E1 | T1 | **Render cache** — `stages/stage6/probes/s00/.hyperframes/` (48 files, 10.0 MB), build output under a stage folder (`K22`). Kept: the opening probe, its island copy and its pose/seam modules are evidence. | Cleared 2026-12-05 | `C46` | — | retired | `test ! -d stages/stage6/probes/s00/.hyperframes` |
| E2 | T2 | **Render cache** — `stages/stage6/probes/s01/.hyperframes/` (68 files, 11.2 MB) and its empty `renders/` directory, both build output under a stage folder (`K22`). Kept: the rewind probe and its modules. | Cleared 2026-12-05 | `C46` | — | retired | `test ! -d stages/stage6/probes/s01/.hyperframes && test ! -d stages/stage6/probes/s01/renders` |
| E3 | T3 | **Worktree and cache** — the mount worktree `stages/stage6/films/wt1/` (branch `stage/6`) that built the credit and the reveal, and the credit probe's cache `stages/stage6/probes/s19/.hyperframes/` (87 files, 15.7 MB). Kept: the `_frame-line` readers are tools; the shelf's clips are evidence. | Worktree removed at land `adf10f1`; cache cleared 2026-12-05 | `C46` | — | retired | `test ! -d stages/stage6/films/wt1 && test ! -d stages/stage6/probes/s19/.hyperframes` |
| E4 | T4 | **Render cache** — `stages/stage6/probes/s20/.hyperframes/` (41 files, 2.9 MB). Kept: `film/devices/curve-axis.js` is the film's own device. | Cleared 2026-12-05 | `C46` | — | retired | `test ! -d stages/stage6/probes/s20/.hyperframes` |
| E5 | T5 | **Render cache** — `stages/stage6/probes/s21/.hyperframes/` (20 files, 3.3 MB). Kept: the loop probe and its pose/seam modules are evidence. | Cleared 2026-12-05 | `C46` | — | retired | `test ! -d stages/stage6/probes/s21/.hyperframes` |
| E6 | T6 | None — the hand-off is a reading of the five windows and their seam; the probes are evidence, the `_frame-line` readers are tools, and the landed credit/reveal are the film. | — | `C46` | — | none | — |

## Reading the ledger

`E1`–`E5` retired when the build output left the stage folders; the probes, their copies and the
readers stay. `E6` has no scaffolding of its own. The stage folder carries no build output today.
