# Slot 16 · Camera

> The camera for slot 16. Anchor: [`README.md`](README.md). Set: [`space.md`](space.md).
> The act's shared camera: [`../README.md`](../README.md#the-acts-camera).

## Slot 16 · The white gate · reference f1899–1908 · ours f1888–2048

- **Owner.** [`plan.md`](../../../../stages/stage5/design/plan.md) · Per-slot tasks · Slot 16; [`choices.md`](../../../../stages/stage5/design/choices.md) · C73, C15; [`constraints.md`](../../../../stages/stage5/design/constraints.md) · K14, K15; [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C73, C15, K14, K15.

Set: Void in the reference; ours keeps slot 15's island standing at rest ([`space.md`](space.md) · Slot 16). Reference row: `reference/08_notes/camera.md` § 2, row G.

| State | Shot | Path and states | Speed | Zoom | Roll | Focus · blur | Anchors |
|---|---|---|---|---|---|---|---|
| A · the pull-back's tail | the arrival out of slot 15's pull-back | slot 15's last key (f1888) is this window's first; one generated curve carries place and aim to rest at f1924 — pure translation, the aim travelling with the place (1265 table px over 36 f) | the discrete speeds: 107.7 px/f at the seam (f1881–1884), 94.6 across f1888 — no step — slackening through 90.5 (f1888–1891) to 0.1 (f1921–1924) and 0.0 | — | no roll — r 0 on every key | focus the island whole; the window takes no depth blur | the head above the island on the curve, the trail hanging under it (`C69`); only the date shows after the card clears (f1888–1892) |
| B · the hold to the gate | frontal hold at rest | nothing moves but the light: the bloom swells, the blocks bleach from the rim in, the halo spreads; the frame steps to `paper` at `g01` (f2039–2047) | 0 — the camera is still from f1924 (the hold's key identical f1924–f2048) | — | 0 | focus the island; the wash is the island's own | the HUD hides itself under the white gate; the gate's nine frames carry the peak (`K6` peak 26.1 % at f2038) |

- **Transition out.** The whip into slot 17 begins before the white has gone (`reference/08_notes/camera.md` § 2,
  row G).
- **Why this move.** The move is slot 15's own curve finishing: the tail carries the seam — the
  speed and its slackening — because the seam must not read as a step (`C73`). After the rest,
  there is no station to frame: a hold is the only move a void affords, and the light is the
  change, not the camera.

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../07_timeline/axis.md)) and not the narrative arc.
- **Station.** One point: P(s = 0.9967) = (159.472, 230.682, 0) [`computed`]; the roll +1.69°, tangent 86.7° at s = 0.9967. The white gate is not a station: the camera has no station to frame at the end. Its only travel is slot 15's tail to rest, f1888–1924 — not a move of its own.
- **Poses** [`built`; the line generated]: the window's line is generated (`C73`) — the lead session's scratch script `s16line.mjs` (under `D:\myhyperframes\_scratch\s16\tools\`, outside the repository), patched into STORYBOARD Frame 16 and read by `generate.py`: slot 15's last key (f1888) is this window's first; a quintic a component for the place and for the aim matches the seam's pose, speed and change of speed and comes to rest at f1924; keys every third frame f1888, 1891, …, 1924, then f1927 and f2048 — 15 keys, p/t in table px of the device's frame, r 0, u 0,1,0; the hold's key is identical f1924–f2048. The earlier readings are history where this block stands: the first period's stop on slot 15's reveal endpoint (top-down ×0.67, d 22.986 u, roll +1°) and the rig's booked station pose before it — the built camera is the film curve's own tail, not a rig pose.
- **Rule.** the film's pose sampler writes the transform from the line's keys (stage2/K3's one writer): pure translation — the aim travels with the place; no track, no dolly term, no roll; the wash and the gate are the light's, not the camera's.
- **d(t), v(t), a(t).** The place runs 1265 table px over f1888–1924 under the quintic-a profile, camera → aim 20 world units throughout [`computed` by `s16line.mjs`; `measured` over the keys, `L91`]. The discrete speeds: f1881–1884 107.7 px/f, f1884–1887 97.8, f1887–1888 94.6, f1888–1891 90.5, then 80.5, 68.7, 56.2, 43.9, 32.4, 22.4, 14.2, 7.9, 3.6, 1.2, 0.1 (f1921–1924), 0.0 — no step at f1888; the view turn is 0.00° seam → stop, ≤ 0.009°/f on every interval.
- **Curvature.** κ_c(s) = 0.000249 u⁻¹ at s 0.9967 (a 4,011-unit radius) [`computed`]; the path is a point, so κ = 0 on the slot's own path.
- **Length.** 1265 table px over f1888–1924 (the device frame's px, `L91`); from f1924 the camera travels no distance to the gate.
- **Screen.** 25.22 px/unit at the rest pose [`computed`, the halo's frame fitted there — `L92`]; at the seam (f1888) the island spans x 14.9–91.1 %, y 32.1–71.1 % of the frame (76 × 39 %), the head at (16.9 %, 45.9 %); at rest (f1924) x 18.3–89.7 %, y 32.4–68.8 % (71 × 36 %), the head at (20.6 %, 45.2 %). The reference row carries no tracked fit ([`evidence.md`](evidence.md) · Slot 16); this block is geometry, not a second speed column.
- **Smooth / broken.** No break on the whole window: the seam takes slot 15's curve without a step (94.6 → 90.5 px/f across f1888) and the place comes to rest at f1924; the hold's key is identical f1924–f2048; the gate's own hold is the last nine frames of g01, f2039–2047 [`our window marks, `film/timing.js` s16, `GATES`].
- **Measured, computed, designed.** The reference side is screen only (`reference/08_notes/camera.md` § 2, row G: none tracked; [`evidence.md`](evidence.md) · Slot 16): a 3-D reference path is not recoverable and is never claimed. Ours is the generated line (`C73`); the discrete speeds are measured over the keys (`L91`); the film's own render proves the window (`L91`, `L93`).
- **What the set pays for.** The reference's void affords no surface to hold; ours keeps slot 15's island at rest. The camera comes to rest and the gate layer pays for the change ([`space.md`](space.md) · Slot 16; stage 1 · camera families). This slot owes no rig debt: its move is the film curve's own tail (`C73`) and no track or dolly pose is owed to the camera task.
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 16. Proof: [`evidence.md`](evidence.md) · Slot 16. Rig: [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C15`, `C73`; bound by `K14, K15`; reasons: [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C15, C73, K14, K15; block admitted by `C19`, bound by `K21`.
