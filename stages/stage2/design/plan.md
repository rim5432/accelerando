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
node is held to.

**Takes from** the design's first two nodes, its clock and its look (`stage1/K7` to `stage1/K10`),
and the stack as stage 0 proved it (`stage0/K1` to `stage0/K5`). **Hands on** the six systems, the
node change, the HUD's places, the bar, and the hardest move proven: `K9` to `K13` of
[`constraints.md`](constraints.md).

## Done means

- Each row of *In force* in [`constraints.md`](constraints.md) holds, and its check has run.
- The two nodes and the change between them play at speed across all six layers, against the temp
  track, and read as one shot.
- The seek test at every event of the change has its row in the log.
- The hardest move of the film (T10) has its cost at delivery quality in the log, and its frames
  under `runtime/`.
- `npm run check` is clean.
- Every debt is a row of `choices.md`, naming the stage that pays it.
- The person has watched it and agreed: this is the bar (`constraints.md` · K12).

## Tasks, in order

### T1 · The base, finished

- **T1.1** The timing generator on the design's curve, speed law and grid: each node's window, its
  arrival pulse, and the events of the change before it. *Comes to:* `K1` holds.
- **T1.2** The root composition mounts each system by its path into this stage's folder, in the
  stack's order, and every layer reads the one table. *Comes to:* `K2` holds; a change to one row
  moves every layer's frames.
- **T1.3** The seek test on the base.

### T2 · The void and the camera

- **T2.1** The star field in three depth bands: dots when still, rain along a real move, and still
  under a warp.
- **T2.2** The camera's hold, and its first move. *Comes to:* `K3` holds.
- **T2.3** A frame sought on its own equals the same frame after its neighbours.

### T3 · The device slot

- **T3.1** One device on stage at a time. *Comes to:* `K4` holds.
- **T3.2** It arrives out of focus and pulls in, and it leaves as a smear. *Comes to:* `K7` holds.

### T4 · The beam

- **T4.1** The head parks on a point of the device and re-aims: in 0.2–0.5 s in the reference.
  *Comes to:* `K5` holds, as far as the head.
- **T4.2** The line, from the head to an edge of the frame; the glow on the head; a capsule as long
  as its step while it moves.
- **T4.3** Its jobs, as far as the slice wears them: to point, and to travel
  ([`choices.md`](choices.md) · C7).

### T5 · The HUD

- **T5.1** The odometer: one number, seen through per-digit reels. It holds, and it rolls — a short
  roll and a long one — and the last reel lands last.
- **T5.2** The decoder: the title laid out whole, centred, and revealed one glyph a frame from the
  left.
- **T5.3** The subtitle's fade in, and the old title's and subtitle's fade out — 0.13 s in the
  reference.
- **T5.4** A frame sought into the middle of a roll or a decode shows the same thing every time.
  *Comes to:* `K6` holds.

### T6 · The post chain, as far as the slice wears it

- **T6.1** The shutter on what moves: stars and head as segments on the 2D layer; the 3D layer by
  the sub-frame samples stage 0 measured; the HUD crisp above it.
- **T6.2** The glow, on the head alone: per element, never over the whole frame.
- **T6.3** The arrival pull, made by the blur by depth ([`choices.md`](choices.md) · C5).

### T7 · The grid and the temp track

- **T7.1** A click on the design's grid and a placeholder bed
  ([`choices.md`](choices.md) · C4). *Comes to:* `K8` holds.
- **T7.2** Each arrival of the slice on a pulse the design allows; each title's decode on the
  offbeat before it.

### T8 · The node change, once

- **T8.1** The five steps, read from one row of the table: the odometer starts and the old device
  leaves · the old copy clears · the gap — the head darts, and the streak layer is redrawn · the
  new title decodes · the arrival. *Comes to:* `K10` holds.
- **T8.2** The seek test at every event of the change.

### T9 · Two nodes, at final quality

- **T9.1** The first, by layer: its device, its camera, what the beam does in it, its copy and its
  dates, its effects, its sound events. The design's node
  ([`choices.md`](choices.md) · C2); the reference's first is the illustration.
- **T9.2** The second, by layer.
- **T9.3** Both, with the change between them, watched at speed against the temp track.

### T10 · The hardest move of the film, on stand-in content

- **T10.1** The handoff from line to curve: the line the film has ridden and the curve the reveal
  shows, continuous in place, angle and glow at the instant they meet.
- **T10.2** A fly-through over terrain, with the shutter and the blur by depth.
- **T10.3** Cost of each, at delivery quality. *Comes to:* two numbers in the log; `K13` holds.
- **T10.4** The seek test on each.

### T11 · Hand-off

- **T11.1** The *hands on* rows of [`constraints.md`](constraints.md), each with its row in
  [`rationale.md`](rationale.md).
- **T11.2** The bar: the frames the person agreed to, kept under `runtime/` and named in the log
  (`K12`).
