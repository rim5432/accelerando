# Stage 2 · Camera

The camera on this act's two stations. The grammar of shot sizes, angles, heights, lenses,
moves and their bands is stage 1's, cited not restated
([`stage1/design/camera.md`](../../stage1/design/camera.md)); the measured rows they rest on
are this stage's [`evidence.md`](evidence.md), and the set each move serves is
[`space.md`](space.md). A slot whose ledger row is incomplete admits no camera choice; both
slots' ledger rows are complete, and the `camera` field of each slot in
[`film/timing.js`](../../../film/timing.js) carries our numbers.

**Reached from** [`plan.md`](plan.md) · T5.2, T5.5, T6.2, T12.1, T12.2. **Decided by**
[`choices.md`](choices.md) · C60, C25, C27, C35, C43, C48, C50, C54, C62, C63, C67. **Bound by**
[`constraints.md`](constraints.md) · K3, K19, K20, K21, K22, K26. **Answers to**
[`rationale.md`](rationale.md) · C60, C27, C35, C43, C50, C54, C62, C63, C67, K19, K20, K21, K22, K26.
This page is an explanatory design page: the plan reads it, and it decides nothing by itself.

## Slot 2 · Perceptron, 1958 · camera designed

**Plan task.** [`plan.md`](plan.md) · T5.5, T12.1.

- **Shot size.** A medium on the slab at the station stand; the hold closes to a close-up
  on the dividing line and the two clusters (`space.md` · Slot 2;
  [`film/timing.js`](../../../film/timing.js) s02 `camera.close: 2`).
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
  line and the clusters. Depth blur bands by depth: rings on the plane stay sharp, the
  star void behind softens first (`frame.md` · Motion look, Depth blur).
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
  [`stage1/design/camera.md`](../../stage1/design/camera.md) · *The rig, and the camera's own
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
  [`stage1/design/camera.md`](../../stage1/design/camera.md) · *The rig*. Decided by `C60`,
  `C62`, `C67`; bound by `K19`, `K20`, `K26`; reasons: [`rationale.md`](rationale.md) · C60,
  C62, C67, K19, K20, K26.

## Slot 3 · Deep Blue, 1997 · camera placed on the push-slide, arrival and stand designed

**Plan task.** [`plan.md`](plan.md) · T6.2, T12.2.

- **Shot size.** An oblique medium on the whole board at the station stand; the push
  brings the near rank and the chosen square closer, the near edge cropping the lower
  frame (`space.md` · Slot 3; `timing.js` s03 `camera.push: 1.42`).
- **Angle.** Oblique, from just above the board, a referee at the table; the stand reads
  about 20° above the plane (`choices.md` · C49). The reference sits at pawn height; ours
  stands above the board once the crash is over.
- **Height.** Above the far rim through the hold; the head's park is in clear sky beyond
  the rim, not over a square.
- **Lens · distance.** The station stand; the push reaches the reference's own ceiling
  (`C65`), the scale's first step up from slot 2 (`choices.md` · C27;
  stage 1 · Shot sizes).
- **Path and states.** States stand on `timing.js` s03 `change`; reference boundaries are
  evidence in [`evidence.md`](evidence.md):
  - **Ride** (f224–239, 7.467–7.967 s): the head dashes from slot 2's slab; the camera
    follows the head, the board waiting at its station.
  - **Crash** (f240, 8.000 s, `change.arrive`): onto the board; the station catches the
    impact and the ring blooms on the chosen square.
  - **Draw-back** (f240–251, 8.000–8.333 s, `REVEAL` 12): the camera recoils from the
    crash and settles on the station framing (`choices.md` · C35, C68).
  - **Breath** (f252–255, 8.333–8.467 s, `BREATH` 4): it stands there, the board seen whole
    (`choices.md` · C68).
  - **Push and slide** (f256–303, 8.467–10.100 s): one named move in two beats. The push
    commits to the board over its first eight frames and lands at f264 (×1.42); from f264
    the slide carries the picture along the near rank — the camera translated 410 px
    across the frame and 66 px up over thirty frames, so the near rank travels further on
    screen than the far one and the board reads as a plane, not a card — and the head is
    carried right and up with the content (`choices.md` · C50, C68, C71, C81). The screen
    travel is 38 % of the frame's width where it was 30 %, and the glide keeps pushing as
    it goes: ×1.42 → ×1.56 across the same thirty frames, so the board is still growing
    under the camera while it travels and the second beat is a move, not a pause. It
    settles at f294, nine frames before the leave.
  - **Leave** (f304, 10.133 s): the head dashes on; the board is left behind on the
    line.
