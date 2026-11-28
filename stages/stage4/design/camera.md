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

**Owner.** Read by [`plan.md`](plan.md) · T1.1, T1.2; entered through · *Design pages* and
*Staging and camera*. Admitted by [`choices.md`](choices.md) · C8, C16, C17; bound by
[`constraints.md`](constraints.md) · K13, K14, K16, K17, K18; answered in
[`rationale.md`](rationale.md) · C8, C16, C17, K13, K14, K16, K17, K18. Per slot: C10 (6),
C11 (7), C12 (8), C13 (9), C14 / C15 (10).

## Slot 6 · Transformer, 2017 · designed

- **Owner.** [`plan.md`](plan.md) · *Staging and camera* · Slot 6 (T2); [`choices.md`](choices.md) ·
  C10, C23, C25, C36; [`constraints.md`](constraints.md) · K13, K14, K16, K17;
  [`rationale.md`](rationale.md) · C10, C23, C36. The move is C23's, C25's and C36's; this section was written
  to them by the record line at the person's order ([`choices.md`](choices.md) · C26).
- **Shot size.** Medium-wide on the column of eleven words; the set's extent on screen is
  [`space.md`](space.md) · Slot 6.
- **Angle.** Level on the column's middle at the hold, the camera's elevation 6.56°, to the end.
- **Height.** At the column's middle at the hold, the stack at the column's foot inside the
  frame's last 250 px.
- **Lens · distance.** One fixed lens, the station stand: magnification ×0.60 at the start
  (d 25.68 u), ×1.00 from the arrival pulse to the window's end (d 15.41 u) — no push and no
  lift ([`choices.md`](choices.md) · C36).
- **Path and states.**
  - *Arrive (the swoop, k0–16).* The camera comes onto the hold through the dash from ×0.60 with
    its aim 420 px higher, a cubic-out: fastest on the first frame and still on the arrival pulse.
    The sentence's dust gathers onto its eleven places under the swoop and the head rides up the
    column onto the query's node, where the ember arc ends
    ([`choices.md`](choices.md) · C25).
  - *Hold.* Still: while the query asks, the weights land, the values leave their keys and land,
    every word asks in one frame and the six layers at the column's foot are run, the frame does
    not move and the magnification holds at ×1.00.
  - *Leave (the device's, k82–106).* The frame holds. The words wipe back into their nodes, the
    line carries the sentence down into the stack, and the stack rises from the foot to the
    head, 500 px of station height, and rests on it ([`choices.md`](choices.md) · C36); [`space.md`](space.md) · Slot 6.
- **Speed.** Ours, as posed in the probe: through the dash the first word rises 336.42 px and
  travels at 1,235.84 px/s on the film at k3, the park at 486.37 px/s at k5, the magnification
  moving 12 % of its ×0.40 in the dash's first frame; from f598 to the window's end the head
  stands at (622.7, 1317.4) px and the camera carries no speed ([`../runtime/log.md`](../runtime/log.md) · L21).
- **Zoom.** ×0.60 → ×1.00, inside the bound, then held.
- **Roll.** None; this slot carries no named roll.
- **Focus.** No depth-of-field rack is named; the table's `focusEnd` is f520. The words and their
  arcs stay crisp; the void behind is the only thing that softens, with its stars.
- **Motion blur.** The swoop's first frames take the faster shutter tiers; the hold is crisp. The tier per move is owed to the camera/post task. The stars and the head take the smear;
  the HUD never (`frame.md` · Motion look, Shutter).
- **Anchors.** The HUD holds its three fixed slots through the move. The head rides the column
  through the dash and rests on the query's node — "it" — from k19, at (704, 1286) px on the film at
  the hold: the point the ember arc ends on.
- **Occlusions.** An arc passes behind or in front of a word as its bow toward the camera decides;
  the title plane reads behind the column, clear of the HUD band.
- **Transition out.** The stack's hand-off to slot 7: it rises to the head, rests there six frames,
  and the next window takes it as it stands — the same rows at f607 and f608
  ([`choices.md`](choices.md) · C35) ([`../runtime/log.md`](../runtime/log.md) · L21); no gap, no travel.
- **Why this move.** A column of words can only be read in a still frame, so the hold is held; and
  the stack has to end on the head for slot 7 to take it, so the leave is the device's and the
  camera's part in it is to stay. The arrival is not the film's standard ×2.2 crash: at ×2.2 a
  560 px sentence would crush the HUD, so this slot swoops instead — the node's own arrival
  entry ([`choices.md`](choices.md) · C28).

### The path curve

- **Frame.** Film world: x the curve's run, y its rise, z toward the viewer; the station frame at
  the head's point, its up `along` rotated by the roll (rig:
  [`stage1/design/camera.md`](../../stage1/design/camera.md) · *The rig, and the camera's own
  path*).
