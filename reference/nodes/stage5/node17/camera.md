# Slot 17 · Camera

> The camera for slot 17. Anchor: [`README.md`](README.md). Set: [`space.md`](space.md).
> The act's shared camera: [`../README.md`](../README.md#the-acts-camera).

## Slot 17 · The fall to black · reference f1908–1944 · ours f2048–2208

- **Owner.** [`plan.md`](../../../../stages/stage5/design/plan.md) · Per-slot tasks · Slot 17; [`choices.md`](../../../../stages/stage5/design/choices.md) · C74, C16; [`constraints.md`](../../../../stages/stage5/design/constraints.md) · K14, K15, K17; [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C74, C16, K14, K15, K17.

Set: the white continent hanging out of the white, then black; the origin at centre ([`space.md`](space.md) · Slot 17). Reference row: `reference/08_notes/camera.md` § 2, row 13b.

**Current (2026-12-04).** The final s17 is a 66° dive, not the old 38° swing: it opens on slot 16's 460 u top-down rest, drops 335 u over 126 f, turns and pitches level over the land, and only under the black gate does the lens close to 38° (f2197–2205). The view's pitch-up starts at PITCH 0.35 of the turn (it was 0.5), which moves the largest per-frame view step from 6.10° to 4.72°; the drop's end speed is 5.32 u/f. The up is re-signed once from the rest's heading (`u = (-up.x, up.y, -up.z)`), so the rest and the dive both read north up; the old 180° flip at the seam is out. The table's 23,304 table px / 105.33° / 660.84 px/f belong to the pre-hookup island cut and are not current.

| State | Shot | Path and states | Speed | Zoom | Roll | Focus · blur | Anchors · occlusions |
|---|---|---|---|---|---|---|---|
| A · the dive | drop through the white continent | the continent hangs out of the white; the camera dives from above its centre at 66°, turns level over the ridge and runs off the north edge | 335 u across the drop, f2048–f2174; end speed 5.32 u/f; turn 135.96 u | 66° through the drop; 38° only f2197–f2205 under the black gate | no roll — r 0 on every key | focus the land, then the ridge; the travel carries the blur | the head at the centre; HUD fixed |
| B · black | stand | the last lit frame is f2192; black from f2193; nothing moves but the date rolling; the head holds at the frame's centre | 0 | 38° by f2205 | 0 | none on a set | the head at the origin, centre of black space; the head's glow under the gate is `stage2/C17` |

- Means per phase: [`evidence.md`](evidence.md) · Slot 17 (`reference/03_motion/camera.csv` per-phase rows).
- **Transition out.** Slot 18 writes its equation on the black stand; the camera is already still.
- **Why this move.** The white leaves a continent, and the dive spends it: the drop starts above
  the world's centre, so the world is left by travelling through it, not by smearing a stand-in
  past. The old whip and its roll are retired (`C74`). The fall is a dive and not a fade (K7).

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../07_timeline/axis.md)) and not the narrative arc.
- **Station.** The seam is slot 16's rest at 460 u: camera (212.6, 683.1, −188.0), aim (212.7, 432.2, −188.1) at f2048 [`measured`, the seam]. The old station point (159.472, 230.682, 0) and its roll are history. The drop is the erasure's own: the camera leaves the world's top and stands at the origin, the screen sweep carried by the ground, not by a streak field.
- **Poses** [`built`; the line generated]: 53 poses from f2048; the drop begins on slot 16's 460 u rest, falls over the continent's centre, turns level over the ridge and stands; the black gate's stand carries the last poses. The line is generated at the module (`C74`); no whip module and no roll key.
- **Rule.** position = target + view/zoom; the drop is the film's own path, the turn carried by the aim; no track, no dolly term, no roll. The three old swings are gone; there is no screen-space streak surface.
- **d(t), v(t), a(t).** 335 u across the drop, f2048–f2174, 126 f; end speed 5.32 u/f; turn length 135.96 u; the turn runs to f2196. The view's pitch-up starts at PITCH 0.35 of the turn (was 0.5), so the largest per-frame view step is 4.72° (was 6.10°). Minimum clearance 17.66 at f2193; the last lit frame is f2192, black from f2193. The stand is 0 from f2193. Lens 66° through the drop; 38° only f2197–f2205 under the black gate. [`measured`, the final line].
- **Curvature.** Not re-derived for the 460 u dive; the old 0.000249 u⁻¹ radius is history. The path is continuous through the drop and turn.
- **Length.** 335 u drop + 135.96 u turn = 470.96 u; 0 after the black.
- **Screen.** No smear band: the drop is a dive, not the reference's whip. The reference's smear band (0, 387)–(479, 851), 54.5 % height, is the reference side only ([`evidence.md`](evidence.md) · Slot 17).
- **Smooth / broken.** The drop is continuous; the last lit frame is f2192, black from f2193; the gate's own hold is f2196–f2207 [`our window marks, `film/timing.js` s17].
- **Measured, computed, designed.** The reference side is screen only (`reference/03_motion/camera.csv` f1905–1941 ok 32/37; f1950–2001 ok 52/52; [`evidence.md`](evidence.md) · Slot 17): a 3-D reference path is not recoverable and is never claimed. Ours is the generated line (`C74`); the travel, turn, pitch step and clearance are measured over its poses; the film's own render proves the window.
- **What the set pays for.** The white leaves a continent to fall through; the drop's surface is the world and its ground, and the black stand pays for the origin ([`space.md`](space.md) · Slot 17; stage 1 · camera families). This slot owes no rig debt: its move is the film curve's own drop (`C74`).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 17. Proof: [`evidence.md`](evidence.md) · Slot 17. Rig: [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C16`, `C74`; bound by `K14, K15, K17`; reasons: [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C16, C74, K14, K15, K17; block admitted by `C19`, bound by `K21`.
