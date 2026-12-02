# Slot 1 · Camera

> The camera for slot 1. Set: [`space.md`](space.md). Evidence: [`evidence.md`](evidence.md).

## Slot 1 · Rewind · 2026 → 1950 · 2.133–3.733

**Reads.** Plan T2.5; choice C11; constraints K14, K15, K16, K18; rationale C11, K14–K16, K18.

### The shot list

| State | Frames | Time (s) | Content x, y (px/s) | Zoom (%/s) | Roll (°/s) | Anchor | Reveals · hides |
|---|---|---|---|---|---|---|---|
| pull-back tail | f64–66 | 2.133–2.200 (ref 1.9–2.2) | +9, −255 (peak 440) | −129 (peak −227) | −3 | head absent until 2.4 | the last of the disc tumbles out lower-left; black by 2.2 |
| hold | f66–105 | 2.200–3.500 (ref 2.2–3.5) | −11, +7 | +4 | 0 | head parks at (144, 461) from 3.2 s | vertical beam at x = 240; year rolls 2026 → 1950; one reversed slab flashes past; stars still |

Fit note: pull-back `ok` 3/10; hold `ok` 14/40.

**The move starts before the node does.** The rewind's camera move begins at 1.5 s, not 2.0
([`reference/08_notes/camera.md`](../../../08_notes/camera.md) § 2, *Where the skeleton
moves*): the drop back at 1.5 and the pull-back at 1.9 precede the rewind window, which opens at
2.0. The glide and drop are booked to slot 0; the pull-back's tail sits in this slot's first
frames, and the ledger carries that split.

### Why this move, and not another

With no set in frame, only the rate of change reads ([`space.md`](space.md) · Slot 1, *What it affords*;
grammar *Void*). The hold keeps the odometer's place while the year rolls; the pull-back that
precedes it is what turns the world into an object. A lateral glide would slide a set that is not
there; a second pull-back inside the hold would compete with the year.

### The path curve

- **Frame.** World: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (rig, [`stage1/design/camera.md`](../../../../stages/stage1/design/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../07_timeline/axis.md)).
- **Station.** Runs s = 1.0000 → 0.0000: start P(s = 1) = (160.0, 240.0, 0), tangent 86.8° at s = 1; arrive P(s = 0) = (0.0, 0.0, 0), tangent 0° at the origin; roll runs +1.72° → −19.98°.
- **Poses.** *Computed* at the module as it stands: start f64 hold — position (159.1419, 240.4594, 2.9432), target (159.9955, 240.1494, 0.0), up (−0.03, 0.9995, 0), zoom 5, d 3.0802 u; arrive f80 hold — position (−0.6274, 0.7442, 2.9432), target (0.0511, 0.1404, 0.0), up (0.3417, 0.9398, 0), zoom 5, d 3.0802 u; mid f88 and end f111 hold at the arrival pose. The pull-back tail and the black hold are *posed in the probe* — `stages/stage6/probes/s01/modules/pose.js` — while the film's module carries the track above; the film's pose is owed to the mount (`C25`).
- **Rule.** The track follows the head backwards along the whole curve through the dash law; the dolly runs along the station's ray; the aim's offset is held in screen pixels; zoom 5 at the hold; ease per the rig's draw-back.
- **d(t), v(t), a(t).** d = 15.4008/zoom = 3.0802 u at zoom 5; arrival v 194.744 u/s (the track term: tangent × ṡ), a 23,369.26 u/s² arrival pulse; hold v 0, a 0.
- **Curvature.** κ_c(s = 0) ≈ 0; the fixed-zoom hold adds no dolly term; κ = 0 in the hold, curvature only at the arrival pulse.
- **Length.** Track arc 357.0 u plus dolly 12.3 u = 369.3 u over our window f64–112 (2.133–3.733 s, 1.600 s): a block mean of 230.8 u/s over the whole path, 223.1 u/s on the track alone — not the arrival derivative v 194.744 u/s. The film's longest path, the whole curve backwards (*computed* geometry; the peaks depend on the module's easing counts).
- **Screen.** 899 px/unit at the hold zoom 5 (179.9·5); the screen %/s and °/s read in the shot list; parallax is the depth separation behind the station.
- **Smooth / broken.** Phase breaks at f66, 80, 86, 91, 96 (*computed at the module as it stands*): position continuous, speed not at the phase joins.
- **Measured, computed, designed.** Reference screen only ([`reference/03_motion/camera.csv`](../../../03_motion/camera.csv) f57–66 ok 3/10; f66–105 ok 14/40); a 3-D reference path is not recoverable. Ours posed from the rig; the head and odometer carry the hold while the camera holds.
- **What the set pays for.** The Void affords a pull-back to the whole ([`space.md`](space.md) · Slot 1).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 1. Proof: [`evidence.md`](evidence.md) · row 1. Rig: stage1 `camera.md` · *The rig*. Decided by C11, C16; bound by K14, K15, K16, K21; reasons: [`rationale.md`](../../../../stages/stage6/design/rationale.md) · C11, C16, K14–K16, K21.

### The leave

Ring burst round the head at 3.5; the head leads down-left, peak 1,400 px/s; the gap 3.5–4.0
carries diagonal dashes at 15°–20° with the star dots at 0.9 px/frame
([`reference/08_notes/camera.md`](../../../08_notes/camera.md) § 3, gap 3.5–4.0). The
close burst on the head at the origin is owed to this stage and stands in for it now
(`stage2/C37`).
