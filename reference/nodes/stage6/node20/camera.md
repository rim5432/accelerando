# Slot 20 · Camera

> The camera for slot 20. Set: [`space.md`](space.md). Evidence: [`evidence.md`](evidence.md).

## Slot 20 · The reveal · no date · 84.267–89.600

**Reads.** Plan T4.7; choice C13; constraints K14, K15, K16, K18; rationale C13, K14–K16, K18.

### The shot list

| State | Frames | Time (s) | Content x, y (px/s) | Zoom (%/s) | Roll (°/s) | Anchor | Reveals · hides |
|---|---|---|---|---|---|---|---|
| pull-back | f2469–2517 | 82.300–83.900 (ref 82.3–83.9) | +6, −85 | −64 (×0.34) | 0 | head parked at (236, 426), the fixed point | HUD fades 82.3–83.0; the line still edge-on |
| warp | f2517–2589 | 83.900–86.300 (ref 83.9–86.3) | +249, −751 (peak −1,030); then +44, −152 | −169 (peak −262; ×0.052); then −41 (×0.69) | 0 | head gone after 85.7 | content rushes up in vertical streaks; orbs climb the beam; the island disc enters below; the line bends into a J at 85.3–85.7 and relaxes into the curve |
| dead hold | f2589–2649 | 86.300–88.300 (ref 86.3–88.3) | 0, −1 | −1 | 0 | no head, no HUD | the whole curve on screen |
| dive start | f2652–2682 | 88.400–89.400 (ref 88.4–89.4) | row 17, booked to slot 21 | — | 0 | — | the disc at the curve's last node begins to grow |

Fit note: pull-back `ok` 47/49; warp `ok` 62/73; dead hold `ok` 61/61.

The measured scale: the pull-back compounds to about **×1/75 over 4.0 s** (82.3–86.3), the warp
peak **×0.052**, easing to ×0.69; the dead hold is **two seconds** (86.3–88.3)
([`reference/08_notes/camera.md`](../../../08_notes/camera.md) § 2 row 16, § 5;
[`reference/07_timeline/axis.md`](../../../07_timeline/axis.md) · *The closing curve*).

### Why this move, and not another

The curve is the only object in the void ([`space.md`](space.md) · Slot 20, *What it affords*), so pulling
back to show it whole is the one move that reads the argument as a shape; the head's last park
is the fixed point the shrink holds to. The turn from edge-on to face-on runs late in the pull,
so place, angle and glow carry across the instant (`K5`). The dead hold lets the graph be read;
any travel in it would compete with the stillness the claim needs. A frontal hold on the line
would never show it as a curve.

### The path curve

- **Frame.** World: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (rig, [`stage1/design/camera.md`](../../../../stages/stage1/design/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../07_timeline/axis.md)).
- **Station.** P(s = 1.0000) = (160.0, 240.0, 0); tangent 86.8° at the s = 1 end; roll +1.72°.
- **Poses.** The module as it stands holds one point (*computed*): start f2528, arrive f2544, mid f2608, end f2687 — the same held pose as slot 0. The pull-back to the whole, the warp across and the dead hold are *posed in the probe* — `stages/stage6/probes/s20/modules/pose.js` — while the film's module still holds the point above; the film's pose is owed to the mount (`C25`). The dive start is booked to slot 21. Move, direction and order are named, and the block invents no dolly number.
- **Rule.** Pull-back dolly along the station's ray, the rig's cubic-out draw-back from the crash; the warp is the track between stations; the aim's offset held in screen pixels.
- **d(t), v(t), a(t).** Held d 15.4008 u, v 0, a 0; the pull-back's and warp's terms are the probe's, not this page's (`C25`).
- **Curvature.** κ_c(s = 1) = 0.0002 u⁻¹ (a 4,340-unit radius); the dolly term is zero at zoom 1; κ = 0 in the held point.
- **Length.** Track arc 0 u plus dolly 0 u today at the film's module; the pull-back dolly and warp arc are posed in the probe (`C25`).
- **Screen.** 180 px/unit held; the widest reading the pull-back reaches is the shot list's ×0.052 peak easing to ×0.69; the screen %/s read in the list, not here. A point 6 u behind the station reads at 0.72 of the station's scale on the rig base (zoom 1).
- **Smooth / broken.** Module breaks at f2530, 2544, 2550, 2555, 2560 (*computed at the module as it stands*; easing counts, not design values).
- **Measured, computed, designed.** Reference screen only ([`reference/03_motion/camera.csv`](../../../03_motion/camera.csv) f2469–2517 ok 47/49; f2517–2589 ok 62/73; f2589–2649 ok 61/61); a 3-D reference path is not recoverable. The held pose is computed; the pull-back and warp are posed in the probe, the film's pose owed to the mount (`C25`).
- **What the set pays for.** The curve in the Void: pulling back to show it whole ([`space.md`](space.md) · Slot 20).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 20. Proof: [`evidence.md`](evidence.md) · row 20. Rig: stage1 `camera.md` · *The rig*. Decided by C13, C16; bound by K6, K7, K11, K13, K14, K15, K16, K21; reasons: [`rationale.md`](../../../../stages/stage6/design/rationale.md) · C13, C16, K6, K7, K11, K13–K16, K21.

### The leave

The dive begins at 88.4, inside the reference's reveal window; our split books its build to slot
21 ([`plan.md`](../../../../stages/stage6/design/plan.md) · T5.1). The head does not return after 85.7
([`reference/08_notes/camera.md`](../../../08_notes/camera.md) § 4).
