# Stage 4 · Camera

The camera behind the five stations of act *The field* — slot 6, Transformer (2017), slot 7,
GPT-3 (2020), slot 8, ChatGPT (2022.11), slot 9, Aurora (2023), slot 10, AlphaFold
(2024.10). The grammar of shot sizes, angles, heights, lenses, moves and their bands is stage 1's,
cited not restated ([`stage1/design/camera.md`](../../stage1/design/camera.md)); the sets that
afford them are [`space.md`](space.md); the frame-by-frame evidence is this stage's
[`evidence.md`](evidence.md). A slot whose ledger row is incomplete admits no row here
(stage 1 · K16). All five slots are *designed*: nothing has been built; the measured rows
below are the reference's, the ours column is the design's settled throw or an owed number.
Per-frame means, ok counts and converted speeds live in the ledger; this page names the phase
shape and the design's throw, not a second copy of the numbers.

The act holds far more than it travels. Four of the five slots are holds or near-holds with
the device doing the moving; slot 6 is the act's one vertical pass past a shell; slot 9 is
the film's first interior, locked inside the ring. Between stations the ride follows stage 1's
gap grammar; no cut.

**Owner.** Entered through [`plan.md`](plan.md) · *Design pages* and *Staging and camera*.
Admitted by [`choices.md`](choices.md) · C8, C16; bound by [`constraints.md`](constraints.md) ·
K13, K14, K16, K17, K18; answered in [`rationale.md`](rationale.md) · C8, C16, K13, K14,
K16, K17, K18. Per slot: C10 (6), C11 (7), C12 (8), C13 (9), C14 / C15 (10).

## Slot 6 · Transformer, 2017 · designed

- **Owner.** [`plan.md`](plan.md) · *Staging and camera* · Slot 6 (T1.2);
  [`choices.md`](choices.md) · C10; [`constraints.md`](constraints.md) · K13, K14, K16, K17;
  [`rationale.md`](rationale.md) · C10.
- **Shot size.** Medium-wide on the volume; the dome and its strut base fill half to four
  fifths of frame width at the hold. The station's extent on screen is
  [`space.md`](space.md) · Slot 6.
- **Angle.** Level on the dome's mid at the hold; after the rise past, looking down past the
  open crown at the overpass.
- **Height.** At the dome's mid-height at the hold; above the crown at the leave.
- **Lens · distance.** One fixed lens, the station stand; first numbers are the open's camera
  task to settle, within the grammar's band (`stage3/K11`).
- **Path and states.**
  - *Arrive.* In from slot 5's rise, the board dropping below; the dashed outline is drawn
    across the upper band before the shell reads.
  - *Hold (rise eases out).* The rise eases out into a near-hold while the shell weaves in;
    the dome's mid reads first.
  - *Leave (rise past).* A rise past the dome, easing; by the leave the camera is above the
    crown and the shell is seen from above, then sinks out the bottom.
- **Speed.** Reference, measured in two phases — a rise that eases out into the near-hold,
  then a rise past the dome; the phase speeds, ok counts and our recomputation are the ledger
  row ([`evidence.md`](evidence.md) · Slot 6; `camera.md` § 2 row 5). Ours, designed: the
  two-part shape — ease-out near-hold, then a rise past and look down — inside the Volume
  bands (near-hold under 22 px/s; rise past 225–450 px/s easing). The ease-out's settle and
  the overpass's speed are owed to the node line when the stage opens
  (`stage1/C28`; `stage3/K11`).
- **Zoom.** The reference's phase zooms are recorded in the ledger row. Ours: the near-hold
  and the rise past stay inside the inside-node bound; no push is named this slot.
- **Roll.** The reference's phase rolls are recorded in the ledger row; this slot carries no
  named roll (rule 5).
- **Focus.** No depth-of-field rack is named; the table's `focusEnd` is f517. The hold is
  crisp on the dome's weave; the void behind softens first if a banded pull is ever named.
