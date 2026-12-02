# Slot 2 · Camera — Perceptron, 1958

> The camera for slot 2. Anchor: [`README.md`](README.md) idx 2. Set: [`space.md`](space.md).
> The measured row is [`evidence.md`](evidence.md); the numbers are [`numbers.csv`](numbers.csv).

**Plan task.** [`plan.md`](../../../../stages/stage2/design/plan.md) · T5.5, T12.1.

- **Shot size.** A medium on the slab at the station stand; the hold closes to a close-up
  on the dividing line and the two clusters (`space.md` · Slot 2;
  [`film/timing.js`](../../../../film/timing.js) s02 `camera.close: 2`).
- **Angle.** Level-to-slightly-high across the slab's face; the station stand looks from
  16° left, 9° above the plane (`choices.md` · C25). No low angle into the grid.
- **Height.** At the slab's mid-height on the station stand; the parked head stays below
  the lower edge, between the camera and the plane.
- **Lens · distance.** The station stand at distance 15.5 in station-frame units; the
  close-up is the hold's own framing, not a second station (`choices.md` · C25). The
  reference reads at just above the slab, frontal after the settle
  (`reference/11_aesthetics/imagery/readings.md` § 2).
- **Path and states.** States stand on `timing.js` s02 `change`; reference boundaries are
  evidence in [`evidence.md`](evidence.md):
  - **Ride** (f112–127, 3.733–4.233 s): the head bursts at the origin and dashes; the
    camera is locked on the head through the incoming gap, the slab waiting off-frame at
    its station.
  - **Crash** (f128, 4.267 s, `change.arrive`): the camera swings past the head onto the
    slab; the station catches the impact.
  - **Draw-back** (f128–139, 4.267–4.667 s, `REVEAL` 12): the camera recoils from the
    crash and settles on the station framing — the framing the stills were agreed in
    (`choices.md` · C35, C68).
  - **Breath** (f140–143, 4.667–4.800 s, `BREATH` 4): it stands there, the slab seen whole
    (`choices.md` · C68).
  - **Hold** (f144–223, 4.800–7.433 s): the close-up is pushed onto over `change.pushFor`'s
    eight frames (f144–151) and held; the rings fire, the line swings, the wave answers
    under it.
  - **Leave** (f224, 7.467 s): the head dashes on; the camera follows and the slab is
    left behind on the line.
- **Speed.** The ride runs with the head; the reference head velocity in the gap is evidence
  only, not a number we carry ([`evidence.md`](evidence.md) · Slot 2). The hold's own travel
  is a slow creep, not a glide.
- **Zoom.** The dash ends at ×2.2 (`Z_CRASH`) — nearer than any close-up, so the crash is
  the nearest the camera comes to a device — and that magnification is above the reference's
  own measured ceiling (`stage1/C67`): a bend recorded as `C69` (`choices.md` · C68). The
  hold closes to a close-up; the creep is −1 %/s through the hold
  (`timing.js` s02 `camera.creep: -1`; `choices.md` · C27). The close-up stands at ×2
  (`timing.js` s02 `camera.close: 2`), also above the bound: `C66`'s excess was opened with
  `C68` and not re-set, so it and the crash's ×2.2 stand together (`C69`). No second push
  inside the node: one approach is the grammar's rule for a station this size
  (stage 1 · The moves, rule 8).
- **Roll.** No named roll this slot. The reference settle carries +3 °/s inside the glide
  band ([`evidence.md`](evidence.md) · Slot 2); ours names none
  (`frame.md` · Motion look, Roll).
- **Focus.** No focus pull: the arrival is in focus and the draw-back is the camera's own
  recoil (`choices.md` · C35, T9.3). The table's `focusEnd` f136 is the fifth step's mark
  and, on this slot, the close-up's push length (`change.pushFor`). The hold is crisp on the
  line and the clusters, and it wears the look's depth blur (`choices.md` · C106): sharp from the
  rule back, the near band — the tray and the struck edge — softening first, by 4 px. The blur opens
  over the draw-back, so nothing arrives out of focus (`frame.md` · Motion look, Depth blur).
- **Motion blur.** Ride and crash take the faster shutter tiers; the hold is crisp; tier
  per move is owed to the camera/post task at the open (`choices.md` · C31, C33). The
  stars and the head's glow take the smear; the HUD never (`frame.md` · Motion look,
  Shutter).
- **Anchors.** The HUD's three fields keep their bands fixed through the move
  (`hud.csv` f144: year x 198–282, title y 132–171, subtitle y 174–199). The head parks
  on the middle of the slab's lower edge, clear of the rings; it re-aims between nodes,
  not on the station (`choices.md` · C48).
- **Occlusions.** The head sits below the slab; the bar and the two clusters read above
  it. No ring or wire is covered by the parked head.
- **Transition out.** The head darts off the lower edge; the old station is flung up-left
  under the blur and the streak layer runs along the head's line, handing slot 3 its dash
  (`STORYBOARD.md` · Frame 2, joins; `reference/08_notes/camera.md` § 3, 6.4–7.2).
