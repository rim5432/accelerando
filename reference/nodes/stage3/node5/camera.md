# Slot 5 · Camera

> The camera for slot 5. Set: [`space.md`](space.md). Evidence: [`evidence.md`](evidence.md).

## Slot 5 · AlphaGo, 2016 · designed — T3.2 · C10, K14, K15, K17

### Compression against the reference

The reference's slot is **136 frames, f357–492, 4.500 s**; ours is **96 frames, f400–496,
3.200 s**. The mapping is uniform, not a restretched reference:

- **k = 96/136 = 0.7059**, and `t_ours = 400 + (t_ref − 357)·k`. Every beat below is that
  mapping; the reference's own units stay 480/852 capture (ours ×2.25 in x, ×2.2535 in y).

| Beat | Reference (f) | Ours (f) |
|---|---|---|
| incoming (no board, rain) | 357–371 | f400–410 |
| arrive (plate appears, contracts) | 372–378 | f411–415 |
| hold | 379–390 | f416–423 |
| push | 391–401 | f424–431 |
| dive | 402–407 | f432–435 |
| skim | 408–426 | f436–448 |
| macro | 427–441 | f449–459 |
| rise | 442–466 | f460–477 |
| out (void and rain only) | 467–492 | f478–495 |

- **The windows, re-keyed (`C25`).** The forty keys of the row solve the reference's own frames,
  not this uniform mapping, so the row's beats stand a little wider than the table's: the
  storyboard's line reads arrive f411–415, hold f416–425, push f426–437, dive f438–444,
  skim f445–451, macro f452–459, rise f460–477. The table keeps the design's compression and the
  bullets below the first read's windows; the path, its keys and their readings are the solved
  ones ([`../runtime/log.md`](../../../../stages/stage3/runtime/log.md) · L22, L25).
- **Shot size.** Two sizes in one node: the board hold is a medium on the whole slab; the skim
  and macro are the film's only macro, stones as bodies across the plain
  ([`space.md`](space.md) · Slot 5).
- **Angle.** Near-frontal through the hold: the near-edge over far-edge ratio R ≈ 1.03–1.06,
  not a trapezoid; the device stands level and the camera does not tilt it. The push is
  proximity-led; the dive is a pure rotation (no zoom); the skim slides across the plane at
  constant scale; the macro is a real descent; the rise lifts and backs so the slab is dragged
  out the bottom as one rigid body.
- **Height.** The stand park aims x 0, y +355 px below the station stand (**designed**, the row's `camera.aim` token; K17, K20) — the plate sits below the frame centre, its centre at (540, 1,164) on the reference, so the copy reads on the void above it. The low beats carry their own per-beat aim down (**designed**, each beat's `aimY` token in screen px below the stand, carried through the storyboard camera line and the generator; K17, K20): hold 0, push +20, dive +237, skim +675, macro −338, rise 0. The aim holds the head's glow clear of the subtitle band (bottom 732 px; halo top = head centre − 18·√zoom). Measured off the rig: f448 head 1,583.6 px, halo top 1,564.8; f455 head 1,267.4, halo top 1,248.0; f459 head 1,112.6, halo top 1,093.0 — the slot's lowest halo top is 1,093.0 @f459, all ≥ 732.
- **Lens · distance.** The macro stand at the skim; first numbers are the open's camera task
  to settle (`constraints.md` · K5, K11). Magnification peaks ×1.180, inside the K5 ×1.4 cap.
