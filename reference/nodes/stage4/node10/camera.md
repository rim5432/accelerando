# Slot 10 · Camera

> The camera for slot 10. Set: [`space.md`](space.md). Evidence: [`evidence.md`](evidence.md).

## Slot 10 · AlphaFold, 2024.10 · designed

- **Owner.** [`plan.md`](../../../../stages/stage4/design/plan.md) · *Staging and camera* · Slot 10;
  [`choices.md`](../../../../stages/stage4/design/choices.md) · C14, C15; [`constraints.md`](../../../../stages/stage4/design/constraints.md) · K13, K14, K16, K17;
  [`rationale.md`](../../../../stages/stage4/design/rationale.md) · R31, R34.
- **Shot size.** Medium on a volume; the station's extent on screen is
  [`space.md`](space.md) · Slot 10.
- **Angle.** Frontal, with a slight turn as the bundle forms; no dive, no oblique glide.
- **Height.** At the chain's mid-height; the free ends clear at the bundle's lower left.
- **Lens · distance.** One fixed lens, the station stand; the hold's length and the drop's
  throw are owed to the node line at open.
- **Path and states.**
  - *Arrive.* On the flung tunnel; the chain is drawn across the frame as a zigzag.
  - *Hold (near-hold while it folds).* The camera holds near-still while the chain contracts
    and folds by itself; the bundle turns slowly. The fold is the device doing the moving.
  - *Leave (release and drop).* After the fold the bundle releases and drops out lower-left on
    the drop hand-off to slot 11; the camera holds through the leave. No glide, no lateral
    travel.
- **Speed.** Reference, measured in two phases — the flung-off draw and hold, then the
  near-hold and release; the phase speeds, ok counts and our recomputation are the ledger
  row ([`evidence.md`](evidence.md) · Slot 10; `camera.md` § 2 row 9). Ours, designed: a
  near-hold under 22 px/s through the fold; the leave is the bundle's own drop in the vertical
  drop hand-off band, not camera travel. The hold's length and the drop's throw are owed to
  the node line at open.
- **Zoom.** The reference's phase zooms are recorded in the ledger row. Ours: zoom within
  the ≤ ×1.4 inside-node limit; no pull-back to show the bundle whole.
- **Roll.** The reference's release roll is recorded in the ledger row; ours holds roll at 0
  unless the node line names it (rule 5).
- **Focus.** The near-hold is crisp on the chain; the reference's focus-out exit 33.60–33.87
  (E8) is not carried. Ours exits by the tangle dropping lower-left.
- **Motion blur.** The bundle's drop takes its shutter tier; the near-hold is crisp. Tier
  per move is owed to the camera/post task at the open. The stars and the head's glow take
  the smear; the HUD never (`frame.md` · Motion look, Shutter).
- **Anchors.** The HUD holds its fixed slots. The head rises to the chain's left end, parks
  below it, tracks right with the bundle, and drops lower-left with it (`head_runs.csv`
  stretch 15: M f896–903 from 58,688 to 76,473; P f904–912 at 79,471; stretch 16 M
  f934–940; stretch 19 M f953–956; stretch 20 M f963–966; stretch 21 M f972–1002 to
  407,453; M f1007–1098 to 115,479).
- **Occlusions.** The bundle overlaps its own folded segments; the two free ends clear at the
  lower left. The head rides on the bundle's near side.
- **Transition out.** The tangle drops out lower-left; rain follows; the head dips to the
  bottom and rises to slot 11's root (`camera.md` § 3, 34.0–34.4).
- **Why this move.** The object performs the fold; a camera move would compete with the verb,
  so the near-hold reads the contraction, and only after it does the bundle release and drop
  out along the vertical hand-off (stage 1 · Volume, near-hold while it grows or folds; Rule 4,
  real travel is vertical). A Volume affords no horizontal travel, so there is no glide.

### The path curve

- **Frame.** Film world: x the curve's run, y its rise, z toward the viewer; the station
  frame at the head's point, its up `along` rotated by the roll (rig:
  [`stage1/design/camera.md`](../../../../stages/stage1/design/camera.md) · *The rig, and the camera's own
  path*).
- **Station.** P(s = 0.9750) = (156.000, 177.796, 0); tangent 85.7°; roll +1.44°
  (*computed*).
- **Poses** (*computed at the module as it stands*; the posed hold and drop are *designed*, owed
  to the node camera line at open):
  - **Start.** position (147.92, 135.87, 14.72), target (152.17, 134.28, 0), up (−0.019,
    0.9998, 0), zoom 1.0, d 15.40 u.
  - **Arrival.** position (154.51, 179.16, 6.69), target (156.44, 178.45, 0), up (−0.025,
    0.9997, 0), zoom 2.2, d 7.00 u.
  - **Hold (end = hold).** position (151.72, 180.17, 14.72), target (155.99, 178.60, 0), up
    (−0.025, 0.9997, 0), zoom 1.0, d 15.40 u; the end pose equals the hold.
- **Rule.** position = target + view/zoom: a dolly along the station's ray; the aim's offset
  is held in screen pixels; the track follows the head along the curve through the dash; the
  hold keeps the aim on the chain's mid-height, and the leave hands off by the bundle's own
  vertical drop, not a camera travel.
- **d(t), v(t), a(t).** d = 15.4008/zoom: 15.40 u at the hold, 7.00 u at the crash. The
  arrival mark reads v 68.27 u/s, a 13,758 u/s² (*computed at the module*); the hold carries
  no speed.
- **Curvature.** κ_c(s) = 0.0004 u⁻¹ (a 2,392-unit radius); the dolly term is zero (dolly 0 u),
  so κ(t) follows κ_c on the track and reads 0 in the hold, where the path is a point.
- **Length.** Track 44.5 u plus dolly 0 u = 44.5 u over the window, ≈ 9.3 u/s (*computed*).
  The act's longest track, all of it along the rise; this is what makes the release read as a
  glide of the world past the camera, not of the camera itself — the leave the camera holds.
- **Screen.** 180 px/unit at the hold (zoom 1; rig base 179.9·zoom); the crash reads
  395.8 px/unit (zoom 2.2; rig base 179.9·zoom); a point 6 u behind the station reads
  129.5 px at the hold, 213.1 px at the crash (*computed*).
- **Smooth / broken.** Smooth through the dash; the derivative breaks at the gap's start, the
  arrival pulse and the push's end (position continuous, speed not). Frame receipts in
  [`evidence.md`](evidence.md) · Slot 10.
- **Measured / computed / designed.** The reference side is screen-only (`camera.csv`
  f882–930, ok 16/49; f930–1011, ok 65/82; ledger row · Slot 10): a 3-D reference path is not
  recoverable. Our poses are computed from the rig; the near-hold and the drop hand-off are
  *designed*, not yet posed (`choices.md` · C17).
- **What the set pays for.** The volume affords a near-hold while the chain folds, then a
  vertical drop hand-off; stacked layers are separated only by vertical travel, so the leave
  drops lower-left with the bundle, not across frame ([`space.md`](space.md) · Slot 10).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 10. Proof:
  [`evidence.md`](evidence.md) · Slot 10. Rig: stage1/design/camera.md · *The rig*. Decided by
  [`choices.md`](../../../../stages/stage4/design/choices.md) · C14, C15; bound by [`constraints.md`](../../../../stages/stage4/design/constraints.md) · K13, K14,
  K16, K17; reasons: [`rationale.md`](../../../../stages/stage4/design/rationale.md) · R31, R34.
