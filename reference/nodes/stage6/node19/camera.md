# Slot 19 · Camera

> The camera for slot 19. Set: [`space.md`](space.md). Evidence: [`evidence.md`](evidence.md).

## Slot 19 · The credit · 81.067–84.267

**Reads.** Plan T3.5; choice C12; constraints K14, K15, K16, K18; rationale C12, K14–K16, K18.

### The shot list

| State | Frames | Time (s) | Content x, y (px/s) | Zoom (%/s) | Roll (°/s) | Anchor | Reveals · hides |
|---|---|---|---|---|---|---|---|
| climb (lift/drop along the line) | f2370–2436 | 79.000–81.200 (ref 78.4–81.2) | −60, +325 (peak 687) | +42 (×3.3; peak +82) | +1 | head descends steadily at 237 px/s to (101, 443) | terrain drops out below by 79.6; the label sits beside the head |
| hold | f2437–2449 | 81.233–81.633 (ref 81.2–81.6) | 0, +5 | 0 | 0 | head parked at (101, 443) | the two lines hold |
| pull-back | f2450–2468 | 81.667–82.267 (ref 81.6–82.3) | +165, −67 | −52 | +1 | head slides to (237, 427) | the line carried toward the curve |

Fit note: climb `ok` 84/85; hold and pull-back `ok` 34/34.

### Why this move, and not another

The head's own label is the station's point ([`space.md`](space.md) · Slot 19, *What it affords*), so the
climb rides the line the film has ridden and signs it from below; the head descends to its label
rather than the device drawing one. The hold lets the two lines be read; the pull-back is the
first move toward the whole curve. A frontal push would enlarge a label that is already the
HUD's own face.

### The path curve

- **Frame.** World: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (rig, [`stage1/design/camera.md`](../../../../stages/stage1/design/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../07_timeline/axis.md)).
- **Station.** P(s = 1.0000) = (160.0, 240.0, 0); tangent 86.8° at the s = 1 end; roll +1.72°.
- **Poses.** The module as it stands holds one point (*computed*): start f2432, arrive f2448, mid f2480, end f2527 — position (155.7093, 242.2969, 14.7161), target (159.9776, 240.7469, 0.0), up (−0.03, 0.9995, 0), zoom 1, d 15.4008 u. The climb up the line, the hold and the pull-back are *posed in the probe* — `stages/stage6/probes/s19/modules/pose.js` — while the film's module still holds the point above; the film's pose is owed to the mount (`C25`). Direction and order are named, and the block invents no track or dolly number.
- **Rule.** Track along the line the head rides; dolly on the station's ray; the aim's offset held in screen pixels; the climb rides the head's station point.
- **d(t), v(t), a(t).** Held point: d 15.4008 u, v 0, a 0; the climb's and pull-back's terms are the probe's, not this page's (`C25`).
- **Curvature.** κ_c(s = 1) = 0.0002 u⁻¹ (a 4,340-unit radius); the dolly term is zero at zoom 1; κ = 0 in the held point.
- **Length.** Track arc 0 u plus dolly 0 u today at the film's module; the climb's arc and pull-back dolly are posed in the probe (`C25`).
- **Screen.** 180 px/unit at the station's depth; the screen speeds read in the shot list, not here. A point 6 u behind the station reads at 0.72 of the station's scale on the rig base (zoom 1).
- **Smooth / broken.** Module breaks at f2434, 2448, 2454, 2459, 2464 (*computed at the module as it stands*; easing counts, not design values).
- **Measured, computed, designed.** Reference screen only ([`reference/03_motion/camera.csv`](../../../03_motion/camera.csv) f2352–2436 ok 84/85; f2436–2469 ok 34/34); a 3-D reference path is not recoverable. The held pose is computed; the climb, hold and pull-back are posed in the probe, the film's pose owed to the mount (`C25`).
- **What the set pays for.** The Void, with the head's own label as the station point ([`space.md`](space.md) · Slot 19).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 19. Proof: [`evidence.md`](evidence.md) · row 19. Rig: stage1 `camera.md` · *The rig*. Decided by C12, C16; bound by K14, K15, K16, K21; reasons: [`rationale.md`](../../../../stages/stage6/design/rationale.md) · C12, C16, K14–K16, K21.

### The leave

The head parks at (236, 427) and becomes the fixed point of the reveal's pull-back
(82.3–83.4, [`reference/03_motion/head_runs.csv`](../../../03_motion/head_runs.csv)
stretch 51). The credit lines and the year fade into the reveal's first frames; the HUD exit is
`HUD_EXIT` f2528–2549 in `film/timing.js`.
