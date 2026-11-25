# Stage 0 · Tech init — the stack, proven

> Open.

> **The one question.** Can this stack do it, and at what cost?

In force: [`constraints.md`](constraints.md). Decisions and debts: [`choices.md`](choices.md).
Why: [`rationale.md`](rationale.md). Results: [`log.md`](../runtime/log.md). A line is finished
when it has a row in the log. Each line is worked as
[`agents/guides/rebuild-stage.md`](../../../agents/guides/rebuild-stage.md) says.

## Its object

The object of this stage is not the film. It is what the film will be rendered through: the
toolchain, a render path for each layer, and the engineering skeleton. No scene is built.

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
- The person has seen the costs: what the stack can do, what it cannot, and what each thing costs.
  The gate is [`roadmap.md`](../../roadmap.md), *How a stage is evaluated*.
- Every choice and every debt is in [`choices.md`](choices.md), each with its row in
  [`rationale.md`](rationale.md).

## Tasks, in order

### T1 · Toolchain — the CLI, the browser and ffmpeg found; each command runs once on the scaffold

Follows `/hyperframes-cli`.

- **T1.1** The environment helper sets the CLI's browser and ffmpeg for the shell. *Comes to:*
  `. ./tools/env.sh`, then `npx hyperframes --version` answers.
- **T1.2** `npm run check` runs on the scaffold. *Comes to:* its result is a row in the log.
- **T1.3** `npx hyperframes snapshot --at 1`, `npx hyperframes preview --status` and
  `npm run render` each run once on the scaffold. *Comes to:* three rows in the log, and the
  preview is stopped with `npx hyperframes preview --stop`.
- **T1.4** The stage's snapshot script, [`snapshots/snapshot.py`](../snapshots/snapshot.py): a
  line's frames in one labelled sheet under `runtime/snapshots/`, and the row the run owes the
  log, printed. *Comes to:* a sheet from the scaffold, and its row in the log.
- **T1.5** How a probe is reached by the CLI, since the film does not mount it (K6). *Comes to:*
  the command in each of T2 to T6, and in the snapshot script's `--project`.
- **T1.6** The code's lint and format: Prettier, ESLint and Stylelint, pinned, and `npm run check`
  running them before the HyperFrames check. ESLint carries the bans of K2 as rules. *Comes to:*
  `eslint.config.js`, `stylelint.config.js` and `.prettierrc.json` at the root, and a row in the log.

### T2 · The void — a star field in depth, moving, drawn with the shutter smear

Probe: [`probes/void.html`](../probes/void.html), written; its lines have not run. Follows
`/hyperframes-core` and `/hyperframes-animation` (runtime adapters).

- **T2.1** Built at 1080 × 1920 with a stand-in load like the film's: 300 stars in three depth
  bands, each drawn from where it was 0.43 of a frame earlier to where it is.
- **T2.2** Cost. *Comes to:* seconds per frame over 60 frames, at `--quality draft` and at
  `--quality delivery`: two numbers in the log.
- **T2.3** A frame sought on its own equals the same frame after its neighbours
  (`npx hyperframes snapshot --at 3` against `--at 1,3,5`), pixel for pixel.

### T3 · The device — a lit solid, a field of instanced boxes, a particle cloud; and the camera over them

Probe: [`probes/device.html`](../probes/device.html), written; its lines have not run. Follows
`/hyperframes-animation` (the `three` adapter) and `/hyperframes-core`.

- **T3.1** A lit solid: one smooth-shaded object under a key light and a fill.
- **T3.2** A field of a few thousand instanced boxes — the load of the voxel world.
- **T3.3** A particle cloud of about twenty thousand points, at a position that is a closed form
  of time.
- **T3.4** The GL renderer is named — hardware, or software. *Comes to:* the name in the log; it
  decides what every cost in this stage means.
- **T3.5** Cost, per load. *Comes to:* seconds per frame for each of T3.1 to T3.3, draft and
  delivery.
- **T3.6** A frame sought on its own equals the same frame after its neighbours.
- **T3.7** The camera over them: a path that is a closed form of time — a fly-through over the
  field with parallax, a pull-back and a dive across about ×4,000 of apparent scale, a climb, a
  whip with a roll. The stack's flight recipe is CSS 3D on DOM, not a WebGL camera, so the camera
  is posed here by time, from one state ([`choices.md`](choices.md) · C15).
- **T3.8** Cost, per move. *Comes to:* seconds per frame for each, at `--quality draft` and at
  `--quality delivery`: two numbers to a move in the log.
- **T3.9** A frame sought on its own equals the same frame after its neighbours, for each move.

