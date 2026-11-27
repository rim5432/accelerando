# Stage 3 · The first act — Our games, complete across every layer

> Not open. Its design-time files are written: its object, its gate, its order, what it builds
> under, what its design rests on, and why. Its nodes are the design's. Its tasks are cut when it
> opens.

> **The one question.** Does each node stand?

In force: [`constraints.md`](constraints.md). Decisions and debts: [`choices.md`](choices.md).
Why: [`rationale.md`](rationale.md). Look and expression: [`aesthetic.md`](aesthetic.md). The
set per station: [`space.md`](space.md); the camera per slot: [`camera.md`](camera.md); the
frames each rests on: [`evidence.md`](evidence.md).
Results: [`log.md`](../runtime/log.md). A line is finished
when it has a row in the log. Each line is worked as
[`agents/guides/rebuild-stage.md`](../../../agents/guides/rebuild-stage.md) says.

## Its object

Our first act, *Our games*, slots 2–5: each of its nodes complete across every layer, and the
act playing from its entry to its exit. The slice has built the systems; an act only fills them.

**Takes from** the slice (`stage2/K3` to `stage2/K12`) and the design's node table for the act
(`stage1/K7` to `stage1/K11`), with the rows for its two nodes (`stage1/C11`, `stage1/C12`).
**Hands on** the act's nodes and the mechanisms first built in it:
`K9`, `K10` of [`constraints.md`](constraints.md).

The set each station carries is written in [`space.md`](space.md), the camera that serves it in
[`camera.md`](camera.md), the expression each slot reads in [`aesthetic.md`](aesthetic.md), and
the reference frames both rest on in [`evidence.md`](evidence.md).
The plan names the work each slot does; it carries no set dimension and no camera magnitude, and
cites the page that owns each value rather than restating it
(`stage1/design/constraints.md` · K15; [`constraints.md`](constraints.md) · K19).

## Design pages

The stage's explanatory pages, and what each task reads them for. The plan enters through this
table; no line below restates a value the page owns
(`stage1/design/constraints.md` · K17; [`constraints.md`](constraints.md) · K19).

| Page | What it explains | Tasks that read it | Records that admit and bind it |
|---|---|---|---|
| [`space.md`](space.md) | The two stations: set family, geometry, extent on screen, depth band, support · ground · void, light, occlusion, entrance · exit, rhymes, what the geometry affords | T2.1, T3.1 | C6, C9, C12, C10; K13, K20 |
| [`camera.md`](camera.md) | Each slot's shot list and path states, the speed, zoom and roll bands, focus, motion blur, anchors, transition out, why the set entails the move, and the camera's own world path (the path-curve block) | T1.1, T2.2, T3.2 | C7, C13, C14, C9, C10; K5, K14, K15, K17, K20, K21 |
| [`evidence.md`](evidence.md) | The two ledger rows and slot 5's state boundaries: arrival, hold, departure, still, set observed, measured row, our side, difference, status | T2.2, T3.2 | C8; K16, K18, K20 |
| [`aesthetic.md`](aesthetic.md) | The expression each slot reads as: imagery, materials, animation language, camera motive, sound, curve, the check | T1.1, T2.4, T3.4 | C5; K12, K20 |

## Staging and camera

One row per slot: the set task, the camera task, the test the line passes, and the page that
owns the numbers. No speed or size is typed here; each value lives in the page the row points to.

