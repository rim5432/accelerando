# Stage 3 · Scaffold — the exit ledger

This stage applies the standard in [`stage1`](../stage1/design/scaffold.md) · `C87`, carried here
as stage 2 piloted it (`C30`). An `E` row is one exit contract: identity and place, the exit (who
pays and when), state, and one check; evidence, tools and the film's code that must not be swept
are named in the row. One `E<n>` answers one `T<n>`. The state is the scaffolding's, not the
task's.

## The exits

| E | Answers | Scaffold — identity, place, and what stays | Exits at | Decision | Reason | State | Check |
|---|---|---|---|---|---|---|---|
| E1 | T1 | **Copy and comment** — the sealed set `work/stage3/sealed/probes-2026-11-29/` (the copies of the film each of the three head probes ran on, taken 2026-11-29) and the depth-model essay in `film/systems/depth.js`'s header, which stood for `aesthetic.md` · Slot 4 · The look. Kept: `probes/head/`, `probes/set4/`, `probes/set5/` and their own stand-in content are evidence; T1.3's seek test is a check. | `C31`, 2026-11-29: essay cut (`c703c64`); sealed set removed with the bench | `C30`, `C31` | `R49`, `R50` | retired | `test -z "$(git grep -n \"The stack's own blur is a CSS filter\" -- film/systems/depth.js)"`; `grep -c 'seek contract' film/systems/depth.js` = 1; `test ! -d work/stage3/sealed`; `test -f stages/stage3/probes/head/index.html -a -f stages/stage3/probes/head/probe.json` |
| E2 | T2 | **Stand-ins and bench** — the hand-drawn halftone cat on an opaque card, two dotted cube stacks, and the 4.6-unit lift (`LIFT_UP`) before the real photograph and 3.55; the `s4_*` scripts and `aes_*.jpg` stills at `work/`'s root; `work/measure2.txt`; the S3b slot-4 notes `alexnet-print.md` and `alexnet-column.md`. Kept: `film/devices/alexnet.js` and its printed picture are the film. | `C19`, in its own change (`L15`); the bench at the gate, 2026-11-29 | `C30`, `C31`, `C19` | `R40`, `R49`, `R50` | retired | `grep -ci 'halftone' film/devices/alexnet.js` = 0; `grep -ci 'cube' film/devices/alexnet.js` = 0; `grep -c 'const LIFT_UP = 3.55' film/systems/camera.js` = 1; `test ! -e work/s4_analyze.py -a ! -e work/s4_bbox.py -a ! -e work/s4_core_probe.py -a ! -e work/s4_corr_check.py -a ! -e work/s4_curve_check.py -a ! -e work/s4_phase_stats.py -a ! -e work/aes_a.jpg -a ! -e work/measure2.txt -a ! -e work/stage3/s3b/notes/alexnet-print.md -a ! -e work/stage3/s3b/notes/alexnet-column.md` |
| E3 | T3 | **Stand-ins, comment and bench** — the first stone list of 26 and ring four cells wide before `C23`; the first read's thirty keys before `C25`; `drawTrail` and `BAND` before `C27`'s world wake; `GLOW × √moveAt(t).zoom` before `C28`; the game story in `alphago.js`'s header (`C128`); `stage3_rationale_head.md`; the `s5_*` scripts and draft folders; the S3b slot-5 and shared notes (`alphago-board.md`, `alphago-stones.md`, `audio.md`, `beam-wake.md`, `camera-motion.md`, `evidence-line.md`, `field-particles.md`, `hud-type.md`, `post-depth.md`, `seams.md`, `harvest.md`). Kept: `work/re-board/` reference frames/tables and the `work/stage3/s05/` readers, rigs and six settled stills are evidence/tools. | `C23`, `C25`, `C27`, `C28`, each in its own change; comment cut `c703c64`; the bench and root copy at the gate, 2026-11-29 | `C30`, `C31`, `C23`, `C25`, `C27`, `C28` | `R43`, `R45`, `R46`, `R47`, `R49`, `R50` | retired | `grep -c 'RING_R = 106' film/devices/alphago.js` = 1; `test -z "$(git grep -n 'Its verb is' -- film/devices/alphago.js)"`; `test -z "$(git grep -n 'drawTrail' -- film/layers/beam.html)"`; `grep -c 'function glowZoom' film/layers/beam.html` = 1; `test ! -e stage3_rationale_head.md -a ! -d work/stage3/s05/rendered -a ! -d work/stage3/s05/debug -a ! -d work/stage3/s05/sweep/film -a ! -d work/stage3/s05/live/film -a ! -e work/stage3/s05/world.bak.html -a ! -d work/stage3/s3b` |

## Boundary

This sheet answers for T1–T3. The probe folders and their own stand-in content stay as evidence
(`stage2/C123`); the stage's stills, `tools/picture.py`, `snapshots/extent_ref.py`, and the film's
own mechanisms are tools or the film, not scaffolding. The period's branch `stage/3-s3b` and its
worktree `stages/stage3/films/wt1` are a period-level copy, booked in `C54` and `policy.md` ·
Period, not a task's E row; both are gone, and `test ! -e stages/stage3/films/wt1` plus the absent
branch prove it. `work/stage4/`, `work/evidence/`, `work/root/` and the `_*` files at `work/`'s
root are other stages' bench or the house's.
