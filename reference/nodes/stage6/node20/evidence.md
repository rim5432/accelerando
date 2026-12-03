# Slot 20 · Evidence


> This slot's row, from the act's five and one seam. Where this page and the film disagree, the film wins. Every camera row
> below sits on a ledger row that cites frames at arrival, hold and departure; an unreadable
> frame would be `unresolved` and the slot's camera would stay open. The reference is evidence,
> not our audience: the constructed readers in `correspondence.md` are its own dossier.
>
> **Reads.** Plan: [`plan.md`](../../../../stages/stage6/design/plan.md) · T1.6, T2.5, T3.5, T4.7, T5.3, T5.5. Admitted:
> [`choices.md`](../../../../stages/stage6/design/choices.md) · C9. Bound: [`constraints.md`](../../../../stages/stage6/design/constraints.md) · K18. Why:
> [`rationale.md`](../../../../stages/stage6/design/rationale.md) · C9, K18.

## How a row is read

1. Frames are taken from `reference/00_source/original.mp4` at 30 fps, 480 × 852, through
   `reference/09_scripts/stills.py` into six-tile sheets under `work/evidence/` (gitignored,
   nothing committed).
2. The set is read at the hold: its bbox is `frames.csv` `obj_x0…obj_x1, obj_y0…obj_y1`, in
   capture pixels; extent is the bbox's share of the 480 px width (±2 %).
3. The camera row keeps two readings apart. The § 2 note's per-phase speeds are the note's
   own: content x, y in px/s, zoom in %/s, roll in °/s, quoted with the phase the note
   counted. `camera.csv` stores dx, dy in px/frame (×30 → px/s), `roll_deg` in °/frame
   (×30 → °/s), `zoom` as a scale fraction per frame (×3000 → %/s); the reveal's ×1/75
   compounds per frame, and the loop's ×57 dive is built from zoom fractions ×3000, not ×30.
   Our f range and the `ok` count — frames with inliers ≥ 0.5 — stand separately; no mean
   is attributed to a range that does not produce it. Where the recomputation differs from
   the note by more than a tenth it is bracketed; where fewer than a third of the frames
   pass — the opening, the rewind, the axis warp — the note's phase value is the only speed
   and the cell says the fit is thin.
4. Capture pixels multiply by 2.25 for our 1080 × 1920 frame; a number below is stated in the
   space it was measured in.
5. A reading is labelled *measured* (read off the CSVs), *still* (read on a labelled tile),
   *inferred* (the capture cannot separate camera from device), or *designed* (our number, not
   yet built). Slots 19 and 20 are mounted in the stage's worktree, unlanded
   ([`choices.md`](../../../../stages/stage6/design/choices.md) · C33): their readings are labelled *probe* — read against
   [`aesthetic.md`](../../../../stages/stage6/design/aesthetic.md) · *The look* — and their rows end `mounted, unlanded`; the land moves them.
   Slots 0, 1 and 21 remain `designed`.
6. The fifth change step (`focusEnd`) is read off the clock as committed in
   [`film/timing.js`](../../../../film/timing.js); a change to the clock's focus phase moves it, and
   the ledger is regenerated in that commit.

