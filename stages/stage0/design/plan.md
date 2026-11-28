# Stage 0 · Tech init — the stack, proven

> Open — the plan stays open; the stack's build is finished, and the tools are the one scope in
> hand ([`policy.md`](policy.md) · P2).

> **The one question.** Can this stack do it, and at what cost?

Policy: [`policy.md`](policy.md) — the period's line and labels, not a page.
In force: [`constraints.md`](constraints.md). Decisions and debts: [`choices.md`](choices.md).
Why: [`rationale.md`](rationale.md). The ground's aesthetic: [`aesthetic.md`](aesthetic.md).
Results: [`log.md`](../runtime/log.md). A line is finished
when it has a row in the log; each task carries one **Status** line naming those rows, and that
line is where its state is read. Each line is worked as
[`agents/guides/rebuild-stage.md`](../../../agents/guides/rebuild-stage.md) says. Terms are in
[`../../glossary.md`](../../glossary.md).

## Its object

The object of this stage is not the film. It is the project's environment: the machine's shell,
the tools that build and guard the tree, and what the film will be rendered through — the toolchain,
a render path for each layer, and the engineering skeleton. No scene is built.

This is the one stage whose object outlives its build — the environment is initialised here and kept
here. A shell that stops working, a check that stops being true, a tool no agent can find: that is
this stage's again, and its policy keeps [`../../../tools`](../../../tools) open for it
([`policy.md`](policy.md) · P2). A later stage that needs a tool for the whole tree asks here;
a script that builds one node's content stays in that node's stage.

## Done means

- `npm run check` is clean, and preview and render both work on this machine, with the environment
  set once per shell ([`AGENTS.md`](../../../AGENTS.md), *Commands* and *Machine notes*).
- The root composition is the target format — 1080 × 1920, 30 fps, 91.3 s — and seconds of it
  render to MP4.
- Any frame asked for on its own equals the same frame played in order.
- Each layer is proven at that format with the effect it wears, and its cost per frame is measured,
  at draft and at delivery quality.
- Every move the camera makes, and the two effects the stack does not ship — a shutter on the 3D
  canvas, and a blur by depth — are proven the same way ([`choices.md`](choices.md) · C15). A
  capability that cannot be had is a debt in `choices.md`, with the stage that pays it, before the
  design is written on it.
- The measurements the design waits on — what renders the 3D and at what load, the camera's moves
  and the axis it rides, and the two effects — are in the log before a layer that only costs is
  measured.
- The costs are in the record: what the stack can do, what it cannot, and what each thing costs.
  The package is the reading; no separate sign-off is required (`C66`).
- Every choice and every debt is in [`choices.md`](choices.md), each with its row in
  [`rationale.md`](rationale.md).

## What the person decides

Six questions this stage could not answer for itself. Each was settled or handed on in
stage 1; the rows there are the record, and this stage's own rows do not re-decide them.
What follows names that row, whether it settled the question or carried it as a debt, and
the constraint each one moves.

1. **The field's count.** Debt — `stage1/C36`, paid by stage 3 before its first field node;
   moves `stage0/K14`.
2. **The shutter's samples.** Debt — `stage1/C37`, paid by stage 3, chosen per move at build;
   moves `stage0/K8`.
3. **The blur's radius.** Settled as a look — `stage1/C31`; no constraint moved.
4. **The spine's flashes.** Settled as one white and one black, both hard steps — `stage1/C39`;
   changes C4's spine line in `AGENTS.md`.
5. **The registry.** Answered, no second look — `stage1/C35`; moves `stage0/K15`.
6. **The HUD against the white-out.** Settled as covered — `stage1/C31`; moves `stage0/K18`.

## Tasks, in order

The sections stand in the order they are run
([`choices.md`](choices.md) · C24): the measurements the design waits on come before the layers that
only cost. The numbers are the tasks' IDs and do not run in order; the records cite them. The last
three are standing: they open with P2 and do not close, and their **Status** names the rows that have
run, not an end.

<a id="t1"></a>
### T1 · Toolchain — the CLI, the browser and ffmpeg; each command run once

Follows `/hyperframes-cli`.

**Status.** Done — L1–L6, L55. The preview was started on this machine, served HTTP 200 on
127.0.0.1:3002, and was stopped through the CLI; L55 carries the listening line and the proof.

- **T1.1** The environment helper sets the CLI's browser and ffmpeg for the shell. *Comes to:*
  `. ./tools/env.sh`, then `npx hyperframes --version` answers.
