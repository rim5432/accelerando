# Slot 17 · Camera

> The camera for slot 17. Anchor: [`README.md`](README.md). Set: [`space.md`](space.md).
> The act's shared camera: [`../README.md`](../README.md#the-acts-camera).

## Slot 17 · The fall to black · reference f1908–1944 · ours f2048–2208

- **Owner.** [`plan.md`](../../../../stages/stage5/design/plan.md) · Per-slot tasks · Slot 17; [`choices.md`](../../../../stages/stage5/design/choices.md) · C74, C16; [`constraints.md`](../../../../stages/stage5/design/constraints.md) · K14, K15, K17; [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C74, C16, K14, K15, K17.

Set: the island hanging out of the white, then black; the origin at centre ([`space.md`](space.md) · Slot 17). Reference row: `reference/08_notes/camera.md` § 2, row 13b.

| State | Shot | Path and states | Speed | Zoom | Roll | Focus · blur | Anchors · occlusions |
|---|---|---|---|---|---|---|---|
| A · the drop | drop over the island's centre | the island hangs out of the white; the camera drops from above its centre, turns level over the peak and off the far rim; the ground streams down the picture | 23,304.3 table px across the drop; peak 660.84 table px/f at f2195–2205, under the black gate | — | no roll — r 0 on every key | focus the island's centre, then the ground; the travel carries the blur | the head at the origin, centre; HUD fixed |
| B · black | stand | the last lit frame is f2192; black from f2193; nothing moves but the date rolling; the head holds at the frame's centre | 0 | 0 | 0 | none on a set | the head at the origin, centre of black space; the head's glow under the gate is `stage2/C17` |

- Means per phase: [`evidence.md`](evidence.md) · Slot 17 (`reference/03_motion/camera.csv` per-phase rows).
- **Transition out.** Slot 18 writes its equation on the black stand; the camera is already still.
- **Why this move.** The white leaves an island, and the fall spends it: the drop starts above the
  island's centre, so the world is left by travelling through it, not by smearing a stand-in past.
  The old whip and its roll are retired (`C74`). The fall is a dive and not a fade (K7).

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../07_timeline/axis.md)) and not the narrative arc.
- **Station.** One point: P(s = 0.9967) = (159.472, 230.682, 0) [`computed`]; the rig station roll +1.69° is history where this block stands. The drop is the erasure's own: the camera leaves the island's top and stands at the origin, the screen sweep carried by the ground and the island, not by a streak field.
- **Poses** [`built`; the line generated]: 52 poses from f2048; the drop begins on slot 16's top-down rest, falls over the island's centre, turns level over the peak and stands; the black gate's stand carries the last poses. The line is generated at the module (`C74`); no whip module and no roll key.
- **Rule.** position = target + view/zoom; the drop is the film's own path, the turn carried by the aim; no track, no dolly term, no roll. The three old swings are gone; there is no screen-space streak surface.
- **d(t), v(t), a(t).** 23,304.3 table px across the drop; 105.33° cumulative view turn (84.22° direct); peak 660.84 table px/f at f2195–2205, under the black gate; the stand is 0 from f2193. [`measured`, `L96`].
- **Curvature.** κ_c(s) = 0.000249 u⁻¹ at s 0.9967 (a 4,011-unit radius) [`computed`]; the path is a point, so κ = 0 on the slot's own path.
- **Length.** 23,304.3 table px over the drop; 0 after the black (`L96`).
- **Screen.** Not remeasured for `s17-v4`; the reference's smear band (0, 387)–(479, 851), 54.5 % height, is the reference side only ([`evidence.md`](evidence.md) · Slot 17).
- **Smooth / broken.** The drop is continuous; the last lit frame is f2192, black from f2193; the gate's own hold is f2196–2207 [`our window marks, `film/timing.js` s17].
- **Measured, computed, designed.** The reference side is screen only (`reference/03_motion/camera.csv` f1905–1941 ok 32/37; f1950–2001 ok 52/52; [`evidence.md`](evidence.md) · Slot 17): a 3-D reference path is not recoverable and is never claimed. Ours is the generated line (`C74`); the travel, turn and peak are measured over its poses (`L96`); the film's own render proves the window (`L96`).
- **What the set pays for.** The white leaves an island to fall through; the drop's surface is the island and its ground, and the black stand pays for the origin ([`space.md`](space.md) · Slot 17; stage 1 · camera families). This slot owes no rig debt: its move is the film curve's own drop (`C74`).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 17. Proof: [`evidence.md`](evidence.md) · Slot 17. Rig: [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C16`, `C74`; bound by `K14, K15, K17`; reasons: [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C16, C74, K14, K15, K17; block admitted by `C19`, bound by `K21`.
