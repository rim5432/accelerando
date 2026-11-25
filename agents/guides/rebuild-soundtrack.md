# Guide · rebuild the soundtrack

> For a task about **the sound of our film** — its bed, its effects, and where each event lands.

## Orientation

- Two tracks; **you are on the rebuild track**.
- **You are working inside a stage.** Every rebuild task is a line of the open stage's
  `design/plan.md`, under its `design/constraints.md`. [`rebuild-stage.md`](rebuild-stage.md) says
  where the task comes from, what it is under, where each record goes, and how it is committed; it
  is read before this guide.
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
- [`reference/04_audio/beat.json`](../../reference/04_audio/beat.json) — the pulse grid — and
  [`onsets.csv`](../../reference/04_audio/onsets.csv) — every onset. Both are on the capture clock.
- [`reference/07_timeline/rhythm.md`](../../reference/07_timeline/rhythm.md) — the sections of the
  bed, and which picture events sit on the pulse.
- The picture events a sound can mark: the node change and the gates in
  [`reference/07_timeline/tracks.md`](../../reference/07_timeline/tracks.md), § 3 and § 5, and the
  typed beats inside a scene in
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

Both tables are on the capture clock. A time quoted in prose is not a source: sync to
`nodes.csv` and `beat.json`.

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

The last two are ours, and the original does not do them. It has no sound that runs free: every
onset sits on the pulse grid, the hit at a scene change is the music's own accent, landing with the
arrival, and nothing marks a typed glyph ([`rhythm.md`](../../reference/07_timeline/rhythm.md)).
Whether ours keeps a separate sound per boundary is a design decision, settled with the event map in
the design stage's `plan.md`, when that stage opens.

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
- **The bed across the flash and the white-out.** These are where a bed is most easily broken.
- `npm run check`, clean.
