# Stage 6 · Constraints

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
| stage0/K2 | Every frame is computed from its time alone | The seek test, across the seam |
| stage0/K3 | Every layer reads one timing table | A change to one row moves every layer's frames |
| stage0/K5 | Nothing captured from the reference is used | The grep of the row, run on this stage's folder |
| stage1/K7 | Every node built is a row of the node table | Each marker on the curve is a node's |
| stage1/K8 | Every time a layer reads is the output of the clock | The table is the generator's output, and no layer carries a duration of its own |
| stage2/K8 | Until stage 9 the temp track is the only sound | The audio elements of `index.html` are the temp track's, and no others |
| stage1/K10 | The look is `frame.md` | The gate sets the frame's stills beside `frame.md` |
| stage2/K3 | One function writes the camera's transform | A search of this stage's code for another writer is empty |
| stage2/K5 | The beam's head is a projected point of the 3D scene, and the beam does not leave the frame between scenes | A strip across the rewind and across the credit |
| stage2/K6 | The HUD's fields never receive a transform, and the HUD is never smeared, but for the odometer's reels | The search of the tweens, run on this stage's code |
| stage2/K13 | The handoff from line to curve is proven on stand-in content | The reveal builds on that probe |
| stage3/K11 | Inside a node the camera's zoom changes by at most ×1.4 and each travel is written in the node's line, unless the design gives it more. The design gives the reveal and the dive more, and says how much | The zoom term of the camera's state beside what the design gives, and the node's line |
| stage5/K9 | The days' mechanisms are used, and none is rebuilt: the fly-through camera, the exposure on one object, the dive | No task of the plan rebuilds one |
| stage5/K10 | The voxel world is one system, and the frame uses it and builds none | No task of the plan builds terrain |
| K1 | The opening shot — the loop's landing — is built here, with the travel that lands in it, and in no stage before | A search of the plans of stages 2 to 5 for the opening finds none but a reference to this stage |
| K2 | One camera path crosses the seam: the last frames and the first are poses of one function of time | The path's function is one, and it is read on both sides of the seam |
| K3 | The last frame continues into the first in position and in speed | The last four frames against the first four differ by no more than the opening's own neighbouring pairs, measured as `stars.csv` measures the reference's |
| K4 | The HUD is on neither side of the seam | The ink of the three fields is zero on the frames on both sides |
| K5 | At the handoff the line's place, angle and glow are continuous | The frame before and the frame after it, set beside each other: the line differs by no more than the motion between neighbouring frames |
| K6 | Every place the head parked can be found on the curve: a marker to a node, at the node's place | The reveal's still beside the table of the nodes' places |
| K7 | The curve is held still for about two seconds, with nothing moving | Consecutive frames in the hold differ by less than the reference's own still hold in mean luma |
| K8 | The credit is ours: our line, and a name for what made the film that is true of us | The credit's strings appear in no file under `reference/` |
| K9 | What hangs under the island is the design's answer, written in the opening's block of `STORYBOARD.md` | The block names it |
| K13 | Each slot's set stands from its first frame: the world, the void with its odometer and head, the label, the curve, the island again are present at arrival, not faded in after | A still at the slot's arrival frame set beside [`space.md`](../../../reference/nodes/stage6/README.md)'s row |
| K14 | The camera holds while the device works: in each hold the device, the head or the type moves and the frame centre holds still; the real travel is the node's named move only | Consecutive hold frames differ under the grammar's hold band |
| K15 | One named move per slot, inside the grammar's band; roll appears only where the reference row names it | Each [`camera.md`](../../../reference/nodes/stage6/README.md) slot row names one move; the transform's roll term is zero outside the named rows |
| K16 | No cut between the five slots: each leave is the grammar's transition kind, within the `change.clear → change.arrive` interval; the loop lands on one path, not a cut back to frame 0 | A strip across each slot boundary |
| K17 | The anchors hold: the HUD fields never receive a transform; the head parks on a point of the set and re-aims in 0.2–0.5 s, leaving and returning by an edge; the head's leave is the warp's rush from the seam — off the top from f2539, `visible` off from `HUD_EXIT.f1` (f2549), gone before the reference loses it at 85.7 s | The HUD probe; the head run beside the park table |
| K18 | Exact-frame evidence first: no camera row is admitted until its ledger row cites arrival, hold and departure frames; an unreadable frame is `unresolved` and the slot's camera stays open | The [`evidence.md`](../../../reference/nodes/stage6/README.md) ledger row is complete before the slot's choices row is confirmed |
| K19 | The plan reads the pages: [`plan.md`](plan.md) carries a *Design pages* table naming each explanatory page, what it explains, the task IDs that read it and the `C`/`K` rows that admit and bind it; the plan cites the pages and restates no value the page owns | A page reachable from no plan line is an orphan; a plan line that restates a page's value is a change to this row; `python tools/docs_links.py` resolves the plan's page links and the page's plan links with no unresolved link on either side |
| K20 | Every explanatory page cites its owner: each section of [`space.md`](../../../reference/nodes/stage6/README.md), [`camera.md`](../../../reference/nodes/stage6/README.md), [`evidence.md`](../../../reference/nodes/stage6/README.md) and [`aesthetic.md`](aesthetic.md) names the plan task IDs, the `C` row that decides it, the `K` row it answers and the rationale row; a value a page cannot trace to a row is not its value but a debt, written as one with its payer | Spot-check: pick a numbered value in `space.md`, `camera.md` or `evidence.md`, follow its `C` and `K` citations, and the row that set it is found; a value with no row behind it is a change to this row |
| K21 | Each *The path curve* block carries the rig's items — frame, station point and `s`, poses, rule, d(t)/v(t)/a(t), κ_c and the dolly term, length (track arc plus dolly), screen projection, smooth/broken, the measured–computed–designed label, the set's affordance and the reciprocal links; a 3-D reference path is never claimed; every figure carries its label; a designed move the module cannot pose is a debt with a payer; a change to the rig changes the blocks | Spot-check a block against the item list; an unlabelled number, a claimed reference depth reading, or a designed move carried without a debt row is a change to this row |

## Hands on

_Drafted with the design; confirmed, corrected or added to as the stage closes._

| ID | Constraint | Check |
|---|---|---|
| K10 | The film runs from its first frame to its last and back: the seam is measured on frames kept under `runtime/` | The log names the frames and the measure |
| K11 | The curve is an object of the 3D scene, at the film's own path — `film/systems/curve.js`, T4.1, corrected by [`choices.md`](choices.md) · C23 — and no later pass moves a point of it | A commit of a later stage that touches the path is a change to this row |
| K12 | The look of this act's five slots is read from [`aesthetic.md`](aesthetic.md), section by slot: a build that sets an object, a material, a camera number or a copy that the page does not name is a row of [`choices.md`](choices.md) | The still of each slot's hold, set beside the page's *The look* at the gate |
