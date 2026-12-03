# Slot 19 · Camera

> The camera for slot 19. Set: [`space.md`](space.md). Evidence: [`evidence.md`](evidence.md).

## Slot 19 · The credit · 81.067–84.267

**Reads.** Plan T3.5; choices C12, C34, C36; constraints K14, K15, K16, K18; rationale C12, C34, C36, K14–K16, K18.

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

- **Frame.** World: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (rig, [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../07_timeline/axis.md)).
- **Station.** P(s = 1.0000) = (160.0, 240.0, 0); tangent 86.8° at the s = 1 end; roll +1.72°.
- **Poses.** As mounted, the film's side carries the path as key poses on `STORYBOARD.md`'s camera line (Frame 19), generated into the table by the clock generator ([`choices.md`](../../../../stages/stage6/design/choices.md) · C34) (*computed, measured through the real rig* by `stages/stage6/films/wt1/stages/stage6/probes/_frame-line/posecheck.mjs`, L17). The slot stands in slot 18's rest — f2431 and f2432 one pose, position (155.7, 242.3, 14.7), target (160.0, 240.7, 0.0), d 15.4 u — then settles onto the park (227, 998) = 21.0 % W / 52.0 % H, held f2446–2452; the head slides to the frame's centre (540, 960) from f2470 and holds there to the seam while the world shrinks with the head its fixed point, zoom 1.006 at f2432 → 0.232 at f2528 (distance 15.4 → 66.8 u). The aim holds the head through the slot and leaves it from rest at the seam; the rest of the line is Slot 20's.
- **Rule.** Track along the line the head rides; dolly on the station's ray; the aim's offset held in screen pixels; the climb rides the head's station point.
- **d(t), v(t), a(t).** Dolly: 15.4008 u held through f2452, smoothstep in over 64 f to 52.7 u at f2516, cruise 1.17 u/f across the seam (three-frame means, `path.mjs --read`); the whole law is the line's, cruised through the seam so no speed kinks there (C34).
- **Curvature.** κ_c(s = 1) = 0.0002 u⁻¹ (a 4,340-unit radius); the dolly term is zero at zoom 1; κ = 0 in the held point.
- **Length.** Dolly 15.4 u at f2432, 52.7 u at f2516, 66.8 u at f2528 (*measured*); the aim's arc is the line's Catmull-Rom (C34) and travels with the table, not typed here.
- **Screen.** 180 px/unit at the station's depth; the screen speeds read in the shot list, not here. A point 6 u behind the station reads at 0.72 of the station's scale on the rig base (zoom 1).
- **Smooth / broken.** The speed law changes at f2452 (smoothstep in) and f2516 (cruise), and cruises through the seam f2528; the storyboard's keys sit six frames apart through the slide and two apart from f2518 (C34).
- **Measured, computed, designed.** Reference screen only ([`reference/03_motion/camera.csv`](../../../03_motion/camera.csv) f2352–2436 ok 84/85; f2436–2469 ok 34/34); a 3-D reference path is not recoverable. Ours: the poses are the storyboard line's keys generated into the table (C34), read through the real rig — posecheck for the poses, `path.mjs --read` for the speeds (L17; the roll's sign, L18).
- **What the set pays for.** The Void, with the head's own label as the station point ([`space.md`](space.md) · Slot 19).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 19. Proof: [`evidence.md`](evidence.md) · row 19. Rig: stage1 `camera.md` · *The rig*. Decided by C12, C16; bound by K14, K15, K16, K21; reasons: [`rationale.md`](../../../../stages/stage6/design/rationale.md) · C12, C16, K14–K16, K21.

### The leave

The reference's head parks at (236, 427) and becomes the fixed point of the reveal's pull-back
(82.3–83.4, [`reference/03_motion/head_runs.csv`](../../../03_motion/head_runs.csv)
stretch 51). Ours: the two lines type from the clear a glyph a frame — line 1 (48 glyphs)
f2436–2483, line 2 (40 glyphs) f2484–2523 — and the exit `HUD_EXIT` f2528–2548 splits, the lines
over its first half and the year over all of it (`C36`). The head leaves with the warp's rush
from the seam: (564, 732) at f2534, off the top from f2539, `visible` off from `HUD_EXIT.f1`
(f2549) — the anchor held, the row's clause corrected (`C37`, `K17`).
