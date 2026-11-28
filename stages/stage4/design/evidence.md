# Stage 4 · Evidence

The proof of correspondence for the five slots of act *The field*. One ledger row per slot:
the original's frames and times, the still, the set observed, the measured camera row, the RE
source, our side, the difference, the status. This page decides nothing; a decision a row
implies is a row of [`choices.md`](choices.md), a thing it needs true is a row of
[`constraints.md`](constraints.md), and a reason belongs to [`rationale.md`](rationale.md).

The reference is evidence, not a model. Frames are the capture's 480 × 852 clock (× 2.25 for
ours); times are seconds from the first frame. `measured` rows come from the motion CSVs and
`camera.md` § 2; `still` readings come from the sheets under `work/evidence/` (gitignored, not
committed). Our windows and change steps are [`film/timing.js`](../../../film/timing.js) ·
s06–s10, read-only. The fifth change step, `focusEnd`, is read off the clock as committed in
`film/timing.js`; a change to the clock's focus phase moves it, so the ledger is regenerated
in that commit. A slot whose row lacks its arrival, hold and departure frames admits no
camera row (stage 1 · K16).

**Owner.** Read by [`plan.md`](plan.md) · T1.1, T1.4; entered through · *Design pages* and
*Staging and camera*.
Admitted by [`choices.md`](choices.md) · C9; bound by [`constraints.md`](constraints.md) ·
K17; answered in [`rationale.md`](rationale.md) · C9, K17. The status `designed` is a build
state — nothing has been built — not a measurement claim.

The Camera measured cell quotes two kinds of number and never conflates them. The note's
(`camera.md` § 2 row n, its phase t0–t1) is tagged `[note]`, quoted with the phase it counted:
dx, dy px/s, zoom %/s, roll °/s. Ours stands separately as `camera.csv` f a–b, ok n/N, where n
counts frames with `inliers ≥ 0.5` over N. Our means are over the passing frames, converted
from the per-frame row: dx, dy ×30 → px/s; `roll_deg` ×30 → °/s; the `zoom` scale fraction
×3000 → %/s (not ×30). Where our recomputation over that range differs from the note by more
than a tenth, the bracket says so; where fewer than a third of the frames pass, the note's
phase value is the only speed and the cell says the fit is thin. No mean is attributed to a
range that does not produce it.

## Ledger

