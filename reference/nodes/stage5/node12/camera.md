# Slot 12 · Camera

> The camera for slot 12. Anchor: [`README.md`](README.md). Set: [`space.md`](space.md).
> The act's shared camera: [`../README.md`](../README.md#the-acts-camera).

## Slot 12 · IMO 2025 · reference f1206–1401 · ours f1264–1408

- **Owner.** [`plan.md`](../../../../stages/stage5/design/plan.md) · Per-slot tasks · Slot 12; [`choices.md`](../../../../stages/stage5/design/choices.md) · C11; [`constraints.md`](../../../../stages/stage5/design/constraints.md) · K14, K15, K17; [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C11, K14, K15, K17.

Set: Paper, the labelled diagram ([`space.md`](space.md) · Slot 12). Reference row: `reference/08_notes/camera.md` § 2, row 11.

| State | Shot | Path and states | Speed (ref. measured) | Zoom | Roll | Focus · blur | Anchors · occlusions |
|---|---|---|---|---|---|---|---|
| A · punch; tree shatters; head leaves | punch-in through the shatter | the old tree breaks and the head leaves over its own top edge (`leave 1500 px`, `C54`); slot 12's dash hands it back out of the sky (`enter 1200 px`) | −65, +119 then −9, −12 px/s | +42 then −3 %/s | 0 | focus the returning head; heavy shutter in the shatter | head leaves over the top edge, back in from the sky |
| B · hold with a very slow push | frontal hold, one reading distance | the figure draws itself from A, then holds; the head creeps from the first point; the aim drifts one way (+x, 0.14 u over the window) | −3, +2 px/s | +2 %/s, endpoint ×1.05 | 0 | focus the figure and the point labels; crisp | head creeps from the first point; labels kept clear of the HUD band |

- Means per phase: [`evidence.md`](evidence.md) · Slot 12 (`reference/03_motion/camera.csv` per-phase rows).
- **Transition out.** The figure enlarges and flies off up-left; the gap is rain, 46.8–47.5 s.
- **Why this move.** The set is a labelled diagram, and a diagram is read at one distance: any
  glide or roll would ask the viewer to re-read the labels. The draw is the entrance — the
  transition node is the drawing node, and the pen lands on A on the window's first frame. The
  long hold with the slow push is the Paper affordance, not a slow shot for its own sake
  ([`reference/grammar/camera.md`](../../../grammar/camera.md) · Paper). The one drift is
  monotonic and never crosses the label band; it gives the star field its parallax (space
  against the plane). The dash's trace stands through the strike and into the construction (`trail` 0.45 s / 150 f / 10 f / 0.5, `C52`), so the arrival reads as one ember coming down. The push stays inside the ×1.4 inside-node limit.

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../07_timeline/axis.md)) and not the narrative arc.
- **Station.** P(s = 0.9783) = (156.528, 184.978, 0), P(s = 0.9848) = (157.568, 199.984, 0) [`computed`]; the roll +1.56°, tangent 86.2° at s = 0.9848.
- **Poses** [`designed`; coordinate triples computed at the module as it stands, not yet posed here]: target the station foot; view direction fixed 16° left, 9° above the normal (`stage1` · rig); position = target + view/zoom. Hold: zoom 1.05, d = 15.4008/1.05 = 14.667 u, and the aim sits 110 px right of the station in screen space (`aim x 110, y 0`, `C55`) — A lands on the plate's left edge, B, F and P inside the frame. The aim's own x drifts one way across the window, +0.14 u from its first value (−0.015 in the probe's station frame), linear in t; the drift is the only track, no second direction.
- **Rule.** position = target + view/zoom: the dolly along the normal is the slow push; the aim's offset is held in screen pixels and its one-way drift is the only track; the track keeps the figure on one reading distance; the push is smoothstep, the creep linear (rig easing).
- **d(t), v(t), a(t).** d = 15.4008/zoom: 14.667 u at the hold [`computed`]. v and a split into the track and the dolly; the push is where the dolly term, not the track, does the work; no speed in the hold.
- **Curvature.** κ_c(s) runs 0.000387 → 0.000331 u⁻¹ across s 0.9783 → 0.9848 (radius 2,586 → 3,020 u) [`computed`]; the dolly term −V·zoom′/zoom² adds to the track curvature; κ = 0 in the hold.
- **Length.** Track arc 15.1 u plus dolly 0.73 u = 15.8 u over the slot, ≈ 3.30 u/s over our 4.800 s window [`computed`].
- **Screen.** 188.9 px/unit at the hold (179.9·1.05 = 188.9) [`computed`]; the crash px/unit is computed when the arrival pose is posed and not claimed here; a point 6 u behind reads ≈0.694 of the station's scale [`computed`]. The %/s and °/s above are the screen column ([`evidence.md`](evidence.md) · Slot 12); this block is geometry, not a second speed column.
- **Smooth / broken.** Smooth through the punch and the hold; breaks at the gap's start, the arrival pulse, the push's end; position continuous, speed not; break frames f1264, f1268, f1272, f1280, f1288 [`our window marks, `film/timing.js` s12].
- **Measured, computed, designed.** The reference side is screen only (`reference/03_motion/camera.csv` f1203–1239 ok 16/37; f1239–1398 ok 160/160; [`evidence.md`](evidence.md) · Slot 12): a 3-D reference path is not recoverable and is never claimed. Ours is computed from the rig; the punch and the one-distance hold are the designed move (`C11`); the pose triples are owed to this stage's camera task when it opens.
- **What the set pays for.** Paper affords a long hold at one scale; the dolly along the normal is the slow push, and no slide crosses the labels ([`space.md`](space.md) · Slot 12; stage 1 · camera families).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 12. Proof: [`evidence.md`](evidence.md) · Slot 12. Rig: [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C11`; bound by `K14, K15, K17`; reasons: [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C11, K14, K15, K17; block admitted by `C19`, bound by `K21`.
