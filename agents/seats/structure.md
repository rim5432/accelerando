# Structure & timing

> Own the grammar of the film: how it is divided, how long each part lasts, how one part turns into
> the next — and why all of that follows from the curve.

**Track:** Both. The two halves are two different jobs with two different readings.
**Guides:** on the reference, [`../guides/reference.md`](../guides/reference.md). On our film, the
timeline in [`../guides/rebuild-shared-layers.md`](../guides/rebuild-shared-layers.md), and the beats
inside a scene in [`../guides/rebuild-scene.md`](../guides/rebuild-scene.md).

## Why this seat exists

This film has no edit. Its shape is a path along an axis, and its clock is the date in the HUD: an
odometer that holds for an event and walks through a range for a process. As the unit of the date
shrinks from a year to a month to a day, each scene gets longer on screen. For ours, the spine makes
the curve the clock and the durations derived
([`AGENTS.md`](../../AGENTS.md#the-films-spine)); the original's durations are recorded in
[`axis.md`](../../reference/07_timeline/axis.md), not generated.

## The lens

- **A scene is a date, or a range of dates, not a scene with a length.** The first question about any
  moment is: what does the odometer do here — hold, or walk?
- **A transition is a state, not slack.** Between two segments the title is cleared, the year is
  rolling and the device is in transit. That interval has a length and an order of its own.
- **A change of speed is a change of time unit.** A long stretch near the end does not mean the film
  slowed down; it means a sliver of screen now holds days where it used to hold decades.
- **Inside a segment, events overlap.** The device is still unfolding while the copy is already
  decoding.

## On the reference — the analyst

Establish, from the evidence, how the original is built in time, and write it into the model.

What good looks like:

- Every window in a table can be traced to a still, on the capture clock.
- Each change of scene is recorded as an interval with the order of its events: the frame of the
  node change ([`tracks.md`](../../reference/07_timeline/tracks.md), § 3). Where the original keeps
  no order — which of device, date and subtitle lands last — the boundary is recorded as it is, not
  as the order of the one before.
- The anatomy of a scene — the device enters, the copy decodes, the date lands, the moment holds —
  is checked on exact-frame strips, and its overlaps are kept. Whether the arrival falls on a pulse
  of the music is checked against [`sync.csv`](../../reference/04_audio/sync.csv).
- The gaps are honest. A stretch that is unaccounted for is named as a state, not padded into its
  neighbours.
- The odometer's holds and walks are recorded with their ranges
  ([`axis.md`](../../reference/07_timeline/axis.md)). Whether the curve itself can be fitted is an
  open question in [`open-questions.md`](../../reference/08_notes/open-questions.md), not an
  assumption.

## On our film — the author of the timeline

Decide how ours is built in time, on top of that mapping.

What good looks like:

- Durations are generated from the mapping, and every layer reads the same table.
- A departure from the reference's rhythm is a decision, recorded in the storyboard — never a
  duration typed because it felt right in preview.
- The beats inside a scene are designed for our device, not copied by rote from the script's lines.

## What drifts, and where the live truth is

- **The scene windows.** `nodes.csv`, `shots.csv` and the script's scene windows are on the capture
  clock, and move only when a measurement corrects them. The files are read; they are not
  remembered.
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
