# Stage 2 · Camera

The camera on this act's two stations. The grammar of shot sizes, angles, heights, lenses,
moves and their bands is stage 1's, cited not restated
([`stage1/design/camera.md`](../../stage1/design/camera.md)); the measured rows they rest on
are this stage's [`evidence.md`](evidence.md), and the set each move serves is
[`space.md`](space.md). A slot whose ledger row is incomplete admits no camera choice; both
slots' ledger rows are complete, and the `camera` field of each slot in
[`film/timing.js`](../../../film/timing.js) carries our numbers.

## Slot 2 · Perceptron, 1958 · camera designed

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
  - **Draw-back** (f128–133, 4.267–4.433 s, `change.focusEnd`): six frames back to the
    station framing; the station's own overshoot settles (`choices.md` · C35).
  - **Hold** (f133–223, 4.433–7.433 s): the close-up attends to the operation; the
    rings fire, the line swings, the wave answers, all under a held framing.
  - **Leave** (f224, 7.467 s): the head dashes on; the camera follows and the slab is
    left behind on the line.
- **Speed.** The ride runs with the head; reference head velocity in the gap is evidence
  only, not a number we carry (`head_runs.csv` stretch 1, f188–194;
  [`evidence.md`](evidence.md)). The hold's own travel is a slow creep, not a glide.
- **Zoom.** Close-up at ×2 for the hold; the creep is −1 %/s through the hold
  (`timing.js` s02 `camera.creep: -1`; `choices.md` · C27). No second push inside the
  node: one approach is the grammar's rule for a station this size
  (stage 1 · The moves, rule 8).
- **Roll.** No named roll this slot. The reference settle carries +3 °/s inside the glide
  band; ours names none (`frame.md` · Motion look, Roll).
- **Focus.** Arrival out of focus, pulled in by `focusEnd` f133; the hold is crisp on the
  line and the clusters. Depth blur bands by depth: rings on the plane stay sharp, the
  star void behind softens first (`frame.md` · Motion look, Depth blur).
- **Motion blur.** Ride and crash take the faster shutter tiers; the hold is crisp; tier
  per move is owed to the camera/post task at the open (`choices.md` · C31, C33). The
  stars and the head's glow take the smear; the HUD never (`frame.md` · Motion look,
  Shutter).
- **Anchors.** The HUD's three fields keep their bands fixed through the move
  (`hud.csv` f144: year x 198–282, title y 132–171, subtitle y 174–199). The head parks
  on the middle of the slab's lower edge, clear of the rings; it re-aims between nodes,
  not on the station (`head_runs.csv` stretch 1, parked f159–187; `choices.md` · C34).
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

## Slot 3 · Deep Blue, 1997 · camera placed on the push-slide, arrival and stand designed

- **Shot size.** An oblique medium on the whole board at the station stand; the push
  brings the near rank and the chosen square closer, the near edge cropping the lower
  frame (`space.md` · Slot 3; `timing.js` s03 `camera.push: 1.42`).
- **Angle.** Oblique, from just above the board, a referee at the table; the stand reads
  about 20° above the plane (`choices.md` · C49). The reference sits at pawn height; ours
  stands above the board once the crash is over.
- **Height.** Above the far rim through the hold; the head's park is in clear sky beyond
  the rim, not over a square.
- **Lens · distance.** The station stand; the push to ×1.42 is the film's largest approach
  inside a history node, the scale's first step up from slot 2 (`choices.md` · C29;
  stage 1 · Shot sizes).
- **Path and states.** States stand on `timing.js` s03 `change`; reference boundaries are
  evidence in [`evidence.md`](evidence.md):
  - **Ride** (f224–239, 7.467–7.967 s): the head dashes from slot 2's slab; the camera
    follows the head, the board waiting at its station.
  - **Crash** (f240, 8.000 s, `change.arrive`): onto the board; the station catches the
    impact and the ring blooms on the chosen square.
  - **Draw-back** (f240–245, 8.000–8.167 s, `change.focusEnd`): five frames back to the
    station framing (`choices.md` · C35).
  - **Push and slide** (f245–303, 8.167–10.100 s): the push commits to the board, then
    the slide carries the view along the rank; the head is carried right and up with the
    content (`choices.md` · C50).
  - **Leave** (f304, 10.133 s): the head dashes on; the board is left behind on the
    line.
- **Speed.** The ride runs with the head; reference push-slide mean travel +72, −41 px/s
  is evidence only (`camera.md` § 2 row 2; [`evidence.md`](evidence.md)). The slide's
  carried head moves right and up with the board's content, not ahead of it.
- **Zoom.** Push to ×1.42 (`timing.js` s03 `camera.push: 1.42`); the reference compound
  zoom lands at the same factor (`evidence.md` · cumulative ×1.41). No pull-back inside
  the node after the push.
- **Roll.** No named roll this slot. The reference push-slide carries −2 °/s inside the
  glide band; ours names none, and the dive/skim pair belongs to slot 5
  (`frame.md` · Motion look, Roll; stage 1 · The moves, rule 5).
- **Focus.** Arrival out of focus, pulled in by `focusEnd` f245; the hold is crisp on the
  board and the ring. Near tokens soften first under the depth blur; the far rank stays
  sharp (`frame.md` · Motion look, Depth blur).
- **Motion blur.** Ride and crash take the faster tiers; the push-slide and hold stay
  crisp; tier per move owed to the camera/post task at the open (`choices.md` · C31, C33).
  The board's leave takes the heavy blur as it tips away.
- **Anchors.** The HUD's three fields keep their bands fixed (`hud.csv` f279: year x
  198–282, title y 132–171, subtitle y 185–199). The head parks in clear sky above the
  far rim, a little right of centre, then rides with the content right and up
  (`head_runs.csv` stretch 3: parked f229–238 at 149–151, 359; carried f239–293 to
  433,257; `choices.md` · C48).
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
