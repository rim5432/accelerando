# Slot 13 · Camera

> The camera for slot 13. Anchor: [`README.md`](README.md). Set: [`space.md`](space.md).
> The act's shared camera: [`../README.md`](../README.md#the-acts-camera).

## Slot 13 · Self-build · reference f1401–1626 · ours f1408–1568

- **Owner.** [`plan.md`](../../../../stages/stage5/design/plan.md) · Per-slot tasks · Slot 13; [`choices.md`](../../../../stages/stage5/design/choices.md) · C65, C60; [`constraints.md`](../../../../stages/stage5/design/constraints.md) · K14, K15, K17; [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C65, C60, K14, K15, K17.

Set: Volume, the self-building lineage ([`space.md`](space.md) · Slot 13). Reference row: `reference/08_notes/camera.md` § 2, row 12.

| State | Shot | Path and states | Speed (ref. measured) | Zoom | Roll | Focus · blur | Anchors · occlusions |
|---|---|---|---|---|---|---|---|
| A · crossing | the arrival out of slot 12's page | the rig's crossing onto the stand (arrive f1408–1424, eased in and out); the head darts out the top edge (`leave` f1408–1420, head x 190 px, head 1500 px) and its travel is carried, not reset | the reference's fling reads +180, +234 px/s | — | the roll the window before ended with decays over the dash | focus the arriving column; the crossing's own instants | the head out of the frame and carried; the HUD band clear |
| B · the stand held | frontal hold at the rig's stand | nothing moves but the device: the weave, the emit, the bowl, the pour, the seal, the yarn swell, the two sink pulses stepping the column down-right, the older self out the bottom edge | no tracked speed — the camera is still (reference hold: +6, +38 px/s) | 0 | 0 | focus the working column; the device draws its own exposure | the head away (`headAway`); the date rolls 2026.02 → 03 → 04 |

- Means per phase: [`evidence.md`](evidence.md) · Slot 13 (`reference/03_motion/camera.csv` per-phase rows).
- **Transition out.** The window ends on the open bowl over the third ball, the entering tip below — slot 14's smash takes it from there (`C65`). The head is out of the shot.
- **Why this move.** The set is a working position: the camera crosses onto its stand and holds, because the motion the window is about is the device's own — the weave, the two sink pulses, the hand-out of the older self. The owner's ruling sets it: node 13 is purely a sphere building itself, and the frame holds still after the crossing (`C65`; the reference's own camera does not move through the window). A glide or a push would invent a second subject.

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../07_timeline/axis.md)) and not the narrative arc.
- **Station.** P(s = 0.9848) = (157.568, 199.984, 0), P(s = 0.9946) = (159.136, 224.941, 0) [`computed`]; the roll +1.67°, tangent 86.6° at s = 0.9946.
- **Poses** [`designed`; the stand is the rig's own law]: the crossing runs f1408–1424 onto the rig's stand (`arrive`, eased in and out; stage4/C39's draw-back and crash), then the rig's stand held to the window's end — target the station foot, view 16° left, 9° above the normal (`stage1` · rig), d = 15.401 u at zoom 1. The head's `leave` beat (f1408–1420, head x 190 px, head 1500 px) darts it out the top edge; the window's row says `headAway` and the travel is carried into s14 (`camera.js`'s carried law), the run closing at the gate's window (`headBack` 1888 on s15's row).
- **Rule.** position = target + view/zoom; the aim's offset held in screen pixels; no track after the crossing — the rig's law stands, and no path is authored on this window.
- **d(t), v(t), a(t).** d = 15.4008/zoom: 15.401 u at the stand [`computed`]. v and a are the crossing's own (stage4/C39's law) and then zero — no speed in the hold. No per-frame sweep was taken for s13 this pass; the frame is still by construction from f1424.
- **Curvature.** κ_c(s) runs 0.000331 → 0.000262 u⁻¹ across s 0.9848 → 0.9946 (radius 3,020 → 3,815 u) [`computed`]; κ = 0 in the hold, where the path is a point.
- **Length.** The crossing's travel is the rig's own draw-back and crash; from f1424 the stand travels no distance — no arc is booked this pass.
- **Screen.** 180 px/unit at the stand (179.9·1) [`computed`]; a point 6 u behind reads ≈0.720 of the station's scale [`computed`]. The %/s and °/s above are the screen column ([`evidence.md`](evidence.md) · Slot 13); this block is geometry, not a second speed column.
- **Smooth / broken.** The crossing is smooth by its law; breaks at the crossing's start and end; position continuous, speed not; break frames f1408, f1424 [`our window marks, `film/timing.js` s13]. No other break: the stand is one hold.
- **Measured, computed, designed.** The reference side is screen only (`reference/03_motion/camera.csv` f1401–1413 ok 3/13; f1428–1512 ok 76/85; f1512–1599 ok 78/88; [`evidence.md`](evidence.md) · Slot 13): a 3-D reference path is not recoverable and is never claimed. Ours is the rig's own law — the crossing designed (stage4/C39), the hold the owner's ruling (`C65`); the film's own render proves the window (`L85`, `L88`).
- **What the set pays for.** A working position pays for a still frame: the device's motion is the read, and the camera's stillness is what hands the window to the device ([`space.md`](space.md) · Slot 13; stage 1 · camera families).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 13. Proof: [`evidence.md`](evidence.md) · Slot 13. Rig: [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C65`, `C60`; bound by `K14, K15, K17`; reasons: [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C65, C60, K14, K15, K17; block admitted by `C19`, bound by `K21`.
