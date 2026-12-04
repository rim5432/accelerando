# Slot 21 · Evidence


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
   yet built). Slots 0, 1 and 21 are probe only — not mounted in the film: their probes exist, but
   no still of a mounted slot does, so their rows end `probe only — not mounted`. A probe's still is
   labelled *probe* — read against
   [`aesthetic.md`](../../../../stages/stage6/design/aesthetic.md) · *The look*, and it does not move
   a row off `probe only — not mounted`; only a mounted slot's still can.
6. The fifth change step (`focusEnd`) is read off the clock as committed in
   [`film/timing.js`](../../../../film/timing.js); a change to the clock's focus phase moves it, and
   the ledger is regenerated in that commit.

## The ledger
| 21 | f2682 · f2712 · f2738 | 89.400 · 90.400 · 91.267 | f2712 (90.40) [`reference/11_aesthetics/imagery/stills.csv`](../../../11_aesthetics/imagery/stills.csv); `work/evidence/s6-21.jpg` tiles f2688, 2700, 2712, 2724, 2730, 2738 | The island again: arrival disc f2682 314,215 → 378,851 (13.3 % width); canopy f2700 236,215 → 479,538 (50.6 %); level-out f2712 0,215 → 479,851; last f2738 0,215 → 479,851 — bbox matches f0 | [`reference/08_notes/camera.md`](../../../08_notes/camera.md) § 2 · row 17 (dive 88.4–90.4): −116,+342 px/s (peak 1,355), zoom +80 %/s (peak +427; ×57), roll 0 [note]; [`reference/03_motion/camera.csv`](../../../03_motion/camera.csv) f2652–2712, ok 38/61 (csv dy 341.7 px/s). Level-out 90.4–91.3: +2,+700 px/s easing to +390, then 0,+150, zoom +52 then +26 %/s, roll +2 then −7 °/s [note]; [`reference/03_motion/camera.csv`](../../../03_motion/camera.csv) f2712–2738, ok 11/27 (csv dy 700.5 px/s) | [`reference/08_notes/camera.md`](../../../08_notes/camera.md) § 2 · row 17, § 5; [`reference/11_aesthetics/imagery/readings.md`](../../../11_aesthetics/imagery/readings.md) § 21; [`reference/08_notes/effects.md`](../../../08_notes/effects.md) E18; [`reference/06_script/script.md`](../../../06_script/script.md) § 17; [`reference/07_timeline/nodes.csv`](../../../07_timeline/nodes.csv) idx 21 | `s21`, change null; f2688–2739, 89.600–91.300 | [`space.md`](space.md) · Slot 21 · T5.4; [`camera.md`](camera.md) · Slot 21 · T5.5 | The reference's seam is nearly continuous in speed; ours is taken continuous in position and in speed (`C3`, `K3`), checked last four against first four; no caption marks the return; the canopy smear wears the dive's fullest shutter tier, owed to the wearing layer (`stage2/C31`) | probe only — not mounted |
