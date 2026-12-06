# Stage 5 · Constraints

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
| stage0/K2 | Every frame is computed from its time alone | The seek test, on the cloud and on the fly-through |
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
| stage2/K13 | The fly-through is proven on stand-in content | The head probe builds on that probe, and starts again only where the real island differs |
| stage3/K11 | Inside a node the camera's zoom changes by at most ×1.4 and each travel is written in the node's line, unless the design gives it more | As stage 3 reads it: the zoom term of the camera's state, and the node's line |
| stage4/K9 | The months' mechanisms are used, and none is rebuilt | No task of the plan rebuilds one |
| K1 | The head probe runs before the first batch | The first row of this stage's log is the head probe's |
| K2 | A node is built by layer, in the stack's order: its device, its camera, the beam's work in it, its copy and its dates, its effects, its sound events — their lines in the event map; the sounds are placed in stage 9 (`stage2/K8`) | The node's tasks in `plan.md` stand in that order |
| K3 | A mechanism the film has not built is built once, with the first node that needs it, and is a row of *hands on* the moment it exists | No mechanism has two owners among the hands-on rows |
| K4 | No node's device is less general than the one before it | The act's sheet, one still to a node in time order, read as the roadmap's *Scale rises* says |
| K5 | The HUD reads on the brightest sky | `npm run check`'s contrast pass is clean, and a still of the daylight scene is looked at |
| K6 | White is spent only at the gates | The share of pixels above white in the act's frames rises past a half only inside the gates' windows |
| K7 | The fall into black is a dive and not a fade | A strip across the fall: motion to the last lit frame, then black |
| K8 | Every moving thing in the act is a closed form of time: no particle and no block carries state from the frame before | The seek test on the cloud and on the fly-through |
| K13 | Each slot's set stands from the first frame of its window: no empty lead-in, no fade-up of the station — but for slots 14–15 the ground's own arrival is the device (`C66`): the camera stands in place on empty ground before the chunks pave in from the island's edge | A still at each node's arrival change frame shows the set present — slots 14–15 showing the camera placed and the ground beginning to pave; the set's own row in [`space.md`](space.md) names what is there |
| K14 | The camera holds while the device works; a move is named only where the set's affordance entails it | Each slot's row in [`camera.md`](camera.md) names the affordance under *Why this move*; no move appears whose set affords none |
| K15 | One named move per node, inside the grammar's band; roll appears only where the camera row names it; in-node zoom stays within the act's grammar | The camera line per node read against [`camera.md`](camera.md); the zoom term against the node's state |
| K16 | No cut inside a node; slot 18's four states hand off along one continuity, one beam line and one head through them | A strip across slot 18 shows equation, cloud, orb and terrain without a cut between states |
| K17 | The two anchors hold: the HUD fixed; the head parks on the device and re-aims by an edge — but in slots 14–15 it parks on the film's curve one unit above its station (`headAbove`, `HEAD_RISE = 1`), out of the stand's frame, the reveal the camera's at the lift (`C69`) | A strip per node; the head_runs park table; the HUD's fields carry no transform; slots 14–15's park rows read the curve point above the world, not a contact point |
| K18 | Evidence precedes camera: a slot's camera row follows a complete ledger row; an unresolved slot admits no camera choice | Each row of [`evidence.md`](evidence.md) is `designed · complete` before its camera task in [`plan.md`](plan.md) is taken |
| K19 | The plan reads the pages: [`plan.md`](plan.md)'s *Design pages* table names each explanatory page, what it explains, the task IDs that read it, and the C/K rows that admit and bind it; every page names back those tasks and rows | `python tools/docs_links.py` resolves the plan's page links and the pages' plan links with no unresolved; no page is reachable from no plan line |
| K20 | Each page cites its owner: each node page in [`reference/nodes/stage5`](../../../reference/nodes/stage5/README.md), and [`aesthetic.md`](aesthetic.md), names the `C` row that decides it and the `K` row it answers; a value a page cannot trace to a row is not its value but a debt, written with its payer | Spot-check: pick a numbered value in `space.md`, `camera.md` or `evidence.md`, follow its `C` and `K` citations to the row that set it; a value with no row behind it is a change to this row |
| K21 | The path-curve block carries the rig's items and labels its figures: each block names the station point and s, the start/arrival/hold/end poses, the dolly law and easing, d(t)/v(t)/a(t) by term, κ_c and what the dolly term does, the track-plus-dolly length, the screen projection (px/unit, crash px/unit, parallax), where a derivative breaks, the measured/computed/designed split, what the set pays for, and the reciprocal links. No 3-D reference path is ever claimed; every figure is labelled computed, measured or designed; a move the module cannot yet pose is a debt with a payer; a change to the rig is a change to the blocks | Each `### The path curve` block under Slots 11–18 carries those bullets; the reference side cites `camera.csv` f-range and ok count only; a block figure without a computed/measured/designed label fails; [`choices.md`](choices.md) · C19; [`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *The rig* |
| K22 | This pass writes the stage's own folder, new device modules under `film/devices/`, and its probes; it writes no system, no layer, no timing table and no file a stage still open holds, mounts nothing in `film/`, and carries no copy, beam, gate, effect, sound event or seam — `C21`, `C24`; **the "mounts nothing in `film/`" half is superseded by `K23` for the mount batch of 2026-11-28** | The paths of this stage's commits: `stages/stage5/`, `film/devices/` and the record rows `C21`–`C24` name, and nothing else; a diff touching `film/systems/*`, `film/layers/*.html`, `film/timing.js`, `tools/clock/*` or `stages/stage3/*` fails the open |