- **Motion blur.** The rise and the rise past take the faster shutter tiers; the near-hold is
  crisp. Tier per move is owed to the camera/post task at the open. The stars and the head's
  glow take the smear; the HUD never (`frame.md` · Motion look, Shutter).
- **Anchors.** The HUD holds its three fixed slots through the rise. The head parks on a
  point of the dome's right surface and rides up with the overpass (`head_runs.csv` stretch 8:
  P f495 at 76,796; M f496–583 from 84,764 to 267,258).
- **Occlusions.** The crown stays open; the title plane reads below the shell, clear of the
  HUD band. The strut base occludes the lower arc at the hold.
- **Transition out.** Rise hand-off to slot 7: the dome sinks below the frame, rain leaning
  with the motion; the gap is read as a rise, no separate gap
  (`camera.md` § 3, 17.8–18.9).
- **Why this move.** A shell is a surface until the camera is above it; the rise turns the
  dome into a volume (stage 1 · Volume, rise past it and look down). The near-hold lets the
  weave read while the shell stands. The geometry does not ask for lateral travel: stacked
  layers are separated only by vertical travel.

### The path curve

- **Frame.** Film world: x the curve's run, y its rise, z toward the viewer; the station
  frame at the head's point, its up `along` rotated by the roll (rig:
  [`stage1/design/camera.md`](../../stage1/design/camera.md) · *The rig, and the camera's own
  path*).
- **Station.** P(s = 0.8730) = (139.674, 52.258, 0); tangent 75.7°; roll −1.06°
  (*computed*).
- **Poses** (*computed at the module as it stands*; the posed move is *designed*, owed to the
  node camera line at open):
  - **Start.** position (133.44, 47.24, 14.72), target (137.61, 45.44, 0), up (0.029,
    0.9996, 0), zoom 1.0, d 15.40 u.
  - **Arrival.** position (138.24, 53.63, 6.69), target (140.14, 52.83, 0), up (0.019,
    0.9998, 0), zoom 2.2, d 7.00 u.
  - **Hold · end.** position (135.50, 54.76, 14.72), target (139.69, 53.00, 0), up (0.019,
    0.9998, 0), zoom 1.0, d 15.40 u.
- **Rule.** position = target + view/zoom: a dolly along the station's ray; the aim's offset
  is held in screen pixels; the track follows the head along the curve through the dash;
  smoothstep on the push, cubic-out on the draw-back (rig easing).
- **d(t), v(t), a(t).** d = 15.4008/zoom: 15.40 u at the hold, 7.00 u at the crash. The
  arrival mark reads v 44.18 u/s, a 12,632 u/s² (*computed at the module*); the hold carries
  no speed.
- **Curvature.** κ_c(s) = 0.0044 u⁻¹ (a 225-unit radius); the dolly term is zero (dolly 0 u),
  so κ(t) follows κ_c on the track and reads 0 in the hold, where the path is a point.
- **Length.** Track 7.8 u plus dolly 0 u = 7.8 u over the window, ≈ 2.1 u/s (*computed*).
  The act's shortest travel, and it sits where the curve still bends hard: the rise turns the
  surface into a volume.
- **Screen.** 180 px/unit at the hold (zoom 1); the crash reads 398.3 px/unit (zoom 2.2); a
  point 6 u behind the station reads 130.3 px at the hold, 214.5 px at the crash
  (*computed*).
- **Smooth / broken.** Smooth through the dash; the derivative breaks at the gap's start, the
  arrival pulse and the push's end (position continuous, speed not). Frame receipts in
  [`evidence.md`](evidence.md) · Slot 6.
- **Measured / computed / designed.** The reference side is screen-only (`camera.csv`
  f483–558, ok 14/49 and 23/25; ledger row · Slot 6): a 3-D reference path is not
  recoverable. Our poses are computed from the rig; the ease-out near-hold and the rise past
  are *designed*, not yet posed.
