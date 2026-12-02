# Slot 17 · Camera

> The camera for slot 17. Anchor: [`README.md`](README.md). Set: [`space.md`](space.md).
> The act's shared camera: [`../README.md`](../README.md#the-acts-camera).

## Slot 17 · The fall to black · reference f1908–1944 · ours f2048–2208

- **Owner.** [`plan.md`](../../../../stages/stage5/design/plan.md) · Per-slot tasks · Slot 17; [`choices.md`](../../../../stages/stage5/design/choices.md) · C16; [`constraints.md`](../../../../stages/stage5/design/constraints.md) · K14, K15, K17; [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C16, K14, K15, K17.

Set: Void, the origin at centre ([`space.md`](space.md) · Slot 17). Reference row: `reference/08_notes/camera.md` § 2, row 13b.

| State | Shot | Path and states | Speed (ref. measured) | Zoom | Roll | Focus · blur | Anchors · occlusions |
|---|---|---|---|---|---|---|---|
| A · whip with roll | whip through the void, three swings left–right–left | the disc turns top-down to side view; a blurred pass through terrain at 64.6 | −1,470, +762 px/s | +5 %/s | +87 °/s | eight instants; blurred terrain pass | streaks are the only surface; HUD fixed through the whip |
| B · hold on black | locked hold, head at the origin | nothing moves but the date rolling | −1, 0 px/s | 0 | 0 | none on a set | head at the origin, centre of black space; the head's glow under the gate is `stage2/C17` |

- Means per phase: [`evidence.md`](evidence.md) · Slot 17 (`reference/03_motion/camera.csv` per-phase rows).
- **Transition out.** Slot 18's equation begins to type on the black hold.
- **Why this move.** With no set, the rate of change is the only surface: the whip reads as a
  whip because the streaks are the only thing there, and the hold reads as a hold because the
  HUD keeps its place. This is one of the two roll exceptions the constitution names
  (`frame.md` · *Motion look*, *Roll*). The fall is a dive and not a fade (K7).

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../07_timeline/axis.md)) and not the narrative arc.
- **Station.** One point: P(s = 0.9967) = (159.472, 230.682, 0) [`computed`]; the rig station roll +1.69°, tangent 86.7° at s = 0.9967. The fall is the erasure's own: the whip's screen sweep is the streaks' motion in the void, not a 3-D track along the curve.
- **Poses** [`designed`; coordinate triples computed at the module as it stands, not yet posed here]: one held pose on black; target the origin, d = 15.401 u at zoom 1.
- **Rule.** position = target + view/zoom; no track, no dolly along the rig; the three swings read in screen space against the streaks.
- **d(t), v(t), a(t).** d = 15.401 u, constant; track 0, dolly 0, so v = a = 0 on the rig. The +87 °/s whip roll is the named exception in the screen column, not the station's rig roll.
- **Curvature.** κ_c(s) = 0.000249 u⁻¹ at s 0.9967 (a 4,011-unit radius) [`computed`]; the path is a point, so κ = 0 on the slot's own path.
- **Length.** 0 u: track 0, dolly 0 [`computed`].
- **Screen.** 180 px/unit at the hold (179.9·1) [`computed`]; a point 6 u behind the station reads at ≈0.720 of the station's scale on the rig base at zoom 1 [`computed`]. The whip's px/s and °/s are the screen column ([`evidence.md`](evidence.md) · Slot 17); this block is geometry, not a second speed column.
- **Smooth / broken.** No rig-travel break; the hold's own boundary is the last twelve frames of g02, f2196–2207 [`our window marks, `film/timing.js` s17].
- **Measured, computed, designed.** The reference side is screen only (`reference/03_motion/camera.csv` f1905–1941 ok 32/37; f1950–2001 ok 52/52; [`evidence.md`](evidence.md) · Slot 17): a 3-D reference path is not recoverable and is never claimed. Ours is computed from the rig; the whip and the black hold are the designed move (`C16`); the pose triples are owed to this stage's camera task when it opens.
- **What the set pays for.** A void affords a dive to one point; the fall's surface is the streaks themselves, and the black hold pays for the origin ([`space.md`](space.md) · Slot 17; stage 1 · camera families). This slot owes no rig debt: its move lives in screen space — C16's whip — and no track or dolly pose is owed to the camera task.
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 17. Proof: [`evidence.md`](evidence.md) · Slot 17. Rig: [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C16`; bound by `K14, K15, K17`; reasons: [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C16, K14, K15, K17; block admitted by `C19`, bound by `K21`.
