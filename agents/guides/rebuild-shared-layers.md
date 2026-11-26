# Guide · rebuild the shared layers

> For a task about **what every scene shares**: the void, the beam, the HUD system, the gates, and
> the timeline that places the scenes. For one scene's own device, motion or text, use
> [`rebuild-scene.md`](rebuild-scene.md).

## Orientation

- Two tracks; **you are on the rebuild track**.
- **You are working inside a stage.** Every rebuild task is a line of its stage's
  `design/plan.md`, under its `design/constraints.md`. [`rebuild-stage.md`](rebuild-stage.md) says
  where the task comes from, what it is under, where each record goes, and how it is committed; it
  is read before this guide.
- You are changing the frame every scene lives in. A change here reaches every scene at once, so it
  is judged across the whole film and never in one scene.
- The standard is in [`../seats/systems.md`](../seats/systems.md). For the timeline, also the "On
  our film" half of [`../seats/structure.md`](../seats/structure.md); for the HUD system, of
  [`../seats/hud-and-copy.md`](../seats/hud-and-copy.md); for the beam and the gates, of
  [`../seats/motion.md`](../seats/motion.md).

## What the ask needs

**Which layer**, and **what change**. Both are needed. If one is missing, ask once.

## The reading path

### 1 · Ours

- [`index.html`](../../index.html) — the root composition: how the layers and the scenes are mounted,
  and on which tracks.
- What exists under [`compositions/`](../../compositions/) for the shared layers, and under
  [`assets/`](../../assets/).
- `STORYBOARD.md`, at the root — its front matter for whole-film decisions, its scene blocks for the
  windows the timeline has to place.
- The film as it renders today, if anything is built: a still from a scene in each of our acts —
  *Our games*, *The field*, *The proof*.

*Enough when* you can say what the stack is today, and which scenes it will touch.

### 2 · The baseline — how the original is built

This is the one place where the rebuild reads the reference's description of its own construction:

- [`reference/07_timeline/tracks.md`](../../reference/07_timeline/tracks.md), in full — the tracks
  every frame is made of, side by side for each scene, and the rules that keep them apart. It is
  the nearest thing to a specification the reference has.
- [`reference/07_timeline/axis.md`](../../reference/07_timeline/axis.md) — the clock the timeline
  keeps: the year odometer, and the curve it is revealed to ride.
- [`reference/07_timeline/nodes.csv`](../../reference/07_timeline/nodes.csv) — what the timeline has
  to place: one row per scene.
- How the original's shared layers behave: the six tracks and the node change in
  [`tracks.md`](../../reference/07_timeline/tracks.md) (§ 1 and § 3), the gates in the same file
  (§ 5), the camera in [`reference/08_notes/camera.md`](../../reference/08_notes/camera.md), the
  effects in [`reference/08_notes/effects.md`](../../reference/08_notes/effects.md), and how it was
  most plausibly built in [`reference/08_notes/tech-stack.md`](../../reference/08_notes/tech-stack.md).
- [`reference/00_source/probe.json`](../../reference/00_source/probe.json) — the reference's own
  format: frame rate, duration, frame count, picture size.

*Enough when* the stack can be drawn from memory, with what each layer is allowed to do.

### 3 · The contract and the craft

- [`AGENTS.md`](../../AGENTS.md) — "Key Rules", "Commands" and "Machine notes": the contract every
  composition has to meet, and the environment this machine needs before any command runs.
- `/hyperframes-core` — structure, timing attributes, sub-compositions, determinism.
- `/hyperframes-keyframes` — for the beam and the gates: motion that stays correct when a frame is
  sought directly.
- `/hyperframes-animation` — for the runtime adapters, if the choice of runtime is part of the task.
- `/hyperframes-cli` — for check, snapshot and the timeline.

## What is fixed, and what is open

**Fixed** — the spine, in [`AGENTS.md`](../../AGENTS.md#the-films-spine), as it bears on the shared
layers:

- **The order of the stack** — void, device, beam, HUD, post — never changes from one scene to the
  next.
- **The beam persists and only re-aims**; the HUD's fields never receive a transform, but for the
  odometer's reels.
- **The timeline follows the curve**, and every layer reads the same table. For the original this is
  not established: its clock is the date odometer, which holds for an event and walks through a
  range for a process ([`axis.md`](../../reference/07_timeline/axis.md)).
- **Nothing carries state across a frame**: no accumulators, no physics steps, no unseeded chance, no
  clock.
- **The film is continuous except at its gates.** What the original does at its own gates is in
  [`tracks.md`](../../reference/07_timeline/tracks.md), § 5.

**Open**

How each layer is implemented, and on which runtime. The beam's look, and the easing of its re-aim.
The typographic detail of the HUD. How the curve is fitted. When our flash and white-out fall, and
how long they last.

## Write it down

- **Code** — the root composition and the shared compositions.
- **How the stack fits together** — a short comment at the top of the root composition: the order of
  the layers, and where the timing comes from. It is the first thing the next agent opens.
- **A decision scenes must know about** — the front matter of `STORYBOARD.md`.
- **A gap in the reference model** — a boundary not yet measured, for instance — a new item in
  [`reference/08_notes/open-questions.md`](../../reference/08_notes/open-questions.md). It is never
  absorbed by typing a number.

## Look at what you made

- `npm run check`, clean.
- **Before and after, at the same moments** — stills from before the change, kept beside stills from
  after it.
- **Across the film** — one scene from each of our acts: *Our games*, *The field*, *The proof*. A
  layer that reads well early in the film and badly late in it is not done.
- **Direct seeks.** A snapshot renders its moment without the frame before it; playback does not. If
  the two disagree, something is carrying state.
- **In Studio**, if the change touches tracks or lanes — the timeline should still read: a lane per
  layer, a device per scene.