- **What the set pays for.** The Volume shell affords a rise past it and a look down; stacked
  layers are separated only by vertical travel, so the track is the rise, not a lateral slide
  ([`space.md`](space.md) · Slot 6).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 6. Proof:
  [`evidence.md`](evidence.md) · Slot 6. Rig: stage1/design/camera.md · *The rig*. Decided by
  [`choices.md`](choices.md) · C10; bound by [`constraints.md`](constraints.md) · K13, K14,
  K16, K17; reasons: [`rationale.md`](rationale.md) · C10.

## Slot 7 · GPT-3, 2020 · designed

- **Owner.** [`plan.md`](plan.md) · *Staging and camera* · Slot 7;
  [`choices.md`](choices.md) · C11; [`constraints.md`](constraints.md) · K13, K14, K16, K17;
  [`rationale.md`](rationale.md) · C11.
- **Shot size.** Medium on a held volume; the column holds about half the frame's width at
  the hold. The station's extent on screen is [`space.md`](space.md) · Slot 7.
- **Angle.** Level, the shaft in the lower-centre band; no high or low angle.
- **Height.** At the shaft's lower-mid height at the hold; the head climbs toward the crown.
- **Lens · distance.** One fixed lens, the station stand; first numbers are the open's camera
  task to settle (`stage3/K11`).
- **Path and states.**
  - *Arrive.* On slot 6's rise; the shaft enters from below as the ring crown climbs it.
  - *Hold.* The camera holds; the column grows upward past the climbing head. The hold is
    the device doing the moving, not the camera.
  - *Leave.* The column exits the top; the empty rain hands to slot 8.
- **Speed.** Reference, measured: a still, under 22 px/s by the star dots; the fit fails over
  the whole phase, and the capture cannot separate a camera ride from the column's own rise
  (`camera.md` § 2 row 6; ledger row · Slot 7). Ours, designed: a hold under the Volume
  near-hold band (under 22 px/s; stage 1 · Volume, near-hold while it grows or folds); no
  travel. The stillness check is the star dots' drift across the hold. Any travel a later
  probe finds is written in this row before the node is built (`stage3/K11`).
- **Zoom.** The reference fit produces no zoom; ours carries none — the hold has no push.
- **Roll.** The reference fit produces no roll; ours carries none.
- **Focus.** The hold is crisp on the shaft; no focus rack is named. The crown ring reads
  against the dark interior.
- **Motion blur.** The hold is crisp; the rain overlay drifts under the void's bound. Tier
  per move is owed to the camera/post task at the open. The stars and the head's glow take
  the smear; the HUD never (`frame.md` · Motion look, Shutter).
- **Anchors.** The HUD holds its fixed slots. The head climbs the shaft and parks near the
  crown, then leaves off the top (`head_runs.csv` stretch 8 M to f583; stretch 9 P f585–587
  at 288,100; M f588 at 290,79, offscreen top).
- **Occlusions.** The crown ring occludes the head's line where it passes through; rain is
  the overlay above the world, below the HUD. No far plane reads behind the shaft.
- **Transition out.** The column leaves upward; the head free-falls from the top into slot 8
  (`camera.md` § 3, 20.0–20.7; stretch 13 P f622 at 260,23).
- **Why this move.** A still volume: the object performs upward, and a camera move would
  compete with the verb. The hollow shaft has no depth to travel through, so the hold reads
  the rise as the column's own (stage 1 · Volume, near-hold while it grows).

### The path curve

- **Frame.** Film world: x the curve's run, y its rise, z toward the viewer; the station
  frame at the head's point, its up `along` rotated by the roll (rig:
  [`stage1/design/camera.md`](../../stage1/design/camera.md) · *The rig, and the camera's own
  path*).
- **Station.** P(s = 0.9121) = (145.928, 83.534, 0); tangent 80.9°; roll +0.25°
  (*computed*).
- **Poses** (*computed at the module as it stands*; the posed hold is *designed*, owed to the
  node camera line at open):
  - **Start.** position (135.50, 54.76, 14.72), target (139.69, 53.00, 0), up (0.019,
    0.9998, 0), zoom 1.0, d 15.40 u.
  - **Arrival.** position (144.46, 84.87, 6.69), target (146.38, 84.12, 0), up (−0.004,
    1.000, 0), zoom 2.2, d 7.00 u.
  - **Hold · end.** position (141.70, 85.94, 14.72), target (145.93, 84.28, 0), up
    (−0.004, 1.000, 0), zoom 1.0, d 15.40 u.
