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
   yet built). Our slots are outline in the film: no still of a mounted slot exists yet, so our
   rows end `designed`. A probe's still is labelled *probe* — read against
   [`aesthetic.md`](../../../../stages/stage6/design/aesthetic.md) · *The look*, and it does not move a row off `designed`; only a
   mounted slot's still can.
6. The fifth change step (`focusEnd`) is read off the clock as committed in
   [`film/timing.js`](../../../../film/timing.js); a change to the clock's focus phase moves it, and
   the ledger is regenerated in that commit.

## The ledger
| 20 | f2484 · f2610, f2650 · f2682 | 82.800 · 87.000, 88.333 · 89.400 | f2610 (87.00) [`reference/11_aesthetics/imagery/stills.csv`](../../../11_aesthetics/imagery/stills.csv); `work/evidence/s6-20.jpg` tiles f2528, 2550, 2589, 2610, 2650, 2682 | The curve, face-on at the hold: f2610 `obj` 83,220 → 399,650 (65.8 % width, 50.5 % height); f2650 same. Edge-on arrival f2484: 2,218 → 384,851; f2550 disc 343,240 → 370,703 (5.6 % width) | [`reference/08_notes/camera.md`](../../../08_notes/camera.md) § 2 · row 16 (pull-back 82.3–83.9): +6,−85 px/s, zoom −64 %/s (×0.34), roll 0 [note]; [`reference/03_motion/camera.csv`](../../../03_motion/camera.csv) f2469–2517, ok 47/49 (csv dy −85.2 px/s). Warp 83.9–86.3: +249,−751 px/s (peak −1,030) then +44,−152, zoom −169 %/s (peak −262; ×0.052) then −41 (×0.69), roll 0 [note]; [`reference/03_motion/camera.csv`](../../../03_motion/camera.csv) f2517–2589, ok 62/73, fit thin. Hold 86.3–88.3: 0,−1 px/s, zoom −1 %/s, roll 0 [note]; [`reference/03_motion/camera.csv`](../../../03_motion/camera.csv) f2589–2649, ok 61/61 | [`reference/08_notes/camera.md`](../../../08_notes/camera.md) § 2 · row 16, § 5; [`reference/07_timeline/axis.md`](../../../07_timeline/axis.md) · *The closing curve*; [`reference/11_aesthetics/imagery/readings.md`](../../../11_aesthetics/imagery/readings.md) § 20; [`reference/08_notes/effects.md`](../../../08_notes/effects.md) E17; [`reference/06_script/script.md`](../../../06_script/script.md) § 16; [`reference/07_timeline/nodes.csv`](../../../07_timeline/nodes.csv) idx 20 | `s20`, change null; f2528–2688, 84.267–89.600 | [`space.md`](space.md) · Slot 20 · T4.6; [`camera.md`](camera.md) · Slot 20 · T4.7 | One 3D curve, no flat backdrop (`stage1/design/choices.md` · C27); the axis carries five dates only, no per-node pulse; tube brightness follows steepness, the only warm the beam's own; the reference's 2026 red halo is not our second red; the curve is the film's own module, read as the probe's copy (`K11`, [`choices.md`](../../../../stages/stage6/design/choices.md) · C23) | designed |
