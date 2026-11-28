# Mount baseline, 2026-11-29

**This is a mount-runs baseline, not a match-to-the-reference baseline.** What it freezes is that all
eight nodes s11–s18 render inside the film's own layer stack, on the film clock, as two continuous
segments. It does **not** claim that any slot resembles `reference/01_frames/1fps/`. Every slot below
carries open deltas, and §4 says which ones are structural rather than cosmetic.

Read it as: *the wiring is good enough to build on, and here is exactly how far each shot got*, so that
the next pass changes one scene at a time with something stable underneath.

## 1. What is frozen

| item | value |
|---|---|
| commit | `00f00c4` — `stage5: mount ledger, per-slot deltas and the two continuous segments` |
| preceding mount commits | `fe0496c` (eight `camera.path` tables, nine device rows, the window gate), `9e940ab` (the change-less dock), `abe2e50` (eight device modules) |
| tag | `stage5-mount-baseline-2026-11-29` (annotated, points at `00f00c4`) |
| working tree | `git status --porcelain -- stages/stage5`: empty |
| stage5 tests | `tools/stage_check.py --root .` → 1 finding, `stage9 O pending` (another stage's) |
| render lane | `free` |
| disk | D: 80.8 GB free of 630.2 GB |

### Tag convention

The repository had **no tags at all** before this one, and no naming rule in `AGENTS.md`,
`CLAUDE.md`, `README.md` or `BRIEF.md`. The name the owner asked for is therefore used verbatim, and
the convention it sets is `stage<N>-<what>-baseline-<YYYY-MM-DD>` — annotated, pointing at a
mount-batch commit, never moved afterwards. A baseline tag is a bookmark, not a release: if a later
single-scene pass supersedes this state, it gets its own tag rather than this one being replaced.

## 2. The two segments

| segment | path | bytes | frames | duration | sha256 |
|---|---|---|---|---|---|
| A · s11–s14 | `stages/stage5/mount/renders/segA-s11-s14-draft.mp4` | 27,044,580 | 608 | 20.266667 s | `c5282d6074dcdd45dec806251eca9b09f975e96f3ee82b9abcfb043715607138` |
| B · s15–s18 | `stages/stage5/mount/renders/segB-s15-s18-draft.mp4` | 25,237,917 | 704 | 23.466667 s | `aba107f87e9b2139a537bf5b865802867999882c86cc4ae3854551676d2ba736` |

Both: h264 1080×1920 30 fps + AAC 48 kHz (950 / 1100 audio frames), `draft` quality, cut from the
same film root with `--start <s> --end <s>` at 37.333333–57.6 and 57.6–81.066667. Together 1312
frames / 43.733 s over f1120–2432, continuous at f1728.

These files are **ignored by git** (`renders/` is in `.gitignore` — the same rule every stage's
renders live under), so they are on disk only. The sha256 above is the only way to prove a later
render is or is not this one; re-rendering at delivery quality must not be mistaken for these.

## 3. Stills, one arrive and one hold per slot

All sixteen were extracted with `ffmpeg -ss <(filmF − base)/30>` from the two files in §2, base 1120 / 1728,
and measured with `frame.py measure --threshold 96 --share 0.25`.

| slot | still | bytes | film frame |
|---|---|---|---|
| s11 | `segments/stills/s11-arrive-f1137.png` | 633,124 | 1137 |
| s11 | `segments/stills/s11-hold-f1200.png` | 669,819 | 1200 |
| s12 | `segments/stills/s12-arrive-f1281.png` | 983,888 | 1281 |
| s12 | `segments/stills/s12-hold-f1347.png` | 1,149,124 | 1347 |
| s13 | `segments/stills/s13-arrive-f1425.png` | 584,947 | 1425 |
| s13 | `segments/stills/s13-hold-f1486.png` | 553,897 | 1486 |
| s14 | `segments/stills/s14-arrive-f1585.png` | 1,632,006 | 1585 |
| s14 | `segments/stills/s14-hold-f1686.png` | 1,503,338 | 1686 |
| s15 | `segments/stills/s15-arrive-f1737.png` | 135,248 | 1737 |
| s15 | `segments/stills/s15-hold-f1793.png` | 132,451 | 1793 |
| s16 | `segments/stills/s16-mid-f1960.png` | 434,321 | 1960 |
| s16 | `segments/stills/s16-pregate-f2035.png` | 434,321 | 2035 |
| s17 | `segments/stills/s17-mid-f2130.png` | 622,541 | 2130 |
| s18 | `segments/stills/s18-eq-f2240.png` | 958,801 | 2240 |
| s18 | `segments/stills/s18-hold-f2300.png` | 1,984,512 | 2300 |
| s18 | `segments/stills/s18-terrain-f2380.png` | 1,447,718 | 2380 |

## 4. Per slot: what is mounted, what is still short

Numbers are ours / reference, extent as % of frame, then mean luma, then lit share at 96 / 0.25.

| slot | mounted | still short | kind |
|---|---|---|---|
| s11 | 141 nodes, 7 layers `1:2:4:8:18:37:71`, bbox 4.77×7.83×0.42 u, pink chain of 7 lit segments to a red head; hold `98.1×65.9 / 13.8 / 3.81` vs 039 `66.5×75.9 / 8.5 / 2.20` | reads as a **hairline fan**, not branches with joints; 1.6× bright; right crown ~0.8 u short (tip +0.76 u vs probe band +1.49 u) | **structural** |
| s12 | 16 stations A–P, diameter/circle construction, 94-key path (pose error ≤0.066 px); hold `98.8×88.3 / 16.8 / 5.13` vs 045 `66.2×74.1 / 6.2 / 2.19` | 16 vs 12 stations (C11) drives the large circle out of frame; 2.3× bright | structural (count) |
| s13 | voxel body, `MORPH 0.5333`, `T_EXIT 4.7515`, `sharp` at body centroid, hold steady; `42.5×54.7 / 31.5 / 17.02` vs 050 `56.2×66.9 / 7.0 / 2.33` | body where the reference is a double wireframe sphere (C12); 4.5× bright | by design + exposure |
| s14 | dust column + core + ring band, `PARTICLE_GAIN 0.4`; hold `90.6×37.4 / 22.4 / 5.47` vs 056 `42.5×74.9 / 22.1 / 10.74` | mean matches, silhouette is a band not a sphere (C13) | by design + shape |
| s15 | island from `buildIsland`, 22-key flyover, typing reveal (`On` mid-decode at f1737), `sharp` at plate centre; `100×66.2 / 67.3 / 42.18` vs 062 `100×100 / 188.7 / 100` | plate detail scale is coarse (K6); the wash-out beat only partly reproduced | scale |
| s16 | void starfield + white gate g01 f2039–2047, `change: null`, `camera: null`; mid and pre-gate frames byte-identical | the reference spends this slot inside the island — the second island beat is not shot (C15) | by design, cost recorded |
| s17 | three swings L–R–L, peak 1053 / 546 px, roll ±125°, mirror diff non-zero | the green disc the whip should pass through is missing — open deviation (b) | open |
| s18 | five beats land (equation f2240 → cloud → orb → burst → grey terrain f2380); `sharp` fallback `f0 + CHANGE.arrive` | terrain is a grey stand-in (B4); cloud and orb have no clean reference frame (B2) | blocked |

## 5. What was cleaned, and what was not touched

Cleaned: every engine cache under stage5 — `stages/stage5/**/.hyperframes/` (26 directories,
104.7 MB, all untracked and regenerable; the CLI rebuilds them on the next run). Nothing tracked was
removed; renders, stills, reports, rehearsal sources and `runtime/` snapshots are untouched. D: went
from 80.8 GB free to 80.6 GB after the cleanup and the baseline's own writes, so the freed 104.7 MB
is inside noise against a 49.9 MB render pair still on disk.

Not touched, because they do not look like stage5's: `beam.js` (root, 6,785 B, 11-28 01:19),
`hud.js` (root, 10,102 B, 11-28 01:43), `film/audio/` (8 files, 11-27 21:45), `.waveform-cache/`
(2 files, 11-27 20:53), `.git-commit-msg.txt` (11-27 21:11), `.git-msg-s4.txt` (11-28 14:20). Their
first lines point at stage2's beam and HUD modules and at a stage4 commit message; the owner is
asked to confirm before any of them move.

## 6. How the next pass proceeds

One scene at a time, in order s11 → s12 → s13 → s14 → s15 → s16 → s17 → s18. No parallel batch. For
each scene: reference frame against ours, the root cause named, only that slot's device and its pose
row touched, a single-slot render (that slot's own film window, with HUD/void/beam present),
arrive + hold stills, one delta line, commit, stop for the owner's read before the next scene.

s11 is first, against `reference/01_frames/1fps/038.jpg`, with three acceptance lines set by the
owner: visible branch levels and joints (not an even fan), the right crown within 0.8 u, and hold
luma no more than the reference's 1.6×.
