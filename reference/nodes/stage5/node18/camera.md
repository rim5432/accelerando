# Slot 18 · Camera

> The camera for slot 18. Anchor: [`README.md`](README.md). Set: [`space.md`](space.md).
> The act's shared camera: [`../README.md`](../README.md#the-acts-camera).

## Slot 18 · Navier–Stokes · reference f1944–2370 · ours f2208–2432

- **Owner.** [`plan.md`](../../../../stages/stage5/design/plan.md) · Per-slot tasks · Slot 18; [`choices.md`](../../../../stages/stage5/design/choices.md) · C17; [`constraints.md`](../../../../stages/stage5/design/constraints.md) · K14, K15, K16, K17; [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C17, K14, K15, K16, K17.

Set: four handed-off states — flat station, volume, orb, terrain field
([`space.md`](space.md) · Slot 18). Reference row: `reference/08_notes/camera.md` § 2, row 14.

| State | Shot | Path and states | Speed (ref. measured) | Zoom | Roll | Focus · blur | Anchors · occlusions |
|---|---|---|---|---|---|---|---|
| A · hold while the equation types, then sideways track | frontal hold, then lateral track | the equation types above the head; then a sideways track reads the cloud's two lobes | −24, +4 then −120, +56 px/s | +7 then +2 %/s | +2 then +6.3 °/s | focus the typed line; crisp while typing | head at the right edge; the cloud band keeps its place |
| B · cloud condenses to orb; white-out; burst | locked centre | the cloud contracts to the orb; the orb whites out; particles radiate from the centre | no tracked speed; 73.35–73.6 the radial burst is an explosion, not travel | — | — | centre focus; burst radial warp | head absorbed into the line; no set occlusion |
| C · pull-back down the beam, then hold | pull-back along the beam | content rises toward a point above the frame; terrain enters below at 75.2; then hold | +19, −151 then −7, +22 px/s | −22 %/s, endpoint ×0.42; then +4 | 0 | focus the line and the rising terrain; four instants | head rides the beam; terrain fills below |

- Means per phase: [`evidence.md`](evidence.md) · Slot 18 (`reference/03_motion/camera.csv` per-phase rows).
- **Transition out.** The beam climbs for the credit (slot 19); the pull-back down the beam is
  the withdrawal that hands the film over.
- **Why this move.** The hold keeps the equation legible while it types; the track reads the
  two lobes a hold cannot separate; the locked centre carries the orb and its burst; the
  pull-back down the beam is the one travel the line itself invites. The four states are one
  camera through one continuity — no state asks for a cut.

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../07_timeline/axis.md)) and not the narrative arc.
- **Station.** P(s = 0.9967) = (159.472, 230.682, 0), P(s = 1.0000) = (160.000, 240.000, 0) [`computed`]; the roll +1.72°, tangent 86.8° at s = 1. The four states are four poses of one path, not four cuts: typed equation (flat station) → particle cloud → orb → terrain field, one beam line and one head through them; the state hand-offs are the four ledger boundaries in [`evidence.md`](evidence.md) · Slot 18.
- **Poses** [`designed`; coordinate triples computed at the module as it stands, not yet posed here]: target the station foot for the equation, the cloud's centre for the track, the orb's centre for the locked pose, the beam's far point for the pull-back; view direction fixed 16° left, 9° above the normal (`stage1` · rig). Equation hold: zoom 1, d = 15.401 u; pull-back endpoint ×0.42, d = 36.67 u.
- **Rule.** position = target + view/zoom; the aim's offset held in screen pixels; the track reads the two lobes, the locked centre holds the orb and burst, the dolly pulls back down the beam; the state hand-offs hold one continuity (rig easing).
- **d(t), v(t), a(t).** d = 15.4008/zoom: 15.401 u at the equation hold, 36.67 u at the pull-back endpoint [`computed`]. v and a split into the track and the dolly; no speed in the locked centre. Per-frame peaks are module-as-stands, not design values.
- **Curvature.** κ_c(s) runs 0.000249 → 0.000230 u⁻¹ across s 0.9967 → 1.0000 (radius 4,011 → 4,340 u) [`computed`]; the dolly term −V·zoom′/zoom² adds to the track curvature; κ = 0 in the locked centre.
- **Length.** Track arc 9.2 u plus dolly 0 u = 9.2 u over the slot, ≈ 1.23 u/s over our 7.467 s window [`computed`]. The pull-back endpoint dolly to d 36.67 u (×0.42) is designed and owed; the 0 dolly books the stand-in.
- **Screen.** 180 px/unit at the hold (179.9·1) [`computed`]; the pull-back reads at the endpoint scale 179.9·0.42; a point 6 u behind the station reads ≈0.720 of the station's scale at the hold [`computed`]. The %/s and °/s above are the screen column ([`evidence.md`](evidence.md) · Slot 18); this block is geometry, not a second speed column.
- **Smooth / broken.** Smooth through the hold, the track, the locked centre and the pull-back; the derivative breaks at the state hand-offs (equation → cloud → orb → terrain), each a ledger boundary; position continuous, speed not. The slot has no `change` mark in `film/timing.js`; module phase frame counts are not design values.
- **Measured, computed, designed.** The reference side is screen only (`reference/03_motion/camera.csv` f1995–2115 ok 86/121; f2115–2208 ok 1/94; f2217–2352 ok 135/136; [`evidence.md`](evidence.md) · Slot 18): a 3-D reference path is not recoverable and is never claimed. Ours is computed from the rig; the hold, track, locked centre and beam pull-back are the designed move (`C17`); the four pose triples are owed to this stage's camera task when it opens.
- **What the set pays for.** Flat station, volume, orb and terrain field hand off along one ray: the hold pays for the equation, the track reads the two lobes, the locked centre holds the orb, the dolly pulls back down the beam to the terrain ([`space.md`](space.md) · Slot 18; stage 1 · camera families).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 18. Proof: [`evidence.md`](evidence.md) · Slot 18. Rig: [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C17`; bound by `K14, K15, K16, K17`; reasons: [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C17, K14, K15, K16, K17; block admitted by `C19`, bound by `K21`.
