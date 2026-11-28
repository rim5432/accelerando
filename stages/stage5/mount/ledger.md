# Stage 5 · mount ledger · s11–s18

**Date.** 2026-11-28. What the mount batch landed in the film's committed stack, slot by slot. The constraint that opened it is `K23`; the write boundary it works inside is [`film-boundary.md`](film-boundary.md).

## 1. The eight slots

| slot | window (film frames) | device rows in `film/layers/world.html` | `camera.path` keys | DOF | status |
|---|---|---|---:|---|---|
| s11 | 1120–1264 (144 f) | `["s11", makeSearchTree]` | 99 | not in `DOF_NODES` — reference arrive/hold crisp, radius 0 | landed |
| s12 | 1264–1408 (144 f) | `["s12", makePaperFigure]` | 94 | same, not in `DOF_NODES` | landed |
| s13 | 1408–1568 (160 f) | `["s13", makeGrootBody]` | 81 | in `DOF_NODES`; `soft` curve 0 on the hold, gather on fling/leave | device open: `sharp` null |
| s14 | 1568–1728 (160 f) | `["s14", makeSiteDust]` | 81 | in `DOF_NODES` | device open: `sharp` null, resolve clamp |
| s15 | 1728–1888 (160 f) | `["s15", buildIsland]`, `["s15", makePromptTyping]` | 22 | in `DOF_NODES`, `sharp` = island disc centre, `soft` 12 → 26 → 0 | landed |
| s16 | 1888–2048 (160 f) | none (void slot, `C15`) | none, `camera: null` | — | landed as void |
| s17 | 2048–2208 (160 f) | `["s17", makeBlackWhip]` | 2 (hold-only) → being replaced | not in `DOF_NODES` | wired, motion open |
| s18 | 2208–2432 (224 f) | pending | pending | pending | open |

## 2. Shared-file edits made by the writer

| file | edit |
|---|---|
| `film/timing.js` | eight `camera` blocks (s11, s12, s13, s14, s15, s17 written; s18 pending); s12's old `{ push: 1.13 }` replaced by its path |
| `film/layers/world.html` | eight device imports; seven device rows; `"s15"` added to `DOF_NODES`; a change-less dock fallback in the device loop |
| `film/systems/camera.js` | **none** — the generic `path` mechanism already carried it |
| `film/systems/beam.js`, `film/layers/beam.html`, `film/systems/materials.js` | **none** |

## 3. The one mechanism the mount had to add

`world.html`'s device loop read `node.change.arrive` unguarded, and s17 / s18 carry `change: null`. The writer added the fallback:

```js
const dock = node.change ? node.change.arrive : node.f0;
const frame = flat
  ? rig.deviceFrame(node)
  : rig.stationFrameAt((dock + 1) / FILM.fps);
```

`rig.deviceFrame` still reads `change.arrive`; no flat device mounts on a change-less slot (s11/s12 are flat and carry a change, s15 is flat and carries a change), so the guard covers every case without touching `camera.js`.

## 4. What the mount did not close

- **s17's motion.** The slot is wired but the whip's three swings, the swept terrain pass and the roll are still owed (`C23`); as mounted, the camera path holds for the whole window, so the root composition reports `dead_stretch` over 69.50–73.01 s. Reference 064 has the green disc at 45.9 % green; ours has the void's stars — the disc belongs to `buildIsland`, mounted on s15, and is not in s17's frustum.
- **Depth of field is gated on `sharp`.** `dofAt` returns radius 0 whenever `sharp` is null, so membership in `DOF_NODES` alone lights nothing. s13/s14 returned `sharp: null` at first landing; only s15 names a point.
- **The film's film-hunks are uncommitted** for the reason in `film-boundary.md` §3.

## 5. Numbers the mock-up frames gave before the continuous pass

| frame | reading |
|---|---|
| root, t 40.0 s (s12) | void 3.0 % lit, HUD `2025.01 DeepSeek-R1`, star field |
| root, t 69.5 s (s17) | `lit_pct` 2.71, `median_luma` 8.0, `mean_luma` 13.6 — stars, whip streaks, HUD `2026.06` |
| root, t 72.9 s (s17) | `lit_pct` 2.73, `median_luma` 8.0, `mean_luma` 13.6 — same picture, no motion |

## 6. The continuous pass

Both segments exist and were checked with `ffprobe`; the numbers are in `delta-mount.md` §1.

| segment | frames | duration | size | verdict |
|---|---|---|---|---|
| A · s11–s14 | 608 | 20.266667 s | 27,044,580 B | re-rendered after the s11 frames-as-seconds fix; the first pass is superseded |
| B · s15–s18 | 704 | 23.466667 s | 25,237,917 B | first and only pass; five s18 beats land in the window |

Tiling: 1312 frames, 43.733 s, no seam at f1728. Sixteen stills were pulled from these two files
(`segments/stills/`), eight per segment, and measured; §2 of `delta-mount.md` is built from them.

Section 4 above is now partly stale: the film hunks it calls uncommitted landed in `fe0496c` and
`9e940ab`, and the `dead_stretch` it quotes was cleared when s17's 14-key path replaced the two-key
first version. The disc, the depth-of-field gate and the audio bed remain as written.
