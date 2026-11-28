# Mount delta: s11–s18 in the film stack

Owner-measured, from the two delivered segments only — every "ours" number below was read out of a still
extracted from the mp4 in the same row, not from a root probe or a rehearsal frame, unless the row says
otherwise. Reference numbers come from `reference/01_frames/1fps/*.jpg` measured with the same
`frame.py measure --threshold 96 --share 0.25` call, so the two columns share a denominator.

## 1. The two segments

| segment | file | frames | duration | size | streams | film clock |
|---|---|---|---|---|---|---|
| A · s11–s14 | `renders/segA-s11-s14-draft.mp4` | 608 | 20.266667 s | 27,044,580 B | h264 1080×1920 30 fps + AAC 48 kHz, 950 frames, 10.68 Mb/s | f1120–1728 (t 37.333333–57.6) |
| B · s15–s18 | `renders/segB-s15-s18-draft.mp4` | 704 | 23.466667 s | 25,237,917 B | h264 1080×1920 30 fps + AAC 48 kHz, 1100 frames, 8.60 Mb/s | f1728–2432 (t 57.6–81.066667) |

Both are `--start <s> --end <s>` renders off the same film root, so they are continuous at f1728 and
tile 37.333 s→81.067 s with no seam: 1312 frames together, 43.73 s, the whole s11–s18 block.
Segment A was re-rendered after the s11 "frames-as-seconds" fix; the first pass
(26,803,331 B) is superseded and no longer referenced anywhere.

Audio: the film root carries one `<audio src="/assets/audio/temp/track.wav">` bed (17,529,644 B). Both
segments therefore carry the same temp track, cut by the CLI per segment. stage9 has no event table yet,
so this is a bed and not a scored mix — stated here rather than discovered at the end.

## 2. Per-slot delta, six dimensions

`ours` = still from the segment in §1 at the frame named; `ref` = the named 1 fps reference frame.
Extent = p5–p95 bbox as % of frame; luma = RGB mean; lit = share of pixels over the 96 threshold at 0.25.

