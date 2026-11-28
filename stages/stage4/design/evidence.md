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
state — nothing has been built — not a measurement claim. The status `built · draft` says the node stands in `film/` and has been read on a draft
render ([`../runtime/log.md`](../runtime/log.md) · L22); the person has not judged it.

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
| 6 · Transformer, 2017 | f513 · f530 · f557 | 17.100 · 17.667 · 18.567 | f530, 17.667 s (read at native size on 2026-11-28; `stills.csv` idx 6) | A woven lattice cap over a dotted row of nodes; f530: crown (270, 307), the row under it at y 432 running off the left edge, the head at (252, 456); the cap 660 × 125 capture px, five times as wide as tall, its upper-left edge the bright part; at f556, risen past, crown y 451 and row y 619; f522 bbox (0, 283)–(479, 851), the union of dome, tracer arc and beam (`s4-6.jpg`) | § 2 row 5, and the capture read again on 2026-11-28. Still f488–f533: zero shift on every frame that fits (n 166–400), after a rise that decays +12.2, +11.0, +9.5, +9.0 capture px a frame over f484–487. Rise past the dome f534–f555: +8.7, +11.9, +13.6, +14.4 a frame inside four, then a decay to +0.6 — 170 px, 383 ours, and 55 to the right, 124 ours (`camera.csv`). Fling f557–f563: the dome's top row +4, +11, +22, +38, +55, +77, +106 capture px a frame, 9 → 239 ours, 313 px in seven. The head (`frames.csv` tip, ours): rises (171, 1794) → (334, 1052) over f496–f504, decelerating; glides right to (597, 1028) by f532; sinks with the row to (759, 1472) by f554; swings to (480, 1291) by f569 | `reference/08_notes/camera.md` § 2 row 5, § 3 gaps 15.7–16.4 and 17.8–18.9; `readings.md` § 6; `scenes.md` node 6; `script.md` § 5; `effects.md` E5, E13; `tracks.md` row 133; `reference/03_motion/camera.csv` f484–f563; `reference/03_motion/frames.csv` f496–f569 | change 496/500/504/512/520; slot f496–608, 16.533–20.267; camera arrive f496–512 eased out; rise f586–608 up 2.4 u, elev 28°, kick; aim x −80, y 0 | [`space.md`](space.md) · Slot 6 (a row of words on an oval under a woven cap); [`camera.md`](camera.md) · Slot 6 (the crossing, the still, the rise past, the fling). Computed from the rig on 2026-11-28: the head rises (540, 1632) → (616, 1090) over f496–512 with no dip; the crown at (163, 782), the row at y 1027–1090; the rise sinks the head 1090 → 1427 — +2, +12, +24, +33, +35 … +2 px a frame — and lifts the camera 6.5° → 25.8° over its aim; the fling carries the dome's station 1427 → 1532 at f612 → 1968 at f615 while the head rides (612, 1427) → (602, 1258) → (616, 1319). The shell: 110 arcs on one half-ellipsoid 1488 × 520 × 300 px; the query asks k1–16, the weave runs k14–50 ([`choices.md`](choices.md) · C39, C40) | Ref 2.2 s; ours 3.733 s: the still is 74 frames against the reference's 46, and the risen dome rests 4 frames against the reference's 1–2. The head parks where the reference's glides 285 px along its row. The dome is the attention a public Transformer gives eleven words, where the reference's lattice is unlabelled; ours is a cap of the reference's proportion, read from the same edge. The rise sinks 337 px against 383 and does not shift right; our fling carries the dome out at about 145 px a frame where the reference's accelerates 9 → 239. The copy change stands. The entry and the fling keep the head on the film in every frame | built · draft |
| 7 · GPT-3, 2020 | f568 · f586 · f590 | 18.933 · 19.533 · 19.667 | f586, 19.533 s (read at native size on 2026-11-28; `stills.csv` idx 7) | Hollow column of fine lines, leaning 8° to the right, its open ring an ellipse seen from above: f586 ring x 176–370, y 194–317 capture px, the shaft widening to ≈ 302 at the frame's bottom, the head at (294, 108) above the ring; rain; f573 bbox (55, 593)–(298, 851), 50.6 %W, band 69.6–100 %H (`s4-7.jpg`) | § 2 row 6. Still f568–f624: zero shift on every frame that fits (n 347–400); the fit fails only over the column's own frames. The column and the head, read on 2026-11-28 (`frames.csv` tip; ours px): the ring's centre 1251 at f568 → 1316 at f574 → 943 at f578 → ≈ 540 at f582 → 577 at f586 → 796 at f590 → 1357 at f595, gone at f597; its width 237 → 300 → 439 → 437 → 487; the head (480, 1350) at f574 → (539, 1010) at f578 → (602, 581) at f582 → (647, 250) at f586 → (669, 20) at f590; the column's top row 263 → 836 capture px over f590–f597 | `reference/08_notes/camera.md` § 2 row 6, § 3 gap 20.0–20.7; `readings.md` § 7; `scenes.md` node 7; `script.md` § 6; `tracks.md` row 134; `reference/03_motion/camera.csv` f568–f624; `reference/03_motion/frames.csv` f561–f621 | change 608/612/616/624/632; slot f608–720, 20.267–24.000; camera arrive f608–624 eased in and out; climb f636–652 head 1067 px, head x 70 px, kick; fall f700–716 head 0 px, head x 0 px; aim x −80, y 235 | [`space.md`](space.md) · Slot 7 (the hollow shaft); [`camera.md`](camera.md) · Slot 7 (the fling, the still, the head's climb). Computed from the rig and the device on 2026-11-28: the camera travels 25.9 u over f608–624, 2.42 u a frame at its most, its aim on the head, which rides (612, 1427) → (602, 1235) → (616, 1319); the column's ring rises from 1000 px below to the head over k−8…0 and lands on the pulse, gives 60 px by k8, shoots k10–24 — the ring 600 px, 86 px a frame at its peak, widening ×1.30 — and the head climbs k12–28, 120 px a frame at its peak, to (687, 249), the ring's centre at y 779; it tips 34° over the camera k56–70 and drops k70–82; the head falls k76–92 ([`choices.md`](choices.md) · C39, C42) | Ref 1.9 s, odometer walks 2018→2022 in five ticks; ours 3.733 s, date holds 2020, no walk ([`STORYBOARD.md`](../../../STORYBOARD.md) · Frame 7). The ring rises 600 px against the reference's 675–830 and ends under our HUD, which stands 220 px lower than the reference's; ours holds the risen column 28 frames where the reference holds it 4, and its head falls back to its park where the reference's free-falls into the next panel. The pipe, the lean, the head's climb, the opening ring and the drop are the reference's | built · draft |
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
