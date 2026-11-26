# Stage 8 · Polish — the whole film, one thing to a pass

> Not open. Its design-time files are written: its tasks, what it works under, what its design
> already rests on, and why.

> **The one question.** Where is it still weak?

In force: [`constraints.md`](constraints.md). Decisions and debts: [`choices.md`](choices.md).
Why: [`rationale.md`](rationale.md). Results: [`log.md`](../runtime/log.md). A line is finished
when it has a row in the log. Each line is worked as
[`agents/guides/rebuild-stage.md`](../../../agents/guides/rebuild-stage.md) says.

No look page. Polish works a weakness the pages of stages 0–6 already name: what is weak is read
against their *The imagery*, *The camera language* and *The expression*, and a change to a look
there is a row of [`choices.md`](choices.md) that names the page it changes. This pass keeps no
reading of its own.

## Its object

The film, continuous, made good. No content is added and none is taken away
([`choices.md`](choices.md) · C1). Each pass looks at the whole film for one thing, and changes
only that. It is the fine cut: what stands between a film that works and one that is finished.

**Takes from** a film that reads as one take (`stage7/K6`). **Hands on** a film ready to lock:
`K6` of [`constraints.md`](constraints.md).

## Done means

- Each row of *In force* in [`constraints.md`](constraints.md) holds, and its check has run.
- The curve of light over the whole film matches the design's intent: dark where it is dark, lit
  where it presents a device, white only at the gates.
- Scale only rises, read as generality, from the first node to the last.
- The person's notes have each been answered, in the film or by a row in `choices.md`.
- `npm run check` is clean.
- Every debt is a row of `choices.md`, naming the stage that pays it.

## Debts this stage pays

- `stage0/C54` — the accumulation path's missing MSAA: every shutter frame at N≥1 is accumulated
  into a single-sample target, so its edges are not antialiased. This stage's final-quality render
      chooses the fix — supersampling the accumulation or resolving it with MSAA — and measures it.

## Tasks, in order

The passes, in this order ([`choices.md`](choices.md) · C2).

### T1 · Rhythm and easing

- **T1.1** Every arrival, exit and move on a strip: it arrives with a velocity, it eases as the
  design's curve says, and no two tweens write one property against each other. *Comes to:* an
  audit run in the page over the pass's frames, listing every target that has two active tweens on
  one property, and its list is empty.
- **T1.2** Each hold: still where the design says still, and moving where it says moving.

### T2 · The camera

- **T2.1** One pass with the copy off: each move earns its keep, or goes. A move that is kept has its
  motive in the plan of its node.

### T3 · The devices

- **T3.1** Each device's verb, on a strip with the copy off and on a still blurred.
- **T3.2** Each arrival and each exit an event.
- **T3.3** Each device against the one before it, in time order, on one sheet: its generality not
  below the one before it, read as [`roadmap.md`](../../roadmap.md) says of *Scale rises*.

### T4 · Copy and type

- **T4.1** Each string at its size, on its own ground (`K4`).
- **T4.2** Each decode and each typed beat on a strip: a glyph a frame where the design says so, and
  nothing smeared that is to be read at that moment.

### T5 · Light and material

- **T5.1** One still from the middle of every node, as one sheet: the curve of light over the whole
  film.
- **T5.2** Each material family against its one model, as `frame.md` names it: wireframes, voxels,
  tubes, lit boards, panels.

### T6 · The deltas

- **T6.1** Each delta recorded in the design, one to a line: closed, or re-recorded as deliberate
  (`K3`).

### T7 · Cost

- **T7.1** The whole film costed again at delivery quality, after the passes (`K5`). *Comes to:*
  seconds per frame, by scene, in the log, beside stage 7's number.

### T8 · Hand-off

- **T8.1** The *hands on* rows of [`constraints.md`](constraints.md), each with its row in
  [`rationale.md`](rationale.md); the sheet of T5.1 under `runtime/`, named in the log.
