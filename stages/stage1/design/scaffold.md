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
| E12 | T12 | None of its own — the reading produces findings, not scaffolding; a comment that retells a record is the file owner's `E` row under `K21`, first at `stage2/E15` | — (`stage2/E15` is its first application outside this sheet) | `C87`, `C86` | `R110` | none | — |

## Standing

No row stands. This stage's tasks built the record, and the record stays; the reading's findings
leave as debts or as the paying stage's `E` rows, not as this stage's scaffolding. A row that
would stand here would mean a task of this stage built something other than what it was opened to
write.