- **Station.** P(s = 0.8730) = (139.674, 52.258, 0); tangent 75.7°; roll −1.06° (*computed*).
- **Poses** (as posed in the probe, `film/systems/s06-pose.js`; *designed* on C23 and C25, measured
  in the probe):
  - **Start (k0).** position (131.72, 59.44, 24.53), target (138.70, 56.51, 0), magnification
    ×0.60, d 25.68 u, elevation 6.56°; the aim 420 px above the hold's.
  - **Arrival (k16).** position (134.51, 55.94, 14.72), target (138.70, 54.18, 0), ×1.00,
    d 15.41 u — the park at (704.19, 1289.00) px, the first word at (707.95, 741.41) px.
  - **Hold (the arrival to the window's end).** The arrival's pose, held: ×1.00, d 15.41 u. On the
    film the table's park — aim x −88, y 235 — puts the head at (622.7, 1317.4) px (measured,
    L21).
  - **Leave (k82–111).** The pose holds; the stack rises to the head inside the frame.
- **Rule.** position = target + view/magnification: a dolly along the station's ray; the aim's
  offset is held in screen pixels; the swoop is one cubic-out through the dash.
- **d(t), v(t), a(t).** d = 15.4088/magnification: 25.68 u at the start, 15.41 u from the arrival
  pulse on; the park 486.37 px/s at k5; no travel after the pulse.
- **Curvature.** κ_c(s) = 0.0044 u⁻¹ (a 225-unit radius); the dolly term is zero after the dash, so
  κ(t) follows κ_c on the track and reads 0 in the hold, where the path is a point.
- **Length.** Track 7.8 u, all of it the swoop's approach; no dolly after it.
- **Screen.** 179.9 px/unit at the hold (×1.00), 107.9 at the start (×0.60).
- **Smooth / broken.** Smooth through the dash; the derivative breaks at the arrival pulse
  (position continuous, speed not). Frame receipts in [`evidence.md`](evidence.md) · Slot 6.
- **Measured / computed / designed.** The reference side is screen-only and its dome is not our
  set; the poses are computed from the rig and posed in the probe, the swoop is *designed* on C25
  and measured in L14; the held end is measured on the film in L21.
- **What the set pays for.** A column affords a held frame; the arcs need the still, and the stack
  at its foot needs the frame to stay while it rises to the head.
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 6. Proof: [`evidence.md`](evidence.md)
  · Slot 6. Rig: stage1/design/camera.md · *The rig*.

## Slot 7 · GPT-3, 2020 · designed

- **Owner.** [`plan.md`](plan.md) · *Staging and camera* · Slot 7;
  [`choices.md`](choices.md) · C11, C32, C35, C37; [`constraints.md`](constraints.md) · K13, K14,
  K16, K17; [`rationale.md`](rationale.md) · C11, C32, C35, C37.
- **Shot size.** Medium on the six, then a column that outruns the frame; the station's extent
  on screen is [`space.md`](space.md) · Slot 7.
- **Angle.** Level; no high or low angle.
- **Height.** The head on the fifth wafer from the window's first frame to its last, at
  (622.7, 1317.4) px.
- **Lens · distance.** One fixed lens, the station stand: ×1.00 from the window's first frame
  to f640, then the hold's push to ×1.10 over f640–712, inside `stage3/K11`'s bound.
- **Path and states.**
  - *Arrive (the carry, f608–623).* The node's own arrival ([`choices.md`](choices.md) · C35): the camera travels
    with the head from slot 6's station to its own, thirty-one units up the curve, and neither
    the magnification nor the aim changes — the stack holds its place on the film while the
    world streams past it.
  - *Hold.* The frame holds; wafers fall in beneath the six, each sooner than the last, and the
    column rises. The hold is the device doing the moving, not the camera, save the push.
  - *Leave (the take-off).* The column rises out of the frame's top by f714, dissolving as it
    goes under the HUD's band; the foot is still in the frame at the end.