| Slot | Set task | Camera task | The test | Pointer |
|---|---|---|---|---|
| 4 · AlexNet | Build the halftone cat, the two cube stacks and the three class bars on the lit-solid stack, placed and lit as the station's set | Arrive on the arrival pulse; lift the assembly through the stay; the leave counter-state at the node's end; hold the head on its park and the HUD fixed | A still off sound shows the cat sliced to the bars; a strip across the window shows the lift and the leave; the ledger row carries arrival, hold and departure frames | [`space.md`](space.md) · Slot 4; [`camera.md`](camera.md) · Slot 4; [`evidence.md`](evidence.md) · slot 4 |
| 5 · AlphaGo | Build the board slab, the stones played one after another, and the ring on the board plane; the stones' scale at the skim is the station's own | Drop onto the board; hold; slow push; dive with the one named roll; skim between the stones; macro hold on the ring; rise as the board drops away | A still shows stones placed and the ring about one group; a strip shows the five beats and the banded depth blur; the ledger row shows each state's boundary frames | [`space.md`](space.md) · Slot 5; [`camera.md`](camera.md) · Slot 5; [`evidence.md`](evidence.md) · slot 5 |

## Done means

- Each row of *In force* in [`constraints.md`](constraints.md) holds, and its check has run.
- The act plays at speed from its entry to its exit, against the temp track.
- Each node makes its claim with the copy off and the picture blurred, and its device performs its
  verb on a strip across it.
- Each slot's ledger row in [`evidence.md`](evidence.md) carries its arrival, hold and departure
  frames and its still; no camera row is admitted before the row is complete
  (`stage1/design/constraints.md` · K16; [`constraints.md`](constraints.md) · K18).
- Each set dimension stands in [`space.md`](space.md) and each camera magnitude in
  [`camera.md`](camera.md); [`aesthetic.md`](aesthetic.md) and this plan carry neither
  (`stage1/design/constraints.md` · K15; [`constraints.md`](constraints.md) · K19).
- The *Design pages* table above names every page; each page names back the tasks, the `C` rows,
  the `K` rows and the rationale rows it answers to (`stage1/design/constraints.md` · K17, K18;
  [`constraints.md`](constraints.md) · K20).
- The head probe has its cost and its frames in the log.
- The act's cost at delivery quality, by node, is in the log.
- Each of the act's own rows — `K5` to `K8` and `K13` to `K21` — is answered in the film or in `choices.md`.
- `npm run check` is clean.
- Every debt is a row of `choices.md`, naming the stage that pays it.
- The person has watched the act.

## Debts this stage pays

- `stage0/C34` — the field's count: the 240,000-box rung is an upper bound priced at stage 0; this
  stage decides the count its device layer needs against that ladder.
- `stage0/C37` — the camera's near/far: stage 0's probe used `0.05 / 5000`; this stage sets the
  device layer's real ranges and tightens them if the depth gather bands.
- `stage0/C38` — the half-resolution gather: only if the 26 px number misses the per-frame budget.
- `stage0/C53` — the 3D focus pull, and the shutter and the depth blur on one frame: stage 0 proved
  each effect alone; this stage composes them for the arrival.
- `C14` — slot 4's lift and slot 5's five-beat board path, with their poses and arrival
  derivatives, are designed and not yet placed; this stage's camera task at the open poses them.

## The order

0. **The head probe.** The hardest move of the act, before the first batch (`K1`).
1. **By batch, in time order. In a batch, by node. In a node, by layer** (`K2`). A node is joined
   to the one before it as it arrives.

## Tasks, in order

Cut when the stage opens ([`choices.md`](choices.md) · C3): a task is one node's piece of one
layer, and what belongs to no one node is a task by itself. What stands now:

### T1 · The head probe — a dive into a board, and a blur by depth inside one scene

- **T1.1** On stand-in content, at delivery quality: a camera dives to a surface with a roll, then
  travels low across it, and what is near is soft while what is far is sharp, the camera still.
  The move is the slot 5 camera: its shot list and states are [`camera.md`](camera.md) · Slot 5,
  its expression in [`aesthetic.md`](aesthetic.md) · *Slot 5 · AlphaGo*, *The camera language*.
- **T1.2** Cost. *Comes to:* seconds per frame, at `--quality draft` and at `--quality delivery`.
- **T1.3** The seek test.

### T2 · Slot 4 · AlexNet

