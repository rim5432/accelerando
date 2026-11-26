# Stage 7 · The seams — the whole film, one shot

> Not open. Its design-time files are written: its tasks, what it builds under, what its design
> already rests on, and why.

> **The one question.** Is the whole film one shot?

In force: [`constraints.md`](constraints.md). Decisions and debts: [`choices.md`](choices.md).
Why: [`rationale.md`](rationale.md). Results: [`log.md`](../runtime/log.md). A line is finished
when it has a row in the log. Each line is worked as
[`agents/guides/rebuild-stage.md`](../../../agents/guides/rebuild-stage.md) says.

No look page. This pass keeps no reading of its own: the expression of the film, act by act and
node by node, is in the `design/aesthetic.md` of stages 0–6, and a seam is judged against those
readings — the picture at the join is read as the same shot the pages describe. A look question a
seam raises is a row of [`choices.md`](choices.md), not a page here.

## Its object

Every change of scene and every gate, from the first frame to the loop, seen together under one
lens: one take. The stage builds nothing new ([`choices.md`](choices.md) · C1). It finds every
place that does not read as the same shot, fixes it where it stands, and looks again.

**Takes from** the whole film, the timing table (`stage1/K8`), and the loop (`stage6/K2`).
**Hands on** a film that reads as one take end to end: `K6` of [`constraints.md`](constraints.md).

## Done means

- Each row of *In force* in [`constraints.md`](constraints.md) holds, and its check has run.
- The list of defects is empty, and each one that was on it names its fix in the log.
- The whole film's time at delivery quality is in the log (T1.3).
- `K6` holds: the person has watched the whole film at speed, with the sound off, and found no
  cut.
- `npm run check` is clean.
- Every debt is a row of `choices.md`, naming the stage that pays it.

## Tasks, in order

### T1 · The viewing, and the list

- **T1.1** The whole film at speed, with the sound off (`K5`). Every place that reads as a cut goes
  on a list under `runtime/`, with its time.
- **T1.2** Each change of scene on a strip across it, against its five steps (`K2`; the reference's
  are in [`tracks.md`](../../../reference/07_timeline/tracks.md), § 3). What drifts goes on the
  list.
- **T1.3** The whole film rendered once, whole, at delivery quality: its time in the log, and its
  seconds a frame by act. It is the number every pass after this one works within.

### T2 · The steps that drift

- **T2.1** Each drift fixed where it stands (`K1`).
- **T2.2** The strip taken again, and the line off the list.

### T3 · Velocity across the seams

- **T3.1** At each seam the picture arrives with a velocity and leaves with it (`K4`), measured on
  our frames as the reference's was measured on its own
  ([`camera.md`](../../../reference/08_notes/camera.md), *How to read the speeds*).
- **T3.2** No scene settles before the next one begins.

### T4 · The two anchors

- **T4.1** The beam never leaves the frame between scenes: it re-aims (`stage2/K5`). Its absences
  are the design's, and each is written.
- **T4.2** The HUD's fields never receive a transform (`stage2/K6`).

### T5 · The gates

- **T5.1** One line to a gate, as the design has them: the flash; the white-out of the whole frame;
  the fall; the black gaps — the capture has two, at 29.5 and 64.8 s — as many as the design keeps;
  the HUD's fade.
- **T5.2** Each gate on its accent, and each measured against it (`K3`). The picture's events
  against their pulses are the clock table, under `runtime/`; the sounds' offsets are stage 9's.

### T6 · The loop

- **T6.1** The seam of [`stage6`](../../stage6/design/plan.md) · T5.3, looked at again with
  everything joined to it.

### T7 · Hand-off

- **T7.1** The *hands on* rows of [`constraints.md`](constraints.md), each with its row in
  [`rationale.md`](rationale.md); the empty list under `runtime/`, named in the log.
