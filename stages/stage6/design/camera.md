# Stage 6 · Camera — where it stands, and how the space moves it

> One camera, the film's frame: the opening's glide, the rewind's hold, the credit's climb, the
> reveal's pull-back, the loop's dive and landing. This page names the move per slot, its states,
> speeds, anchors and transitions, and why the set entails it. It decides nothing: a move is
> admitted in [`choices.md`](choices.md). Grammar and bands:
> [`stage1/design/camera.md`](../../stage1/design/camera.md), cited and not restated.
>
> **Reads.** Plan: [`plan.md`](plan.md) · T1.6, T2.5, T3.5, T4.7, T5.5. Admitted:
> [`choices.md`](choices.md) · C8, C16; bound: [`constraints.md`](constraints.md) · K14, K15, K16,
> K21. Why: [`rationale.md`](rationale.md) · C8, C16–C20, K14–K16, K21. Each slot's own
> *Camera path curve* block is where its trajectory in the world stands (`C16`, `K21`).

Speeds are content speeds at the frame centre, capture pixels of the 480 × 852 frame; ours is
×2.25 in 1080 × 1920. Means over the passing frames, a peak in brackets where a spike hides
behind the mean (*measured* from [`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv)
and [`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2; *still* on the
tiles in `work/evidence/`).

## The act's camera, in one paragraph

Five slots, three holds and two turns. The opening glides, drops back and leaves; the rewind
holds on black; the credit climbs and pulls back; the reveal pulls back through the widest shot
in the film and holds dead for two seconds; the loop dives and levels into the opening's glide.
The two large scale changes are the turns: the reveal's ×1/75 over 4.0 s and the loop's ×57
dive, with the two-second dead hold between them (`stage1/design/camera.md` · *Scale, and where
it is allowed*). One path crosses the seam; there is no cut.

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
([`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 5, the world scene's
pull-back).

### Why this move, and not another

The ground plane is the only set with a distance to travel *over* ([`space.md`](space.md) · Slot 0, *What it
affords*; grammar *World*): parallax is free, so the glide at player height supplies the scale
the film otherwise lacks. A frontal hold would leave the terrain as a texture with no travel in
it; a lift would read as leaving before the world has stood. The drop back turns the place into
a disc on the line — the steep part of the curve, shown before it is named
([`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 5). Ours takes the
same two phases from [`film/timing.js`](../../../film/timing.js) `s00` arrival f0 to its leave f64.

### The path curve

- **Frame.** World: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (rig, [`stage1/design/camera.md`](../../stage1/design/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md)).
- **Station.** P(s = 1.0000) = (160.0, 240.0, 0); tangent 86.8° at the s = 1 end; roll +1.72°.
- **Poses.** The module as it stands holds one point (*computed*): start f0, arrive f18, mid f32, end f63 — position (155.7093, 242.2969, 14.7161), target (159.9776, 240.7469, 0.0), up (−0.03, 0.9995, 0), zoom 1, d 15.4008 u. The fly-through, the drop back and the pull-back leave are *posed in the probe* — `stages/stage6/probes/s00/modules/pose.js`, one closed form with the seam (`C24`) — while the film's module still holds the point above; the film's pose is owed to the mount ([`choices.md`](choices.md) · C25). The block names the move, the direction and the order, and invents no track or dolly number.
- **Rule.** position = target + view/zoom: a dolly along the station's ray; the aim's offset held in screen pixels; the track follows the head along the curve through the dash law; the rig's ease is the module's, not this page's.
- **d(t), v(t), a(t).** d = 15.4008/zoom; at the held point d 15.4008 u, v 0, a 0 — no speed in the hold. The posed phases' d, v, a are the probe's, not this page's (`C25`); this page carries the film's held point.
- **Curvature.** κ_c(s = 1) = 0.0002 u⁻¹ (a 4,340-unit radius); the dolly term is zero at zoom 1, so κ(t) = 0 in the held point.
- **Length.** Track arc 0 u plus dolly 0 u = 0 u over the held window (*computed* at the module as it stands); the glide and pull-back leave are posed in the probe, not on this page (`C25`).
- **Screen.** 180 px/unit at the station's depth (179.9·zoom); the %/s and °/s are the shot list's screen figures, not a second speed column. A point 6 u behind the station reads at 0.72 of the station's scale on the rig base (zoom 1).
- **Smooth / broken.** The held point is smooth; the module's phase breaks at f2, 16, 22, 27, 32 (*computed at the module as it stands*; module easing counts, not design values).
- **Measured, computed, designed.** The reference's side is screen only ([`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv) f0–45 ok 6/45, f45–57 ok 1/13, f57–66 ok 3/10): a 3-D reference path is not recoverable. Ours: the held pose computed from the rig; the three phases posed in the probe, the film's pose owed to the mount (`C25`).
- **What the set pays for.** The World family affords a fly-through along its own axis ([`space.md`](space.md) · Slot 0).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 0. Proof: [`evidence.md`](evidence.md) · row 0. Rig: stage1 `camera.md` · *The rig*. Decided by C10, C16; bound by K14, K15, K16, K21; reasons: [`rationale.md`](rationale.md) · C10, C16, K14–K16, K21.
- **Seam clause.** This held pose is the landing pose of slot 21's path; the two sides are the same function of time (K2), not two paths that meet.

### The leave

Pull-back gap 1.9–2.4: the island's own columns stretch vertically; the star dots are not
measurable; the head is absent until 2.4 (`reference/08_notes/camera.md` § 3, gap
1.9–2.4). The black hands to slot 1.

## Slot 1 · Rewind · 2026 → 1950 · 2.133–3.733

**Reads.** Plan T2.5; choice C11; constraints K14, K15, K16, K18; rationale C11, K14–K16, K18.

### The shot list

| State | Frames | Time (s) | Content x, y (px/s) | Zoom (%/s) | Roll (°/s) | Anchor | Reveals · hides |
|---|---|---|---|---|---|---|---|
| pull-back tail | f64–66 | 2.133–2.200 (ref 1.9–2.2) | +9, −255 (peak 440) | −129 (peak −227) | −3 | head absent until 2.4 | the last of the disc tumbles out lower-left; black by 2.2 |
| hold | f66–105 | 2.200–3.500 (ref 2.2–3.5) | −11, +7 | +4 | 0 | head parks at (144, 461) from 3.2 s | vertical beam at x = 240; year rolls 2026 → 1950; one reversed slab flashes past; stars still |

Fit note: pull-back `ok` 3/10; hold `ok` 14/40.

**The move starts before the node does.** The rewind's camera move begins at 1.5 s, not 2.0
([`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2, *Where the skeleton
moves*): the drop back at 1.5 and the pull-back at 1.9 precede the rewind window, which opens at
2.0. The glide and drop are booked to slot 0; the pull-back's tail sits in this slot's first
frames, and the ledger carries that split.

### Why this move, and not another

With no set in frame, only the rate of change reads ([`space.md`](space.md) · Slot 1, *What it affords*;
grammar *Void*). The hold keeps the odometer's place while the year rolls; the pull-back that
precedes it is what turns the world into an object. A lateral glide would slide a set that is not
there; a second pull-back inside the hold would compete with the year.

### The path curve

- **Frame.** World: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (rig, [`stage1/design/camera.md`](../../stage1/design/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md)).
- **Station.** Runs s = 1.0000 → 0.0000: start P(s = 1) = (160.0, 240.0, 0), tangent 86.8° at s = 1; arrive P(s = 0) = (0.0, 0.0, 0), tangent 0° at the origin; roll runs +1.72° → −19.98°.
- **Poses.** *Computed* at the module as it stands: start f64 hold — position (159.1419, 240.4594, 2.9432), target (159.9955, 240.1494, 0.0), up (−0.03, 0.9995, 0), zoom 5, d 3.0802 u; arrive f80 hold — position (−0.6274, 0.7442, 2.9432), target (0.0511, 0.1404, 0.0), up (0.3417, 0.9398, 0), zoom 5, d 3.0802 u; mid f88 and end f111 hold at the arrival pose. The pull-back tail and the black hold are *posed in the probe* — `stages/stage6/probes/s01/modules/pose.js` — while the film's module carries the track above; the film's pose is owed to the mount (`C25`).
- **Rule.** The track follows the head backwards along the whole curve through the dash law; the dolly runs along the station's ray; the aim's offset is held in screen pixels; zoom 5 at the hold; ease per the rig's draw-back.
- **d(t), v(t), a(t).** d = 15.4008/zoom = 3.0802 u at zoom 5; arrival v 194.744 u/s (the track term: tangent × ṡ), a 23,369.26 u/s² arrival pulse; hold v 0, a 0.
- **Curvature.** κ_c(s = 0) ≈ 0; the fixed-zoom hold adds no dolly term; κ = 0 in the hold, curvature only at the arrival pulse.
- **Length.** Track arc 357.0 u plus dolly 12.3 u = 369.3 u over our window f64–112 (2.133–3.733 s, 1.600 s): a block mean of 230.8 u/s over the whole path, 223.1 u/s on the track alone — not the arrival derivative v 194.744 u/s. The film's longest path, the whole curve backwards (*computed* geometry; the peaks depend on the module's easing counts).
- **Screen.** 899 px/unit at the hold zoom 5 (179.9·5); the screen %/s and °/s read in the shot list; parallax is the depth separation behind the station.
- **Smooth / broken.** Phase breaks at f66, 80, 86, 91, 96 (*computed at the module as it stands*): position continuous, speed not at the phase joins.
- **Measured, computed, designed.** Reference screen only ([`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv) f57–66 ok 3/10; f66–105 ok 14/40); a 3-D reference path is not recoverable. Ours posed from the rig; the head and odometer carry the hold while the camera holds.
- **What the set pays for.** The Void affords a pull-back to the whole ([`space.md`](space.md) · Slot 1).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 1. Proof: [`evidence.md`](evidence.md) · row 1. Rig: stage1 `camera.md` · *The rig*. Decided by C11, C16; bound by K14, K15, K16, K21; reasons: [`rationale.md`](rationale.md) · C11, C16, K14–K16, K21.

### The leave

Ring burst round the head at 3.5; the head leads down-left, peak 1,400 px/s; the gap 3.5–4.0
carries diagonal dashes at 15°–20° with the star dots at 0.9 px/frame
([`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 3, gap 3.5–4.0). The
close burst on the head at the origin is owed to this stage and stands in for it now
(`stage2/C37`).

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

- **Frame.** World: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (rig, [`stage1/design/camera.md`](../../stage1/design/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md)).
- **Station.** P(s = 1.0000) = (160.0, 240.0, 0); tangent 86.8° at the s = 1 end; roll +1.72°.
- **Poses.** The module as it stands holds one point (*computed*): start f2432, arrive f2448, mid f2480, end f2527 — position (155.7093, 242.2969, 14.7161), target (159.9776, 240.7469, 0.0), up (−0.03, 0.9995, 0), zoom 1, d 15.4008 u. The climb up the line, the hold and the pull-back are *posed in the probe* — `stages/stage6/probes/s19/modules/pose.js` — while the film's module still holds the point above; the film's pose is owed to the mount (`C25`). Direction and order are named, and the block invents no track or dolly number.
- **Rule.** Track along the line the head rides; dolly on the station's ray; the aim's offset held in screen pixels; the climb rides the head's station point.
- **d(t), v(t), a(t).** Held point: d 15.4008 u, v 0, a 0; the climb's and pull-back's terms are the probe's, not this page's (`C25`).
- **Curvature.** κ_c(s = 1) = 0.0002 u⁻¹ (a 4,340-unit radius); the dolly term is zero at zoom 1; κ = 0 in the held point.
- **Length.** Track arc 0 u plus dolly 0 u today at the film's module; the climb's arc and pull-back dolly are posed in the probe (`C25`).
- **Screen.** 180 px/unit at the station's depth; the screen speeds read in the shot list, not here. A point 6 u behind the station reads at 0.72 of the station's scale on the rig base (zoom 1).
- **Smooth / broken.** Module breaks at f2434, 2448, 2454, 2459, 2464 (*computed at the module as it stands*; easing counts, not design values).
- **Measured, computed, designed.** Reference screen only ([`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv) f2352–2436 ok 84/85; f2436–2469 ok 34/34); a 3-D reference path is not recoverable. The held pose is computed; the climb, hold and pull-back are posed in the probe, the film's pose owed to the mount (`C25`).
- **What the set pays for.** The Void, with the head's own label as the station point ([`space.md`](space.md) · Slot 19).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 19. Proof: [`evidence.md`](evidence.md) · row 19. Rig: stage1 `camera.md` · *The rig*. Decided by C12, C16; bound by K14, K15, K16, K21; reasons: [`rationale.md`](rationale.md) · C12, C16, K14–K16, K21.

### The leave

The head parks at (236, 427) and becomes the fixed point of the reveal's pull-back
(82.3–83.4, [`reference/03_motion/head_runs.csv`](../../../reference/03_motion/head_runs.csv)
stretch 51). The credit lines and the year fade into the reveal's first frames; the HUD exit is
`HUD_EXIT` f2528–2549 in `film/timing.js`.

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
([`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2 row 16, § 5;
[`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md) · *The closing curve*).

### Why this move, and not another

The curve is the only object in the void ([`space.md`](space.md) · Slot 20, *What it affords*), so pulling
back to show it whole is the one move that reads the argument as a shape; the head's last park
is the fixed point the shrink holds to. The turn from edge-on to face-on runs late in the pull,
so place, angle and glow carry across the instant (`K5`). The dead hold lets the graph be read;
any travel in it would compete with the stillness the claim needs. A frontal hold on the line
would never show it as a curve.

### The path curve

- **Frame.** World: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (rig, [`stage1/design/camera.md`](../../stage1/design/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md)).
- **Station.** P(s = 1.0000) = (160.0, 240.0, 0); tangent 86.8° at the s = 1 end; roll +1.72°.
- **Poses.** The module as it stands holds one point (*computed*): start f2528, arrive f2544, mid f2608, end f2687 — the same held pose as slot 0. The pull-back to the whole, the warp across and the dead hold are *posed in the probe* — `stages/stage6/probes/s20/modules/pose.js` — while the film's module still holds the point above; the film's pose is owed to the mount (`C25`). The dive start is booked to slot 21. Move, direction and order are named, and the block invents no dolly number.
- **Rule.** Pull-back dolly along the station's ray, the rig's cubic-out draw-back from the crash; the warp is the track between stations; the aim's offset held in screen pixels.
- **d(t), v(t), a(t).** Held d 15.4008 u, v 0, a 0; the pull-back's and warp's terms are the probe's, not this page's (`C25`).
- **Curvature.** κ_c(s = 1) = 0.0002 u⁻¹ (a 4,340-unit radius); the dolly term is zero at zoom 1; κ = 0 in the held point.
- **Length.** Track arc 0 u plus dolly 0 u today at the film's module; the pull-back dolly and warp arc are posed in the probe (`C25`).
- **Screen.** 180 px/unit held; the widest reading the pull-back reaches is the shot list's ×0.052 peak easing to ×0.69; the screen %/s read in the list, not here. A point 6 u behind the station reads at 0.72 of the station's scale on the rig base (zoom 1).
- **Smooth / broken.** Module breaks at f2530, 2544, 2550, 2555, 2560 (*computed at the module as it stands*; easing counts, not design values).
- **Measured, computed, designed.** Reference screen only ([`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv) f2469–2517 ok 47/49; f2517–2589 ok 62/73; f2589–2649 ok 61/61); a 3-D reference path is not recoverable. The held pose is computed; the pull-back and warp are posed in the probe, the film's pose owed to the mount (`C25`).
- **What the set pays for.** The curve in the Void: pulling back to show it whole ([`space.md`](space.md) · Slot 20).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 20. Proof: [`evidence.md`](evidence.md) · row 20. Rig: stage1 `camera.md` · *The rig*. Decided by C13, C16; bound by K6, K7, K11, K13, K14, K15, K16, K21; reasons: [`rationale.md`](rationale.md) · C13, C16, K6, K7, K11, K13–K16, K21.

### The leave

The dive begins at 88.4, inside the reference's reveal window; our split books its build to slot
21 ([`plan.md`](plan.md) · T5.1). The head does not return after 85.7
([`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 4).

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
([`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2 row 17, § 5).

### Why this move, and not another

The loop needs a landing, not a cut ([`space.md`](space.md) · Slot 21, *What it affords*; grammar rule 7):
the dive commits to the last node, and the level-out decelerates into the opening's own glide. A
cut back to frame 0 would advertise the loop; a stop at the level-out would read as a freeze. The
seam is one path's pose on both sides (`K2`); the reference's step in speed is kept as the
capture's own defect, and ours is taken continuous in position and in speed (`C3`, `K3`).

### The path curve

- **Frame.** World: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (rig, [`stage1/design/camera.md`](../../stage1/design/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md)).
- **Station.** P(s = 1.0000) = (160.0, 240.0, 0); tangent 86.8° at the s = 1 end; roll +1.72°.
- **Poses.** The module as it stands holds one point (*computed*): start f2688, arrive f2704, mid f2713, end f2738 — the same held pose as slot 0. The dive and the level-out are *posed in the probe* — `stages/stage6/probes/s21/modules/pose.js`, on the seam's one function (`C24`) — while the film's module still holds the point above; the film's pose is owed to the mount (`C25`). The dive's dolly law is the rig's squared log-space dolly — it leaves the wide at rest and is fastest on the crash frame. Move, direction and order are named, and the block invents no track or dolly number.
- **Rule.** Track to the last node; log-space dolly; the aim's offset held in screen pixels; the level-out decelerates into the opening glide.
- **d(t), v(t), a(t).** Held d 15.4008 u, v 0, a 0; the dive's and level-out's terms are the probe's, not this page's (`C25`).
- **Curvature.** κ_c(s = 1) = 0.0002 u⁻¹ (a 4,340-unit radius); the dolly term is zero at zoom 1; κ = 0 in the held point.
- **Length.** Track arc 0 u plus dolly 0 u today at the film's module; the dive's track and dolly are posed in the probe (`C25`).
- **Screen.** 180 px/unit held; the dive's crash scale is the shot list's ×57 compound; the screen speeds read in the list, not here. A point 6 u behind the station reads at 0.72 of the station's scale on the rig base (zoom 1).
- **Smooth / broken.** Module breaks at f2690, 2704, 2710, 2715, 2720 (*computed at the module as it stands*; easing counts, not design values).
- **Measured, computed, designed.** Reference screen only ([`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv) f2652–2712 ok 38/61; f2712–2738 ok 11/27); a 3-D reference path is not recoverable. The held pose is computed; the dive and level-out are posed in the probe, the film's pose owed to the mount (`C25`).
- **What the set pays for.** The World island: a dive to the last node, then the level-out to the stand ([`space.md`](space.md) · Slot 21).
- **Seam clause.** The end pose here equals slot 0's start pose: one path's pose on both sides (K2). The measured drift is the [`reference/03_motion/stars.csv`](../../../reference/03_motion/stars.csv) seam reading in [`evidence.md`](evidence.md) · seam — a star-drift reading, not a camera fit.
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 21. Proof: [`evidence.md`](evidence.md) · row 21, seam. Rig: stage1 `camera.md` · *The rig*. Decided by C14, C16; bound by K2, K3, K4, K13, K14, K15, K16, K21; reasons: [`rationale.md`](rationale.md) · C14, C16, K2, K3, K4, K13–K16, K21.

### The leave

None. The seam is the slot's end: f2738 steps into f0, HUD off on both sides (`K4`).

## What the camera refuses

- **No cut.** Every leave is the grammar's transition kind, inside the `change.clear →
  change.arrive` interval; the loop lands on one path.
- **Roll only where named.** Roll appears in the pull-back tail (−3 °/s), the credit climb and
  pull-back (+1 °/s), and the level-out (+2 then −7 °/s); every other slot is roll-free.
- **No sideways travel** except a named glide; the real travel in this act is vertical.
- **No push past ×1.4 inside a node.** The ×1/75 and ×57 are the act's turns, not inside-scene
  pushes (`stage3/K11`; grammar rule 8).
- **No second camera, no lens change, no depth-of-field rack** outside a node's declared focus
  move.
- **No move a set does not entail.** A hold in the void, a climb on the line, a pull-back to the
  whole curve, a dive to the last node; nothing else is admitted here.

## Sources

| What | Where |
|---|---|
| The eight moves, the bands, the eight rules, the two turns | [`stage1/design/camera.md`](../../stage1/design/camera.md) |
| Per-scene speeds, zoom, roll, anchors, what holds still | [`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2, § 4, § 5 |
| The gaps and the streaks | same, § 3 |
| Per-frame camera rows | [`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv) |
| The head's parks and rides | [`reference/03_motion/head_runs.csv`](../../../reference/03_motion/head_runs.csv) |
| The seam's measured drift and luma | [`reference/03_motion/stars.csv`](../../../reference/03_motion/stars.csv) · seam, head and tail rows |
| The closing curve's shape | [`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md) · *The closing curve* |
| Our windows and the HUD exit | [`film/timing.js`](../../../film/timing.js) `s00`, `s01`, `s19`, `s20`, `s21`, `HUD_EXIT` |
| The evidence tiles | `work/evidence/s6-0.jpg`, `s6-1.jpg`, `s6-19.jpg`, `s6-20.jpg`, `s6-21.jpg`, `s6-seam.jpg` |
