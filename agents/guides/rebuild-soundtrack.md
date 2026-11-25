# Guide · rebuild the soundtrack

> For a task about **the sound of our film** — its bed, its effects, and where each event lands.

## Orientation

- Two tracks; **you are on the rebuild track**.
- You are making our soundtrack. The reference's sound is off limits as material, and useful in
  exactly one way: as a map of *when* things happen.
- The standard is in [`../seats/sound.md`](../seats/sound.md), half "On our film".

## What the ask needs

A **scope** — the whole soundtrack, one scene, one kind of event — and anything the person wants it
to feel like. Left open, the character is yours to choose, and to state.

## The reading path

### 1 · Ours

- What audio already exists in [`assets/`](../../assets/), and where it is placed in
  [`index.html`](../../index.html) and the compositions under [`compositions/`](../../compositions/).
- Sound notes in `STORYBOARD.md`, at the root: whole-film ones in its front matter, a scene's in its
  block.

### 2 · The baseline — when the original's sound happens

- [`reference/04_audio/README.md`](../../reference/04_audio/README.md), in full: what was measured,
  how, and the limits of the stems.
- [`reference/04_audio/events.json`](../../reference/04_audio/events.json) — the transients, the
  silences, the tempo. This list is on the true clock.
- The sound section of [`reference/08_notes/RE-notes.md`](../../reference/08_notes/RE-notes.md), and
  the sound line of each scene in
  [`reference/06_script/script.md`](../../reference/06_script/script.md).

*Enough when*, for each kind of change in the film, you can say what sound the original puts on it —
and that its bed never stops.

*Do not* use `stems/bed.wav` or `stems/transient.wav` as material. They are estimates recovered from
a compressed copy, and they are somebody else's music.

### 3 · Ours, again — where our events go

Our effects land on *our* boundaries, so the map to sync to is our picture's:

- The windows in [`reference/07_timeline/nodes.csv`](../../reference/07_timeline/nodes.csv), once the
  timeline has been generated from them — the same table the picture reads.
- The scene blocks of `STORYBOARD.md`, for the typed beats and for the moments inside a scene that
  are ours.

The sampled tables those windows were first read from do not keep the true clock; the note is in the
reference README. Sync to the generated table, never to a time quoted in prose.

### 4 · The craft

- `/media-use` — to obtain or make the bed and the effects, and to record where each came from.
- `/hyperframes-audio` — to mix what is placed: fades, levels, any effect on a track.

## What is fixed, and what is open

**Fixed**

- **Ours, end to end.** Nothing recorded from the reference is used.
- **The bed is one unbroken piece**, from the first frame to the final decay. It has no cuts, even
  where the picture flashes.
- **The only silence is the last one.**
- **A change of scene is announced by a transient**, not by a change of music.
- **Each boundary and each typed beat has one identifiable sound**, on the same clock as the picture.

**Open**

The character of the bed — its instrumentation, its tempo, whether it is led by its low end as the
reference's is. The palette of effects. How far ahead of the picture an event lands. Which events of
the original's map are kept, and which are dropped.

## Write it down

- **Audio files** in `assets/`, each with its origin recorded.
- **Placement** in the compositions: which file, on which track, at which moment.
- **The event map** — one line per event, the moment and what it marks — in the front matter of
  `STORYBOARD.md`.

## Look at what you made

- **Measure, then listen.** The level and frequency balance of our mix against the reference's
  measurements in [`reference/04_audio/README.md`](../../reference/04_audio/README.md). Ours need not
  match them; the difference should be a choice.
- **The event list against the boundary list.** Every boundary has a sound; every sound has a
  boundary.
- **The bed across the flash and the dip.** These are where a bed is most easily broken.
- `npm run check`, clean.
