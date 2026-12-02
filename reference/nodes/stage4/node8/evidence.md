# Slot 8 · Evidence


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
| 8 · ChatGPT, 2022.11 | f621 · f702 · f746 | 20.70 · 23.400 · 24.867 | f702, 23.400 s (`stills.csv` idx 8) | Dark rounded panel, input bar, send place, typed question; f702 bbox (1, 242)–(391, 851), 81.2 %W, band 28.4 %–100 %H (`s4-8.jpg`) | § 2 row 7. Panel scales in (20.7–21.3) `[note]`: −16, −1 px/s; zoom +4 %/s; roll 0; ok 4/19 — fit thin. `reference/03_motion/camera.csv` f621–639, ok 4/19; recomputed: dx −16.1, dy −0.6 px/s; zoom +3.6 %/s; roll +0.9 °/s. Hold with slow push, then panel drop (21.4–24.8) `[note]`: 0, +2 then +4, +453 px/s (peak 1,107); zoom +2.6 %/s compound ×1.07 then +10; roll 0; ok 100/103. `reference/03_motion/camera.csv` f642–746, ok 100/105; recomputed: dx −0.1, dy +47.4 px/s; zoom +3.1 %/s; roll 0.0 °/s. Head free-fall (256,36)→(85,613) in 0.5 s; park (83,616). | `reference/08_notes/camera.md` § 2 row 7, § 4 row 7; `readings.md` § 8; `scenes.md` node 8; `script.md` § 7; `effects.md` E8, E11; `tracks.md` row 135 | change 720/724/728/736/741; slot f720–848, 24.000–28.267; camera: the settled push, see [`camera.md`](camera.md) · Slot 8 | [`space.md`](space.md) · Slot 8 (Flat station; panel in the station band, typed strings in the screen band); [`camera.md`](camera.md) · Slot 8 (frontal hold + slow push; panel drops out bottom) | Ref 4.4 s; ours 4.267 s. Rebuilt and measured on f800 ([`../runtime/log.md`](../../../../stages/stage4/runtime/log.md) · L23): box 11.7–88.2 %W (REF 11.2–83.8), centre 53.3 %H, face median luma 37.9 (REF 36.9), reply 47/47 chars beside the avatar dot by f827, leave f833, gone f847/848. The panel is an alpha canvas plane (panel tone at 0.86, sky reads through), not a half-transparent solid — `materials.js` carries none; ground luma 7.1 vs REF 1.0, held on the shared read-only void layer. The 100M figure stays an attributed world string. The settled push kept; see [`camera.md`](camera.md) · Slot 8. Leave: panel drops out the bottom. | built · draft |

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