- **Rule.** position = target + view/zoom: a dolly along the station's ray; the aim's offset
  is held in screen pixels; the track follows the head along the curve through the dash; the
  hold keeps the aim fixed on the shaft's lower-mid height (rig easing).
- **d(t), v(t), a(t).** d = 15.4008/zoom: 15.40 u at the hold, 7.00 u at the crash. The
  arrival mark reads v 58.77 u/s, a 13,267 u/s² (*computed at the module*); the hold carries
  no speed.
- **Curvature.** κ_c(s) = 0.0018 u⁻¹ (a 543-unit radius); the dolly term is zero (dolly 0 u),
  so κ(t) follows κ_c on the track and reads 0 in the hold, where the path is a point.
- **Length.** Track 31.9 u plus dolly 0 u = 31.9 u over the window, ≈ 8.6 u/s (*computed*).
  The hold itself pays none of this travel: the column rises past a held station.
- **Screen.** 180 px/unit at the hold (zoom 1); the crash reads 398.3 px/unit (zoom 2.2); a
  point 6 u behind the station reads 130.3 px at the hold, 214.5 px at the crash
  (*computed*).
- **Smooth / broken.** Smooth through the dash; the derivative breaks at the gap's start, the
  arrival pulse and the push's end (position continuous, speed not). Frame receipts in
  [`evidence.md`](evidence.md) · Slot 7.
- **Measured / computed / designed.** The reference side is screen-only (`camera.csv`
  f561–615, ok 0/55: the fit fails outright; ledger row · Slot 7): a 3-D reference path is not
  recoverable, and the capture cannot separate a camera ride from the column's own rise. Our
  poses are computed from the rig; the held camera is *designed*, not yet posed.
- **What the set pays for.** The hollow column affords only a near-hold while it grows upward;
  it has no depth to travel through, so no track is paid in the hold
  ([`space.md`](space.md) · Slot 7).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 7. Proof:
  [`evidence.md`](evidence.md) · Slot 7. Rig: stage1/design/camera.md · *The rig*. Decided by
  [`choices.md`](choices.md) · C11; bound by [`constraints.md`](constraints.md) · K13, K14,
  K16, K17; reasons: [`rationale.md`](rationale.md) · C11.

## Slot 8 · ChatGPT, 2022.11 · designed

- **Owner.** [`plan.md`](plan.md) · *Staging and camera* · Slot 8;
  [`choices.md`](choices.md) · C12; [`constraints.md`](constraints.md) · K13, K14, K16, K17;
  [`rationale.md`](rationale.md) · C12.
- **Shot size.** Frontal medium on a flat station; the panel holds about four fifths of frame
  width at the hold. The station's extent on screen is [`space.md`](space.md) · Slot 8.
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
  - *Leave.* The panel drops out the bottom with the head; slot 9's ring arrives as it
    falls.
- **Speed.** Reference, measured in two phases — a still scale-in, then a hold with slow
  push and the panel drop; the phase speeds, ok counts and our recomputation are the ledger
  row ([`evidence.md`](evidence.md) · Slot 8; `camera.md` § 2 row 7). Ours, designed: the
  hold's travel stays under the hold band; the free-fall's speed and the drop's throw are
  owed to the node line at open.
- **Zoom.** The reference's phase zooms, including the compounded push, are recorded in the
  ledger row. Ours: the one settled throw of the act is the push, ×1.07
  ([`timing.js`](../../../film/timing.js) · s08 `camera.push`), inside the Flat-station push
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
- **Occlusions.** The panel clears the HUD band; our opaque surface does not let the void
  bleed through. The parked head sits clear of the panel's right edge and the send place.
- **Transition out.** The panel falls out the bottom, the head going with it; the next ring
  returns from the left (`camera.md` § 3, 24.4–25.4).
