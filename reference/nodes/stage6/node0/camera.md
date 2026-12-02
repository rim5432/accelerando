# Slot 0 · Camera

> The camera for slot 0. Set: [`space.md`](space.md). Evidence: [`evidence.md`](evidence.md).

## Slot 0 · Opening world · 2026 · 0.000–2.133

**Reads.** Plan T1.6; choice C10; constraints K14, K15, K16, K18; rationale C10, K14–K16, K18.

### The shot list

| State | Frames | Time (s) | Content x, y (px/s) | Zoom (%/s) | Roll (°/s) | Anchor | Reveals · hides |
|---|---|---|---|---|---|---|---|
| fly-through glide | f0–45 | 0.000–1.500 (ref 0.0–1.5) | 0, +150 at first; then left and down, up to −210, +150 (noisy) | — | — | no head; the world inside | terrain streams past; no horizon; year absent until 1.4 |
| drop back | f45–57 | 1.500–1.900 (ref 1.5–1.9) | one frame passes | — | — | — | underside columns come into view; a thin line hangs below the disc |
| pull-back leave | f57–63 | 1.900–2.100 (ref 1.9–2.2) | +9, −255 (peak 440) | −129 (peak −227) | −3 | head absent until 2.4 | disc recedes and tumbles out lower-left; black from 2.2 |

Fit note: the fly-through has no passing rows (`ok` 6/45, unreliable; `diff_world` 0.08–0.11);
the drop back passes one frame (`ok` 1/13). The pull-back's rows are read with the rewind in
§ 2 row 0b.

Measured scale: the disc pulls back to **×0.67** by the slot's end
([`reference/08_notes/camera.md`](../../../08_notes/camera.md) § 5, the world scene's
pull-back).

### Why this move, and not another

The ground plane is the only set with a distance to travel *over* ([`space.md`](space.md) · Slot 0, *What it
affords*; grammar *World*): parallax is free, so the glide at player height supplies the scale
the film otherwise lacks. A frontal hold would leave the terrain as a texture with no travel in
it; a lift would read as leaving before the world has stood. The drop back turns the place into
a disc on the line — the steep part of the curve, shown before it is named
([`reference/08_notes/camera.md`](../../../08_notes/camera.md) § 5). Ours takes the
same two phases from [`film/timing.js`](../../../../film/timing.js) `s00` arrival f0 to its leave f64.

### The path curve

- **Frame.** World: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (rig, [`stage1/design/camera.md`](../../../../stages/stage1/design/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../07_timeline/axis.md)).
- **Station.** P(s = 1.0000) = (160.0, 240.0, 0); tangent 86.8° at the s = 1 end; roll +1.72°.
- **Poses.** The module as it stands holds one point (*computed*): start f0, arrive f18, mid f32, end f63 — position (155.7093, 242.2969, 14.7161), target (159.9776, 240.7469, 0.0), up (−0.03, 0.9995, 0), zoom 1, d 15.4008 u. The fly-through, the drop back and the pull-back leave are *posed in the probe* — `stages/stage6/probes/s00/modules/pose.js`, one closed form with the seam (`C24`) — while the film's module still holds the point above; the film's pose is owed to the mount ([`choices.md`](../../../../stages/stage6/design/choices.md) · C25). The block names the move, the direction and the order, and invents no track or dolly number.
- **Rule.** position = target + view/zoom: a dolly along the station's ray; the aim's offset held in screen pixels; the track follows the head along the curve through the dash law; the rig's ease is the module's, not this page's.
- **d(t), v(t), a(t).** d = 15.4008/zoom; at the held point d 15.4008 u, v 0, a 0 — no speed in the hold. The posed phases' d, v, a are the probe's, not this page's (`C25`); this page carries the film's held point.
- **Curvature.** κ_c(s = 1) = 0.0002 u⁻¹ (a 4,340-unit radius); the dolly term is zero at zoom 1, so κ(t) = 0 in the held point.
- **Length.** Track arc 0 u plus dolly 0 u = 0 u over the held window (*computed* at the module as it stands); the glide and pull-back leave are posed in the probe, not on this page (`C25`).
- **Screen.** 180 px/unit at the station's depth (179.9·zoom); the %/s and °/s are the shot list's screen figures, not a second speed column. A point 6 u behind the station reads at 0.72 of the station's scale on the rig base (zoom 1).
- **Smooth / broken.** The held point is smooth; the module's phase breaks at f2, 16, 22, 27, 32 (*computed at the module as it stands*; module easing counts, not design values).
- **Measured, computed, designed.** The reference's side is screen only ([`reference/03_motion/camera.csv`](../../../03_motion/camera.csv) f0–45 ok 6/45, f45–57 ok 1/13, f57–66 ok 3/10): a 3-D reference path is not recoverable. Ours: the held pose computed from the rig; the three phases posed in the probe, the film's pose owed to the mount (`C25`).
- **What the set pays for.** The World family affords a fly-through along its own axis ([`space.md`](space.md) · Slot 0).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 0. Proof: [`evidence.md`](evidence.md) · row 0. Rig: stage1 `camera.md` · *The rig*. Decided by C10, C16; bound by K14, K15, K16, K21; reasons: [`rationale.md`](../../../../stages/stage6/design/rationale.md) · C10, C16, K14–K16, K21.
- **Seam clause.** This held pose is the landing pose of slot 21's path; the two sides are the same function of time (K2), not two paths that meet.

### The leave

Pull-back gap 1.9–2.4: the island's own columns stretch vertically; the star dots are not
measurable; the head is absent until 2.4 (`reference/08_notes/camera.md` § 3, gap
1.9–2.4). The black hands to slot 1.