- **T1.2** `npm run check` runs on the scaffold. *Comes to:* its result is a row in the log.
- **T1.3** `npx hyperframes snapshot --at 1`, `npm run render` and `npx hyperframes preview
  --background --no-open` each run once on the scaffold; the preview was confirmed serving over
  HTTP and stopped through the CLI's own `--stop`, with a final `--status` showing none running.
  *Comes to:* three rows in the log — the render (L3), the snapshot (L4) and the preview (L55),
  whose row carries the listening line, the HTTP proof and the clean stop.
- **T1.4** The stage's snapshot script, [`snapshots/snapshot.py`](../snapshots/snapshot.py): a
  line's frames in one labelled sheet under `runtime/snapshots/`, and the row the run owes the
  log, printed. *Comes to:* a sheet from the scaffold, and its row in the log.
- **T1.5** How a probe is reached by the CLI, since the film does not mount it (K6). The CLI
  answers it: `snapshot` and `preview` take a project folder and not a file, so a probe stands
  alone in a folder as its `index.html`; `render` takes a file, by `--composition`. *Comes to:*
  the probes at `stages/stage0/probes/<name>/index.html`; the command in each of T2 to T6 and in
  the snapshot script's `--project`; and the path in [`AGENTS.md`](../../../AGENTS.md), *Linting*.
- **T1.6** The code's lint and format: Prettier, ESLint and Stylelint, pinned, and `npm run check`
  running them before the HyperFrames check. ESLint carries the bans of K2 as rules. *Comes to:*
  `eslint.config.js`, `stylelint.config.js` and `.prettierrc.json` at the root, and a row in the log.

<a id="t3"></a>
### T3 · The device — three loads, and the camera over them

Probe: [`probes/device/index.html`](../probes/device/index.html). Follows
`/hyperframes-animation` (the `three` adapter) and `/hyperframes-core`.

**Status.** Done — L15 (T3.1–T3.9), L25 (the three loads), L26 (the five moves), L34 (the seek).

- **T3.1** A lit solid: one smooth-shaded object under a key light and a fill.
- **T3.2** A field of instanced boxes at three loads — 2,400, 24,000 and 240,000 — since the voxel
  world's count is the design's to set, and the reference's is one box to a ground column
  ([`tech-stack.md`](../../../reference/08_notes/tech-stack.md)). The cost is read off the curve,
  not off one guess.
- **T3.3** A particle cloud of about twenty thousand points, at a position that is a closed form
  of time.
- **T3.4** The GL renderer is named — hardware, or software. *Comes to:* the name in the log; it
  decides what every cost in this stage means.
- **T3.5** Cost, per load. *Comes to:* seconds per frame for each load of T3.1 to T3.3, draft and
  delivery: three to the boxes.
- **T3.6** A frame sought on its own equals the same frame after its neighbours.
- **T3.7** The camera over them: a path that is a closed form of time — a fly-through over the
  field with parallax, a pull-back and a dive across about ×4,000 of apparent scale, a climb, a
  whip with a roll. The stack's flight recipe is CSS 3D on DOM, not a WebGL camera, so the camera
  is posed here by time, from one state ([`choices.md`](choices.md) · C15).
- **T3.8** Cost, per move. *Comes to:* seconds per frame for each, at `--quality draft` and at
  `--quality delivery`: two numbers to a move in the log.
- **T3.9** A frame sought on its own equals the same frame after its neighbours, for each move.

<a id="t5"></a>
### T5 · The two effects the stack does not ship — and what a layer wears

Probe: [`probes/beam-post/index.html`](../probes/beam-post/index.html), its panel part;
[`probes/device/index.html`](../probes/device/index.html), its effect acts. Follows
`/hyperframes-animation`, and the package's own text, `npx hyperframes docs motion-blur`.

**Status.** Done — L11 (the pull, the gate), L16 (the shutter, the blur by depth), L28–L29 (their
cost), L33–L34 (the seek). The pull through the depth blur, and both effects on one frame, are
C53's debt.

- **T5.5** A shutter on the 3D canvas: each moving thing drawn from where it was 0.43 of a frame
  earlier to where it is, by sub-frame samples taken inside the layer's render, with the HUD crisp
  above it. The stack's own blur is not it. The registry's `motion-blur` copies DOM elements; the
  page's `data-motion-blur` blurs a *mover*, which it knows by a change in the element's
  transform, so a canvas whose content moves under a still transform is never one; and its
  whole-frame integration has no surface in the CLI's 0.9.94
  ([`choices.md`](choices.md) · C15, C21). *Comes to:* the number of samples, and the frame it
  gives.
