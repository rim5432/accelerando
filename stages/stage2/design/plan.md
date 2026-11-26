# Stage 2 · The slice — the grammar, once, at final quality

> Not open. Its design-time files are written: its tasks, what it builds under, what its design
> already rests on, and why. A line that names a node takes the design's; the rest stand as
> written.

> **The one question.** Does the grammar hold?

In force: [`constraints.md`](constraints.md). Decisions and debts: [`choices.md`](choices.md).
Why: [`rationale.md`](rationale.md). Results: [`log.md`](../runtime/log.md). A line is finished
when it has a row in the log. Each line is worked as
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

## Done means

- Each row of *In force* in [`constraints.md`](constraints.md) holds, and its check has run.
- The person has watched the animatic and agreed to the film's order and rhythm (`K14`), and has
  seen the two stills and agreed to the look (`K15`), before a device was built on either.
- The two nodes and the change between them play at speed across all six layers, against the temp
  track, and read as one shot.
- The seek test at every event of the change has its row in the log.
- The hardest move of the film (T10) has its cost at delivery quality in the log, and its frames
  under `runtime/`.
- `npm run check` is clean.
- Every debt is a row of `choices.md`, naming the stage that pays it.
- The person has watched it and agreed: this is the bar (`constraints.md` · K12).

## Tasks, in order

Each system's first line searches the registry before it is hand-built
([`roadmap.md`](../../roadmap.md), *Working a stage*).

### T1 · The base, finished

- **T1.1** The timing generator on the design's curve, speed law, grid and grammar: each node's
  window, its arrival pulse, and the events of the change before it; the two colour gates as
  frame runs (`g01`, `g02`), since `g03` is the HUD's exit and not a `GATES` row. *Comes to:* `K1`
  holds.
- **T1.2** The root composition mounts each system by its path into this stage's folder, in the
  stack's order, and every layer reads the one table. *Comes to:* `K2` holds; a change to one row
  moves every layer's frames.
- **T1.3** The seek test on the base.

### T2 · The grid and the temp track

- **T2.1** A click on the design's grid, and a placeholder bed had by the means the design named
  for the real one ([`choices.md`](choices.md) · C4). It is the proof of that means: an accent of
  the bed placed where the grid says, measured to half a frame. Where the means cannot do it, the
  row says so, and the design's means is changed. *Comes to:* `K8` holds; the measurement is a row
  in the log.
- **T2.2** Each arrival of the slice on a pulse the design allows; each title's decode on the
  offbeat before it.

### T3 · The animatic — the whole film, flat

- **T3.1** Every node of the design's table a still card at its window: its date, title and
  subtitle in the HUD's places, the beam's head travelling on the clock, against the temp track.
  No device.
- **T3.2** Watched whole, at speed, by the person, before any device is built. What it shows of
  the order, the clock or the copy is corrected in the design files, and is a row in
  [`choices.md`](choices.md). *Comes to:* `K14` holds.

### T4 · The look, seen — two stills

- **T4.1** Each of the slice's two nodes as one still at final quality: stand-in geometry in the
  design's palette, light and type (`stage1/K10`).
- **T4.2** Looked at by the person before a system is built to that look. *Comes to:* `K15` holds;
  the stills under `runtime/`, named in the log.

### T5 · The void and the camera

- **T5.1** The star field in three depth bands: dots when still, rain along a real move, and still
  under a warp.
- **T5.2** The camera's hold, and its first move. *Comes to:* `K3` holds.
- **T5.3** A frame sought on its own equals the same frame after its neighbours.

### T6 · The device slot

- **T6.1** One device on stage at a time. *Comes to:* `K4` holds.
- **T6.2** It arrives out of focus and pulls in, and it leaves as a smear. *Comes to:* `K7` holds.

### T7 · The beam

- **T7.1** The head parks on a point of the device and re-aims: in 0.2–0.5 s in the reference,
  ours as the design's grammar says. *Comes to:* `K5` holds, as far as the head.
- **T7.2** The line, from the head to an edge of the frame; the glow on the head; a capsule as long
  as its step while it moves.
- **T7.3** Its jobs, as far as the slice wears them: to point, and to travel
  ([`choices.md`](choices.md) · C7).

### T8 · The HUD

- **T8.1** The odometer: one number, seen through per-digit reels. It holds, and it rolls — a short
  roll and a long one — and the last reel lands last.
- **T8.2** The decoder: the title laid out whole, centred, and revealed one glyph a frame from the
  left.
- **T8.3** The subtitle's fade in, and the old title's and subtitle's fade out — 0.13 s in the
  reference; ours as the design's grammar says.
- **T8.4** A frame sought into the middle of a roll or a decode shows the same thing every time.
  *Comes to:* `K6` holds.

### T9 · The post chain, as far as the slice wears it

- **T9.1** The shutter on what moves: stars and head as segments on the 2D layer; the 3D layer by
  the sub-frame samples stage 0 measured; the HUD crisp above it. On the DOM movers the stack's
  own blur is tried first (`data-motion-blur`), and a row in the log says whether it was kept.
- **T9.2** The glow, on the head alone: per element, never over the whole frame.
- **T9.3** The arrival pull, made by the blur by depth ([`choices.md`](choices.md) · C5).

### T10 · The hardest move of the film, on stand-in content

- **T10.1** The handoff from line to curve: the line the film has ridden and the curve the reveal
  shows, continuous in place, angle and glow at the instant they meet.
- **T10.2** A fly-through over terrain, with the shutter and the blur by depth.
- **T10.3** Cost of each, at delivery quality. *Comes to:* two numbers in the log; `K13` holds.
- **T10.4** The seek test on each.

### T11 · The node change, once

- **T11.1** The five steps, read from one row of the table: the odometer starts and the old device
  leaves · the old copy clears · the gap — the head darts, and the streak layer is redrawn · the
  new title decodes · the arrival. *Comes to:* `K10` holds.
- **T11.2** The seek test at every event of the change.

### T12 · Two nodes, at final quality

- **T12.1** The first, by layer: its device, its camera, what the beam does in it, its copy and its
  dates, its effects, its sound events. Slot 2, 1958 Perceptron, from the design's row
  (`stage1/C9`).
- **T12.2** The second, by layer: slot 3, 1997 Deep Blue (`stage1/C10`).
- **T12.3** Both, with the change between them, watched at speed against the temp track.

### T13 · Hand-off

- **T13.1** The *hands on* rows of [`constraints.md`](constraints.md), each with its row in
  [`rationale.md`](rationale.md).
- **T13.2** The bar: the frames the person agreed to, kept under `runtime/` and named in the log
  (`K12`).
