# Slot 19 · Evidence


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
| 19 | f2370 · f2445 · f2484 | 79.000 · 81.500 · 82.800 | f2445 (81.50) [`reference/11_aesthetics/imagery/stills.csv`](../../../11_aesthetics/imagery/stills.csv); `work/evidence/s6-19.jpg` tiles f2432, 2440, 2445, 2460, 2475, 2484 | No set: terrain fallen away; beam head and label on black, sparse stars. f2440 `obj` 0,225 → 411,815 (head + beam line); head parks (101, 443) 81.233–81.633, slides to (237, 427) | [`reference/08_notes/camera.md`](../../../08_notes/camera.md) § 2 · row 15 (climb 78.4–81.2): −60,+325 px/s (peak 687), zoom +42 %/s (×3.3; peak +82), roll +1 °/s [note]; [`reference/03_motion/camera.csv`](../../../03_motion/camera.csv) f2352–2436, ok 84/85 (csv dy 325.5 px/s). Hold 81.2–82.3: 0,+5 then +165,−67 px/s, zoom 0 then −52 %/s, roll 0 then +1 °/s [note]; [`reference/03_motion/camera.csv`](../../../03_motion/camera.csv) f2436–2469, ok 34/34 | [`reference/08_notes/camera.md`](../../../08_notes/camera.md) § 2 · row 15; [`reference/11_aesthetics/imagery/readings.md`](../../../11_aesthetics/imagery/readings.md) § 19; [`reference/06_script/script.md`](../../../06_script/script.md) § 15; [`reference/11_aesthetics/author/arrangement.md`](../../../11_aesthetics/author/arrangement.md) row 11; [`reference/07_timeline/nodes.csv`](../../../07_timeline/nodes.csv) idx 19 | `s19`, change null; f2432–2528, 81.067–84.267; `lines` from `timing.js` | [`space.md`](space.md) · Slot 19 · T3.4; [`camera.md`](camera.md) · Slot 19 · T3.5 | Every word on screen is ours: the two lines, no person line, no product name (`K8`, `stage1/design/choices.md` · C33); the reference's bold model name beside the head is not carried over; the reference's date holds to 82.8, ours fades into `HUD_EXIT` | designed |