- **T5.6** Cost of the shutter. *Comes to:* seconds per frame at each number of samples tried, at
  `--quality draft` and at `--quality delivery`.
- **T5.7** A blur by depth: near things soft and far things sharp inside one canvas. *Comes to:* a
  strip across a still camera with near things soft, its cost at two blur radii, at
  `--quality draft` and at `--quality delivery`, and the frame looked at.
- **T5.1** A device arrives out of focus and pulls into focus in 0.07–0.17 s, as the reference's
  does ([`effects.md`](../../../reference/08_notes/effects.md), E8). The pull that is rendered is
  the DOM panel's CSS filter (T4.1); the same pull through the depth blur, and the shutter and the
  depth blur on one frame, are C53's debt — the two effects have no shared target yet.
- **T5.2** A white-out: a full-frame layer gated by the timeline, in opacity, with no dissolve.
- **T5.3** Cost, per effect. *Comes to:* seconds per frame, draft and delivery.
- **T5.4** A frame sought on its own equals the same frame after its neighbours.

<a id="t11"></a>
### T11 · The axis — the curve as one 3D object, and one camera posed on it

Probe: [`probes/curve/index.html`](../probes/curve/index.html). Follows
`/hyperframes-animation` (the `three` adapter) and `/hyperframes-core`.

**Status.** Done — L39 (the object and the poses), L40 (the seek), L41 (the cost).

- **T11.1** The curve built as one object: an exponential over a stand-in span, twelve stand-in stations on it, the axis and its five year labels in the same scene — nothing swapped, no 2D backdrop, no second graph ([`choices.md`](choices.md) · C47). *Comes to:* one construction in the file, and the sheet.
- **T11.2** The camera posed on it by time: at a station, edge-on in the curve's own plane, so that the curve projects to a line and the scene reads flat; between stations, travelling along it; then the reveal — a ×75 pull-back over about 4 s that turns from edge-on to face-on, the whole curve with its years — and a 2 s still on the pose it ends on, as the reference's does ([`camera.md`](../../../reference/08_notes/camera.md), §5 — where the riding itself is *inferred*, not measured). *Comes to:* the states of the sheet, and the projection's own extent printed beside each.
- **T11.3** The same geometry in all four acts. *Comes to:* one curve mesh in the file, no visibility switched between the acts, and the reveal's first pose equal to the ride's last.
- **T11.4** A frame sought on its own equals the same frame after its neighbours, at each of the four acts.
- **T11.5** Cost. *Comes to:* seconds per frame for each act, at `--quality draft` and at `--quality delivery`: two numbers to an act in the log.

<a id="t12"></a>
### T12 · The ride — the line crossed, the band held, the sky still

Probe: [`probes/ride/index.html`](../probes/ride/index.html). Follows `/hyperframes-animation`
(the `three` adapter) and `/hyperframes-core`.

**Status.** Done — L46 (the three stations and the certificate), L47 (the seek and the clip).

T11 proves the curve can be one object. T12 proves the *reading* of a change that the reference
notes had inferred but never measured: the camera keeps its offset to the line, so each station
fills the same band, and the camera looks *across* the line, not along its tangent — that is why
the line crosses the frame and the next station arrives from the side. A camera on the tangent
would see the line end-on, and the ride would read as a zoom.

- **T12.1** One curve, three stand-in stations of the same world radius at u = 0.18, 0.42, 0.66,
  one camera 3.2 out along the normal and looking back at the line; two rides of one station
  spacing. *Comes to:* the sheet at the holds and inside both rides.
- **T12.2** The certificate printed from the geometry: A, B and C each fill 666 px, while B and C
  read from A's pose are 361 and 179 px — both outside the reference's measured 540-864; the
  camera rode 10.5 u and the band did not move. *Comes to:* the panel's four bars and the
  readout's second line.
- **T12.3** The sky is a screen layer: 0.00 px/frame across both rides while u changes — the dots'
  stillness is not evidence of a still camera. *Comes to:* the readout's third line.
- **T12.4** A frame sought on its own equals the same frame after its neighbours, at 3.0 s inside
  the first ride. *Comes to:* one hash, twice.