## The ledger
| 20 | f2484 · f2610, f2650 · f2682 | 82.800 · 87.000, 88.333 · 89.400 | f2610 (87.00) [`reference/11_aesthetics/imagery/stills.csv`](../../../11_aesthetics/imagery/stills.csv); `work/evidence/s6-20.jpg` tiles f2528, 2550, 2589, 2610, 2650, 2682 | The curve, face-on at the hold: f2610 `obj` 83,220 → 399,650 (65.8 % width, 50.5 % height); f2650 same. Edge-on arrival f2484: 2,218 → 384,851; f2550 disc 343,240 → 370,703 (5.6 % width) | [`reference/08_notes/camera.md`](../../../08_notes/camera.md) § 2 · row 16 (pull-back 82.3–83.9): +6,−85 px/s, zoom −64 %/s (×0.34), roll 0 [note]; [`reference/03_motion/camera.csv`](../../../03_motion/camera.csv) f2469–2517, ok 47/49 (csv dy −85.2 px/s). Warp 83.9–86.3: +249,−751 px/s (peak −1,030) then +44,−152, zoom −169 %/s (peak −262; ×0.052) then −41 (×0.69), roll 0 [note]; [`reference/03_motion/camera.csv`](../../../03_motion/camera.csv) f2517–2589, ok 62/73, fit thin. Hold 86.3–88.3: 0,−1 px/s, zoom −1 %/s, roll 0 [note]; [`reference/03_motion/camera.csv`](../../../03_motion/camera.csv) f2589–2649, ok 61/61 | [`reference/08_notes/camera.md`](../../../08_notes/camera.md) § 2 · row 16, § 5; [`reference/07_timeline/axis.md`](../../../07_timeline/axis.md) · *The closing curve*; [`reference/11_aesthetics/imagery/readings.md`](../../../11_aesthetics/imagery/readings.md) § 20; [`reference/08_notes/effects.md`](../../../08_notes/effects.md) E17; [`reference/06_script/script.md`](../../../06_script/script.md) § 16; [`reference/07_timeline/nodes.csv`](../../../07_timeline/nodes.csv) idx 20 | `s20`, change null; f2528–2688, 84.267–89.600; the axis the five dates as things of the world (`C35`), the stand 711.0 u, `LENS.far` 1200 (`C40`); mounted in the stage's worktree (`C33`) | [`space.md`](space.md) · Slot 20 · T4.6; [`camera.md`](camera.md) · Slot 20 · T4.7 | One 3D curve, no flat backdrop (`stage1/design/choices.md` · C27); the axis carries five dates only, no per-node pulse; tube brightness follows steepness, the only warm the beam's own; the reference's 2026 red halo is not our second red; the curve is the film's own module (`K11`, [`choices.md`](../../../../stages/stage6/design/choices.md) · C23); ours' whole J stands by f2568, the original's by f2576; ours travels a bare line where the original passes glowing nodes, and the island disc at the top is owed (`C41`) | mounted, unlanded |

## The mount, beat by beat

The side-by-side on the same clock, every 16 frames (L19); ours read through the real rig
(posecheck, `path.mjs --read` — L17). Capture frames ≈ ours.

| Beat | The reference | Ours | The difference |
|---|---|---|---|
| The rush and the J | pull-back f2469–2517, warp f2517–2589; the line bends into a J at 85.3–85.7 s; the whole J stands by f2576 | the head off the top from f2539, the curve's top back in the frame about f2567, the rest eased in at f2589; the rush peaks 23.58 u/f at f2564 | ours' whole J stands by f2568 against f2576; the peak is the dolly law's ×20 rise (C34) |
| The travel | the reveal passes glowing nodes on the line: a white glow at 72 % H at f2512, a voxel island at the bottom of the frame at f2528, blue ringed discs at f2544–2560, one at the J's top from f2576 | a bare line: every device but the axis hidden from `HUD_EXIT.f0` (`C35`) | ours strips the travel to the curve; the island disc at the J's top is owed (`C41`) |
| The hold | the J 65.8 % × 50.5 %; the dates 1950 · 1970 · 1990 · 2010 white and 2026 red along the bottom at y ≈ 75.7 % H; an island disc at the J's top | the rest from f2588: the curve's box x 21.0–79.0 % W, y 26.0–75.0 % H; the dates along the bottom, 2026 at (854, 1485) = 77.3 % H, the one in paper | ours' hold reads x 21.0–79.0 % W against the original's 65.8 % width, and 26.0–75.0 % H against 50.5 %; the dates sit lower, 77.3 % H against ≈ 75.7 %; the disc at the top is owed (`C41`) |
| The still | dead hold f2589–2649; the dive from f2652 | the still from f2589 runs to f2688, until the dive lands (L19: 0.000 motion from f2592 to f2687) | ours holds the rest past the original's dive start; the dive is booked to slot 21 (`C41`) |