- **Speed.** The ride runs with the head; the reference push-slide mean travel +72, −41 px/s
  is evidence only ([`evidence.md`](evidence.md) · Slot 3). The slide's
  carried head moves right and up with the board's content, not ahead of it: the push and
  the slide are the same named move, and the second beat starts where the first has
  settled (`choices.md` · C71).
- **Zoom.** The dash ends at ×2.2 (`Z_CRASH`), the bend `C69` as at slot 2
  (`choices.md` · C68). The push goes to ×1.42 (`timing.js` s03 `camera.push: 1.42`). This
  is the reference's own measured ceiling, not inside the ×1.4 working bound: it is the
  recorded bend `C65` under `stage1/C67`, reachable only because the bend is on a row. No
  pull-back inside the node after the push; the glide adds a further tenth
  (`GLIDE.s03.zoom` 0.1) and ends at ×1.56, which is the same ceiling read as the travel's
  own growth rather than a second magnification (`choices.md` · C81).
- **Roll.** No named roll this slot. The reference push-slide carries −2 °/s inside the
  glide band ([`evidence.md`](evidence.md) · Slot 3); ours names none, and the dive/skim
  pair belongs to slot 5
  (`frame.md` · Motion look, Roll; stage 1 · The moves, rule 5).
- **Focus.** No focus pull: the arrival is in focus and the draw-back is the camera's own
  recoil (`choices.md` · C35, T9.3). The table's `focusEnd` f248 is the fifth step's mark;
  the push here is the hold's own travel from the breath's end, not the step's length
  (`choices.md` · C68). The hold is crisp on the board and the ring. Near tokens soften
  first under the depth blur; the far rank stays sharp
  (`frame.md` · Motion look, Depth blur).
- **Motion blur.** Ride and crash take the faster tiers; the push-slide and hold stay
  crisp; tier per move owed to the camera/post task at the open (`choices.md` · C31, C33).
  The board's leave takes the heavy blur as it tips away.
- **Anchors.** The HUD's three fields keep their bands fixed (`hud.csv` f279: year x
  198–282, title y 132–171, subtitle y 185–199). The head parks in clear sky above the
  far rim, a little right of centre, then rides with the content right and up
  (`choices.md` · C48).
- **Occlusions.** Near tokens read large and leave the lower frame; the far rim is out of
  frame at the push. The head stays clear above the board, never over a token.
- **Transition out.** The board tips away up-right under heavy blur; the head sweeps
  down-left out the bottom, handing the next slot its dash
  (`STORYBOARD.md` · Frame 3, joins; `reference/08_notes/camera.md` § 3, 9.7–10.3).
- **Why this move.** The station is a board with a rim ([`space.md`](space.md) · Slot 3):
  the oblique whole board reads as a map, pushing to the rim commits to the position, and
  sliding along the rank reads the moves one after another. The tokens give the macro
  scale the dive would need, but this slot does not own the dive — slot 5's skim does — so
  the camera stays above the table and lets the slide do the travelling. The reference's
  push-in and slide match this affordance and are kept; the crash, the draw-back and the
  20° stand are ours, staged around that kept path.

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station
  frame at the head's point, its up `along` rotated by the roll (the rig,
  [`stage1/design/camera.md`](../../stage1/design/camera.md) · *The rig, and the camera's own
  path*). This is the camera's trajectory P(t), not the clock curve
  (`reference/07_timeline/axis.md`) and not the narrative arc.