| Slot | Original frames (arrive · hold · leave) | Times (s) | Still | Set observed (bbox at hold, capture px) | Camera measured (`[note]` = `camera.md` § 2 row, its phase; ours = `camera.csv` f range, ok n/N, recomputed) | RE source (§§) | Our frames (`timing.js` change; slot f0–f1) | Our set and camera | Difference | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| 6 · Transformer, 2017 | f495 · f522 · f557 | 16.50 · 17.400 · 18.567 | f522, 17.400 s (`stills.csv` idx 6) | Lattice dome over strut base, title plane beneath; f522 bbox (0, 283)–(479, 851), union 99.8 %W incl. tracer arc and beam; dome proper right-of-centre, middle band (`s4-6.jpg`) | § 2 row 5. Rise eases out (16.1–17.7) `[note]`: −113, +333 px/s to 16.5 then +24, −3; zoom −12 then −3 %/s; roll −1 then 0 °/s; ok 14/49. `reference/03_motion/camera.csv` f483–531, ok 14/49 — fit thin (under a third pass); recomputed over passing frames: dx −24.8, dy +117.1 px/s; zoom −6.5 %/s; roll −0.4 °/s; the note's phase value is the only speed. Rise past the dome (17.8–18.6) `[note]`: +69, +225 px/s easing +450→+90; zoom −1 %/s; roll −3.3 °/s; ok 23/25. `reference/03_motion/camera.csv` f534–558, ok 23/25; recomputed: dx +68.9, dy +224.5 px/s; zoom −1.0 %/s; roll −3.3 °/s, matches. | `reference/08_notes/camera.md` § 2 row 5, § 3 gaps 15.7–16.4 and 17.8–18.9; `readings.md` § 6; `scenes.md` node 6; `script.md` § 5; `effects.md` E5, E13; `tracks.md` row 133 | change 496/500/504/512/517; slot f496–608, 16.533–20.267; camera null | [`space.md`](space.md) · Slot 6 (Volume: eleven word-nodes and the attention's arcs); [`camera.md`](camera.md) · Slot 6 (the swoop onto the hold, the settled push ×1.07, the lift) | Ref 2.2 s; ours 3.733 s. The set is the person's re-design and not the reference's: a sentence of eleven words with the arcs a public Transformer gives it, where the reference weaves a white lattice dome; the copy change stands (foundation claim → operation claim); the arrival is the slot's own swoop, not the film's ×2.2 crash (`C28`); leave: the sentence sinks out the bottom. | designed |
| 7 · GPT-3, 2020 | f561 · f573 · f614 | 18.70 · 19.100 · 20.467 | f573, 19.100 s (`stills.csv` idx 7) | Hollow column of fine vertical lines, open ring crown, rain overlay; f573 bbox (55, 593)–(298, 851), 50.6 %W, band 69.6 %–100 %H (`s4-7.jpg`) | § 2 row 6. Still (18.7–20.6) `[note]`: under 22 px/s by the star dots (`stars`); zoom and roll —; fit fails. `reference/03_motion/camera.csv` f561–615, ok 0/55: the fit fails outright, no mean produced. The capture cannot separate a camera ride from the column's own rise. | `reference/08_notes/camera.md` § 2 row 6, § 3 gap 20.0–20.7; `readings.md` § 7; `scenes.md` node 7; `script.md` § 6; `tracks.md` row 134 | change 608/612/616/624/629; slot f608–720, 20.267–24.000; camera null | [`space.md`](space.md) · Slot 7 (Volume, the only still volume; our copied wafer stack); [`camera.md`](camera.md) · Slot 7 (held camera, stack rises past). Seam read against the mount ([`choices.md`](choices.md) · C32, C34; [`../runtime/log.md`](../runtime/log.md) · L18): the head's anchor moves 0.92 px between f607 and f608 (dx 0.78 / dy 0.48), against the f624 projected target 1.59 / 1.98 px; the white seams read 0.13 % apart in luma, the ember 0.17 %; the lower wafer alone matches s06's wafer at template NCC 0.9714, outline IoU 0.9593; at one pose the ember reads 95.27 against the white seam 241.79, white over red 2.54. | Ref 1.9 s, odometer walks 2018→2022 in five ticks; ours 3.733 s, date holds 2020, no walk. The carried six-wafer stack and the rain kept; the reference's shell and ring refused. Leave: stack exits the top. | designed |
| 8 · ChatGPT, 2022.11 | f621 · f702 · f746 | 20.70 · 23.400 · 24.867 | f702, 23.400 s (`stills.csv` idx 8) | Dark rounded panel, input bar, send place, typed question; f702 bbox (1, 242)–(391, 851), 81.2 %W, band 28.4 %–100 %H (`s4-8.jpg`) | § 2 row 7. Panel scales in (20.7–21.3) `[note]`: −16, −1 px/s; zoom +4 %/s; roll 0; ok 4/19 — fit thin. `reference/03_motion/camera.csv` f621–639, ok 4/19; recomputed: dx −16.1, dy −0.6 px/s; zoom +3.6 %/s; roll +0.9 °/s. Hold with slow push, then panel drop (21.4–24.8) `[note]`: 0, +2 then +4, +453 px/s (peak 1,107); zoom +2.6 %/s compound ×1.07 then +10; roll 0; ok 100/103. `reference/03_motion/camera.csv` f642–746, ok 100/105; recomputed: dx −0.1, dy +47.4 px/s; zoom +3.1 %/s; roll 0.0 °/s. Head free-fall (256,36)→(85,613) in 0.5 s; park (83,616). | `reference/08_notes/camera.md` § 2 row 7, § 4 row 7; `readings.md` § 8; `scenes.md` node 8; `script.md` § 7; `effects.md` E8, E11; `tracks.md` row 135 | change 720/724/728/736/741; slot f720–848, 24.000–28.267; camera: the settled push, see [`camera.md`](camera.md) · Slot 8 | [`space.md`](space.md) · Slot 8 (Flat station; panel in the station band, typed strings in the screen band); [`camera.md`](camera.md) · Slot 8 (frontal hold + slow push; panel drops out bottom) | Ref 4.4 s; ours 4.267 s. Panel translucent, stars through; ours opaque, one top inner shadow. Ref question and reply; ours one question, no reply bubble; the 100M figure demoted to an attributed world string. The settled push kept; see [`camera.md`](camera.md) · Slot 8. Leave: panel drops out the bottom. | designed |
| 9 · Aurora, 2023 | f759 · f810 · f893 | 25.30 · 27.000 · 29.767 | f810, 27.000 s (`stills.csv` idx 9) | Ring of rack slabs around an unresolved dust core, seen from inside; f810 bbox (0, 215)–(479, 851), 99.8 %W, band 25.2 %–100 %H; wall at the perimeter, core centre, no far side (`s4-9.jpg`; inside-ring crop `s4-9-core.jpg`) | § 2 row 8. Tunnel arrives (25.3–25.6) `[note]`: fit fails; head enters from the left at about 490 px/s. `reference/03_motion/camera.csv` f759–768, ok 0/10: fit fails outright. Locked inside the ring (25.5–29.4) `[note]`: fit says +415, −136 px/s; zoom +142 %/s; roll −26 °/s; ok 10/118 — fit thin. `reference/03_motion/camera.csv` f765–882, ok 10/118; recomputed: dx +415.2, dy −136.2 px/s; zoom +142.2 %/s; roll −26.2 °/s, matches the note. The note's own compounded ×316 `[note]` does not reproduce from this range: the frame-by-frame product is ×1.589 over both passing and all frames; the mean-rate compound does not reproduce under the row's passing-frames convention. ×316 is the note's contested figure, not our measurement. *Inferred* treadmill: camera locked, racks stream outward, ring still; head parked (174, 426) 26.2–27.3. Opening-frame probe reading (basis: the opened frames f765–875; no committed table; `work/evidence/s4-9-core.jpg`, `s4-camera-means.txt`): dust centroid x 202.8–230.4, y 446.0–455.3, holds centre. | `reference/08_notes/camera.md` § 2 row 8, § 3 gap 29.4–29.9; `readings.md` § 9; `scenes.md` node 9; `script.md` § 8; `effects.md` E14, E9, E3; `tracks.md` row 136 | change 848/852/856/864/869; slot f848–976, 28.267–32.533; camera null | [`space.md`](space.md) · Slot 9 (Interior; depth band has no far side); [`camera.md`](camera.md) · Slot 9 (locked hold, radial stream; inferred treadmill, status in this row) | Ref 4.9 s, generic compute race 2022.12→2024.09, 22 month ticks; ours 4.267 s, one named machine, three settled counts. Month walk refused; reference radial-warp exit refused, the flung-tunnel leave kept. Ring, unresolved core, interior hold and treadmill kept. Leave: tunnel flung off as a streaked mass. | designed |
| 10 · AlphaFold, 2024.10 | f900 · f948 · f1010 | 30.00 · 31.600 · 33.667 | f948, 31.600 s (`stills.csv` idx 10) | Tube chain: wide zigzag at arrival, contracting to a folded bundle; f948 bbox (59, 236)–(419, 851), 75.0 %W, band 27.7 %–100 %H; free ends lower-left (`s4-10.jpg`; fold read at f900 zigzag, f930 mid-fold, f948 folded) | § 2 row 9. Tunnel flung off; chain drawn; hold (29.4–31.0) `[note]`: +3, +3 px/s; zoom +1 %/s; roll 0; ok 16/49 — fit thin. `reference/03_motion/camera.csv` f882–930, ok 16/49; recomputed: dx +2.8, dy +2.6 px/s; zoom +0.9 %/s; roll +0.3 °/s. Near-hold then release (31.0–34.4) `[note]`: +5, −8 px/s (peak 121); zoom +4 (peak +17) then +4; roll 0 then +2 °/s; ok 67/103. `reference/03_motion/camera.csv` f930–1011, ok 65/82; recomputed: dx −2.8, dy +1.0 px/s; zoom +4.9 %/s; roll −0.3 °/s. Head: the note `[note]` § 2 row 9 says it rises 352 px to (79, 471); that 352 does not reproduce from `reference/03_motion/head_runs.csv`. Recomputable: reappearance f895 at (53, 735); stretch 15 M f896–903 climbs (58, 688)→(76, 473), 216 px straight-line, 215 px vertical; stretch 21 M f972–1002 tracks right to (407, 453), 69 px; the tangle drops lower-left. | `reference/08_notes/camera.md` § 2 row 9, § 3 gap 34.0–34.4; `readings.md` § 10; `scenes.md` node 10; `script.md` § 9; `effects.md` E13, E8, E6; `tracks.md` row 137 | change 976/980/984/992/997; slot f976–1120, 32.533–37.333; camera null | [`space.md`](space.md) · Slot 10 (Volume, tube chain); [`camera.md`](camera.md) · Slot 10 (near-hold through the fold, release and drop; lower-left drop hand-off, no focus-out) | Ref 3.9 s; ours 4.800 s. Ref blue soft-shaded tube with green and yellow ends; ours `strand` tube, no second biological colour. Reference focus-out exit refused; the lower-left drop kept. Drawn chain, self-fold, slow turn kept. Leave: tangle drops lower-left to slot 11's root. | designed |

