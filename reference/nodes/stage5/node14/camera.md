# Slot 14 · Camera

> The camera for slot 14. Anchor: [`README.md`](README.md). Set: [`space.md`](space.md).
> The act's shared camera: [`../README.md`](../README.md#the-acts-camera).

## Slot 14 · World-seed · reference f1626–1725 · ours f1568–1728

- **Owner.** [`plan.md`](../../../../stages/stage5/design/plan.md) · Per-slot tasks · Slot 14; [`choices.md`](../../../../stages/stage5/design/choices.md) · C66, C69, C70; [`constraints.md`](../../../../stages/stage5/design/constraints.md) · K14, K15, K17; [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C66, C69, C70, K14, K15, K17.

Set: Volume, the world-seed ([`space.md`](space.md) · Slot 14). Reference
row: `reference/08_notes/camera.md` § 2, row 12b.

| State | Shot | Path and states | Speed (ref. measured) | Zoom | Roll | Focus · blur | Anchors · occlusions |
|---|---|---|---|---|---|---|---|
| A · the stand held | wide hold on the hand-off | the lineage's last two cycles run out of s13's bowl; the seed forms, swells, draws in and implodes to two dots (f1670–1674); the stand held (`pose f1568 stand`, `pose f1674 stand f1568`) | still — measured f1568–1674 no travel | — | — | focus the seed's core | the head returns f1652 above the line (`HEAD_RISE` 1), out of the stand's frame; no HUD title |
| B · crane to the raised overlook | crane up and back | from rest at f1677 to the raised overlook off the island's corner — the dot at the frame's lower left, the ground empty toward the upper right; the crane and hold are 18 u above the island's first line so the continent beyond clears the coast [`designed`; not re-measured this pass] | the reference's glide left reads −226, +112 px/s; roll +10 °/s | — | turn 1.63°/f peak on the first line, pre-raise reading [`measured`; not re-measured after the raise] | focus the corner; four instants on the crane | the camera in place before the ground exists (`C66`) |
| C · the overlook hold | hold at the raised overlook | still f1700–1720 while the ground paves in from nothing from the rim column under the stand (first column f1688); the continent enters whole at f1712 beyond it [`designed`] | still | — | — | focus the paving front; crisp | the bare caret types mid-right (f1678–1726); the date rolls 2026.05 → 06 |
| D · leave into descent | leave from rest | from rest at f1720, mid-descent from the raised overlook at the window's end; the descent's own speeds are slot 15's | the reference's dive reads +86 %/s | — | — | focus the descent's ground | the island paving toward the upper right; the continent beyond |

- Means per phase: [`evidence.md`](evidence.md) · Slot 14 (`reference/03_motion/camera.csv` per-phase rows).
- **Transition out.** The window leaves the raised overlook mid-descent, the island paving toward its upper right and the continent standing beyond, and hands slot 15 the descent onto the same ground — no second terrain, the seam one curve (`C70`).
- **Why this move.** The owner's corrections of 2026-12-01 set the space: the camera is in place looking at empty ground before the chunks pave in — “要从边缘开始铺进上来整个空岛的分块…没有地形从无到有” — and the burst point is the island's corner, the terrain spreading toward the frame's upper right. The crane to the overlook is what puts the camera there; the hold is what lets the birth read as generation in progress (`C66`, `C68`). The head returns above the line, never pulled down onto the dot (“不需要红点强制跑到镜头里”, `C69`).

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../07_timeline/axis.md)) and not the narrative arc.
- **Station.** P(s = 0.9946) = (159.136, 224.941, 0), P(s = 0.9967) = (159.472, 230.682, 0) [`computed`]; the roll +1.69°, tangent 86.7° at s = 0.9967.
- **Poses** [`designed`; the line generated]: the window's line is generated (`C70`) — it opens on the rig's stand (`pose f1568 stand`), holds it to f1674 (`pose f1674 stand f1568`), then runs the crane and overlook keys f1677–f1728 at three decimals, raised 18 u from f1677 to f1701 and held; yaw and pitch eased on their beats, one curve with s15's (`line36.mjs` → STORYBOARD Frame 14 → `generate.py`). The `lift` beat f1650–1656 (head −1500 px, head x −190 px) carries the head back above the line, where `world-seed.js` feeds it a point one unit above its station (`HEAD_RISE` 1, `C69`).
- **Rule.** position = target + view/zoom on the rig's stand to f1674; then the generated curve's own place and aim, the up carried by the keys (`u` 0,1,0); a roll the window before ended with decays over the dash (`camera.js`).
- **d(t), v(t), a(t).** The place runs along the generated curve by arc length under an eased speed profile [`computed` by `line36.mjs`]; the measured speed and turn peaks per state are the table's [`measured`, island units, `L87`]. No rig d/zoom term applies to the generated stretch: the path is the camera's own.
- **Curvature.** κ_c(s) runs 0.000262 → 0.000249 u⁻¹ across s 0.9946 → 0.9967 (radius 3,815 → 4,011 u) [`computed`]; the generated stretch's curvature is the curve's own, max turn measured 1.63°/f on the crane (f1686–1689) [`measured`].
- **Length.** The stand travels no distance to f1674; the crane and overlook arcs are the generated curve's, not re-swept this pass — the sweep is owed to the mount (`C23`), the peaks are `L87`'s.
- **Screen.** 180 px/unit at the stand (179.9·1) [`computed`]; a point 6 u behind reads ≈0.720 of the station's scale [`computed`]. The %/s and °/s above are the screen column ([`evidence.md`](evidence.md) · Slot 14); this block is geometry, not a second speed column.
- **Smooth / broken.** Rest to rest at the stand's end and the crane's start; the overlook hold still; the leave from rest at f1720; position continuous, speed eased [`designed`, `C70`]. The rig's marks f1568, f1572, f1576, f1584, f1592 are the window's change steps, not path breaks [`our window marks, `film/timing.js` s14].
- **Measured, computed, designed.** The reference side is screen only (`reference/03_motion/camera.csv` f1626–1653 ok 0/28; f1653–1671 ok 8/19; f1671–1707 ok 4/37; [`evidence.md`](evidence.md) · Slot 14): a 3-D reference path is not recoverable and is never claimed. Ours is the generated curve (`C70`), the stand the rig's law; the speed and turn peaks are measured (`speed.mjs`, island units, `L87`); the film's own render proves the window (`L86`, `L88`).
- **What the set pays for.** An empty corner pays for the overlook: the camera must stand somewhere the island's birth can read from nothing, and the corner on the film's curve is where the trail and head already are ([`space.md`](space.md) · Slot 14; stage 1 · camera families).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 14. Proof: [`evidence.md`](evidence.md) · Slot 14. Rig: [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C66`, `C69`, `C70`; bound by `K14, K15, K17`; reasons: [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C66, C69, C70, K14, K15, K17; block admitted by `C19`, bound by `K21`.