- **T2.1** Set. The halftone cat, the two cube stacks and the three class bars on the lit-solid
  stack, placed and lit to [`space.md`](space.md) · Slot 4; the two mechanisms first built here —
  the image drawn through layers, the bars that grow to a head.
- **T2.2** Camera. The arrival on the arrival pulse, the lift through the stay, the leave
  counter-state at the node's end, the head on its park and the HUD fixed; the path and its
  magnitudes are [`camera.md`](camera.md) · Slot 4, its world poses, curvature and length in
  [`camera.md`](camera.md) · Slot 4 · The path curve, checked against the
  [`evidence.md`](evidence.md) ledger row.
- **T2.3** Copy. The HUD strings the node table gives it; no figure outside the subtitle's pair.
- **T2.4** Check. A still off sound and a strip across the window, set beside
  [`aesthetic.md`](aesthetic.md) · Slot 4.

### T3 · Slot 5 · AlphaGo

- **T3.1** Set. The board slab, the stones played one after another, the ring on the board plane;
  the stones' scale at the skim is [`space.md`](space.md) · Slot 5.
- **T3.2** Camera. The drop, the hold, the slow push, the dive with the one named roll, the skim,
  the macro hold on the ring, the rise; the path, state boundaries and magnitudes are
  [`camera.md`](camera.md) · Slot 5, its world poses, curvature and length in
  [`camera.md`](camera.md) · Slot 5 · The path curve, checked against the
  [`evidence.md`](evidence.md) ledger row and its state-boundary table.
- **T3.3** Copy. The HUD strings the node table gives it; the move is unnamed.
- **T3.4** Check. A still off sound and a strip across the window, set beside
  [`aesthetic.md`](aesthetic.md) · Slot 5.

## The act's nodes

Slots 2–5, 12.8 s of the film's 91.3. Slots 2–3 are the slice's; this stage builds slots 4–5 in
one batch. Its stack is lit solids.

| Slot | Window | Date · Title | The claim | The device and the verb | The camera |
|---|---|---|---|---|---|
| 2 | 112–224 · 112 f | 1958 · "Perceptron" | "Failed guesses correct its weights until it sorts." | A grid slab, two ring-node clusters; verb *fire* | Still, mid |
| 3 | 224–304 · 80 f | 1997 · "Deep Blue" | "Beats the reigning world champion, 3.5 to 2.5." | A chessboard, a white move ring; verb *move* | Push to the rim, then slide along the board ([`stage2/design/camera.md`](../../stage2/design/camera.md) · Slot 3) |
| 4 | 304–400 · 96 f | 2012 · "AlexNet" | "15.3% top-5 error against 26.2% for classical." | A halftone cat, feature cubes, class bars; verb *classify* | A lift, then the leave counter-state |
| 5 | 400–496 · 96 f | 2016 · "AlphaGo" | "Beats Lee Sedol four to one in Seoul." | A Go board; a ring at move 37, staging in the block; stones played | A dive with a roll; a skim between the stones; a hold; a rise |

This stage builds the act in one batch, slots 4–5, on the lit-solid stack; slots 2–3 are the slice,
carried over as they stand. The look each slot builds to is [`aesthetic.md`](aesthetic.md): slot 4
reads *Slot 4 · AlexNet* — *The imagery*, *The animation language*, *The camera language*; slot 5
reads *Slot 5 · AlphaGo*, the same sections, with *The sound* and *The curve*. The station's
geometry and extent are [`space.md`](space.md) · Slots 4–5, the camera path and its magnitudes
[`camera.md`](camera.md) · Slots 4–5, and the reference frames both were checked against
[`evidence.md`](evidence.md).

The head probe is T1, cut at the open: the dive-and-roll into a board with a depth blur inside one
scene, slot 5, on stand-in content at delivery quality.

First built here, each with the node that needs it (`K3`, `K9`): an image drawn through layers;
bars that grow to a head; a dive with a roll and a skim; a blur by depth inside one scene; rain
tilted along a rise.