- **T12.5** The clip: 8.000 s at 30 fps, draft, the file the log names.

<a id="t13"></a>
### T13 · The camera's grammar — eleven moves on one object, each with its certificate

Probe: [`probes/moves/index.html`](../probes/moves/index.html). Follows `/hyperframes-animation`
(the `three` adapter) and `/hyperframes-core`.

**Status.** Done — L49 (the eleven certificates, the seek, the check), L50 (the clip).

T11 and T12 prove the two moves the reference rides: a camera posed on the curve, and one held
beside the line. The reference's changes are not one move — they push through a floor, pull back out
of a ring, swing round a subject, rise over a set, roll, and land on the curve face-on — and the
words that name them are the standard vocabulary: pan, tilt and roll on a fixed axis; dolly, truck,
boom and arc in translation; zoom and dolly zoom in the lens. A stage that says *camera move* without
that grammar leaves stage 2 nothing to name a change with. This probe is a card, not a ride: one
object, eleven acts of 1.2 s on it, each leaving the base pose, holding the moved pose for 0.45 s and
returning, so every act is read against the frame before it.

- **T13.1** One object and eleven acts: the curve and the three stand-in stations of T12, a base pose
  3.2 behind, 1.3 aside and 0.8 above the middle station, world up, lens 35°, each act leaving the
  base, holding the moved pose and returning. *Comes to:* `snapshots/T13.1.jpg`, six of the eleven.
- **T13.2** The certificate, printed from the geometry, says what the move changed — the station's
  width, where it sits in the frame, and the floor marker's offset in station widths — and the
  translations are read together, because a dolly grows the subject and moves the floor while a
  truck slides it across with the look unturned. *Comes to:* `snapshots/T13.2.jpg`, and the eleven
  readouts quoted in L49.
- **T13.3** The rotations and the lens: a pan, a tilt and a roll hold the width and turn the frame's one
  axis, while a zoom changes the width with the lens and leaves the floor where the dolly left it, and a
  dolly zoom holds the width and opens the field around it. No act is drawn by anything but absolute
  time, so a frame sought on its own equals the same frame after its neighbours, at 6.7 s inside the arc.
  *Comes to:* `snapshots/T13.3.jpg`, and one hash twice.
- **T13.4** Where the subject slides while the camera does not travel, the certificate's x and y are the
  only things that say whether the look turned; the probe passes `check`, and every act is a closed form
  of absolute time. *Comes to:* `snapshots/T13.4.jpg`, and the check's counts in L49.
- **T13.5** The clip: 13.200 s at 30 fps, draft, 396 frames, the file L50 names.

<a id="t14"></a>
### T14 · The follow — the camera bound to the moving object

Probe: [`probes/follow/index.html`](../probes/follow/index.html). Follows `/hyperframes-animation`
(the `three` adapter) and `/hyperframes-core`.

**Status.** Done — L51 (the four behaviours, the seek, the check), L52 (the clip).

T11–T13 prove the object, the ride and the grammar of moves around a held object. The reference's
changes are neither a camera orbiting a still thing nor a set of moves on a test chart: the camera
is bound to a thing that moves, and the world streams past it. The ride probe already holds the band
at the stations; this probe holds the *binding* — the seat keeps its offset to the object while the
object's u runs 0.12 to 0.90, and the band holds at 550 px. A spring in place of the seat lets the
band breathe (463 px, d 4.21); a look one unit past the object puts it at 795,1108; a 14° roll tilts
the floor and moves nothing.

- **T14.1** One object (r = 0.32) and a red head 0.35 u ahead of it, riding the curve from u = 0.12
  to 0.90 over 8.8 s; the camera's seat 3.2 behind, 1.3 aside and 0.8 above the object's u, lens
  35°, the floor and the passed stations as the world it streams past.
- **T14.2** Four behaviours on the one ride, each blended over 0.3 s: **CHASE** (the seat at the
  object's u), **SPRING** (the seat at the u of 0.25 s earlier, a pure time delay and not an
  integrated state), **LEAD** (the aim one world unit past the object), **BANK** (the up rolled 14°
  into the turn).
- **T14.3** The certificate: the object's width, position and distance, and the lag in u. CHASE
  holds 550 px at d 3.55 across the ride; SPRING gives 463 px at d 4.21 with a 0.031 u lag; LEAD
  gives 550 px at 795,1108; BANK gives 550 px at the centre with the floor tilted.