- **Path and states.** The reference state boundaries and inlier counts are the
  [`evidence.md`](evidence.md) ledger row's evidence only; the posed path below runs the
  compressed mapping above. The incoming and arrive beats are the node's change state
  (`film/timing.js` s05 `change`: clear 400, clearEnd 404, decode 408, arrive 416, focusEnd
  424), owned by the arrival grammar; the camera table carries the six active beats:
  - **Hold** f416–423: still on the whole board, level and near-frontal, easing to the stand
    magnification ×1.06.
  - **Push** f424–431: proximity-led; closes 3.6 % in-beat on top of the hold's settle, R moves
    under 1.2 %, no side face yet.
  - **Dive** f432–435: pure rotation, magnification flat; the plate pitches and rolls over the
    beat; the near edge still rides in frame through it.
  - **Skim** f436–448: a slide across the plane at constant scale, the aim travelling across
    the stones.
  - **Macro** f449–459: a real camera-only descent — the `boom` lowers the camera while the aim
    holds, not a rigid drop; the distance closes from the hold, the near side opens and the near
    stones read as ellipses (short of the reference's obliquity; see *Open choices*).
  - **Rise** f460–477: the camera translates up; magnification held flat, so the board does not
    shrink, and the slab drops out the bottom edge as one rigid body; the board's last pixel
    lands at f477.
  - **Out** f478–495: no board; void and rain only through the node's end at f496.
- **Speed.** Reference centroid travel per state is ledger evidence; our per-beat speeds and
  zoom rates are the measured rows in *The path curve* below, checked against the K11 bands.
- **Zoom.** Reference zooms per state are ledger evidence; ours are the table's beat zoom
  tokens, measured in the beat states below.
- **Roll.** The dive carries the one roll the look names this side of the film; the other beats
  stay roll-free. The roll is the row's target endpoint angle, reached over the dive's own
  frames and held by the beats after it (K15); no other beat carries a roll token.
- **Focus.** The depth blur lives only in the entrance (f411–415): the DOF radius runs
  DOF_RADIUS_MAX 26 → 0 over arrive f411 → hold f416 and is 0 from f416 onward (law: the
  arrive/hold beats route the window; the table's `change.focusEnd 424` feeds the pushFor hold
  only, not the radius). The stand settle — zoom 1.000 → 1.060, drop 1.6 u — was moved out of the
  hold into the arrive beat this pass, so the hold f417–423 poses motionless: slide 0.0 px/frame,
  one shutter instant, DOF radius 0 throughout. The arrive beat carries the settle (×1.000 →
  ×1.060, drop 1.6 u), the hold holds ×1.060 flat. f424 reads sharp (laplacian variance 979.4);
  f420's tan-mask laplacian (322.3) is diluted by the mask leaking to the starfield, not residual
  blur — the still shows single, defined stones. The dive carries the motion; the skim reads
  through the banded depth blur — near stones soften first, the far band never; the macro on the
  ring is crisp (`frame.md` · Motion look, Depth blur, Shutter).
- **Motion blur.** Dive and skim take the faster shutter tiers, the hold crisp; tier per move
  owed to the camera/post task at the open (`stage2/design/choices.md` · C31, C33).
- **Anchors.** The HUD's three fields keep their bands fixed. The head parks clear above the
  far rim at the board hold, rides low through the skim and macro, and leaves with the rise
  (`head_runs.csv` stretch 7).
- **Occlusions.** Near stones soften and leave the lower frame at the skim; the rim and slab
  edge are out of frame at the macro.
- **Transition out.** The rise lifts the camera as the board drops below; the rain leaves
  upward, leaning with the motion, and hands off to slot 6's near-hold
  (`STORYBOARD.md` · Frame 5, joins).
- **Why this move.** A board seen from above is a map, not a game
  (`STORYBOARD.md` · Frame 5 note). The hold keeps the map readable; the dive takes the
  camera onto the surface; the skim turns the stones into bodies; the macro on the ring names
  the staged move; the rise gives slot 6 its upward handoff. The sequence follows the
  station's affordance in [`space.md`](space.md) · Slot 5 — near-frontal whole board, then
  stone level, then lift away.

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station
  frame at the head's point, its up `along` rotated by the roll (the rig:
  [`stage1/design/camera.md`](../../../../stages/stage1/design/camera.md) · *The rig, and the camera's own
  path*).
- **Station.** P(s = 0.8599) = (137.590, 44.694, 0); the tangent at 73.4°, roll −1.64°
  (computed). The slot's track runs s 0.8078 → 0.8599.
- **Beat states** (measured off the headless rig sweep f304–496; stand geometry this module's,
  the frame ranges, zoom, roll, aimY and drop tokens the table's; checked against K5, K11,
  K15):

