# Stage 2 · Log

One row per finished line or task, in order, newest last: what ran, what it produced, and where.
Results only. Why a thing was run is in [`../design/rationale.md`](../design/rationale.md), and the
order of the work is in the Git history. A row is written after the run, never before.

| ID | Date | Line | What ran | Result | Where |
|---|---|---|---|---|---|
| L1 | 2026-11-26 | T1.1 | `python stages/stage2/clock/generate.py`, then `--check`; `node stages/stage2/clock/check_table.mjs`; `node stages/stage2/clock/check_copy.mjs` | **The table is the generator's output, and every frame lands in its row.** Speed 2.165221; the 22 windows 64, 48, 112, 80, 96, 96, 112, 112, 128, 128, 144, 144, 144, 160, 160, 160, 160, 160, 224, 96, 160, 51 — 2,739 frames, residual 0; four differ from the designed list, as C10 says. `--check`: 7 files, 0 stale — the table, its JSON, the storyboard, the node tables of the plans of stages 3, 4 and 5, and `frame.md`. `check_table`: 2,739 frames through four writings of the instant (exact, by the reciprocal, six places, four places), 14 changes, 2 gates and the HUD's exit — 0 faults; on a copy with a one-frame gap, 3. `check_copy`: 22 nodes' strings and windows against the storyboard — 0. Two faults were found on the way and fixed in the generator: a tolerance of a millionth of a frame put a six-place instant in the frame before (923 frame faults in the first run), so it is now half of a ten-thousandth of a second; and the change's first step equals the window's first frame, which the order test had called a fault | [`../timing.js`](../timing.js), [`../clock/timing.json`](../clock/timing.json), [`../clock/generate.py`](../clock/generate.py) |
