# Stage 4 · Constraints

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
| stage3/K9 | The years' mechanisms are used, and none is rebuilt | No task of the plan rebuilds one |
| stage3/K11 | Inside a node the camera's zoom changes by at most ×1.4 and each travel is written in the node's line, unless the design gives it more | As stage 3 reads it: the zoom term of the camera's state, and the node's line |
| K1 | The head probe runs before the first batch | The first row of this stage's log is the head probe's |
| K2 | A node is built by layer, in the stack's order: its device, its camera, the beam's work in it, its copy and its dates, its effects, its sound events — their lines in the event map; the sounds are placed in stage 9 (`stage2/K8`) | The node's tasks in `plan.md` stand in that order |
| K3 | A mechanism the film has not built is built once, with the first node that needs it, and is a row of *hands on* the moment it exists | No mechanism has two owners among the hands-on rows |
| K4 | No node's device is less general than the one before it | The act's sheet, one still to a node in time order, read as the roadmap's *Scale rises* says |
| K5 | Every wireframe shares one line-weight logic | The act's sheet: no lattice, column, tree or figure stands apart by its line |
| K6 | Every step of the odometer's walk is readable: no step is lost | Each step legible on at least one frame, read as `hud.csv` reads the reference's |
| K7 | The ink is of the 3D scene and the head of the 2D layer, joined by a projection at every frame | A strip of an outline drawn while the camera moves: the ink stays on the object |
| K8 | A typed glyph is never smeared | A still at each typed beat: the glyphs crisp |
| K12 | The set stands from the first frame of its window: no pre-roll build or fade-in inside the slot. The device's own entrance — the outline, the stars that return, the horn's ring and woven body, the scaling panel, the closing ring, the drawn chain — is the station's verb, not a fade | A still at each slot's `change.clear` shows the set present; no layer fades the station in after the clear; at slot 7 `snapshots/sleeve.mjs` reads the horn in the world on f608, entering the device as the mount loop enters it — `play` only while its outer object is visible, in the world only while a part of it draws |
| K13 | The camera holds while the device works. Slots 7, 8, 9, 10 are holds: the column rises, the panel types, the racks stream, the chain folds, and the station frame stays fixed — a head that travels in its hold is the head's own travelling, and the station frame stays on the park (C39). The camera travels inside a window only before its arrival pulse — a crossing: slot 6's entry, slot 7's fling — and inside a hold only by the push, save slot 6's rise past the dome (f586–608: the hold's one travel, the reference's own); slot 10's leave is the bundle's own drop, not camera travel | A strip across each hold shows the station fixed and the device moving; each slot's camera travels only where its line names it, and inside a hold only by the push and slot 6's rise; the bundle's drop at slot 10's leave reads as the device leaving, not the camera moving |
| K14 | One named move per node, inside the grammar's band; roll only where the node's camera row names it. Inside a node the zoom stays within the `stage3/K11` bound | Each slot's line in [`camera.md`](camera.md) names one move; the zoom term of the camera's state at the slot's first and last frame; a roll outside a named row fails |
| K15 | No cut between the five slots. Each leave hands to the next arrival through the ride: the fling 6→7 — the crossing whose aim follows the head, the column riding in with it — then the rain warp 7→8, the panel fall 8→9, the flung tunnel 9→10 | The act watched at speed; no cut layer between slots; each gap is the `change.clear → change.arrive` interval of the timing table; at 6→7 the head's place on the film, computed from the rig at every frame of f496–f720, is inside the frame |
| K16 | The two anchors hold: the HUD's three fields carry no transform, and the head parks on a point of the device, re-aiming between parks in the anchor's band | The HUD boxes match `hud.csv`'s fixed rows; a strip per slot shows the head on the device at its park and the re-aim inside the band |
| K17 | Exact-frame evidence first: a slot's camera row is written only after its evidence row is complete — arrival, hold and departure frames with times, the still, the measured row, our side and the difference. A frame that cannot be read is marked `unresolved`, and that slot admits no camera row | Each ledger row in [`evidence.md`](evidence.md) carries its eleven cells and three frame numbers; a `camera.md` slot whose ledger row is short is a change to this row |
| K18 | Each slot's `### The path curve` block in [`camera.md`](camera.md) carries the rig's items: the frame, the station point and s with tangent and roll, the start/arrival/hold/end poses, the dolly law and easing, d(t)/v(t)/a(t), κ_c and the dolly term, the track-plus-dolly length, the screen projection, and the break phases. No 3-D reference path is claimed; every figure is labelled computed, measured or designed; a designed move the module cannot pose is a debt with a payer; a change to the rig changes the blocks | Each of the five blocks carries the items above; an unlabelled number, a screen-capture figure presented as a 3-D path, or an unposed designed move carried as built, is a change to this row |
| K19 | The plan reads the pages: the *Design pages* table names each design page, what it explains, the tasks that read it, and the records that admit and bind it; the plan restates no value a page owns | The plan's *Design pages* table lists all four pages; a dimension or magnitude in the plan that a page owns is a change to this row |
| K20 | Each page cites its owner: a header block names the plan's tasks, the `C` rows, the `K` rows and the rationale rows it answers to; per-slot sections name their plan task. A value with no traceable owner is a debt | Each of the four pages' header block resolves to a task, a `C` row, a `K` row and a rationale row; an uncited value in a page is a debt row |
| K21 | A crossing keeps the head on the film, and a head that travels in its hold is back at its park by its window's end: the next dash leaves from the park | The head's place on the film at every frame of a crossing, computed from the rig, lies inside 0–1080 × 0–1920; `python tools/clock/generate.py` refuses a camera line whose last `head` or `head x` is not 0 |

