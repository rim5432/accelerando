# Stage 2 · The slice — the grammar, once, at final quality

> Open — on the person's instruction of 2026-11-26, "Handle the small stuff yourself, then do stage 2"
> ([`choices.md`](choices.md) · C8). The work T1 to T25 is finished, each with its row; `P7`
> and `P8` have no open line, `P9` is open on `T26` — the bench this stage left beside its
> folder, its record row waiting — and `P10` is sealed on `T27`'s landing, the code read a second
> time (`T27.1` at `L70`, `T27.2` at `L71` — landed in two commits, the last after `stage4/T8.2`,
> `T27.3` at `L72`). The plan
> stays open for the person's own read ([`policy.md`](policy.md) · P1; `C42`).
> The periods after P1 are period rows in `choices.md`, not tasks.

> **The one question.** Does the grammar hold?

Policy: [`policy.md`](policy.md) — the periods' line and labels, not a page.
Scaffold: [`scaffold.md`](scaffold.md) — the exits, one `E` row to one exit contract; `E<n>` is a
task's base row and `E<n>.<k>` a second, read at the gate (`C117`, `C128`).
In force: [`constraints.md`](constraints.md). Decisions and debts: [`choices.md`](choices.md).
Why: [`rationale.md`](rationale.md). Look and expression: [`aesthetic.md`](aesthetic.md).
Stations, cameras and measured ledgers: [`reference/nodes/stage2/`](../../../reference/nodes/stage2/README.md), one
folder per node. Content register: [`content.md`](content.md). Results:
[`log.md`](../runtime/log.md). A line is finished
when it has a row in the log; each task carries one **Status** line naming those rows, and that line
is where its state is read. Each line is worked as
[`agents/guides/rebuild-stage.md`](../../../agents/guides/rebuild-stage.md) says.

## Its object

The film's grammar, built once and seen whole: the six systems in their first whole form, the node
change that puts them together, and two nodes at final quality with the change between them. It is
the pilot: the stretch that is finished before the rest is made. Its quality is the bar every later
node is held to. Before any device is built, it shows the whole film twice over, flat: as an
animatic on the clock, and as two stills in the look.

**Takes from** the design's first two nodes after the opening — slot 2, 1958 Perceptron
(`stage1/C9`), and slot 3, 1997 Deep Blue (`stage1/C10`) — its clock and its look (`stage1/K7`
to `stage1/K10`), and the stack as stage 0 proved it (`stage0/K1` to `stage0/K5`). The two nodes
are one batch. **Hands on** the six systems, the node change, the HUD's places, the bar, and the
hardest move proven: `K9` to `K13` of [`constraints.md`](constraints.md).

The stations' geometry and what each affords are in each node's `space.md`
([node2](../../../reference/nodes/stage2/node2/space.md), [node3](../../../reference/nodes/stage2/node3/space.md));
the move each station serves is in its `camera.md` ([node2](../../../reference/nodes/stage2/node2/camera.md),
[node3](../../../reference/nodes/stage2/node3/camera.md)); the measured correspondence to the reference, with each
element's placed/designed status, is in its `evidence.md` ([node2](../../../reference/nodes/stage2/node2/evidence.md),
[node3](../../../reference/nodes/stage2/node3/evidence.md)); the look and expression are
[`aesthetic.md`](aesthetic.md). This plan cites those pages and does not restate their values:
a set dimension, a camera magnitude or a measured number lives on the page that owns it.

