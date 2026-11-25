# Guide · the reference

> For any task about **what the original film does** — testing a claim, measuring a boundary, knowing
> a scene thoroughly, or raising the quality of the whole model.

## Orientation

- This project rebuilds our own version of a reference film. The work has two tracks. **You are on
  the reference track.** Its question is *what does the original do?* Its product is a truer model of
  the original, written into the files under [`reference/`](../../reference/README.md).
- Nothing here is about our film. A thought about what *our* version should do is a rebuild decision:
  leave it for the rebuild track, or hand it to [direction](../seats/direction.md).
- The standard you work to is in
  [`../seats/reverse-engineering.md`](../seats/reverse-engineering.md). The steps below are its
  method.

## What the ask needs

A **focus**: a claim ("the year rolls before the title changes"), a boundary ("into AlphaFold"), a
scene, or "what is weakest". If the ask names none, the reading path picks one.

## The reading path

### 1 · What is unsettled

[`reference/08_notes/open-questions.md`](../../reference/08_notes/open-questions.md), in full. It is
the current state of uncertainty, and the reason this track has a guide. With no focus in the ask,
take the first item on it that can be settled with what is already on disk.

### 2 · The instruments, and their clocks

[`reference/README.md`](../../reference/README.md) — "How much to trust each kind of source" and
"Clocks and coordinates", both in full. Nothing else on this track is readable until these are: the
sampled tables do not keep the clock the audio tables and the contact sheets keep, and the prose was
written from the sampled one.

### 3 · What the model says now

Only the part that concerns your focus:

- [`reference/08_notes/RE-notes.md`](../../reference/08_notes/RE-notes.md) — the argument of the
  film, in prose.
- [`reference/07_timeline/`](../../reference/07_timeline/) — the tables: the segment list, the axis
  mapping, the layer split.
- [`reference/06_script/script.md`](../../reference/06_script/script.md) — the scene-by-scene
  reading.

### 4 · The evidence behind it

Find the observation your claim rests on:

- What is **on screen**: [`reference/05_sheets/`](../../reference/05_sheets/), at exact time, and
  [`reference/01_frames/1fps/`](../../reference/01_frames/), one sample a second.
- What **text** is there: [`reference/02_ocr/`](../../reference/02_ocr/).
- Where the picture **changes**, and how bright it is: [`reference/03_motion/`](../../reference/03_motion/).
- What **sounds**, and when: [`reference/04_audio/`](../../reference/04_audio/README.md) — its README
  first, for the limits of the stems.
- How each of these was made, and so what it cannot see:
  [`reference/09_scripts/`](../../reference/09_scripts/).

## Two ways in

### By claim — a statement in the model to test or sharpen

1. Find the observation behind the claim. A claim with none is a hypothesis; say so.
2. Find a second kind of evidence that could contradict it. Picture against sound. OCR against
   stills. Prose against table.
3. If they disagree, or are too coarse to decide, get sharper evidence.

### By moment — a scene or a boundary to know thoroughly

Turn every instrument on the same stretch of time:

- **When it begins and ends**, as an interval — first change to settled — from exact-time stills and
  from the transient list, which is already on the true clock.
- **What the device is**, and what it does.
- **What the HUD shows** through each of its states: settled, rolling, decoding, cleared.
- **How the camera moves**, and what holds still.
- **What sounds land** in it.

Then set all that against the model's account of the same stretch.

## Sharper evidence

- **Exact-time stills**, closely spaced across the moment. The method is in
  [`contact_sheet.py`](../../reference/09_scripts/contact_sheet.py).
- **The clock of the frame set**, if the frames were ever re-cut:
  [`frame_timebase.py`](../../reference/09_scripts/frame_timebase.py).
- **A better capture**, if one is allowed. It narrows several questions at once — and whatever was
  measured from the old one is then re-derived, not left beside it.

## Write it down

Every finding goes to the file that owns that kind of fact:

| You learned… | It belongs in |
|---|---|
| A window, a year, a title, a device or a verb | [`07_timeline/nodes.csv`](../../reference/07_timeline/nodes.csv), [`06_script/shots.csv`](../../reference/06_script/shots.csv), and the scene's heading in the script |
| What a scene shows — camera, action, HUD, sound, transition | that scene's section in [`06_script/script.md`](../../reference/06_script/script.md) |
| What the film argues, or why a decision in it works | [`08_notes/RE-notes.md`](../../reference/08_notes/RE-notes.md) |
| Something that is now unsettled | [`08_notes/open-questions.md`](../../reference/08_notes/open-questions.md) — and it leaves the list when it is settled |
| A measurement nobody had made | a script in [`09_scripts/`](../../reference/09_scripts/), and its output beside the data it measures |
| A convention of the archive | [`reference/README.md`](../../reference/README.md), under "Clocks and coordinates" |

Rules of the track:

- **One clock per table.** Re-cutting windows means rewriting the whole table on one clock. They are
  never mixed.
- **The original strings stay in the OCR tables.** The English elsewhere is a rendering of them.
- **Nothing of ours is written here.** One thing already is, and is on the wrong side: the rebuild
  deltas at the end of `RE-notes.md`. They are ours, and stay there only until our own files
  exist.

## When to stop

When the claim you focused on carries its evidence, or has been replaced by one that does — and the
list of open questions is shorter or sharper than you found it.
