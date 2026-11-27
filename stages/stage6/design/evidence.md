# Stage 6 · Evidence — each node read against the original

> Five slots, one seam. Where this page and the film disagree, the film wins. Every camera row
> below sits on a ledger row that cites frames at arrival, hold and departure; an unreadable
> frame would be `unresolved` and the slot's camera would stay open. The reference is evidence,
> not our audience: the constructed readers in `correspondence.md` are its own dossier.
>
> **Reads.** Plan: [`plan.md`](plan.md) · T1.6, T2.5, T3.5, T4.7, T5.3, T5.5. Admitted:
> [`choices.md`](choices.md) · C9. Bound: [`constraints.md`](constraints.md) · K18. Why:
> [`rationale.md`](rationale.md) · C9, K18.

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
   [`aesthetic.md`](aesthetic.md) · *The look*, and it does not move a row off `designed`; only a
   mounted slot's still can.
6. The fifth change step (`focusEnd`) is read off the clock as committed in
   [`film/timing.js`](../../../film/timing.js); a change to the clock's focus phase moves it, and
   the ledger is regenerated in that commit.

## The ledger

| Slot | Original frames (arrive · hold · leave) | Times (s) | Still | Set observed (bbox at hold, capture px) | Camera measured (§ 2 note phase; [`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv) f range, ok) | RE source (§§) | Our frames (`timing.js`; slot f0–f1) | Our set and camera | Difference | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | f0 · f18, f30 · f60 (f63) | 0.000 · 0.600, 1.000 · 2.000 (2.100) | f18 (0.60) [`reference/11_aesthetics/imagery/stills.csv`](../../../reference/11_aesthetics/imagery/stills.csv); `work/evidence/s6-0.jpg` tiles f0, 18, 30, 45, 57, 63 | Island terrain, ground level: f18 `obj` 0,215 → 479,851 (100.0 % width); f30 same. Pull-back disc f63: 0,311 → 253,711 (52.7 % width); f62 0,288 → 299,723 (62.3 %) | [`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2 · row 0 (fly-through 0.0–1.5): 0,+150 px/s at first, up to −210,+150, zoom —, roll — [note]; [`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv) f0–45, ok 6/45, fit thin. Drop 1.5–1.9 [note]: one frame passes; [`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv) f45–57, ok 1/13, fit thin. Pull-back tail 1.9–2.2 [note]: +9,−255 px/s (peak 440), zoom −129 %/s (peak −227), roll −3 °/s; [`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv) f57–66, ok 3/10, fit thin | [`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2 · row 0, § 5; [`reference/11_aesthetics/imagery/readings.md`](../../../reference/11_aesthetics/imagery/readings.md) § 0; [`reference/06_script/script.md`](../../../reference/06_script/script.md) § 0; [`reference/07_timeline/nodes.csv`](../../../reference/07_timeline/nodes.csv) idx 0 | `s00`, change null; f0–64, 0.000–2.133 | [`space.md`](space.md) · Slot 0 · T1.5; [`camera.md`](camera.md) · Slot 0 · T1.6 | Ours is a 64-frame reserve; the year fades at frame 42, no title, no subtitle; the strata cone under the disc is our own answer (`C4`, `K9`); the reference's daylight reading is kept as our dawn tokens | designed |
| 1 | f60 · f93 · f105 | 2.000 · 3.100 · 3.500 | f93 (3.10) [`reference/11_aesthetics/imagery/stills.csv`](../../../reference/11_aesthetics/imagery/stills.csv); `work/evidence/s6-1.jpg` tiles f64, 72, 80, 93, 100, 111 | No set: black, sparse stars, vertical beam, head, year reel. f93 `obj` 0,294 → 455,694 (obj_n 1419) tracks the head and the year ink, not a set (*measured* on [`reference/03_motion/frames.csv`](../../../reference/03_motion/frames.csv); *still* on `work/evidence/s6-1.jpg`, f93); head tip (154, 452), beam 138,436–169,467; head at (144, 461) from 3.2 s | [`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2 · row 0b (pull-back 1.9–2.2): +9,−255 px/s (peak 440), zoom −129 %/s (peak −227), roll −3 °/s [note]; [`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv) f57–66, ok 3/10, fit thin. Hold 2.2–3.5: −11,+7 px/s, zoom +4 %/s, roll 0 [note]; [`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv) f66–105, ok 14/40 (csv passing mean over f66–105: −11.1,+7.2 px/s) | [`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2 · row 0b, § 3 gap 1.9–2.4; [`reference/11_aesthetics/imagery/readings.md`](../../../reference/11_aesthetics/imagery/readings.md) § 1; [`reference/06_script/script.md`](../../../reference/06_script/script.md) § 0b; [`reference/07_timeline/nodes.csv`](../../../reference/07_timeline/nodes.csv) idx 1 | `s01`, change null; f64–112, 2.133–3.733 | [`space.md`](space.md) · Slot 1 · T2.4; [`camera.md`](camera.md) · Slot 1 · T2.5 | The rewind's move starts at 1.5 s, before its 2.0 window; ours books the pull-back tail to this slot's first frames. The reference's large centred `1950` is our odometer reel, not a title; one reversed Perceptron slab is the only later device (`stage1/design/choices.md` · C8); the ring-burst close at the origin stands in for `stage2/C37` | designed |
| 19 | f2370 · f2445 · f2484 | 79.000 · 81.500 · 82.800 | f2445 (81.50) [`reference/11_aesthetics/imagery/stills.csv`](../../../reference/11_aesthetics/imagery/stills.csv); `work/evidence/s6-19.jpg` tiles f2432, 2440, 2445, 2460, 2475, 2484 | No set: terrain fallen away; beam head and label on black, sparse stars. f2440 `obj` 0,225 → 411,815 (head + beam line); head parks (101, 443) 81.233–81.633, slides to (237, 427) | [`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2 · row 15 (climb 78.4–81.2): −60,+325 px/s (peak 687), zoom +42 %/s (×3.3; peak +82), roll +1 °/s [note]; [`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv) f2352–2436, ok 84/85 (csv dy 325.5 px/s). Hold 81.2–82.3: 0,+5 then +165,−67 px/s, zoom 0 then −52 %/s, roll 0 then +1 °/s [note]; [`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv) f2436–2469, ok 34/34 | [`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2 · row 15; [`reference/11_aesthetics/imagery/readings.md`](../../../reference/11_aesthetics/imagery/readings.md) § 19; [`reference/06_script/script.md`](../../../reference/06_script/script.md) § 15; [`reference/11_aesthetics/author/arrangement.md`](../../../reference/11_aesthetics/author/arrangement.md) row 11; [`reference/07_timeline/nodes.csv`](../../../reference/07_timeline/nodes.csv) idx 19 | `s19`, change null; f2432–2528, 81.067–84.267; `lines` from `timing.js` | [`space.md`](space.md) · Slot 19 · T3.4; [`camera.md`](camera.md) · Slot 19 · T3.5 | Every word on screen is ours: the two lines, no person line, no product name (`K8`, `stage1/design/choices.md` · C33); the reference's bold model name beside the head is not carried over; the reference's date holds to 82.8, ours fades into `HUD_EXIT` | designed |
| 20 | f2484 · f2610, f2650 · f2682 | 82.800 · 87.000, 88.333 · 89.400 | f2610 (87.00) [`reference/11_aesthetics/imagery/stills.csv`](../../../reference/11_aesthetics/imagery/stills.csv); `work/evidence/s6-20.jpg` tiles f2528, 2550, 2589, 2610, 2650, 2682 | The curve, face-on at the hold: f2610 `obj` 83,220 → 399,650 (65.8 % width, 50.5 % height); f2650 same. Edge-on arrival f2484: 2,218 → 384,851; f2550 disc 343,240 → 370,703 (5.6 % width) | [`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2 · row 16 (pull-back 82.3–83.9): +6,−85 px/s, zoom −64 %/s (×0.34), roll 0 [note]; [`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv) f2469–2517, ok 47/49 (csv dy −85.2 px/s). Warp 83.9–86.3: +249,−751 px/s (peak −1,030) then +44,−152, zoom −169 %/s (peak −262; ×0.052) then −41 (×0.69), roll 0 [note]; [`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv) f2517–2589, ok 62/73, fit thin. Hold 86.3–88.3: 0,−1 px/s, zoom −1 %/s, roll 0 [note]; [`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv) f2589–2649, ok 61/61 | [`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2 · row 16, § 5; [`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md) · *The closing curve*; [`reference/11_aesthetics/imagery/readings.md`](../../../reference/11_aesthetics/imagery/readings.md) § 20; [`reference/08_notes/effects.md`](../../../reference/08_notes/effects.md) E17; [`reference/06_script/script.md`](../../../reference/06_script/script.md) § 16; [`reference/07_timeline/nodes.csv`](../../../reference/07_timeline/nodes.csv) idx 20 | `s20`, change null; f2528–2688, 84.267–89.600 | [`space.md`](space.md) · Slot 20 · T4.6; [`camera.md`](camera.md) · Slot 20 · T4.7 | One 3D curve, no flat backdrop (`stage1/design/choices.md` · C27); the axis carries five dates only, no per-node pulse; tube brightness follows steepness, the only warm the beam's own; the reference's 2026 red halo is not our second red; the curve is the film's own module, read as the probe's copy (`K11`, [`choices.md`](choices.md) · C23) | designed |
| 21 | f2682 · f2712 · f2738 | 89.400 · 90.400 · 91.267 | f2712 (90.40) [`reference/11_aesthetics/imagery/stills.csv`](../../../reference/11_aesthetics/imagery/stills.csv); `work/evidence/s6-21.jpg` tiles f2688, 2700, 2712, 2724, 2730, 2738 | The island again: arrival disc f2682 314,215 → 378,851 (13.3 % width); canopy f2700 236,215 → 479,538 (50.6 %); level-out f2712 0,215 → 479,851; last f2738 0,215 → 479,851 — bbox matches f0 | [`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2 · row 17 (dive 88.4–90.4): −116,+342 px/s (peak 1,355), zoom +80 %/s (peak +427; ×57), roll 0 [note]; [`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv) f2652–2712, ok 38/61 (csv dy 341.7 px/s). Level-out 90.4–91.3: +2,+700 px/s easing to +390, then 0,+150, zoom +52 then +26 %/s, roll +2 then −7 °/s [note]; [`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv) f2712–2738, ok 11/27 (csv dy 700.5 px/s) | [`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2 · row 17, § 5; [`reference/11_aesthetics/imagery/readings.md`](../../../reference/11_aesthetics/imagery/readings.md) § 21; [`reference/08_notes/effects.md`](../../../reference/08_notes/effects.md) E18; [`reference/06_script/script.md`](../../../reference/06_script/script.md) § 17; [`reference/07_timeline/nodes.csv`](../../../reference/07_timeline/nodes.csv) idx 21 | `s21`, change null; f2688–2739, 89.600–91.300 | [`space.md`](space.md) · Slot 21 · T5.4; [`camera.md`](camera.md) · Slot 21 · T5.5 | The reference's seam is nearly continuous in speed; ours is taken continuous in position and in speed (`C3`, `K3`), checked last four against first four; no caption marks the return; the canopy smear wears the dive's fullest shutter tier, owed to the wearing layer (`stage2/C31`) | designed |
| seam | f2738 → f0 | 91.267 → 0.000 | `work/evidence/s6-seam.jpg` tiles f2738, 0, 1, 2, 3, 4 | World region both sides: f2738 `obj` 0,215 → 479,851; f0 `obj` 0,215 → 479,851; terrain, cliff and sky stand together | Star-drift reading, not a camera fit: [`reference/03_motion/stars.csv`](../../../reference/03_motion/stars.csv) seam drift, f2738 → f0, row *Seam: last frame to first*: dx 0.42, dy 6.6 px/frame (12.5, 198.0 px/s), response 0.445, mad 21.1 luma (p10 21.1, p90 21.1). Opening head pairs f0→f1: dy 5.04 px/frame (151.1 px/s), mad 16.8; f1→f2 5.54. Tail pairs f2737→2738: dy 12.74 (382.1); f2730–2738 tail pairs 20.99 → 12.74 | [`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 5; [`reference/08_notes/effects.md`](../../../reference/08_notes/effects.md) E18; [`reference/03_motion/stars.csv`](../../../reference/03_motion/stars.csv) seam, head-pair and tail-pair rows | seam check: f2738 against f0–f4; frames kept under `runtime/` (`K10`) | [`camera.md`](camera.md) · Slot 21 · T5.5, seam; [`space.md`](space.md) · The island, once · T5.4; seam measure `plan.md` · T5.3 | Position continuous: dx near zero, the world-region luma 21.1 sits inside the opening's own pair band (16.8–29.8). Speed is not quite continuous in the capture: 6.6 across the seam against 5.04 on the opening's first pair, and 12.74 on the last tail pair — a step of about three frames' worth of the dive's slowing, small beside the dive but not zero. Our build closes that step (`K3`); until the seek test runs, the match is a design claim, not a measured ours-side row | measured (reference; star drift); ours `designed` |

## Where our node departs

- **Slot 0.** The reference opens on daylight; ours keeps the dawn world tokens, and the year
  fades in late and low with no title or subtitle. The strata cone under the disc is our own
  answer to an open item the capture leaves undecided; the reference's underside is neither
  confirmed geometry nor trail.
- **Slot 1.** The reference reads its stop as a large centred `1950`; ours reads the same stop
  as the odometer's own reel in the HUD's slot. One later object — the reversed Perceptron slab
  — is kept out of time; no recap montage is carried over. The camera's move begins before the
  node's window; ours keeps that early start and books its tail across the slot boundary.
- **Slot 19.** The reference signs a tool's proper name, with a smaller person line beneath;
  ours signs the method and the check, and names no person and no product. The climb, the hold
  and the pull-back are kept; every word on screen is our own.
- **Slot 20.** The reference's curve carries small node markers that pulse in turn and a red
  halo on 2026; ours carries the five dates, no marker pulse, and one emissive tube whose
  brightness follows the steepness. The curve is built as an object of the 3D scene, not a flat
  backdrop.
- **Slot 21.** The reference lands with a small step in speed at the seam; ours lands with one
  path continuous in position and in speed. The dive's smear is kept, but its shutter tier is
  owed to the wearing layer. No title announces the return.

## What the capture cannot settle

- Whether the camera or the device moves in the lifts and in the rewind's pull-back, where the
  star dots are still but the content has parallax ([`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md), *What the capture cannot
  decide*).
- What the reference's underside columns under the island are — geometry or a trail — at 1.9 s,
  55.9–57.4 s and 89.5–90.3 s ([`reference/08_notes/open-questions.md`](../../../reference/08_notes/open-questions.md) § 8).
- Whether the curve decides where each scene sits or how long it lasts; no generating formula
  has been found ([`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md) · *What is not established*).
- The fitted shape of the curve; no parameters are fitted ([`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md) · *What is not
  established*).
- Where the camera is on the curve during each scene; the reveal is consistent with riding it,
  and nothing measures it ([`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md) · *What is not established*).

## Sources

| What | Where |
|---|---|
| The measured camera rows, anchors, gaps, arc | [`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2, § 3, § 4, § 5 |
| Per-frame camera, set bbox, head, seam | [`reference/03_motion/camera.csv`](../../../reference/03_motion/camera.csv), [`reference/03_motion/frames.csv`](../../../reference/03_motion/frames.csv), [`reference/03_motion/head_runs.csv`](../../../reference/03_motion/head_runs.csv), [`reference/03_motion/stars.csv`](../../../reference/03_motion/stars.csv) |
| The stills and their readings | [`reference/11_aesthetics/imagery/stills.csv`](../../../reference/11_aesthetics/imagery/stills.csv), [`reference/11_aesthetics/imagery/readings.md`](../../../reference/11_aesthetics/imagery/readings.md) § 0, 1, 19–21 |
| The nodes, the script, the effects, the curve | [`reference/07_timeline/nodes.csv`](../../../reference/07_timeline/nodes.csv), [`reference/06_script/script.md`](../../../reference/06_script/script.md) § 0, 0b, 15–17, [`reference/08_notes/effects.md`](../../../reference/08_notes/effects.md) E16–E18, [`reference/07_timeline/axis.md`](../../../reference/07_timeline/axis.md) |
| The arrangement side, not the constructed readers | [`reference/11_aesthetics/author/arrangement.md`](../../../reference/11_aesthetics/author/arrangement.md), [`reference/11_aesthetics/correspondence.md`](../../../reference/11_aesthetics/correspondence.md) |
| Our windows and copy | [`film/timing.js`](../../../film/timing.js) `s00`, `s01`, `s19`, `s20`, `s21`, `lines`, `HUD_EXIT` |
| The evidence sheets | `work/evidence/s6-0.jpg`, `s6-1.jpg`, `s6-19.jpg`, `s6-20.jpg`, `s6-21.jpg`, `s6-seam.jpg` |