| Beat | Frames | Zoom | d closure | Track v (px/s) | Zoom rate | Roll | aimY / drop / boom |
|---|---|---|---|---|---|---|---|
| Arrive | f411–415 | ×1.000 → ×1.060 | 6.3 % closure | settled¹ | 3,626.36 %/s² | 0.00° | 0 / 1.6 u / 0 |
| Hold | f416–423 | ×1.060 → ×1.060 | 0.0 % flat | 0.0² | 0.00 %/s | 0.00° | 0 / 1.6 u / 0 |
| Push | f424–431 | ×1.060 → ×1.100 | 3.6 % | 437.7 | 45.52 %/s | 0.00° | +20 / 1.8 u / 0 |
| Dive | f432–435 | ×1.100 → ×1.100 | −0.4 % | 466.1 | 0.00 %/s | 3.90° peak (29.3 °/s) | +237 / 2.2 u / 0 |
| Skim | f436–448 | ×1.100 → ×1.100 | −0.3 % | 376.3 | 0.00 %/s | 3.90° held | +675 / 2.8 u / 0 |
| Macro | f449–459 | ×1.100 → ×1.180 | 7.2 % in-beat; 15.6 % from the stand³ | 550.6 | 62.32 %/s | 3.90° held | −338 / 0 / 0.9 u |
| Rise | f460–477 | ×1.180 → ×1.180 | −0.4 % (flat) | 2,008.0 | 0.00 %/s | 3.90° held | 0 / 0 / 0, up 4.6 u |

¹ The arrive beat's first frames ride the arrival recoil and DOF pull-in (arrive 416, focusEnd
424); the v/zoom-rate peak there is the arrival's, not the settled state.
² The hold poses flat at the stand magnification ×1.060 from its first interior frame; the only
slide at f416 is the arrive recoil tail, f417–423 slide 0.0 px/frame on one shutter instant.
³ Distance basis: stand d 15.401 u at ×1.000; macro plateau d 12.994 u = 15.6 % closed from the stand,
10.0 % from the settled hold d 14.430 u. Reference closes 14.4 % from its hold.

- **Band check (K11).** Push 45.52 %/s sits in the dive/punch band (+35 to +270 %/s); the
  dive and skim hold zoom flat at 0 %/s (rotation and glide, no lens move); the skim's
  376.3 px/s is inside the lateral-glide band 158–563 px/s; the rise's 2,008.0 px/s vertical
  sits in the lift/drop band 517–2,025 px/s, magnification held flat at 0.00 %/s — the board
  leaves by the camera translating up, not by shrinking; macro 62.32 %/s is a descent dolly,
  not a near-hold grow. Roll moves only on the named dive.
- **Frame measurements** (off the captured stills, analyzer `work/stage3/s05/analyze.py`; R =
  near edge over far edge):

| Frame | Beat | R | Board W × H | Edges (top / bot / left / right, px @1080×1920) | Side band⁴ | Ring semi-axes⁵ | Head centre / halo top | Read |
|---|---|---|---|---|---|---|---|---|
| f411 | arrive | — | device entry ×1.26, camera ×1.000 | — | 0 | — | — | camera does not multiply the device's contraction |
| f416 | arrive/hold | — | mask unreliable | inside the device's 1.26→1.00 settle; arrival recoil tail | 0 | — | — | boundary frame; f417 onward still |
| f420 | hold | mask leak | mask unreliable | tan mask leaks to starfield; still reads single defined stones, one instant | 0 | — | — | hold interior, DOF radius 0, slide 0.0 |
| f424 | hold | 0.999 | 86.2 % × 48.4 % | 664 / 1,594 / 67 / 998, centre (532, 1,129) | 0 | — | — | near-frontal, margins on all four edges, no side face; laplacian 979.4 |
| f448 | skim | 0.823 | 100.0 % × 47.6 % | 1,006 / 1,920 / 0 / 1,080 | 0 | — | 1,583.6 / 1,564.8 | constant-scale glide; near edge out the bottom |
| f455 | macro | 1.084 | 100.0 % × 64.0 % | 665 / 1,894 / 0 / 1,080 | 34.7 px⁴ | 402.6 × 403.6 (ratio 1.01) | 1,267.4 / 1,248.0 | ring on the key seat; near edge still in frame |
| f459 | macro | 1.090 | 100.0 % × 65.2 % | 493 / 1,744 / 0 / 1,080 | 34.5 px⁴ | 411.8 × 411.1 (ratio 1.00) | 1,112.6 / 1,093.0 | plateau end; near edge still 176 px above the bottom |
| f477 | rise | — | no board contour | — | — | — | — | slab's last pixel, f477 |
| f478 | out | — | no board contour | — | — | — | — | void and rain |
| f480 | out | — | no board contour | — | — | — | — | void and rain⁶ |
| f495 | out | — | no board contour | — | — | — | — | void and rain⁶ |

