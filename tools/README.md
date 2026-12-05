# tools/ — what builds and guards the tree

The scripts that read or write the project as a whole, kept by the agents that use them
([`stages/stage0/design/policy.md`](stages/stage0/design/policy.md) · S0b, `K21`). A tool lives
here when its reader is the whole tree; a script that builds one node's content is that node's
stage's.

**One row a script.** A script added, changed or retired moves its row in the same change, with
every place that cites it. The two environment helpers are one machine seen from two shells: change
them together.

| Script | Runs | Reads and writes | Read by |
|---|---|---|---|
| `tools/env.ps1` | `. .\tools\env.ps1` in PowerShell | The machine: Edge as the CLI's browser, `ffbin` on `PATH`, the proxy on 7890 with `NODE_USE_ENV_PROXY=1`, Node 24 first, `PY` the 3.12 with OpenCV, `TEMP` and `TMP` on `D:` | Every command in `AGENTS.md` · *Commands* |
| `tools/env.sh` | `. ./tools/env.sh` in Git Bash or any sh | The same values in the sh form; `env.sh` is `env.ps1`'s other copy | The same; change with `env.ps1` |
| `tools/stage_check.py` | `python tools/stage_check.py`, `--range A..B`, `--strict` | The stage records: a `K` or a `C` that no rationale row answers — an `R<n>`'s Answers cell, or the row's own key in the earlier form — a `change` naming no constraint, a run under `runtime/` that no row names, a design changed in a stage that is not open, a policy line citing a reason that does not exist, a status that names no period the sheet defines, a `Plan` cell naming a task the plan does not carry, each period's `Compresses` set against the plan's tasks and the rows it owns; a stage's `design/scaffold.md`, where it carries one: every plan task has a base `E` row, `E<n>` answers `T<n>` and a second contract is `E<n>.<k>`, a `C` and an `R` on each — or, in the earlier rationale form, the row's own `C` keyed there — a state, and a standing row's payer, with the payer's plan line where the payer's plan is open | `stages/roadmap.md` · *Changing what was designed*; every commit, and the pending change |
| `tools/docs_links.py` | `python tools/docs_links.py` | Every tracked markdown: relative links and backticked path citations, resolved against the citing file's folder, its stage folder and the repository root; a fragment resolves against the heading's slug | `stages/roadmap.md` · *The trace of a run*; `agents/guides/rebuild-stage.md` |
| `tools/stage_house.py` | `python tools/stage_house.py`, `--strict` | A stage folder: a build output under it (`.hyperframes/`, `renders/`, `export/` or `export-*`, `node_modules/`, an mp4, a `.lane`), and a file under `stages/` that a page links, or a probe path a cell names, that Git does not track; reports only, never deletes | `stages/roadmap.md` · *The film's tree, and the stages' folders*; `stage0/K22`; every stage before land |
| `tools/measure_scan.py` | `python tools/measure_scan.py`, or with the stages named | A stage's `design/plan.md` and `design/aesthetic.md`: every line that carries a number with a unit, for its reader to judge — a set dimension belongs to `space.md`, a camera magnitude to `camera.md` | `agents/guides/rebuild-stage.md` · *Look at what you made* |
| `tools/picture.py` | `python tools/picture.py <photo> <module>` | A photograph printed onto the palette's inks, cell by cell, as the bytes a device reads; writes `film/devices/alexnet-picture.js` | `assets/img/README.md` |
| `tools/clock/generate.py` | `python tools/clock/generate.py`, `--check` | `STORYBOARD.md`'s nodes and the clock's constants; writes `film/timing.js`, `tools/clock/timing.json`, the storyboard's clock block, the node tables of stages 3–5, `frame.md`'s gates, and the span the root's six mounts and each layer page declare | Stage 2's T1; every stage that reads a window |
| `tools/clock/check_table.mjs` | `node tools/clock/check_table.mjs` | The one table: every frame lands in the row the table gives it however the instant is written, and every window, gate and change is well formed | The table's own check |
| `tools/clock/check_copy.mjs` | `node tools/clock/check_copy.mjs` | `STORYBOARD.md`'s strings and windows read a second way, node for node against the table | `stage1/K13` |
| `tools/clock/timing.json` | — | The same table, for the Python tools; generated, never typed | `tools/clock/generate.py` |
| `tools/wt.py` | `python tools/wt.py init`, `new N [-Name wtN]`, `list`, `sync N [-Name wtN]`, `land N [-Name wtN] -Subject …`, `rm N [-Name wtN]`, `doctor` | A stage's code workspace at `stages/stage<N>/films/wtN` (`wt1` default; later `wtN` uses branch `stage/<N>-wtN`); the hook install, the trunk lock, the land squash, the clock regeneration and the removal of the workspace after land | [`agents/worktrees.md`](../agents/worktrees.md); every agent working a stage |
| `tools/wt.ps1` | `.\tools\wt.ps1 <command>` | A four-line forwarder to `tools/wt.py`; no logic, kept for existing PowerShell commands | `tools/wt.py` |
| `tools/patch.py` | `python tools/patch.py patch --master <mp4 \| latest> --from-frame N --to-frame N`, or `render`, `splice`, `check`, `--dry-run`, `--no-wait` | A master film — by path, or `latest`, which reads `film/masters/CURRENT` — and the clock: the master's rate, frame count and node edges; says whether the account's render slot is free before it queues, renders one span at that rate, trims the master's head and tail by frame number, joins head + patch + tail in one encode, keeps the master's audio, and reads the frames either side of both seams against the master | A fix that touches one node, where re-rendering the whole film costs more than the fix; the stage that owns the node |
| `tools/git-hooks/pre-commit` | Installed as `.git/hooks/pre-commit` by `python tools/wt.py init` or the first `new` | On a `stage/*` branch, refuses `stages/**/design/**`, `stages/**/runtime/*.md`, `stages/roadmap.md`, `stages/glossary.md`, `film/timing.js` and `tools/clock/timing.json`; allows them on trunk | [`agents/worktrees.md`](../agents/worktrees.md); `tools/wt.py` |

## Adding a tool

1. Write it where its reader is: the whole tree here, one node's content in that node's stage.
2. Give it a row above — what it does, the command, what reads it — and move the places that cite
   an existing tool it replaces.
3. Run `python tools/docs_links.py` and `python tools/stage_check.py`; commit as `stage0/tools: …`
   under the policy that admits it.
4. If the tool decides something, the decision is a row of a stage's `choices.md`, not a comment
   here.
