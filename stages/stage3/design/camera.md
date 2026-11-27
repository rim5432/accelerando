# Stage 3 · Camera

The camera on this act's two stations. The grammar of shot sizes, angles, heights, lenses,
moves and their bands is stage 1's, cited not restated
([`stage1/design/camera.md`](../../stage1/design/camera.md)); the measured rows they rest on
are this stage's [`evidence.md`](evidence.md), and the set each move serves is
[`space.md`](space.md). Both slots are *designed*: each row's `camera` field in
[`film/timing.js`](../../../film/timing.js) carries its beat states and park aim as the table's
tokens, posed by the rig and measured off it.

Read by [`plan.md`](plan.md) · T1.1 (the head probe), T2.2 (Slot 4), T3.2 (Slot 5). Admitted as
a page by [`choices.md`](choices.md) · C7; the path-curve blocks admitted by C13, C14's two paths
posed and measured; each slot's move paired by C9, C12, C19 (Slot 4), C10 (Slot 5); bound by
[`constraints.md`](constraints.md) · K5, K14, K15, K17, K20, K21; the reasons are
[`rationale.md`](rationale.md) · C7, C9, C10, C13, C14, C19, K14, K15, K17, K20, K21.

## Slot 4 · AlexNet, 2012 · designed — T2.2 · C9, C12, C19, K14, K15

- **Shot size.** Medium on the assembly — the print, its copies, the readout; its extent on
  screen is [`space.md`](space.md) · Slot 4.
- **Angle.** Level, facing the assembly's plane; no high or low angle. The reference reads as
  a frontal hold on the photo with the head on the cat's eye (`readings.md` § 4;
  `scenes.md` row 4; [`choices.md`](choices.md) · C19).
- **Height.** The park aims x 0, y +110 px below the station stand (**designed**, the row's
  `camera.aim` token, carried through the storyboard camera line and the generator; K17, K20).
  Measured off the rig at the hold (f330): the park — the kitten's left eye — at screen
  (540, 1,202.2) px, the photograph from 888 to 1,649 px down the film; at the lift's end (f371)
  the long bar's top comes to rest 869 px down the film, below the subtitle band's 680 px bottom — the
  60 px clearance K17 keeps over the HUD. The lift rises 3.55 world units, 639 px
  ([`film/systems/camera.js`](../../../film/systems/camera.js) · `LIFT_UP`;
  [`choices.md`](choices.md) · C19).
- **Lens · distance.** The station stand; first numbers are the open's camera task to settle,
  within the grammar's band (`constraints.md` · K5, K11).
- **Path and states.**
  - **Arrival** (reference f309, 10.300 s): the photo comes in out of focus and pulls in over
    the arrival pulse; our change lands the device at arrive 320, focusEnd 328
    (`film/timing.js`, slot 4 `change`), and the print's screen settles into the photograph
    over the five frames after the pulse.
  - **Lift** (reference f312–354, 10.400–11.800 s): the camera rises 639 px while the column
    sinks 1,147 px of its own motion over 36 frames from f330, so the photograph leaves below
    and each copy rises out of the top of the one below — born 21, 27, 33 and 39 frames after
    the arrival, the readout at 44, its bars growing from 46 ([`choices.md`](choices.md) · C19).
  - **Leave** (reference f355–357, 11.833–11.900 s): the lift's counter-state at the node's end
    — the path turns back and the column leaves upward in the vertical rain, the top first and
    each part a frame behind the one above, carried out under
    the gap's leave grammar (stage 1 · Camera, Warp between stations). It is not a ninth move.
- **Speed.** Reference content travel and leave are the [`evidence.md`](evidence.md) ledger row's
  evidence only, with frame ranges and inlier counts; our lift/leave speeds are the measured rows in
  *The path curve* below (820.8 / 1,063.8 px/s), inside the K11 lift/drop band. The reference's
  measured speed is not a number we carry.
- **Zoom.** Reference lift zoom is ledger evidence; ours is ×1.00 on both beats, the table's token,
  measured ×1.00 → ×1.00 in the beat states below
  (`reference/08_notes/camera.md` § 2 row 3).
