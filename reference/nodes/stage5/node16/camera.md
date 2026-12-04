# Slot 16 · Camera

> The camera for slot 16. Anchor: [`README.md`](README.md). Set: [`space.md`](space.md).
> The act's shared camera: [`../README.md`](../README.md#the-acts-camera).

## Slot 16 · The white gate · reference f1899–1908 · ours f1888–2048

- **Owner.** [`plan.md`](../../../../stages/stage5/design/plan.md) · Per-slot tasks · Slot 16; [`choices.md`](../../../../stages/stage5/design/choices.md) · C74, C15; [`constraints.md`](../../../../stages/stage5/design/constraints.md) · K14, K15; [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C74, C15, K14, K15.

Set: Void in the reference; ours keeps slot 15's world standing and swings over it to a top-down rest ([`space.md`](space.md) · Slot 16). Reference row: `reference/08_notes/camera.md` § 2, row G.

**Current (2026-12-04).** The s16 camera is re-authored over the continent: it takes slot 15's lift at f1888, turns its aim under the camera by f1926, and climbs to a top-down rest at 460 u by f1996, the whole continent in the picture and the pixel island as a white plate at the bottom; the frame is 66° through the gate (f2039–2047), and the 38° close belongs only to slot 17, under the black gate (f2197–2205). The table's 17,179 px / 292.52 px/f belong to the pre-hookup first cut and are not current.

| State | Shot | Path and states | Speed | Zoom | Roll | Focus · blur | Anchors |
|---|---|---|---|---|---|---|---|
| A · the tail and the climb | the arrival out of slot 15's lift into a climb over the world | slot 15's last key (f1888) is this window's first; one generated curve carries the tail and climbs to a top-down rest at f1996 — 420.6 u over 160 f, the aim turned under the camera by f1926 and held | peak 6.58 u/f (197.4 u/s) at f1933–f1936; the seam has no step | 66° standing; no roll | 0 | focus the world whole; the window takes no depth blur | the head above the world on the curve, the trail hanging under it (`C69`); the date clears f1888–f1892 |
| B · the hold to the gate | top-down hold at rest | nothing moves but the light: the bloom swells, the blocks bleach from the rim in, the halo spreads; the frame steps to `paper` at `g01` (f2039–2047) | 0 — the camera is still from f1996 (the hold's key identical f1996–f2048) | 66° through the gate | 0 | focus the world; the wash is the world's own | the HUD hides itself under the white gate; the gate's nine frames carry the peak (`K6` peak 22.2 % at f2038, corners dark) |

- **Transition out.** Slot 17 opens on this rest frame at 66°; the white continent hangs out of the white,
  and the camera drops through it from above. There is no whip and no head start.
- **Why this move.** The move is slot 15's own curve finishing, then one climb the white can carry:
  the lift's tail enters at the seam, the climb lifts over the world's centre to a top-down rest, and
  the light does the change (`C74`). The rest gives the white an object to leave from — slot 17's
  first frame is this rest, not an empty hold. After the rest, there is no station to frame: the
  hold is the only move a void affords.

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../07_timeline/axis.md)) and not the narrative arc.
- **Station.** The rest is over the continent's centre at 460 u: camera (212.6, 683.1, −188.0), aim (212.7, 432.2, −188.1) at f2048 [`measured`, the seam]. The old station point (159.472, 230.682, 0) and its roll are history where this block stands. The white gate is not a station: the camera has no station to frame at the end. Its travel is slot 15's tail plus one climb, f1888–1996.
- **Poses** [`built`; the line generated]: the window's line is the generated camera (`C74`) — 39 poses from f1888 to f1996, the seam's pose carried from slot 15, a single climb to a top-down rest; the hold's key is identical f1996–f2048.
- **Rule.** the film's pose sampler writes the transform from the line's keys (stage2/K3's one writer): one climb, the aim turned under the camera by f1926 and held; no track, no dolly term, no roll; the wash and the gate are the light's, not the camera's.
- **d(t), v(t), a(t).** The place runs 420.6 u over f1888–1996; peak 6.58 u/f (197.4 u/s) at f1933–f1936 [`measured`, the final line]. The aim comes to straight down at f1926 (`TILTBYPREP` 70), then 0.00° through the rest and the hold. At f1930 the target (12831.3, 29140.9, −41702.4) is 19 u off the camera's own column while the camera is at 32738.3 u, so the frame is land below, not the void.
- **Curvature.** Not re-derived for the final 460 u climb; the old 0.000249 u⁻¹ radius is history. The path is continuous and comes to rest.
- **Length.** 420.6 u over f1888–1996; from f1996 the camera travels no distance to the gate.
- **Screen.** The final rest is a 460 u top-down: the whole continent under the date, the pixel island as a white plate at the bottom; the old 25.22 px/unit island block (`L92`) is history and must not be read as this rest.
- **Smooth / broken.** No break on the whole window: the seam takes slot 15's curve without a step and the climb comes to rest at f1996; the hold's key is identical f1996–f2048; the gate's own hold is the last nine frames of g01, f2039–2047 [`our window marks, `film/timing.js` s16, `GATES`].
- **Measured, computed, designed.** The reference side is screen only (`reference/08_notes/camera.md` § 2, row G: none tracked; [`evidence.md`](evidence.md) · Slot 16): a 3-D reference path is not recoverable and is never claimed. Ours is the generated line (`C74`); the travel, peak and seam are measured over its poses; the film's own render proves the window.
- **What the set pays for.** The reference's void affords no surface to hold; ours keeps slot 15's world and gives the white a rest to leave from. The camera comes to rest and the gate layer pays for the change ([`space.md`](space.md) · Slot 16; stage 1 · camera families). This slot owes no rig debt: its move is the film curve's own tail and climb (`C74`).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 16. Proof: [`evidence.md`](evidence.md) · Slot 16. Rig: [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C15`, `C74`; bound by `K14, K15`; reasons: [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C15, C74, K14, K15; block admitted by `C19`, bound by `K21`.