## Departures from the reference

- **Copy.** Every slot's claim is ours, from `stage1/C13`–`C17`; the reference's Chinese
  HUD strings are evidence, not our copy (`script.md` § 5–9).
- **Date walks.** Slots 7 and 9 refuse the reference's odometer walk (five ticks; twenty-two
  month ticks); ours holds one date per slot.
- **Slot 8's figure.** The 100M-in-two-months adoption number stays an attributed world
  string, not the subtitle's claim; its on-screen wording is owed to the copy layer.
- **Slot 9's identity.** The generic compute race is replaced by the named Aurora with its
  three counts (`stage1/C16`; `STORYBOARD.md` Frame 9, mark *replaced*).
- **Materials.** Slot 8's panel is opaque where the reference's is translucent; slot 10's
  chain takes `strand` where the reference's is a blue biological tube with two end colours.
- **Exits.** Slot 9 refuses the reference's radial-warp exit; slot 10 refuses the focus-out;
  both leave by the device dropping or flinging off, per the storyboard joins.

## What the capture cannot settle

- **Slot 7.** The fit fails over f561–615 (ok 0/55); the star dots under 22 px/s cannot
  separate a camera ride from the pillar's own rise. Our side carries the stack with the head,
  then holds the camera and lets the column rise; the hand-off is measured frame-level, not
  argued ([`../runtime/log.md`](../runtime/log.md) · L21), and the ambiguity is recorded here, not resolved by adding travel.
