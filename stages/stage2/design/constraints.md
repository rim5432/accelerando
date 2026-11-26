# Stage 2 · Constraints

*In force* is what this stage builds under. *Hands on* is what the stages after it build on,
written as the stage closes. A row is a command and a path, with the way it is checked. Why
each row holds is in [`rationale.md`](rationale.md), under the same ID.

A row is changed as [`roadmap.md`](../../roadmap.md) says: corrected here, and recorded in
[`choices.md`](choices.md) as a *change* that names it.

The film's definition — the spine, the target format, and that nothing captured from the
reference ships — is in [`AGENTS.md`](../../../AGENTS.md) and is not repeated here.

## In force while the stage is built

The rows the stages before handed on are cited as `stage0/K1`; the rest are this stage's own. The
stage's own rows were rewritten as commands at the open ([`choices.md`](choices.md) · C8).

| ID | Constraint | Check |
|---|---|---|
| stage0/K1 | `index.html` is the target format: 1080 × 1920, 30 fps, 91.3 s | A rendered second probes as 1080 × 1920 at 30 fps |
| stage0/K2 | Every frame is computed from its time alone | The seek test, at every event of the change; the row's grep, run on this stage's code — `index.html` and `stages/stage2` without its probes — is empty |
| stage0/K3 | Every layer reads one timing table | A change to one row moves every layer's frames |
| stage0/K4 | The layers are mounted in the stack's order, and the order is named at the top of `index.html` | The order in `index.html` equals the comment |
| stage0/K5 | Nothing captured from the reference is used | The grep of the row, run on this stage's folder |
| stage0/K6 | A probe stays under its stage's `probes/`, and the film does not import it | `grep -rn --include=*.html --include=*.js --include=*.mjs "probes/" index.html stages/stage2 --exclude-dir=probes` finds nothing |
| stage0/K13 | Every frame through a resolve takes the exact sRGB transfer, and tone mapping stays off while the accumulation path exists | The three greps of the row, run on this stage's folder |
| stage0/K19 | The curve is one object in 3D and is never drawn flat: no layer holds a backdrop, an SVG or a second graph of it, and the beam's line lies on the curve's projection | The row's grep, run on this stage's code, finds one hit — `TubeGeometry` in `systems/curve.js` — and the beam layer draws no line of its own |
| stage1/K7 | Every node built is a row of the node table | The two nodes are rows; a third is a change to the row |
| stage1/K8 | Every time a layer reads is the output of the clock | The table is the generator's output, and no layer carries a duration of its own |
| stage1/K9 | The slice's two nodes are the two the roadmap's table names: the design's first two after the opening | T12 names them, and no others |
| stage1/K10 | The look is `frame.md` | The gate sets the slice's stills beside `frame.md` |
| stage1/K13 | Every node built carries the copy the node table gives it, and no figure appears on screen that the node's source does not state | `node stages/stage2/clock/check_copy.mjs`: the table's strings and `/STORYBOARD.md`'s are the same strings, for every node |
| K1 | The timing generator is built here on the design's clock, and its output replaces the stand-in rows | `python stages/stage2/clock/generate.py --check` exits 0 — the committed `timing.js` and the windows `/STORYBOARD.md` states are what it writes now; `node stages/stage2/clock/check_table.mjs` finds each of the 2,739 frames in the row the table gives it and in no other |
| K2 | Each system is mounted by its path into this stage's folder, and `index.html` carries no system of its own | `grep -c 'data-composition-src="stages/stage2/' index.html` is 5; `grep -nE -e THREE -e getContext -e addEventListener index.html` finds nothing; `grep -rhE "from \"/stages/stage[0-9]+/timing" stages/stage2/void stages/stage2/world stages/stage2/beam stages/stage2/hud stages/stage2/gate` names `/stages/stage2/timing.js` and no other table |
| K3 | The camera is posed by time from one state, and one function writes its transform | `grep -rnE -e "camera\.position" -e "camera\.quaternion" -e "camera\.rotation" -e "camera\.up" -e "camera\.fov" -e "camera\.lookAt" stages/stage2 --include=*.js --include=*.html --exclude-dir=probes` finds writes in `stages/stage2/systems/camera.js` only |
| K4 | One device is on stage at a time, inside a window that is declared once | `grep -rnE "\bf[01]\b ?[:=] ?[0-9]+" stages/stage2 --include=*.js --include=*.html --exclude-dir=probes --exclude-dir=clock --exclude=timing.js` is empty — no window's number outside the generator and its table; and a strip across the change shows one device in every frame |
| K5 | The beam's head is a point of the 3D scene, projected to the 2D layer at every frame; and the beam does not leave the frame between the two nodes | `grep -n "\.project(" stages/stage2/beam/beam.html stages/stage2/systems/beam.js` finds the projection; a strip across the change shows the line or the head in every frame |
| K6 | The HUD's three fields never receive a transform, and the HUD is never smeared. A reel inside the odometer travels on its own axis, and nothing else in the HUD moves | `grep -nE "transform ?:" stages/stage2/hud/hud.html stages/stage2/systems/hud.js` matches the reel's rule only; the stills of a decode show the type crisp |
| K7 | The arrival's pull is made by the blur by depth, on the device alone | `grep -rn "createDepthBlur" stages/stage2 --include=*.js --include=*.html --exclude-dir=probes` finds one call; the stills of an arrival show the stars and the HUD crisp while the device is soft |
| K8 | From here to stage 9 the only sound is the temp track: a click on the grid and a placeholder bed | `grep -c "<audio" index.html` is 1 and its `src` is `/assets/audio/temp/track.wav`; `python stages/stage2/audio/measure_onsets.py <render>` finds every pulse's accent within half a frame |
| K14 | The animatic is watched and agreed before the first device is built | T3's row names the person's agreement, and it stands in the log before the first row that names a device built |
| K15 | The look is seen in two stills and agreed before a system is built to it | Two stills under `runtime/`, named in the log with the person's agreement, stand before T5 in the log |

## Hands on

_Drafted with the design; confirmed, corrected or added to as the stage closes._

| ID | Constraint | Check |
|---|---|---|
| K9 | Six systems stand, each in one place under this stage's folder — `systems/void.js` with the camera in `systems/camera.js`; `systems/beam.js`; `systems/hud.js`; `systems/change.js`; `systems/post.js`; the grid with the temp track in `audio/make_track.py` — and every later node uses them and builds none again | `grep -rnE -e "/stages/stage[3-9]/systems/" -e "/stages/stage10/systems/" index.html stages --include=*.html --include=*.js --exclude-dir=probes` finds nothing: no later stage writes or imports a system of its own, and one that does is a change to this row |
| K10 | The node change reads one row of the timing table, and plays its five steps from it | `node stages/stage2/systems/check_change.mjs`: with a row's arrival moved by eight frames in a copy of the table, every step of the change moves with it, and no other row's does |
| K11 | The HUD's three fields keep their places through every scene: the date, the title, the subtitle | `python stages/stage2/snapshots/hud_rows.py <stills>` finds the same three bands on every still of the nodes' holds |
| K12 | The bar: the frames the person agreed to, under `runtime/bar/` and named in the log, are the quality every later node is held to | The files the row of T13.2 names exist under `runtime/bar/`; each act's gate sets its nodes' stills beside them |
| K13 | The hardest move of the film — the handoff from line to curve, and a fly-through over terrain — is proven on stand-in content, and its cost is in the log | Two numbers in the log, in seconds a frame at delivery quality, and the two probes' folders under `probes/` |