² f416 and f420 sit inside the arrival settle; the tan mask leaks to the starfield on f420
(reads full width), so its edges and height are not reliable. The near-frontal read stands on
f424: probe2 R 1.011 @f455 / 0.991 @f459; the still's tan-mask quad ratio is a noisy proxy.
⁴ Side band from the slab's eight-corner projection probe (`work/stage3/s05/sweep/probe2.mjs`): the dark
near-side band between the top rim and the foot rim, film px @1080. The tan-mask detector returns 0
on every frame; the probe reads the geometry directly. Target 93 px @1080 (41.5 px capture).
⁵ Ring semi-axes from the same probe, circle R331 station px around the key seat, projected through the
live pose. Reference at the 68° obliquity: 331 × 124 semi-axes, ratio 0.375; ours reads ≈412 × 412,
ratio ≈1.00 — round, not foreshortened.
⁶ The head follower's ember glow and red trail still read at f480 and f495; that follower
  lives in the world/beam scope, not the camera, and is recorded here as an observation only.

- **Reference targets vs measured.** Hold (reference f380: top 689, bottom 1,638, left 54,
  right 1,026, plate 972 × 949, centre (540, 1,164), R ≈ 1.03, stone Ø45 px). Ours at f424:
  top 664, bottom 1,594, left 67, right 998, centre (532, 1,129), R 0.999 (probe2 1.011),
  86.2 % W × 48.4 % H — width on target, the centre reads ~35 px high and the height/stone stay
  light from perspective compression; stand zoom ×1.06, the push beat untouched. Skim (reference
  f420: top 1,048, full width): ours f448 top 1,006, full width, near edge out the bottom ✓ —
  42 px high, a recorded placement residual. Macro (reference f444: top 710, bottom 1,918, full
  width, band below): ours f455 top 665, bottom 1,894, full width; f459 top 493, bottom 1,744 —
  45 px high at f455, and the near edge still 176 px above the bottom at f459 rather than fully
  out. Arrive: the device carries its own 1.26× → 1.000 contraction f411→416; the camera arrive
  beat now carries the settle to ×1.060, so the two do not multiply.
  Push distance −9.2 % (ours −3.6 % in-beat on top of the hold's settle) ✓; R change under 1.2 % ✓; no side face ✓.
  Dive: edge scale within a few percent (ours −0.4 %, zoom flat) ✓; roll +3.9° (ours 3.90°) ✓;
  pitch +11.8° — the rig has no pitch token, see *Open choices* below. Skim R ≈ 1.00 at constant
  scale (zoom flat ✓; R 0.823 on the still). Macro: distance −14.4 % from the hold (ours 10.0 %
  from the settled hold, 15.6 % from the stand — basis discrepancy recorded); view elevation
  28.1° → 16.9° above plane; side band 93 px @1080 (ours 34.5 px at f459, 34.7 px at f455); visible
  height 55–64 % of 1920 (still 64.0 % @f455, 65.2 % @f459 ✓); near edge y 1,894 @f455 in frame,
  1,744 @f459 still in frame (target out the bottom); ring
  331 × 124 semi-axes @1080, ratio 0.375 at 68° obliquity (ours 411.8 × 411.1, ratio 1.00 — round, not foreshortened);
  magnification ≤1.4 ✓ (×1.180). Rise: reference travel 348.7 px/s capture ≈ 786 px/s @1080; ours
  reads 2,008.0 px/s as a world-track speed proxy (different measure, see *Open choices*);
  magnification held flat 1.180 → 1.180 (0.00 %/s, within ±2 %); last pixel f477 ✓; nothing of
  the slab through f478–495 ✓.
- **Rule.** position = target + view/zoom: a dolly along the station's ray; the aim's offset held
  in screen pixels; the track follows the head along the curve through the dash law; the draw-back
  eases cubic-out and the push smoothstep (rig, stage 1 `camera.md` · *The easing, and where it
  breaks*).
- **d(t), v(t), a(t).** d = 15.4008/zoom: 15.401 u at the stand zoom 1.0, 14.430 u at the
  hold's stand magnification ×1.06; the arrival crash dollied to 7.000 u and back by the hold.
  v and a are zero in the hold; the beat v above is the rig's central-difference track speed in
  film px/s.
- **Curvature.** κ_c(s = 0.860) = 0.0059 u⁻¹, a 170-unit radius; the board sits just past the
  film's steepest bend, so the track here is nearly straight.
- **Smooth / broken.** Smooth through the dash; the derivative breaks at the gap's start, the
  arrival pulse, the breath and the push's end — position continuous, speed not. These are the
  module's phase frames, computed, not design values.
- **Sweep.** Headless rig sweep f304–496: 193 frames, 0 throws, 0 non-finite.
- **Measured, computed, designed.** The reference side is screen only; a 3-D reference path is
  not recoverable, and the reference pitch leans on a placeholder 800 px focal length
  (medium-low trust). The poses, d, κ_c and arc above are computed from the rig. The six-beat
  path — hold, push, dive with the one named roll, skim, macro, rise — is **designed**: its
  frame ranges, zoom tokens, the +3.9° roll and the per-beat aimY/drop offsets are the table's
  (`timing.js` s05 `camera.beats`), the rig's stand geometry is this module's, and the
  per-beat speeds, zoom ranges, roll, aimY/drop/boom offsets and head-centre minima above are
  **measured** off that rig. The path is posed by the rig's `beatPose`/`poseAt` and measured off it; what remains
  this module's is the stage-1 stand geometry (station stand, dolly law, lean). The stand park
  aim x 0, y +355 px and the beat aimY rows are **designed** table tokens; their resulting park
  and head screen y are **measured** off the rig.
- **Open choices the reference did not settle.**
  1. **Descent obliquity (closed in the final pass, see choice 9) — translation swept first.** The text below records the boom sweep that failed; the `elev` token later closed it. The macro uses a
     camera-only `boom` offset (position −Y, target/aim held; `drop`, which subtracts rigidly
     from target and position, was the wrong token for it). The boom channel was swept 0.9 →
     35 u on the f459 probe: off-normal θ rises 1.4° → 70.6° (B25 63.0°, ring 195.9 × 89.4
     ratio 0.46; B30 67.3°, 166.9 × 65.0 ratio 0.39; B32 68.8°, 157.4 × 58.0 ratio 0.37;
     B35 70.6°, 144.8 × 49.4), so the ring foreshortens in projection as the angle opens. But a
     vertical translation inflates the radial distance: on film the board undersizes and misframes
     (boom-down 33: f448 W68.8 % H25.4 %, f455 W50.5 % H14.7 %, f459 W43.8 % H12.0 %, near edge
     still mid-frame, and the void stars gather into dense large white discs); the boom-up sign
     flip goes edge-on/underside, stones clustered at one rim, broken. Within the ×1.4 zoom cap the
     dolly cannot close back enough to hold the board at that angle. The reference close low pass —
     view ~11° with the plate's face, ≈68° off normal, band 93 px, ring 331 × 124 ratio 0.375, near
     edge out the bottom — needs a view-pitch state (rotate around the across axis on a close arc)
     that the rig still has no token for; recorded as the same debt as choice 2. The measured pair
     is carried to the record rather than forced flat.
  2. **Dive pitch has no rig token.** The reference's +11.8° pitch trend trusts a placeholder
     focal length; our dive carries the roll endpoint only, and the pitch read comes out through
     the drop and aim, not a pitch state.
  3. **Hold width over the band, height on target (final readings).** f424 reads 1,021 px =
     94.5 % W × 932 px = 48.5 % H against the reference's 972 × 949 (90.0 % × 49.4 %). Height is
     on target; width is 6.5 points over `space.md`'s 88 % ceiling but inside the reference's own
     hold, so the band is stricter than the film it is drawn from — recorded, not tuned away by
     shrinking the plate below its reference size. Stone Ø 47–49 px against the 40.5–45 target
     follows the same +6 % in-plane scale.
  4. **Placement residual on the low beats.** The skim top edge reads 1,006 px against the
     reference 1,048 (42 px high); the macro f455 top reads 665 against 710 (45 px high), and the
     f459 near edge still sits 176 px above the bottom rather than fully out. The stand/aim was
     moved to place the hold on its reference centre; the low-beat aimY carries the residual, and
     the beat shapes were not changed to chase it.
  5. **Rise speed proxy.** The reference's 348.7 px/s is board-centroid content travel; our
     2,008.0 px/s is the rig's world-track position speed, not the same quantity. The two are
     reported as measured; a like-for-like rise speed would need a centroid tracker on the
     stills.
  6. **Head follower at the out beats.** The ember glow and trail still read at f480/f495; that
     follower is owned by the world/beam layer, outside the camera's file scope, and is flagged
     for that hand rather than moved here.
  7. **Hold settle moved into the arrive beat (closed this pass).** The stand settle (zoom
     1.000 → 1.060, drop 1.6 u) previously eased over the hold's own frames, keeping the
     4-instant shutter tier through f417–423 and reading soft at f420 (laplacian 86 vs 897.6 at
     f424). It was moved into the arrive beat: arrive f411–415 carries ×1.000 → 1.060 / drop 1.6,
     hold f416–423 holds ×1.060 flat. Probe: f417–423 slide 0.0 px/frame, one shutter instant,
     DOF radius 0; f424 laplacian 979.4. No post.js shutter override was needed.
  8. **Flat-board elevation token landed (fifth pass; the alignment it reported as owed is closed in
     choice 9).** The
     rebuilt device lies flat in the station's x–z plane, top face +y (`alphago.js`, L3); the
     camera's descent is now a view-pitch elevation rather than a translation. A per-beat `elev`
     token (degrees above the board plane) was added through the storyboard line → parser →
     `timing.js` → `beatPose`/`moveAt`/`poseAt`; the ray rotates on the station arc, so its
     length (the dolly distance) holds whatever the obliquity opens — no radial-distance inflation
     like the swept `boom`. Per-beat angles: arrive/hold/push 70°, dive 55°, skim 30°, macro/rise
     18°. Other slots keep the station default 9°. Sweep f304–496: 0 throws, 0 non-finite; lens
     zoom per beat unchanged from the fourth-pass table (arrive ×1.000→1.060, hold ×1.060 flat,
     push →×1.100, dive/skim ×1.100 flat, macro →×1.180, rise ×1.180 flat), max ×1.180 under
     the ×1.4 apparent-size cap.
     **Not yet measured on film.** The live root stand still poses the old face-on plate: the
     f420 hold reads a left-edge wireframe sliver, and the f455/f448 low beats read a plain tan
     slab with no lattice, stones or ring on the rendered face. The headless probe mounts the
     device once to the arrive station frame (`stationFrameAt` at arrive+1, the world.html
     convention); its baked +y normal is perpendicular to the arrive ray by construction, so a
     camera that orbits the board from 70° to 18° across the leaves the baked normal behind — the
     probe projects the top edge-on at the hold and face-on at the macro, the reverse of the
     reference. The device's children read on the probe stand (33 stones inside the hold bbox), so
     this is a rig/mount orbit alignment, not a missing mesh. The flat-board targets stand as
     designed: hold ≈950 × 892 px, R 1.03; macro strip ≈340 px tall, band ≈95 px, far edge ≈710
     px, ring 331 × 102 (ratio ≈0.31), apparent macro ≈×1.14–1.18 of hold, last pixel f477.
     Obliquity, band, edge y, ring semi-axes and hold laplacian were deferred at the fifth pass;
     choice 9 carries the measured values taken after the alignment closed.
- **What the set pays for.** A board with a rim affords a push along the normal to the rim, then a
  slide in the plane; the pieces give the macro scale, so the low skim reads the stones as bodies
  ([`space.md`](space.md) · Slot 5; stage 1 `camera.md` · *What each family's path is*).
- **Where the rest is.** Set: [`space.md`](space.md) · Slot 5. Proof: [`evidence.md`](evidence.md)
  · Slot 5. Rig: stage 1 `camera.md` · *The rig*. Decided by C10, admitted as a block by C13;
  C14's slot 5 path posed and measured; bound by K6, K14, K15, K17, K20, K21; reasons:
  [`rationale.md`](../../../../stages/stage3/design/rationale.md) · R31, R34, R35, R26.
### The path as tracked — T3.2 · C22, K5, K14, K15, K21

Decided by `C22`; this block is the measured path in the rig's items (`K21`), not a second
decision over it. It replaces the beat states above, which stay as the record of the designed
path (`C10`, `C14`).

- **Frame.** The board's own: x across its files, y its normal, z toward its near side — the
  world's axes set at the head's park ([`film/systems/camera.js`](../../../../film/systems/camera.js)
  · `deviceFrame`), the board's centre at `x -90, z 762` from it. A length is in px of the board;
  its face is 950 px square.
- **The law replaced.** No dolly and no zoom: the lens is the rig's, 38°, and every pose is a key.
- **The keys.** Ours, with the original's frame by k = 96/136; the camera's place over the board
  and the pitch of its axis; the far edge's height in the picture at its left and right, in the
  original's 480 × 852 pixels, as the path draws it and as the original's own frame shows it:

| Ours | Original | Place (x, height, z) | Pitch | Far edge, ours | Far edge, original |
|---|---|---|---|---|---|
| f409 | f407.9 | the rig's law | — | — | — |
| f410 | f371.8 | 60, 1,660, −150 | 90° | — | the board not yet in the picture |
| f411 | f372.6 | 103, 2,199, 84 | 80° | 329, 327 | 328, 331 |
| f416–424 | f379.7–391.0 | 41, 2,824, 271 — still | 80° | 310, 309 | 308, 309 |
| f429 | f398.1 | 75, 2,683, 305 | 79° | 303, 300 | 304, 304 |
| f437 | f409.4 | 430, 1,390, 457 | 61° | 189, 299 | 169, 270 |
| f441 | f415.1 | 721, 505, 438 | 25° | 291, 434 | 282, 434 |
| f443 | f417.9 | 723, 403, 527 | 16° | 398, 505 | 377, 499 |
| f445 | f420.8 | 725, 291, 611 | 8° | 465, 540 | 469, 546 |
| f448 | f425.0 | 749, 216, 668 | 6.5° | 440, 494 | 440, 493 |
| f451 | f429.2 | 760, 165, 648 | 9° | 344, 390 | 345, 389 |
| f459 | f440.6 | 764, 155, 679 — the macro, still f431–441 | 10.5° | 308, 349 | 304, 347 |
| f465 | f449.1 | 769, 177, 718 | 9.7° | 341, 387 | 347, 389 |
| f470 | f456.2 | 781, 189, 748 | 4.1° | 470, 517 | 502, 545 |
| f474 | f461.8 | 784, 182, 736 | −4.5° | 655, 698 | 631, 675 |
| f477 | f466.1 | 794, 149, 686 | −13.1° | 828, 861 | 833, 873 |
| f490–494 | — | the rig's law, still from f474 | 6.7° | — | stars only |

- **Speed.** The push closes 2,824 → 1,390 px in eleven of ours; the dive falls 1,390 → 505 px
  in four, then 505 → 165 in ten; the rise tilts 24° in seventeen with a carry under 80 px. Between
  the keys the speed is the cubic's own; no number of speed is typed into the film.
- **Focus and blur.** Sharp in the hold; the near band opens from f428, is 10 px by f446 and 13 at
  the macro, and closes by f474 — the device's curve (`C22` · 5), the point of focus the move's seat.
- **Break frames.** f410 the whip, f437 the dive's start, f452 the seat, f477 the board's last
  frame, f490 the law's stand.
- **Measured, computed, designed.** Place, axis and far edge at the keys: measured off the
  original, its named stones within 5 px. The cubics between: the rig's. f410's pose, the nod it
  hides, the exit from f477 to f490 and the blur's curve: designed. The rise's poses are its
  motion taken from the macro's pose, not absolute: its own first solve stands 100 px off the
  macro's, the far side alone having fixed that one (`C22` · 6).
- **What is not matched.** The lens, the slab's side at the macro's left, the nod of the
  original's f410–413 (`C22` · 6). The head's park on the board at the hold is the rig's, not
  read here.
- **Where the rest is.** Proof: [`evidence.md`](evidence.md) · Slot 5 · The camera against the
  original. Reasons: [`rationale.md`](../../../../stages/stage3/design/rationale.md) · R42.

### The path as tracked, second read — T3.2 · C25, K5, K14, K15, K21

Decided by `C25`; this block replaces the keys above, which stand as the first read. Measured the
same way: the far edge's height in the original's 480 × 852 at x = 40 and x = 440, read on stills of
the film at this change alone and paired with the original's frames.

- **The keys.** Forty, ours f409–494: the rig's law at f409; the board's first frame at f410 — the
  whip is a cut, so the arrival's pose stands from f410 and f411's blur is the cut's, not a flight's;
  the tracked poses to f451, each read at the exposure's centre (0.2 of the original's frame early); f452
  the macro's own, so the beat's first frame is still; f456 and f460 the macro again; the rise carried
  by the macro's move (`CARRY`); f490 and f494 the law's stand.
- **What changed against the first read.** The arrival's pose is the original's arrival, not the whip's
  tail (the first read's f411 sat 60–78 px low); f419–424 are keyed from a solve the first read had no
  keys for; the macro is keyed at f452, not f456 (the first read's first macro frame stood 35 px low
  between two keys); the dive's keys hold the fall's acceleration instead of easing out of it; the rise's
  keys carry the macro's move.
- **The measured pairs.**

| Ours | Original | Far edge, ours | Far edge, original | Difference |
|---|---|---|---|---|
| f411 | f372.6 | — | — | the arrival: all smear, no edge to read |
| f413 | f375.4 | 316.8, 314.0 | 318.0, 317.8 | 1.2, 3.8 |
| f415 | f378.3 | 312.8, 309.3 | 310.6, 308.6 | 2.2, 0.7 |
| f420 | f385.3 | 308.1, 309.8 | 309.9, 308.8 | 1.8, 1.0 |
| f424 | f391.0 | 316.3, 309.6 | 309.6, 309.0 | 6.7, 0.6 |
| f435 | f406.6 | 238.8, 252.5 | 228.0, 252.7 | 10.8, 0.2 |
| f445 | f421.0 | 475.2, 538.7 | 474.4, 539.3 | 0.8, 0.6 |
| f451 | f429.2 | 349.6, 386.3 | 345.5, 383.0 | 4.1, 3.3 |
| f452 | f431.0 | 308.5, 347.0 | 304.9, 341.7 | 3.6, 5.3 |
| f459 | f441.0 | 304.6, 343.4 | 309.0, 344.9 | 4.4, 1.5 |
| f463 | f446.0 | 327.2, 363.2 | 324.1, 360.2 | 3.1, 3.0 |
| f468 | f453.0 | 416.6, 455.7 | 408.1, 445.4 | 8.5, 10.3 |

- **The board's own numbers**, at the hold (f424 against the original's f391): the stones 20 px wide
  against 19; the lattice 2 px against 2; the wood's median BGR 130, 179, 210 against 135, 175, 199.
- **The ring** is an opaque band of `paper`: 106 px at its open — 2.25 cells — running out to 250 px by
  f463, half-width 5 → 11; at f453 the band across the seat's row is 108 px, at f459 45 against the
  original's 47 at its f441; gone by f463, where the original's last readable is 23 px at its f446.
- **The move's stone** hangs 385 px from f424 to f436.6, then down the seat's vertical to the board at
  f452.2; it is 20 px wide at the hold, like the rest.
- **What is not matched.** The ring's inner edge is softer than the original's; the stone against the sky
  is black on black where the original's is a lit grey smudge, so the hang reads only once it is over
  the board's face; the arrival's own frame is a smear no edge can be read from; the dive's and the
  rise's ends keep 8–10 px; the slab's side still stands lower at the macro's left (the lens, `C22` · 6).
- **Where the rest is.** Proof: [`evidence.md`](evidence.md) · Slot 5 · The camera against the original
  (second read). Reasons: [`rationale.md`](../../../../stages/stage3/design/rationale.md) · R45.