**Where the code is.** The root composition, `index.html`, mounts five compositions from the film's
tree, in the stack's order —
[`film/layers/void.html`](../../../film/layers/void.html) (the sky),
[`film/layers/world.html`](../../../film/layers/world.html) (one three.js scene and one camera:
the curve, the red head, the devices at their stations),
[`film/layers/beam.html`](../../../film/layers/beam.html) (the head's glow, its burst and its trail, at the projected place), [`film/layers/gate.html`](../../../film/layers/gate.html),
[`film/layers/hud.html`](../../../film/layers/hud.html) — the HUD above the gate, since the date
crosses the black (`C16`) — and carries the temp track. A composition is a mount and a draw loop;
its system is a module under [`film/systems/`](../../../film/systems/), and a device is a module
under `film/devices/` — the two devices T12 built on T4.1's stand-ins, `C26` paid. Every layer reads one table,
[`film/timing.js`](../../../film/timing.js), which no hand writes
([`tools/clock/generate.py`](../../../tools/clock/generate.py) does). The probes of the hardest
move stand under [`probes/`](../probes/) and are not mounted. This stage's folder holds the record
and the scripts that take a run; nothing in it ships.

The sound these two holds are meant to carry — what the devices say, and what the head's dash says —
is stage 9's work, piloted in its lab (`stages/stage9/work/sound-lab`, gitignored and not kept):
a cue sheet, a score generated on the film's Csound orchestra, and one rendered sketch. The orchestra
itself is the film's code asset, [`../../../film/audio/soundtrack.csd`](../../../film/audio/soundtrack.csd)
and its `orchestra/` modules; the cue sheet and the sketch are stage 9's bench. It is a work bench,
not a record: nothing there changes this stage's *The sound* until stage 9 opens.

## Staging and camera

One row per slot: the set task, the camera task, the test that shows it, and the page the row
points to. The set stands from the slot's first frame; the camera holds while the device works;
one named move per slot, no cut; the measured side is the ledger.

| Slot | Set task | Camera task | The test | Pointer |
|---|---|---|---|---|
| Slot 2 · Perceptron, 1958 | The slab, the two ring clusters, the wires and the dividing bar stand at the station in their depth bands from the first frame (T12.1) | Head-led ride, crash, draw-back, then the hold attended through the operation; one named move, no roll (T5.5) | A strip across the hold shows the device firing, not simply present; the ledger row holds arrival, hold and departure frames before the camera choice | [`space.md`](../../../reference/nodes/stage2/node2/space.md) · Slot 2; [`camera.md`](../../../reference/nodes/stage2/node2/camera.md) · Slot 2; [`evidence.md`](../../../reference/nodes/stage2/node2/evidence.md) · Slot 2 row |
| Slot 3 · Deep Blue, 1997 | The board, the tokens and the two rings stand at the station; the near band softens first under the depth blur (T12.2) | Head-led ride, crash, draw-back, then the push and the slide, the head carried right and up; one named move, no roll (T6.2) | A strip across the hold shows the three moves; the ledger row holds arrival, hold and departure frames before the camera choice | [`space.md`](../../../reference/nodes/stage2/node3/space.md) · Slot 3; [`camera.md`](../../../reference/nodes/stage2/node3/camera.md) · Slot 3; [`evidence.md`](../../../reference/nodes/stage2/node3/evidence.md) · Slot 3 row |

## Design pages

The plan is the entry to each design page below; the page names back the tasks, the `C` rows
that decide it and the `K` rows that bind it (`stage1/C68`, `stage1/K17`). The plan cites the
pages and restates none of their values.

| Page | What it explains | Tasks that read it (T-IDs) | Records that admit and bind it (C/K rows) |
|---|---|---|---|
| [`reference/nodes/stage2/`](../../../reference/nodes/stage2/README.md) | The set, the camera and the measured correspondence per node: node2 and node3, each with `space.md`, `camera.md`, `evidence.md`, `numbers.csv`, and the slot's *The path curve* block in its `camera.md` | T3.2, T4.1, T5.2, T5.5, T6.1, T6.2, T12.1, T12.2 | Admits `C59`, `C60`, `C61`; block section `C67`; pairings `C62`, `C63`; binds `K18`, `K19`, `K20`, `K21`, `K22`, `K23`, `K26` |
| [`aesthetic.md`](aesthetic.md) | The look and expression of the two nodes: *The look*, *The expression*, *What is withheld*, *What the viewer brings*, *Where it fails*, *The sound* | T4.1, T4.2, T12.1, T12.2 | Admits `C38`, read to the build `C55`; binds `K17`, `K16`, `K8` |

## Done means

- Each row of *In force* in [`constraints.md`](constraints.md) holds, and its check has run.
- Each slot's set and camera are written in its node folder's `space.md` and `camera.md`
  ([node2](../../../reference/nodes/stage2/node2/README.md), [node3](../../../reference/nodes/stage2/node3/README.md)),
  entailed by the station's affordance; its `evidence.md` ledger row for each holds
  arrival, hold and departure frames before any camera choice; the look and expression are in
  [`aesthetic.md`](aesthetic.md). The plan cites these pages and restates none of their
  values.
- [`aesthetic.md`](aesthetic.md) carries no set dimension, no camera magnitude and no clock frame
  number; those live in the object pages, and the ledger carries the measured numbers.
- The film's order and rhythm are checked by measurement before a device is built (`K14`), and the
  person has seen the two stills and agreed to the look (`K15`) before one is built to it.
- The two nodes and the change between them play at speed across all six layers, against the temp
  track, and read as one shot.
- The seek test at every event of the change has its row in the log.
- The hardest move of the film (T10) has its cost at delivery quality in the log, and its frames
  under `runtime/`.
- `npm run check` is clean.
- Every debt is a row of `choices.md`, naming the stage that pays it; and every debt this stage
  pays (below) has its line's row in the log.
- Every `E` row of [`scaffold.md`](scaffold.md) is `retired`, `none`, or `standing` with the stage
  that pays it; no scaffolding stands unnamed (`C117`).

## Debts this stage pays

Named here at the open, as [`roadmap.md`](../../roadmap.md) · *Working a stage* asks.

- `stage0/C62` — the stills taken before the one-draw path are re-photographed on the slice
  (T4.1, T13.2); the seam is re-tested on the single-draw path at 20–30 s and at the 240,000 load
  (T1.4), since `stage0/L43` proves 2 s on the opening only.
- `stage1/C42` and `stage0/C49` — the camera's numbers: the probe's stand-ins are replaced by
  numbers this stage decides on the design's own curve, each a row of `choices.md` (T5.2, T7.1,
  T10).
