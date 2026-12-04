# Stage 1 · Scaffold — the exit ledger

This stage carries the standard (`C87`). An `E` row is one **exit contract**: one scaffolding
thing, or a task's group of scaffolding that shares one state. It fixes each object's identity and
place, every exit (who pays and at which line), the row's state, and one check; evidence, tools and
the film's code that must not be swept are named in the row. A group whose parts do not share one
state splits into `E<n>.<k>`. It is not a cleanup list: a row that only says "delete this" is
incomplete.

One `E<n>` answers one `T<n>`. A task with a second contract carries it as `E<n>.<k>` (`k ≥ 2`).
`none` means the task built no scaffolding. `standing` names the stage that pays and the payer's
line while its plan is open. **The state is the scaffolding's, not the task's:** a task may be open
with its scaffold retired, or closed with a debt standing.

**Kinds.** A *stand-in* — geometry, numbers, a face or a comment that stands in the film's tree or
code for the real thing; a *placeholder* — a bed, a clip or a copy the real thing replaces; a
*trial* — a pattern, a variant or an effect built and not kept; a *copy* — a second copy of the
film's files, a tree or a loose module; a *bench file* — the working product of a run, which leaves
with the period that run ends; a *fixture* — a control or a span built to prove a test. A comment
that retells a record is a stand-in of the record (`C86`, `stage2/C128`).

**Not scaffolding.** A record this stage writes — a page, a table, a plan, a gate package. A probe
is evidence and stays (`C123`), and what it holds stays with it. A tool that takes a run is the
proof of the means. A device the film performs is the film. An output a log row cites stays. A
finding is not scaffolding: it is a debt or an `E` row in the stage that owns the file.

## The exits

| E | Answers | Scaffold — identity, place, and what stays | Exits at | Decision | Reason | State | Check |
|---|---|---|---|---|---|---|---|
| E1 | T1 | None — the acts, the node table and the claims are the record. | — | `C87` | `R110` | none | — |
| E2 | T2 | None — the clock, the curve and the windows are the record; the probe's numbers are stage 0's evidence. | — | `C87` | `R110` | none | — |
| E3 | T3 | **Copy / relocation** — the stage-local grammar pages `design/space.md` and `design/camera.md`; their text stands once in [`reference/grammar/`](../../../reference/grammar/README.md), and no stage copy remains. | `7473387`, 2026-12-02 | `C87`, `C60`, `C61` | `R110`, `R74`, `R75` | retired | `test ! -e stages/stage1/design/space.md && test ! -e stages/stage1/design/camera.md && test -f reference/grammar/space.md && test -f reference/grammar/camera.md` |
| E4 | T4 | None — the look is the record; its values live in the page, not in a stand-in tree. | — | `C87` | `R110` | none | — |
| E5 | T5 | None — the sound is decided here; the temp bed is stage 2's and stage 9 pays it (`stage1/C41`). | — | `C87` | `R110` | none | — |
| E6 | T6 | None — the credit is the record. | — | `C87` | `R110` | none | — |
| E7 | T7 | None — the build order is the record. | — | `C87` | `R110` | none | — |
| E8 | T8 | None — the six carried questions are the record; an answer left open is a debt, not scaffolding. | — | `C87` | `R110` | none | — |
| E9 | T9 | None — `BRIEF.md`, `STORYBOARD.md` and `frame.md` are the record. | — | `C87` | `R110` | none | — |
| E10 | T10 | None — the roadmap's table and stages 2–6's plans are the record. | — | `C87` | `R110` | none | — |
| E11 | T11 | None — the gate package is the record; there is no separate sign-off to remove. | — | `C87` | `R110` | none | — |
| E12 | T12 | None in this stage — the comment stand-ins are booked where their files are: `stage2/E15`, `stage3/E1` and `E3`, `stage4/E2`–`E6`, `stage5/E10`. This row is a pointer, not a second state source. | — | `C87`, `C86` | `R110` | none | — |

## Reading the ledger

`retired` rows prove absence with their check; `standing` rows prove presence and name the payer
that removes it; `none` rows have no check. The checks run from the repository root. The standard's
own application is this sheet; the later stages apply it without restating the kinds.
