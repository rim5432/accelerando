# Slot 4 · Camera

> The camera for slot 4. Set: [`space.md`](space.md). Evidence: [`evidence.md`](evidence.md).

## Slot 4 · AlexNet, 2012 · designed — T2.2 · C9, C12, C19, K14, K15

- **Shot size.** Medium on the assembly — the print, its copies, the readout; its extent on
  screen is [`space.md`](space.md) · Slot 4.
- **Angle.** Level, facing the assembly's plane; no high or low angle. The reference reads as
  a frontal hold on the photo with the head on the cat's eye (`readings.md` § 4;
  `scenes.md` row 4; [`choices.md`](../../../../stages/stage3/design/choices.md) · C19).
- **Height.** The park aims x 0, y +110 px below the station stand (**designed**, the row's
  `camera.aim` token, carried through the storyboard camera line and the generator; K17, K20).
  Measured off the rig at the hold (f330): the park — the kitten's left eye — at screen
  (540, 1,202.2) px, the photograph from 888 to 1,649 px down the film; at the lift's end (f371)
  the long bar's top comes to rest 869 px down the film, below the subtitle band's 680 px bottom — the
  60 px clearance K17 keeps over the HUD. The lift rises 3.55 world units, 639 px
  ([`film/systems/camera.js`](../../../../film/systems/camera.js) · `LIFT_UP`;
  [`choices.md`](../../../../stages/stage3/design/choices.md) · C19).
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
    the arrival, the readout at 44, its bars growing from 46 ([`choices.md`](../../../../stages/stage3/design/choices.md) · C19).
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
  [`stage1/design/camera.md`](../../../../stages/stage1/design/camera.md) · *The rig, and the camera's own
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
  ([`reference/03_motion/camera.csv`](../../../03_motion/camera.csv) f312–354, ok 32/43;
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
  9. **The board lies flat, the hold is a still, the low beats are read on the root frames (final**
   **state, 2026-11-28).** The mount keeps the station's across-axis as the plate's near axis and re-bases
   its up on the world's, because the rig's elevation is measured against the world's up while the
   station's own up leans with the curve's crossing (`film/layers/world.html`). The device parks its own
   parts `park` behind the dock and the mount resolves that once. The four combinations were measured and
   only the resolved one puts the board's centre where the reference's f380 has it; dropping the mount's
   subtraction leaves the plate 595 units off (no pixels at all), and converting `park` to px before
   applying it once gives 1,080 {X} 1,244 with the top off-frame. The two applications are the geometry.
   The hold's per-frame slide had two sources, both closed on film. **(a) The knock.** The clock's arrival
   pulse is f416 but the plate cuts in at f411, so a pulse-anchored damped swing spent itself across the
   hold; and because a flat device's parts hang 645 units from its own origin, a five-degree tip about the
   dock threw the plate across the frame (warm-box tops f419{0}422 = 0 / 784 / 521 / none, one fixed row's
   pitch 33 {D} 48 {D} 67 {D} 96 px, about 1.4 a frame). The device now declares its own knock span (entry
   to settle) and a flat device is tipped about the point it names, not about the dock. **(b) The stand
   push and the hold's aim.** The row's generic stand push rides every frame of the row and was sliding the
   target under the hold; it is now frozen at the value it had when the hold beat opened, and the hold's
   aim (+1,060 px) rides the arrival beat, so the hold's frames carry one pose. Measured on the root at
   13.867 / 14.0 / 14.133 s: 976 {X} 929 / 966 {X} 910 / 964 {X} 911 px at tops 632 / 667 / 662 {D} one still,
   and the settled frame is 99 % of the reference's 972 {X} 949 and 22 px high; the mid-row grid pitch is
   48{0}49 px against the reference's 46{0}50. The row: arrive f411{0}415 to {X}1.10 down 0.4 u aim +1,060 px
   elev 76 deg, hold the same, push f424{0}431 to {X}1.13 down 0.5 u, dive f432{0}435 {X}0.87 down 2.2 u roll
   +3.9 deg aim +1,500 px elev 50 deg, skim f436{0}448 {X}0.87 down 2.8 u aim +1,350 px elev 30 deg, macro
   f449{0}459 {X}1.10 aim +290 px elev 27 deg, rise f460{0}477 {X}1.10 up 4.6 u.
   The low beats, on the same stills: dive 14.5 s = 851 × 697 at 1,194–1,890 (near edge at the frame); skim
   14.933 s = 984 × 549 at 1,266–1,814; macro 15.167 s = 1,080 × 572 at 854, and 15.3 s = 1,080 × 597 at 667
   — the reference's 710 falls between them; rise 15.6 s = 1,025 × 525 at 1,395–1,919, nothing left by 15.867.
   What is not closed: **the skim's near edge stops 106 px short of the bottom** (the reference's leaves the
   frame), **the macro still rises about 190 px across its beat** instead of holding one framing, and
   **the segment's mp4 was one render behind the row** — its last completed render wrote 96 frames, 3.2 s,
   1080 × 1920 in 327 s, and the re-render on these tokens died at 04:32:24 on a `video-state.json` temp
   while another session held the project's state file and the volume filled; the root stills above carry
   this row's evidence. A later clean-copy render carried these tokens: 96 frames, 3.2 s, 4.4 MB, in
   `renders/n5-alphago-13.33-16.53.mp4`, sent to the user's chat.
   Two earlier claims are withdrawn. **The probe bboxes are not the acceptance:** `probe-axis`,
   `probe-world` and `flat-probe` read a stale mirror of the film under `work/stage3/s05/sweep/` (zoom
   1.18, elevation 18 deg, tokens the root no longer carries), and `bbox.py --slot 5` counts the sky's
   stars, which reads the plate as full width. **The mount is not changed to a single application**, because
   that measurement is what breaks the hold (above).
   The contact shadow keeps its 12 % footprint with the centre alpha 0.30 {D} 0.16 (and the 0.55 stop
   0.10 {D} 0.06), against the reference's soft contact; the exit moved off the in-plane z (which in the flat
   frame slides the board sideways) onto the local y, the world's down.