- `stage1/C41`, its stage-2 clause — the placeholder bed, and the proof of the means (T2.1).

## Tasks, in order

Each system's first line searches the registry before it is hand-built
([`roadmap.md`](../../roadmap.md), *Working a stage*). The code a line produces is written under
`film/`; a path that starts with `/` is the repository root, and this stage's own scripts and
sheets lie in its folder. Sheets are taken with
[`snapshots/snapshot.py`](../tools/snapshot.py) and kept under `runtime/snapshots/`.

The last five are the periods after the gate: `T15` to `T19` are `P2`'s to `P6`'s, each done,
and the sheet claims each period's set in `Compresses`. `T20` to `T24` are `P7`'s, done, and `T25` is `P8`'s.

### T1 · The base, finished

- **T1.1** `tools/clock/generate.py` reads the design's nodes from `/STORYBOARD.md` and the clock's
  constants from its own `CLOCK`, and writes `film/timing.js` and `tools/clock/timing.json`: each node's
  window as a run of frames, its arrival pulse and the events of the change before it, and the two
  colour gates as frame runs (`g01`, `g02`); `g03` is the HUD's exit and not a `GATES` row. It also
  writes the windows back into `/STORYBOARD.md`, which is the design's execution copy.
  It holds too what the HUD reads in each window — the date and what the date does there, the
  title, the subtitle, the credit's two lines (`C15`) — and what the camera does in it
  (`C28`). *Comes to:* `K1` holds.
- **T1.2** `/index.html` mounts the five compositions by their paths into this stage's folder, in
  the stack's order, and every layer reads `film/timing.js`. *Comes to:* `K2` holds; a change to one row
  moves every layer's frames.
- **T1.3** The seek test on the base: at three instants a still sought alone equals the same still
  sought after its neighbours, and a control that carries state from one frame to the next fails
  the same test.
- **T1.4** The seam on the single-draw path (`stage0/C62`): a segment's first frame equals that
  frame of a continuous run, at 20–30 s of the film and on the 240,000-box probe.

**Status.** Done — L1 (T1.1), L2 (T1.2), L3 (T1.3), L4 (T1.4); amended by L6 and L7 (C15, C16).

### T2 · The grid and the temp track

- **T2.1** `audio/make_track.py` writes the temp track, `/assets/audio/temp/track.wav`, from the
  table's grid: a click on every pulse and a placeholder bed, one file mounted once at 0 by
  `/index.html`. It is the proof of the means: in a render, each accent's onset is measured to half
  a frame of its pulse (`audio/measure_onsets.py`). *Comes to:* `K8` holds.
- **T2.2** Each arrival of the slice falls on a pulse and each title's decode on the offbeat before
  it, by the table's own rows, and the measurement of T2.1 finds them there.

**Status.** Done — L5 (T2.1, T2.2).

### T3 · The animatic — the whole film, flat

- **T3.1** The film with no device: every node of the table a still card at its window — its date,
  title and subtitle in the HUD's places — the head travelling on the clock, the gates, against
  the temp track. Rendered whole to `renders/stage2-animatic.mp4`.
- **T3.2** The sketch is the stage's own check, not the person's (`C21`): its order, clock and copy
  are read off its sheets, and what they show wrong is corrected in the design files and is a row
  in [`choices.md`](choices.md). *Comes to:* `K14` holds.

**Status.** Done — L9 (T3.1, T3.2).

### T4 · The look, seen — two stills

- **T4.1** Each of the slice's two nodes as one still at final quality under `runtime/stills/`:
  stand-in geometry in the design's palette, light and type (`stage1/K10`). The face is fixed
  here, as `frame.md` asks, and is a row of `choices.md`.
- **T4.2** Looked at by the person before a system is built to that look. *Comes to:* `K15` holds.

**Status.** Done — L10 (T4.1); the person's agreement, L11 (T4.2).

### T5 · The void and the camera

- **T5.1** The star field in three depth bands (`film/layers/void.html`, `film/systems/void.js`): dots when
  still, a trail as long as the camera's own travel at each star ([`choices.md`](choices.md) · C33).
- **T5.2** The camera's hold and its first move — the hold's first numbers from T4.1 (`C25`) — posed
  by time from one state
  (`film/systems/camera.js`, `film/systems/curve.js`): a station per node at its date on the design's curve,
  the dash between stations ([`choices.md`](choices.md) · C35), slot 2's still frame and slot 3's
  push-slide move ([`camera.md`](../../../reference/nodes/stage2/node3/camera.md) · Slot 3). *Comes to:* `K3` holds; the camera's
  numbers are rows.
