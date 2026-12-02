# Slot 8 · Camera

> The camera for slot 8. Set: [`space.md`](space.md). Evidence: [`evidence.md`](evidence.md).

## Slot 8 · ChatGPT, 2022.11 · designed

- **Owner.** [`plan.md`](../../../../stages/stage4/design/plan.md) · *Staging and camera* · Slot 8;
  [`choices.md`](../../../../stages/stage4/design/choices.md) · C12; [`constraints.md`](../../../../stages/stage4/design/constraints.md) · K13, K14, K16, K17;
  [`rationale.md`](../../../../stages/stage4/design/rationale.md) · R29.
- **Shot size.** Frontal medium on a flat station; the station's extent on screen is
  [`space.md`](space.md) · Slot 8.
- **Angle.** Level, the panel faces the camera; no tilt, no oblique.
- **Height.** At the panel's mid-height, the input field in the lower band.
- **Lens · distance.** One fixed lens, the station stand; the push is the act's one settled
  throw, its distance owed to the node line at open.
- **Path and states.**
  - *Arrive.* Out of slot 7's rain; the panel scales in, the head crossing as a streak to
    the input field.
  - *Hold.* The head free-falls to the caret and parks; the panel holds through a slow push
    while the question types. The hold is the device doing the moving — the glyphs type, the
    camera holds the frame.
  - *Leave.* The panel drops out the bottom with the head; slot 9's dashes rise off its face
    and the tunnel's wall wipes in as it falls.
- **Speed.** Reference, measured in two phases — a still scale-in, then a hold with slow
  push and the panel drop; the phase speeds, ok counts and our recomputation are the ledger
  row ([`evidence.md`](evidence.md) · Slot 8; `camera.md` § 2 row 7). Ours, designed: the
  hold's travel stays under the hold band; the free-fall's speed and the drop's throw are
  owed to the node line at open.
- **Zoom.** The reference's phase zooms, including the compounded push, are recorded in the
  ledger row. Ours: the one settled throw of the act is the push, ×1.07
  ([`timing.js`](../../../../film/timing.js) · s08 `camera.push`), inside the Flat-station push
  band (+2 to +5 %/s) and the ≤ ×1.4 inside-node limit.
- **Roll.** The reference's phase rolls are recorded in the ledger row; ours carries no roll.
  The panel scales in with no tilt (`stage2/C35`; E8's reference tilt-in sharpened, ours does
  not carry it).
- **Focus.** The hold is crisp on the panel and the typed glyphs; the stage 2 drop of the
  focus pull stands. No arrival blur is named for the scale-in.
- **Motion blur.** The free-fall streak takes the faster shutter tier; the hold is crisp; the
  typed glyphs never smear (`K8`). Tier per move is owed to the camera/post task at the open.
  The stars and the head's glow take the smear; the HUD never
  (`frame.md` · Motion look, Shutter).
- **Anchors.** The HUD holds its fixed slots. The head parks as the caret at the input field's
  left end; reference park (83, 616), 21.3–24.1 (`camera.md` § 4 row 7; `head_runs.csv`
  stretch 13: M f623–638 from 256,36 to 85,613, 0.533 s, mean 1,129 px/s, peak 2,770; P
  f639–672 at 83,616; held through f724; M f733–743 drops with the panel to 71,798).
- **Occlusions.** The panel clears the HUD band; the translucent alpha plane lets the void
  read through. The parked head sits clear of the panel's right edge and the send place.
- **Transition out.** The panel falls out the bottom, the head going with it; the next ring
  returns from the left (`camera.md` § 3, 24.4–25.4).
- **Why this move.** A plane has no interior to travel through; a frontal hold plus a slow
  push adds pressure without moving the frame's geometry (stage 1 · Flat station). The
  typing is the hold's motion; a travel would slide the plane past unread.

### The path curve

- **Frame.** Film world: x the curve's run, y its rise, z toward the viewer; the station
  frame at the head's point, its up `along` rotated by the roll (rig:
  [`stage1/design/camera.md`](../../../../stages/stage1/design/camera.md) · *The rig, and the camera's own
  path*).
- **Station.** P(s = 0.9501) = (152.009, 131.800, 0); tangent 84.2°; roll +1.07°
  (*computed*).
- **Poses** (*computed at the module as it stands*; the posed hold and push are *designed*,
  the one settled throw of the act):
  - **Start.** position (141.70, 85.94, 14.72), target (145.93, 84.28, 0), up (−0.004,
    1.000, 0), zoom 1.0, d 15.40 u.
  - **Arrival.** position (150.52, 133.12, 6.69), target (152.45, 132.39, 0), up (−0.019,
    0.9998, 0), zoom 2.2, d 7.00 u.
  - **Hold (end = hold).** position (148.02, 133.99, 13.75), target (152.00, 132.50, 0), up
    (−0.019, 0.9998, 0), zoom 1.07, d 14.39 u; the end pose equals the hold.
- **Rule.** position = target + view/zoom: the push dollies 1.0 u along the station's ray;
  the aim's offset is held in screen pixels; the track follows the head along the curve
  through the dash; smoothstep on the push, the aim's lead held in screen space.
- **d(t), v(t), a(t).** d = 15.4008/zoom: 15.40 u at zoom 1, 14.39 u at the settled push
  ×1.07, 7.00 u at the crash. The arrival mark reads v 77.99 u/s, a 14,557 u/s² (*computed
  at the module*); the hold's push carries the panel's own slow scale, not a track speed.
- **Curvature.** κ_c(s) = 0.0008 u⁻¹ (a 1,323-unit radius); the 1.0 u dolly contributes no
  track curvature — κ(t) follows κ_c on the track and reads 0 in the hold, where the path is
  the dolly along the normal.
- **Length.** Track 48.7 u plus dolly 1.0 u = 49.7 u over the window, ≈ 11.7 u/s (*computed*).
  The hold pays the dolly only; the track is the arrival, not the typing.
- **Screen.** 192 px/unit at the hold (zoom 1.07; rig base 179.9·zoom); the crash reads
  395.8 px/unit (zoom 2.2; rig base 179.9·zoom); a point 6 u behind the station reads
  135.9 px at the hold, 213.1 px at the crash (*computed*).
- **Smooth / broken.** Smooth through the dash; the derivative breaks at the gap's start, the
  arrival pulse and the push's end (position continuous, speed not). Frame receipts in
  [`evidence.md`](evidence.md) · Slot 8.
- **Measured / computed / designed.** The reference side is screen-only (`camera.csv`
  f621–639, ok 4/19; f642–746, ok 100/105; ledger row · Slot 8): a 3-D reference path is not
  recoverable. Our poses are computed from the rig; the frontal hold and the settled push are
  *designed*, posed on the module today; the free-fall speed and the drop throw are owed to
  the node line at open (`choices.md` · C17).
- **What the set pays for.** The flat panel affords a hold on the normal plus a push along
  it; a plane has no lateral travel, so the pressure comes from the dolly, not a slide
  ([`space.md`](space.md) · Slot 8).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 8. Proof:
  [`evidence.md`](evidence.md) · Slot 8. Rig: stage1/design/camera.md · *The rig*. Decided by
  [`choices.md`](../../../../stages/stage4/design/choices.md) · C12; bound by [`constraints.md`](../../../../stages/stage4/design/constraints.md) · K13, K14,
  K16, K17; reasons: [`rationale.md`](../../../../stages/stage4/design/rationale.md) · R29.
