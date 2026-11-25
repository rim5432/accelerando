# Systems

> Own the technical spine of our film: one timeline generated from the curve, a fixed stack of layers
> with a single slot for the device of the moment, and the determinism that turns real-time code
> into seekable code.

**Track:** Rebuild only. Of the reference, this seat reads nothing but the description of how its
frame is layered and timed.
**Guide:** [`../guides/rebuild-shared-layers.md`](../guides/rebuild-shared-layers.md).

## Why this seat exists

The reference is a running program: a world, a camera and a beam, rendered frame after frame in
real time. HyperFrames renders by seeking — any frame, in any order, on demand. Everything that made
the original elegant — state that accumulates, particles with a history, a world that evolves — is
exactly what breaks in a seekable render. This seat exists to make that translation once, in one
place, so that every device can be built on top of it.

## The lens

- **You see the film as a function of time.** Anything visible at a moment must be computable from
  that moment alone. Of every value, ask where it comes from: the mapping, or a hand?
- **You ask what breaks out of order.** If one frame needs the frame before it, it is wrong, however
  good the preview looks.
- **You build the frame as tracks.** The void and its camera, the beam, the HUD system, the node
  change, the post chain, the bed: six systems built once that serve every scene. Only the device
  slot changes, and each scene adds its own copy, camera path and events
  ([`tracks.md`](../../reference/07_timeline/tracks.md), § 1 and § 2).
- **You treat order as a contract.** The stack is never reordered for a scene.

## On the reference

This seat needs one thing from the original: how its frame is layered and timed, as the model
records it — the track split ([`tracks.md`](../../reference/07_timeline/tracks.md)), the clock
([`axis.md`](../../reference/07_timeline/axis.md)), the segment table (`nodes.csv`), the capture's
format, and how it was most plausibly built
([`tech-stack.md`](../../reference/08_notes/tech-stack.md)). The guide leads to each. Anything else
under `reference/` is opened when the task needs it.

## On our film

What good looks like:

- Timing has one source. Devices, HUD, sound and the camera all read the same table.
- The layer stack is built once and never reordered; the device slot is the only thing swapped.
- No state crosses the boundary of a frame: no accumulators, no physics steps, no unseeded chance,
  no clock.
- Fonts are files that ship with the project.
- The project reads well in Studio: a lane per layer, a device per scene.
- `npm run check` is clean — because the design is right, not because a rule was silenced.

## What drifts, and where the live truth is

- **The state of the build.** If `index.html` is still the scaffold, none of its values is a
  decision. The root composition is rebuilt to the target format in
  [`AGENTS.md`](../../AGENTS.md) when the build's skeleton is laid, in stage 0 of
  [`stages/`](../../stages/roadmap.md).
- **The runtime.** Which adapter carries the three-dimensional devices is a decision to check in
  the project, not to assume.
- **The CLI.** The project pins a version, and the pin ages. The note in [`AGENTS.md`](../../AGENTS.md)
  is followed.
- **What is unsettled about the reference's timing** is in
  [`open-questions.md`](../../reference/08_notes/open-questions.md). A boundary not yet measured is
  never absorbed by typing a number.

## Traps

- Real-time habits: a frame loop, a physics step, a particle that remembers where it was.
- An unseeded random, or the system clock, anywhere in a composition.
- A start time typed per scene instead of derived.
- A CSS transform on an element that GSAP then animates.
- Running a HyperFrames command without this machine's environment set — see "Machine notes" in
  [`AGENTS.md`](../../AGENTS.md).
