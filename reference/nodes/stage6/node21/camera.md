# Slot 21 · Camera

> The camera for slot 21. Set: [`space.md`](space.md). Evidence: [`evidence.md`](evidence.md).

## Slot 21 · The loop · no date · 89.600–91.300

**Reads.** Plan T5.5; choice C14; constraints K14, K15, K16, K18; rationale C14, K14–K16, K18.

### The shot list

| State | Frames | Time (s) | Content x, y (px/s) | Zoom (%/s) | Roll (°/s) | Anchor | Reveals · hides |
|---|---|---|---|---|---|---|---|
| dive | f2682–2712 | 89.400–90.400 (ref 88.4–90.4) | −116, +342 (peak 1,355) | +80 (peak +427; **×57**) | 0 | no head | disc fills the frame by 90.1; blurred pass through the canopy 90.2–90.4 |
| level-out | f2712–2738 | 90.400–91.267 (ref 90.4–91.3) | +2, +700 easing to +390; then 0, +150 | +52; then +26 | +2; then −7 | — | slows 22 → 13 px/frame over the last 0.2 s; levels into the opening glide |
| seam | f2738 → f0 | 91.267 → 0.000 | — | — | — | — | the seam's measured drift, head-pair and tail-pair speeds and luma are the [`evidence.md`](evidence.md) · seam row; the camera side: one pose of the same time function on both sides, not two paths that meet |

Fit note: dive `ok` 38/61; level-out `ok` 11/26. The dive's zoom rate doubles every 0.2 s, from
+3 to +270 %/s; the compound over 88.4–91.3 is **×57**
([`reference/08_notes/camera.md`](../../../08_notes/camera.md) § 2 row 17, § 5).

### Why this move, and not another

The loop needs a landing, not a cut ([`space.md`](space.md) · Slot 21, *What it affords*; grammar rule 7):
the dive commits to the last node, and the level-out decelerates into the opening's own glide. A
cut back to frame 0 would advertise the loop; a stop at the level-out would read as a freeze. The
seam is one path's pose on both sides (`K2`); the reference's step in speed is kept as the
capture's own defect, and ours is taken continuous in position and in speed (`C3`, `K3`).

### The path curve

- **Frame.** World: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (rig, [`stage1/design/camera.md`](../../../../stages/stage1/design/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../07_timeline/axis.md)).
- **Station.** P(s = 1.0000) = (160.0, 240.0, 0); tangent 86.8° at the s = 1 end; roll +1.72°.
- **Poses.** The module as it stands holds one point (*computed*): start f2688, arrive f2704, mid f2713, end f2738 — the same held pose as slot 0. The dive and the level-out are *posed in the probe* — `stages/stage6/probes/s21/modules/pose.js`, on the seam's one function (`C24`) — while the film's module still holds the point above; the film's pose is owed to the mount (`C25`). The dive's dolly law is the rig's squared log-space dolly — it leaves the wide at rest and is fastest on the crash frame. Move, direction and order are named, and the block invents no track or dolly number.
- **Rule.** Track to the last node; log-space dolly; the aim's offset held in screen pixels; the level-out decelerates into the opening glide.
- **d(t), v(t), a(t).** Held d 15.4008 u, v 0, a 0; the dive's and level-out's terms are the probe's, not this page's (`C25`).
- **Curvature.** κ_c(s = 1) = 0.0002 u⁻¹ (a 4,340-unit radius); the dolly term is zero at zoom 1; κ = 0 in the held point.
- **Length.** Track arc 0 u plus dolly 0 u today at the film's module; the dive's track and dolly are posed in the probe (`C25`).
- **Screen.** 180 px/unit held; the dive's crash scale is the shot list's ×57 compound; the screen speeds read in the list, not here. A point 6 u behind the station reads at 0.72 of the station's scale on the rig base (zoom 1).
- **Smooth / broken.** Module breaks at f2690, 2704, 2710, 2715, 2720 (*computed at the module as it stands*; easing counts, not design values).
- **Measured, computed, designed.** Reference screen only ([`reference/03_motion/camera.csv`](../../../03_motion/camera.csv) f2652–2712 ok 38/61; f2712–2738 ok 11/27); a 3-D reference path is not recoverable. The held pose is computed; the dive and level-out are posed in the probe, the film's pose owed to the mount (`C25`).
- **What the set pays for.** The World island: a dive to the last node, then the level-out to the stand ([`space.md`](space.md) · Slot 21).
- **Seam clause.** The end pose here equals slot 0's start pose: one path's pose on both sides (K2). The measured drift is the [`reference/03_motion/stars.csv`](../../../03_motion/stars.csv) seam reading in [`evidence.md`](evidence.md) · seam — a star-drift reading, not a camera fit.
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 21. Proof: [`evidence.md`](evidence.md) · row 21, seam. Rig: stage1 `camera.md` · *The rig*. Decided by C14, C16; bound by K2, K3, K4, K13, K14, K15, K16, K21; reasons: [`rationale.md`](../../../../stages/stage6/design/rationale.md) · C14, C16, K2, K3, K4, K13–K16, K21.

### The leave

None. The seam is the slot's end: f2738 steps into f0, HUD off on both sides (`K4`).