- **T14.4** A frame sought on its own equals the same frame after its neighbours, at 5.5 s inside
  the lead.
- **T14.5** The clip: 8.8 s at 30 fps, draft, 264 frames.

<a id="t2"></a>
### T2 · The void — a star field in depth, moving, drawn with the shutter smear

Probe: [`probes/void/index.html`](../probes/void/index.html). Follows `/hyperframes-core` and
`/hyperframes-animation` (runtime adapters).

**Status.** Done — L7 (the build), L24 (the cost), L31–L32 (the seek), L45 (the parallel cost).

- **T2.1** Built at 1080 × 1920 with a stand-in load: 300 stars in three depth bands — the
  reference's own count is not measured — each drawn from where it was 0.43 of a frame earlier to
  where it is.
- **T2.2** Cost. *Comes to:* seconds per frame over 60 frames, at `--quality draft` and at
  `--quality delivery`: two numbers in the log.
- **T2.3** A frame sought on its own equals the same frame after its neighbours
  (`npx hyperframes snapshot --at 3` against `--at 1,3,5`), pixel for pixel.

<a id="t4"></a>
### T4 · The beam — a line, a glowing head, a travel with its smear, above the 3D and below the HUD

Probe: [`probes/beam-post/index.html`](../probes/beam-post/index.html), its beam part. Follows
`/hyperframes-animation` and `/hyperframes-keyframes`.

**Status.** Done — L10 (the line, the head, the capsule), L27 (the cost), L33 (the seek).

- **T4.1** The line and the head drawn on a 2D layer over a 3D scene: a capsule from where the head
  was 0.43 of a frame earlier to where it is, a glow on the head.
- **T4.2** Cost. *Comes to:* seconds per frame, draft and delivery.
- **T4.3** A frame sought on its own equals the same frame after its neighbours.

<a id="t6"></a>
### T6 · The HUD — a font that ships with the project, sought mid-motion

Probe: [`probes/beam-post/index.html`](../probes/beam-post/index.html), its HUD part. Follows
`/hyperframes-creative` (typography) and `/hyperframes-core`.

**Status.** Done — L9 (the two faces), L11 (the decode and the reels), L30 (the cost), L38 (the
faces' time to load).

- **T6.1** A date, a title and a subtitle set in a font file under `assets/` — a stand-in, until
  stage 1 decides the language and the look. Two stand-ins, since the reference's copy is Chinese
  and ours may be ([`tech-stack.md`](../../../reference/08_notes/tech-stack.md)): a Latin face,
  and a Chinese one the size of Noto Sans CJK — its time to load before the first frame, and a
  subset to the glyphs of a stand-in copy.
- **T6.2** A title decoded one glyph a frame, and a date rolled through per-digit reels: a frame
  sought into the middle of either shows the same thing every time.
- **T6.3** Cost. *Comes to:* seconds per frame, draft and delivery.

<a id="t7"></a>
### T7 · The skeleton — the root composition at the target format

Follows `/hyperframes-core`. It replaces the scaffold's `index.html`.

**Status.** Done — L17–L23 (the skeleton, its sheet, its mounting, the seek), L35–L36 (the
receipts). L43 (the single-draw seam). L53 (the design's rows fit, and the gate's frame run).
L54 (one world: the curve, the stations and the head under one camera).

- **T7.1** `index.html` is 1080 × 1920, 30 fps, 91.3 s.
- **T7.2** The layers are mounted in the stack's order — void (the sky), world (one three.js
  scene: the curve, the stations and the red head, one camera), HUD, gate — and the order is
  named in a comment at the top of the file.
- **T7.3** One timing table that every layer reads. It lives in this stage's folder, not in
  `compositions/`, and `index.html` mounts it by its path. Until stage 1 designs the real one, it
  holds stand-in rows. *Comes to:* it renders through `index.html` in check, preview and render,
  and a change to one row moves every layer's frames.
- **T7.4** Everything built once — meshes, fonts, glyph masks — is finished before the first seek.
  *Comes to:* every construction sits above `paint`, no allocation inside a seek, and the mark
  prints t alone; the old `build=1` was a constant that could not fail and is removed (C51).
- **T7.5** Seeded randomness only, and no clock. *Comes to:* the grep of K2 in
  [`constraints.md`](constraints.md) is empty.
- **T7.6** The seek test on the skeleton: frames sought out of order against the same frames
  played in order.
