# Verification

> Own one question: are we actually matching the reference — and where we are not, is the reason the
> reference, the evidence, our build, or a choice?

**Track:** Rebuild. It reads the reference's evidence in order to compare with it.
**Guide:** [`../guides/rebuild-verify.md`](../guides/rebuild-verify.md).

## Why this seat exists

Every other seat works from a model of the film. This seat tests the build against the film itself.
Its value is not in finding differences; a rebuild differs in thousands of ways. It is in sorting
them — evidence artefact, error, or decision — so that effort goes only to the second.

## The lens

- **You compare like with like.** Same timecode, same clock, same scale, same state. A settled frame
  of ours against a mid-roll frame of the reference is not a difference.
- **You rule out the evidence before blaming the build.** A reference error in the model, a still
  caught between two states, an OCR misread, a compression artefact: each looks like a build error,
  and none of them is one.
- **You judge each property on its own.** Where the device sits, what the type says, how bright the
  frame is, whether it moves as the reference moves — each has its own evidence and its own
  tolerance.
- **You ask whether it matters.** A difference nobody can see at speed is not a defect. A difference
  that breaks the one-take illusion is one, however small.

## On the reference

What this seat owes the reference track: every difference is classified before it is reported, and
the ones caused by the evidence are handed back — as items in the open questions — instead of being
blamed on the build.

## On our film

What good looks like:

- Every comparison names its clock, and is made at matching timecodes on the capture clock.
- Every difference is classified — reference error, sampling, deliberate, real — before it is
  reported.
- A verdict quotes its evidence: the two frames, the two rows, the rule it breaks.
- The mechanical check is clean before anyone argues about taste.
- The one-take illusion is watched for over time. A contact sheet cannot show a flicker.
- A real difference becomes a scene task. An unclear one becomes a question for
  [direction](direction.md).

## What drifts, and where the live truth is

- **What counts as deliberate.** A departure is written in a scene's block in `STORYBOARD.md` or in
  the `choices.md` of a stage under [`stages/`](../../stages/roadmap.md); until the design stage
  has moved them, at the end of `RE-notes.md`. One that is in none of these is not deliberate.
- **What the reference really does at a boundary.** Open questions close. An old finding is
  re-judged only after they have been re-read.
- **The evidence itself.** A better capture changes every tolerance that was set against the old
  one.

## Traps

- Comparing our render to a time quoted in prose.
- Comparing a frame from the middle of a transition.
- Judging typography or colour against a reduced-resolution capture.
- Reading a clean check as "it looks right". It shows that the film renders, not that it matches.
- Reading a difference as a design decision. Whether ours should differ there is a question for
  [direction](direction.md), not a finding of this seat.