### T4 · The beam — a line, a glowing head, a travel with its smear, above the 3D and below the HUD

Probe: [`probes/beam-post.html`](../probes/beam-post.html), its beam part, written; its lines have
not run. Follows `/hyperframes-animation` and `/hyperframes-keyframes`.

- **T4.1** The line and the head drawn on a 2D layer over a 3D scene: a capsule from where the head
  was 0.43 of a frame earlier to where it is, a glow on the head.
- **T4.2** Cost. *Comes to:* seconds per frame, draft and delivery.
- **T4.3** A frame sought on its own equals the same frame after its neighbours.

### T5 · The effects a layer wears — a focus pull on an arriving device; a white-out; a shutter on the 3D canvas; a blur by depth

Probe: [`probes/beam-post.html`](../probes/beam-post.html), its panel part, written; the white-out,
the shutter and the blur by depth are not probed. Follows `/hyperframes-animation`.

- **T5.1** A device arrives out of focus and pulls into focus in 0.07–0.17 s, as the reference's
  does ([`effects.md`](../../../reference/08_notes/effects.md), E8).
- **T5.2** A white-out: a full-frame layer gated by the timeline, in opacity, with no dissolve.
- **T5.3** Cost, per effect. *Comes to:* seconds per frame, draft and delivery.
- **T5.4** A frame sought on its own equals the same frame after its neighbours.
- **T5.5** A shutter on the 3D canvas: each moving thing drawn from where it was 0.43 of a frame
  earlier to where it is, by sub-frame samples taken inside the layer's render, with the HUD crisp
  above it. The stack's `motion-blur` copies DOM elements, and its `motionBlur` smears the whole
  frame only in the final render, so neither is it ([`choices.md`](choices.md) · C15). *Comes to:*
  the number of samples, and the frame it gives.
- **T5.6** Cost of the shutter. *Comes to:* seconds per frame at each number of samples tried, at
  `--quality draft` and at `--quality delivery`.
- **T5.7** A blur by depth: near things soft and far things sharp inside one canvas, and the arrival
  pull of T5.1 made by it. *Comes to:* one frame looked at, and its cost.

### T6 · The HUD — text in a font that ships with the project, sought in the middle of its motion

Probe: [`probes/beam-post.html`](../probes/beam-post.html), its HUD part, written in the system
fonts; T6.1 is not met by it. Follows `/hyperframes-creative` (typography) and `/hyperframes-core`.

- **T6.1** A date, a title and a subtitle set in a font file under `assets/` — a stand-in, until
  stage 1 decides the language and the look.
- **T6.2** A title decoded one glyph a frame, and a date rolled through per-digit reels: a frame
  sought into the middle of either shows the same thing every time.
- **T6.3** Cost. *Comes to:* seconds per frame, draft and delivery.

### T7 · The skeleton — the root composition at the target format

Follows `/hyperframes-core`. It replaces the scaffold's `index.html`.

- **T7.1** `index.html` is 1080 × 1920, 30 fps, 91.3 s.
- **T7.2** The layers are mounted in the stack's order — void, device, beam, HUD, the white-out —
  and the order is named in a comment at the top of the file.
- **T7.3** One timing table that every layer reads. It lives in this stage's folder, not in
  `compositions/`, and `index.html` mounts it by its path. Until stage 1 designs the real one, it
  holds stand-in rows. *Comes to:* it renders through `index.html` in check, preview and render,
  and a change to one row moves every layer's frames.
- **T7.4** Everything built once — meshes, fonts, glyph masks — is finished before the first seek.
- **T7.5** Seeded randomness only, and no clock. *Comes to:* the grep of K2 in
  [`constraints.md`](constraints.md) is empty.
- **T7.6** The seek test on the skeleton: frames sought out of order against the same frames
  played in order.

### T8 · The pipelines — how a font, an audio file and a registry block get in

Follows `/hyperframes-core`, `/media-use` and `/hyperframes-registry`.

- **T8.1** A font: added under `assets/`, declared in a composition, rendered, and its glyphs looked
  at.
- **T8.2** An audio file: placed on an element, and `npm run check` reports it.
- **T8.3** The registry blocks the film will need, installed once — before any work runs in
  parallel.

### T9 · Hand-off

- **T9.1** What the stages after this one build on: the *hands on* rows of
  [`constraints.md`](constraints.md), each with its row in [`rationale.md`](rationale.md).
- **T9.2** What stage 0 found that stage 1 must decide, or may not promise, added to
  [its plan](../../stage1/design/plan.md) under *What it decides*.
