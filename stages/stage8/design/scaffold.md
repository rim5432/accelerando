# Stage 8 · Scaffold — the exit ledger

This stage applies the standard in [`stage1`](../stage1/design/scaffold.md) · `C87`, taken here at
`C8`. An `E` row is one exit contract: identity and place, the exit (who pays and when), state, and
one check; evidence, tools and the film's code that must not be swept are named in the row. One
`E<n>` answers one `T<n>`. The state is the scaffolding's, not the task's. The **Reason** cell is
`—` because this stage's rationale is the earlier `C`-keyed form: `C8` is answered there and no `R`
row is owed.

## The exits

| E | Answers | Scaffold — identity, place, and what stays | Exits at | Decision | Reason | State | Check |
|---|---|---|---|---|---|---|---|
| E1 | T1 | None — the audit's list is the pass's own record and its strips are evidence; the tweens it reads are the film's code, and no stand-in is cut. | — | `C8` | — | none | — |
| E2 | T2 | None — the moves kept are written in their nodes' plans and the film's camera code; a strip is evidence. | — | `C8` | — | none | — |
| E3 | T3 | None — the devices are the film; the sheets and strips that judge them are evidence. | — | `C8` | — | none | — |
| E4 | T4 | None — the copy and the type are the film's HUD and `frame.md`; a strip is evidence. | — | `C8` | — | none | — |
| E5 | T5 | None — the one still per node is evidence under `runtime/`, not scaffolding; the families are `frame.md`'s. | — | `C8` | — | none | — |
| E6 | T6 | None at design — the lens trials, if a pass keeps any while the law is chosen, are booked with the row that opens them, under `work/stage8/` (`E15`). Kept: the two stills that set the transfer. | — | `C8` | — | none | — |
| E7 | T7 | None — the sampled edges are the shutter's code; the measured pair is evidence. | — | `C8` | — | none | — |
| E8 | T8 | None — key, shadow and occlusion are the film's materials; the stills that read them are evidence. | — | `C8` | — | none | — |
| E9 | T9 | None — the terminator, the gloss and the rim are the film's materials; the flat fills it removes are the film's code. | — | `C8` | — | none | — |
| E10 | T10 | None — `line()` is the film's system, and the widest and thinnest line are named in `frame.md`; no trial tree stays. | — | `C8` | — | none | — |
| E11 | T11 | None — a glow that lights is the film's materials; the count before and after is a log row. | — | `C8` | — | none | — |
| E12 | T12 | None — the gather is the film's post code; its taps are measured, not staged. | — | `C8` | — | none | — |
| E13 | T13 | None — a delta is a row of `choices.md` or a change in the film, not a temporary. | — | `C8` | — | none | — |
| E14 | T14 | None — the cost's seconds per frame are a row in the log; the runs' bench is `work/stage8/`, which is `E15`'s. | — | `C8` | — | none | — |
| E15 | T15 | **Bench** — `work/stage8/`, the stage's one shelf: the audits, strips, stills and cost runs of every pass, and any trial a pass keeps while its law is chosen. Kept: the T5.1 sheet and the hand-off filed under `runtime/`. | `stage8/T15.1`, the hand-off that files the sheet and clears the shelf | `C8` | — | standing — stage 8 pays at T15.1 | `test -d work/stage8` |
| E16 | T16 | None — a device's surface is the film's material, and the stills that read it are evidence; a trial a pass keeps while a surface is chosen is booked under the stage's shelf (`E15`). | — | `C15` | — | none | — |

## Reading the ledger

`E1`–`E14` and `E16` name what stays and build no scaffolding of their own; `E15` books the stage's shelf, the
one place `work/` admits for this stage, and names the hand-off that empties it. A pass that keeps a
trial it did not book here amends its row before the trial leaves, not after.