- **T5.3** A frame sought on its own equals the same frame after its neighbours.
- **T5.4** The curve's shape (`film/systems/curve.js`; [`choices.md`](choices.md) · C34): a straight,
  low line through the first act, bending where the history bends, rising almost vertically at the
  end. *Comes to:* `K16`'s heights and tangents; the lean is a row.
- **T5.5** The arrival at the first node (`film/systems/camera.js`, `film/systems/journey.js`;
  [`choices.md`](choices.md) · C35): the head bursts at the stand close on it, dashes, and crashes
  on the arrival pulse; the camera follows it through the slot's draw-back and close-up, whose
  states and frames are [`camera.md`](../../../reference/nodes/stage2/node2/camera.md) · Slot 2 · *Path and states* ([`choices.md`](choices.md) · C43: the head runs ahead of the frame's
  centre and the camera swings past it at the crash). The camera's own world path is read from
  [`camera.md`](../../../reference/nodes/stage2/node2/camera.md) · Slot 2 · *The path curve*; the plan restates none of its figures.
  *Comes to:* a strip across f104–f141 shows the
  burst, the dash, the crash, the draw-back and the close-up; the seek test at each.

**Status.** Done — L12 (T5.1, T5.2), L13 (T5.3); L15 (T5.1, `C33`); L16 (T5.4, T5.5 — `C34`, `C35`);
L18 (T5.5 revised — `C43`, `C44`); L24 (the world's units and the two legs — `C68`).

### T6 · The devices' place

- **T6.1** Every device is in the world from the first frame, at its station, and is knocked on its
  arrival pulse (`film/layers/world.html`; [`choices.md`](choices.md) · C35); no layer shows or
  hides one by a window. *Comes to:* `K4` holds.
- **T6.2** The second node's arrival and the first node's leave, on the one grammar: the head dashes
  from the Perceptron and the camera follows it into the board; the slab is left behind on the
  line. The camera's own world path is read from
  [`camera.md`](../../../reference/nodes/stage2/node3/camera.md) · Slot 3 · *The path curve*; the plan restates none of its figures.
  *Comes to:* a strip across f222–f302.

**Status.** Done — L16 (T6.1, T6.2). The lines this replaces — a device on stage inside its window,
arriving out of focus — are `C35`'s.

### T7 · The beam

- **T7.1** The head parks on a point of the device and re-aims during the change's gap
  (`film/systems/beam.js`): a point of the 3D scene. *Comes to:* `K5` holds, as far as the head.
- **T7.2** The line is the curve's own tube; drawn at the projected place (`film/systems/beam.js`,
  `film/layers/beam.html`): the glow on the head, its flicker and boom where a node bursts, the
  shockwave, and the trail — the stretch of the curve the head has just covered, lit `ember`
  ([`choices.md`](choices.md) · C35).
- **T7.3** Its jobs, as far as the slice wears them: to point, and to travel
  ([`choices.md`](choices.md) · C7).

**Status.** Done — L16 (T7.2), L18 (T7.2 revised), L19 (T7.1, T7.3 — `C48`).

### T8 · The HUD

- **T8.1** The odometer (`film/layers/hud.html`, `film/systems/hud.js`): one number, seen through per-digit
  reels. It holds, and it rolls — a short roll and a long one — and the last reel lands last.
- **T8.2** The decoder: the title laid out whole, centred, and revealed one glyph a frame from the
  left.
- **T8.3** The subtitle's fade in, and the old title's and subtitle's fade out; the lengths are
  rows, on the grid's fractions.
- **T8.4** A frame sought into the middle of a roll or a decode shows the same thing every time.
  *Comes to:* `K6` holds.

**Status.** Done — L17 (T8.1–T8.4).

### T9 · The post chain, as far as the slice wears it

- **T9.1** The shutter (`film/systems/post.js`): stars and head as segments on the 2D layers; the 3D
  layer by the sub-frame samples stage 0 measured, a tier per move; the HUD crisp above it. On the
  DOM movers the stack's own blur is tried first (`data-motion-blur`), and a row in the log says
  whether it was kept.
- **T9.2** The glow, on the head alone: per element, never over the whole frame.
- **T9.3** Dropped at [`choices.md`](choices.md) · C35: the arrival has no focus pull — the device is
  knocked and the camera draws back. A depth blur, where a scene inside the slice asks for one, is
  decided here then.

**Status.** Done — L18 (T9.1, T9.2 — `C47`); L22 (T9.1 again — `C56`: the averaging pass is
warmed before the first seek).

### T10 · The hardest move of the film, on stand-in content

- **T10.1** `probes/handoff/index.html`: the handoff from line to curve — the line the film has
  ridden and the curve the reveal shows, continuous in place, angle and glow at the instant they
  meet.
