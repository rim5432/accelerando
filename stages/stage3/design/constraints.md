# Stage 3 · Constraints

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

## Hands on

_Drafted with the design; confirmed, corrected or added to as the stage closes._

| ID | Constraint | Check |
|---|---|---|
| K9 | The mechanisms first built in this act are systems, each owned by one task and named with its path in the log: an image drawn through layers; bars that grow to a head; a dive with a roll and a skim; a blur by depth inside a scene; rain tilted along a rise | A later node that rebuilds one of them is a change to this row |
| K10 | The act's nodes play from the act's entry to its exit, each joined to the one before it | The act watched at speed, against the temp track |
| K11 | The limit of `K5` holds for every scene after this act, unless the design gives a node more | Read as `K5` reads it: the zoom term of the camera's state, and each node's line |
| K12 | The look this act builds to is [`aesthetic.md`](aesthetic.md): each slot's imagery, materials, camera, motion and sound are read there. A composition that sets a colour, material, light, camera move or sound event the page does not name does not pass this stage's gate | At the gate, the named objects, materials, cameras, lights, copy lines and curves in the two slots' sections match a line of the page; a look the page does not cite fails |
