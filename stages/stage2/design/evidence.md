# Stage 2 · Evidence

The proof of correspondence for the act's two nodes, one ledger row per slot. The measured
rows trace to `reference/03_motion/camera.csv`, `reference/03_motion/frames.csv`,
`reference/03_motion/head_runs.csv`, `reference/03_motion/hud.csv` and
`reference/11_aesthetics/imagery/stills.csv`; the frames were read off
`reference/00_source/original.mp4` through a labelled tile sheet under `work/evidence/`
(gitignored, committed nowhere). A slot whose row lacks arrival, hold and departure frames
admits no camera choice (`stage1/design/constraints.md` · K16).

**Reached from** [`plan.md`](plan.md) · T3.2, T4.1, T12.1, T12.2. **Decided by**
[`choices.md`](choices.md) · C61. **Bound by** [`constraints.md`](constraints.md) · K23.
**Answers to** [`rationale.md`](rationale.md) · C61, K23. This page is an explanatory ledger:
the plan reads it, and it decides nothing by itself.

The capture is 480×852 at 30 fps; pixels here are capture pixels, ×2.25 for the film's
1080×1920. Set extents live in [`space.md`](space.md), not in this ledger. The note's figures are
`reference/08_notes/camera.md` § 2: its own phase slice, its own dx, dy, zoom and roll, cited as the note's
values. Our `reference/03_motion/camera.csv` range is the phase's f range; our mean is over inlier frames only
(`inliers ≥ 0.5`): dx/dy px/frame → px/s at ×30, `roll_deg` → °/s at ×30, zoom a scale
fraction per frame → %/s at ×3000, compounded where a cumulative factor is named. Where our
mean departs from the note by more than 0.1 in the note's unit, the difference is bracketed;
where fewer than a third of the frames pass the fit, the phase is thin, no csv mean is
reported, and the note's phase value stands as the only speed. Where the fit fails outright,
the `reference/08_notes/camera.md` § 2 phase row is cited and the failure is marked. The reference's in-world
copy and labels are evidence of how the original arranged the node, not our copy
(`reference/11_aesthetics/correspondence.md` rows 2–3). The fifth change step (`focusEnd`)
is read off the clock as committed in [`film/timing.js`](../../../film/timing.js): a change to
the clock's focus phase moves it, so this ledger is regenerated in the same commit as that
change.

