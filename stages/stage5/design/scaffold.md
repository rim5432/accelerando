# Stage 5 · Scaffold — the exit ledger

This stage applies the standard in [`stage1`](../stage1/design/scaffold.md) · `C87`, piloted at
`stage2/C117` and re-read here at `C40`. An `E` row is one exit contract: identity and place, the
exit (who pays and when), state, and one check; evidence, tools and the film's code that must not
be swept are named in the row. One `E<n>` answers one `T<n>`; a second contract on the same task is
`E<n>.<k>`. The state is the scaffolding's, not the task's.

The mount batch `T11` is still in part: its scaffolding rows stand, and `E11` itself is `none`
because the batch built no separate scaffold — the exits are `E1`–`E5` and `E3.2`.

## The exits

| E | Answers | Scaffold — identity, place, and what stays | Exits at | Decision | Reason | State | Check |
|---|---|---|---|---|---|---|---|
| E1 | T1 | **Stand-in numbers** — `film/devices/voxel-world.js`'s world extent, voxel side, hill profile, pond size, tree count, cone depth and seed, marked by its `// Stand-in:` line and owed to the mount. Kept: the probe's own island copies and pose stand-ins stay with the probes as evidence (`C123`). | `stage5/T11` — the mount batch ports them to the design's own numbers | `C26`, `C24`, `C74` | `R49`, `R47`, `R97` | standing — stage 5 pays | `grep -c '^// Stand-in:' film/devices/voxel-world.js` = 1 |
| E2 | T2 | **Stand-in anchor** — the probes author poses on `d = 15.4008/zoom` while `film/systems/camera.js` fixes `DISTANCE = 15.5`; the two spellings are ununified. Kept: the search tree's own numbers are no longer stand-ins; the probe clock offsets left in `C27`'s change. | `stage5/T11` | `C28`, `C24` | `R51`, `R47` | standing — stage 5 pays | `grep -c 'DISTANCE = 15.5' film/systems/camera.js` = 1; `test -z "$(git grep -n '^// Stand-in:' -- film/devices/search-tree.js)"` |
| E3 | T3 | **Copy** — `stages/stage5/snapshots/slice-s12/film`, a second copy of the film under the stage folder; its report, renders and stills are cited outputs (`L50`) and stay. | `C44` — the copy's work was done; removed at the mount's cleanup | `C33`, `C24` | `R56`, `R47` | retired | `test ! -e stages/stage5/snapshots/slice-s12/film` |
| E3.2 | T3 | **Stand-in head and numbers** — `film/devices/paper-figure.js` parks the probe's own ember dot at A, and carries stand-in figure layout coordinates, beat anchors, star count and seed, all owed to the mount. Kept: the figure's solved construction is the film's. | `stage5/T11` — the film's beam head and the design's numbers replace them | `C24` | `R47` | standing — stage 5 pays | `grep -c "probe's own stand-in" film/devices/paper-figure.js` = 1; `grep -c '^// Stand-in:' film/devices/paper-figure.js` = 1 |
| E4 | T4 | **Stand-in data** — `film/devices/self-build.js` exports `facts.labels` anchors the module does not draw; no model label ships, and the wording is stage 1's, owed to the mount. Kept: the lineage device and its motion are the film's. | `stage5/T11` — the mount names the anchors and draws the chosen wording | `C65`, `C24` | `R88`, `R47` | standing — stage 5 pays | `grep -c 'labels: [' film/devices/self-build.js` = 1; `grep -c 'facts.labels' film/layers/world.html` = 0 |
| E5 | T5 | **Placeholder wording** — `film/devices/world-seed.js` stages the prompt as a bare caret (`CARET_0`, `CARET_FADE_0`, `CARET_GONE`) standing for an in-world prompt whose wording is ours and not yet chosen (`C66`). Kept: the device's shell, seed and halo are the film's. | `stage5/T11` — the chosen wording replaces the caret | `C66`, `C24` | `R89`, `R47` | standing — stage 5 pays | `grep -c 'const CARET_0 = 1678' film/devices/world-seed.js` = 1 |
| E6 | T6 | None — the rebuilt island is the film's own: `island-model.js`, `island-birth.js`, `island-view.js` carry no stand-in line and no second copy; the probe and its clips are evidence. | — | `C67`, `C72` | `R90`, `R95` | none | `test -f film/devices/island-model.js`; `test -f stages/stage5/probes/head/index.html` |
| E7 | T7 | None — the P6 film build is the film's own: the gate is stage 2's `gate.html`, the wash and halo are the island devices' numbers, and no stand-in, copy or trial of T7 stands in `film/`. Kept: `probes/s16/` is evidence. | — | `C74`, `C24` | `R97`, `R47` | none | `test -f stages/stage5/probes/s16/index.html` |
| E8 | T8 | None — P6's s17 build adds no device: `black-whip.js` is retired, slot 15's world carries the fall, and no stand-in of T8 stands. | — | `C74` | `R97` | none | `test ! -e film/devices/black-whip.js` |
| E9 | T9 | None — P6 retired `finale-cloud.js`; `equation-flow.js` carries no `// Stand-in:` line and its equation, loaf, orb and burst are the film's numbers. | — | `C74` | `R97` | none | `grep -c '^// Stand-in:' film/devices/equation-flow.js` = 0 |
| E10 | T10 | **Comment stand-ins** — the comments in the live modules that retold the plan, the rationale or the aesthetic: `voxel-world.js`, `search-tree.js`, `paper-figure.js`, `self-build.js`, `world-seed.js`, `equation-flow.js`. Kept: the local why, a unit, an order, a pitfall, and a local provenance cite to `space.md` in `paper-figure.js`. | `T10.1`, the comment pass (`C42`, `L62`) | `C42`, `C53`, `C59` | `R65`, `R76`, `R82` | retired | `test -z "$(git grep -nEi '\bstory\b' -- film/devices/voxel-world.js film/devices/search-tree.js film/devices/paper-figure.js film/devices/self-build.js film/devices/world-seed.js film/devices/equation-flow.js)"`; `test -z "$(git grep -nEi '\bnarrative\b' -- film/devices/voxel-world.js film/devices/search-tree.js film/devices/paper-figure.js film/devices/self-build.js film/devices/world-seed.js film/devices/equation-flow.js)"` |
| E11 | T11 | None of its own — the mount batch builds the film's own devices and pays the exits above; it builds no separate scaffolding. | — | `C24`, `C43` | `R66` | none | — |
| E12 | T12 | None — the continent is the film's own device (`film/devices/continent/`), mounted by `one-world.js`; the probe and its stills are evidence, and the cut/cover/share are cited outputs. | — | `C75`, `C76` | `R98` | none | `test -f film/devices/continent/config.js` |

## Boundary

`E1`, `E2`, `E3.2`, `E4` and `E5` are the live stand-ins the mount still pays; `E3` is the slice
copy, already gone. `E6`–`E9` and `E12` are builds with no scaffolding of their own. The probes,
their own pose modules and cited outputs stay as evidence; the film's devices stay as the film. A
later stage writes its own E rows; this sheet does not reach into its folder.