- **Why this move.** A plane has no interior to travel through; a frontal hold plus a slow
  push adds pressure without moving the frame's geometry (stage 1 · Flat station). The
  typing is the hold's motion; a travel would slide the plane past unread.

### The path curve

- **Frame.** Film world: x the curve's run, y its rise, z toward the viewer; the station
  frame at the head's point, its up `along` rotated by the roll (rig:
  [`stage1/design/camera.md`](../../stage1/design/camera.md) · *The rig, and the camera's own
  path*).
- **Station.** P(s = 0.9501) = (152.009, 131.800, 0); tangent 84.2°; roll +1.07°
  (*computed*).
- **Poses** (*computed at the module as it stands*; the posed hold and push are *designed*,
  the one settled throw of the act):
  - **Start.** position (141.70, 85.94, 14.72), target (145.93, 84.28, 0), up (−0.004,
    1.000, 0), zoom 1.0, d 15.40 u.
  - **Arrival.** position (150.52, 133.12, 6.69), target (152.45, 132.39, 0), up (−0.019,
    0.9998, 0), zoom 2.2, d 7.00 u.
  - **Hold · end.** position (148.02, 133.99, 13.75), target (152.00, 132.50, 0), up
    (−0.019, 0.9998, 0), zoom 1.07, d 14.39 u.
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
- **Screen.** 192 px/unit at the hold (zoom 1.07); the crash reads 398.3 px/unit (zoom 2.2);
  a point 6 u behind the station reads 136.7 px at the hold, 214.5 px at the crash
  (*computed*).
- **Smooth / broken.** Smooth through the dash; the derivative breaks at the gap's start, the
  arrival pulse and the push's end (position continuous, speed not). Frame receipts in
  [`evidence.md`](evidence.md) · Slot 8.
- **Measured / computed / designed.** The reference side is screen-only (`camera.csv`
  f621–639, ok 4/19; f642–746, ok 100/105; ledger row · Slot 8): a 3-D reference path is not
  recoverable. Our poses are computed from the rig; the frontal hold and the settled ×1.07
  push are *designed*, posed on the module today, the free-fall speed and the drop throw owed
  to the node line at open.
- **What the set pays for.** The flat panel affords a hold on the normal plus a push along
  it; a plane has no lateral travel, so the pressure comes from the dolly, not a slide
  ([`space.md`](space.md) · Slot 8).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 8. Proof:
  [`evidence.md`](evidence.md) · Slot 8. Rig: stage1/design/camera.md · *The rig*. Decided by
  [`choices.md`](choices.md) · C12; bound by [`constraints.md`](constraints.md) · K13, K14,
  K16, K17; reasons: [`rationale.md`](rationale.md) · C12.

## Slot 9 · Aurora, 2023 · designed

- **Owner.** [`plan.md`](plan.md) · *Staging and camera* · Slot 9 (T1.1);
  [`choices.md`](choices.md) · C13; [`constraints.md`](constraints.md) · K13, K14, K16, K17;
  [`rationale.md`](rationale.md) · C13.
- **Shot size.** Inside the interior; the ring wall at the frame's perimeter, the dust core at
  centre. The wall fills the frame, the core unresolved. The station's extent on screen is
  [`space.md`](space.md) · Slot 9.
- **Angle.** Level, facing the core; no oblique, no high or low angle inside the ring.
- **Height.** At the core's mid-height, the wall surrounding the camera on every side.
- **Lens · distance.** One fixed lens, the interior stand; the treadmill's spacing and the
  ring's instance count are priced by the probe (`plan.md` · T1.1; `stage1/C36`).
- **Path and states.**
  - *Arrive.* The tunnel arrives from the left; the head enters toward the core.
  - *Hold.* The camera holds inside the ring; a treadmill of racks streams outward from the
    centre while the ring stays still; the head parks beside the core. The hold is the wall
    doing the moving.
  - *Leave.* The tunnel is flung off as a streaked mass; the black gap hands to slot 10.
