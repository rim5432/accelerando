# Stage 2 · Content register — slots 2 and 3 at build depth

This is the register at build depth for the two nodes this stage built: slot 2,
Perceptron, and slot 3, Deep Blue. It carries what those two blocks carry, the assets
they set, and the receipts that hold them. It does not restate the flow:
[`../stage1/design/content.md`](../stage1/design/content.md) · *The flow* is the
register's flow, and this page follows it. It decides nothing, holds no string and no
reason; the strings stay in [`STORYBOARD.md`](../../../STORYBOARD.md), the checks in
[`constraints.md`](constraints.md), the reasons in [`rationale.md`](rationale.md).

The two devices are stand-in geometry that performs nothing (`choices.md` · C26): the
copy is placed on screen, the verb is owed to T12.

## The copy at build depth

| ID | The content | Owner | Status | Check | Source dossier |
|---|---|---|---|---|---|
| CT03 | date · title · subtitle | `STORYBOARD.md` · Frame 2 · Perceptron | `placed` | `stage1/K13`; [`constraints.md`](constraints.md) · K8, K13 | Cornell news of the 1958 demonstration, 2019-09-25; Rosenblatt, *Psychol. Rev.* 65(6) |
| CT04 | date · title · subtitle | `STORYBOARD.md` · Frame 3 · Deep Blue | `placed` | `stage1/K13`; [`constraints.md`](constraints.md) · K8, K13 | IBM · ibm.com/history/deep-blue; IBM THINK, 2017-05-11 |

## The assets at build depth

| ID | The asset | Owner | Licence | Receipt |
|---|---|---|---|---|
| AS01 | `assets/fonts/film-latin.woff2` — the face the two nodes' HUD sets | [`choices.md`](choices.md) · C24 | SIL OFL 1.1, [`OFL-IBMPlexSans.txt`](../../../assets/fonts/OFL-IBMPlexSans.txt) beside it | `git hash-object assets/fonts/film-latin.woff2` → `c83a0e5ba00f5ef76ae63d5bf7fadf1c99b1717a`; `stages/stage2/tools/make_face.py --check` |
| AS03 | `assets/audio/temp/track.wav` — the temp track under the two nodes | [`choices.md`](choices.md) · C14; [`../stage1/design/choices.md`](../stage1/design/choices.md) · C41 | none — generated from the table, no recorded material | `stages/stage2/tools/make_track.py --check`; gitignored, no hash |

## The flow

The register's flow is [`../stage1/design/content.md`](../stage1/design/content.md) ·
*The flow*; this page does not restate it. Here a row moves only as this stage's build
places the copy: the two rows above are `placed` against the stills and the slice this
stage logged, and the devices' verb stays owed to T12 (`C26`).

## Sources

- [`../../../STORYBOARD.md`](../../../STORYBOARD.md) · Frames 2–3 — the blocks' claim, window and source line.
- [`choices.md`](choices.md) · C14, C24, C26; [`constraints.md`](constraints.md) · K8, K13; [`../stage1/design/constraints.md`](../stage1/design/constraints.md) · K13.
- [`../../../assets/fonts/README.md`](../../../assets/fonts/README.md); [`../tools/make_track.py`](../tools/make_track.py).
- [`../../roadmap.md`](../../roadmap.md) · *Who owns what*.
