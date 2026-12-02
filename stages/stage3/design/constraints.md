# Stage 3 · Constraints

*In force* is what this stage builds under. *Hands on* is what the stages after it build on,
written as the stage closes. A row is a command and a path, with the way it is checked. Why
each row holds is in [`rationale.md`](rationale.md), whose *Answers* cell names it.

A row is changed as [`roadmap.md`](../../roadmap.md) says: corrected here, and recorded in
[`choices.md`](choices.md) as a *change* that names it.

The film's definition — the spine, the target format, and that nothing captured from the
reference ships — is in [`AGENTS.md`](../../../AGENTS.md) and is not repeated here.

## In force while the stage is built

The rows the stages before handed on are cited as `stage0/K1`; the rest are this stage's own.

| ID | Constraint | Check |
|---|---|---|
| stage0/K1 | `index.html` is the target format | A rendered second probes as 1080 × 1920 at 30 fps |
| stage0/K2 | Every frame is computed from its time alone | The seek test, on the act's moves |
| stage0/K3 | Every layer reads one timing table | A change to one row moves every layer's frames |
| stage0/K4 | The layers are mounted in the stack's order | The order in `index.html` equals the comment |
| stage0/K5 | Nothing captured from the reference is used | The grep of the row, run on this stage's folder |
| stage1/K7 | Every node built is a row of the node table | Each of the act's nodes is a row |
| stage1/K8 | Every time a layer reads is the output of the clock | The table is the generator's output, and no layer carries a duration of its own |
| stage1/K9 | The act's batches are those the roadmap's table names | The plan names those batches, and no others |
| stage1/K10 | The look is `frame.md` | The gate sets the act's stills beside `frame.md` |
| stage1/K11 | Every sound event is a line of the event map | Each event placed cites its line |
| stage2/K3 | One function writes the camera's transform | A search of this stage's code for another writer is empty |
| stage2/K4 | One device on stage at a time, inside a window declared once | A search for a window's numbers outside the table is empty |
| stage2/K5 | The beam's head is a projected point of the 3D scene, and the beam does not leave the frame between scenes | A strip across each change of the act |
| stage2/K6 | The HUD's fields never receive a transform, and the HUD is never smeared, but for the odometer's reels | The search of the tweens, run on this stage's code |
| stage2/K8 | The temp track is the only sound | The audio elements of `index.html` are unchanged |
| stage2/K9 | The six systems are used, and none is built again | No task of the plan builds one of the six |
| stage2/K12 | The slice is the bar | The gate sets the act's stills beside it |
| K1 | The head probe runs before the first batch | The first row of this stage's log is the head probe's |
| K2 | A node is built by layer, in the stack's order: its device, its camera, the beam's work in it, its copy and its dates, its effects, its sound events — their lines in the event map; the sounds are placed in stage 9 (`stage2/K8`) | The node's tasks in `plan.md` stand in that order |
| K3 | A mechanism the film has not built is built once, with the first node that needs it, and is a row of *hands on* the moment it exists | No mechanism has two owners among the hands-on rows |
| K4 | No node's device is less general than the one before it | The act's sheet, one still to a node in time order, read as the roadmap's *Scale rises* says |
| K5 | Inside a node the camera's zoom changes by at most ×1.4, unless the design gives that node more; and a travel — a dive, a climb, a fly-through — is written in that node's camera line before it is built | The zoom term of the camera's state at the node's first and last frame; and the node's line in `plan.md` naming each travel |
| K6 | A board is lit and warm, apart from the void | The median brightness of its frames stands apart from the void's, as the reference's 50 and 98 stand from 4–23 |
| K7 | A ring spreads from the chosen move on the board's plane, in about half a second | A strip across the ring's spread |
| K8 | An exit is a smear of two to three frames and then dark: never a fade | A strip across each exit of the act |
| K13 | The set stands from the first frame of its window: no layer shows or hides a device by a change, and the camera's travel is what brings it into the picture | A strip across each arrival shows the station's parts in the world before the head reaches them; a search for a per-window visibility toggle on this stage's code is empty (`stage2/K4`) |
| K14 | The camera holds while the device works: through each stay the framing serves the verb, and it bends only where the slot's `camera.md` names a state | A strip per slot reads the hold against its `camera.md` states; a move the page does not name is a change to this row |
| K15 | One named move per node, inside the grammar's band; roll only where the grammar names it — the slot 5 dive is this act's one named roll | Each move in `camera.md` matches a stage 1 grammar move; roll appears on the dive row only; a move or a roll outside the band is a row of `choices.md` |
| K16 | No cut between stations: the gap is the change interval, the old set flung off and the new arrived through it, with no added black or join | The ledger's departure and arrival frames abut; a strip across each boundary reads as one continuous handoff (`reference/grammar/camera.md` · Anchors, the gap) |
| K17 | The anchors hold: the HUD's three fields keep their bands fixed and are never smeared; the head parks on a point of the device and re-aims between nodes in the grammar's re-aim band | The stills match the HUD bands in `hud.csv`; the head's park points match `head_runs.csv`; the re-aim follows stage 1's anchor rule (`reference/grammar/camera.md` · Anchors; `stage2/K5`, `stage2/K6`) |
| K18 | Exact-frame evidence first: a slot admits a camera row only when its `evidence.md` row carries the arrival, hold and departure frames and the still; a slot short on frames is `unresolved` and names no camera choice | Each ledger row carries eleven cells and its three frame numbers; slot 5 lists its state boundaries with frames; a `camera.md` slot whose row is short is a change to this row (`stage1/design/constraints.md` · K16) |
| K19 | The plan reads the pages: a plan line that executes a page names it in the *Design pages* table; no plan line restates a page's set dimension or camera magnitude | The plan's *Design pages* table resolves to each page it lists; a search of the plan for the pages' pixel extents, speeds, zooms and roll rates is empty (`stage1/design/constraints.md` · K15) |
| K20 | Every page cites its owner: each section of `space.md`, `camera.md`, `evidence.md` and `aesthetic.md` names the `C` row that decides it and the `K` row it answers; a value a page cannot trace to a row is not its value but a debt, written with its payer | Spot-check a numbered value in `space.md`, `camera.md` or `evidence.md`: follow its `C` and `K` citations to the row that set it; an untraceable value is a change to this row (`stage1/design/constraints.md` · K18) |
| K21 | Each `The path curve` block carries the rig's items: world and station frame, station point and s, start/arrival/hold/end poses, the dolly law and easing, d(t)/v(t)/a(t), κ_c and the dolly term, the track arc plus dolly length, the screen projection and parallax, the break frames, and the measured/computed/designed split. No 3-D reference path is claimed from a screen-only capture; every figure is labelled computed, measured or designed; a designed move the module cannot pose is a debt with a payer; a change to the rig changes the blocks | Check: a block missing one item; an unlabelled number; a 3-D reference path asserted; a designed move recorded as posed; the rig's constants changed while a block still quotes them (`stage1/design/constraints.md` · K19; `stage1/design/choices.md` · C69) |

