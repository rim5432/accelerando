# Stage 2 · Evidence

The proof of correspondence for the act's two nodes, one ledger row per slot, kept with the node analysis. The measured
rows trace to `reference/03_motion/camera.csv`, `reference/03_motion/frames.csv`,
`reference/03_motion/head_runs.csv`, `reference/03_motion/hud.csv` and
`reference/11_aesthetics/imagery/stills.csv`; the frames were read off
`reference/00_source/original.mp4` through a labelled tile sheet under `work/evidence/`
(gitignored, committed nowhere). A slot whose row lacks arrival, hold and departure frames
admits no camera choice (`stage1/design/constraints.md` · K16).

**Reached from** [`plan.md`](plan.md) · T3.2, T4.1, T12.1, T12.2. **Decided by**
[`choices.md`](choices.md) · C61. **Bound by** [`constraints.md`](constraints.md) · K23.
**Answers to** [`rationale.md`](rationale.md) · R78, R87. This page is an explanatory ledger:
the plan reads it, and it decides nothing by itself.

The capture is 480×852 at 30 fps; pixels here are capture pixels, ×2.25 for the film's
1080×1920. Set extents live in the node analyses, not in this ledger. The note's figures are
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

The ledger rows live with their nodes:

- [Slot 2 · Perceptron, 1958](../../../reference/nodes/stage2/node2/analysis.md#the-correspondence)
- [Slot 3 · Deep Blue, 1997](../../../reference/nodes/stage2/node3/analysis.md#the-correspondence)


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
