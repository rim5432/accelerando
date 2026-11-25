# Guide · rebuild the shared layers

> For a task about **what every scene shares**: the void, the beam, the HUD system, the gates, and
> the timeline that places the scenes. For one scene's own device, motion or text, use
> [`rebuild-scene.md`](rebuild-scene.md).

## Orientation

- Two tracks; **you are on the rebuild track**.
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
- The film as it renders today, if anything is built: a still from a scene in each part of the curve
  — its flat stretch, its rise, its vertical end.

*Enough when* you can say what the stack is today, and which scenes it will touch.

### 2 · The baseline — how the original is built

This is the one place where the rebuild reads the reference's description of its own construction:

- [`reference/07_timeline/tracks.md`](../../reference/07_timeline/tracks.md), in full — the five
  layers every frame is made of, and the rules that keep them apart. It is the nearest thing to a
  specification the reference has.
- [`reference/07_timeline/axis.md`](../../reference/07_timeline/axis.md) — the mapping the timeline
  is generated from, and why a transition follows the tangent.
- [`reference/07_timeline/nodes.csv`](../../reference/07_timeline/nodes.csv) — what the timeline has
  to place: one row per scene.
- The behaviour of the HUD and of the beam as the model records it: the HUD lines of
  [`reference/06_script/script.md`](../../reference/06_script/script.md), and the shot language in
  [`reference/08_notes/RE-notes.md`](../../reference/08_notes/RE-notes.md).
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

**Fixed**

- **The order of the stack** — void, device, beam, HUD, gate — never changes from one scene to the
  next. A reorder shows as a flicker in the beam's glow.
- **The beam passes through devices and under text**, and never leaves the frame.
- **The HUD never receives a transform.**
- **Only the gate may exceed the brightness ceiling.**
- **The timeline is generated** from the curve's mapping, and every layer reads the same table.
- **Nothing carries state across a frame**: no accumulators, no physics steps, no unseeded chance, no
  clock.
- **The two interruptions** — the white flash and the black dip — are the only places where the film
  is allowed not to be continuous.

**Open**

How each layer is implemented, and on which runtime. The beam's look, and the easing of its re-aim.
The typographic detail of the HUD. How the mapping is fitted. How long the flash and the dip last,
inside the windows the mapping gives them.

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
- **Across the film** — a scene from the flat stretch, one from the rise, one from the vertical end.
  A layer that reads well in the history and badly in the future is not done.
- **Direct seeks.** A snapshot renders its moment without the frame before it; playback does not. If
  the two disagree, something is carrying state.
- **In Studio**, if the change touches tracks or lanes — the timeline should still read: a lane per
  layer, a device per scene.
