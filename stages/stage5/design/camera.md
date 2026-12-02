# Stage 5 · Camera — the act's eight shot lists, and the moves the sets entail

> Act *The proof*, slots 11–18. This page names, per slot, the shot, the path and its states,
> the speed, zoom, roll, focus, blur, anchors, occlusions and the transition out, and says why
> the set entails the move. It holds no set dimension and no expression reading: those are
> [`space.md`](space.md) and [`aesthetic.md`](aesthetic.md). Every measured number rests on its
> ledger row in [`evidence.md`](evidence.md). Grammar and bands:
> [`reference/grammar/camera.md`](../../../reference/grammar/camera.md).
>
**Reached from** [`plan.md`](plan.md) · *Design pages*, and T1.2, T2.2–T9.2. **Decided by**
[`choices.md`](choices.md) · C8, C19, C20. **Bound by** [`constraints.md`](constraints.md) ·
K14, K15, K17, K18, K21. **Answers to** [`rationale.md`](rationale.md) · R31, R42, R43. This page
is an explanatory design page: the plan reads it, and it decides nothing by itself. Each slot's
own *Camera path curve* block is where its trajectory in the world stands (`C19`, `K21`).

## The act's camera in one paragraph

The act holds far more than it travels: five stations perform while the camera reads them, one
world is flown through and left from above, and two erasures spend no move at all — the white
gate stops the camera, the fall is one whip and then a hold. The act's only sideways track is
slot 18's, across the cloud's two lobes; its only fly-through is slot 15's; its one exceptional
roll is slot 17's whip (`frame.md` · *Motion look*, *Roll*). Speeds below are the reference's
measured rows on the 480 × 852 capture (px/s, %/s, °/s); our design bands are the grammar's
([`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *The eight moves, as our bands*).

## Shot-list conventions

- **Shot size.** The grammar's holds and travels: near-hold, frontal hold with slow push,
  lateral glide, pull-back, punch/dive, lift/drop, fly-through, crane up, sideways track, whip
  with roll. No sixth move is named.
- **Angle · height.** Stations are read frontally, eye-level to the plane; the world is read
  from player height, then from above; the void is read from the origin outward.
- **Lens.** One lens for the film; there is no lens change inside a node
  ([`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *What this camera never does*).
- **Distance.** A station sits in the half-to-four-fifths width band at its hold and may be
  approached to ×1.42 and no closer inside a node.
- **Focus.** The device's point: the lit path, the figure's points, the frame's joint, the site
  ring, the terrain, the disc, the beam line. Depth blur is banded by depth inside one scene,
  never per object.
- **Shutter.** One, four or eight instants of 0.43 of a frame, by how far the world slides:
  hold crisp, dash four, whip eight (`stage2/design/choices.md` · C47). The HUD is never
  smeared; the stars and the head's glow take the smear at every move.

## Slot 11 · DeepSeek-R1 · reference f1011–1206 · ours f1120–1264

- **Owner.** [`plan.md`](plan.md) · Per-slot tasks · Slot 11; [`choices.md`](choices.md) · C10; [`constraints.md`](constraints.md) · K14, K15, K17; [`rationale.md`](rationale.md) · C10, K14, K15, K17.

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

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md)) and not the narrative arc.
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
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 11. Proof: [`evidence.md`](evidence.md) · Slot 11. Rig: [`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C10`; bound by `K14, K15, K17`; reasons: [`rationale.md`](rationale.md) · C10, K14, K15, K17; block admitted by `C19`, bound by `K21`.

## Slot 12 · IMO 2025 · reference f1206–1401 · ours f1264–1408

- **Owner.** [`plan.md`](plan.md) · Per-slot tasks · Slot 12; [`choices.md`](choices.md) · C11; [`constraints.md`](constraints.md) · K14, K15, K17; [`rationale.md`](rationale.md) · C11, K14, K15, K17.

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
  ([`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · Paper). The one drift is
  monotonic and never crosses the label band; it gives the star field its parallax (space
  against the plane). The dash's trace stands through the strike and into the construction (`trail` 0.45 s / 150 f / 10 f / 0.5, `C52`), so the arrival reads as one ember coming down. The push stays inside the ×1.4 inside-node limit.

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md)) and not the narrative arc.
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
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 12. Proof: [`evidence.md`](evidence.md) · Slot 12. Rig: [`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C11`; bound by `K14, K15, K17`; reasons: [`rationale.md`](rationale.md) · C11, K14, K15, K17; block admitted by `C19`, bound by `K21`.

## Slot 13 · GR00T N1.7 · reference f1401–1626 · ours f1408–1568

- **Owner.** [`plan.md`](plan.md) · Per-slot tasks · Slot 13; [`choices.md`](choices.md) · C12; [`constraints.md`](constraints.md) · K14, K15, K17; [`rationale.md`](rationale.md) · C12, K14, K15, K17.

Set: Volume, the assembling body ([`space.md`](space.md) · Slot 13). Reference row: `reference/08_notes/camera.md` § 2, row 12.

| State | Shot | Path and states | Speed (ref. measured) | Zoom | Roll | Focus · blur | Anchors · occlusions |
|---|---|---|---|---|---|---|---|
| A · fling | dive/punch out of slot 12's figure | the figure leaves up-left; the body's parts arrive | +180, +234 px/s | +42 %/s | 0 | focus the arriving parts; four instants | head out the bottom-right, back up |
| B · hold while the stack sinks in steps | near-hold, frontal, mechanic beside the frame | parts land and join the frame in steps; the camera holds | +6, +38 px/s | +1 %/s | 0 | focus the frame's joints; crisp per step | head rides up to the top, then right along the top |
| C · glide right, then back | lateral glide, out and return | solids and labels slide with the frame; read the assembled body | +102, +91 then −25, +38 px/s | +3 then +5 %/s | −3.4 then +1.6 °/s | focus the body whole; four instants | head parked where the last part joins |

- Means per phase: [`evidence.md`](evidence.md) · Slot 13 (`reference/03_motion/camera.csv` per-phase rows).
- **Transition out.** The frame's objects give way to slot 14's cloud; no cut, the hand-off is
  the parts becoming spheres.
- **Why this move.** The hold lets each step land before the next reads; the glide is the read
  of the assembled body. A lift past the body is available but not used: the claim is the
  assembly, not the stacking order.

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md)) and not the narrative arc.
- **Station.** P(s = 0.9848) = (157.568, 199.984, 0), P(s = 0.9946) = (159.136, 224.941, 0) [`computed`]; the roll +1.67°, tangent 86.6° at s = 0.9946.
- **Poses** [`designed`; coordinate triples computed at the module as it stands, not yet posed here]: target the station foot; view direction fixed 16° left, 9° above the normal (`stage1` · rig); position = target + view/zoom. Hold: zoom 1, d = 15.401 u.
- **Rule.** position = target + view/zoom; the aim's offset held in screen pixels; the track follows the head; the glide linear, the dolly on the rebuilt top solid smoothstep (rig easing).
- **d(t), v(t), a(t).** d = 15.4008/zoom: 15.401 u at the hold [`computed`]. v and a split into the track and the dolly; no speed in the stepwise hold. Per-frame peaks are module-as-stands.
- **Curvature.** κ_c(s) runs 0.000331 → 0.000262 u⁻¹ across s 0.9848 → 0.9946 (radius 3,020 → 3,815 u) [`computed`]; the dolly term −V·zoom′/zoom² adds to the track curvature; κ = 0 in the hold.
- **Length.** Track arc 24.9 u plus dolly 1.8 u = 26.7 u over the slot, ≈ 5.01 u/s over our 5.333 s window [`computed`].
- **Screen.** 180 px/unit at the hold (179.9·1) [`computed`]; the crash px/unit is computed when the arrival pose is posed and not claimed here; a point 6 u behind reads ≈0.720 of the station's scale [`computed`]. The %/s and °/s above are the screen column ([`evidence.md`](evidence.md) · Slot 13); this block is geometry, not a second speed column.
- **Smooth / broken.** Smooth through the fling, the stepwise hold and the out-and-back glide; breaks at the gap's start, each step's settle, the glide's turn; position continuous, speed not; break frames f1408, f1412, f1416, f1424, f1432 [`our window marks, `film/timing.js` s13].
- **Measured, computed, designed.** The reference side is screen only (`reference/03_motion/camera.csv` f1401–1413 ok 3/13; f1428–1512 ok 76/85; f1512–1599 ok 78/88; [`evidence.md`](evidence.md) · Slot 13): a 3-D reference path is not recoverable and is never claimed. Ours is computed from the rig; the fling, stepwise hold and glide are the designed move (`C12`); the pose triples are owed to this stage's camera task when it opens.
- **What the set pays for.** The assembled body's layers pay for the out-and-back glide; the dolly closes on the rebuilt top solid; a lift past the body is available but unused ([`space.md`](space.md) · Slot 13; stage 1 · camera families).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 13. Proof: [`evidence.md`](evidence.md) · Slot 13. Rig: [`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C12`; bound by `K14, K15, K17`; reasons: [`rationale.md`](rationale.md) · C12, K14, K15, K17; block admitted by `C19`, bound by `K21`.

## Slot 14 · Mythos 5 · reference f1626–1725 · ours f1568–1728

- **Owner.** [`plan.md`](plan.md) · Per-slot tasks · Slot 14; [`choices.md`](choices.md) · C13; [`constraints.md`](constraints.md) · K14, K15, K17; [`rationale.md`](rationale.md) · C13, K14, K15, K17.

Set: Volume / instanced field, the candidate cloud ([`space.md`](space.md) · Slot 14). Reference
row: `reference/08_notes/camera.md` § 2, row 12b.

| State | Shot | Path and states | Speed (ref. measured) | Zoom | Roll | Focus · blur | Anchors · occlusions |
|---|---|---|---|---|---|---|---|
| A · cloud fills the frame | wide near-hold | the field fills the frame; no passing fit | no tracked speed | — | — | focus the field's depth | head at the field's centre |
| B · glide left with roll | lateral glide over the field | drift left over the candidates toward the site | −226, +112 px/s | −3 %/s | +10 °/s | focus the site ahead; four instants | parallax over the field; no set occlusion |
| C · dive onto the site | dive/commit | commit to the one site; the ring where the cloud lands | dive zoom +86 %/s | +86 %/s | +1 °/s | focus the landing ring; heavy shutter in the dive | head at the ring |

- Means per phase: [`evidence.md`](evidence.md) · Slot 14 (`reference/03_motion/camera.csv` per-phase rows).
- **Transition out.** The site's ground streams in below, handing slot 15 its world.
- **Why this move.** The cloud has no plane edge to slide along; the glide keeps the field
  broad, and the dive commits the frame to the one target. The roll is the glide roll, inside the
  band the grammar names; it is not the fall's exception roll.

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md)) and not the narrative arc.
- **Station.** P(s = 0.9946) = (159.136, 224.941, 0), P(s = 0.9967) = (159.472, 230.682, 0) [`computed`]; the roll +1.69°, tangent 86.7° at s = 0.9967.
- **Poses** [`designed`; coordinate triples computed at the module as it stands, not yet posed here]: target the site ring; view direction fixed 16° left, 9° above the normal (`stage1` · rig); position = target + view/zoom. Hold: zoom 1, d = 15.401 u.
- **Rule.** position = target + view/zoom; the aim's offset held in screen pixels; the track drifts left over the field; the dive closes along the normal onto the site (rig easing).
- **d(t), v(t), a(t).** d = 15.4008/zoom: 15.401 u at the hold [`computed`]. v and a split into the track and the dive dolly; no speed in the field's broad hold.
- **Curvature.** κ_c(s) runs 0.000262 → 0.000249 u⁻¹ across s 0.9946 → 0.9967 (radius 3,815 → 4,011 u) [`computed`]; the dolly term −V·zoom′/zoom² adds to the track curvature; κ = 0 in the hold.
- **Length.** Track arc 5.9 u plus dolly 0 u = 5.9 u over the slot, ≈ 1.11 u/s over our 5.333 s window [`computed`].
- **Screen.** 180 px/unit at the hold (179.9·1) [`computed`]; the dive px/unit is computed when the dive pose is posed and not claimed here; a point 6 u behind reads ≈0.720 of the station's scale [`computed`]. The %/s and °/s above are the screen column ([`evidence.md`](evidence.md) · Slot 14); this block is geometry, not a second speed column.
- **Smooth / broken.** Smooth through the fill, the roll glide and the dive; breaks at the gap's start, the glide's roll entry, the dive's commit; position continuous, speed not; break frames f1568, f1572, f1576, f1584, f1592 [`our window marks, `film/timing.js` s14].
- **Measured, computed, designed.** The reference side is screen only (`reference/03_motion/camera.csv` f1626–1653 ok 0/28; f1653–1671 ok 8/19; f1671–1707 ok 4/37; [`evidence.md`](evidence.md) · Slot 14): a 3-D reference path is not recoverable and is never claimed. Ours is computed from the rig; the fill, roll glide and dive are the designed move (`C13`); the pose triples are owed to this stage's camera task when it opens.
- **What the set pays for.** The field has no plane edge to slide along; the glide keeps the candidates broad, the dive commits to the one site, and the ring is the target the dolly closes on ([`space.md`](space.md) · Slot 14; stage 1 · camera families).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 14. Proof: [`evidence.md`](evidence.md) · Slot 14. Rig: [`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C13`; bound by `K14, K15, K17`; reasons: [`rationale.md`](rationale.md) · C13, K14, K15, K17; block admitted by `C19`, bound by `K21`.

## Slot 15 · One Prompt · reference f1725–1899 · ours f1728–1888

- **Owner.** [`plan.md`](plan.md) · Per-slot tasks · Slot 15; [`choices.md`](choices.md) · C14; [`constraints.md`](constraints.md) · K14, K15, K17; [`rationale.md`](rationale.md) · C14, K14, K15, K17.

Set: World, the voxel world ([`space.md`](space.md) · Slot 15). Reference row: `reference/08_notes/camera.md` § 2, row 13.

| State | Shot | Path and states | Speed (ref. measured) | Zoom | Roll | Focus · blur | Anchors · occlusions |
|---|---|---|---|---|---|---|---|
| A · prompt typed; low fly-through | fly-through at player height | low glide over hills and block trees; the prompt typed at the head | no tracked speed; near terrain passes down | — | — | banded depth blur, near band softens first | head absent while the world takes over (`reference/08_notes/camera.md` § 4, 57.1–64.7) |
| B · crane up, pull-back to bare sky, roll, rush forward | crane up, then pull-back | climb past the lake and the dome; the island shrinks to a strip; terrain rushes back in | −582, −566 then −465, −339 px/s | −29 then −21 %/s | −6 then +24 °/s | focus the retreating terrain; four instants | HUD reads on the brightest sky (K5); no scrim |
| C · rise: the disc revealed | rise to above ground | the island disc rises from the bottom edge, top-down | −20, −147 px/s | −39 %/s, endpoint ×0.67 | +1 °/s | focus the whole disc | disc centred against black space |

- Means per phase: [`evidence.md`](evidence.md) · Slot 15 (`reference/03_motion/camera.csv` per-phase rows).
- **Transition out.** The disc blows out into slot 16's white gate.
- **Why this move.** A ground plane is the only set with a distance to travel over: the
  fly-through's parallax supplies the scale the station sets lack, the crane takes the viewer
  back to the disc, and the pull-back to a whole disc is a move only a world can close
  (`reference/grammar/space.md` · World). The reference's washed-out HUD on white sky is not
  carried over.

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md)) and not the narrative arc.
- **Station.** One point: P(s = 0.9967) = (159.472, 230.682, 0) [`computed`]; the roll +1.69°, tangent 86.7° at s = 0.9967 (rig law). The slot shares u = 0.993358 with 14 and 16. Reading paid by `C25` (pays C20): the camera leaves the rig's track on one closed-form path; the world does not move past a fixed framing. The start pose is slot 14's dive endpoint, inherited unchanged; the departure from the track is this slot's own move.
- **Poses** [`designed`; coordinate triples computed at the module as it stands, not yet posed in the film]: three beats on one path, posed in the v3 island's own facts — A low fly-through at player height along the opened grass/pond corridor (x ∈ [−3, 3], z ∈ [−4, 12], ground capped 2.5 u); B crane up past the pond and main peak, pull-back to bare sky, sky roll; C rise to the top-down disc reveal. Start: the inherited station pose, target the station foot, d = 15.401 u at zoom 1, view 16° left, 9° above the normal (`stage1` · rig). B mid-beat: zoom ×0.80, d = 19.251 u [`computed`: 15.4008/0.80]. End: top-down over the disc, target the disc centre, zoom ×0.67, d = 22.986 u [`computed`: 15.4008/0.67], roll +1°. The probe's island-local key translations are measured off the v3 island facts (T1.2); the film's pose triples remain owed to the mount (`C23`).
- **Rule.** One closed form of time (`C3`), Catmull-Rom across the three key poses; position = target + view/zoom along the beat's ray; the aim's offset held in screen pixels. Position and velocity are continuous at the keys; acceleration breaks are booked under *Smooth / broken*.
- **d(t), v(t), a(t).** d = 15.4008/zoom on the beat ray: 15.401 u at the start, 19.251 u at the B beat, 22.986 u at the reveal endpoint [`computed`]. v and a split into the track (aim) term and the dolly (P − T) term; the head probe's sweep (`probes/head/sweep-path.js`) measures both per frame over all 160 frames. Reswept off the v3 island: peak |vP| 20.426 u/s, peak |aP| 311.483 u/s² [`computed` off the module]. Min corridor clearance 2.05 u at f61 (t 2.033 s) [`computed` off the module ground model]. Last frame f159: zoom ×0.67, measured d 22.699 u (window-end rig-law d 22.986 u), roll 1.09°. Per-frame peaks are module-as-stands, not design values. The reading choice (world past a fixed camera vs. camera leaves the track) is closed by `C25` (pays C20): the camera leaves the track.
- **Curvature.** κ_c(s) = 0.000249 u⁻¹ at s 0.9967 (a 4,011-unit radius) [`computed`] on the station curve; the slot's own path κ is swept off the module (peak 0.56913 u⁻¹, module-as-stands) [`computed`], not booked against κ_c.
- **Length.** Track (aim) arc 33.75 u plus dolly arc 45.54 u = 79.30 u over the 5.333 s window, ≈14.87 u/s average [`computed` off the module, island-local facts]. The rig-track arc the previous block booked at 0 u is superseded: this slot travels.
- **Screen.** 179.9 px/unit at zoom 1 [`computed`]; the ×0.67 endpoint ≈120.5 px/unit [`computed`: 179.9·0.67]; a point 6 u behind the station reads ≈0.720 of the station's scale at zoom 1 [`computed`]. The disc centre's screen x/y per frame are in the sweep log; the crash px/unit is computed when the arrival pose is posed and not claimed here. The %/s and °/s above are the screen column ([`evidence.md`](evidence.md) · Slot 15); this block is geometry, not a second speed column.
- **Smooth / broken.** Closed form of time; position continuous, velocity continuous at the CR keys. Acceleration breaks at the A→B key f72 (t 2.400 s) and the B→C key f130 (t 4.333 s): the three beats carry their own speed law, shared key pose, no cut. Open boundary f0: starts on 14's landed dive, v = 0; close boundary f159: the reveal holds top-down, the arrival derivative into 16 is owed to the mount (`C23`). The world's own content steps f1732, f1736, f1744, f1752 are content steps, not path breaks [`our window marks, `film/timing.js` s15].
- **Measured, computed, designed.** The reference side is screen only (`reference/03_motion/camera.csv` f1707–1794 ok 0/88; f1794–1878 ok 12/85; f1875–1896 ok 22/22; [`evidence.md`](evidence.md) · Slot 15): a 3-D reference path is not recoverable and is never claimed. Ours is computed from the rig and swept off the module; the fly-through, crane, pull-back and reveal are the designed move (`C14`); the probe's key translations are posed against the v3 island facts (T1.2); the film's pose triples remain owed to the camera task at the mount (`C23`).
- **What the set pays for.** The world's ground plane is the act's only surface with a distance to travel over: the fly-through's parallax supplies the scale the station sets lack, the crane takes the viewer back to the disc, and the pull-back to a whole disc is a move only a world can close ([`space.md`](space.md) · Slot 15; stage 1 · camera families).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 15. Proof: [`evidence.md`](evidence.md) · Slot 15. Rig: [`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C14`; bound by `K14, K15, K17`; reasons: [`rationale.md`](rationale.md) · C14, K14, K15, K17; block admitted by `C19`, bound by `K21`.

## Slot 16 · The white gate · reference f1899–1908 · ours f1888–2048

- **Owner.** [`plan.md`](plan.md) · Per-slot tasks · Slot 16; [`choices.md`](choices.md) · C15; [`constraints.md`](constraints.md) · K14, K15; [`rationale.md`](rationale.md) · C15, K14, K15.

Set: Void, no set ([`space.md`](space.md) · Slot 16). Reference row: `reference/08_notes/camera.md` § 2, row G.

| State | Shot | Path and states | Speed | Zoom | Roll | Focus · blur | Anchors |
|---|---|---|---|---|---|---|---|
| — | none | the camera stops; the light does it | no tracked row (f1899–1908) | — | — | none | HUD steps out itself under the gate |

- **Transition out.** The whip into slot 17 begins before the white has gone (`reference/08_notes/camera.md` § 2,
  row G).
- **Why this move.** There is no station to frame: a hold is the only move a void affords, and
  the gate layer is the change, not the camera.

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md)) and not the narrative arc.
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
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 16. Proof: [`evidence.md`](evidence.md) · Slot 16. Rig: [`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C15`; bound by `K14, K15`; reasons: [`rationale.md`](rationale.md) · C15, K14, K15; block admitted by `C19`, bound by `K21`.

## Slot 17 · The fall to black · reference f1908–1944 · ours f2048–2208

- **Owner.** [`plan.md`](plan.md) · Per-slot tasks · Slot 17; [`choices.md`](choices.md) · C16; [`constraints.md`](constraints.md) · K14, K15, K17; [`rationale.md`](rationale.md) · C16, K14, K15, K17.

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

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md)) and not the narrative arc.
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
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 17. Proof: [`evidence.md`](evidence.md) · Slot 17. Rig: [`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C16`; bound by `K14, K15, K17`; reasons: [`rationale.md`](rationale.md) · C16, K14, K15, K17; block admitted by `C19`, bound by `K21`.

## Slot 18 · Navier–Stokes · reference f1944–2370 · ours f2208–2432

- **Owner.** [`plan.md`](plan.md) · Per-slot tasks · Slot 18; [`choices.md`](choices.md) · C17; [`constraints.md`](constraints.md) · K14, K15, K16, K17; [`rationale.md`](rationale.md) · C17, K14, K15, K16, K17.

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

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md)) and not the narrative arc.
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
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 18. Proof: [`evidence.md`](evidence.md) · Slot 18. Rig: [`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C17`; bound by `K14, K15, K16, K17`; reasons: [`rationale.md`](rationale.md) · C17, K14, K15, K16, K17; block admitted by `C19`, bound by `K21`.

## Anchors across the act

- **The HUD does not move** in any slot: year centred, title and subtitle on their baselines,
  through every push, glide and whip (`reference/08_notes/camera.md` § 4; `stage2/K6`).
- **The head parks on the device.** Slot 11 on the lit path's front; slot 12 at point A; slot 13
  where the last part joins; slot 14 at the landing ring; slot 15 absent in the world; slot 16
  none; slot 17 at the origin; slot 18 at the right edge, then on the beam. It re-aims by an
  edge in 0.2–0.5 s at 400–1,500 px/s.
- **Occlusions.** The HUD band is kept clear in every framing; no station piece crosses it.
  Slot 15's prompt sits at the head in the world band, not the screen band.

## Transitions in and out

| Gap | Kind | What leaves | What arrives |
|---|---|---|---|
| 10 → 11 | warp | the folding chain, lower-left | the tree's root, from the head's line |
| 11 → 12 | warp | the tree, vertical streaks | the figure, point A; head out bottom and back up |
| 12 → 13 | warp (rain) | the figure, up-left | the body's parts; head out bottom-right and back up |
| 13 → 14 | hand-off, no cut | the body's parts become spheres | the candidate cloud |
| 14 → 15 | descent | the site's ground streams in below | the voxel world |
| 15 → 16 | white gate | the disc blows out | the held white; the whip head-start |
| 16 → 17 | whip head-start | the white has not gone | the fall through the void |
| 17 → 18 | black hold | the disc, already gone | the equation types on black |
| 18 → 19 | climb up the beam | the terrain falls away below | the credit's two lines |

## What this camera never does

No cut inside a node. No roll outside a named move: slot 14's glide roll, slot 15's sky roll,
slot 17's whip. No push past ×1.42 inside a node; the in-node endpoint ratios here are ×0.83,
×1.13, ×0.67 and ×0.42. No travel sideways except a named glide or track. No move of the HUD.
No second camera, no lens change, no rack focus outside a node's declared focus move
(`reference/grammar/camera.md` · *What this camera never does*).

## Sources

| What | Where |
|---|---|
| The eight moves and their bands | [`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 1 |
| Per-scene speeds, zoom, roll, what holds still | same, § 2, rows 10, 11, 12, 12b, 13, G, 13b, 14 |
| Gaps: streaks, star drift, old device, head | same, § 3 |
| HUD fixity, park table, head rides and absences | same, § 4 |
| The eight rules, applied or bent | same, *For our rebuild* |
| Measured per-frame rows | [`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv), [`frames.csv`](../../../reference/03_motion/frames.csv), [`head_runs.csv`](../../../reference/03_motion/head_runs.csv), [`hud.csv`](../../../reference/03_motion/hud.csv) |
| Our named moves and joins | [`STORYBOARD.md`](../../../STORYBOARD.md) · Frames 11–18; [`film/timing.js`](../../../film/timing.js) · s11–s18 |