- **Speed.** Reference, measured: a still, under 22 px/s by the star dots; the fit fails over
  the whole phase, and the capture cannot separate a camera ride from the pillar's own rise
  (`camera.md` § 2 row 6; ledger row · Slot 7). Ours, designed: a hold under the Volume
  near-hold band (under 22 px/s; stage 1 · Volume, near-hold while it grows or folds); no
  travel. The stillness check is the star dots' drift across the hold. Any travel a later
  probe finds is written in this row before the node is built (`stage3/K11`). Ours: the
    approach is the head's dash — the star field takes the shutter's top tier and streams — with
    the carried stack at 0 px on the film ([`../runtime/log.md`](../runtime/log.md) · L21); the hold is a still, the head at one place to
    0.1 px; and the column's own rise runs 15 px a frame at k64 to 25.6 at k111, never a pitch
    in a frame.
- **Zoom.** The reference fit produces no zoom; ours carries none in the approach, then the
  hold's push to ×1.10.
- **Roll.** The reference fit produces no roll; ours carries none.
- **Focus.** The hold is crisp on the stack; no focus rack is named. The top slices read
  against the dark void.
- **Motion blur.** The hold is crisp; the rain overlay drifts under the void's bound. Tier
  per move is owed to the camera/post task at the open. The stars and the head's glow take
  the smear; the HUD never (`frame.md` · Motion look, Shutter).
- **Anchors.** The HUD holds its fixed slots. The head stands on the fifth wafer of the carried
  six through the window — slot 6's own park — while the column rises past it; in the reference
  the head rides the top of the column and leaves off the top (`head_runs.csv` stretch 8 M to
  f583; stretch 9 P f585–587 at 288,100; M f588 at 290,79, offscreen top).
- **Occlusions.** The born wafers land in beneath the carried six; rain is
  the overlay above the world, below the HUD. No far plane reads behind the pillar.
- **Transition out.** The column takes off out of the top, and slot 8's dash starts from the
  push's end — ×1.10, the head at its park — with no offset to drop. In the reference the head
  free-falls from the top into slot 8 (`camera.md` § 3, 20.0–20.7; stretch 13 P f622 at 260,23).
- **Why this move.** A still volume: the object performs upward, and a camera move would
  compete with the verb. What the camera gives is the carry — the one travel that says the stack
  is one object — and a push that tightens as the column accelerates ([`choices.md`](choices.md) · C37).

### The path curve

- **Frame.** Film world: x the curve's run, y its rise, z toward the viewer; the station
  frame at the head's point, its up `along` rotated by the roll (rig:
  [`stage1/design/camera.md`](../../stage1/design/camera.md) · *The rig, and the camera's own
  path*).
- **Station.** P(s = 0.9121) = (145.928, 83.534, 0); tangent 80.9°; roll +0.25°
  (*computed*).
- **Poses** (the table's row: `arrive f608–624 from ×1.00 to ×1.00`, `aim x −88, y 235`, a
  push to ×1.10 over f640–712):
  - **Start (f608).** Slot 6's last pose, to the pixel: the camera at slot 6's stand, the head
    at (622.7, 1317.4) px, ×1.00.
  - **Arrival (f624).** The same move on this station's stand — the same magnification, the
    same aim — the picture's roll turned from slot 6's tangent to this station's ([`../runtime/log.md`](../runtime/log.md) · L21).
  - **Hold (end = hold).** ×1.10 from f712, the aim unchanged.
- **Rule.** position = target + view/zoom: a dolly along the station's ray; the aim's offset is
  held in screen pixels; the track follows the head along the curve through the approach, and
  the device rides the head's live frame, so it does not move on the film.
- **d(t), v(t), a(t).** d = 15.4008/zoom: 15.40 u from f608 to f640, 14.00 u at f712; no crash.
- **Curvature.** κ_c(s) = 0.0018 u⁻¹ (a 543-unit radius); the dolly term is the push's, so κ(t)
  follows κ_c on the track and reads 0 in the hold, where the path is a point.
- **Length.** Track 31.9 u over the approach's sixteen frames — the head's dash, ≈ 60 u/s —
  then the push's 1.40 u of dolly.
- **Screen.** 180 px/unit at ×1.00, 198 px/unit at ×1.10 (rig base 179.9·zoom).
- **Smooth / broken.** Smooth through the dash; the derivative breaks at the gap's start, the
  arrival pulse and the push's end (position continuous, speed not). Frame receipts in
  [`evidence.md`](evidence.md) · Slot 7.