- **Roll.** Reference lift roll, recorded in the ledger row as evidence only; this slot takes no
  named roll (`frame.md` · Motion look, Roll). The one dive roll belongs to slot 5.
- **Focus.** Arrival out of focus, pulled in by focusEnd; the hold is crisp; the depth blur
  bands by depth, near soft and far sharp (`frame.md` · Motion look, Depth blur).
- **Motion blur.** Shutter tier by how far the world slides in a frame; the stars and the
  head's glow take the smear at every move, the HUD never (`frame.md` · Motion look, Shutter).
  Which tier each move takes is owed to the camera/post task at the open
  (`stage2/design/choices.md` · C31, C33).
- **Anchors.** The HUD's three fields keep their bands fixed through the move
  (`hud.csv` f345: year 93–121, title 132–170, subtitle 174–199). The head parks on a point
  of the device and re-aims between nodes (`head_runs.csv` stretch 6).
- **Occlusions.** The readout sits above the copies in frame; the head sits on the print,
  at the eye.
- **Transition out.** The leave counter-state carries the column upward; the rain streams
  vertically and hands off to slot 5's drop (`STORYBOARD.md` · Frame 4, joins).
- **Why this move.** The station stands one part above another — the print, its copies, the
  readout — and parts stacked one above another are separated only by vertical travel
  ([`space.md`](space.md) · Slot 4; stage 1 · Space, Volume). The lift rides that height: the
  column passing down through the frame raises each copy out of the photograph below it, the
  layers read as drawn out of the picture itself, and the readout settles at the top; the set
  performs *classify* as the bars settle. The leave counter-state at the end releases the column
  to the next station. The move follows the station's affordance; it does not decorate it.

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station
  frame at the head's point, its up `along` rotated by the roll (the rig:
  [`stage1/design/camera.md`](../../stage1/design/camera.md) · *The rig, and the camera's own
  path*).
- **Station.** P(s = 0.8078) = (129.251, 23.912, 0); the tangent at 60.9°, roll −4.77°
  (computed). The slot's track runs s 0.6124 → 0.8078.
- **Poses** (computed from the rig; the module's current stand-in framing — see *Measured,
  computed, designed*):
  - start f304 (dash): position (96.013, 3.635, 6.909), target (97.665, 2.287, 0), up
    (0.301, 0.953, 0), zoom 2.13, d 7.230 u.
  - arrival f320 (the pulse): position (127.927, 25.650, 6.689), target (129.776, 24.731, 0), up
    (0.083, 0.997, 0), zoom 2.2, d 7.000 u.
  - stand f336 (lift from): position (125.298, 27.289, 14.716), target (129.364, 25.266, 0), up
    (0.083, 0.997, 0), zoom 1.0, d 15.401 u.
  - lift to f371: position (125.593, 30.827, 14.716), target (129.659, 28.804, 0); leave to
    f399: the stand's pose again.