| slot | geometry | framing / exposure (ours vs ref) | camera | HUD | material | motion | verdict |
|---|---|---|---|---|---|---|---|
| **s11** f1120–1264 | 141 nodes, 7 layers `1:2:4:8:18:37:71`, bbox 4.77×7.83×0.42 u, lit chain 7 segments, red head at tip | arrive f1137 `100×53.3 / 13.2 / 2.87` vs 037 `57.5×80.9 / 13.9 / 4.12`; hold f1200 `98.1×65.9 / 13.8 / 3.81` vs 039 `66.5×75.9 / 8.5 / 2.20` | 99-key path, max pose error 0.61 px, law gap 0.0992 u; arrive→hold→leave all hit | `2025.01 / DeepSeek-R1 / A long chain of reasoning before it answers.` verbatim from `timing.js`; ref is Chinese (`推理模型 / 先想再答，还会发现自己想错了`) — language follows film by design | hairlines at wire 0.40 additive; ref segments are thick bars with visible joint dots; lit path is `beamPink`, ref path is near-white | three-phase grow/hold/leave confirmed in the mp4; exit is the shallow `REST_SCALE·(1+0.15q)` | **mounted, visibly short of the reference**: geometry is a branching fan when rendered to film scale, not a bushy tree. C24 residual: crown right bound +0.76 u vs the +1.49 u set by the earlier probe band |
| **s12** f1264–1408 | 16 stations A–P and a diameter/circle construction, one large circle clipped by the frame edge | arrive f1281 `99.6×92.3 / 17.6 / 5.07`; hold f1347 `98.8×88.3 / 16.8 / 5.13` vs 045 `66.2×74.1 / 6.2 / 2.19` | 94-key path, max pose error 0.066 px | `2025.07 / IMO 2025 / IMO graders: 35 of 42 points, gold-medal level.` verbatim from `timing.js`; the reference frame is Chinese | ink 0.92, paper bright field; ours reads wider and 2.3× brighter | shallow exit `REST_SCALE·(1+0.15q)`, `(−0.6q,0)` drift | **mounted**: geometry and camera are sound; scale is wrong — 16 stations vs the reference's 12 (C11) is what drives the circle out of frame |
| **s13** f1408–1568 | voxel body: trunk + limbs, scale settles at hold | arrive f1425 `79.4×77.3 / 15.2 / 3.98`; hold f1486 `42.5×54.7 / 31.5 / 17.02` vs 050 `56.2×66.9 / 7.0 / 2.33` | `sharp` = body centroid `(0.010, 2.671, −0.020)`, in `DOF_NODES`; 81-key path | `2026.04 / GR00T N1.7 / A 3B model turns video and words into motion.` verbatim; reference copy is Chinese | voxel body reads 4.5× the reference's luma and 7× its lit share — the shape is solid where the reference is a wireframe inside a wireframe | `MORPH 0.5333`, `T_EXIT 4.7515`; hold is steady in the mp4 | **mounted, by-design divergence C12** (voxel body vs the reference's double wireframe sphere). Cost is silhouette, and the exposure gap is on top of it |
| **s14** f1568–1728 | dust column and core with a ring band; `PARTICLE_GAIN 0.4` | arrive f1585 `100×98.2 / 27.0 / 9.27`; hold f1686 `90.6×37.4 / 22.4 / 5.47` vs 056 `42.5×74.9 / 22.1 / 10.74` | 81-key path; `sharp` = `(0, 0.3, 0)` | verbatim | particle gain clamps the column at the material side, not through a render hook, so shutter averaging is untouched | 8-frame smoothstep entry (max single-frame step 2.203 px) | **mounted, by-design divergence C13** (dust column vs voxel island). Mean luma is aligned (22.4 vs 22.1); the silhouette is a wide band, not a sphere — the shape is the open item, not the exposure |
| **s15** f1728–1888 | `buildIsland`: island drawn as stacked voxel plates with water; camera flies over it at close range | arrive f1737 `100×79.4 / 113.0 / 71.75`; hold f1793 `100×66.2 / 67.3 / 42.18` vs 062 `100×100 / 188.7 / 100` (full white wash) and 063 (island, micro-detail) | 22-key path over 1728→1837; `sharp` = island plate centre `(0, 0, 0)`; `soft` 12→26→0 with two 8-frame smoothsteps | `One Prompt / A builder's demo; a playable world in minutes.` verbatim; typing reveal confirmed (`On` mid-decode at f1737) | plates are large flat quads; the reference at 063 is dense micro-voxels with canopy and window detail | drift body merged into the root module — one instance, 52,854 token copy only | **mounted**: island exists and the flyover moves. Against 063 the detail scale is coarse (K6 close-up reading) and the white-wash beat at 062 is only partly reproduced (mean 113 vs 188.7) |
| **s16** f1888–2048 | no device by design — void starfield, then the white gate | mid f1960 and pre-gate f2035 both `99.6×99.1 / 11.2 / 2.61` vs 065 `100×83.8 / 112.5 / 65.76` (green island flyover) | `camera: null` in `timing.js`; gate g01 white f2039–2047 | `2026.06` date only; `title`/`sub` are empty strings in `timing.js` | — | hard cut; the two sampled frames are byte-identical, which is what a static void should be | **mounted as declared, deviates from the reference by design**: film calls this slot "The white gate" (`change: null`, `camera: null`), the reference spends it inside the same island. Cost is that the island's second flyover beat has no shot |
| **s17** f2048–2208 | whip swirl: three swings L–R–L, peak lateral 1053 px / 546 px, roll ±125° | mid f2130 `100×99.2 / 14.0 / 3.11` vs 069 `100×41.8 / 23.1 / 11.44` | 14-key path with mirrored peaks; check's `dead_stretch` clear | `2026.06` → `2026.09` date transition | black void + smear; no disc | mirror diff non-zero on all three terms | **mounted, one open deviation**: the whip passes through nothing — the green voxel disc the reference carries through 064–066 is missing. Recorded as by-design *outside* the declared set: (b) in `report-s16-s17.md` |
| **s18** f2208–2432 | four states: equation field → cloud → orb → burst → grey voxel terrain | eq f2240 `100×72.1 / 18.6 / 5.79`; hold f2300 `100×78.0 / 26.0 / 7.11`; terrain f2380 `100×80.7 / 42.9 / 19.77` vs 072 `94.0×45.4 / 35.6 / 17.7`, 073 `84.8×46.0 / 45.2 / 18.57`, 080 `100×89.0 / 31.5 / 17.93` | 33-key path; `kind: reserve→free`; dock fallback corrected to `f0 + CHANGE.arrive` (f2224, projects to (531,1363)) | `2026.09.01 → 09.08 / Navier–Stokes / 10,000 agents, 88 hours; unconfirmed, disputed.` verbatim | terrain is a grey voxel stand-in, not `buildIsland` (B4) | all five beats land inside the window, no dead stretch | **mounted with one blocked item**: terrain stand-in (B4). Luma is within 15 % of 072/080; the missing item is the island material, and wiring it makes a second `buildIsland` instance (K10) |

