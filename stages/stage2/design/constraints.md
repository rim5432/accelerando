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
| stage0/K2 | Every frame is computed from its time alone | The seek test, at every event of the change; the row's grep, run on the film's code — `index.html` and `film/` — is empty |
| stage0/K3 | Every layer reads one timing table | A change to one row moves every layer's frames |
| stage0/K4 | The layers are mounted in the stack's order, and the order is named at the top of `index.html` | The order in `index.html` equals the comment |
| stage0/K5 | Nothing captured from the reference is used | The grep of the row, run on `film/` |
| stage0/K6 | A probe stays under its stage's `probes/`, and the film does not import it | `grep -rn --include=*.html --include=*.js --include=*.mjs "probes/" index.html film` finds nothing |
| stage0/K13 | Every frame through a resolve takes the exact sRGB transfer, and tone mapping stays off while the accumulation path exists | The film's one resolve is `film/systems/post.js`, and it takes the transfer through three's own `colorspace_fragment`: on `film/`, `grep -rn "1.0 / 2.4" film` and `grep -rn "2\.2" film` find no transfer written by hand, and `grep -rnE "toneMapping\s*[=:]" index.html film` is empty |
| stage0/K19 | The curve is one object in 3D and is never drawn flat: no layer holds a backdrop, an SVG or a second graph of it, and the beam's line lies on the curve's projection | The row's grep, run on `film/`, finds one hit — `TubeGeometry` in `film/systems/curve.js` — and the beam layer draws no line of its own |
| stage1/K7 | Every node built is a row of the node table | The two nodes are rows; a third is a change to the row |
| stage1/K8 | Every time a layer reads is the output of the clock | The table is the generator's output, and no layer carries a duration of its own |
| stage1/K9 | The slice's two nodes are the two the roadmap's table names: the design's first two after the opening | T12 names them, and no others |
| stage1/K10 | The look is `frame.md` | The gate sets the slice's stills beside `frame.md` |
| stage1/K13 | Every node built carries the copy the node table gives it, and no figure appears on screen that the node's source does not state | `node tools/clock/check_copy.mjs`: the table's strings and `/STORYBOARD.md`'s are the same strings, for every node |
| K1 | The timing generator is built here on the design's clock, and its output replaces the stand-in rows | `python tools/clock/generate.py --check` exits 0 — the committed `film/timing.js` and the windows `/STORYBOARD.md` states are what it writes now; `node tools/clock/check_table.mjs` finds each of the 2,739 frames in the row the table gives it and in no other |
| K2 | Each layer is mounted by its path from `film/`, and `index.html` carries no system of its own | `grep -c 'data-composition-src="film/' index.html` is 5; `grep -nE -e THREE -e getContext -e addEventListener index.html` finds nothing; `grep -rhoE "from \"/film/timing[^\"]*" film/layers/*.html | sort -u` prints `from \"/film/timing.js` and nothing else |
| K3 | The camera is posed by time from one state, and one function writes its transform | `grep -rnE -e "camera\.position" -e "camera\.quaternion" -e "camera\.rotation" -e "camera\.up" -e "camera\.fov" -e "camera\.lookAt" film --include=*.js --include=*.html` finds writes in `film/systems/camera.js` only |
| K4 | Every device is in the world from the first frame, at its station; no layer shows or hides one by a window — the camera's travel is what brings it into the picture | `grep -rnE "\.visible|\bf[01]\b ?[:=] ?[0-9]+" film --include=*.js --include=*.html --exclude=timing.js` is empty — no layer toggles a device, and no window's number outside the generator and its table; and a strip across an arrival shows the device in the frame before the head reaches it |
| K5 | The beam's head is a point of the 3D scene, projected to the 2D layer at every frame; and the beam does not leave the frame between the two nodes | `grep -n "projectAt(" film/layers/beam.html film/systems/beam.js` finds the projection; a strip across the change shows the line or the head in every frame |
| K6 | The HUD's three fields never receive a transform, and the HUD is never smeared. A reel inside the odometer travels on its own axis, and nothing else in the HUD moves | `grep -nE "transform ?:" film/layers/hud.html film/systems/hud.js` matches the reel's rule only; the stills of a decode show the type crisp |
| K7 | Nothing arrives out of focus. On the arrival pulse the head stops on the device's park, a band of its light leaves it, and the device is knocked — lifted and tipped, at rest again ten frames later; the camera draws back from the crash to the station's framing before it pushes onto the device | A strip across an arrival, every frame from the pulse to ten after: the device is off its rest on the next frame and at rest again ten later, and the head's trail is gone six after |
| K8 | From here to stage 9 the only sound is the temp track: a click on the grid and a placeholder bed | `grep -c "<audio" index.html` is 1 and its `src` is `/assets/audio/temp/track.wav`; `python stages/stage2/audio/measure_onsets.py <render>` finds every pulse's accent within half a frame |
| K14 | The film's order and rhythm are checked before the first device is built — by measurement, not by the person's eye (`C21`) | `node tools/clock/check_table.mjs` finds each of the 2,739 frames in its row and in no other; `python stages/stage2/audio/measure_onsets.py <render>` finds every pulse within half a frame; the sketch's sheets are under `runtime/snapshots/animatic/` |
| K15 | The look is seen in two stills and agreed before a system is built to it | Two stills under `runtime/`, named in the log with the person's agreement, stand before T5 in the log |
| K16 | The film's expression is carried on screen by four things, and a scene missing one is unfinished: **the curve** — one exponential line, straight and low through the first act as the reference's is in its scenes, bending where the history bends and rising almost vertically at the end, never a chord; **the window** — its length is the date's density, and the film never cuts faster to say *faster*; **the device** — one verb, and it is the claim; **the scale** — rising, slot to slot | The curve: `film/systems/curve.js` puts its height at 0.0001, 0.0025 and 0.0498 of the rise at s = 0.25, 0.50 and 0.75 where a chord puts 0.25, 0.50, 0.75, and its tangent at 0.0°, 9.8°, 60.9° and 86.8° at 1958, 1997, 2012 and the end; a still of an act from the third on shows the tube leaving the chord, and the first act's shows the straight line. The window: `python tools/clock/generate.py --check`. The device: `K4`, and the verb the node's block in `STORYBOARD.md` names. The scale: the act's nodes against *Scale rises* in [`roadmap.md`](../../roadmap.md) |

