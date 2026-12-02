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
- **Focus.** The device's point: the lit path, the figure's points, the shell's joint, the
  sphere's rim, the terrain, the disc, the beam line. Depth blur is banded by depth inside one
  scene, never per object.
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

## Slot 13 · Self-build · reference f1401–1626 · ours f1408–1568

- **Owner.** [`plan.md`](plan.md) · Per-slot tasks · Slot 13; [`choices.md`](choices.md) · C65, C60; [`constraints.md`](constraints.md) · K14, K15, K17; [`rationale.md`](rationale.md) · C65, C60, K14, K15, K17.

Set: Volume, the self-building lineage ([`space.md`](space.md) · Slot 13). Reference row: `reference/08_notes/camera.md` § 2, row 12.

| State | Shot | Path and states | Speed (ref. measured) | Zoom | Roll | Focus · blur | Anchors · occlusions |
|---|---|---|---|---|---|---|---|
| A · crossing | the arrival out of slot 12's page | the rig's crossing onto the stand (arrive f1408–1424, eased in and out); the head darts out the top edge (`leave` f1408–1420, head x 190 px, head 1500 px) and its travel is carried, not reset | the reference's fling reads +180, +234 px/s | — | the roll the window before ended with decays over the dash | focus the arriving column; the crossing's own instants | the head out of the frame and carried; the HUD band clear |
| B · the stand held | frontal hold at the rig's stand | nothing moves but the device: the weave, the emit, the bowl, the pour, the seal, the yarn swell, the two sink pulses stepping the column down-right, the older self out the bottom edge | no tracked speed — the camera is still (reference hold: +6, +38 px/s) | 0 | 0 | focus the working column; the device draws its own exposure | the head away (`headAway`); the date rolls 2026.02 → 03 → 04 |

