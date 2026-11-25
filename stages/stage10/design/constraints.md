# Stage 10 · Constraints

*In force* is what this stage builds under. *Hands on* is what the stages after it build on,
written as the stage closes. A row is a command and a path, with the way it is checked. Why
each row holds is in [`rationale.md`](rationale.md), under the same ID.

A row is changed as [`roadmap.md`](../../roadmap.md) says: corrected here, and recorded in
[`choices.md`](choices.md) as a *change* that names it.

The film's definition — the spine, the target format, and that nothing captured from the
reference ships — is in [`AGENTS.md`](../../../AGENTS.md) and is not repeated here.

## In force while the stage is built

The rows the stages before handed on are cited as `stage0/K1`; the rest are this stage's own.

| ID | Constraint | Check |
|---|---|---|
| stage0/K1 | The film is the target format: 1080 × 1920, 30 fps, 91.3 s | On the rendered file |
| stage0/K2 | Every frame is computed from its time alone | The seek test, over the whole film |
| stage0/K5 | Nothing captured from the reference is used | The grep of the row, run over the whole film |
| stage7/K6 | The film reads as one take | The list under `stage7/runtime/`, taken again on the render |
| stage8/K6 | The film was made ready to lock before its sound was placed: the notes answered, each delta closed or recorded as deliberate | Each note and each delta, with its commit or its row, on the render |
| stage9/K6 | The film has its sound, and the table of offsets stands beside the timing table | Each offset measured again on the render |
| K1 | Nothing in the film changes | The stage's commits change no file of the film |
| K2 | Each of the six properties of the spine has a row of evidence in the log | Six rows, each naming frames and an instrument |
| K3 | Every difference from the reference is classified before it is reported | The comparison's list has no unclassified line |
| K4 | QC is run on the rendered file, and not on a preview | The format, the offsets and the seam are each read off it |
| K5 | The film is published or shared only if the person asks | No publish or share command in the log without their ask |

## Hands on

_Drafted with the design; confirmed, corrected or added to as the stage closes._

| ID | Constraint | Check |
|---|---|---|
| K6 | The film is delivered, and every debt names the stage that pays it or is paid | The delivered file is named in the log, and `choices.md` has no debt without a stage |
