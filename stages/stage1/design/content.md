# Stage 1 · Content register

This is the register of what the film says and what it carries — the copy the HUD
shows, and the assets it sets them in. It is not one of the five records: it decides
nothing, holds no string, no check and no reason, and points at the file that owns
each. The strings stay in [`STORYBOARD.md`](../../../STORYBOARD.md); the checks in
[`constraints.md`](constraints.md); the reasons in [`rationale.md`](rationale.md).

It is a register, not an explanatory page: the plan enters it at its top pointer
([`plan.md`](plan.md)), C52 admits it, and no task reads it (C79).

**Statuses.** `designed` · `checked` · `placed` · `built`. A row turns `checked` when
`node tools/clock/check_copy.mjs` re-reads its block against the node table and finds
no fault (`K13`); it turns `placed` when a built frame carries its copy, and `built`
when the device performs. Until then the row is `designed`.

## The copy

| ID | The content | Owner | Status | Source dossier |
|---|---|---|---|---|
| CT01 | no copy; the year in the HUD | `STORYBOARD.md` · Frame 0 · World | `designed` | none — a scene of the world, no claim (K12 clear) |
| CT02 | no copy; the year rolls | `STORYBOARD.md` · Frame 1 · Rewind | `designed` | none — a transition, no claim (K12 clear) |
| CT03 | date · title · subtitle | `STORYBOARD.md` · Frame 2 · Perceptron | `placed` | Cornell news of the 1958 demonstration, 2019-09-25; Rosenblatt, *Psychol. Rev.* 65(6) |
| CT04 | date · title · subtitle | `STORYBOARD.md` · Frame 3 · Deep Blue | `placed` | IBM · ibm.com/history/deep-blue; IBM THINK, 2017-05-11 |
| CT05 | date · title · subtitle | `STORYBOARD.md` · Frame 4 · AlexNet | `designed` | Krizhevsky et al., NeurIPS 2012; ILSVRC-2012 index |
| CT06 | date · title · subtitle | `STORYBOARD.md` · Frame 5 · AlphaGo | `designed` | Google, 2016-03-08; DeepMind |
| CT07 | date · title · subtitle | `STORYBOARD.md` · Frame 6 · Transformer | `designed` | Vaswani et al., arXiv:1706.03762, 12 Jun 2017 |
| CT08 | date · title · subtitle | `STORYBOARD.md` · Frame 7 · GPT-3 | `designed` | Brown et al., arXiv:2005.14165, 28 May 2020 |
| CT09 | date · title · subtitle | `STORYBOARD.md` · Frame 8 · ChatGPT | `designed` | OpenAI, 2022-11-30; the Guardian, 2 Feb 2023 |
| CT10 | date · title · subtitle | `STORYBOARD.md` · Frame 9 · Aurora | `designed` | Argonne National Laboratory · Aurora SC23 update, 16 Nov 2023; factsheet, Jul 2024 |
| CT11 | date · title · subtitle | `STORYBOARD.md` · Frame 10 · AlphaFold | `designed` | the Nobel Prize in Chemistry 2024, 9 Oct 2024 |
| CT12 | date · title · subtitle | `STORYBOARD.md` · Frame 11 · DeepSeek-R1 | `designed` | DeepSeek-R1, arXiv:2501.12948, 22 Jan 2025 |
| CT13 | date · title · subtitle | `STORYBOARD.md` · Frame 12 · IMO 2025 | `designed` | Google DeepMind, 21 Jul 2025 |
| CT14 | date · title · subtitle | `STORYBOARD.md` · Frame 13 · GR00T N1.7 | `designed` | NVIDIA, Hugging Face blog, 17 Apr 2026 |
| CT15 | date · title · subtitle | `STORYBOARD.md` · Frame 14 · Mythos 5 | `designed` | Anthropic, 9 Jun 2026 |
| CT16 | date · title · subtitle | `STORYBOARD.md` · Frame 15 · One Prompt | `designed` | Anthropic, 9 Jun 2026; the builder's write-up, 11 Jun 2026 |
| CT17 | no copy; the year holds | `STORYBOARD.md` · Frame 16 · The white gate | `designed` | none — the film's own step (C39); the capture's first white |
| CT18 | no copy; the year holds and crosses | `STORYBOARD.md` · Frame 17 · The fall to black | `designed` | none — the film's own step (C39); the capture's first black |
| CT19 | date range · title · subtitle | `STORYBOARD.md` · Frame 18 · Navier–Stokes | `designed` | OpenAI, 8 Sep 2026; Science/AAAS, 8 Sep 2026 |
| CT20 | no date; two typed credit lines | `STORYBOARD.md` · Frame 19 · The credit | `designed` | none — our own line (C33), true of this build |
| CT21 | no date; the HUD leaves | `STORYBOARD.md` · Frame 20 · The reveal | `designed` | none — the film's own structure (`stage0/K19`, `stage0/L39`–`L41`) |
| CT22 | no date | `STORYBOARD.md` · Frame 21 · The loop | `designed` | none — the film's own structure (C28) |

## The assets

| ID | The asset | Owner | Licence | Receipt |
|---|---|---|---|---|
| AS01 | `assets/fonts/film-latin.woff2` — the face the HUD sets | [`../stage2/design/choices.md`](../../stage2/design/choices.md) · C24 | SIL OFL 1.1, [`OFL-IBMPlexSans.txt`](../../../assets/fonts/OFL-IBMPlexSans.txt) beside it | `git hash-object assets/fonts/film-latin.woff2` |
| AS02 | `assets/audio/standin-bed.wav` — the stage 0 T8.2 stand-in bed | [`../stage0/design/choices.md`](../../stage0/design/choices.md) · C33, C44 | none — synthesised by ffmpeg alone, nothing captured (`stage0/K5`) | `stages/stage0/snapshots/make-audio.py --check`; committed to Git |
| AS03 | `assets/audio/temp/track.wav` — the temp track | [`choices.md`](choices.md) · C41; [`../stage2/design/choices.md`](../../stage2/design/choices.md) · C14 | none — generated from the table, no recorded material | `stages/stage2/tools/make_track.py --check`; gitignored, no hash |

## The flow

1. The string changes in its owner block in a stage that is open, with a `C` row in
   that stage's `choices.md` naming it.
2. `node tools/clock/check_copy.mjs` re-reads the block against the node table.
3. `python tools/stage_check.py` reads the records.
4. The register's status and the row's date are written here, against the row's owner.
5. No value is copied into the register: the string, the figure and the source line
   stay in `STORYBOARD.md`; this page carries the ID, the owner, the state and the
   receipt only.

## Sources

- [`../../../STORYBOARD.md`](../../../STORYBOARD.md) — every block's claim, window and source line.
- [`choices.md`](choices.md) · C7–C28 — the node table; C31 the face; C41 the placeholder bed.
- [`constraints.md`](constraints.md) · K13 — the copy check.
- [`../../../assets/fonts/README.md`](../../../assets/fonts/README.md), [`../../../assets/audio/README.md`](../../../assets/audio/README.md) — the assets' provenance.
- [`../../roadmap.md`](../../roadmap.md) · *Who owns what* — the register's ownership.