- Means per phase: [`evidence.md`](evidence.md) · Slot 13 (`reference/03_motion/camera.csv` per-phase rows).
- **Transition out.** The window ends on the open bowl over the third ball, the entering tip below — slot 14's smash takes it from there (`C65`). The head is out of the shot.
- **Why this move.** The set is a working position: the camera crosses onto its stand and holds, because the motion the window is about is the device's own — the weave, the two sink pulses, the hand-out of the older self. The owner's ruling sets it: node 13 is purely a sphere building itself, and the frame holds still after the crossing (`C65`; the reference's own camera does not move through the window). A glide or a push would invent a second subject.

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md)) and not the narrative arc.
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
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 13. Proof: [`evidence.md`](evidence.md) · Slot 13. Rig: [`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C65`, `C60`; bound by `K14, K15, K17`; reasons: [`rationale.md`](rationale.md) · C65, C60, K14, K15, K17; block admitted by `C19`, bound by `K21`.

## Slot 14 · World-seed · reference f1626–1725 · ours f1568–1728

- **Owner.** [`plan.md`](plan.md) · Per-slot tasks · Slot 14; [`choices.md`](choices.md) · C66, C69, C70; [`constraints.md`](constraints.md) · K14, K15, K17; [`rationale.md`](rationale.md) · C66, C69, C70, K14, K15, K17.

Set: Volume, the world-seed ([`space.md`](space.md) · Slot 14). Reference
row: `reference/08_notes/camera.md` § 2, row 12b.

| State | Shot | Path and states | Speed (ref. measured) | Zoom | Roll | Focus · blur | Anchors · occlusions |
|---|---|---|---|---|---|---|---|
| A · the stand held | wide hold on the hand-off | the lineage's last two cycles run out of s13's bowl; the seed forms, swells, draws in and implodes to two dots (f1670–1674); the stand held (`pose f1568 stand`, `pose f1674 stand f1568`) | still — measured f1568–1674 no travel | — | — | focus the seed's core | the head returns f1652 above the line (`HEAD_RISE` 1), out of the stand's frame; no HUD title |
| B · crane to the overlook | crane up and back | from rest at f1675 to the overlook off the island's corner — the dot at the frame's lower left, the ground empty toward the upper right [`measured`: max 1.16 u/f, max turn 1.63°/f (f1686–1689), island units] | the reference's glide left reads −226, +112 px/s; roll +10 °/s | — | turn 1.63°/f peak [`measured`] | focus the corner; four instants on the crane | the camera in place before the ground exists (`C66`) |
| C · the overlook hold | hold at the overlook | still f1700–1720 while the ground paves in from nothing from the rim column under the stand (first column f1688); the overlook's settle drift measured max 0.73 u/f (f1696–1727) [`measured`] | 0.73 u/f peak [`measured`] | — | — | focus the paving front; crisp | the bare caret types mid-right (f1678–1726); the date rolls 2026.05 → 06 |
| D · leave into descent | leave from rest | from rest at f1720, mid-descent at the window's end; the descent's own speeds are slot 15's | the reference's dive reads +86 %/s | — | — | focus the descent's ground | the island paving toward the upper right |

- Means per phase: [`evidence.md`](evidence.md) · Slot 14 (`reference/03_motion/camera.csv` per-phase rows).
- **Transition out.** The window leaves the overlook mid-descent, the island paving toward its upper right, and hands slot 15 the descent onto the same ground — no second terrain, the seam one curve (`C70`).
- **Why this move.** The owner's corrections of 2026-12-01 set the space: the camera is in place looking at empty ground before the chunks pave in — “要从边缘开始铺进上来整个空岛的分块…没有地形从无到有” — and the burst point is the island's corner, the terrain spreading toward the frame's upper right. The crane to the overlook is what puts the camera there; the hold is what lets the birth read as generation in progress (`C66`, `C68`). The head returns above the line, never pulled down onto the dot (“不需要红点强制跑到镜头里”, `C69`).

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md)) and not the narrative arc.
- **Station.** P(s = 0.9946) = (159.136, 224.941, 0), P(s = 0.9967) = (159.472, 230.682, 0) [`computed`]; the roll +1.69°, tangent 86.7° at s = 0.9967.
- **Poses** [`designed`; the line generated]: the window's line is generated (`C70`) — it opens on the rig's stand (`pose f1568 stand`), holds it to f1674 (`pose f1674 stand f1568`), then runs the crane and overlook keys f1677–f1728 at three decimals, yaw and pitch eased on their beats, one curve with s15's (`line36.mjs` → STORYBOARD Frame 14 → `generate.py`). The `lift` beat f1650–1656 (head −1500 px, head x −190 px) carries the head back above the line, where `world-seed.js` feeds it a point one unit above its station (`HEAD_RISE` 1, `C69`).
- **Rule.** position = target + view/zoom on the rig's stand to f1674; then the generated curve's own place and aim, the up carried by the keys (`u` 0,1,0); a roll the window before ended with decays over the dash (`camera.js`).
- **d(t), v(t), a(t).** The place runs along the generated curve by arc length under an eased speed profile [`computed` by `line36.mjs`]; the measured speed and turn peaks per state are the table's [`measured`, island units, `L87`]. No rig d/zoom term applies to the generated stretch: the path is the camera's own.
- **Curvature.** κ_c(s) runs 0.000262 → 0.000249 u⁻¹ across s 0.9946 → 0.9967 (radius 3,815 → 4,011 u) [`computed`]; the generated stretch's curvature is the curve's own, max turn measured 1.63°/f on the crane (f1686–1689) [`measured`].
- **Length.** The stand travels no distance to f1674; the crane and overlook arcs are the generated curve's, not re-swept this pass — the sweep is owed to the mount (`C23`), the peaks are `L87`'s.
- **Screen.** 180 px/unit at the stand (179.9·1) [`computed`]; a point 6 u behind reads ≈0.720 of the station's scale [`computed`]. The %/s and °/s above are the screen column ([`evidence.md`](evidence.md) · Slot 14); this block is geometry, not a second speed column.
- **Smooth / broken.** Rest to rest at the stand's end and the crane's start; the overlook hold still; the leave from rest at f1720; position continuous, speed eased [`designed`, `C70`]. The rig's marks f1568, f1572, f1576, f1584, f1592 are the window's change steps, not path breaks [`our window marks, `film/timing.js` s14].
- **Measured, computed, designed.** The reference side is screen only (`reference/03_motion/camera.csv` f1626–1653 ok 0/28; f1653–1671 ok 8/19; f1671–1707 ok 4/37; [`evidence.md`](evidence.md) · Slot 14): a 3-D reference path is not recoverable and is never claimed. Ours is the generated curve (`C70`), the stand the rig's law; the speed and turn peaks are measured (`speed.mjs`, island units, `L87`); the film's own render proves the window (`L86`, `L88`).
- **What the set pays for.** An empty corner pays for the overlook: the camera must stand somewhere the island's birth can read from nothing, and the corner on the film's curve is where the trail and head already are ([`space.md`](space.md) · Slot 14; stage 1 · camera families).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 14. Proof: [`evidence.md`](evidence.md) · Slot 14. Rig: [`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C66`, `C69`, `C70`; bound by `K14, K15, K17`; reasons: [`rationale.md`](rationale.md) · C66, C69, C70, K14, K15, K17; block admitted by `C19`, bound by `K21`.

## Slot 15 · One sentence, one world · reference f1725–1899 · ours f1728–1888

- **Owner.** [`plan.md`](plan.md) · Per-slot tasks · Slot 15; [`choices.md`](choices.md) · C67, C68, C69, C70, C71; [`constraints.md`](constraints.md) · K14, K15, K17; [`rationale.md`](rationale.md) · C67, C68, C69, C70, C71, K14, K15, K17.

Set: World, the floating island ([`space.md`](space.md) · Slot 15). Reference row: `reference/08_notes/camera.md` § 2, row 13.

| State | Shot | Path and states | Speed (ref. measured) | Zoom | Roll | Focus · blur | Anchors · occlusions |
|---|---|---|---|---|---|---|---|
| A · descent onto the plain | take s14's leave | the frame takes Frame 14's descent mid-move and comes onto the plain beside the corner [`measured`: max 1.07 u/f (f1728–1759), island units]; the far side's last columns come into place, each at its own time | the reference's low pass reads no tracked speed | — | — | focus the plain; the island takes no blur and no fog (`soft: () => 0`) | the HUD card decodes at 59.0; no in-world prompt |
| B · low glide toward the pond | low glide over the island | glides over it toward the pond (reached about f1786) [`measured`: max 0.35 u/f, max turn 0.13°/f (f1760–1791)]; the island whole by f1788 (`C68`) | the reference's crane reads −582, −566 px/s; zoom −29 %/s; roll −6 °/s | — | no roll — the generated keys carry r 0 | focus the pond's basin | the head above the island, out of the glide's frame |
| C · lift, turning right | lift off the plain | lifts off it turning right (yaw f1796–1852) as the last crowns leave the frame's foot [`measured`: max 1.11 u/f, 1.37°/f (f1792–1823)] | the reference's rush reads −465, −339 px/s; zoom −21 %/s; roll +24 °/s | — | yaw on its own beat list, no roll | focus the plain dropping away | the head and trail appear at the lift (`C69`) |
| D · sky beat and pull-back | beat of sky; pull-back | a beat of all sky with the sun's pass f1830–1851 while it draws back over the void [`measured`: max 1.83 u/f (peak f1836–1838), 1.38°/f]; then the island whole, broadside from its start's side — the start corner with the curve, the head above it, the trail hanging under it [`measured`: f1856–1887 max 1.31 u/f, 1.39°/f] | the reference's rise reads −20, −147 px/s; zoom −39 %/s (×0.67); roll +1 °/s | — | no roll | focus the island whole; the bloom swelling from f1872 | the island seen broadside, not top-down (the owner's, `C66`) |

- Means per phase: [`evidence.md`](evidence.md) · Slot 15 (`reference/03_motion/camera.csv` per-phase rows).
- **Transition out.** The island floods with its own light toward the gate (`BLOOM` from f1872); slot 16 is not built, so at v38 the window's end meets black at f1888.
- **Why this move.** A ground is the only set with a distance to travel over: the descent lands the viewer on it, the glide reads it at block pitch, the lift turns the world into a view, and the pull-back closes on the island whole — the owner's ask that the showing be the camera's own smooth motion (“就全靠镜头的丝滑移动搞定展现”, 2026-12-01), with the head and trail revealed only once the island is complete and the camera lifts (“只有在做完最后岛生成完然后镜头抬升才把红点和不熄灭轨迹露出来的”, `C69`). The island seen broadside, not top-down, is the owner's (`C66`).

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md)) and not the narrative arc.
- **Station.** One point: P(s = 0.9967) = (159.472, 230.682, 0) [`computed`]; the roll +1.69°, tangent 86.7° at s = 0.9967 (rig law). The slot shares u = 0.993358 with 14 and 16. Reading paid by `C25` (pays C20): the camera leaves the rig's track on one closed-form path; the world does not move past a fixed framing. The window's own start is the generated curve's continuation of s14's line — its first pose is Frame 14's last (`C70`), not the rig's booked dive endpoint.
- **Poses** [`designed`; the line generated]: the window's line is generated (`C70`) — one curve with s14's, written by the lead session's script `line36.mjs` (output `keys36.mjs`), patched into STORYBOARD Frame 15 and read by `generate.py`: a place along a centripetal Catmull-Rom by arc length under an eased speed profile, keys every third frame at three decimals, yaw and pitch on separate beat lists, the up carried by the keys (`u` 0,1,0), no roll anywhere. The states are the curve's phases: the descent onto the plain beside the corner (f1728–1759), the low glide toward the pond (f1760–1791, reached about f1786), the lift off the plain turning right (yaw f1796–1852), the beat of all sky with the sun's pass (f1824–1855), the pull-back to the island whole, broadside from its start's side (f1856–1887). The probe's island-local keys of the earlier line are history (`C62`, superseded). The seam is literal: Frame 14's generated line's last pose is f1728, identical to this line's first — the two windows sample one curve.
- **Rule.** One closed form of time (`C3`); the place by arc length under the eased speed profile, the view a yaw and a pitch eased between their beats; the aim's offset held in screen pixels; the up kept level by the keys (`C70`).
- **d(t), v(t), a(t).** The place runs under one eased speed a phase at a time [`computed` by `line36.mjs`]; the measured speed and turn peaks per state are the table's [`measured`, island units — 184.4 world units = 1 island unit — `L87`]: descent max 1.07 u/f, glide max 0.35 u/f and 0.13°/f, lift max 1.11 u/f and 1.37°/f, sky beat and pull-back max 1.83 u/f (peak f1836–1838) and 1.38°/f, last stretch max 1.31 u/f and 1.39°/f. No rig d/zoom term applies: the path is the camera's own; the arrival derivative into slot 16 is owed to the mount (`C23`).
- **Curvature.** κ_c(s) = 0.000249 u⁻¹ at s 0.9967 (a 4,011-unit radius) [`computed`] on the station curve; the curve's own turning is measured as the turn peaks above, not booked against κ_c.
- **Length.** The arc is the generated curve's, not re-swept this pass — the sweep is owed to the mount (`C23`); the speed peaks are `L87`'s.
- **Screen.** 179.9 px/unit at zoom 1 [`computed`]; a point 6 u behind the station reads ≈0.720 of the station's scale at zoom 1 [`computed`]. The pull-back's px/unit is computed when the arrival pose is posed and not claimed here. The %/s and °/s above are the screen column ([`evidence.md`](evidence.md) · Slot 15); this block is geometry, not a second speed column.
- **Smooth / broken.** The place is continuous and velocity-continuous across the whole window — the v35 jerk's measured pulse (1.13 → 0.75 → 1.36 → 0.82 → 1.35 → 0.63 u/f) is gone at its cause (`C70`); the seam takes Frame 14's curve without a hand-match. The window's change steps f1728, f1732, f1736, f1744, f1752 are content steps, not path breaks [`our window marks, `film/timing.js` s15].
- **Measured, computed, designed.** The reference side is screen only (`reference/03_motion/camera.csv` f1707–1794 ok 0/88; f1794–1878 ok 12/85; f1875–1896 ok 22/22; [`evidence.md`](evidence.md) · Slot 15): a 3-D reference path is not recoverable and is never claimed. Ours is the generated curve (`C70`); the speed and turn peaks are measured (`speed.mjs`, island units, `L87`); the film's own render proves the window (`L87`, `L88`).
- **What the set pays for.** The island's ground is the act's only surface with a distance to travel over: the descent lands the viewer on it, the glide reads it at block pitch, the lift turns it into a view, and the pull-back closes on the island whole — a move only a world can close ([`space.md`](space.md) · Slot 15; stage 1 · camera families).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 15. Proof: [`evidence.md`](evidence.md) · Slot 15. Rig: [`reference/grammar/camera.md`](../../../reference/grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C67`, `C68`, `C69`, `C70`, `C71`; bound by `K14, K15, K17`; reasons: [`rationale.md`](rationale.md) · C67, C68, C69, C70, C71, K14, K15, K17; block admitted by `C19`, bound by `K21`.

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
  away from the frame (`headAway`, its travel carried); slots 14–15 on the curve one unit above
  the island's centre, out of the stand's frame until the camera lifts (`C69`); slot 16
  none; slot 17 at the origin; slot 18 at the right edge, then on the beam. It re-aims by an
  edge in 0.2–0.5 s at 400–1,500 px/s.
- **Occlusions.** The HUD band is kept clear in every framing; no station piece crosses it.
  Slot 14's prompt is a bare caret mid-right; slot 15 carries no in-world prompt,
  only the HUD card.

## Transitions in and out

| Gap | Kind | What leaves | What arrives |
|---|---|---|---|
| 10 → 11 | warp | the folding chain, lower-left | the tree's root, from the head's line |
| 11 → 12 | warp | the tree, vertical streaks | the figure, point A; head out bottom and back up |
| 12 → 13 | warp (rain) | the figure, up-left | the shell pair's first shell; head out bottom-right and back up |
| 13 → 14 | hand-off, no cut | the open bowl over the third ball, the entering tip below | the lineage's swap point `EXIT` — bowl 3 closes into ball 4; the seed's core ignites there |
| 14 → 15 | descent | the stand leaves the overlook mid-move, the island paving toward the upper right | the same descent onto the same ground — one curve across the seam (`C70`) |
| 15 → 16 | white gate (designed; not built) | the island floods with its own light toward the gate (`BLOOM` from f1872); at v38 the frame meets black at f1888 | the held white; the whip head-start |
| 16 → 17 | whip head-start | the white has not gone | the fall through the void |
| 17 → 18 | black hold | the disc, already gone | the equation types on black |
| 18 → 19 | climb up the beam | the terrain falls away below | the credit's two lines |

## What this camera never does

No cut inside a node. No roll outside a named move: slot 17's whip — slots 14–15's generated
lines carry none, r 0 on every key (`C70`). No push past ×1.42 inside a node. No travel sideways
except a named glide or track. No move of the HUD.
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