- **T10.2** `probes/flythrough/index.html`: a fly-through over terrain, with the shutter and the
  blur by depth in one frame.
- **T10.3** Cost of each, at delivery quality, on the lane (`/stages/stage0/snapshots/measure.py`).
  *Comes to:* two numbers in the log; `K13` holds.
- **T10.4** The seek test on each.

**Status.** Done — L20 (`C52`).

### T11 · The node change, once

- **T11.1** The five steps, read from one row of the table (`film/systems/change.js`): the odometer
  starts and the old copy clears · the gap — the head dashes, and its trail is lit · the new title
  decodes · the arrival: the crash. The steps' places on the grid are rows
  ([`choices.md`](choices.md) · C35).
  *Comes to:* `K10` holds.
- **T11.2** The seek test at every event of the change.

**Status.** Done — L17 (T11.1), L21 (T11.2).

### T12 · Two nodes, at final quality

- **T12.1** The first, by layer (`film/devices/perceptron.js`): its device seen doing its verb in the
  close-up of T5.5 — what fires, and what is seen to sort — its copy and its dates, its effects, its
  sound events. Slot 2, 1958 Perceptron, from the design's row (`stage1/C9`). *Comes to:* a still
  from its hold, blurred, shows the device firing, and on a strip across the hold it is never simply
  present ([`roadmap.md`](../../roadmap.md) · *the claim reads*, *the device performs*).
- **T12.2** The second, by layer (`film/devices/deepblue.js`): its device seen doing its verb in its
  close-up — the move the ring marks, and what is seen to move. Slot 3, 1997 Deep Blue
  (`stage1/C10`). *Comes to:* the same two tests, for *move*.
- **T12.3** Both, with the change between them, rendered as a span and watched at speed against the
  temp track (`renders/stage2-slice.mp4`).

**Status.** Done — L19 (T12.1–T12.3 — `C49`), L22 (T12.3 read frame by frame under the delegation:
one shot, and the acceleration after `C54`), L24 (the two devices rebuilt in the world's units — `C68`).
Nobody has watched the stretch at speed; that
reading is the person's (`C42`).

### T13 · Hand-off

- **T13.1** The *hands on* rows of [`constraints.md`](constraints.md), each with its row in
  [`rationale.md`](rationale.md).
- **T13.2** The bar: the frames the person agreed to, kept under `runtime/` and named in the log
  (`K12`).

**Status.** Done — L21; the hands-on rows confirmed as the build left them, L23.

### T14 · The gate

- **T14.1** The package gathered: the stretch rendered, a sheet of its stills, the debts still open
  with the stage that pays each, and one to three questions about expression
  ([`roadmap.md`](../../roadmap.md) · *What the person is given*); the whole film rendered at
  delivery quality, with its seconds a frame in the log.
- **T14.2** Each line of *Done means* set against the row that shows it.

**Status.** Done — L23 (`C57`): the package is [`gate-index.md`](../runtime/gate-index.md), the
gate is a record read under the person's delegation, and the expression is theirs when they
choose (`C42`). Stage 3 is the next container, opened when its work starts.

### T15 · The code, read by `K20` — the slice's own files

- **T15.1** `stage1/K20`'s four passes over the slice's own `film/` files — `perceptron.js`,
  `deepblue.js`, `world.html`, `curve.js`, `post.js` — every line read once, and each finding
  either paid in the same change or entered as a debt with the stage that pays it
  (`C95`–`C98`). *Comes to:* the debts' rows and L40.
- **T15.2** The two probes the passes measure, left as they were measured; nothing in them is
  rebuilt.
- **T15.3** The comment exits: every comment in the slice's own files read against `stage1/K21` —
  a comment that retells a stage page leaves (`E15`), and the local why, a unit, an order or a pitfall
  stays (`C128`). *Comes to:* E15 retired and L61.
- **T15.4** The second comment pass over the slice's remaining six files — `change.js`, `curve.js`,
  `beam.js`, `hud.js`, `void.js`, `deepblue.js` — the same test: narration leaves (`E15`), the local
  why, a unit, an order or a pitfall stays. *Comes to:* E15 retired and L62.

**Status.** Done — L40, L61, L62. `C97` paid whole, `C96` and `C98` held as debts with their payers,
and the exposure given one owner (`C95`). The two comment passes cut the slice's narration and kept
the local whys (`C128`, `E15`).

### T16 · The commands, run — every `K` row of this stage against the film

- **T16.1** Every command a `K` row carries, run against the film as it stands; each finding paid
  where the file is the slice's own and held as a debt where it is a later stage's
  (`C99`–`C101`).
- **T16.2** `K4`'s command narrowed to the slice's own eight lines and to refuse any other — the
  film has written `visible` since `C71` (`C101`).

**Status.** Done — L41, L42. Eleven rows hold by their commands and three do not: `K10` owes the
note (`C98`), `K28` owes `beam.js`'s half (`C94`'s code), and `K4`'s is narrowed.

