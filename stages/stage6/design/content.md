# Stage 6 · Content register — the frame's five slots at build depth

This is the register at build depth for the five windows this stage builds: slots 0, 1, 19, 20
and 21 — the opening, the rewind, the credit, the reveal, the loop. It carries what those blocks
say, the assets they set them in, and the receipts that hold them. It does not restate the flow:
[`../../../stages/stage1/design/content.md`](../../../stages/stage1/design/content.md) · *The flow*
is the register's flow, and this page follows it. It decides nothing, holds no string and no
reason: the strings stay in [`../../../STORYBOARD.md`](../../../STORYBOARD.md), the checks in
[`constraints.md`](constraints.md), the reasons in [`rationale.md`](rationale.md).

The register is not an explanatory page: the plan enters it at none of its task lines, and the
register is read beside the plan, not through its *Design pages* table.

**Statuses.** `designed` · `placed` · `built`. A row turns `placed` when a built frame carries its
copy — here, a rendered probe or a mounted clip; it turns `built` when the device performs on the
trunk. Until then the row is `designed`. Slot 21 carries no copy at all: the HUD is on neither
side of the seam (`K4`), so its row never leaves `designed`.

## The copy at build depth

| ID | The content | Owner | Status | Check | Source dossier |
|---|---|---|---|---|---|
| CT01 | No copy; the year reads `2026` at 1.4 s (frame 42), low and large; no title, no subtitle | `STORYBOARD.md` · Frame 0 · World | `placed` — the probe carries the year; the mount is payable now that the island has landed (`C43`) | `node tools/clock/check_copy.mjs` | none — a scene of the world, no claim (`stage1/K12` clear) |
| CT02 | No copy; the year rolls 2026 → 1950; the reversed Perceptron grid slab early in the rewind is the only later device in the shot | `STORYBOARD.md` · Frame 1 · Rewind | `placed` — the probe's roll reads 2026 → 1950 (`L9`–`L10`) | `node tools/clock/check_copy.mjs` | none — a transition, no claim |
| CT20 | Two typed lines, no date: "Built with HyperFrames and AI coding assistance." / "Every claim checked against its source." | `STORYBOARD.md` · Frame 19 · The credit | `placed` — mounted in the worktree, a glyph a frame, line 1 f2436–2483 and line 2 f2484–2523 (`L17`, `L19`); unlanded | `node tools/clock/check_copy.mjs`; `K8` — the strings appear in no file under `reference/` | none — our own line (`C5`, `C33`), true of this build |
| CT21 | No date; the HUD exits early in the slot; the axis carries our dates only — 1950 · 1970 · 1990 · 2010 · 2026 | `STORYBOARD.md` · Frame 20 · The reveal | `placed` — mounted, the dates along the bottom at 77.3 % H (`L19`); unlanded | `node tools/clock/check_copy.mjs`; `K4` — no ink on the seam's frames | none — the film's own structure (`stage1/design/choices.md` · C27) |
| CT22 | No date; no copy — the island again | `STORYBOARD.md` · Frame 21 · The loop | `designed` — no ink at the seam by `K4`; nothing to place until the mount (`C43`) | `node tools/clock/check_copy.mjs` | none — the film's own structure (`stage1/design/choices.md` · C28) |

## The assets at build depth

| ID | The asset | Owner | Licence | Receipt |
|---|---|---|---|---|
| AS01 | `assets/fonts/film-latin.woff2` — the face the frame's HUD sets | [`../../stage2/design/choices.md`](../../stage2/design/choices.md) · C24 | SIL OFL 1.1, [`../../../assets/fonts/OFL-IBMPlexSans.txt`](../../../assets/fonts/OFL-IBMPlexSans.txt) beside it | `git hash-object assets/fonts/film-latin.woff2` |
| AS03 | `assets/audio/temp/track.wav` — the temp track under the frame | [`../../stage1/design/choices.md`](../../stage1/design/choices.md) · C41; [`../../stage2/design/choices.md`](../../stage2/design/choices.md) · C14 | none — generated from the table, no recorded material (`stage2/K8`) | `stages/stage2/tools/make_track.py --check`; Git-ignored, no hash |

## The flow

The register's flow is
[`../../../stages/stage1/design/content.md`](../../../stages/stage1/design/content.md) · *The flow*;
this page does not restate it. Here a row moves only as this stage's build places the copy: the
credit's two lines and the reveal's dates are `placed` in the worktree's mount and stand `placed`
until the land, when the device performs and the row may turn `built`; the opening's year and the
rewind's roll are `placed` on the probes and payable with their mounts now that the island has
landed (`C43`).

## Sources

- [`../../../STORYBOARD.md`](../../../STORYBOARD.md) — every block's claim, window and source line.
- [`choices.md`](choices.md) · C5, C33 — the credit's lines and the mount batch; `C43` the re-based waiting slots.
- [`constraints.md`](constraints.md) · K4, K8 — the HUD at the seam, and the credit's strings.
- [`../../../assets/fonts/README.md`](../../../assets/fonts/README.md), [`../../../assets/audio/README.md`](../../../assets/audio/README.md) — the assets' provenance.
- [`../../roadmap.md`](../../roadmap.md) · *Who owns what* — the register's ownership.