- **Why this move.** The station is a tilted plane with no interior
  ([`space.md`](space.md) · Slot 2): the only travel a plane affords is size and a slide
  along its face. A lateral glide would smear the two clusters and lose the left/right
  reading the sorting needs; a dive has no depth to land in. The reference's settle-and-hold
  meets this affordance; ours replaces the settle with the head-led crash the storyboard
  asks for, then meets the same frontal hold — first the station stand, then the close-up
  creep that attends while the machine works. The move follows the plane's affordance; it
  does not decorate it.

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station
  frame at the head's point, its up `along` rotated by the roll (the rig,
  [`stage1/design/camera.md`](../../../../stages/stage1/design/camera.md) · *The rig, and the camera's own
  path*). This is the camera's trajectory P(t), not the clock curve
  (`reference/07_timeline/axis.md`) and not the narrative arc.
- **Station.** P(s = 0.1042) = (16.678, 0.004, 0) [`computed`]; the tangent is near flat,
  the roll −19.98° at this anchor (`stage1` rig).
- **Poses** [`computed` from the rig; the frame marks are computed at the module as it stands]:
  - start (f112, dash): position (−0.627, 0.744, 2.943), target (0.051, 0.140, 0),
    up (0.342, 0.940, 0), zoom 5.0, d 3.08 u.
  - arrival (f128): position (15.762, 1.767, 6.689), target (17.304, 0.395, 0),
    up (0.342, 0.940, 0), zoom 2.2, d 7.00 u.
  - hold: zoom 2.0, d = 15.4008/2.0 = 7.70 u; mid pose (15.193, 2.147, 7.417),
    target (16.904, 0.625, 0).
  - end (f223): zoom 1.947, d 7.91 u; position (15.166, 2.187, 7.557),
    target (16.908, 0.637, 0).
- **Rule.** position = target + view/zoom: a dolly along the station's ray; the aim's offset is
  held in screen pixels; the track follows the head along the curve through the dash law; the
  zoom is the hold's creep — smoothstep the push and the aim's lead, cubic-out the draw-back,
  linear creep in the hold (rig easing).
- **d(t), v(t), a(t).** d = 15.4008/zoom: 3.08 u at the start stand, 7.00 u at the crash,
  7.70 u at the hold, 7.91 u at the end [`computed`]. v and a split into the track (the curve's
  tangent times ṡ) and the dolly; no speed in the hold. Crash v 51.50 u/s, a 13,410.7 u/s²
  [`computed at the module as it stands`].
- **Curvature.** κ_c(s = 0.1042) ≈ 0 u⁻¹ (radius ≈ 34,512 u) [`computed`]; the camera's own
  path adds the dolly term −V·zoom′/zoom² to the track curvature; κ = 0 in the hold, where the
  path is a point or a straight dolly. Crash κ 0.744 [`computed at the module as it stands`].
- **Length.** Track arc 16.7 u plus dolly 4.6 u = 21.3 u over the slot [`computed`]; the
  per-second split and the phase peaks are module-as-stands, not design values.
- **Screen.** 360 px/unit at the hold (179.9·2.0); the crash reads 395.8 px/unit (179.9 · 2.2); a point 6 u
  behind the station is at ≈0.56 of the station's scale at the hold [`computed`]. The %/s and
  °/s quoted above are the screen column ([`evidence.md`](evidence.md) · Slot 2); this block is
  geometry, not a second speed column.
- **Smooth / broken.** Smooth through the ride and the hold; the derivative breaks at the
  gap's start, the arrival pulse, the draw-back's end and the push's end — position continuous,
  speed not; break frames f114, f128, f134, f139, f144 [`computed at the module as it stands`].
- **Measured, computed, designed.** The reference side is screen only
  (`reference/03_motion/camera.csv` f135–149, ok 10/15: dx +76.2, dy +166.2 px/s, zoom −56.9
  %/s, roll +2.9 °/s; f150–188, ok 38/39; [`evidence.md`](evidence.md) · Slot 2): a 3-D
  reference path is not recoverable and is never claimed. Ours is computed from the rig; the
  head-led crash and the close-up stand are the designed move (`C35`, `C43`, `C54`); the ×2
  close-up is the debt `C66`.
- **What the set pays for.** The *flat station* family affords a hold on the normal and a dolly
  along it, no lateral travel: a tilted plane has no depth to slide or dive through
  ([`space.md`](space.md) · Slot 2; stage 1 · camera families).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 2. Proof:
  [`evidence.md`](evidence.md) · Slot 2. Rig:
  [`stage1/design/camera.md`](../../../../stages/stage1/design/camera.md) · *The rig*. Decided by `C60`,
  `C62`, `C67`; bound by `K19`, `K20`, `K26`; reasons: [`rationale.md`](../../../../stages/stage2/design/rationale.md) · R77, R79, R92, R83, R84, R93.
