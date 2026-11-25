# Stage 2 · Constraints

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
| stage0/K1 | `index.html` is the target format: 1080 × 1920, 30 fps, 91.3 s | A rendered second probes as 1080 × 1920 at 30 fps |
| stage0/K2 | Every frame is computed from its time alone | The seek test, at every event of the change |
| stage0/K3 | Every layer reads one timing table | A change to one row moves every layer's frames |
| stage0/K4 | The layers are mounted in the stack's order, and the order is named at the top of `index.html` | The order in `index.html` equals the comment |
| stage0/K5 | Nothing captured from the reference is used | The grep of the row, run on this stage's folder |
| stage1/K7 | Every node built is a row of the node table | The two nodes are rows; a third is a change to the row |
| stage1/K8 | Every time a layer reads is the output of the clock | The table is the generator's output, and no layer carries a duration of its own |
| stage1/K9 | The slice's two nodes are the two the roadmap's table names: the design's first two after the opening | T12 names them, and no others |
| stage1/K10 | The look is `frame.md` | The gate sets the slice's stills beside `frame.md` |
| K1 | The timing generator is built here on the design's clock, and its output replaces the stand-in rows | The table is the generator's output, and a change to the clock's constants moves every window |
| K2 | Each system is mounted by its path into this stage's folder, and `index.html` carries no system of its own | A search of `index.html` for a system's code finds only the mount |
| K3 | The camera is posed by time from one state, and one function writes its transform | A search of the film's code for writers of the camera's transform finds one to a canvas |
| K4 | One device is on stage at a time, inside a window that is declared once | A search for a window's numbers outside the timing table is empty |
| K5 | The beam's head is a point of the 3D scene, projected to the 2D layer at every frame; and the beam does not leave the frame between the two nodes | A strip across the change shows the line or the head in every frame |
| K6 | The HUD's three fields never receive a transform, and the HUD is never smeared. A reel inside the odometer travels on its own axis, and nothing else in the HUD moves | A search of the tweens for a HUD field carrying `x`, `y`, `scale` or `rotation` finds only the odometer's reels, on one axis; the stills of a decode show the type crisp |
| K7 | The arrival's pull is made by the blur by depth, on the device alone | The stills of an arrival show the stars and the HUD crisp while the device is soft |
| K8 | From here to stage 9 the only sound is the temp track: a click on the grid and a placeholder bed | The audio elements of `index.html` are the temp track's, and no others |
| K14 | The animatic is watched and agreed before the first device is built | The log's first row after T2 is T3's, and it names the person's agreement |
| K15 | The look is seen in two stills and agreed before a system is built to it | Two stills under `runtime/`, named in the log with the person's agreement, stand before T5 in the log |

## Hands on

_Drafted with the design; confirmed, corrected or added to as the stage closes._

| ID | Constraint | Check |
|---|---|---|
| K9 | Six systems stand, each in one place under this stage's folder, and every later node uses them and builds none again: the void and the camera; the beam; the HUD; the node change; the post chain; the grid with the temp track | A later task that builds one of the six is a change to this row |
| K10 | The node change reads one row of the timing table, and plays its five steps from it | A change to the row's arrival pulse moves every step of the change |
| K11 | The HUD's three fields keep their places through every scene: the date, the title, the subtitle | The sheet of the nodes' holds shows the fields in the same rows |
| K12 | The bar: the frames the person agreed to, under `runtime/` and named in the log, are the quality every later node is held to | Each act's gate sets its nodes' stills beside them |
| K13 | The hardest move of the film — the handoff from line to curve, and a fly-through over terrain — is proven on stand-in content, and its cost is in the log | Two numbers in the log: seconds per frame, at delivery quality |
