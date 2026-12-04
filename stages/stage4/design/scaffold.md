# Stage 4 · Scaffold — the exit ledger

This stage applies the standard in [`stage1`](../stage1/design/scaffold.md) · `C87`, written while
the stage was open (`C48`). An `E` row is one exit contract: identity and place, the exit (who pays
and when), state, and one check; evidence, tools and the film's code that must not be swept are
named in the row. One `E<n>` answers one `T<n>`. The state is the scaffolding's, not the task's.

## The exits

| E | Answers | Scaffold — identity, place, and what stays | Exits at | Decision | Reason | State | Check |
|---|---|---|---|---|---|---|---|
| E1 | T1 | **Probe copy** — the head probe's rig copy `stages/stage4/probes/head/film`: ten modules (seven systems, `timing.js`, two `devices/stand-*.js`); `systems/tokens.js` byte-identical and seven shared modules diverged. Kept: `stand-ring.js` and `stand-weave.js` are the probe's own and stay. | The change that rebuilt the probe as its own project (no `film/` subtree, no byte-identical module, a `probe.json`), `stage4/T7.1` (`C52`); landed at `T7` | `C48`, `C2` | `R67`, `R13` | retired — `T7.1` paid it (`L34`) | `test ! -e stages/stage4/probes/head/film` |
| E2 | T2 | **Probe copies and comment** — `probes/s06/film` (ten modules), `probes/s06-attend/film` (eleven, including a byte-identical `transformer-attention.js`), `probes/s06-attention/film` (ten); and `transformer.js`'s header that retold C40's design. Kept: the three `s06-pose.js` are the probes' own. | The same rebuild and comment pass, `stage4/T7.1`–`T7.2` (`C52`); landed at `T7` | `C48`, `C23`, `C40`, `C46` | `R67`, `R43`, `R60`, `R64` | retired — `T7.1`–`T7.2` paid it (`L34`) | `test ! -e stages/stage4/probes/s06/film -a ! -e stages/stage4/probes/s06-attend/film -a ! -e stages/stage4/probes/s06-attention/film`; `test -z "$(git grep -n 'a row of words under a woven dome' -- film/devices/transformer.js)"` |
| E3 | T3 | **Probe copy and comment** — `probes/s07/film`: ten modules, `tokens.js` byte-identical, nine diverged; and `column.js`'s header that retold C47's reading of the reference's pipe. Kept: no module of its own. | The same rebuild and comment pass, `stage4/T7.1`–`T7.2` (`C52`); landed at `T7` | `C48`, `C42`, `C47` | `R67`, `R62`, `R65` | retired — `T7.1`–`T7.2` paid it (`L34`) | `test ! -e stages/stage4/probes/s07/film`; `test -z "$(git grep -n 'a cage of lines' -- film/devices/column.js)"` |
| E4 | T4 | **Probe copy and comment** — `probes/s08/film`: nine modules, `tokens.js` byte-identical, eight diverged; and `panel.js`'s header that retold the panel's world. Kept: no module of its own. | The same rebuild and comment pass, `stage4/T7.1`–`T7.2` (`C52`); landed at `T7` | `C48`, `C12` | `R67`, `R29` | retired — `T7.1`–`T7.2` paid it (`L34`) | `test ! -e stages/stage4/probes/s08/film`; `test -z "$(git grep -n 'first flat interface' -- film/devices/panel.js)"` |
| E5 | T5 | **Probe copy and comment** — `probes/s09/film`: ten modules, `tokens.js` byte-identical, eight diverged; and `racks.js`'s header that retold the enclosed ring. Kept: `s09-pose.js` is the probe's own. | The same rebuild and comment pass, `stage4/T7.1`–`T7.2` (`C52`); landed at `T7` | `C48`, `C13` | `R67`, `R30` | retired — `T7.1`–`T7.2` paid it (`L34`) | `test ! -e stages/stage4/probes/s09/film`; `test -z "$(git grep -n 'first enclosed space' -- film/devices/racks.js)"` |
| E6 | T6 | **Probe copy and comment** — `probes/s10/film`: eleven modules, `tokens.js` byte-identical, nine diverged; and `chain.js`'s header that retold the fold. Kept: `pose.js` is the probe's own. | The same rebuild and comment pass, `stage4/T7.1`–`T7.2` (`C52`); landed at `T7` | `C48`, `C14` | `R67`, `R31` | retired — `T7.1`–`T7.2` paid it (`L34`) | `test ! -e stages/stage4/probes/s10/film`; `test -z "$(git grep -n 'unfolded serpentine' -- film/devices/chain.js)"` |
| E7 | T7 | **Bench** — `work/stage4/`: the critique probe, the rebuild drafts, the rounds' draft clips and patches, the scripts that wrote the rows. Kept: the later T3/T5 rounds' cited evidence under `work/stage4/{force,node9,s10,takeover,wt2-merge}` and the logs' stills/scripts stay as evidence/tools; the empty `merge/` and `trunk-land/` shells were scaffolding and went with the 2026-12-05 audit. | The gate, `stage4/T7.3` (`C52`); emptied 2026-11-29; the empty shells removed 2026-12-05 | `C52` | `R71` | retired — `T7.3` paid it (`L39`) | `test ! -d work/stage4/probes -a ! -d work/stage4/rebuild -a ! -e work/stage4/merge -a ! -e work/stage4/trunk-land` |

## Boundary

This sheet answers for T1–T7. The probe folders themselves, their own pose modules and the five
devices the film performs are not scaffolding. The stage's scripts, stills and ref tables stay. A
later stage writes its own E rows; this sheet does not reach into its folder.
