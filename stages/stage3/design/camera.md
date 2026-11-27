# Stage 3 · Camera

The camera on this act's two stations. The grammar of shot sizes, angles, heights, lenses,
moves and their bands is stage 1's, cited not restated
([`stage1/design/camera.md`](../../stage1/design/camera.md)); the measured rows they rest on
are this stage's [`evidence.md`](evidence.md), and the set each move serves is
[`space.md`](space.md). A slot whose ledger row is incomplete admits no camera choice; both
slots are *designed* — the `camera` field of each row in [`film/timing.js`](../../../film/timing.js)
is null, and no camera number is ours yet.

## Slot 4 · AlexNet, 2012 · designed

- **Shot size.** Medium on the assembly — photo, cube stacks, bars; its extent on screen is
  [`space.md`](space.md) · Slot 4.
- **Angle.** Level, facing the assembly's plane; no high or low angle. The reference reads as
  a frontal hold on the photo with the head waiting below (`readings.md` § 4;
  `scenes.md` row 4).
- **Height.** At the station's mid-height, on the photo plane.
- **Lens · distance.** The station stand; first numbers are the open's camera task to settle,
  within the grammar's band (`constraints.md` · K5, K11).
- **Path and states.**
  - **Arrival** (reference f309, 10.300 s): the photo comes in out of focus and pulls in over
    the arrival pulse; our change lands the device at arrive 320, focusEnd 325
    (`film/timing.js`, slot 4 `change`).
  - **Lift** (reference f312–354, 10.400–11.800 s): the camera rises with the assembly, the
    cube layers stacking above the photo through the hold.
  - **Reverse** (reference f355–357, 11.833–11.900 s): at the node's end the path reverses
    and the assembly leaves upward in the vertical rain.
- **Speed.** Measured on the reference, evidence only: the lift's content travel and the reverse
  read in the [`evidence.md`](evidence.md) ledger row, with their frame ranges and inlier counts.
  Our speed is the camera task's to settle; the reference's measured speed is not a number we
  carry.
- **Zoom.** Reference lift zoom recorded in the ledger row; ours not set
  (`reference/08_notes/camera.md` § 2 row 3).
- **Roll.** Reference lift roll inside the glide band, recorded in the ledger row; this slot
  takes no named roll (`frame.md` · Motion look, Roll). The one dive roll belongs to slot 5.
- **Focus.** Arrival out of focus, pulled in by focusEnd; the hold is crisp; the depth blur
  bands by depth, near soft and far sharp (`frame.md` · Motion look, Depth blur).
- **Motion blur.** Shutter tier by how far the world slides in a frame; the stars and the
  head's glow take the smear at every move, the HUD never (`frame.md` · Motion look, Shutter).
  Which tier each move takes is owed to the camera/post task at the open
  (`stage2/design/choices.md` · C31, C33).
- **Anchors.** The HUD's three fields keep their bands fixed through the move
  (`hud.csv` f345: year 93–121, title 132–170, subtitle 174–199). The head parks on a point
  of the device and re-aims between nodes (`head_runs.csv` stretch 6).
- **Occlusions.** The bars sit above the cube stacks in frame; the head stays clear of the
  cubes.
- **Transition out.** The reverse carries the assembly upward; the rain streams vertically
  and hands off to slot 5's drop (`STORYBOARD.md` · Frame 4, joins).
- **Why this move.** The device classifies: the lift lets the features rise out of the photo
  and stack over the image, so the bars above read as the answer; the reverse at the end
  releases the assembly to the next station. The move follows the station's affordance — the
  three stacked planes in [`space.md`](space.md) · Slot 4 — it does not decorate it.

## Slot 5 · AlphaGo, 2016 · designed

- **Shot size.** Two sizes in one node: the board hold is a medium on the whole slab; the skim
  and macro hold are the film's only macro, stones as bodies across the plain
  ([`space.md`](space.md) · Slot 5).
- **Angle.** Oblique, from just above the board, through the hold and push; the dive lowers
  to the stones' level; the skim is a grazing angle on the plane; the macro hold stays at
  stone height; the rise tips away back toward an oblique view.
- **Height.** Low above the rim at the hold, stone level through the skim and macro hold,
  lifting with the rise.
- **Lens · distance.** The macro stand at the skim; first numbers are the open's camera task
  to settle (`constraints.md` · K5, K11).
- **Path and states.** Measured on the reference, state boundaries in frames; the measured row
  and inlier counts are the [`evidence.md`](evidence.md) ledger (`reference/08_notes/camera.md`
  § 2 row 4; `camera.csv`):
  - **Drop** (f357–378, 11.900–12.600 s): the board comes in, camera dropping toward it;
    the fit is sparse.
  - **Hold** (f379–392, 12.633–13.067 s): still on the whole board.
  - **Slow push** (f393–401, 13.100–13.367 s): a gentle push toward the board.
  - **Dive** (f402–407, 13.400–13.567 s): down onto the surface, the one named dive roll.
  - **Skim** (f408–431, 13.600–14.367 s): low travel across the stones, near band soft, far
    band sharp; the macro plain.
  - **Hold** (f432–441, 14.400–14.700 s): settled on the ring at the chosen stone.
  - **Rise** (f442–480, 14.733–16.000 s): the board drops below the frame as the camera
    lifts, against the stars.
- **Speed.** Reference means per state, evidence only, with their frame ranges and inlier
  counts, are in the [`evidence.md`](evidence.md) ledger row and its state-boundary table. Our
  speeds are the camera task's to settle; none is carried as ours.
- **Zoom.** Reference zooms per state recorded in the ledger row; ours not set
  (`reference/08_notes/camera.md` § 2 row 4).
- **Roll.** The dive carries the one roll the look names this side of the film; the other beats
  stay roll-free or inside the glide band. Reference roll per state is recorded in the ledger
  row (`frame.md` · Motion look, Roll). The dive roll is kept as the named exception.
- **Focus.** Board in focus through the hold and push; the dive carries the motion; the skim
  reads through the banded depth blur — near stones soften first, the far band never; the
  macro hold on the ring is crisp (`frame.md` · Motion look, Depth blur).
- **Motion blur.** Dive and skim take the faster shutter tiers, the hold crisp; tier per move
  owed to the camera/post task at the open (`stage2/design/choices.md` · C31, C33).
- **Anchors.** The HUD's three fields keep their bands fixed (`hud.csv` f438: year 93–128,
  title 132–172, subtitle 185–199). The head parks clear above the far rim at the board hold,
  rides to the right edge for the macro hold, and leaves with the rise
  (`head_runs.csv` stretch 7).
- **Occlusions.** Near stones soften and leave the lower frame at the skim; the rim and slab
  edge are out of frame at the macro.
- **Transition out.** The rise lifts the camera as the board drops below; the rain leaves
  upward, leaning with the motion, and hands off to slot 6's near-hold
  (`STORYBOARD.md` · Frame 5, joins).
- **Why this move.** A board seen from above is a map, not a game
  (`STORYBOARD.md` · Frame 5 note). The hold keeps the map readable; the dive takes the
  camera onto the surface; the skim turns the stones into bodies; the macro hold on the ring
  names the staged move; the rise gives slot 6 its upward handoff. The sequence follows the
  station's affordance in [`space.md`](space.md) · Slot 5 — oblique whole board, then stone
  level, then lift away.
