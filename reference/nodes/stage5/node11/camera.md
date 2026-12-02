# Slot 11 · Camera

> The camera for slot 11. Anchor: [`README.md`](README.md). Set: [`space.md`](space.md).
> The act's shared camera: [`../README.md`](../README.md#the-acts-camera).

## Slot 11 · DeepSeek-R1 · reference f1011–1206 · ours f1120–1264

- **Owner.** [`plan.md`](../../../../stages/stage5/design/plan.md) · Per-slot tasks · Slot 11; [`choices.md`](../../../../stages/stage5/design/choices.md) · C10; [`constraints.md`](../../../../stages/stage5/design/constraints.md) · K14, K15, K17; [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C10, K14, K15, K17.

Set: Volume, the search tree ([`space.md`](space.md) · Slot 11). Reference row: `reference/08_notes/camera.md` § 2, row 10.

| State | Shot | Path and states | Speed (ref. measured) | Zoom | Roll | Focus · blur | Anchors · occlusions |
|---|---|---|---|---|---|---|---|
| A · pull-back while the tree grows | near-hold, frontal, eye-level over the root | pull back toward the fixed root as the canopy fans out | −20, +70 px/s | −17 %/s, endpoint ×0.83 | 0 | focus the growing canopy; hold-tier shutter | head near the root; HUD band clear |
| B · punch | punch-in to the lit path | punch forward onto the path the tree has lit | −190, +82 px/s | +78 %/s | +2 °/s | focus the lit path; four instants on the punch | head rides the path's front; no set occlusion |
| C · glide right | lateral glide along the search front | glide right following the front the tree searches | +100, −29 px/s | −27 %/s | −1 °/s | focus the lit path; four instants on the glide | head rides the path's front; no set occlusion |
| D · hold | frontal hold | nothing moves but the tree's own lines | 0, +2 px/s | 0 | 0 | focus the path's end; crisp | head parks on the path's front |

- Means per phase: [`evidence.md`](evidence.md) · Slot 11 (`reference/03_motion/camera.csv` per-phase rows).
- **Transition out.** The tree's own lines collapse into vertical streaks; the gap is a warp,
  the head out the bottom and back up to slot 12's point A (`reference/08_notes/camera.md` § 3, gap 40.2–41.0).
- **Why this move.** A volume is read by parallax and the order its layers cross the frame.
  The pull-back gives the canopy room to grow; the punch brings the lit path forward; the glide
  follows the search front; the hold lets the path be read. A dive or a roll would have no
  surface to act on.

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../07_timeline/axis.md)) and not the narrative arc.
- **Station.** P(s = 0.9750) = (156.000, 177.796, 0), P(s = 0.9783) = (156.528, 184.978, 0) [`computed`] on P(s) = (160s, 240·(e^{12s}−1)/(e^{12}−1), 0); the roll +1.49°, tangent 85.9° at s = 0.9783 (rig law).
- **Poses** [`designed`; coordinate triples computed at the module as it stands, not yet posed here]: target the station foot; the view direction fixed 16° left of and 9° above the station normal (`stage1` · rig); position = target + view/zoom, up = `along` rotated by the roll. Hold: zoom 1, d = 15.401 u; pull-back endpoint ×0.83, d 18.55 u.
- **Rule.** position = target + view/zoom: a dolly along the station's ray; the aim's offset is held in screen pixels; the track follows the head along the curve through the dash law; the zoom eases with the state's move (rig easing: smoothstep the push and aim lead, cubic-out the draw-back, linear creep in the hold).
- **d(t), v(t), a(t).** d = 15.4008/zoom: 15.401 u at the hold, 18.55 u at the pull-back endpoint [`computed`]. v and a split into the track (the curve's tangent times ṡ) and the dolly; no speed in the hold. Per-frame peaks are module-as-stands, not design values.
- **Curvature.** κ_c(s) = 0.000418 u⁻¹ at s 0.9750 (a 2,391-unit radius) [`computed`]; the camera's own path adds the dolly term −V·zoom′/zoom² to the track curvature; κ = 0 in the hold, where the path is a point or a straight dolly.
- **Length.** Track arc 7.1 u plus dolly 0 u = 7.1 u over the slot, ≈ 1.48 u/s over our 4.800 s window [`computed`]. The pull-back endpoint dolly to d 18.55 u (×0.83) is designed and owed to the camera task at the open; the 0 dolly here books the stand-in, not that endpoint.
- **Screen.** 180 px/unit at the hold (179.9·1) [`computed`]; the crash px/unit = 179.9·zoom_arrival, computed when the arrival pose is posed and not claimed here; a point 6 u behind the station reads at ≈0.720 of the station's scale at the hold [`computed`]. The %/s and °/s above are the screen column ([`evidence.md`](evidence.md) · Slot 11); this block is geometry, not a second speed column.
- **Smooth / broken.** Smooth through the travel and the hold; the derivative breaks at the phase meets — the gap's start, the arrival pulse, the draw-back's end, the push's end; position continuous, speed not; break frames f1120, f1124, f1128, f1136, f1144 [`our window marks, `film/timing.js` s11; module phase frame counts are not design values].
- **Measured, computed, designed.** The reference side is screen only (`reference/03_motion/camera.csv` f1035–1068 ok 34/34; f1068–1143 ok 76/76; f1149–1203 ok 55/55; [`evidence.md`](evidence.md) · Slot 11): a 3-D reference path is not recoverable and is never claimed. Ours is computed from the rig; the pull-back, punch, glide and hold are the designed move (`C10`); the pose triples are owed to this stage's camera task when it opens (`film/systems/camera.js` pose function).
- **What the set pays for.** A volume affords a lift or a drop along its stacked layers and a parallax glide across the search front; the tree's depth pays for the pull-back and the glide, the lit path pays for the punch ([`space.md`](space.md) · Slot 11; stage 1 · camera families).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 11. Proof: [`evidence.md`](evidence.md) · Slot 11. Rig: [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C10`; bound by `K14, K15, K17`; reasons: [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C10, K14, K15, K17; block admitted by `C19`, bound by `K21`.