## 3. Blocked, honestly

| id | item | why it is not in the delivery | reference evidence |
|---|---|---|---|
| B2 | s18 cloud / orb have no clean reference frame | only `072.jpg` (cloud, one frame, partially occluded) and `073.jpg` (orb, one frame) survive at 1 fps; `cells/s18/ref-hold.png` is a f2235 HUD state, unusable | `072.jpg`, `073.jpg` |
| B4 | s18 terrain is a stand-in | wiring `buildIsland` here makes s15 and s18 two instances of one module (K10 tension), and the module's drift body was merged to a single copy for s15 | `080.jpg` |
| C11 | s12 station count 16 vs 12 | the pose table is built for 16 labelled stations; trimming to 12 changes the construction's proof order, which is a content decision, not a layout one | `045.jpg` |
| — | s17 disc | open deviation (b) from `report-s16-s17.md`, not blocked by an error: the device draws the whip, but the disc it should pass through has no owner in the mount | `064.jpg`, `065.jpg`, `066.jpg` |
| — | audio | temp bed only; stage9 has no event table | — |

## 4. By-design deviations, re-checked against the reference in this delivery

| id | deviation | reference | cost accepted |
|---|---|---|---|
| C12 | s13 voxel body where the reference has a double wireframe sphere | `050.jpg` | silhouette differs at hold |
| C13 | s14 dust column where the reference has the voxel island | `056.jpg` | silhouette is a band, not a sphere |
| C15 | s16 void + white gate where the reference continues the island | `063.jpg`, `065.jpg` | the island's second beat is not shot |
| K6 | s15 reads the island at close range, so plates are large | `063.jpg` | micro-detail scale is coarse |

## 5. Stills (16, all extracted from the two delivered mp4s)

`segments/stills/` — A: `s11-arrive-f1137`, `s11-hold-f1200`, `s12-arrive-f1281`, `s12-hold-f1347`,
`s13-arrive-f1425`, `s13-hold-f1486`, `s14-arrive-f1585`, `s14-hold-f1686`; B: `s15-arrive-f1737`,
`s15-hold-f1793`, `s16-mid-f1960`, `s16-pregate-f2035`, `s17-mid-f2130`, `s18-eq-f2240`,
`s18-hold-f2300`, `s18-terrain-f2380`. Offsets are `(filmF − base)/30` with base 1120 / 1728.

Do not diff an mp4-extracted still against a PNG still from a root probe: the colour range differs and
`frame.py diff` reports almost the whole frame as changed. Compare mp4 to mp4, or numbers to numbers.

## 6. What this delivery does not claim

- Not a delivery render: both segments are `draft` quality. They exist to prove the eight slots run as a
  continuous film, not to be graded on encode quality.
- Not pixel-matched to the reference: the per-slot table above is the delta, and s11/s12/s13 carry
  open gaps rather than closed ones.
- The HUD copy is English because `film/timing.js` is English. It is quoted from the file, not
  paraphrased from the reference's Chinese.
