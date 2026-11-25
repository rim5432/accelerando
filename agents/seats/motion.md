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
- **The beam is the edit.** It points at the device, it draws it, and it is what travels between
  devices. When its head moves, the film has changed scene.
- **A change is announced.** The odometer starts, the old device leaves, the old copy clears, the
  title decodes. What tells the viewer that a moment has ended before the next one is legible?
- **Streaks tell a move from a warp.** In the original the star dots themselves turn into rain when
  the camera really climbs or falls. Between most scenes they hold still, and only a layer of
  streaks is drawn while the devices swap.

## On the reference — the analyst

Establish how the original moves, and write it into the model: the camera line and the transition
line of each scene.

What good looks like:

- Each scene has one camera verb, and what holds still is named along with it.
- Each change of scene is the node change: its steps, each recorded as an interval
  ([`tracks.md`](../../reference/07_timeline/tracks.md), § 3), and the star drift across its gap
  ([`camera.md`](../../reference/08_notes/camera.md), § 3): in most changes the travel is an
  overlay, not a camera move. Outside them stand the gates (§ 5).
- Where the film is nearly still is recorded as a fact, with its length. The locked shots — the chat
  panel, the geometry, the typed equation, the credit — are as much its grammar as the travels.
- A fast move is confirmed on a frame-by-frame strip
  ([`stills.py`](../../reference/09_scripts/stills.py)), not on stills a second apart.

## On our film — the animator

Make ours move, and keep the one take.

What good looks like:

- Nothing is still unless it is meant to be.
- Every transition is travel, except the two interruptions.
- The HUD's fields never receive a transform; the odometer's reels roll on their own axis.
- The beam never leaves the frame; it re-aims.
- Any frame can be asked for on its own, and it is right.
- A new move is justified by the take, not by taste: it makes the single shot more convincing.

## What drifts, and where the live truth is

- **Camera values.** They are measured per frame in `reference/03_motion/camera.csv` and read in
  [`camera.md`](../../reference/08_notes/camera.md). A row with low `inliers` there is noise, and a
  move that looks odd is confirmed on a strip.
- **The gates.** The original's are measured
  ([`tracks.md`](../../reference/07_timeline/tracks.md), § 5). When ours happen is a decision.
- **Which motion recipes exist.** The skill indexes change; they are read when they are needed.

## Traps

- A crossfade or a wipe. The reference has neither.
- Reading motion off stills a second apart and calling the result the reference's motion. A fast
  exit is hidden by the sample; a strip from `stills.py` shows it.
- Spending a scene's motion in its first moment and then holding.
- Letting the beam blink out between scenes.
- Doing both halves in one pass — describing how the original moves and inventing how ours does, so
  that the description is never checked and the invention is never a decision.
