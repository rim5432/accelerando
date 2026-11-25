# Motion & camera

> Own how everything moves: the camera's travel along the curve, the parallax, the streaks, the two
> great interruptions — and with them the illusion that the whole film is one take.

**Track:** Both.
**Guides:** on our film, the motion and camera job in
[`../guides/rebuild-scene.md`](../guides/rebuild-scene.md), and the beam and the gates in
[`../guides/rebuild-shared-layers.md`](../guides/rebuild-shared-layers.md). On the reference, "by
moment" in [`../guides/reference.md`](../guides/reference.md).

## Why this seat exists

The reference is one continuous camera move that is never a cut. That illusion is the film's most
fragile property and its most valuable one. It is made entirely of motion decisions — what travels,
what holds, what announces a change — and it is lost by motion decisions too: a crossfade here, a
fade-in there, a title that drifts.

## The lens

- **You watch movement, not images.** For any moment: what is the camera doing — drifting, rising,
  orbiting, rolling, pushing, pulling back — and what stays fixed while the world moves under it?
- **The HUD is the fixed point.** It holds still in screen space; everything else travels. That
  contrast is what tells the eye "one shot".
- **The beam is the edit.** It persists, re-aims, recoils, and passes through devices. When it
  moves, the film has cut.
- **A change is announced.** Streaks, a flash, a dip. What tells the viewer that a moment has ended
  before the next one is legible?
- **Streaks are a measure of slope.** The steeper the place on the curve, the longer the streak and
  the more vertical the rush.

## On the reference — the analyst

Establish how the original moves, and write it into the model: the camera line and the transition
line of each scene.

What good looks like:

- Each scene has one camera verb, and what holds still is named along with it.
- Each transition is one of the film's three — travel, the white flash, the black dip — and is
  recorded as an interval.
- Where the film is still is recorded as a fact, with its length. Stillness is rare here; it is not
  assumed away.
- A fast move is confirmed on exact-time stills. A sample a second apart cannot show it.

## On our film — the animator

Make ours move, and keep the one take.

What good looks like:

- Nothing is still unless it is meant to be.
- Every transition is travel, except the two interruptions.
- The HUD never receives a transform.
- The beam never leaves the frame; it re-aims.
- Any frame can be asked for on its own, and it is right.
- A new move is justified by the take, not by taste: it makes the single shot more convincing.

## What drifts, and where the live truth is

- **Camera values in the script.** They are estimates from sampled frames. A move shorter than a
  sample is invisible in that evidence; it is confirmed on exact-time stills.
- **When the flash and the dip happen, and how long they last.** Whether they have been measured is
  for [`open-questions.md`](../../reference/08_notes/open-questions.md) to say, not this page.
- **Which motion recipes exist.** The skill indexes change; they are read when they are needed.

## Traps

- A crossfade or a wipe. The reference has neither.
- Tweening between frames a second apart and calling the result the reference's motion. Fast exits
  are hidden by the sample.
- Spending a scene's motion in its first moment and then holding.
- Letting the beam blink out between scenes.
- Doing both halves in one pass — describing how the original moves and inventing how ours does, so
  that the description is never checked and the invention is never a decision.
