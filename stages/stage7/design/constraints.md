# Stage 7 · Constraints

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
| stage0/K1 | `index.html` is the target format | A rendered second probes as 1080 × 1920 at 30 fps |
| stage0/K2 | Every frame is computed from its time alone | The seek test, over the whole film |
| stage0/K5 | Nothing captured from the reference is used | The grep of the row, run on this stage's folder |
| stage1/K8 | Every time a layer reads is the output of the clock | The table is the generator's output, and no layer carries a duration of its own |
| stage2/K8 | Until stage 9 the temp track is the only sound | The audio elements of `index.html` are the temp track's, and no others |
| stage2/K5 | The beam's head is a projected point of the 3D scene, and the beam does not leave the frame between scenes | A strip across every change of scene |
| stage2/K6 | The HUD's fields never receive a transform, and the HUD is never smeared, but for the odometer's reels | The search of the tweens, run over the whole film |
| stage2/K10 | The node change reads one row of the timing table, and plays its five steps from it | A change to a row's arrival pulse moves every step of its change |
| stage2/K11 | The HUD's three fields keep their places through every scene | The sheet of the nodes' holds, taken again over the whole film |
| stage3/K10 | The years play from their entry to their exit, each node joined to the one before it | Taken again over the whole film |
| stage4/K10 | The months play from their entry to their exit, each node joined to the one before it | Taken again over the whole film |
| stage5/K11 | The days play from their entry to their exit, each node joined to the one before it | Taken again over the whole film |
| stage6/K2 | One camera path crosses the seam | The path's function is one, and it is read on both sides |
| stage6/K10 | The loop's seam is measured on frames kept under `stage6/runtime/` | Those frames, looked at again with everything joined |
| K1 | Nothing new is built. A defect is fixed in what stands — the node's choreography, or the row of the timing table — and never by easing over it | Each fix names in the log the file or the row it changed, and the stage's commits add no feature |
| K2 | Every change of scene keeps its five steps | A strip to each change: each step at its time |
| K3 | Each arrival is on a pulse the design allows, and each title decodes on the offbeat before it | A clock table under `runtime/`, one row to a picture event against its pulse: each within half a frame |
| K4 | At every seam the picture arrives with a velocity and leaves with it, unless the design puts a hold there | The motion of our frames, measured as `camera.csv` measures the reference's: no seam where it falls to nothing between two scenes |
| K5 | The stage does not hunt by viewing: its list is the open records' own, and the only viewing is the person's, on the whole film delivered at quality | The log names the delivered render and the person's viewing; each list row cites the record that named it |

## Hands on

_Drafted with the design; confirmed, corrected or added to as the stage closes._

| ID | Constraint | Check |
|---|---|---|
| K6 | The film reads as one take from its first frame to the loop: no fade, wipe or dissolve; no beam that leaves; no HUD that moves; no seam at which the picture settles before the next scene begins | The list under `runtime/` is empty, and the person has found no cut |
