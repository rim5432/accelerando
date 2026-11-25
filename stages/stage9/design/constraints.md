# Stage 9 · Constraints

*In force* is what this stage builds under. *Hands on* is what the stages after it build on,
written as the stage closes. A row is a command and a path, with the way it is checked. Why
each row holds is in [`rationale.md`](rationale.md), under the same ID.

A row is changed as [`roadmap.md`](../../roadmap.md) says: corrected here, and recorded in
[`choices.md`](choices.md) as a *change* that names it.

The film's definition — the spine, the target format, and that nothing captured from the
reference ships — is in [`AGENTS.md`](../../../AGENTS.md) and is not repeated here.

## In force while the stage is built

The rows the stages before handed on are cited as `stage0/K5`; the rest are this stage's own.

| ID | Constraint | Check |
|---|---|---|
| stage0/K5 | Nothing captured from the reference is used. Not a stem, not a frame of its sound | The grep of the row, and a search of `assets/` for a file from under `reference/` |
| stage1/K11 | Every sound event is a line of the event map | Each sound placed cites its line |
| stage2/K8 | Until this stage, the temp track is the only sound | The audio elements of `index.html` are the temp track's until T3 of the plan |
| stage8/K6 | The picture is ready to lock | No picture of a composition changes after this row |
| K1 | The bed is one unbroken piece from the first frame to the final decay | The audio of the render has no gap before its last half second |
| K2 | Every boundary and every typed beat has one identifiable sound, placed within half a frame of its event | The table of offsets under `runtime/`: one row to an event, each within half a frame |
| K3 | The temp track is gone | A search of the compositions for its elements is empty |
| K4 | Every audio file under `assets/` has its origin recorded | Each file has its line in the ledger `/media-use` writes |
| K5 | The picture does not change while the sounds are placed. A fault that only hearing the film shows is changed once, as a row of `choices.md` naming the fault, and the offsets are taken again (`K6`); or it is left as a debt | The stage's commits touch no picture without a row naming the fault; after such a change the table of offsets is taken again |

## Hands on

_Drafted with the design; confirmed, corrected or added to as the stage closes._

| ID | Constraint | Check |
|---|---|---|
| K6 | The film has its sound. The table of offsets stands beside the timing table, and a later change to a time in the table is a change to it | A commit of a later stage that moves a time names the offsets table |