- **Slot 9.** The locked-hold fit clears 10 of 118 frames. The note's own compounded ×316
  `[note]` does not reproduce over `reference/03_motion/camera.csv` f765–882 (product ×1.589;
  the mean-rate compound does not reproduce under the row's passing-frames convention). The
  treadmill is inferred from the opening's fixity and the radial rack streak, not measured
  as a camera hold; the inference and its status stand in this row.
- **Thin fits.** Slot 6's ease-out phase (14/49), slot 8's scale-in (4/19) and slot 10's
  draw-and-hold (16/49) pass fewer than a third of their frames; in each the note's phase
  value is the only speed, and the bracket's recomputation is not carried as ours.

## Unresolved

None. All six frames per slot were read from the source capture: last frame of the incoming
gap, arrival, canonical still, second hold, departure, next slot's first. Slot 9's ring was
read from inside on its own crop tile; slot 10's fold was read at three states (unfolded
zigzag, mid-fold, folded bundle). No frame failed to decode.

## Sources

| What | Where |
|---|---|
| Reference windows, stills, pulses | [`reference/07_timeline/nodes.csv`](../../../reference/07_timeline/nodes.csv) idx 6–10; [`stills.csv`](../../../reference/11_aesthetics/imagery/stills.csv) |
| Measured camera rows, gaps, parks | [`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md) § 2 rows 5–9, § 3, § 4 |
| Per-frame geometry, head, HUD | [`reference/03_motion/frames.csv`](../../../reference/03_motion/frames.csv), [`camera.csv`](../../../reference/03_motion/camera.csv), [`head_runs.csv`](../../../reference/03_motion/head_runs.csv), [`hud.csv`](../../../reference/03_motion/hud.csv) |
| Our windows, change steps, settled throw | [`film/timing.js`](../../../film/timing.js) · s06–s10 (read-only) |
| Still sheets | `work/evidence/s4-6.jpg`, `s4-7.jpg`, `s4-8.jpg`, `s4-9.jpg`, `s4-9-core.jpg`, `s4-10.jpg`, `s4-camera-means.txt` (gitignored) |
| Per-node reading and limit | [`readings.md`](../../../reference/11_aesthetics/imagery/readings.md) § 6–10; [`scenes.md`](../../../reference/11_aesthetics/imagery/scenes.md) nodes 6–10 |
