# Slot 3 · Camera — Deep Blue, 1997

> The camera for slot 3. Anchor: [`README.md`](README.md) idx 3. Set: [`space.md`](space.md).
> The measured row is [`evidence.md`](evidence.md); the numbers are [`numbers.csv`](numbers.csv).

**Plan task.** [`plan.md`](../../../../stages/stage2/design/plan.md) · T6.2, T12.2.

- **Shot size.** An oblique medium on the whole board at the station stand; the push
  brings the near rank and the chosen square closer, and the dolly that follows it takes
  the play from medium to near, the near edge and the far rim both leaving the frame
  (`space.md` · Slot 3; `timing.js` s03 `camera.push: 1.42`).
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
  - **Push into the play** (f256–303, 8.467–10.100 s): one named move in two beats. The push
    commits to the board over its first eight frames and lands at f264 (×1.42); from f264
    the same move keeps magnifying — the beat's own `zoom` 0.5 carries the hold from ×1.42
    to ×2.13 over thirty frames — while the aim slides onto the squares the moves land on:
    115 px across the frame and 172 px down it, so the near rank leaves the bottom, the
    far rim keeps a band of sky above it and the HUD stays on sky. The picture is a dolly
    into the play, not a truck past it: the two rings and the pieces between them are the
    only thing growing, and the squares outside them leave the frame (`choices.md` · C50,
    C68, C84). It settles at f294, nine frames before the leave.
  - **Leave** (f304, 10.133 s): the head dashes on; the board is left behind on the
    line.
- **Speed.** The ride runs with the head; the reference push-slide mean travel +72, −41 px/s
  is evidence only ([`evidence.md`](evidence.md) · Slot 3). The glide's own travel is 115 px
  right and 172 px down over thirty frames — 11 % of the frame's width and 9 % of its
  height — against a magnification that grows by half again in the same frames: the
  squares grow faster than the aim moves, so the second beat reads as a push and not as a
  pan, and the head, off the board above its far rim, rises in the frame as the dolly
  magnifies about the station (`choices.md` · C71, C84).
- **Zoom.** The dash ends at ×2.2 (`Z_CRASH`), the bend `C69` as at slot 2
  (`choices.md` · C68). The push goes to ×1.42 (`timing.js` s03 `camera.push: 1.42`) — the
  reference's own measured ceiling, the recorded bend `C65` under `stage1/C67`, reachable
  because the bend is on a row. No pull-back inside the node after the push; the glide's
  own magnification takes the hold from ×1.42 to ×2.13 (`GLIDE.s03.zoom` 0.5), which is
  past that ceiling and lands on the crash's own ×2.2 — the ceiling is this hold's entry
  scale, not its end, because from f264 the subject is the two squares the moves land on
  and a board kept at ×1.56 holds half of itself in frame at a scale where a piece is a
  token ([`choices.md`](../../../../stages/stage2/design/choices.md) · C84).
- **Roll.** No named roll this slot. The reference push-slide carries −2 °/s inside the
  glide band ([`evidence.md`](evidence.md) · Slot 3); ours names none, and the dive/skim
  pair belongs to slot 5
  (`frame.md` · Motion look, Roll; stage 1 · The moves, rule 5).
- **Focus.** No focus pull: the arrival is in focus and the draw-back is the camera's own
  recoil (`choices.md` · C35, T9.3). The table's `focusEnd` f248 is the fifth step's mark;
  the push here is the hold's own travel from the breath's end, not the step's length
  (`choices.md` · C68). The hold is crisp on the board and the ring, and
  it wears the look's depth blur (`choices.md` · C106): sharp from f5 back and over a piece in the
  air, the near ranks softening first, by 12 px. The blur opens over the draw-back, so nothing
  arrives out of focus (`frame.md` · Motion look, Depth blur).
- **Motion blur.** Ride and crash take the faster tiers; the push, the dolly and the hold stay
  crisp; tier per move owed to the camera/post task at the open (`choices.md` · C31, C33).
  The board's leave takes the heavy blur as it tips away.
- **Anchors.** The HUD's three fields keep their bands fixed (`hud.csv` f279: year x
  198–282, title y 132–171, subtitle y 185–199). The head parks in clear sky above the
  far rim, a little right of centre, and rises in the frame as the dolly magnifies about
  the station while the play settles below the HUD's sky (`choices.md` · C48, C84).
- **Occlusions.** Near tokens read large and leave the lower frame through the dolly; the
  far rim keeps a band of sky above it, so the HUD never sits on board. The head stays
  clear above the board, never over a token.
- **Transition out.** The board tips away up-right under heavy blur; the head sweeps
  down-left out the bottom, handing the next slot its dash
  (`STORYBOARD.md` · Frame 3, joins; `reference/08_notes/camera.md` § 3, 9.7–10.3).
