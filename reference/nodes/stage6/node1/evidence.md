# Slot 1 · Evidence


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
| 1 | f60 · f93 · f105 | 2.000 · 3.100 · 3.500 | f93 (3.10) [`reference/11_aesthetics/imagery/stills.csv`](../../../11_aesthetics/imagery/stills.csv); `work/evidence/s6-1.jpg` tiles f64, 72, 80, 93, 100, 111 | No set: black, sparse stars, vertical beam, head, year reel. f93 `obj` 0,294 → 455,694 (obj_n 1419) tracks the head and the year ink, not a set (*measured* on [`reference/03_motion/frames.csv`](../../../03_motion/frames.csv); *still* on `work/evidence/s6-1.jpg`, f93); head tip (154, 452), beam 138,436–169,467; head at (144, 461) from 3.2 s | [`reference/08_notes/camera.md`](../../../08_notes/camera.md) § 2 · row 0b (pull-back 1.9–2.2): +9,−255 px/s (peak 440), zoom −129 %/s (peak −227), roll −3 °/s [note]; [`reference/03_motion/camera.csv`](../../../03_motion/camera.csv) f57–66, ok 3/10, fit thin. Hold 2.2–3.5: −11,+7 px/s, zoom +4 %/s, roll 0 [note]; [`reference/03_motion/camera.csv`](../../../03_motion/camera.csv) f66–105, ok 14/40 (csv passing mean over f66–105: −11.1,+7.2 px/s) | [`reference/08_notes/camera.md`](../../../08_notes/camera.md) § 2 · row 0b, § 3 gap 1.9–2.4; [`reference/11_aesthetics/imagery/readings.md`](../../../11_aesthetics/imagery/readings.md) § 1; [`reference/06_script/script.md`](../../../06_script/script.md) § 0b; [`reference/07_timeline/nodes.csv`](../../../07_timeline/nodes.csv) idx 1 | `s01`, change null; f64–112, 2.133–3.733 | [`space.md`](space.md) · Slot 1 · T2.4; [`camera.md`](camera.md) · Slot 1 · T2.5 | The rewind's move starts at 1.5 s, before its 2.0 window; ours books the pull-back tail to this slot's first frames. The reference's large centred `1950` is our odometer reel, not a title; one reversed Perceptron slab is the only later device (`stage1/design/choices.md` · C8); the ring-burst close at the origin stands in for `stage2/C37` | probe only — not mounted |
