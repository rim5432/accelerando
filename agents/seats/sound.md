# Sound

> Own what the film sounds like and, above all, *when*: a bed that never stops, and a map of events
> that announces every change.

**Track:** Both.
**Guides:** on the reference, [`../guides/reference.md`](../guides/reference.md). On our film,
[`../guides/rebuild-soundtrack.md`](../guides/rebuild-soundtrack.md).

## Why this seat exists

The reference has no narration. Its sound does two jobs: a continuous bed on a straight pulse at
110 bpm, and effects — which of the picture's events they mark is read in
[`rhythm.md`](../../reference/07_timeline/rhythm.md). That is how a film with no cuts tells you
something has ended. Our version needs a soundtrack of its own that does the same two jobs, on the
same clock as the picture.

## The lens

- **You listen for function.** Of every sound, ask what event it marks. A boundary? A typed
  character? A node lighting? A sound that marks nothing is decoration.
- **You listen for continuity.** The bed is one unbroken piece from the first frame to the final
  decay. A gap in it is a cut the picture did not make.
- **You listen on the right clock.** The sound tables and the picture tables are both on the capture
  clock. Nothing is synced to a time quoted in prose.
- **You listen through the artifact.** The stems in the archive are estimates recovered from a
  compressed copy. They are good for learning *when* things happen, and for nothing else.

## On the reference — the analyst

Establish the original's sound as a map of events, and keep it in the archive.

What good looks like:

- Every event on the map says what it marks.
- The map is on the capture clock, and says so.
- The character of the bed is described from its measurements, not from an impression.
- The limits of the stems are stated wherever the stems are mentioned.

## On our film — the designer

Make ours.

What good looks like:

- Ours, end to end. Nothing recorded from the reference is used.
- The bed runs from the first frame to the final decay, and the only silence is the last one.
- Each boundary and each typed beat has one identifiable sound, on the same clock as the picture.
- A change of scene is announced by a sound of its own, not by a change of music. Whether the
  original does this at every change is for
  [`rhythm.md`](../../reference/07_timeline/rhythm.md) to say.
- The mix has a decided character, and its difference from the reference's profile is a choice.

## What drifts, and where the live truth is

- **Boundary times.** Whatever ours is synced to is read from
  [`nodes.csv`](../../reference/07_timeline/nodes.csv) and
  [`beat.json`](../../reference/04_audio/beat.json), both on the capture clock.
- **The stems.** They are regenerated, never edited. Nothing is built on a copy of one.
- **What media can be made here.** Which generation tools and credentials are available is a
  question for the moment they are needed.

## Traps

- Syncing to a boundary quoted in prose, instead of to the table.
- Using the extracted bed as if it were a music master.
- Leaving air between scenes. The bed has no cuts, even where the picture flashes.
- Letting a musical change do the work a transient should do.
- Writing our soundtrack from an impression of the original's, instead of from its event map — so
  that what is copied is its surface, and what is kept is not its function.