- **Speed.** Reference, measured and inferred (`camera.md` § 2 row 8; ledger row · Slot 9):
  the arrival phase's fit fails; the locked-hold fit clears 10 of 118 frames. The note's own
  fit compounds to ×316 `[note]`; that figure does not reproduce from `camera.csv` f765–882 —
  the frame-by-frame product is ×1.589 over both passing and all frames, and the mean-rate
  compound ×1.589 / ×1.605 — so it is carried as the note's contested compound, not as a
  measurement. Our own bracketed dx/dy/zoom/roll in the ledger are the only values presented
  as measurements. *Inferred* treadmill, defended from the numbers: the contested compound
  contradicts a fixed opening, and the dark opening stays at x 199–215, y 444–459; a probe
  over the opened frames f765–875 holds the dust centroid x 202.8–230.4, y 446.0–455.3 (no
  committed table; `work/evidence/s4-9-core.jpg`, `s4-camera-means.txt`), and the rack slabs
  streak radially at the perimeter while the core keeps its place. Read against that, the
  streaming is the racks travelling past a held station, not a camera move (`camera.md` § 3,
  *When they radiate*: the racks stream outward for 3.8 s while the ring holds still). Ours,
  designed: a locked hold with a radial stream; no camera travel. The treadmill's speed is
  owed to the node line and the probe.
- **Zoom.** The fit's compounded zoom is recorded in the ledger row and rejected against the
  fixed opening. Ours: no push and no pull — an interior with no far side gives neither a
  near nor a far to read.
- **Roll.** The fit's roll is recorded in the ledger row as a fit artifact; ours carries no
  roll (rule 5).
- **Focus.** The core stays unresolved by design; no focus rack reaches it. The wall reads
  crisp at the perimeter and softens toward the edges; the centre cloud stays an unresolved
  field.
- **Motion blur.** The treadmill's streaming racks take the tier the wall's outward drift
  asks for; the hold itself is crisp. Tier per move is owed to the camera/post task at the
  open. The dust and the head's glow take the smear; the HUD never
  (`frame.md` · Motion look, Shutter).
- **Anchors.** The HUD holds its fixed slots above the ring. The head parks beside the core;
  reference park (174, 426), 26.2–27.3 (`camera.md` § 4; `head_runs.csv` stretch 14: M
  f759–786 from 88,514 to 187,429; P f787–819 at 174,426; small moves through f882).
- **Occlusions.** The wall surrounds the camera on every side; there is no far side to
  occlude against. The nearest racks sit at the perimeter and leave the core clear at centre.
- **Transition out.** The ring is torn away in about 0.2 s as a streaked mass; rain follows;
  the head holds at the left edge before rising to the chain's start
  (`camera.md` § 3, 29.4–29.9).
- **Why this move.** An interior with no far side: there is no depth a push or pull could
  read, so the only surface that can move is the wall, streaming outward from the centre while
  the ring holds (stage 1 · Interior, locked hold with a radial stream). This is the film's
  second set the camera is inside, after the world (stage 1 · The one rule), applied as the
  Interior family's grammar, not invented for this slot.

### The path curve

- **Frame.** Film world: x the curve's run, y its rise, z toward the viewer; the station
  frame at the head's point, its up `along` rotated by the roll (rig:
  [`stage1/design/camera.md`](../../stage1/design/camera.md) · *The rig, and the camera's own
  path*).
- **Station.** P(s = 0.9511) = (152.182, 133.528, 0); tangent 84.3°; roll +1.09°
  (*computed*).
- **Poses** (*computed at the module as it stands*; the posed hold is *designed*, owed to the
  node camera line at open):
  - **Start.** position (148.02, 133.99, 13.75), target (152.00, 132.50, 0), up (−0.019,
    0.9998, 0), zoom 1.07, d 14.39 u.
  - **Arrival.** position (150.69, 134.84, 6.69), target (152.63, 134.12, 0), up (−0.019,
    0.9998, 0), zoom 2.2, d 7.00 u.
  - **Hold · end.** position (147.92, 135.87, 14.72), target (152.17, 134.28, 0), up
    (−0.019, 0.9998, 0), zoom 1.0, d 15.40 u.