### T17 · The matter and the light — the two devices, the dash, the blur

- **T17.1** The Perceptron's own parts and its error lights, rebuilt as a batch and read to
  [the node pages](../../../reference/nodes/stage2/README.md) and [`aesthetic.md`](aesthetic.md) (`C103`).
- **T17.2** The board's tokens and their rank, `C105`'s correction, and the depth blur inside the
  two holds (`C104`, `C106`).
- **T17.3** The dash made a comet — one ribbon, its sparks and the head's light — and the slice
  rendered again (`C107`, `C108`).

**Status.** Done — L43–L48 (`C109`). Four batches built, three ideas named and not taken, and
the slice measured again: 208 frames, 6.933 s.

### T18 · `C94`'s code half — the note on the words, the glow inside the halo

- **T18.1** `beam.js`: the note the head adds on the words' landing, its decay over nine frames,
  and the head's light as its own light × (1 + the note) (`C110`).
- **T18.2** `beam.html`: a second glow at 0.6 of the radius, inside the halo, drawn only where
  the head is at its own light.
- **T18.3** The six comments that still named `C92` corrected to `C94`, and the slice rendered
  again.

**Status.** Done — L49 (`C110`). The crash frames are what they were — 0 px at f129 — and both
beats read in the encode.

### T19 · The line's stray, the rule's one place, the board's matter

- **T19.1** The curve's dim gated on the dash's own progress: nothing while the head stands on
  its dock, the ridden stretch once it is off (`C111`).
- **T19.2** The Perceptron's ghost boxes gone, and its correction a step over the same six
  frames (`C112`).
- **T19.3** The board's solids given a finish that lives in the solid's own light, off by
  default, and its squares standing proud under a satin band (`C113`).

**Status.** Done — L50 (`C111`–`C113`). The stroke at 7.533 s is gone, the rule holds one place,
and the board is matter; no other frame moved.

### T20 · The slice's matter, second pass

- **T20.1** The Perceptron's intake contact and its strike residue, piled from the read:
  `s02-04` — the web's root-side links light as the chip enters, so the intake accepts the trial;
  `s02-09` — strike dust settles on the face as a faint residue to the verdict.
- **T20.2** Deep Blue's whole-board contact, its carried wakes and its empty seats: `s03-09` —
  pools, wakes, shades and empty seats carry the exchange across the whole board; `s03-04` — the
  carried wake holds its rest tier, so the three routes read on the board.
- Out of scope: every system (`film/systems/*`), the camera, the HUD, the gates; no new part
  family, token, beat or colour. Each entry's gate line is the entry's own, and this row does not
  restate it (`C129`).
- *Comes to:* one strip across a trial's intake and one across the board's exchange, named by
  frame, read to [the node pages](../../../reference/nodes/stage2/README.md) and [`aesthetic.md`](aesthetic.md); the seek test holds on
  each changed part.

**Status.** Done — L64 (`C129`, `R165`): `s02-04`, `s02-09`, `s03-09` landed; `s03-04` dropped, its rest tier already held by `C104`'s closed form. The batch's bench was `E20`.

### T21 · The film's pile read

- **T21.1** The reading that produced `work/ideas/**`: seven slice files, a `SPEC.md` and a
  `README.md`, 183 entries, indexed by the batch each pile belongs to. The read is not a build and
  decides nothing: no entry here is a device, a light or a beat until a `C` row takes it; the `C`
  rows decide.
- **T21.2** The shelf leaves at the stage's closing pass (`E21`); an entry not taken by a batch is
  named and not taken in that batch's row, and nothing stays in the tree as a copy.

**Status.** Done — `E21` retired; the shelf left with T25's close (`L69`).

### T22 · The slice's track and its air

- **T22.1** The shared pieces the two slots wear, piled from the read: `sys-01` — the arrival's
  pool rests on the face the head touches, reading the head's own light, the large one; `sys-14` —
  the pool warms the face's own tone, not only adds `ember`; `sys-09` — the loaded stretch of the
  world's ribbon cools ring by ring from the tail; `sys-16` — the CoC band's edge eases across the
  focus plane; `sys-28` — a far star band's short trail keeps its share.
- Out of scope: every other device (the other fifteen), every other slot, `timing.js`, any new node,
  beat, camera move, colour or type size; the HUD untouched; the two gates untouched. Each entry's
  gate line is the entry's own, and this row does not restate it (`C131`).
- *Comes to:* one strip of the arrival's pool on the Perceptron's slab face and one still of the
  hold's blur edge at `s02`, read to [`node2/space.md`](../../../reference/nodes/stage2/node2/space.md) and [`aesthetic.md`](aesthetic.md); the
  seek test holds on each changed part.

**Status.** Done — L65 (`C131`, `R167`).

### T23 · The trail's own seat on the head

