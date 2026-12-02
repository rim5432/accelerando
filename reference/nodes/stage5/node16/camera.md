# Slot 16 · Camera

> The camera for slot 16. Anchor: [`README.md`](README.md). Set: [`space.md`](space.md).
> The act's shared camera: [`../README.md`](../README.md#the-acts-camera).

## Slot 16 · The white gate · reference f1899–1908 · ours f1888–2048

- **Owner.** [`plan.md`](../../../../stages/stage5/design/plan.md) · Per-slot tasks · Slot 16; [`choices.md`](../../../../stages/stage5/design/choices.md) · C15; [`constraints.md`](../../../../stages/stage5/design/constraints.md) · K14, K15; [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C15, K14, K15.

Set: Void, no set ([`space.md`](space.md) · Slot 16). Reference row: `reference/08_notes/camera.md` § 2, row G.

| State | Shot | Path and states | Speed | Zoom | Roll | Focus · blur | Anchors |
|---|---|---|---|---|---|---|---|
| — | none | the camera stops; the light does it | no tracked row (f1899–1908) | — | — | none | HUD steps out itself under the gate |

- **Transition out.** The whip into slot 17 begins before the white has gone (`reference/08_notes/camera.md` § 2,
  row G).
- **Why this move.** There is no station to frame: a hold is the only move a void affords, and
  the gate layer is the change, not the camera.

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../07_timeline/axis.md)) and not the narrative arc.
- **Station.** One point: P(s = 0.9967) = (159.472, 230.682, 0) [`computed`]; the roll +1.69°, tangent 86.7° at s = 0.9967. The white gate is not a station: there is no point of the curve the camera frames, and the camera does not travel.
- **Poses.** Slot 16 does not hold the rig's booked station pose (zoom 1, d 15.401 u). It inherits slot 15's reveal endpoint: top-down over the disc, target the disc centre, zoom ×0.67, d 22.986 u, roll +1° [`computed`/`designed`]. Slot 16 travels no distance: the camera stops on that inherited pose and the gate layer washes out (`C15` unchanged). The endpoint number is owned by T6.2; T7.2 only adopts it as the stop pose. The claim "this slot owes no rig debt" stands for travel, but its held pose is now inherited, not rig-booked.
- **Rule.** position = target + view/zoom; no track, no dolly; the blow-out is the gate layer's change, not the camera's.
- **d(t), v(t), a(t).** d = 15.401 u, constant; track 0, dolly 0, so v = a = 0 on the rig.
- **Curvature.** κ_c(s) = 0.000249 u⁻¹ at s 0.9967 (a 4,011-unit radius) [`computed`]; the path is a point, so κ = 0 on the slot's own path.
- **Length.** 0 u: track 0, dolly 0 [`computed`].
- **Screen.** 180 px/unit at the hold (179.9·1) [`computed`]; a point 6 u behind the station reads at ≈0.720 of the station's scale on the rig base at zoom 1 [`computed`]. The reference row carries no tracked fit ([`evidence.md`](evidence.md) · Slot 16); this block is geometry, not a second speed column.
- **Smooth / broken.** No travel break; the gate's own hold is the last nine frames of g01, f2039–2047 [`our window marks, `film/timing.js` s16].
- **Measured, computed, designed.** No 3-D reference path is recoverable or claimed; the stop and the white-out are the designed read (`C15`); the pose triples are owed to this stage's camera task when it opens.
- **What the set pays for.** A void affords no surface to hold; the camera stops and the gate layer pays for the change ([`space.md`](space.md) · Slot 16; stage 1 · camera families). This slot owes no rig debt: its move lives in screen space — C15's stop — and no track or dolly pose is owed to the camera task.
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 16. Proof: [`evidence.md`](evidence.md) · Slot 16. Rig: [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C15`; bound by `K14, K15`; reasons: [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C15, K14, K15; block admitted by `C19`, bound by `K21`.