- **Rule.** position = target + view/zoom: the 1.0 u dolly along the station's ray; the aim's
  offset is held in screen pixels; the track follows the head along the curve through the dash;
  the hold keeps the camera on the locked radial facing the core.
- **d(t), v(t), a(t).** d = 15.4008/zoom: 15.40 u at the hold, 14.39 u at the start's carry
  zoom, 7.00 u at the crash. The arrival mark reads v 44.45 u/s, a 12,668 u/s² (*computed at
  the module*); the hold carries no speed.
- **Curvature.** κ_c(s) = 0.0007 u⁻¹; the 1.0 u dolly contributes no track curvature — κ(t)
  follows κ_c on the track and reads 0 in the hold, where the path is a point on the radial.
- **Length.** Track 1.7 u plus dolly 1.0 u = 2.7 u over the window, ≈ 0.63 u/s (*computed*).
  The interior's locked radial: the camera moves 1.7 u of track across the whole window, almost
  stationary on a path that is a point with a slow drift; the streaming is the wall's own
  treadmill, not camera travel.
- **Screen.** 180 px/unit at the hold (zoom 1); the crash reads 398.3 px/unit (zoom 2.2); a
  point 6 u behind the station reads 130.3 px at the hold, 214.5 px at the crash
  (*computed*).
- **Smooth / broken.** Smooth through the dash; the derivative breaks at the gap's start, the
  arrival pulse and the push's end (position continuous, speed not). Frame receipts in
  [`evidence.md`](evidence.md) · Slot 9.
- **Measured / computed / designed.** The reference side is screen-only (`camera.csv`
  f759–768, ok 0/10; f765–882, ok 10/118, thin fit; ledger row · Slot 9): a 3-D reference path
  is not recoverable, and the treadmill is inferred from the thin fit and the fixed opening,
  not measured. Our poses are computed from the rig; the locked hold is *designed*, not yet
  posed.
- **What the set pays for.** The interior surrounds the camera on every side with no far side,
  so the only affordance is the locked radial; the racks stream outward while the ring holds
  ([`space.md`](space.md) · Slot 9).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 9. Proof:
  [`evidence.md`](evidence.md) · Slot 9. Rig: stage1/design/camera.md · *The rig*. Decided by
  [`choices.md`](choices.md) · C13; bound by [`constraints.md`](constraints.md) · K13, K14,
  K16, K17; reasons: [`rationale.md`](rationale.md) · C13.

## Slot 10 · AlphaFold, 2024.10 · designed

- **Owner.** [`plan.md`](plan.md) · *Staging and camera* · Slot 10;
  [`choices.md`](choices.md) · C14, C15; [`constraints.md`](constraints.md) · K13, K14, K16, K17;
  [`rationale.md`](rationale.md) · C14, C15.
- **Shot size.** Medium on a volume; the chain and its bundle hold about three quarters of
  frame width at the hold. The station's extent on screen is [`space.md`](space.md) · Slot 10.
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
  [`stage1/design/camera.md`](../../stage1/design/camera.md) · *The rig, and the camera's own
  path*).
- **Station.** P(s = 0.9750) = (156.004, 177.854, 0); tangent 85.7°; roll +1.44°
  (*computed*).
- **Poses** (*computed at the module as it stands*; the posed hold and drop are *designed*, owed
  to the node camera line at open):
  - **Start.** position (147.92, 135.87, 14.72), target (152.17, 134.28, 0), up (−0.019,
    0.9998, 0), zoom 1.0, d 15.40 u.
  - **Arrival.** position (154.51, 179.16, 6.69), target (156.44, 178.45, 0), up (−0.025,
    0.9997, 0), zoom 2.2, d 7.00 u.
  - **Hold · end.** position (151.72, 180.17, 14.72), target (155.99, 178.60, 0), up
    (−0.025, 0.9997, 0), zoom 1.0, d 15.40 u.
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
- **Screen.** 180 px/unit at the hold (zoom 1); the crash reads 398.3 px/unit (zoom 2.2); a
  point 6 u behind the station reads 130.3 px at the hold, 214.5 px at the crash
  (*computed*).