- **T23.1** The shared dash trail, corrected on the two slots' own part: each ring stands where
  the head itself stood at that instant — station plus its hold travel and the dock ride — so the
  trail's last ring lands on the head's radius and bends in with it when the head parks; a point
  sampled on the curve stays behind on the ride.
- **T23.2** The stretch reads as a tail, not a stick: over the dash's trail time the ribbon narrows
  from the head's `HEAD_PX` 2.4 half-width to a point, and the tail-end light runs to true 0 with the
  width — no floor keeps a stub lit; neither end cuts hard.
- **T23.3** After the strike the wake cools to a cold hairline within 8–10 frames: a faint passage
  only, not a match for the board's grid, rings and decision line; after the hold's early frames it
  is essentially unreadable. The sparks stay the offline scatter they were.
- **T23.4** Once docked the trail keeps only the short run behind the parked head, outside the
  board's face or hugging the head; the stretch that crossed the face goes. The curve stub and the
  trail never read at one weight: the dash band folds into the line within the band's rest, the stub
  owns its own cool-out, and the hold keeps the wake's cold tier alone.
- Out of scope: every other device, every other slot, `timing.js`, any new node, layer, part, beat,
  camera move, colour or token; the HUD untouched; the two gates untouched; slot 5's arrival
  (`C26`) stands as it was; sys-09's ring-by-ring cool-out and its six-frame head-side hold stay.
- *Comes to:* one corrected trail on the slot 2 hold, read to [`aesthetic.md`](aesthetic.md) and
  [`node2/space.md`](../../../reference/nodes/stage2/node2/space.md); the seek test holds on the changed part; slot 5's arrival is re-verified
  against the pre-change still.

**Status.** Done — L66 (`C132`, `R168`).

### T24 · The rule line's two ends run out of ink

- **T24.1** The Perceptron's rule bar and its glow carry their own end alpha on the existing geometry:
  the outer end fades continuously to 0 over ~8 px just inside the slab's rim, so it never hangs past
  the edge in the air; the inner end softens the capsule's hard cap over 2–3 px, and its reach to the
  head keeps the measured ~160 px. The outer zero rides the line's own lean through the three poses;
  the ridge wall owns neither end and is untouched.
- Out of scope: every other device and slot, `timing.js`, any new node, layer, part, mesh, mask plane,
  beat, camera move, colour or token; brightness, colour, on-board length and position keep their
  measured values; the web links, the wake and the curve stub stand as they were; the HUD and the two
  gates untouched; slot 5's arrival (`C26`) stands as it was.
- *Comes to:* two inked ends on the slot 2 rule, read to [`aesthetic.md`](aesthetic.md) A13/A15/A18
  and [`space.md`](../../../reference/nodes/stage2/node2/space.md) · Slot 2; the seek test holds on the changed part; slot 5's arrival is
  re-verified byte-identical against the same-encoder still.

**Status.** Done — L67 (`C133`, `R169`).

### T25 · The shelf's exit, once

- **T25.1** The shelf read and the keep-set: 97 files and 31.8 MB under `work/stage2/`, sorted
  into the eight artifacts built to be read — the four pair strips and the four rule sheets —
  and the 89 working products around them: the raw frames, the 1:1 crops, the five ablation
  arms, the three read-out scripts and the three scripts at the shelf's root (`dbg.mjs`,
  `probe-trail.mjs`, `smoke.mjs`), none of them cited by a row. The keep-set named by path, byte
  and hash (`C135`).
- **T25.2** The move and the index: the eight to `renders/stage2-review/`; `runtime/renders.md`
  gains its eight rows — bytes, SHA-256 and path — and its shelf line re-read; `L64`–`L67` read
  as the day's record and their shelf named as retired here; the sheet's two dead `work/aes*`
  paths dropped to prose.
- **T25.3** The deletion: `before/`, `after/`, `attr/`, `rule/` (minus its four sheets),
  `iso-a/`, the three root scripts and the six directories — the shelf `T25.1` read (97 files,
  31.8 MB); 89 files and 29.0 MB gone; every `test ! -d` in the sheet's history now holds.
- **T25.4** The record: `L69`, this Status, `E25` retired and `P8` sealed, the sheet's Standing
  re-judged.
- Out of scope: every `film/` file, `timing.js`, the two probes, the tools, the film's grammar;
  the worktree's own residue — the `stage/2` branch and the empty `films/` folder — is a land
  chore and carries no row here.
- *Comes to:* `test ! -d work/stage2`; the eight exist under `renders/stage2-review/` with the
  hashes `renders.md` carries; `python tools/docs_links.py` 0 unresolved; `python
  tools/stage_check.py` zero for this stage.

**Status.** Done — L69 (`C135`, `R171`).

### T26 · The bench beside the folder

