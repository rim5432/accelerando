# Slot 7 · Evidence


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
| 7 · GPT-3, 2020 | f568 · f586 · f590 | 18.933 · 19.533 · 19.667 | f586, 19.533 s (read at native size on 2026-11-28; `stills.csv` idx 7; read again at its own size on 2026-11-29) | A solid, dark tube, not lines: 93–99 % of its outline lit, at luma 29–52, the rain's dashes over it (0.6–0.9 % of its px above 110), leaning 8° to the right, its mouth an ellipse seen into — 412 × 378 ours px at f586, a light rim and a coil of rings inside it — widening to ≈ 556 at y 1500 and 700 at the frame's bottom; the head at (294, 108) above the ring; f573 bbox (55, 593)–(298, 851), 50.6 %W, band 69.6–100 %H (`s4-7.jpg`) | § 2 row 6. Still f568–f624: zero shift on every frame that fits (n 347–400); the fit fails only over the tube's own frames. The head and the tube, read on 2026-11-28 (`frames.csv` tip; ours px) and again on 2026-11-29 from the capture: the head waits at (483, 1354) to f574 and takes off at f575, about 100 px a frame, out of the top at f588; the tube is born behind it at f576, its rim at the head (about 420 px across at f578, 405 at f584), and its top row stands at 340–432 px from f584 to f589; it falls — 590, 758, 880, 1008, 1213, 1672 — over f590–f596 and is gone at f597, 21 frames on the film; f597–f625 the rain and the odometer ticking 2021 → 2022.11; the head re-enters at f626 and the panel follows | `reference/08_notes/camera.md` § 2 row 6, § 3 gap 20.0–20.7; `readings.md` § 7; `scenes.md` node 7; `script.md` § 6; `tracks.md` row 134; `reference/03_motion/camera.csv` f568–f624; `reference/03_motion/frames.csv` f561–f621 | change 608/612/616/624/632; slot f608–720, 20.267–24.000; camera arrive f608–624 eased in and out; climb f629–645 head 1500 px, head x 237 px, kick, aim 304 px, aim x 115 px, ×1.08, elev −24°, shake 18 px; push f645–704 aim 304 px, aim x 115 px, ×1.12, shake 28 px; fall f704–718 head 0 px, head x 0 px, kick, aim 311 px, aim x 350 px, ×0.97, elev −6°, shake 18 px; aim x −80, y 235 | [`space.md`](space.md) · Slot 7 (the spiral column); [`camera.md`](camera.md) · Slot 7 (the fling, the chase, the look-up, the firing). Computed from the rig and the device on 2026-11-30 (`snapshots/sleeve.mjs`, 21 lines): the camera travels 25.9 u over f608–624, 2.42 u a frame at its most, its aim on the head, which rides (612, 1427) → (602, 1235) → (616, 1319); the column's axis is the climb's own vector, the trail's line, 8.97° to the right of the picture's up, straight; the mouth 423 px behind the head as the chase opens and 64 at its end, at up to 225 px a frame; the head held at (720, 250) through the docked hold, the camera 26.5° under it, its eye 2,149 px below the head; the camera 36.5 px off its neighbours' line at the burst and 19.6 px as the head lands, in the storm's sweep; 48 of 48 of the storm's streaks within 260 px of the eye, none behind its plane; the head on the film on 377 of 377 instants from the pulse to its landing at (265, 1661); the column out by k92. Read on the still of f675 (`snapshots/pipe.py`): 0.04 one run across, 18 runs of matter to a row, 5.6 % lit grain; v15's solid horn by the same script: 0.62 and 0.5 %, FAIL ([`choices.md`](../../../../stages/stage4/design/choices.md) · C54) | Ref 1.9 s, odometer walks 2018→2022 in five ticks; ours 3.733 s, date holds 2020, no walk ([`STORYBOARD.md`](../../../../STORYBOARD.md) · Frame 7). The reference's pipe is on the film 21 frames; ours from the window's first frame to its firing, k−16 to k92, and the rain carries the rest where the reference's year ticks. The head is held at the column's mouth where the reference's leaves off the top, and is fired to the bottom of the picture before the next dash, where the reference's free-falls into the next panel. The device is no longer the reference's: on the person's word of 2026-11-30 (“我们聚焦于自己的版本”) the dark solid tube — which two builds before had copied (C47) — gave way to a helix of particles that chases the head, docks with it seen from below, and is blown apart as the head is fired (C54); the reference's reading above stands as evidence | built · draft |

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