- **Smooth / broken.** Smooth through the dash; the derivative breaks at the gap's start, the
  arrival pulse and the push's end (position continuous, speed not). Frame receipts in
  [`evidence.md`](evidence.md) · Slot 10.
- **Measured / computed / designed.** The reference side is screen-only (`camera.csv`
  f882–930, ok 16/49; f930–1011, ok 65/82; ledger row · Slot 10): a 3-D reference path is not
  recoverable. Our poses are computed from the rig; the near-hold and the drop hand-off are
  *designed*, not yet posed.
- **What the set pays for.** The volume affords a near-hold while the chain folds, then a
  vertical drop hand-off; stacked layers are separated only by vertical travel, so the leave
  drops lower-left with the bundle, not across frame ([`space.md`](space.md) · Slot 10).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 10. Proof:
  [`evidence.md`](evidence.md) · Slot 10. Rig: stage1/design/camera.md · *The rig*. Decided by
  [`choices.md`](choices.md) · C14, C15; bound by [`constraints.md`](constraints.md) · K13, K14,
  K16, K17; reasons: [`rationale.md`](rationale.md) · C14, C15.

## The eight rules, applied or bent in this act

| Rule | Applied here | Bent here |
|---|---|---|
| 1 Hold while the device works | Slots 7, 8, 9, 10: the column rises, the panel types, the racks stream, the chain folds, each under a held camera | Slot 6: the camera rises past the dome while the shell weaves — the device works and the camera moves, the act's one bend, following the recorded bends at AlphaGo's dive and skim (stage 1 · The eight rules) |
| 2 Two anchors: HUD and parked head | All five slots: the HUD holds its three fixed slots; the head parks on a point of the device and re-aims between parks | None in this act |
| 3 Ride the line between stations, keep the sky still | The four gaps follow the ride grammar: rise 6→7, rain warp 7→8, panel fall 8→9, flung tunnel 9→10; the star dots measure the sky, not the camera | None; the ride stays inferred where the reference's does |
| 4 Save real travel for vertical moves | Slot 6's rise is the act's real travel, vertical | Slot 7's upward stream is the column's own rise; slot 10's leave is the bundle's own drop — neither is camera travel |
| 5 Spend roll rarely | No roll carried in any of the five slots | The reference's overpass roll (slot 6) and release roll (slot 10) are recorded in the ledger row; ours carries neither unless the node line names it |
| 6 Pull back to reveal, dive in to commit, ease both | Not used in this act | — |
| 7 Make the loop a landing, not a cut | Not used in this act | — |
| 8 Keep large scale changes for the turns | Inside a node the push stays ≤ ×1.4; slot 8's settled ×1.07 is the act's only inside push | None |

## What this camera never does in this act

No cut between the five slots. No roll outside a named move. No sideways travel; no glide is
named in this act. No push past ×1.4 inside a node. No move of the HUD. No second camera, no
lens change, no depth-of-field rack outside a declared focus move (stage 1 · What this camera
never does).

## Sources

| What | Where |
|---|---|
| Per-scene speeds, zoom, roll, holds | [`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2 rows 5–9 |
| Gaps: streaks, star drift, old device, head | same, § 3 |
| The HUD's fixity, the park table, the head's rides | same, § 4 |
| Per-frame measured rows and our recomputation | [`evidence.md`](evidence.md) · The ledger; [`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv), [`frames.csv`](../../../reference/03_motion/frames.csv), [`head_runs.csv`](../../../reference/03_motion/head_runs.csv), [`hud.csv`](../../../reference/03_motion/hud.csv) |
| The treadmill's fixed opening | probe over f765–875, `work/evidence/s4-9-core.jpg` and `s4-camera-means.txt` (gitignored) |
| Our windows, change steps, settled throw | [`film/timing.js`](../../../film/timing.js) · s06–s10 (read-only) |
