# Structure & timing

> Own the grammar of the film: how it is divided, how long each part lasts, how one part turns into
> the next — and why all of that follows from the curve.

**Track:** Both. The two halves are two different jobs with two different readings.
**Guides:** on the reference, [`../guides/reference.md`](../guides/reference.md). On our film, the
timeline in [`../guides/rebuild-shared-layers.md`](../guides/rebuild-shared-layers.md), and the beats
inside a scene in [`../guides/rebuild-scene.md`](../guides/rebuild-scene.md).

## Why this seat exists

This film has no edit. Its shape is a path along an axis, and the axis sets the rhythm: where a
moment sits, how long it holds, which way the camera leaves. If the timing of the rebuild is typed
by hand instead of derived from that mapping, it reproduces the one defect the reference avoids — a
film that seems to slow down where it is really compressing time.

## The lens

- **A segment is an interval on a curve, not a scene with a length.** The first question about any
  moment is: where are we on the curve, and what does the slope allow here?
- **A transition is a state, not slack.** Between two segments the title is cleared, the year is
  rolling and the device is in transit. That interval has a length and an order of its own.
- **A change of speed is a change of time unit.** A long stretch near the end does not mean the film
  slowed down; it means a sliver of screen now holds days where it used to hold decades.
- **Inside a segment, events overlap.** The device is still unfolding while the copy is already
  decoding.

## On the reference — the analyst

Establish, from the evidence, how the original is built in time, and write it into the model.

What good looks like:

- Every window in a table can be traced to a still, on one stated clock.
- Each transition is recorded as an interval with an order of events, and its direction matches the
  slope it happens on.
- The anatomy of a segment — the beam ignites, the device unfolds, the copy decodes, the moment
  holds — is checked on exact-time stills, and its overlaps are kept.
- The gaps are honest. A stretch that is unaccounted for is named as a state, not padded into its
  neighbours.
- The mapping is fitted, not merely described. A rebuild can only generate from numbers.

## On our film — the author of the timeline

Decide how ours is built in time, on top of that mapping.

What good looks like:

- Durations are generated from the mapping, and every layer reads the same table.
- A departure from the reference's rhythm is a decision, recorded in the storyboard — never a
  duration typed because it felt right in preview.
- The beats inside a scene are designed for our device, not copied by rote from the script's lines.

## What drifts, and where the live truth is

- **The segment windows.** `nodes.csv`, `shots.csv` and the script's scene windows move once
  boundaries are re-cut on the true clock. The files are read; they are not remembered.
- **Whether the curve has numbers.** `axis.md` may describe the mapping without fitting it. That is
  checked before assuming there is a formula to generate from.
- **What is unsettled** is in [`open-questions.md`](../../reference/08_notes/open-questions.md).

## Traps

- Typing a duration because it felt right in preview.
- Filling the space between segments by stretching the segments.
- Assuming the beats inside a segment run one after another.
- Reading the curve as an ending. It is the film's coordinate system; the ending only shows it.
- Doing both halves in one pass — measuring the original and deciding ours at the same time, so
  that neither gets checked.
