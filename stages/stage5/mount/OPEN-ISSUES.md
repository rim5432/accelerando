# Open issues

**This is a record of failures and open items. The current state is not a baseline and is not frozen.**
Nothing here is a claim that a shot matches the reference; each row is a thing that is still wrong,
with the evidence that shows it wrong and what the next pass has to prove before the row closes.

Where a slot's three acceptance lines for the next round are listed, they are the lines the owner set,
not lines this pass invented: a shot is done when all three read clean, and until then the record keeps
saying so.

## Evidence index

The readings below come from these files. They are stored as evidence of *what was measured*, not as a
state to build on — a re-render replaces them and this index is updated with it.

| evidence | path | bytes | sha256 |
|---|---|---|---|
| segment A, s11–s14 | `stages/stage5/mount/renders/segA-s11-s14-draft.mp4` | 27,044,580 | `c5282d6074dcdd45dec806251eca9b09f975e96f3ee82b9abcfb043715607138` |
| segment B, s15–s18 | `stages/stage5/mount/renders/segB-s15-s18-draft.mp4` | 25,237,917 | `aba107f87e9b2139a537bf5b865802867999882c86cc4ae3854551676d2ba736` |

Stills, extracted from those two files with `ffmpeg -ss <(filmF − base)/30>` (base 1120 / 1728), measured
with `frame.py measure --threshold 96 --share 0.25`:

| slot | still A (arrive) | still B (hold) |
|---|---|---|
| s11 | `segments/stills/s11-arrive-f1137.png` (633,124 B, f1137) | `segments/stills/s11-hold-f1200.png` (669,819 B, f1200) |
| s12 | `s12-arrive-f1281.png` (983,888 B) | `s12-hold-f1347.png` (1,149,124 B) |
| s13 | `s13-arrive-f1425.png` (584,947 B) | `s13-hold-f1486.png` (553,897 B) |
| s14 | `s14-arrive-f1585.png` (1,632,006 B) | `s14-hold-f1686.png` (1,503,338 B) |
| s15 | `s15-arrive-f1737.png` (135,248 B) | `s15-hold-f1793.png` (132,451 B) |
| s16 | `s16-mid-f1960.png` (434,321 B) | `s16-pregate-f2035.png` (434,321 B, byte-identical) |
| s17 | `s17-mid-f2130.png` (622,541 B) | — |
| s18 | `s18-eq-f2240.png` (958,801 B) | `s18-hold-f2300.png` (1,984,512 B), `s18-terrain-f2380.png` (1,447,718 B) |

Reference frames: `reference/01_frames/1fps/038.jpg` … `080.jpg`, measured with the same call.

## s11 — not matched

- **Reads as a hairline fan, not branches.** Evidence `s11-hold-f1200.png` against `038.jpg/039.jpg`.
  Structural causes, named: every link is a `LineBasicMaterial` stroke, which WebGL draws at one device
  pixel no matter the world size; joints are `PointsMaterial` dots with `sizeAttenuation: false` at
  3–4 px and a 0.45 tint, the same size and brightness as the void's own star dots, so they vanish
  against it; fork angles are 0.22–0.42 rad applied to an already-normalised parent direction, so each
  generation re-normalises back toward +y and the canopy never opens.
- **Right crown short.** rel-tip x +0.76 u against the probe band's +1.49 u; the missing ~0.8 u is a
  random-walk bias in x, which is why a rigid shift does not help.
- **Too bright.** hold `mean_luma 13.8` against 039's 8.5 — 1.62×; `lit_pct 3.81` against 2.20.
- Debts carried: C24 (composition), C37 (the mount passes frames while the device's growth thresholds
  are seconds).
- **Single-scene loop (2026-11-29).** v15 is the latest attempt: 187 nodes, 5.17 × 10.88 u, visible fork
  levels and joint dots, but the canopy is sparse and vertical, the crown top sits at ~38 % of frame
  against 038's ~27 %, and the lower-left quadrant is bare. Not accepted. Attempt log:
  [`iterations/s11/README.md`](iterations/s11/README.md), comparison `iterations/s11/ref-vs-v15.jpg`.
- **Hold brightness is layer-blocked.** With the tree hidden, void + HUD reads mean luma 13.5 against
  039's 8.5 (1.59×), so no device tint can bring the combined hold under 1.6× of 039. Against 038
  (12.9) v15 reads 15.4 (1.19×). The hold comparator (038 arrive vs 039 hold) and a per-slot void
  gain are open decisions; this is not an s11 device item.
- Next round must prove, and nothing else counts: (1) visible fork levels and joints, not an even fan;
  (2) the right crown within 0.8 u of the probe band; (3) hold luma no more than 1.6× the reference's.

## s12 — not matched

- **16 stations against the reference's 12** (C11). The extra four push the large circle out of frame:
  hold `98.8×88.3%` against `045.jpg`'s `66.2×74.1%`; `mean_luma 16.8` against 6.2.
