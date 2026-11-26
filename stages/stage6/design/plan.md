# Stage 6 · The frame — the opening, the credit, the reveal, the loop

> Not open. Its design-time files are written: its tasks, what it builds under, what its design
> already rests on, and why. Its lines take the design's ending.

> **The one question.** Are the beginning and the end one object?

In force: [`constraints.md`](constraints.md). Decisions and debts: [`choices.md`](choices.md).
Why: [`rationale.md`](rationale.md). Results: [`log.md`](../runtime/log.md). A line is finished
when it has a row in the log. Each line is worked as
[`agents/guides/rebuild-stage.md`](../../../agents/guides/rebuild-stage.md) says.

## Its object

The film's frame: the state the loop lands in, and the travel that lands there. The opening is a
miniature of the ending — the destination first, then the whole seen at a distance, hanging on the
line — and the ending pays for it: the line the film has ridden is shown to be the curve. Its five
scenes — the opening, the rewind, the credit, the reveal, the loop, slots 0, 1, 19, 20 and 21 — are
one batch: frames 0–112 and 2432–2739, 13.966 s
([`stage1/design/choices.md`](../../stage1/design/choices.md) · C7, C8, C26–C28).

**Takes from** every act, for each node's place on the curve; the voxel world (`stage5/K10`); and
the handoff the slice proved on stand-in content (`stage2/K13`). **Hands on** the loop measured and
the curve as an object: `K10`, `K11` of [`constraints.md`](constraints.md).

## Done means

- Each row of *In force* in [`constraints.md`](constraints.md) holds, and its check has run.
- The opening is a miniature of the ending.
- The reveal is fair: `K5` and `K6` hold.
- The last twelve seconds run into the first two, and the person has watched them do it.
- `npm run check` is clean, and the seek test holds across the seam.
- Every debt is a row of `choices.md`, naming the stage that pays it.

## Tasks, in order

The order is the order of dependence ([`choices.md`](choices.md) · C2): the opening is the
landing, so it is fixed first; the travel that lands in it is built towards it.

### T1 · The opening — the state the loop lands in

- **T1.1** Ground level in the generated world: a glide forward with a slight right turn. Slot 0,
  frames 0–64.
- **T1.2** The drop back until the island is a whole disc, hanging on the line: ×0.67 by the slot's
  end.
- **T1.3** What hangs under the island, as the design answers it (`K9`;
  [`choices.md`](choices.md) · C4).
- **T1.4** The HUD comes in as the design has it: the year at 1.4 s (frame 42), low and large, and
  no title.

### T2 · The rewind

- **T2.1** The island falls away, and the picture is black.
- **T2.2** The odometer runs back to the origin — 2026 to 1950 — in slot 1, frames 64–112, and the
  head flies against the film's direction.
- **T2.3** The launch into the first node: a ring of red circles round the head, once in the film.

### T3 · The credit

- **T3.1** The climb up the beam, ×3.3, content falling. Slot 19, frames 2432–2528.
- **T3.2** Our credit line, and our name for what made the film (`K8`): "Built with HyperFrames and
  AI coding assistance." / "Every claim checked against its source." (C33).
- **T3.3** The HUD goes in the first 21 frames of the reveal's slot — f2528–f2548 — the title and
  the subtitle first, the year last.

### T4 · The reveal

- **T4.1** The curve as an object of the 3D scene, built at `stages/stage6/features/curve/` from
  the design's clock and the table of the nodes' places (`K6`, `K11`). One curve, no flat backdrop.
- **T4.2** The pull-back to the whole curve — ×0.34, then the warp to ×0.052 across slot 20,
  frames 2528–2688 — accelerating, then easing out.
- **T4.3** The line opens from edge-on to face-on (0.54 s in the reference): the handoff of
  [`stage2`](../../stage2/design/plan.md) · T10.1, on the real curve. *Comes to:* `K5` holds.
- **T4.4** The axis, labelled in our dates — 1950 · 1970 · 1990 · 2010 · 2026 — and nothing else on
  it: no marker per node, no pulse (C27).
- **T4.5** The hold, two seconds dead, with nothing moving (`K7`).

### T5 · The dive and the loop

- **T5.1** The dive into the last node — ×57 over slot 21's 51 frames, its zoom rate doubling every
  0.2 s — with the shutter at its fullest.
- **T5.2** The landing: the opening's glide, entered at the opening's own speed. *Comes to:* `K2`
  and `K3` hold.
- **T5.3** The seam measured: the last four frames against the first four, in position and in
  speed. *Comes to:* `K4` holds; the frames under `runtime/` (`K10`).

### T6 · Hand-off

- **T6.1** The *hands on* rows of [`constraints.md`](constraints.md), each with its row in
  [`rationale.md`](rationale.md).
