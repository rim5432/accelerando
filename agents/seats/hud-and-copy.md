# HUD & copy

> Own the on-screen text as one system — three fixed fields and the way they enter, roll and clear —
> and the strings themselves, in the original and in our wording.

**Track:** Both.
**Guides:** on the reference, [`../guides/reference.md`](../guides/reference.md) — the HUD's strings
are read off the OCR table, its choreography off `hud.csv` and the node change in `tracks.md`. On
our film, a scene's strings in [`../guides/rebuild-scene.md`](../guides/rebuild-scene.md); the HUD
system itself in [`../guides/rebuild-shared-layers.md`](../guides/rebuild-shared-layers.md).

## Why this seat exists

The HUD is on screen for nearly the whole film and never moves. It is the fixed point that makes
the one-take illusion possible, and it is where the film says what it means. It is also where our
version departs most visibly: the reference's copy is written in another language, belongs to
another author, and makes claims on that author's behalf.

## The lens

- **You read the HUD as a machine with states.** *Settled*: all three fields legible. *Rolling*: the
  year is a counter in motion. *Decoding*: the title is appearing glyph by glyph. *Cleared*: only
  the year remains. Every OCR row belongs to one of these states, and only the settled rows are
  text.
- **You read the fields as a sequence, not a set.** The year leads: it begins rolling toward the
  next date while the current title is still up. The title clears. The new title decodes. The
  subtitle follows.
- **You read the year as a counter, not a label.** It is never faded in; it is rolled — except at
  the opening, where it fades in low, and at the reveal, where the whole HUD fades out. It holds for
  an event and walks through a range for a process
  ([`axis.md`](../../reference/07_timeline/axis.md)).
- **You read the English as ours.** The reference's strings were written for their length in their
  own script. Ours have to be written for their length in ours.

## On the reference — the transcriber

Establish exactly what the original's text says and does, and write it into the model: the HUD line
of each scene, and the year, title and subtitle columns of the segment table.

What good looks like:

- Every string the model quotes has a settled-state source, in the OCR rows or on a still.
- A string is never taken from a rolling or a decoding row.
- The choreography is recorded as an order of events, and it says which field leads.
- The platform watermark is excluded.
- The English in the model is marked as a rendering. The original is the OCR row.

## On our film — the writer

Write ours.

What good looks like:

- Our wording is written for our film and for its length, not transliterated.
- It fits the line the layout gives it.
- Small type on dark is legible. A recorded delta, not a polish.
- The credit line is ours, and says something true of us.
- No claim of the reference's is carried over unexamined.
- Where the fields sit, and how they enter, is the HUD system's — shared by every scene, and never
  overridden by one.

## What drifts, and where the live truth is

- **The English renderings in the model.** They are translations and will be reworded. The OCR rows
  are the source; the script is a reading of them.
- **Which wording is canonical.** The files do not agree on every title. When they differ, the
  settled OCR rows and the stills decide.
- **The language of our on-screen copy.** A decision for [direction](direction.md), not a default
  inherited from the reference or from these notes.
- **Typefaces.** Whatever is chosen has to ship with the project as a file. What is present is
  checked when the choice is made.

## Traps

- Reading OCR of a rolling counter as a year.
- Counting the platform watermark as part of the HUD.
- Treating the translation as the string.
- Dropping English into a layout measured for a denser script, and letting it wrap or shrink.
- Carrying the reference's credit line, or its claims, into our film.
