# Slot 18 · Camera

> The camera for slot 18. Anchor: [`README.md`](README.md). Set: [`space.md`](space.md).
> The act's shared camera: [`../README.md`](../README.md#the-acts-camera).

## Slot 18 · Navier–Stokes · reference f1944–2370 · ours f2208–2432

- **Owner.** [`plan.md`](../../../../stages/stage5/design/plan.md) · Per-slot tasks · Slot 18; [`choices.md`](../../../../stages/stage5/design/choices.md) · C74, C17; [`constraints.md`](../../../../stages/stage5/design/constraints.md) · K14, K15, K16, K17; [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C74, C17, K14, K15, K16, K17.

Set: four handed-off states — flat station, dust volume, orb, the island returning
([`space.md`](space.md) · Slot 18). Reference row: `reference/08_notes/camera.md` § 2, row 14.

| State | Shot | Path and states | Speed (ref. measured) | Zoom | Roll | Focus · blur | Anchors · occlusions |
|---|---|---|---|---|---|---|---|
| A · stand while the equation is written | frontal stand | the equation is written above the parked head; the camera is still | −24, +4 px/s (reference) | +7 %/s | +2 °/s | focus the typed line; crisp while writing | head at the right edge; the loaf band keeps its place |
| B · sway to the loaf | lateral sway | the glyphs become dust; the sway opens the loaf's near end against its far one | −120, +56 px/s (reference) | +2 %/s | +6.3 °/s | focus the loaf; no depth blur | head off; no set occlusion |
| C · locked centre | locked centre | the loaf draws onto the head into the orb; the orb whites out and bursts | no tracked speed; burst is an explosion, not travel (reference) | — | — | centre focus; burst radial warp | head absorbed into the line |
| D · pull-back to the island | pull-back, then hold | the island returns across the lower half, full-width and overflowing left and below; the camera holds a low grazing read, not a top-down map; the beam climbs from the island core past the top edge | +19, −151 then −7, +22 px/s (reference) | endpoint ×0.42 (reference) | 0 | focus the line and the island; four instants | head rides the beam; the island fills below; HUD overlap at 81.099 open |

- Means per phase: [`evidence.md`](evidence.md) · Slot 18 (`reference/03_motion/camera.csv` per-phase rows).
- **Transition out.** The beam climbs for the credit (slot 19); the pull-back is the withdrawal
  that hands the film over.
- **Why this move.** The stand keeps the equation legible while it is written; the sway reads
  the loaf's two ends a stand cannot separate; the locked centre carries the orb and its burst;
  the pull-back lets the world's own island return in place of a second terrain (`C74`). The four
  states are one camera through one continuity — no state asks for a cut.

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../07_timeline/axis.md)) and not the narrative arc.
- **Station.** P(s = 0.9967) = (159.472, 230.682, 0), P(s = 1.0000) = (160.000, 240.000, 0) [`computed`]; the roll +1.72° is history where this block stands. The four states are four poses of one path, not four cuts: typed equation → dust loaf → orb → the island's return, one beam line and one head through them.
- **Poses** [`built`; the line generated]: 86 poses from f2208. The stand holds through the writing; the sway opens the loaf; the locked centre carries the orb and burst; the pull-back starts as the island rises and holds at its whole frame f2412 (`C74`).
- **Rule.** position = target + view/zoom; the aim's offset held in screen pixels; the sway reads the loaf's two ends, the locked centre holds the orb and burst, the pull-back withdraws down the beam; the state hand-offs hold one continuity.
- **d(t), v(t), a(t).** 11,304.6 table px across the slot; 39.90° cumulative view turn (23.35° direct); peak 359.88 table px/f at f2384–2386; r 0 throughout [`measured`, `L96`].
- **Curvature.** κ_c(s) runs 0.000249 → 0.000230 u⁻¹ across s 0.9967 → 1.0000 (radius 4,011 → 4,340 u) [`computed`]; the dolly term adds to the track curvature; κ = 0 in the locked centre.
- **Length.** 11,304.6 table px over the window, ≈ 1,514 px/s over 7.467 s [`measured`, `L96`].
- **Screen.** Not remeasured for the current `s18-space-v3` pass; the reference's bezel and phase percentages above are the reference side only ([`evidence.md`](evidence.md) · Slot 18).
- **Open on the camera.** The current `s18-space-v3` pass holds the dip too high; the ending must read as a low-angle grazing view, not a map looking down on the island. The slot-18 ending's acceptance tests are listed in [`../../../../stages/stage5/README.md`](../../../../stages/stage5/README.md) · Slot-18 ending criteria.
- **Smooth / broken.** Smooth through the stand, the sway, the locked centre and the pull-back; the derivative breaks at the state hand-offs (equation → dust → orb → island), each a ledger boundary; position continuous, speed not. The slot has no `change` mark in `film/timing.js`.
- **Measured, computed, designed.** The reference side is screen only (`reference/03_motion/camera.csv` f1995–2115 ok 86/121; f2115–2208 ok 1/94; f2217–2352 ok 135/136; [`evidence.md`](evidence.md) · Slot 18): a 3-D reference path is not recoverable and is never claimed. Ours is the generated line (`C74`); the travel, turn and peak are measured over its poses (`L96`); the film's own render proves the window (`L96`).
- **What the set pays for.** Flat station, dust volume, orb and the world's island hand off along one ray: the stand pays for the equation, the sway reads the loaf, the locked centre holds the orb, the pull-back brings the island back ([`space.md`](space.md) · Slot 18; stage 1 · camera families).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 18. Proof: [`evidence.md`](evidence.md) · Slot 18. Rig: [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C17`, `C74`; bound by `K14, K15, K16, K17`; reasons: [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C17, C74, K14, K15, K16, K17; block admitted by `C19`, bound by `K21`.