- **T7.7** The design's rows in the table: [`probes/fit/make_table.py`](../probes/fit/make_table.py)
  reads `STORYBOARD.md` and writes the table's shape — twenty-two windows, the dates, titles and
  subs, and the two colour gates — with no hand-typed number; the film is run once on it with
  every layer unchanged, then the stand-in table is put back. *Comes to:* the check passes; the
  sheet's twenty-two stills show the design's dates and titles in its windows; a gate's last frame
  is the gate and the next frame is the scene. The generator is stage 2's T1, not this stage's.
- **T7.8** The 3D systems in one composition: the curve, the stations and the red head are one
  three.js scene under one camera, because a screen point in a layer of its own cannot sit on a
  curve another layer owns; a station's `u` comes from its row's first frame, so the date and the
  station change on the same frame. *Comes to:* the stills show the head on the line, the
  station under it, and the date and the station turning together; the 2D layers are the sky,
  the HUD and the gate. The camera's path is a stand-in; stage 2's T1.2 mounts the systems.

<a id="t8"></a>
### T8 · The pipelines — how a font, an audio file and a registry block get in

Follows `/hyperframes-core`, `/media-use` and `/hyperframes-registry`.

**Status.** Done — L9 (the font), L12 and L37 (the audio), L13–L14 (the registry).

- **T8.1** A font: added under `assets/`, declared in a composition by an in-file `@font-face` —
  which lint asks of a named family (`font_family_without_font_face`) — rendered, and its glyphs
  looked at.
- **T8.2** An audio file: placed on an `<audio>` that carries an `id` and a `data-start` — an
  untimed `<audio>` is rejected as `media_missing_data_start`, one with `data-start` and no `id` as
  `media_missing_id`, and a file the project does not hold as `audio_src_not_found` — and
  `npm run check` reports what it says of both. The middle rule's message claims the audio will be
  silent, and a render says it is not: the pipeline probe holds both cases, they were rendered
  together, and the id-less act played (`stage0/L37`). So the rule binds through `check` — no
  element ships without an `id` — and not through the sound.
- **T8.3** The registry searched once for what this stage builds — a star field, a decode, a line
  that draws, a flash to white: what it had, and what was used or why not, a row in the log. The
  blocks the film itself needs are installed by the first task that needs one, after the design
  has said what the film is.

<a id="t9"></a>
### T9 · Hand-off

**Status.** Done — L42.

- **T9.1** What the stages after this one build on: the *hands on* rows of
  [`constraints.md`](constraints.md), confirmed, corrected or added to, each with its row in
  [`rationale.md`](rationale.md).
- **T9.2** What stage 0 found that stage 1 must decide, or may not promise, added to
  [its plan](../../stage1/design/plan.md) under *What it decides*.

<a id="t15"></a>
### T15 · The map — one row a tool, and the citations moved with it

**Status.** Standing — open since P2. Rows so far: L60 (the map's first pass).

- **T15.1** A tool lands: a row in [`tools/README.md`](../../../tools/README.md) — what it does, the
  command that runs it, what reads it — and the place that cites it, in the same change.
- **T15.2** A tool is corrected or retired: its row and every citation move with it; a retired
  tool's row goes with the file.
- **T15.3** The map stays one page: one row a line; a tool that needs a paragraph is two tools or a
  guide.

<a id="t16"></a>
### T16 · The checks — the rules the records rest on

**Status.** Standing — open since P2. Rows so far: L63 (the `Reason` rule), L64 (the period rule).

- **T16.1** [`stage_check.py`](../../../tools/stage_check.py) reads every form the records use —
  `K`, `C`, `L`, `R`, the `Answers` cell, the policy's `Reason`, the `P` a status names — and a rule
  lands with its first run on the tree.
- **T16.2** A finding on an open stage is paid or recorded the day it appears; a finding on a closed
  stage is read at its gate, not fixed here.
- **T16.3** [`docs_links.py`](../../../tools/docs_links.py) resolves every relative link and
  backticked path; a change that adds references does not raise the unresolved count.

<a id="t17"></a>
### T17 · The runs — a tool changed is a tool run

**Status.** Standing — open since P2. Rows so far: L53 (the table fitted on the design's rows).

- **T17.1** A tool that is changed is run once after the change, and its row says what it answered;
  a tool whose run is not cheap is run on the smallest input that shows the change.
- **T17.2** What a tool writes is its file's owner's: the clock's table is `film/timing.js`, stage
  2's; a regeneration lands there, and this stage keeps the generator.
