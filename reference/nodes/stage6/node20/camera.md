# Slot 20 · Camera

> The camera for slot 20. Set: [`space.md`](space.md). Evidence: [`evidence.md`](evidence.md).

## Slot 20 · The reveal · no date · 84.267–89.600

**Reads.** Plan T4.7; choices C13, C34, C35; constraints K14, K15, K16, K18; rationale C13, C34, C35, K14–K16, K18.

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

- **Frame.** World: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (rig, [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../07_timeline/axis.md)).
- **Station.** P(s = 1.0000) = (160.0, 240.0, 0); tangent 86.8° at the s = 1 end; roll +1.72°.
- **Poses.** As mounted, the film's side carries the path as key poses on `STORYBOARD.md`'s camera line (Frame 20), generated into the table by the clock generator ([`choices.md`](../../../../stages/stage6/design/choices.md) · C34) (*computed, measured through the real rig* by `stages/stage6/films/wt1/stages/stage6/probes/_frame-line/posecheck.mjs`, L17). From the seam the aim leaves the head from rest — quintic in 12 f, cruise 22 f, quintic out 27 f along a centripetal Catmull-Rom through the head → the curve point at height 120 → (146, 62) → (80, 122.4) — while the camera swings from the station's ray to the face-on stand (80, 122.4, 711) on a quintic from the seam. The rush: the head off the top from f2539, the curve's top back in the frame about f2567, easing out at f2589. The rest from f2588 through f2738: head (854, 499) = 79.0 % W / 26.0 % H, the curve's box x 21.0–79.0 % W, y 26.0–75.0 % H, distance 711.0 u, the dates along the bottom — 1950 at (226, 1485), 2026 at (854, 1485) = 77.3 % H.
- **Rule.** Pull-back dolly along the station's ray, the rig's cubic-out draw-back from the crash; the warp is the track between stations; the aim's offset held in screen pixels.
- **d(t), v(t), a(t).** Dolly: cruise 1.17 u/f into the seam, 1.23 u/f at f2534 rising through 22.18 at f2561 to the peak 23.58 u/f at f2564 (4244 path-px/f), falling over 25 f to 0 at f2592 — the two rises are the line's law, cruised through the seam and ×20 over 28 f (C34). The aim's turn: 0.11 °/f at f2531, 1.18 at f2534, 2.70 at f2537, 2.79 at f2540, easing to 0.34 by f2546, then ≈1.0 through the swing, 0 at the rest (three-frame means, `path.mjs --read`).
- **Curvature.** κ_c(s = 1) = 0.0002 u⁻¹ (a 4,340-unit radius); the dolly term is zero at zoom 1; κ = 0 in the held point.
- **Length.** Dolly 66.8 u at the seam, 74.5 u at f2534, 131.3 u at f2546, 372.0 u at f2561, 431.5 u at f2564, 711.0 u from f2589 (*measured*); the aim's arc is the line's Catmull-Rom (C34) and travels with the table, not typed here.
- **Screen.** 180 px/unit at the station's depth; at the rest the rig's zoom reads 0.0218 (posecheck), the widest reading the pull-back reaches is the shot list's ×0.052 peak easing to ×0.69; the screen %/s read in the list, not here. A point 6 u behind the station reads at 0.72 of the station's scale on the rig base (zoom 1).
- **Smooth / broken.** The dolly's law changes at f2536 (rise), f2564 (fall) and f2589 (rest), and cruises through the seam; the aim's quintic in 12 f from the seam, cruise 22 f, quintic out 27 f; the storyboard's keys sit two frames apart from f2518 through the warp (C34).
- **Measured, computed, designed.** Reference screen only ([`reference/03_motion/camera.csv`](../../../03_motion/camera.csv) f2469–2517 ok 47/49; f2517–2589 ok 62/73; f2589–2649 ok 61/61); a 3-D reference path is not recoverable. Ours: the poses are the storyboard line's keys generated into the table (C34), read through the real rig — posecheck for the poses, `path.mjs --read` for the speeds (L17; the roll's sign, L18).
- **What the set pays for.** The curve in the Void: pulling back to show it whole ([`space.md`](space.md) · Slot 20).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 20. Proof: [`evidence.md`](evidence.md) · row 20. Rig: stage1 `camera.md` · *The rig*. Decided by C13, C16; bound by K6, K7, K11, K13, K14, K15, K16, K21; reasons: [`rationale.md`](../../../../stages/stage6/design/rationale.md) · C13, C16, K6, K7, K11, K13–K16, K21.

### The leave

The dive begins at 88.4, inside the reference's reveal window; our split books its build to slot
21 ([`plan.md`](../../../../stages/stage6/design/plan.md) · T5.1). Ours: the rest holds from f2588 through f2688 — the
still L19 measures to f2687 — and slot 21's two key poses (f2688, f2738) hold it until the
island lands ([`choices.md`](../../../../stages/stage6/design/choices.md) · C41). The reference's head does not return after 85.7
([`reference/08_notes/camera.md`](../../../08_notes/camera.md) § 4); ours' is off the top from f2539 (`C37`, `K17`).