- **Measured / computed / designed.** The reference side is screen-only (`camera.csv`
  f561–615, ok 0/55: the fit fails outright; ledger row · Slot 7): a 3-D reference path is not
  recoverable, and the capture cannot separate a camera ride from the pillar's own rise. Ours:
  the approach and the hold are the table's row, posed in the rig and measured on the film ([`../runtime/log.md`](../runtime/log.md) · L21).
- **What the set pays for.** The wafer pillar affords only a near-hold while it grows upward;
  it has no depth to travel through, so no track is paid in the hold
  ([`space.md`](space.md) · Slot 7).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 7. Proof:
  [`evidence.md`](evidence.md) · Slot 7. Rig: stage1/design/camera.md · *The rig*. Decided by
  [`choices.md`](choices.md) · C11, C32; bound by [`constraints.md`](constraints.md) · K13, K14,
  K16, K17; reasons: [`rationale.md`](rationale.md) · C11.

## Slot 8 · ChatGPT, 2022.11 · designed

- **Owner.** [`plan.md`](plan.md) · *Staging and camera* · Slot 8;
  [`choices.md`](choices.md) · C12; [`constraints.md`](constraints.md) · K13, K14, K16, K17;
  [`rationale.md`](rationale.md) · C12.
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
- **Speed.** Reference, measured in the ledger row (`evidence.md` · Slot 9; `camera.md` § 2
  row 8): the arrival phase's fit fails; the locked-hold fit, the note's contested compound
  and the opening-frame probe are recorded there, with the capture's ambiguity. Ours,
  designed: a locked hold with a radial stream; no camera travel. The treadmill's speed is
  owed to the node line and the probe.
- **Zoom.** The fit's compounded zoom is recorded in the ledger row. Ours: no push and no
  pull — an interior with no far side gives neither a near nor a far to read.
- **Roll.** The fit's roll is recorded in the ledger row; ours carries no roll (rule 5).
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
  - **Hold (end = hold).** position (147.92, 135.87, 14.72), target (152.17, 134.28, 0), up
    (−0.019, 0.9998, 0), zoom 1.0, d 15.40 u; the end pose equals the hold.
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
- **Screen.** 180 px/unit at the hold (zoom 1; rig base 179.9·zoom); the crash reads
  395.8 px/unit (zoom 2.2; rig base 179.9·zoom); a point 6 u behind the station reads
  129.5 px at the hold, 213.1 px at the crash (*computed*).
- **Smooth / broken.** Smooth through the dash; the derivative breaks at the gap's start, the
  arrival pulse and the push's end (position continuous, speed not). Frame receipts in
  [`evidence.md`](evidence.md) · Slot 9.
- **Measured / computed / designed.** The reference side is screen-only (`camera.csv`
  f759–768, ok 0/10; f765–882, ok 10/118, thin fit; ledger row · Slot 9): a 3-D reference
  path is not recoverable. Our poses are computed from the rig; the locked hold is
  *designed*, not yet posed (`choices.md` · C17).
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
  [`stage1/design/camera.md`](../../stage1/design/camera.md) · *The rig, and the camera's own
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
  [`choices.md`](choices.md) · C14, C15; bound by [`constraints.md`](constraints.md) · K13, K14,
  K16, K17; reasons: [`rationale.md`](rationale.md) · C14, C15.

## The eight rules, applied or bent in this act

| Rule | Applied here | Bent here |
|---|---|---|
| 1 Hold while the device works | Slots 7, 8, 9, 10: the stack rises, the panel types, the racks stream, the chain folds, each under a held camera | Slot 6: the camera rises past the dome while the shell weaves — the device works and the camera moves, the act's one bend, following the recorded bends at AlphaGo's dive and skim (stage 1 · The eight rules) |
| 2 Two anchors: HUD and parked head | All five slots: the HUD holds its three fixed slots; the head parks on a point of the device and re-aims between parks | None in this act |
| 3 Ride the line between stations, keep the sky still | The four gaps follow the ride grammar: rise 6→7, rain warp 7→8, panel fall 8→9, flung tunnel 9→10; the star dots measure the sky, not the camera | None; the ride stays inferred where the reference's does |
| 4 Save real travel for vertical moves | Slot 6's rise is the act's real travel, vertical | Slot 7's upward stream is the stack's own rise; slot 10's leave is the bundle's own drop — neither is camera travel |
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
| Our windows, change steps, settled throw | [`film/timing.js`](../../../film/timing.js) · s06–s10 (read-only) |