## Hands on

_Drafted with the design; confirmed, corrected or added to as the stage closes._

| ID | Constraint | Check |
|---|---|---|
| K9 | The mechanisms first built in this act are systems, each owned by one task and named with its path in the log: a search tree that grows (slot 11); a figure the beam draws (slot 12); a self-building geodesic shell pair — two shells, 48 fragments, two label rows, two film-space guide strokes (slot 13); the world-seed sphere whose shell opens onto the block world, with the typed prompt (slot 14); the voxel world with its lattice, its sky and its dawn, built first by the head probe, its T1.1 (slot 15); the island a second, slot-owned terrain build beside it (`C67`) — `island-model.js`, `island-birth.js` and `island-view.js`, mounted by `one-world.js` (slots 14–15); the HUD card that decodes at 59.0, no in-world prompt (slot 15); the closed-form fly-through camera (slot 15); a white-out of the whole frame (slot 16); a whip with a roll into black (slot 17); the typed equation → particle cloud → orb → terrain hand-off, one beam line and one head through four states (slot 18); the island's return on the pull-back, the world holding still (slot 18) | A later node that rebuilds one of them is a change to this row; no mechanism has two owners (`K3`, `C22`); the island stands as `C67`'s second terrain and the voxel world is not re-mounted to draw slots 14–15 |
| K10 | The voxel world is one system; the island is a second, slot-owned one (`C67`). The frame's opening and its landing use the voxel world; slots 14–15 use the island build. Neither is built again | No task of [`stage6`](../../stage6/design/plan.md) builds terrain; the opening and the landing read `film/devices/voxel-world.js`, slots 14–15 `one-world.js` |
| K11 | The act's nodes play from the act's entry to its exit, each joined to the one before it | The act watched at speed, against the temp track |
| K12 | The look of this act's nodes is read from [`aesthetic.md`](aesthetic.md), one section per slot: a build that sets an object, a material, a camera number, a light or a copy the page does not name is a row of `choices.md` | The still of each node's hold is set beside the page's *The imagery* and *The camera language* at the gate; no object, material, camera or copy in a frame lacks its slot's section |
| K23 | The mount is open (2026-11-28, by the owner's instruction). Stage 5 writes its eight nodes into the committed stack — the `camera` blocks of `film/timing.js`, the device rows and imports of `film/layers/world.html`, and the bodies under `film/devices/` — with a single writer on the shared files, serial commits and serial renders, and without overwriting a hunk that another stage still holds uncommitted | Every mount hunk is named in a `C` row; each commit's `git show --name-only` stays inside the files the row names; a continuous render of f1120–2432 exists in the log as an mp4 with ffprobe readings; the shared files' foreign hunks were listed with a preserved patch (`L52`–`L58`) |