# Stage 5 · Content register — slots 11–18 at build depth

This is the register at build depth for the eight nodes this stage builds: slots 11–18 of act
*The proof*. It carries what those eight blocks carry, the assets they set, and the receipts that
hold them. It does not restate the flow:
[stages/stage1/design/content.md](../../../stages/stage1/design/content.md) · *The flow* is the register's flow,
and this page follows it. It decides nothing, holds no string and no reason; the strings stay in
[`STORYBOARD.md`](../../../STORYBOARD.md), the checks in [`constraints.md`](../../../stages/stage5/design/constraints.md), the
reasons in [`rationale.md`](../../../stages/stage5/design/rationale.md).

The eight devices are builds of this stage; slots 13–15 are mounted in the worktree's `film/`,
landed (`C72`, `L90`). The copy waits for the mount
batch, and the verb is owed with it (`C24`).

## The copy at build depth

| ID | The content | Owner | Status | Check | Source dossier |
|---|---|---|---|---|---|
| CT12 | 2025.01 · "DeepSeek-R1" · "A long chain of reasoning before it answers." | `STORYBOARD.md` · Frame 11 · DeepSeek-R1 | `owed` — the copy waits for the mount batch (`C24`) | `stage1/K13`; [`constraints.md`](../../../stages/stage5/design/constraints.md) · K17 | DeepSeek-R1, arXiv:2501.12948, 22 Jan 2025 · https://arxiv.org/abs/2501.12948 |
| CT13 | 2025.07 · "IMO 2025" · "IMO graders: 35 of 42 points, gold-medal level." | `STORYBOARD.md` · Frame 12 · IMO 2025 | `owed` — the copy waits for the mount batch (`C24`) | `stage1/K13`; [`constraints.md`](../../../stages/stage5/design/constraints.md) · K17 | Google DeepMind, 21 Jul 2025 · https://deepmind.google/discover/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/ |
| CT14 | 2026.04 · "AI begins building itself" · "A new model helps debug its own training and deployment." | `STORYBOARD.md` · Frame 13 · AI begins building itself | `owed` — the copy waits for the mount batch (`C24`; the window's card placement and its 02 → 03 → 04 date segments are in the HUD's landed files (`L90`)) | `stage1/K13`; [`constraints.md`](../../../stages/stage5/design/constraints.md) · K17 | reference\00_source\original.mp4 · 48.0–51.4s 卡片原文 |
| CT15 | 2026.05 → 2026.06 (06 lands at 55.13, f1654) · no HUD title · no in-world string of ours — the prompt is staged as a bare caret (`C66`) | `STORYBOARD.md` · Frame 14 · World-seed | `owed` — the date waits for the mount batch (`C24`); the caret is the prompt's whole staging until our wording is chosen | `stage1/K13`; [`constraints.md`](../../../stages/stage5/design/constraints.md) · K17 | reference\00_source\original.mp4 · 54.2–57.5s; the reference's in-world string is quoted there only |
| CT16 | 2026.06 · "One sentence, one world." · "A single prompt builds a playable block world." | `STORYBOARD.md` · Frame 15 · One sentence, one world | `owed` — the copy waits for the mount batch (`C24`; decodes at 59.0 in the worktree's mount) | `stage1/K13`; [`constraints.md`](../../../stages/stage5/design/constraints.md) · K5, K17 | reference\00_source\original.mp4 · 57.5–63.3s 卡片原文 |
| CT17 | no copy; the year holds 2026.06 | `STORYBOARD.md` · Frame 16 · The white gate | `owed` — the year under the gate waits for the mount batch (`C24`) | [`constraints.md`](../../../stages/stage5/design/constraints.md) · K6 | none — the film's own step (`C39`); the capture's first white |
| CT18 | no copy; the year holds 2026.06 → 09 | `STORYBOARD.md` · Frame 17 · The fall to black | `owed` — the year under the gate waits for the mount batch (`C24`) | [`constraints.md`](../../../stages/stage5/design/constraints.md) · K7 | none — the film's own step (`C39`); the capture's first black |
| CT19 | 2026.09.01 → 09.08 · "Navier–Stokes" · "10,000 agents, 88 hours; unconfirmed, disputed." | `STORYBOARD.md` · Frame 18 · Navier–Stokes | `owed` — the copy waits for the mount batch (`C24`) | `stage1/K13`; [`constraints.md`](../../../stages/stage5/design/constraints.md) · K16, K17 | OpenAI, 8 Sep 2026 · https://openai.com/index/navier-stokes-solution/; Science/AAAS, 8 Sep 2026 · https://www.science.org/content/article/how-ai-math-breakthrough-ignited-controversy |

## The assets at build depth

| ID | The asset | Owner | Licence | Receipt |
|---|---|---|---|---|
| AS01 | `assets/fonts/film-latin.woff2` — the face the act's HUD sets | [stages/stage2/design/choices.md](../../../stages/stage2/design/choices.md) · C24 | SIL OFL 1.1, [`OFL-IBMPlexSans.txt`](../../../assets/fonts/OFL-IBMPlexSans.txt) beside it | `git hash-object assets/fonts/film-latin.woff2` → `c83a0e5ba00f5ef76ae63d5bf7fadf1c99b1717a`; `stages/stage2/tools/make_face.py --check` |
| AS03 | `assets/audio/temp/track.wav` — the temp track under the act | [stages/stage1/design/choices.md](../../../stages/stage1/design/choices.md) · C41; [stages/stage2/design/choices.md](../../../stages/stage2/design/choices.md) · C14 | none — generated from the table, no recorded material | `stages/stage2/tools/make_track.py --check`; gitignored, no hash |

## The flow

The register's flow is [stages/stage1/design/content.md](../../../stages/stage1/design/content.md) ·
*The flow*; this page does not restate it. Here a row moves only as this stage's build places the
copy: the eight rows above are `owed` against the mount batch (`C24`) — the probe renders carry no
HUD strings — and the devices' verb stays owed with it.

## Sources

- [STORYBOARD.md](../../../STORYBOARD.md) · Frames 11–18 — the blocks' claim, window and source line.
- [`choices.md`](../../../stages/stage5/design/choices.md) · C24; [`constraints.md`](../../../stages/stage5/design/constraints.md) · K5, K6, K7, K16, K17; [stages/stage1/design/constraints.md](../../../stages/stage1/design/constraints.md) · K13.
- [assets/fonts/README.md](../../../assets/fonts/README.md); [stages/stage2/tools/make_track.py](../../../stages/stage2/tools/make_track.py).
- [stages/roadmap.md](../../../stages/roadmap.md) · *Who owns what*.