- **Why this move.** The station is a board with a rim ([`space.md`](space.md) · Slot 3):
  the oblique whole board reads as a map, and the game is the three plies it plays. A
  truck along the rank moves the board but leaves the play the same size throughout, which
  is what the second build's note named — the still squares were the subject and the
  pieces were not ([`choices.md`](../../../../stages/stage2/design/choices.md) · C84). So the second beat keeps pushing: the
  camera takes the two squares the moves land on from medium to near, and the rim leaving
  the frame is what says it has gone in rather than along. The dive is still slot 5's; this
  slot stays above the table, and the crash, the draw-back and the 20° stand are ours.

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station
  frame at the head's point, its up `along` rotated by the roll (the rig,
  [`stage1/design/camera.md`](../../../../stages/stage1/design/camera.md) · *The rig, and the camera's own
  path*). This is the camera's trajectory P(t), not the clock curve
  (`reference/07_timeline/axis.md`) and not the narrative arc.
- **Station.** P(s = 0.6124) = (97.98, 2.29, 0) [`computed`]; the roll is −17.55° at this
  station. Across the rig the roll runs −19.98° at the first change to +1.72° at s = 1.
- **Poses** [`computed` from the rig; the frame marks are computed at the module as it stands]:
  - start (f224, dash): position (15.165, 2.188, 7.560), target (16.908, 0.637, 0),
    up (0.342, 0.940, 0), zoom 1.947, d 7.91 u.
  - arrival (f240): position (96.990, 4.012, 6.689), target (98.589, 2.707, 0),
    up (0.302, 0.954, 0), zoom 2.2, d 7.00 u.
  - hold (f264, the push landed): zoom 1.42, d = 15.4008/1.42 = 10.85 u; position
    (95.662, 4.814, 10.363), target (98.139, 2.792, 0).
  - end (f303): zoom 2.13, d = 15.4008/2.13 = 7.23 u; position (96.013, 3.635, 6.909),
    target (97.665, 2.287, 0).
- **Rule.** position = target + view/zoom: a dolly along the station's ray; the aim's offset is
  held in screen pixels; the track follows the head along the curve through the dash law; the
  push is smoothstep, the dolly's growth linear, the aim's lead smoothstep (rig easing).
- **d(t), v(t), a(t).** d = 15.4008/zoom: 7.91 u at the start, 7.00 u at the crash, 10.85 u
  at the hold, 7.23 u at the end [`computed`]. v and a split into the track (the curve's tangent times
  ṡ) and the dolly; no speed in the hold. Crash v 127.14 u/s, a 21,217.3 u/s²
  [`computed at the module as it stands`].
- **Curvature.** κ_c(s = 0.6124) = 0.0123 u⁻¹ (an 81-unit radius) [`computed`]; the dolly
  term −V·zoom′/zoom² adds to the track curvature; κ = 0 in the hold. Crash κ 0.312
  [`computed at the module as it stands`].
- **Length.** Track arc 81.4 u plus dolly 8.4 u = 89.8 u over the slot [`computed`]. The
  dolly term, not the track, does the work after the crash: the board's normal brings the
  two squares the moves land on closer, the aim only settles them under the HUD's sky.
- **Screen.** 255 px/unit at the hold (179.9·1.42); 383 px/unit at the glide's end
  (179.9·2.13); the crash reads 395.8 px/unit (179.9 · 2.2); a point 6 u
  behind the station is at ≈0.64 of the station's scale at the hold and ≈0.55 at its end
  [`computed`]. The %/s and
  °/s quoted above are the screen column ([`evidence.md`](evidence.md) · Slot 3); this block
  is geometry, not a second speed column.
- **Smooth / broken.** Smooth through the ride and the hold; the derivative breaks at the
  gap's start, the arrival pulse, the draw-back's end and the push's end — position continuous,
  speed not; break frames f226, f240, f246, f251, f256 [`computed at the module as it stands`].
- **Measured, computed, designed.** The reference side is screen only
  (`reference/03_motion/camera.csv` f189–194, ok 4/6; f228–290, ok 63/63: dx +72.2,
  dy −40.8 px/s, zoom +16.4 %/s, roll −2.07 °/s; [`evidence.md`](evidence.md) · Slot 3): a
  3-D reference path is not recoverable and is never claimed. Ours is computed from the rig;
  the oblique stand, crash and draw-back are the designed move, the push into the play is
  placed (`C35`, `C50`, `C84`); the ×1.42 entry and the ×2.13 end are the recorded bend
  `C65` read as the hold's growth, and `C84` carries the reason.
- **What the set pays for.** The *board with a rim* affords a push along the normal into the
  play, and a rim that leaves the frame is the only travel the plane gives without a truck
  ([`space.md`](space.md) · Slot 3; stage 1 · camera families).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 3. Proof:
  [`evidence.md`](evidence.md) · Slot 3. Rig:
  [`stage1/design/camera.md`](../../../../stages/stage1/design/camera.md) · *The rig*. Decided by `C60`,
  `C63`, `C67`, `C84`; bound by `K19`, `K20`, `K26`; reasons: [`rationale.md`](../../../../stages/stage2/design/rationale.md) · R77, R80, R92, R112, R83, R84, R93.