- **T26.1** The reading: what this stage's four batches left outside `stages/stage2/` — the `C94`
  look bench at `tmp/s2-c94/` (2,312 files, 643.9 MB: `beam-flare.js`, `beam-head.html` and the
  twelve experiment folders around them), the comparison and contact sheets of the closed lines
  at `tmp/cmp/`, `ref/`, `record2/`, `rigprobe/`, `p7-crops/`, `feishu-s2e/` and `s3b-*/`
  (124 files, 33.8 MB), and the attribution bench at `_scratch/attr/` (1,635 files, 217.8 MB:
  `analyze.py`, `analyze2.py`, `endpoints.py`, `masks.py`, `evidence/asis*`) — each read against
  the record: `git grep` returns nothing for every name, so no row cites a file there (`C136`).
- **T26.2** The deletion: the two folders and their files, the `C94` variant among them — `git
  ls-files` has no `beam-flare.js` and no `beam-head.html`, so what the tree keeps of the rejected
  pair is the row that rejected them; the sheets' clips are in `renders/`; every name `git grep`
  found empty stays empty (`C127`, `C136`).
- **T26.3** The worktree: `_scratch/attr/wt` (HEAD `6a6a592`, `film/devices/perceptron.js` and
  `film/layers/world.html` dirty) blocks the attribution folder, and its hunks are the person's
  word — committed on their branch and landed through `wt.py`, or dropped with `git worktree
  remove --force`; the folder goes after it (`C86`).
- **T26.4** The record: `L73`, this Status, `E26` retired and `P9` sealed, the sheet's Standing
  re-judged.
- Out of scope: the shelves beside the tree that are not this stage's — the later stages'
  benches (`_scratch/n5/`, `node9/`, `node7-*`, `node6-*`, `look*`, `n4*`, `s1315/`, `s15-*`,
  `s14-*`, `s13-rebuild/`, `pytest/`), the machine's caches (`*.tmp`, the 31 puppeteer profiles,
  `node-compile-cache/`, `edge-probe9/`), the downloaded `tmp/shell/` and a render's span; each is
  named by its owner's sheet or by the log row that runs it (`C86`, `C127`).
- *Comes to:* `test ! -d tmp/s2-c94` and `test ! -d _scratch/attr`; `git grep` for `p7-crops`,
  `feishu-s2e` and `s3b` empty; `python tools/docs_links.py` 0 unresolved; `python
  tools/stage_check.py` zero for this stage.

**Status.** Open — `E26` retired; all four named benches are absent on 2026-12-05, so `T26.2` has nothing left to delete and `T26.3` has no worktree; `T26.4` waits for its row.

### T27 · The code read a second time

- **T27.1** This stage's twelve `film/` files — the nine systems, `notes.js`, and the two devices —
  read again against `stage1/K20` and `stage1/K21`, from the standing reading's findings: the
  stand-ins of the record, the process narration, the stale sentences and the bare `C`/`K`/`A`
  rows paid — several cited the wrong row and were re-aimed by reading the clause — and the local
  why, the unit, the order and the pitfall kept; the review's eight false or stale statements
  corrected among them. 1,000 → 897 comment lines, comments only, no code line moved
  (`C137`; `E27`; `L70`).
- **T27.2** The dead and the owners: the unused names and the helpers with several definitions the
  reading found, each paid or entered as a debt with the stage that pays it — the 16807 closures
  by the shared `lcg`, the local clamps and eases by the shared `math.js`, `seeded` moved to its
  one owner `random.js`, two new modules the devices read; ten files, 100 lines written and 87
  removed, every frame byte-identical. Landed as two commits: the first, nine files, and the
  last — `sprites.js`, whose `seeded`'s three readers are stage 4's — after `stage4/T8.2`
  re-pointed them (`C137`; `E27.2`; `L71`).
- **T27.3** The four layer files `C138` named — `film/layers/world.html`, `beam.html`,
  `hud.html`, and the root `index.html` — read against `stage1/K20` and `stage1/K21`, the debt's
  payer: the same classes the first line paid, on the files the pass could not then touch — the
  task ids and the process narration, the record retellings, the stale and false sentences, the
  dead pointer, and the bare rows re-aimed by reading each clause — with the audit's keeps kept.
  251 → 231 comment lines, comments only, no code line moved (`C138`; `E27`; `L72`).
- Out of scope: any change to what a frame shows; a module or export a reader still has; a file
  another session had uncommitted when the pass was cut; the four unmounted devices, which are
  stage 5's reading; anything the grammar proof's `Out` names.
- *Comes to:* the debts' rows, `E27` retired and `L70`; then `T27.2`'s — `E27.2`, `L71`; then
  `T27.3`'s — `L72`.

**Status.** `T27.1` done — `L70` (`C137`, `R173`); `T27.2` done — `L71` (`C137`, `E27.2`), landed
in two commits, the last after `stage4/T8.2`; `T27.3` done — `L72` (`C138`, `E27`).
