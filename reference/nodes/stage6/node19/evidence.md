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
   yet built). Slots 19 and 20 are mounted in the stage's worktree, unlanded
   ([`choices.md`](../../../../stages/stage6/design/choices.md) · C33): their readings are labelled *probe* — read against
   [`aesthetic.md`](../../../../stages/stage6/design/aesthetic.md) · *The look* — and their rows end `mounted, unlanded`; the land moves them.
   Slots 0, 1 and 21 remain `designed`.
6. The fifth change step (`focusEnd`) is read off the clock as committed in
   [`film/timing.js`](../../../../film/timing.js); a change to the clock's focus phase moves it, and
   the ledger is regenerated in that commit.

## The ledger
| 19 | f2370 · f2445 · f2484 | 79.000 · 81.500 · 82.800 | f2445 (81.50) [`reference/11_aesthetics/imagery/stills.csv`](../../../11_aesthetics/imagery/stills.csv); `work/evidence/s6-19.jpg` tiles f2432, 2440, 2445, 2460, 2475, 2484 | No set: terrain fallen away; beam head and label on black, sparse stars. f2440 `obj` 0,225 → 411,815 (head + beam line); head parks (101, 443) 81.233–81.633, slides to (237, 427) | [`reference/08_notes/camera.md`](../../../08_notes/camera.md) § 2 · row 15 (climb 78.4–81.2): −60,+325 px/s (peak 687), zoom +42 %/s (×3.3; peak +82), roll +1 °/s [note]; [`reference/03_motion/camera.csv`](../../../03_motion/camera.csv) f2352–2436, ok 84/85 (csv dy 325.5 px/s). Hold 81.2–82.3: 0,+5 then +165,−67 px/s, zoom 0 then −52 %/s, roll 0 then +1 °/s [note]; [`reference/03_motion/camera.csv`](../../../03_motion/camera.csv) f2436–2469, ok 34/34 | [`reference/08_notes/camera.md`](../../../08_notes/camera.md) § 2 · row 15; [`reference/11_aesthetics/imagery/readings.md`](../../../11_aesthetics/imagery/readings.md) § 19; [`reference/06_script/script.md`](../../../06_script/script.md) § 15; [`reference/11_aesthetics/author/arrangement.md`](../../../11_aesthetics/author/arrangement.md) row 11; [`reference/07_timeline/nodes.csv`](../../../07_timeline/nodes.csv) idx 19 | `s19`, change null; f2432–2528, 81.067–84.267; the lines typed a glyph a frame, line 1 f2436–2483, line 2 f2484–2523, the exit split over `HUD_EXIT` f2528–2548 (C36); mounted in the stage's worktree (C33) | [`space.md`](space.md) · Slot 19 · T3.4; [`camera.md`](camera.md) · Slot 19 · T3.5 | Every word on screen is ours: the two lines, no person line, no product name (`K8`, `stage1/design/choices.md` · C33); the reference's bold model name beside the head is not carried over; the reference's date holds to 82.8, ours leaves in the split exit; ours reaches the frame's centre by f2470, the original by about f2496; ours' head is off the top from f2539, the original loses it at 85.7 s (C37) | mounted, unlanded; the arrival's seam owed (`C42`, its numbers a re-take, `C44`) |

## The mount, beat by beat

The side-by-side on the same clock, every 16 frames (L19; the arrival, L20); ours read through
the real rig (posecheck, hudcheck — L17). Capture frames ≈ ours.

| Beat | The reference | Ours | The difference |
|---|---|---|---|
| The arrival | the last content has fallen away before f2400 — at 80.0 s the head is at 39 % W / 20 % H, still settling, the line bare but for its label; nothing is cut | slot 18's field in view at f2431 — the lower ~45 % of the frame under the head — and gone at f2432, one camera pose across it (posecheck) | one take is broken at the seam until `C42` is paid |
| The settle and the park | climb f2370–2436, hold f2437–2449; head (101, 443) = 21.0 % W / 52.0 % H | slot 18's rest held f2431–2432; the park (227, 998) = 21.0 % W / 52.0 % H, held f2446–2452 | the park's place matches at 21.0 / 52.0; the settle is the dolly law's smoothstep (C34) |
| The lines | the hold keeps only the label beside the line, at 72 % H | the two lines type from the clear a glyph a frame, line 1 f2436–2483, line 2 f2484–2523 | the copy is ours (`K8`, `stage1/design/choices.md` · C33); no person line, no product name |
| The centre | the head reaches the frame's centre by about f2496 | the centre (540, 960) from f2470, held to the seam | ours arrives by f2470 against about f2496 |
| The leave | pull-back f2450–2468, head to (237, 427); the head lost at 85.7 s | (564, 732) at f2534, off the top from f2539, `visible` off from `HUD_EXIT.f1` (f2549) | ours' head leaves with the warp's rush, before the reference's own loss; the anchor holds (C37, `K17`) |

**Re-take owed.** The arrival and settle rows above were measured on the pre-P6 `s18` (2026-12-02):
its field across the lower ~45 % of the frame at f2431, gone at f2432. `s18-v3` (landed `3e6e965`)
returns the island whole by f2414 (`stage5/L96`), so that arrival picture is not the film's any
more; the seam's numbers are owed a re-take before `C42`'s answers are put
([`choices.md`](../../../../stages/stage6/design/choices.md) · C44).
