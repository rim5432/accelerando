# Slot 16 · Camera

> The camera for slot 16. Anchor: [`README.md`](README.md). Set: [`space.md`](space.md).
> The act's shared camera: [`../README.md`](../README.md#the-acts-camera).

## Slot 16 · The white gate · reference f1899–1908 · ours f1888–2048

- **Owner.** [`plan.md`](../../../../stages/stage5/design/plan.md) · Per-slot tasks · Slot 16; [`choices.md`](../../../../stages/stage5/design/choices.md) · C74, C15; [`constraints.md`](../../../../stages/stage5/design/constraints.md) · K14, K15; [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C74, C15, K14, K15.

Set: Void in the reference; ours keeps slot 15's island standing and swings over it to a top-down rest ([`space.md`](space.md) · Slot 16). Reference row: `reference/08_notes/camera.md` § 2, row G.

| State | Shot | Path and states | Speed | Zoom | Roll | Focus · blur | Anchors |
|---|---|---|---|---|---|---|---|
| A · the tail and the swing | the arrival out of slot 15's pull-back into a swing over the island | slot 15's last key (f1888) is this window's first; one generated curve carries the tail over the island and up to a top-down rest at f1996 — 17,179 table px, the aim carried at a constant 3,597.5 table px behind the camera | peak 292.52 table px/f at f1942–1945; the seam has no step (slot 15's tail speed carries in) | — | no roll — r 0 on every key | focus the island whole; the window takes no depth blur | the head above the island on the curve, the trail hanging under it (`C69`); the date clears f1888–1892 |
| B · the hold to the gate | top-down hold at rest | nothing moves but the light: the bloom swells, the blocks bleach from the rim in, the halo spreads; the frame steps to `paper` at `g01` (f2039–2047) | 0 — the camera is still from f1996 (the hold's key identical f1996–f2048) | — | 0 | focus the island; the wash is the island's own | the HUD hides itself under the white gate; the gate's nine frames carry the peak (`K6` peak 27.97 % at f2038) |

- **Transition out.** Slot 17 opens on this rest frame; the island hangs out of the white, and the
  camera drops through it from above. There is no whip and no head start.
- **Why this move.** The move is slot 15's own curve finishing, then one swing the white can carry:
  the pull-back's tail enters at the seam, the swing lifts over the island's centre to a top-down
  rest, and the light does the change (`C74`). The swing gives the white an object to leave from —
  slot 17's first frame is this rest, not an empty hold. After the rest, there is no station to
  frame: the hold is the only move a void affords.

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../07_timeline/axis.md)) and not the narrative arc.
- **Station.** One point: P(s = 0.9967) = (159.472, 230.682, 0) [`computed`]; the rig station roll +1.69° is history where this block stands. The white gate is not a station: the camera has no station to frame at the end. Its travel is slot 15's tail plus one swing, f1888–1996.
- **Poses** [`built`; the line generated]: the window's line is the generated camera (`C74`) — 39 poses from f1888 to f1996, the seam's pose carried from slot 15, a single swing over the island's centre, then a top-down rest; the hold's key is identical f1996–f2048.
- **Rule.** the film's pose sampler writes the transform from the line's keys (stage2/K3's one writer): one swing, the aim carried at a fixed distance; no track, no dolly term, no roll; the wash and the gate are the light's, not the camera's.
- **d(t), v(t), a(t).** The place runs 17,179 table px over f1888–1996; camera → aim 3,597.5 table px throughout [`measured`, `L96`]. The peak is 292.52 table px/f at f1942–1945; the view turns 52.80° across the swing, then 0.00° from f1996.
- **Curvature.** κ_c(s) = 0.000249 u⁻¹ at s 0.9967 (a 4,011-unit radius) [`computed`]; the path is a point, so κ = 0 on the slot's own path.
- **Length.** 17,179 table px over f1888–1996 (the device frame's px, `L96`); from f1996 the camera travels no distance to the gate.
- **Screen.** Not remeasured for `s16-v2`; the v1 block — 25.22 px/unit at the rest pose (`L92`), island spans 18.3–89.7 % × 32.4–68.8 % at f1924 — is history and must not be read as the v2 rest. The v2 rest is the top-down island; the halo's outline is still the island's bounding box at that pose (`C74`, open).
- **Smooth / broken.** No break on the whole window: the seam takes slot 15's curve without a step and the swing comes to rest at f1996; the hold's key is identical f1996–f2048; the gate's own hold is the last nine frames of g01, f2039–2047 [`our window marks, `film/timing.js` s16, `GATES`].
- **Measured, computed, designed.** The reference side is screen only (`reference/08_notes/camera.md` § 2, row G: none tracked; [`evidence.md`](evidence.md) · Slot 16): a 3-D reference path is not recoverable and is never claimed. Ours is the generated line (`C74`); the travel, view turn and peak are measured over its poses (`L96`); the film's own render proves the window (`L96`).
- **What the set pays for.** The reference's void affords no surface to hold; ours keeps slot 15's island and gives the white a rest to leave from. The camera comes to rest and the gate layer pays for the change ([`space.md`](space.md) · Slot 16; stage 1 · camera families). This slot owes no rig debt: its move is the film curve's own tail and swing (`C74`).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 16. Proof: [`evidence.md`](evidence.md) · Slot 16. Rig: [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C15`, `C74`; bound by `K14, K15`; reasons: [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C15, C74, K14, K15; block admitted by `C19`, bound by `K21`.