- The big circle is clipped by the frame edge; the reference keeps two circles inside the page.
- Next round must prove: station count matches the reference's construction order; both circles inside
  the frame; hold luma within 1.6× of 045.

## s13 — not matched

- **Voxel body against the reference's double wireframe sphere** (C12, a by-design divergence recorded
  earlier; it stays open because the cost — silhouette — is visible at hold).
- **Exposure.** hold `42.5×54.7% / 31.5 / 17.02` against `050.jpg`'s `56.2×66.9% / 7.0 / 2.33` — 4.5×
  the reference's mean luma.
- Next round must prove: the silhouette question is either answered or re-recorded with its cost;
  hold luma within 1.6× of 050; the morph reads as motion, not a scale pop.

## s14 — not matched

- **Shape.** hold `90.6×37.4%` against `056.jpg`'s `42.5×74.9%`: ours is a wide band, the reference is a
  tall sphere-shaped mass. Mean luma already matches (22.4 / 22.1), so brightness is not the open item.
- **C13** (dust column against the reference's island) remains an accepted divergence; the band shape is
  not.
- Next round must prove: the silhouette is tall, not wide; the column's core holds through the window;
  no single-frame step over 3 px in the entry.

## s15 — not matched

- **Detail scale.** `s15-arrive-f1737.png` shows large flat plates where `063.jpg` shows dense micro-voxels
  with canopy and window detail (K6 close-up reading).
- **The wash-out beat is only partial.** arrive `mean_luma 113.0` against `062.jpg`'s 188.7; hold
  `67.3 / 42.18` against the reference's bright field.
- Next round must prove: a wash-out beat of the reference's brightness lands inside the slot; plate
  detail scale is finer than one plate per tenth of frame; the flyover keeps the island's edge in frame.

## s16 — deviates from the reference by design, and that is the open item

- The film declares this slot "The white gate": `change: null`, `camera: null`, `title: ""`, so ours is a
  void starfield then gate g01 white at f2039–2047. `s16-mid-f1960.png` and `s16-pregate-f2035.png` are
  byte-identical, which is what a static void gives.
- The reference spends 063–068 inside the same island; ours does not shoot that beat (C15). The cost —
  an island beat with no shot — is what stays open.
- Next round must prove: either the beat is shot (island carried across s15→s16 without a second
  instance, K10) or the record says plainly that the film's slot definition wins and the beat is gone.

## s17 — open deviation (b)

- The whip's three swings, peaks 1053 / 546 px and roll ±125°, are in the frame; `s17-mid-f2130.png` reads
  `100×99.2% / 14.0 / 3.11` against `069.jpg`'s `100×41.8% / 23.1 / 11.44`.
- **The green disc the whip should pass through is missing.** It belongs to `buildIsland`, mounted on
  s15, and is not in s17's frustum.
- Next round must prove: either the disc is in the whip's path, or the deviation is re-declared with its
  cost in the record; hold luma within 1.6× of 069 is not required until the disc exists.

## s18 — blocked, in part

- **B2 — no clean reference for cloud and orb.** Only `072.jpg` (cloud, one frame) and `073.jpg` (orb,
  one frame) survive at 1 fps; `cells/s18/ref-hold.png` is a f2235 HUD state and unusable.
- **B4 — terrain is a grey voxel stand-in.** Wiring `buildIsland` here makes a second instance of the
  module mounted on s15 (K10). `s18-terrain-f2380.png` reads `42.9 / 19.77` against `080.jpg`'s
  `31.5 / 17.93`.
- The four states land (`s18-eq-f2240.png`, `s18-hold-f2300.png`), so what is blocked is material, not
  timing.
- Next round must prove: the stand-in is replaced or the block is re-declared with its reason; the
  equation→cloud→orb→burst→terrain order survives; hold luma within 1.6× of 072/080.

## Cross-slot open items

| item | state |
|---|---|
| audio | one temp bed at `film/` root; stage9 has no event table, so nothing is scored |
| C37 | `play(since, ride)` passes frames, the layout thresholds are seconds; four devices convert internally and the contract still has no unit |
| C15 / C12 / C13 | by-design divergences whose costs are recorded above and not closed |
| s11/s12 exposure | the void's own smoke and star brightness is part of the reading; reducing the device's tint alone may not reach 1.6× |
| cleanup | engine caches under `stages/stage5/**/.hyperframes/` were deleted (26 dirs, 104.7 MB, untracked and regenerable). Root-level `beam.js`, `hud.js`, `film/audio/`, `.waveform-cache/`, `.git-commit-msg.txt`, `.git-msg-s4.txt` were left alone pending ownership confirmation |

## Order of work

s11 → s12 → s13 → s14 → s15 → s16 → s17 → s18, one at a time. Each scene: reference frame against ours,
root cause named, only that slot's device and its pose row touched, a single-slot render with HUD/void/beam
present, arrive + hold stills, one delta line, commit, then stop for a read before the next scene.
