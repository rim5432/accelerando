# Slot 6 · Evidence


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
| 6 · Transformer, 2017 | f513 · f530 · f557 | 17.100 · 17.667 · 18.567 | f530, 17.667 s (read at native size on 2026-11-28; `stills.csv` idx 6) | A woven lattice cap over a dotted row of nodes; f530: crown (270, 307), the row under it at y 432 running off the left edge, the head at (252, 456); the cap 660 × 125 capture px, five times as wide as tall, its upper-left edge the bright part; at f556, risen past, crown y 451 and row y 619; f522 bbox (0, 283)–(479, 851), the union of dome, tracer arc and beam (`s4-6.jpg`) | § 2 row 5, and the capture read again on 2026-11-28. Still f488–f533: zero shift on every frame that fits (n 166–400), after a rise that decays +12.2, +11.0, +9.5, +9.0 capture px a frame over f484–487. Rise past the dome f534–f555: +8.7, +11.9, +13.6, +14.4 a frame inside four, then a decay to +0.6 — 170 px, 383 ours, and 55 to the right, 124 ours (`camera.csv`). Fling f557–f563: the dome's top row +4, +11, +22, +38, +55, +77, +106 capture px a frame, 9 → 239 ours, 313 px in seven. The head (`frames.csv` tip, ours): rises (171, 1794) → (334, 1052) over f496–f504, decelerating; glides right to (597, 1028) by f532; sinks with the row to (759, 1472) by f554; swings to (480, 1291) by f569 | `reference/08_notes/camera.md` § 2 row 5, § 3 gaps 15.7–16.4 and 17.8–18.9; `readings.md` § 6; `scenes.md` node 6; `script.md` § 5; `effects.md` E5, E13; `tracks.md` row 133; `reference/03_motion/camera.csv` f484–f563; `reference/03_motion/frames.csv` f496–f569 | change 496/500/504/512/520; slot f496–608, 16.533–20.267; camera arrive f496–512 eased out; rise f586–608 up 2.4 u, elev 28°, kick; aim x −80, y 0 | [`space.md`](space.md) · Slot 6 (a row of words on an oval under a woven cap); [`camera.md`](camera.md) · Slot 6 (the crossing, the still, the rise past, the fling). Computed from the rig on 2026-11-28: the head rises (540, 1632) → (616, 1090) over f496–512 with no dip; the crown at (163, 782), the row at y 1027–1090; the rise sinks the head 1090 → 1427 — +2, +12, +24, +33, +35 … +2 px a frame — and lifts the camera 6.5° → 25.8° over its aim; the fling carries the dome's station 1427 → 1532 at f612 → 1968 at f615 while the head rides (612, 1427) → (602, 1258) → (616, 1319). The shell: 110 arcs on one half-ellipsoid 1488 × 520 × 300 px; the query asks k1–16, the weave runs k14–50 ([`choices.md`](../../../../stages/stage4/design/choices.md) · C39, C40). The sky thinned to a fifth of its stars ([`choices.md`](../../../../stages/stage4/design/choices.md) · C46): 255 dots in the two fifths of the frame under the dome at f566, 4.7 px at their middle and their middling brightness 63 of 255, against the reference's 104 in the same share and 5.7 px — the more because the air the arcs feed on hangs there and is spent by the rise past; the sentence's places are stars through the crossing and are home by k3, once the camera is still; the arcs take 390 of the 720 about them, about 55 in flight from k48 to k96 | Ref 2.2 s; ours 3.733 s: the still is 74 frames against the reference's 46, and the risen dome rests 4 frames against the reference's 1–2. The head parks where the reference's glides 285 px along its row. The dome is the attention a public Transformer gives eleven words, where the reference's lattice is unlabelled; ours is a cap of the reference's proportion, read from the same edge. The rise sinks 337 px against 383 and does not shift right; our fling carries the dome out at about 145 px a frame where the reference's accelerates 9 → 239. The copy change stands. The entry and the fling keep the head on the film in every frame | built · draft |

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