## Hands on

_Drafted with the design; confirmed, corrected or added to as the stage closes._

| ID | Constraint | Check |
|---|---|---|
| K9 | The mechanisms first built in this act are systems, each owned by one task and named with its path in the log: an image drawn through layers; bars that grow to a head; a dive with a roll and a skim; a blur by depth inside a scene; rain tilted along a rise | A later node that rebuilds one of them is a change to this row |
| K10 | The act's nodes play from the act's entry to its exit, each joined to the one before it | The act watched at speed, against the temp track |
| K11 | The limit of `K5` holds for every scene after this act, unless the design gives a node more | Read as `K5` reads it: the zoom term of the camera's state, and each node's line |
| K12 | The look this act builds to is read from the three design pages: each slot's imagery, materials, motion and sound in [`aesthetic.md`](aesthetic.md), its set in [the node pages](../../../reference/nodes/stage3/README.md), its camera move in [the node pages](../../../reference/nodes/stage3/README.md). A composition that sets a colour, material, light, camera move or sound event the pages do not name does not pass this stage's gate | At the gate, the named objects, materials, cameras, lights, copy lines and curves match a line of the page that owns them; a look the pages do not cite fails |
| K22 | The trace dies with the motion, and its red is the head's: the road the dot leaves is a pale thread, the last stretch behind it carries the ember, and no second band is laid on top of the road | A still at the strike and one a fifth of a second after read as one temperature, red into pale with no seam; a search of the road for a band beside it is empty (`C52`, `C53`) |
