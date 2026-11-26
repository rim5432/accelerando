# Stage 10 · Lock and delivery — every line right

> Not open. Its design-time files are written: its tasks, what it checks under, what its design
> already rests on, and why.

> **The one question.** Is every line right?

In force: [`constraints.md`](constraints.md). Decisions and debts: [`choices.md`](choices.md).
Why: [`rationale.md`](rationale.md). Results: [`log.md`](../runtime/log.md). A line is finished
when it has a row in the log. Each line is worked as
[`agents/guides/rebuild-stage.md`](../../../agents/guides/rebuild-stage.md) says.

No look page. Lock reads every page of stages 0–6 at the gate and owns none: what the film looks
like, node by node and act by act, is theirs, and this pass only asks whether the built picture
still says it. A page wrong on this pass's evidence is corrected in the stage that owns it, by a
row there.

## Its object

The film, checked against everything it was meant to be, and delivered. Nothing in it changes
here ([`choices.md`](choices.md) · C1). What is found wrong is a row in `choices.md`: a debt with
the stage that pays it, or a departure written as deliberate.

**Takes from** the film with its sound (`stage7/K6`, `stage9/K6`). **Hands on** the film,
delivered: `K6` of [`constraints.md`](constraints.md).

## Done means

- Each row of *In force* in [`constraints.md`](constraints.md) holds, and its check has run.
- Each of the six properties of the spine has its row of evidence (`K2`).
- The comparison with the reference has no unclassified difference (`K3`).
- The film is delivered (`K6`), and published or shared only if the person asks (`K5`).
- `npm run check` is clean.

## Debts this stage pays

- `stage0/C36` — the half-float fallback: both effects assume a renderable half-float target, and
  no LDR path exists. This stage checks the delivery machine's extensions before it renders there.

## Tasks, in order

### T1 · The spine

- **T1.1** One take: the whole film watched at speed, and the list of
  [`stage7`](../../stage7/design/plan.md) taken again.
- **T1.2** The curve is the clock: the table is the generator's output, and no window is typed.
- **T1.3** The device carries the meaning: each node's claim read from a blurred still, with the
  sound off.
- **T1.4** Scale only rises: each node's device against the one before it, in generality.
- **T1.5** Seekable, not real-time: frames sought out of order against the same frames played in
  order, over the whole film.
- **T1.6** Match only what was measured: each difference ruled first against a time-base offset, a
  sampling gap and an unmeasured value.
- **T1.7** A row to each in the log: the frames, the instrument, the verdict (`K2`).

### T2 · Ours against the reference

- **T2.1** A pair of frames at each arrival and each gate, ours and the reference's, on the capture
  clock, under `reference/10_verify/`.
- **T2.2** Each difference classified ([`choices.md`](choices.md) · C2), and each real one a row in
  `choices.md` (`K3`).

### T3 · The render

- **T3.1** The whole film rendered at delivery quality. *Comes to:* the file, its size, and the time
  it took, in the log.

### T4 · QC

- **T4.1** The format, on the rendered file (`K4`): 1080 × 1920, 30 fps, 2739 frames, 91.3 s.
- **T4.2** Sound against picture, at every event on the grid.
- **T4.3** The loop seam, on the rendered file.

### T5 · Delivery

- **T5.1** The film delivered as the person asks, and published or shared only if they ask (`K5`).
  *Comes to:* the delivered file's spec in the log — container, codec, picture, sound, loudness —
  and where it was put.

### T6 · Close

- **T6.1** Every debt names the stage that pays it, or is paid.
- **T6.2** The *hands on* rows of [`constraints.md`](constraints.md), each with its row in
  [`rationale.md`](rationale.md).