- **Beat states** (measured off the rig over f336–399; stand geometry this module's, the frame
  ranges the table's; checked against K5, K11, K15):
  - **Lift** f336–371: zoom ×1.00 → ×1.00; rise 3.55 u = 639 px; peak vertical 4.563 u/s =
    820.8 px/s at f354; 0 %/s; no roll (measured).
  - **Leave** f372–399: zoom ×1.00; return 3.55 u = 639 px; peak vertical 5.914 u/s =
    1,063.8 px/s at f386; 0 %/s; no roll (measured).
- **Rule.** position = target + view/zoom: a dolly along the station's ray; the aim's offset held
  in screen pixels; the track follows the head along the curve through the dash law; the draw-back
  eases cubic-out and the push smoothstep (rig, stage 1 `camera.md` · *The easing, and where it
  breaks*).
- **d(t), v(t), a(t).** d = 15.4008/zoom: 7.230 u at the start zoom 2.13, 7.000 u at the arrival
  crash zoom 2.2, 15.401 u at the hold zoom 1.0. Into the arrival v 218.7 u/s; the recoil's first
  step is 30.8 u/s, so the crash stops the camera at 5,636 u/s² (computed at the module as it
  stands): the track term is the curve's tangent times ṡ, the dolly term the zoom change along
  the ray. v and a are zero in the hold before the lift, where the path is a point.
- **Curvature.** κ_c(s = 0.808) = 0.0155 u⁻¹, a 64-unit radius — the film's highest curvature,
  AlexNet's station. The camera's own path adds the dolly term, so κ at the arrival reads 0.900
  (computed), zero in the hold. The lift climbs through this steepest bend: the station sits where
  the curve turns most, which is why this path bends where slot 5's is nearly straight.
- **Length.** The dash 98.79 u over f304–319, the recoil 8.60 u, the lift's rise 3.55 u and
  the leave's return 3.55 u: 114.50 u over the 96-frame window, ≈ 35.8 u/s (computed).
- **Screen.** 180 px/unit at the station's depth at the hold (zoom 1); the arrival crash reads at
  395.8 px/unit (zoom 2.2, the rig's base). Parallax: a point 6 u behind the station reads at 0.72 of the
  station's scale at zoom 1 (computed 130.3 px/unit). The zoom %/s and roll °/s are the screen
  column's, quoted in [`evidence.md`](evidence.md) · Slot 4; this block carries world geometry
  only.
- **Smooth / broken.** Smooth through the dash; the derivative breaks at f307 (the dash starts)
  and f321 (the crash stops it and the recoil begins) — position continuous, speed not; the
  recoil, the lift and the leave ease in and out of rest. These are the module's phase frames,
  computed, not design values.
- **Measured, computed, designed.** The reference side is screen only
  ([`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv) f312–354, ok 32/43;
  [`evidence.md`](evidence.md) · Slot 4): a 3-D reference path is not recoverable. The poses, d,
  κ_c, arc and parallax above are computed from the rig. The lift and leave are **designed**: their
  frame ranges and the ×1.00 zoom are the table's camera tokens (`timing.js` s04 `camera.beats`), the
  rig's stand geometry is this module's, and the per-beat speeds and roll above are **measured**
  off that rig. The two-beat path is now posed by the rig's `beatPose`/`poseAt` and measured off it;
  what remains this module's is the stage-1 stand geometry (station stand, dolly law, lean) — not an
  unposed path. C14's slot 4 pose debt is paid; no path debt is open (K21). The park aim x 0,
  y +110 px is a **designed** table token (`camera.aim`); its resulting park and the long bar's top
  screen y are **measured** off the rig. The rise, 3.55 u, is **designed** (C19); its speed is
  **measured**.
- **What the set pays for.** The Volume family affords a lift or a drop past the stack: parts
  stacked one above another are separated only by vertical travel, so the path's vertical term
  follows the layers ([`space.md`](space.md) · Slot 4; stage 1 `camera.md` · *What each family's
  path is*).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 4. Proof: [`evidence.md`](evidence.md)
  · Slot 4. Rig: stage 1 `camera.md` · *The rig*. Decided by C9, C12, admitted as a block by C13;
  C14's slot 4 path posed and measured, its rise taken by C19; bound by K14, K15, K17, K20, K21;
  reasons: [`rationale.md`](rationale.md) · C9, C12, C13, C14, C19, K21.

## Slot 5 · AlphaGo, 2016 · designed — T3.2 · C10, K14, K15, K17

- **Shot size.** Two sizes in one node: the board hold is a medium on the whole slab; the skim
  and macro hold are the film's only macro, stones as bodies across the plain
  ([`space.md`](space.md) · Slot 5).
- **Angle.** Oblique, from just above the board, through the hold and push; the dive lowers
  to the stones' level; the skim is a grazing angle on the plane; the macro hold stays at
  stone height; the rise tips away back toward an oblique view.
- **Height.** Low above the rim at the hold, stone level through the skim and macro hold, lifting with
  the rise. The stand park aims x 0, y 0 px (**designed**, the row's `camera.aim` token: the station
  stand itself, no extra re-aim; K17, K20). The low beats carry their own per-beat aim down
  (**designed**, each beat's `aimY` token in screen px below the stand, carried through the
  storyboard camera line and the generator; K17, K20): drop 0, hold 0, push +20, dive +237,
  skim +237, macro +237, rise +237. The station rises into the subtitle band as the camera drops and
  skims; the beat aim keeps the head clear of it. Measured off the rig: hold/push park screen y
  805.6 px, the far rim 927.1 px — 247.1 px below the subtitle band's 680 px bottom. Head-centre
  minima per beat: drop 817.1 @f425, hold 805.6 @f428, push 805.6 @f435, dive 811.3 @f449,
  skim 816.4 @f469, macro 816.1 @f476, rise 816.1 @f478. Over f304–496 the global head-centre
  minimum is **805.6 px @f428** (the hold, which carries no beat aim); the worst glow radius is
  ≈ 65.8 px at zoom 1.30 (56 px station radius × √zoom × light factor), so its top edge lands
  ≈ 750 px, below the subtitle band's 732 px bottom.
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
- **Speed.** Reference means per state, with frame ranges and inlier counts, are the
  [`evidence.md`](evidence.md) ledger row's evidence only; our seven-beat speeds and zoom rates are
  the measured rows in *The path curve* below, checked against the K11 bands.
- **Zoom.** Reference zooms per state are ledger evidence; ours are the table's beat zoom tokens,
  measured in the beat states below (`reference/08_notes/camera.md` § 2 row 4).
- **Roll.** The dive carries the one roll the look names this side of the film; the other beats
  stay roll-free. Reference roll per state is recorded in the ledger row
  (`frame.md` · Motion look, Roll). The dive roll is kept as the named exception.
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

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station
  frame at the head's point, its up `along` rotated by the roll (the rig:
  [`stage1/design/camera.md`](../../stage1/design/camera.md) · *The rig, and the camera's own
  path*).
- **Station.** P(s = 0.8599) = (137.590, 44.694, 0); the tangent at 73.4°, roll −1.64°
  (computed). The slot's track runs s 0.8078 → 0.8599.
- **Poses** (computed from the rig; the module's current stand-in framing — see *Measured,
  computed, designed*):
  - start f400 (dash): position (125.247, 26.680, 14.716), target (129.313, 24.657, 0), up
    (0.083, 0.997, 0), zoom 1.0, d 15.401 u.
  - arrival f416 (hold): position (136.165, 46.079, 6.689), target (138.061, 45.262, 0), up
    (0.029, 1.000, 0), zoom 2.2, d 7.000 u.
  - hold f448 · end f495: position (133.441, 47.238, 14.716), target (137.611, 45.441, 0), up
    (0.029, 1.000, 0), zoom 1.0, d 15.401 u.
- **Beat states** (measured off the rig over f417–495; stand geometry this module's, the frame
  ranges, zoom/roll and per-beat aimY tokens the table's; checked against K5, K11, K15):
  - **Drop** f417–426: aimY 0; zoom ×1.00; peak vertical 9.072 u/s = 1,631.9 px/s; 0 %/s; no roll
    (measured).
  - **Hold** f427–434: aimY 0; still, 1.6 px/s; zoom ×1.00 (measured).
  - **Push** f435–448: aimY +20 px; zoom ×1.00 → ×1.049; 16.9 %/s; vertical 75.2 px/s; no roll
    (measured).
  - **Dive** f449–454: aimY +237 px; zoom ×1.05 → ×1.25 (×1.229 at the last inside frame);
    158.51 %/s; vertical 1,679.6 px/s; the one roll: max 1.6°, peak 24 °/s, 4 nonzero frames, on
    the dive only (measured).
  - **Skim** f455–470: aimY +237 px; zoom ×1.25 → ×1.299; 11.77 %/s; vertical 52.8 px/s; no roll
    (measured).
  - **Macro hold** f471–477: aimY +237 px; zoom ×1.30; still, 0.3 px/s; 0 %/s; no roll (measured).
  - **Rise** f478–495: aimY +237 px; zoom ×1.30 → ×1.00; 68.81 %/s contraction; vertical
    1,716.5 px/s; no roll (measured). The aim is a static per-beat offset: it moves the park point
    down the screen but no frame-to-frame speed, so the K11 bands above are unchanged by it.
- **Rule.** position = target + view/zoom: a dolly along the station's ray; the aim's offset held
  in screen pixels; the track follows the head along the curve through the dash law; the draw-back
  eases cubic-out and the push smoothstep (rig, stage 1 `camera.md` · *The easing, and where it
  breaks*).
- **d(t), v(t), a(t).** d = 15.4008/zoom: 15.401 u at the start and hold zoom 1.0, 7.000 u at the
  arrival crash zoom 2.2; the dolly nets 0 u across the slot, the crash dollied out and back by
  the hold. At the arrival v 52.0 u/s, a 12,995.1 u/s² (computed at the module as it stands):
  the track term the curve's tangent times ṡ, the dolly term the zoom change along the ray. v and
  a are zero in the hold.
- **Curvature.** κ_c(s = 0.860) = 0.0059 u⁻¹, a 170-unit radius; the board sits just past the
  film's steepest bend, so the track here is nearly straight. The camera's own path adds the
  dolly term, so κ at the arrival reads 1.529 (computed), zero in the hold.
- **Length.** Track arc 22.4 u plus the dolly 0 u = 22.4 u over the 96-frame window,
  ≈ 7.0 u/s (computed).
- **Screen.** 180 px/unit at the station's depth at the hold (zoom 1); the arrival crash reads at
  395.8 px/unit (zoom 2.2, the rig's base). Parallax: a point 6 u behind the station reads at 0.72 of the
  station's scale at zoom 1 (computed 130.3 px/unit). The zoom %/s and roll °/s are the screen
  column's, quoted in [`evidence.md`](evidence.md) · Slot 5; this block carries world geometry
  only.
- **Smooth / broken.** Smooth through the dash; the derivative breaks at f402 (the gap's start),
  f416 (the arrival pulse), f422, f427 and f432 (the breath and the push's end) — position
  continuous, speed not. These are the module's phase frames, computed, not design values.
- **Measured, computed, designed.** The reference side is screen only — drop f357–378 ok 4/22,
  dive f402–407 ok 6/6, skim f408–431 ok 3/24, macro hold f432–441 ok 10/10
  ([`evidence.md`](evidence.md) · Slot 5): a 3-D reference path is not recoverable. The poses, d,
  κ_c, arc and parallax above are computed from the rig. The seven-beat path — drop, hold, slow
  push, dive with the one named roll, skim, macro hold, rise — is **designed**: its frame ranges,
  zoom tokens, the −24 °/s roll and the per-beat aimY offsets are the table's (`timing.js` s05
  `camera.beats`), the rig's stand geometry is this module's, and the per-beat speeds, zoom ranges,
  roll and head-centre minima above are **measured** off that rig. The seven-beat path is now posed
  by the rig's `beatPose`/`poseAt` and measured off it; what remains this module's is the stage-1
  stand geometry (station stand, dolly law, lean) — not an unposed path. C14's slot 5 pose debt is
  paid; no path debt is open (K21). The stand park aim x 0, y 0 px and the beat aimY rows are
  **designed** table tokens (`camera.aim`, `beats[].aimY`); their resulting park, rim and head screen
  y are **measured** off the rig.
- **What the set pays for.** A board with a rim affords a push along the normal to the rim, then a
  slide in the plane; the pieces give the macro scale, so the low skim reads the stones as bodies
  ([`space.md`](space.md) · Slot 5; stage 1 `camera.md` · *What each family's path is*).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 5. Proof: [`evidence.md`](evidence.md)
  · Slot 5. Rig: stage 1 `camera.md` · *The rig*. Decided by C10, admitted as a block by C13; C14's
  slot 5 path posed and measured; bound by K6, K14, K15, K17, K20, K21; reasons:
  [`rationale.md`](rationale.md) · C10, C13, C14, K21.