- **Station.** P(s = 0.6124) = (97.98, 2.29, 0) [`computed`]; the roll is −17.55° at this
  station. Across the rig the roll runs −19.98° at the first change to +1.72° at s = 1.
- **Poses** [`computed` from the rig; the frame marks are computed at the module as it stands]:
  - start (f224, dash): position (15.165, 2.188, 7.560), target (16.908, 0.637, 0),
    up (0.342, 0.940, 0), zoom 1.947, d 7.91 u.
  - arrival (f240): position (96.990, 4.012, 6.689), target (98.589, 2.707, 0),
    up (0.302, 0.954, 0), zoom 2.2, d 7.00 u.
  - hold: zoom 1.42, d = 15.4008/1.42 = 10.85 u; mid pose (95.542, 4.789, 10.364),
    target (98.019, 2.767, 0).
  - end (f303): zoom 1.42, d 10.85 u; position (94.958, 4.667, 10.364),
    target (97.436, 2.645, 0).
- **Rule.** position = target + view/zoom: a dolly along the station's ray; the aim's offset is
  held in screen pixels; the track follows the head along the curve through the dash law; the
  push is smoothstep, the slide linear, the aim's lead smoothstep (rig easing).
- **d(t), v(t), a(t).** d = 15.4008/zoom: 7.91 u at the start, 7.00 u at the crash, 10.85 u
  at the hold and the end [`computed`]. v and a split into the track (the curve's tangent times
  ṡ) and the dolly; no speed in the hold. Crash v 127.14 u/s, a 21,217.3 u/s²
  [`computed at the module as it stands`].
- **Curvature.** κ_c(s = 0.6124) = 0.0123 u⁻¹ (an 81-unit radius) [`computed`]; the dolly
  term −V·zoom′/zoom² adds to the track curvature; κ = 0 in the hold. Crash κ 0.312
  [`computed at the module as it stands`].
- **Length.** Track arc 81.4 u plus dolly 3.1 u = 84.5 u over the slot [`computed`]. The
  push is where the dolly term, not the track, does the work: the board's normal brings the
  near rank closer, the slide only reads along the plane.
- **Screen.** 255 px/unit at the hold (179.9·1.42); the crash reads 395.8 px/unit (179.9 · 2.2); a point 6 u
  behind the station is at ≈0.64 of the station's scale at the hold [`computed`]. The %/s and
  °/s quoted above are the screen column ([`evidence.md`](evidence.md) · Slot 3); this block
  is geometry, not a second speed column.
- **Smooth / broken.** Smooth through the ride and the hold; the derivative breaks at the
  gap's start, the arrival pulse, the draw-back's end and the push's end — position continuous,
  speed not; break frames f226, f240, f246, f251, f256 [`computed at the module as it stands`].
- **Measured, computed, designed.** The reference side is screen only
  (`reference/03_motion/camera.csv` f189–194, ok 4/6; f228–290, ok 63/63: dx +72.2,
  dy −40.8 px/s, zoom +16.4 %/s, roll −2.07 °/s; [`evidence.md`](evidence.md) · Slot 3): a
  3-D reference path is not recoverable and is never claimed. Ours is computed from the rig;
  the oblique stand, crash and draw-back are the designed move, the push-slide is placed
  (`C35`, `C50`); the ×1.42 reach is the recorded bend `C65`, not an inside-bound claim.
- **What the set pays for.** The *board with a rim* affords a push along the normal to the rim
  then a slide in the plane ([`space.md`](space.md) · Slot 3; stage 1 · camera families).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 3. Proof:
  [`evidence.md`](evidence.md) · Slot 3. Rig:
  [`stage1/design/camera.md`](../../stage1/design/camera.md) · *The rig*. Decided by `C60`,
  `C63`, `C67`; bound by `K19`, `K20`, `K26`; reasons: [`rationale.md`](rationale.md) · C60,
  C63, C67, K19, K20, K26.
