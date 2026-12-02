# Slot 10 · Evidence


The proof of correspondence for the five slots of act *The field*. One ledger row per slot:
the original's frames and times, the still, the set observed, the measured camera row, the RE
source, our side, the difference, the status. This page decides nothing; a decision a row
implies is a row of [`choices.md`](../../../../stages/stage4/design/choices.md), a thing it needs true is a row of
[`constraints.md`](../../../../stages/stage4/design/constraints.md), and a reason belongs to [`rationale.md`](../../../../stages/stage4/design/rationale.md).

The reference is evidence, not a model. Frames are the capture's 480 × 852 clock (× 2.25 for
ours); times are seconds from the first frame. `measured` rows come from the motion CSVs and
`camera.md` § 2; `still` readings come from the sheets under `work/evidence/` (gitignored, not
committed). Our windows and change steps are [`film/timing.js`](../../../../film/timing.js) ·
s06–s10, read-only. The fifth change step, `focusEnd`, is read off the clock as committed in
`film/timing.js`; a change to the clock's focus phase moves it, so the ledger is regenerated
in that commit. A slot whose row lacks its arrival, hold and departure frames admits no
camera row (stage 1 · K16).

**Owner.** Read by [`plan.md`](../../../../stages/stage4/design/plan.md) · T1.1, T1.4; entered through · *Design pages* and
*Staging and camera*.
Admitted by [`choices.md`](../../../../stages/stage4/design/choices.md) · C9; bound by [`constraints.md`](../../../../stages/stage4/design/constraints.md) ·
K17; answered in [`rationale.md`](../../../../stages/stage4/design/rationale.md) · R23, R26. The status `designed` is a build
state — nothing has been built — not a measurement claim. The status `built · draft` says the node stands in `film/` and has been read on a draft
render ([`../runtime/log.md`](../../../../stages/stage4/runtime/log.md) · L22); the person has not judged it.

The Camera measured cell quotes two kinds of number and never conflates them. The note's
(`camera.md` § 2 row n, its phase t0–t1) is tagged `[note]`, quoted with the phase it counted:
dx, dy px/s, zoom %/s, roll °/s. Ours stands separately as `camera.csv` f a–b, ok n/N, where n
counts frames with `inliers ≥ 0.5` over N. Our means are over the passing frames, converted
from the per-frame row: dx, dy ×30 → px/s; `roll_deg` ×30 → °/s; the `zoom` scale fraction
×3000 → %/s (not ×30). Where our recomputation over that range differs from the note by more
than a tenth, the bracket says so; where fewer than a third of the frames pass, the note's
phase value is the only speed and the cell says the fit is thin. No mean is attributed to a
range that does not produce it.
| 10 · AlphaFold, 2024.10 | f900 · f948 · f1010 | 30.00 · 31.600 · 33.667 | f948, 31.600 s (`stills.csv` idx 10) | Tube chain: wide zigzag at arrival, contracting to a folded bundle; f948 bbox (59, 236)–(419, 851), 75.0 %W, band 27.7 %–100 %H; free ends lower-left (`s4-10.jpg`; fold read at f900 zigzag, f930 mid-fold, f948 folded) | § 2 row 9. Tunnel flung off; chain drawn; hold (29.4–31.0) `[note]`: +3, +3 px/s; zoom +1 %/s; roll 0; ok 16/49 — fit thin. `reference/03_motion/camera.csv` f882–930, ok 16/49; recomputed: dx +2.8, dy +2.6 px/s; zoom +0.9 %/s; roll +0.3 °/s. Near-hold then release (31.0–34.4) `[note]`: +5, −8 px/s (peak 121); zoom +4 (peak +17) then +4; roll 0 then +2 °/s; ok 67/103. `reference/03_motion/camera.csv` f930–1011, ok 65/82; recomputed: dx −2.8, dy +1.0 px/s; zoom +4.9 %/s; roll −0.3 °/s. Head: the note `[note]` § 2 row 9 says it rises 352 px to (79, 471); that 352 does not reproduce from `reference/03_motion/head_runs.csv`. Recomputable: reappearance f895 at (53, 735); stretch 15 M f896–903 climbs (58, 688)→(76, 473), 216 px straight-line, 215 px vertical; stretch 21 M f972–1002 tracks right to (407, 453), 69 px; the tangle drops lower-left. | `reference/08_notes/camera.md` § 2 row 9, § 3 gap 34.0–34.4; `readings.md` § 10; `scenes.md` node 10; `script.md` § 9; `effects.md` E13, E8, E6; `tracks.md` row 137 | change 976/980/984/992/997; slot f976–1120, 32.533–37.333; camera null | [`space.md`](space.md) · Slot 10 (Volume, tube chain); [`camera.md`](camera.md) · Slot 10 (near-hold through the fold, release and drop; lower-left drop hand-off, no focus-out) | Ref 3.9 s; ours 4.800 s. Rebuilt and measured f1026/f1048 ([`../runtime/log.md`](../../../../stages/stage4/runtime/log.md) · L25): bundle 66.1 %W × 50.1 %H, fill 0.290–0.295, crossings 82–84/100², body blue ≈156, tube radius 11 px @1080, amber/leaf tips on the two free ends; entry snake 68.9 %W at f976, leave lower-left f1112, out f1119. Debts: crossings ≈4× below REF ≈332/100²; body blue ≈156 vs REF 176–208; fill 0.290–0.295 above REF 0.188–0.235; bundle width under the REF 75.6 / 65.2 / 65.8 %W states. Reference focus-out exit refused; the lower-left drop kept. Drawn chain, self-fold, slow turn kept. Leave: tangle drops lower-left to slot 11's root. | built · draft |

## Departures from the reference

- **Copy.** Every slot's claim is ours, from `stage1/C13`–`C17`; the reference's Chinese
  HUD strings are evidence, not our copy (`script.md` § 5–9).
- **Date walks.** Slots 7 and 9 refuse the reference's odometer walk (five ticks; twenty-two
  month ticks); ours holds one date per slot.
- **Slot 8's figure.** The 100M-in-two-months adoption number stays an attributed world
  string, not the subtitle's claim; its on-screen wording is owed to the copy layer.
- **Slot 9's identity.** The generic compute race is replaced by the named Aurora with its
  three counts (`stage1/C16`; `STORYBOARD.md` Frame 9, mark *replaced*).
- **Materials.** Slot 8's panel is an alpha canvas plane rather than the reference's
  translucent solid (no half-transparent solid exists in the material system); slot 10's
  chain is a swept blue tube carrying amber/leaf tips, lighter and less dense than the
  reference's biological strand (L23, L25).
- **Exits.** Slot 9 refuses the reference's radial-warp exit; slot 10 refuses the focus-out;
  both leave by the device dropping or flinging off, per the storyboard joins.
