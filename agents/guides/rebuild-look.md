# Guide · rebuild the look

> For a task about **how our film looks as a whole** — its palette, its light, its materials, its
> type — whether setting it for the first time or changing it. For the look of one scene inside a
> look that is already set, use [`rebuild-scene.md`](rebuild-scene.md).

## Orientation

- Two tracks; **you are on the rebuild track**. You are deciding how *our* film looks. The reference
  is a baseline and a lesson, not a colour script to copy.
- **You are working inside a stage.** Every rebuild task is a line of the open stage's
  `design/plan.md`, under its `design/constraints.md`. [`rebuild-stage.md`](rebuild-stage.md) says
  where the task comes from, what it is under, where each record goes, and how it is committed; it
  is read before this guide.
- The standard is in [`../seats/look.md`](../seats/look.md), half "On our film".

## What the ask needs

What the person wants — a direction, something they dislike, a reference of their own — or an
explicit "your call". With neither, ask once.

## The reading path

### 1 · Ours

- `frame.md`, at the root of the repository — our design spec, if it exists: what is already fixed.
  This is the file your task writes to.
- Look decisions recorded anywhere else: the front matter of `STORYBOARD.md`, and the blocks of
  single scenes.
- Our film as it renders today, if anything is built: a still from the middle of each scene, laid
  out as one sheet, so that our own curve of light is seen before it is changed.

### 2 · The baseline — the light of the original

- [`reference/05_sheets/`](../../reference/05_sheets/), all of them, in order. Look for one thing
  only: the curve of light. Where the film is dark, where it lights an object, where it goes white.
  Not for detail, and not for colour values.
- [`reference/08_notes/RE-notes.md`](../../reference/08_notes/RE-notes.md) — *The craft*, decision 5,
  for light as meaning; and the rebuild deltas at its end, for what has already been said about
  small copy on dark.
- [`reference/07_timeline/tracks.md`](../../reference/07_timeline/tracks.md) — § 4 gives each scene's
  median brightness, and § 6 what holds across the film: dark for history, daylight for the
  generated world, white at the two gates.
- [`reference/03_motion/frames.csv`](../../reference/03_motion/frames.csv) — its light columns
  (`lum_world`, `flash`, `black`), one row per capture frame, if the curve is needed as numbers
  rather than as pictures.

*Enough when* the original's curve of light can be sketched from memory, and each of its levels
comes with what it means.

The original's actual colours are not in the archive. Reading a value off the capture by eye is not
measuring it. If the task needs them measured, that is reference-track work:
[`reference.md`](reference.md).

### 3 · The craft

- `/hyperframes-creative` — how a design spec is written and read; palettes; typography.
- `/media-use`, and its media-treatments reference — before treating any photographic image or
  footage that enters the film.
- `/hyperframes-core` — before changing a composition.

## What is fixed, and what is open

**Fixed**

- **What light means.** Dark is the thinking space. A lit object, a board, is a fact the film asks
  to be touched. Daylight is the generated world. White marks a completion: the world seen whole,
  an answer found.
- **White is spent only at the gates.**
- **The capture is not a colour reference.** It is a compressed upload at reduced resolution.
- **Small type on dark is legible.** A recorded delta, not a polish.
- **Type ships as files**, with the project. A typeface named with no file behind it renders as
  something else.

**Open**

The palette. The finish of each material family. The typeface and its sizes. Line weights. How
bright the brightest device may be. All ours.

## Write it down

- The look lives in one place: `frame.md`, at the root, which every composition reads. Each decision
  is written there once.
- A departure that belongs to a single scene goes in that scene's block in `STORYBOARD.md`, not in
  the spec.
- A font goes in [`assets/`](../../assets/), and the spec names it by the file that ships it.

## Look at what you made

- One still from the middle of every scene, as a single sheet. Judge the curve of light on it as a
  whole, the way the sheets of the reference were judged.
- Small type at the size it ships, against the ground it ships on.
- `npm run check`, clean. It includes a contrast pass.
