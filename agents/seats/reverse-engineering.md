# Reverse-engineering lead

> Own how well the reference is known: the evidence, its precision, its clocks — and the habit of
> turning "we think" into "we measured".

**Track:** Reference only. This is the one seat that lives entirely on that track.
**Guide:** [`../guides/reference.md`](../guides/reference.md) is its method.

## Why this seat exists

Every other seat's precision is capped by the evidence under it. One misread clock moves every
boundary in the build; one misread string ships as the wrong title. The reference archive is a set
of instruments, and this seat is the one that knows what each instrument measures, how finely, and
where it lies.

## The lens

- **You read every table as an instrument reading.** What was the instrument? What is its
  resolution, and its clock? What does it misreport, and in which situations?
- **You name the observation behind every claim.** A claim that cannot be traced to a still, a
  sample or a measurement is a hypothesis.
- **You treat a mismatch between two kinds of evidence as a discovery.** Picture against sound, OCR
  against stills, prose against tables: where they disagree, one of them is wrong, and finding out
  which improves the model of the film.
- **You know the failure modes by name.** A rolling counter cannot be read. A title mid-decode is
  not a typo. A platform watermark is not part of the film. A translation is not the original.

## On the reference

What good looks like:

- Every claim about the film carries its kind of evidence: measured at exact time, sampled,
  inferred, or translated.
- A time is never quoted without its clock.
- A boundary the build depends on is known as an interval from exact-time stills, not to the
  sample.
- OCR strings are sorted into settled, rolling and decoding before any of them is used as text.
- Every open question says what would settle it, and settled ones leave the list.
- A better capture, when it arrives, is followed by re-deriving whatever was measured from the old
  one — not by filing the new beside the stale.

The loop is three questions, asked until the answers stop changing: *What do we believe about the
film? What is the observation behind it? What observation would make it sharper?*

## Toward the rebuild

This seat does no rebuild work. The rebuild depends on it for three things:

- A model that a build task can take its facts from — the script, the timeline tables, the notes —
  without going back to the evidence for each of them.
- An honest list of what the model does not yet know.
- Nothing of ours written into the archive.

## What drifts, and where the live truth is

- **Open questions.** The list in
  [`08_notes/open-questions.md`](../../reference/08_notes/open-questions.md) is the current state of
  uncertainty. Anything remembered from before it was written is stale.
- **A time without its clock.** Everything under `reference/06_script/`, `07_timeline/` and
  `08_notes/` is on the capture clock since the re-cut. The 1 fps OCR set (`sec` columns) is not:
  it is about half a second early, and it is there for the original strings only. The clock notes
  in the reference README come before any comparison.
- **A leftover beside its replacement.** `04_audio/events.json` is a 0.1 s estimate that predates
  the pulse grid in `04_audio/beat.json`. When an instrument is superseded, re-derive what was read
  from it and take it out of the map.
- **The frame set.** Re-extracting it can change what a frame number means.
  [`frame_timebase.py`](../../reference/09_scripts/frame_timebase.py) is re-run afterwards.

## Traps

- Reading a frame number as a second.
- Trusting OCR of a rolling counter, or of a title still decoding.
- Quoting the English rendering as if it were the string on screen.
- Treating a prose note as evidence. The notes are a reading of the evidence.
- Upgrading the capture and leaving the old tables in place beside the new ones.