| Slot · node · our window · reference window | Arrival (f, s) | Hold (f, s) | Departure (f, s) | Still (f, s) | Set observed (frames) | Camera measured (`reference/08_notes/camera.md` § 2 row; `reference/03_motion/camera.csv` f range, mean dx dy, zoom, roll, ok) | RE source | Our side | Difference | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| Slot 2 · Perceptron, 1958 · ours f112–224, 3.733–7.467 s · reference f105–189, 3.500–6.300 s | f105, 3.500 s — ring fan and head burst in over the stars | Hold f150–188, 5.000–6.267 s; second hold f175, 5.833 s | f188, 6.267 s — station still settled, leaving; next slot first f189, 6.300 s | f144, 4.800 s (`stills.csv` f144) | f104, 3.467 s: incoming gap last, rewind ring burst around the head; f105: fan converges, year rolling; f144: tilted grid slab right, small cluster on the slab, large cluster off its lower-left, head lower-left on the beam; f175: two clusters split by the diagonal line, head parked below-left; f188: same hold; f189: copy clearing for slot 3. Sheet `work/evidence/s2-2.jpg`; `reference/05_sheets/g1.jpg`, 4 s tile | § 2 row 1. Warp f105–134, 3.500–4.467 s: the note's phase fails; `reference/03_motion/camera.csv` f105–134, ok 0/30 — thin fit, no mean reported. Settle f135–149, 4.500–4.967 s: the note (`reference/08_notes/camera.md` § 2 row 1) +76, +166 px/s (peak 685), zoom −57 %/s, roll +3 °/s, ok 10/16; `reference/03_motion/camera.csv` f135–149, ok 10/15: dx +76.2, dy +166.2 px/s, zoom −0.019 frac/frame (−56.9 %/s), roll +2.9 °/s [dx +0.2, dy +0.2 over the note; roll −0.1]. Hold f150–188, 5.000–6.267 s: the note +5, +1 px/s, zoom −1 %/s, roll 0, ok 39/40; `reference/03_motion/camera.csv` f150–188, ok 38/39: dx +4.7 [−0.3], dy +0.9 [−0.1], zoom −0.0005 frac/frame (−1.4 %/s, [−0.4]), roll −0.26 °/s [note rounds to 0] | `reference/08_notes/camera.md` § 2 · row 1, § 3 gap 6.4–7.2, § 4 park (238,671) 5.3–6.2; `reference/11_aesthetics/imagery/readings.md` § 2; `reference/06_script/script.md` § 1 Perceptron; `reference/07_timeline/tracks.md` § 4; `reference/08_notes/effects.md` E15a, E8; `reference/07_timeline/nodes.csv` idx 2; `reference/11_aesthetics/imagery/stills.csv` f144 | *Set placed; camera designed.* [`plan.md`](plan.md) · T12.1; `timing.js` s02: the change steps; camera: burst, close-up creep ([`camera.md`](camera.md) · Slot 2). Set [`space.md`](space.md) · Slot 2 | Arrival: reference warp-in and settle overshoot; ours head burst, dash, crash, draw-back. Hold: reference near-hold; ours close-up (debt `C66`), hold creep. Set: reference two clusters on a tilted slab; ours a dividing bar, twelve rings, wires, one amber ring on the wrong side. Window 2.800 s RE → 3.733 s ours | set `placed`; camera `designed` |
| Slot 3 · Deep Blue, 1997 · ours f224–304, 7.467–10.133 s · reference f189–291, 6.300–9.700 s | f189, 6.300 s — slot 2's station still leaving as the head dashes on (extent, [`space.md`](space.md) · Slot 2); board rise begins f195, 6.500 s | Push-slide hold f228–290, 7.600–9.667 s; second hold f255, 8.500 s | f290, 9.667 s — board beginning to smear, head red capsule upper-left; next slot first f291, 9.700 s | f279, 9.300 s (`stills.csv` f279) | f188, 6.267 s: slot 2's two clusters, gap last; f189: same, copy clearing; f255: board from the oblique hold, dark and white glossy pieces, head upper-left on the beam; f279: board fills the frame, near white pieces large, near edge cropped, move ring low in frame; f290: board tipping away, year rolling; f291: board blurred, head streak right. Sheet `work/evidence/s2-3.jpg`; `reference/05_sheets/g1.jpg`, 7 s tile | § 2 row 2. Leave f189–194, 6.300–6.467 s: the note −76, −35 px/s, zoom +17 %/s, roll 0, ok 4/7; `reference/03_motion/camera.csv` f189–194, ok 4/6: dx −75.8 [+0.2], dy −35.1 [−0.1], zoom +0.0056 frac/frame (+16.7 %/s, [−0.3]), roll −0.17 °/s [note rounds to 0]. Rise f195–227, 6.500–7.567 s: the note's phase fails (1/33); `reference/03_motion/camera.csv` f195–227, ok 0/33 — thin fit, no mean reported. Push-slide f228–290, 7.600–9.667 s: the note +72, −41 px/s, zoom +17 %/s (×1.42), roll −2 °/s, ok 63/64; `reference/03_motion/camera.csv` f228–290, ok 63/63: dx +72.2 [+0.2], dy −40.8 [+0.2], zoom +0.0055 frac/frame (+16.4 %/s; cumulative ×1.41), roll −2.07 °/s [−0.07] | `reference/08_notes/camera.md` § 2 · row 2, § 3 gaps 6.4–7.2 and 9.7–10.3, § 4 park (150,360) 7.6–7.9 then carried right/up at 163 px/s; `reference/11_aesthetics/imagery/readings.md` § 3; `reference/06_script/script.md` § 2 Deep Blue; `reference/07_timeline/tracks.md` § 4; `reference/08_notes/effects.md` E15b, E8; `reference/07_timeline/nodes.csv` idx 3; `reference/11_aesthetics/imagery/stills.csv` f279 | *Set placed (grey answer ring designed); camera placed on the push-slide, arrival and stand designed.* [`plan.md`](plan.md) · T12.2; `timing.js` s03: the change steps; camera: push and slide ([`camera.md`](camera.md) · Slot 3). Set [`space.md`](space.md) · Slot 3 | Arrival: reference board rises from below after the warp; ours head-led dash, crash, draw-back. Stand: reference pawn height; ours about 20° above the board. Materials: reference glossy wood and specular pieces; ours lit-solid matte tokens; grey answer ring added. The push (recorded bend `C65`) and the head carried right/up are kept. Window 3.400 s RE → 2.667 s ours | set `placed`; camera `placed` (push-slide), arrival/stand `designed` |

## Notes

- The two slots are built in the film today: the set rows agree with the reference's
  arrangement where the ledger says `placed`; the arrival, the stand and the added answer
  ring are ours, marked `designed`. Nothing in either row is estimated: the camera means are
  inlier-only (`inliers ≥ 0.5`) means; a thin or failed fit is marked rather than filled from
  the still.
- `stills.py` could not be run as written: the sandbox python has no `cv2`
  (`ModuleNotFoundError: No module named 'cv2'`). The tiles were written by an equivalent
  scratch script `work/evidence/tile.py` (ffmpeg frame extraction, PIL tiling and the same
  `fF t.tts` label), on the same source, the same frame lists and the same scale 0.5;
  `work/` is gitignored and neither script nor sheet is committed.
- The reference's move-37 narrative and its in-world Chinese copy are recorded here as
  evidence of arrangement; they are not our copy (`correspondence.md` rows 2–3).
