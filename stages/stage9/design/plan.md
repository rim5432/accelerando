# Stage 9 · Sound — the bed, the events, the mix

> Not open. Its design-time files are written: its tasks, what it builds under, what its design
> already rests on, and why.

> **The one question.** Does every change have a sound?

In force: [`constraints.md`](constraints.md). Decisions and debts: [`choices.md`](choices.md).
Why: [`rationale.md`](rationale.md). Results: [`log.md`](../runtime/log.md). A line is finished
when it has a row in the log. Each line is worked as
[`agents/guides/rebuild-stage.md`](../../../agents/guides/rebuild-stage.md) says.

No look page. The sound's expression is read in each page's *The sound* — the bed under a node, an
accent at its arrival, what the score withholds — and this stage builds that bed to those readings.
A sound that changes what a page says is a row of [`choices.md`](choices.md), and the page is
corrected where it stands.

A pilot for stage 2's two holds was worked before the open, and belongs here:
[`../work/sound-lab/README.md`](../work/sound-lab/README.md) — a cue sheet, a score generated on the
film's Csound orchestra ([`../../../film/audio/soundtrack.csd`](../../../film/audio/soundtrack.csd),
split by element under `film/audio/orchestra/`) and one rendered sketch, for the devices' own beats
and the head's dash. It proposes a `beat` event and a wider `dart`; both are rows of
[`choices.md`](choices.md) when the stage opens. It is a work bench, not a plan line: nothing in it
is in force, and stage 2 links to it without changing its *The sound*.

## Its object

Our soundtrack, on the picture the design timed and the stages built: one bed that never stops,
and a sound to each change of scene and each typed beat, on the picture's clock. The reference's
sound is off limits as material, and useful in one way: as a map of when things happen.

**Takes from** the picture ready to lock, the timing table, and the design's event map
(`stage1/K11`). **Hands on** the film with its sound, and the table of offsets: `K6` of
[`constraints.md`](constraints.md).

## Done means

- Each row of *In force* in [`constraints.md`](constraints.md) holds, and its check has run.
- The mix has the character the design decided, and its difference from the reference's profile is
  a row in `choices.md`.
- `npm run check` is clean, audio included.
- Every debt is a row of `choices.md`, naming the stage that pays it.
- The person has heard the whole film, and each fault it showed in the picture is answered: by a
  change recorded in `choices.md`, with the offsets taken again, or by a debt (`K5`).

## Tasks, in order

### T1 · The bed

- **T1.1** The bed, had as the design said: one unbroken piece from the first frame to the last
  (`K1`).
- **T1.2** Its great events meet the film's — in the reference, the drop, the return, the hole and
  the hit, and the fade; ours as the design has them.

### T2 · The events

- **T2.1** One sound to a kind of change, from the design's event map: a change of scene, a typed
  beat, each gate ([`choices.md`](choices.md) · C2).
- **T2.2** Each placed on the picture's clock and measured against it ([`choices.md`](choices.md) ·
  C3): on an `<audio>` that carries an `id`, without which `check` fails `media_missing_id` at
  error level; the mixer still finds it in a render, as the stage 0 probe showed (`stage0/L37`,
  C44). *Comes to:* a table of offsets under `runtime/`, each within half a frame (`K2`).

### T3 · The temp track replaced

- **T3.1** The click and the placeholder bed of the slice taken out, and nothing else moved (`K3`).

### T4 · The mix

- **T4.1** Levels: the bed under the events, and nothing hidden that is meant to be heard.
- **T4.2** The profile measured — low, middle and high, as the reference's was
  ([`README.md`](../../../reference/04_audio/README.md), *What it measures*) — and set beside the
  design's.
- **T4.3** A loudness target named before the mix, by the platform the person names, and the
  render's loudness measured against it. *Comes to:* the target and the measurement in the log.

### T5 · Hand-off

- **T5.1** The *hands on* rows of [`constraints.md`](constraints.md), each with its row in
  [`rationale.md`](rationale.md); the table of T2.2 under `runtime/`, named in the log.