## Hands on

_Drafted with the design; confirmed, corrected or added to as the stage closes._

| ID | Constraint | Check |
|---|---|---|
| K9 | Six systems stand, each in one place under `film/systems/` — `void.js`; `camera.js`; `beam.js`; `hud.js`; `change.js`; `post.js` — and the grid with the temp track in `audio/make_track.py`; every later node uses them and builds none again | `grep -rnE "/stages/stage[0-9]+/systems/" index.html film stages --include=*.html --include=*.js --exclude-dir=probes` finds nothing: no later stage writes or imports a system of its own, and one that does is a change to this row |
| K10 | The node change reads one row of the timing table, and plays its five steps from it | `node film/systems/check_change.mjs`: with a row's arrival moved by eight frames in a copy of the table, every step of the change moves with it, and no other row's does |
| K11 | The HUD's three fields keep their places through every scene: the date, the title, the subtitle | `python stages/stage2/snapshots/hud_rows.py <stills>` finds the same three bands on every still of the nodes' holds |
| K12 | The bar: the frames the person agreed to, under `runtime/bar/` and named in the log, are the quality every later node is held to | The files the row of T13.2 names exist under `runtime/bar/`; each act's gate sets its nodes' stills beside them |
| K13 | The hardest move of the film — the handoff from line to curve, and a fly-through over terrain — is proven on stand-in content, and its cost is in the log | Two numbers in the log, in seconds a frame at delivery quality, and the two probes' folders under `probes/` |
| K17 | The look of the two nodes this stage builds is read from [`aesthetic.md`](aesthetic.md) — the *Slot 2* and *Slot 3* sections, each with its *The look*, *The expression*, *What is withheld*, *What the viewer brings*, *Where it fails*, and *The sound* where present. The set geometry is read from [`space.md`](space.md), the camera moves and magnitudes from [`camera.md`](camera.md). The pages decide nothing: a build that sets an object, a material, a camera number, a light or a copy the pages do not name is a row of `choices.md` | The gate's stills are set beside the two slot sections' look and expression; no object, material, camera or copy in a frame lacks its section in `aesthetic.md`, `space.md` or `camera.md` |
| K18 | The set stands from the slot's first frame, with its depth bands declared in [`space.md`](space.md): station, head/beam, void, screen. Nothing in the station enters after the arrival | `space.md` has a **Depth band** bullet under each Slot 2/3; T6.1 keeps every device in the world from `f0`; the world layer shows no per-window show or hide |
| K19 | The camera holds while the device works: after the arrival and the draw-back, the station is attended through the hold; no second arrival move inside the node | `camera.md`'s hold state runs from `change.focusEnd` to the slot's last frame; the hold's own travel is the named creep or slide, not a new move |
| K20 | One named move per slot, inside the grammar's band; roll only where a move is named. The grammar's set families, moves and bands are stage 1's, cited not restated | `camera.md` names one move per slot; every roll reference is either the reference's measured evidence in [`evidence.md`](evidence.md) or a named ours; [`stage1/design/camera.md`](../../stage1/design/camera.md) · The moves; `frame.md` · Roll |
| K21 | No cut inside a slot: the change is the one node change, arrived on the head's dash; the next slot's first frame is this slot's last | [`film/timing.js`](../../../film/timing.js) slot `f1` equals the next slot's `f0`; `camera.md` transition out declares a handoff, not a cut; no cut event inside either window; `K4`, `K10` |
| K22 | Anchors hold: the HUD's three bands fixed through the move; the head parked on a point of the device and re-aimed in the gap between nodes, 0.2–0.5 s | `camera.md`'s Anchors bullet per slot cites the HUD bands (`hud.csv`) and the parked head (`head_runs.csv`); the beam re-aims between `change.clear` and the next arrival; `K5`, `K6`, `K11` |
| K23 | Exact-frame evidence before any camera choice: a camera number in `camera.md` traces to a ledger row with arrival, hold and departure frames read off the capture | [`evidence.md`](evidence.md) has one row per slot with the three frames; a slot whose row is incomplete admits no camera choice; [`stage1/design/constraints.md`](../../stage1/design/constraints.md) · K16 |