## Hands on

_Drafted with the design; confirmed, corrected or added to as the stage closes._

| ID | Constraint | Check |
|---|---|---|
| K9 | The mechanisms first built in this act are systems, each owned by one task and named with its path in the log: ink; a shell woven in; a title on a plane in perspective; the odometer's walk; a panel in perspective and the typewriter; a camera inside a device; a dust core; a tube along a function of time | A later node that rebuilds one of them is a change to this row; the four names the reference read for slots 11–17 are `stage5/K9` (`stage5/choices.md` · C22) |
| K10 | The act's nodes play from the act's entry to its exit, each joined to the one before it | The act watched at speed, against the temp track |
| K11 | The look of this act's nodes is read from `design/aesthetic.md`, one section per slot: a build that sets an object, a material, a camera number or a copy the page does not name is a row of `choices.md` | The stills of each node's hold, set beside the page's *The imagery* and *The camera language* at the gate |
| K22 | Slot 7's column is the person's spiral: a helix of separate streaks on the trail's line — straight, never a solid, never bent — that stands round the head, runs onto the axis on the pulse, grows after the head and closes on it high in the picture, seen from below; streaks pass by the lens through the chase's end; it is blown apart as the head is fired, the head bursting red and the storm's streaks torn past the lens, the camera shaken at the burst and again as the head lands, and the head lands at the bottom of the picture (C54) | `node stages/stage4/snapshots/sleeve.mjs <project, as a file URL>` on the table, reading the column's own sprites back from its device and the camera's place from the rig: its three parts in the world on f608; the head on the film through the crossing, on every instant from the pulse to its landing, and at its seat by f719; on the pulse (k3) the streaks a mean 45 px from the axis at most; seated (k−1) and docked (k51) a mean 180 px from it at least and 350 from the trail's line at most, the widest 4.2 px at half its width, and their phases about their threads agreeing to 0.97; the mouth 300 px behind the head as the chase opens, 80 at its end, at 150 px a frame at its quickest; the camera 3 px off its neighbours' line at the chase's end, 8 at the burst and 3 as the head lands, 0.2 mid-hold; docked, its axis up 20° and its eye 900 px below the head; the head inside x 560–900 and y 150–450 through the docked hold; the fired head left of x 420 and below y 1550 at its landing; 56 passes at least within 260 px of the eye, none behind its plane; 40 of the storm's streaks at least within 260 px of the eye, none behind its plane; the frame after the column lets go a flare, a ring and 40 streaks about the head; nothing of it by k92. Then a still (`npx hyperframes@0.9.94 snapshot <project> --at 22.504 --output <dir>`) by `python stages/stage4/snapshots/pipe.py <dir>/at-22.504s.png`: at most 0.5 of the tube's width one run of matter, 3–60 runs to a row, 4–60 % of it lit over 60, 380–900 px wide, reaching y 1700 — the bands in the script's head; v15's solid horn fails the first and the third |
