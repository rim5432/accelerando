# Slot 15 · Camera

> The camera for slot 15. Anchor: [`README.md`](README.md). Set: [`space.md`](space.md).
> The act's shared camera: [`../README.md`](../README.md#the-acts-camera).

## Slot 15 · One sentence, one world · reference f1725–1899 · ours f1728–1888

- **Owner.** [`plan.md`](../../../../stages/stage5/design/plan.md) · Per-slot tasks · Slot 15; [`choices.md`](../../../../stages/stage5/design/choices.md) · C67, C68, C69, C70, C71; [`constraints.md`](../../../../stages/stage5/design/constraints.md) · K14, K15, K17; [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C67, C68, C69, C70, C71, K14, K15, K17.

Set: World, the floating island and the continent it opens onto ([`space.md`](space.md) · Slot 15 and *The continent*). Reference row: `reference/08_notes/camera.md` § 2, row 13.

**The current line (2026-12-04).** The hookup re-authors the slot over the continent. It takes Frame 14's raised descent at f1728, 18 u above the pixel island, and bridges down over it toward the far shore (f1728–1790.8); climbs the continent's river from the shore, through the lake and the gorge, to the col (f1790.8–1875); lifts off the line at the col and begins its rise (f1875–1888). The lens opens from 38° to 66° over the entry (f1728–1764) and stands; no roll anywhere. Slot 16 takes the rise to its top-down rest at 460 u (lens 66° through the gate; 38° only under the black gate at f2197–2205).

| State | Shot | Path and states | Lens · roll | Focus · blur | Anchors · occlusions |
|---|---|---|---|---|---|
| A · entry over the island | take s14's raised leave | Frame 14's descent from 18 u above the pixel island, down over it toward its far shore (f1728–1790.8); the island's last columns settle under the bridge; the continent stands whole beyond | lens to 66° (f1728–1764); no roll | focus the ground; no blur, no fog (`soft: () => 0`) | the HUD card decodes at 59.0; no in-world prompt |
| B · river climb | follow the continent's river | from the shore, through the lake and the gorge, to the col (f1790.8–1875); the ground passes at block pitch | 66°, standing; no roll | focus the channel and its walls | the head away; no trail |
| C · lift at the col | lift off the line | lifts at f1875 and begins its rise; the bloom gathers toward the white gate (f1875–1888) | 66°, standing; no roll | focus the col dropping away | the head and trail appear at the lift (`C69`) |

- **Measure.** 275.8 u over 160 f; peak 2.39 u/f (71.8 u/s) at f1835; no roll; the final cut's four seams are continuous. The entry's 76.8 u bridge runs f1728–1790.8 at a 2.09 s clock; its nearest ground is 4.29 u at the island's crown. The 10 s probe line's 547 u at 71.6 u/s is measured on its own clock and is not s15's 160 f. The island-local peaks (`L87`) belong to the earlier line.
- **Transition out.** The world floods with its own light toward the gate (`BLOOM` from f1872); the window ends at f1888 on the rise into slot 16 (`C73`, `L91`–`L93`).
- **Why this move.** A world is the only set with a distance to travel over: the entry lands the viewer over the island, the river climb reads the continent at block pitch through its lake and gorge, and the lift at the col turns it into a view before the gate. The showing is the camera's own smooth motion — the owner's ask (“就全靠镜头的丝滑移动搞定展现”, 2026-12-01), with the head and trail revealed only once the lift begins (`C69`). The old broadside pull-back is history.

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station frame at the head's point, its up `along` rotated by the roll (the rig, [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*). This is the camera's trajectory P(t), not the clock curve ([`reference/07_timeline/axis.md`](../../../07_timeline/axis.md)) and not the narrative arc.
- **Station.** The slot shares its seam with 14 and 16; the line is generated, not the rig's booked track. The seam is literal: Frame 14's generated line's last pose is f1728, identical to this line's first — the two windows sample one curve (`C70`).
- **Poses.** The window's line is generated (`C70`) from [`STORYBOARD.md`](../../../../STORYBOARD.md) Frame 15, read by `generate.py`: it takes the probe's shore → lake → gorge → col line on the slot's own clock, entered 18 u high over the island with Frame 14's speed and acceleration kept; the bridge (quintic Hermite, 76.8 u, 2.09 s) is sampled against the island's own ground before the line's first key; keys every third frame; lens opens 38°→66° f1728–1764; no roll. The old island-local `line36.mjs` keys and the descent → glide → lift → sky beat → pull-back states are history (`C62`, superseded).
- **Rule.** One closed form of time (`C3`); the place by arc length under the eased speed profile, the view a yaw and a pitch eased between their beats; the aim's offset held in screen pixels; the up kept level by the keys (`C70`).
- **d(t), v(t), a(t).** The final line covers 275.8 u in 160 f; the peak is 2.39 u/f (71.8 u/s) at f1835. The generated keys are every third frame; the seam with Frame 14 has no step. The old island-local peaks (`L87`) are not carried forward as the new line's numbers.
- **Curvature · length.** Not re-swept for the hookup; the arc length and curvature are owed to the same check. The old station's 4,011-unit radius is the earlier line.
- **Screen.** The hookup's px/unit is not re-measured; the old 179.9 px/unit at zoom 1 is history.
- **Smooth / broken.** The f1728 seam is literal; the continuity through the river climb and the lift is owed to the hookup's render, not claimed here. The old v35 jerk's pulse belongs to the earlier line (`C70`).
- **Measured, computed, designed.** The reference side is screen only (`reference/03_motion/camera.csv` f1707–1794 ok 0/88; f1794–1878 ok 12/85; f1875–1896 ok 22/22; [`evidence.md`](evidence.md) · Slot 15): a 3-D reference path is not recoverable and is never claimed. Ours is the generated line (`C70`); the old island's measured peaks are `L87`, the hookup's are owed.
- **What the set pays for.** The world's ground is the act's only surface with a distance to travel over: the entry lands over the island, the river climb reads the continent at block pitch, and the lift at the col turns it into a view — a move only a world can close ([`space.md`](space.md) · Slot 15; stage 1 · camera families).
- **The continent.** The continent is the slot's ground now, not a probe beyond the cut: `film/devices/continent/` is mounted from f1712, and its 10 s probe line is proof, not this slot's camera. The hookup landed as `2503a67`; its set and v4 measure are [`space.md`](space.md) · *The continent* and [`probes/s15-continent/README.md`](../../../../stages/stage5/probes/s15-continent/README.md).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 15. Proof: [`evidence.md`](evidence.md) · Slot 15. Rig: [`reference/grammar/camera.md`](../../../grammar/camera.md) · *The rig, and the camera's own path*. Decided by `C67`, `C68`, `C69`, `C70`, `C71`; bound by `K14, K15, K17`; reasons: [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C67, C68, C69, C70, C71, K14, K15, K17; block admitted by `C19`, bound by `K21`.
