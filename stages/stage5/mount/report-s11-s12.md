# Stage5 mount report · s11 (DeepSeek-R1 search tree) + s12 (IMO 2025 paper figure)

Agent scope: these two slots only. s13–s18 are mounted by parallel experts; shared-file
hunks are delivered as request blocks (`requests/s11.md`, `requests/s12.md`), not applied
here.

## 0. Boundary and method

- **Files this agent changed (live tree, owned):**
  - `film/devices/search-tree.js` (s11) — six-key mount contract, `play(since)` adaptation.
  - `film/devices/paper-figure.js` (s12) — six-key mount contract, `play(since)` adaptation,
    probe-tuned constants ported (see §3.2).
- **Files authored under `stages/stage5/mount/`:**
  - `poses/s11.json`, `poses/s12.json` — validated `camera.path` pose tables.
  - `requests/s11.md`, `requests/s12.md` — shared-file hunks for the single writer.
  - `rehearsal/s11/`, `rehearsal/s12/` — minimal film mirrors + three-phase stills.
  - `tools/pose-build.mjs` — probe `poseAt` vs film `pathPose` reconciliation harness.
  - `tools/scaffold.mjs` — mirror scaffold.
- **Not touched:** `film/timing.js`, `film/layers/*`, `film/systems/*`, probe sources; no git
  operations; no staging/restore branches. Other modified entries in the working tree belong
  to other stages/experts and were left as found.
- **Measurement recipe:** `frame.py measure --threshold 96 --share 0.25` on 1080×1920 stills
  (reference frames are 480×852; extent numbers are percent of frame, compare directly).
  Green = G>R+12 ∧ G>B+12 ∧ G>40; white = all channels >200; black = luma <40; lit share
  threshold 96 / 0.25; luma = RGB mean.
- **Reference frame index:** `round(film_frame / 30)`. f1136→038, f1192→039, f1256→040,
  f1280→043, f1347→045, f1401→047.
- **Rehearsal stack:** world layer only. void/beam/gate/hud are global layers mounted in the
  full film and are not mirrored here; the stills measure the device against the rig camera.
  The world layer poses the committed rig off the mounted `camera.path`.
- **Rendering:** every capture went through the stage5 lane (`lane.ps1 run`), serial; no
  parallel renders. Rehearsal stills are single frames, not video; no still was substituted
  for a video render.

## 1. Pose conversion error table

The probe closed form (`path.js`, dolly law `d = 15.4008 / zoom`) was re-implemented beside
the film `keyed/pathPose` interpolation (`d = 15.5 / zoom`); per-frame difference is split
into a conversion residual (position / target / aim / roll) and the registered C28 dolly
re-base. Pixel scale 0.0055595 u/px (179.87 px/u), frame height 10.6742 u.

### s11 · f1120–1264 (144 f / 4.800 s), arrive f1136, 99 keys

| metric | worst | worst frame |
|---|---:|---|
| position, total px | **0.610** | f1261 (E) |
| target px | **0.000** | f1190 (D) |
| aim direction | **0.0106°** | f1249 (E) |
| roll | **0.000°** | — |

| beat | frames | worst position px |
|---|---|---:|
| A entrance | 1120–1151 | 0.000 |
| B settle | 1152–1170 | 0.000 |
| C build | 1171–1188 | 0.000 |
| D hold | 1189–1247 | 0.000 |
| E exit | 1248–1263 | 0.610 |

### s12 · f1264–1408 (144 f / 4.800 s), arrive f1280, 94 keys

| metric | worst | worst frame |
|---|---:|---|
| position, total px | **0.066** | f1289 (B) |
| target px | **0.000** | — |
| aim direction | **0.0000°** | — |
| roll | **0.000°** | — |

| beat | frames | worst position px |
|---|---|---:|
| A punch | 1264–1287 | 0.000 |
| B hold-push | 1288–1388 | 0.066 |
| C exit | 1389–1407 | 0.000 |

### Dolly-law residual (C28 re-base, both slots)

The probe distances the camera `d = 15.4008 / zoom`; film uses `d = 15.5 / zoom`. The
fixed depth delta is 0.0992 u @ zoom 1 (17.84 px) and 0.0878 u @ zoom 1.13 (15.79 px),
which is **0.64 % of film DISTANCE (15.5)**. It is registered as the C28 dolly re-base, not a
conversion defect; the position residuals above hold within the ≤2 px gate on the conversion
axis. Both slots pass the pose gate (s11 0.610 px, s12 0.066 px).

## 2. s11 · six-item delta

Reference evidence: 038 (arrive, f1136), 039 (hold glide, f1192), 040 (leave, f1256); 041
is the exit streak after the window.

| item | ours (rehearsal) | reference | judgment |
|---|---|---|---|
| **几何** | Arrive: partial crown dispersing, red path center, pink beam streak at right edge; extent 44.0%×54.9%. Hold: dense white crown dots, red path center-left, white path right; 66.6%×20.5%. Leave: tree breaking into white/red streaks; 58.1%×32.2%. | 038: sparse gray line tree, 63.8%×83.9%. 039: gray sparse tree, red path centered, white path right, 66.5%×75.9%. 040: sparse remaining trunk, 78.8%×70.5%. | **归 C24** (subject stand-in geometry): our crown over-denses and over-brightens; the hold/leave height (20.5% / 32.2%) runs well short of the reference trunk height (75.9% / 70.5%). Camera placement is not the cause — the stand-in part list is. |
| **构图** | Tree crown sits mid-frame; red path center-left; beam streak on the right edge; hold/leave stay inside frame. | 039: tree centered, red path centered, white path right; lower frame open under the crown. | **可修 at mount** — path conversion holds within 0.61 px; lateral placement follows the station anchor. Crown spread/vertical extent is a device-part fix (C24), not a camera-law change. |
| **相机** | Path pose validated: 0.610 px worst, target 0.000 px, aim 0.0106°, roll 0.000°. All three phases framed in rehearsal. | Reference tracks the sparse tree through hold glide, then disperses on leave. | **pass** on the conversion; radial depth residual is the C28 re-base (§1). |
| **HUD** | Rehearsal omits the HUD layer by design; no local HUD text was authored. Film HUD will read the timing row verbatim: title `DeepSeek-R1`, date `2025.01`, sub `A long chain of reasoning before it answers.` | 037/039 carry the `2025.01` date line over the tree; 038 right edge shows the `Wait.` subtitle token. | **归 stage6 HUD** — copy must come from the timing row; this agent did not rewrite it. |
| **材质** | Additive white dots (crown), ember-red path line, pink beam streak; black void. | Gray sparse strokes on black; red path, white path; restrained additive points. | **归 C24** — point density and additive opacity follow the probe stand-in; reference reads as thin line strokes, not a dense dot crown. |
| **运动** | Entrance crown gathers (A), settles (B/C), holds (D), disperses into streaks (E) on the slot's beat schedule; exit leaves beam + head only (still at f1262). | 040: trunk thinning out; 041: black field with a vertical red pen streak, head rising. | **归 C23/C24** — our leave scatters dense streaks; the reference leave is a sparse remaining trunk followed by a clean vertical streak. The E-beat dispersal schedule matches the probe; the part list behind it does not. |

### s11 by-design re-review: dense dot crown vs reference line tree

- **Reference frames:** 038 (arrive), 039 (hold), 040 (leave).
- **What the reference shows:** a thin gray wireframe reasoning tree — sparse branches, a red
  reasoning path centered, a white path to the right; the crown does not read as a point
  cloud.
- **What ours shows:** a dense additive dot crown (probe stand-in), red path center-left,
  white path right; the trunk line structure behind the dots is not legible.
- **Cost of keeping the deviation:** the slot's identifying motif (sparse line tree, two
  paths) is softened; hold/leave extent height runs short (20.5% / 32.2% vs 75.9% / 70.5%)
  and lit share runs hot at hold (4.66% vs 2.20%) — that exposure/material gap is separable
  from the topology call.
- **Cost of changing back:** replacing the dot crown with branch line segments is a geometry
  rewrite; the beat schedule and the probe hold frame were tuned to the current dot list.
  Re-working would re-open an accepted probe hold. Risk to closed frames: medium-high.
- **Decision:** retain C24 for this mount; log the wireframe line-tree subject to the
  post-mount visual backlog rather than blocking the slot. This is a recorded stand-in, not a
  claim that the current frame matches the reference.

### 2.1 s11 geometry rework (this batch, root renders v4→v6)

The root first render read as an equal-length slanted-line fan: no joint dots, no fork
levels, no lit root-to-leaf path. Two root causes were fixed inside `search-tree.js` only:

1. **Clock unit bug.** The mount calls `play(since, ride)` with `since` in frames since the
   arrival pulse (`systems/change.js`); the second argument is the head ride vector, not a
   "seconds" flag. The old `beat !== undefined ? since : …` branch treated frames as local
   seconds, so growth/exit thresholds (authored in seconds) fired at the wrong phase. The
   mount branch now converts `(since + ARRIVE_FRAMES) / FILM.fps`; the probe one-arg call
   still takes raw seconds.
2. **Layout constants.** Headless stats (`tools/s11-geometry.mjs`) were reconciled before
   each device write. Shipped v6: `MAX_DEPTH 6`, `LEN0 1.9u`, `LEN_K 0.85`; fork factor
   root 2, then 15% single / 65% double / 20% triple; fork spread 0.22–0.42 rad in-plane,
   z jitter ±0.1u; lit aim `[0.15, 1, 0]`.

**Headless v6 facts (device-local, about the docked tip):** 141 nodes, lit chain 7; depth
`0:1 1:2 2:4 3:8 4:18 5:37 6:71`; bbox extent 4.77u × 7.83u × 0.42u; rel-tip x
`−4.00 … +0.76`, y `−7.73 … +0.10`; segment length 1.90u → 0.717u; mean direction y
0.97–0.99, horizontal 0.15–0.20.

**Root stills (lane `s11-geom-v6`, 1080×1920; `frame.py measure`).** The bbox/mean/lit
numbers on our stills include the global smoke starfield and the beam trail (median luma
8.0), whereas the reference void reads near-black (median 1.0); extent is likewise clipped
by the smoke dots, so compare the visual silhouette, not the raw width share.

| phase | ours v6 root | reference | extent W×H (ours / ref) | mean (ours / ref) | lit (ours / ref) |
|---|---|---|---:|---:|---:|
| arrive 38.0s (f1140) | crown partial, lit chain + head, beam trail right | 037 | 99.7%×53.5% / 57.5%×80.9% | 14.3 / 13.9 | 3.18% / 4.12% |
| hold 40.0s (f1200) | gray fork tree + joint dots, pink lit chain winding root→head, red tip | 039 | 98.0%×66.1% / 66.5%×75.9% | 15.7 / 8.5 | 4.36% / 2.20% |
| leave 41.5s (f1245) | tree still full, exit streak only q≈0.12 | 040 | 90.4%×67.6% / 78.8%×70.5% | 15.8 / 8.4 | 4.41% / 2.09% |

Reference read-off (037/038/039/040): near-plane branching tree, ~120–160 joints over
6–7 levels, small gray dots at every joint, forks 20–35° apart, one bright root-to-head
path with round dots, red tip; crown spreads both sides, root bottom-center.

**Residual debt (not blocked by the rework's original failure):**
- **Balance (C24 geometry):** ours is left-heavy; rel-tip right bound +0.76u vs the old
  probe band +1.49u — the right canopy is still short about 0.8u. Rigid re-home cannot move
  tip-relative balance; closing it needs another layout-probability pass, not a pose change.
- **Density/twig layer (C24):** secondary/tertiary forks under the crown are fewer than the
  reference's twig layer; the silhouette still leans fan-like rather than dendrite-like.
- **Exposure (C24 material):** hold mean 15.7 vs ref 8.5, lit 4.36% vs 2.20%; part of the
  gap is the brighter global smoke void, part the additive wire/dot tint (wire 0.40, smoke
  dots 0.45). The lit path keeps `beamPink` by palette contract; the reference path reads
  white — logged, not repainted.
- Headless node count 141 sits inside the reference's 120–160 visual band; segment length and
  height extent (7.83u vs old band 8.12u) are close.

## 3. s12 · six-item delta

Reference evidence: 043 (build, f1280 window), 045 (hold, f1347), 047 (leave, f1401);
042 is the window-head double-arc.

| item | ours (rehearsal) | reference | judgment |
|---|---|---|---|
| **几何** | Arrive: outer stations landing, few dots, circles and chords present; 64.4%×64.4%. Hold: three circles + diameter + chords + secant, stations A–P with dots and labels, ember head at station A (left); 78.9%×73.8%. Leave: figure enlarged slightly and slid left, edges clipped, still in frame; 80.4%×77.1%. | 043: two circles + diameter, labels A B C D N M Q Γ; 61.7%×70.3%. 045: full figure, labels A B C D E F H M N P Q (~13), head at A left; 66.2%×74.1%. 047: figure still held in frame, small square gate ghost lower-right; 70.2%×77.9%. | **归 C11** (label set): ours draws 16 station labels A–P vs the reference ~13; geometry of circles/chords/secant matches the probe plan. Hold width 78.9% vs ref 66.2% runs wide; height 73.8% vs 74.1% matches. |
| **构图** | Figure centered, head A at left; chord/secant fan across the frame; leave keeps the plate in frame. | 045: figure centered, head A left, labels around the rim; 047: plate in frame with the gate ghost lower-right. | **可修 at mount** — path conversion holds within 0.066 px; lateral/vertical placement follows the station A park. Width overshoot is a device scale/part-set issue (C11/C24), not a camera-law change. |
| **相机** | Path pose validated: 0.066 px worst, target 0.000 px, aim 0.0000°, roll 0.000°. All three phases framed. | Reference holds the plate through the build → hold, shallow exit on leave. | **pass** on the conversion; radial depth residual is the C28 re-base (§1). |
| **HUD** | Rehearsal omits HUD. Timing row verbatim: title `IMO 2025`, date `2025.07`, sub `IMO graders: 35 of 42 points, gold-medal level.` | 045/047 carry the `2025.07` date line over the figure. | **归 stage6 HUD** — copy from the timing row; not rewritten here. |
| **材质** | Thin white ink lines, gray star points, white station dots, label glyphs, ember head glow sprite; black void. | Reference: pale thin ink on black, restrained star field, small dots; labels near-white. | **归 C24** — after the opacity/star retune (§3.2) ours is closer; mean luma still reads low (hold 3.2 vs ref 6.2) — exposure/material debt, separable from geometry. |
| **运动** | A punch settle (0–0.7758 s), B hold-push (0.7758–4.1697 s), C shallow exit (4.1697–4.800 s): scale `REST_SCALE·(1+0.15q)`, offset `(-0.6q, 0)`. Reference 047 leaves the plate in frame; no up-left flight. | 042: double arc entering; 043: chords land; 045: full figure; 047: plate held, not flown off. | **pass** on the exit verb: the shallow exit matches the reference's held-in-frame leave. Label/part landing schedule follows the probe station list. |

### 3.1 s12 by-design re-review: label set A–P vs reference ~13 labels

- **Reference frames:** 043, 045, 047.
- **What the reference shows:** labels read A B C D E F H M N P Q Γ (and N/Q on the
  early arcs); no J/K/L/O/R stations in the rendered set.
- **What ours shows:** stations A–P, 16 labels, dots and glyphs for each.
- **Cost of keeping the deviation:** label crowding on the rim; hold width runs wide
  (78.9% vs 66.2%). The extra stations do not change the circle/chord geometry.
- **Cost of changing back:** removing station entries means re-cutting the chord/secant
  endpoint list and the label landing schedule; the probe hold frame was accepted against the
  A–P list.
- **Decision:** retain C11 for this mount; the trimmed label set is a post-mount visual
  backlog item. Do not collapse the chord/secant geometry to match the label count.

### 3.2 Device fork resolution (one shipped value set)

The root device and the probe mirror had drifted (`reconcile/mirror-drift.md` §2.1.1).
**Decision: the probe-tuned values are ported into the root device; the old root constants do
not ship alongside.** A/B measured at hold f1347 in the same direct-render rehearsal path:

| build | extent W×H | mean luma | lit share |
|---|---:|---:|---:|
| pre-port root baseline (`stills-baseline/at-44.9s.png`) | 75.6%×67.0% | 4.1 | 1.77% |
| probe still (reference point for the tune) | 79.2%×70.3% | 10.5 | 1.26% |
| ported root, shipped (`stills/at-44.9s.png`) | 78.9%×73.8% | 3.2 | 1.52% |
| reference 045 | 66.2%×74.1% | 6.2 | 2.19% |

| constant | root (old) | probe (shipped) | reason |
|---|---:|---:|---|
| `STAR_COUNT` | 240 | 180 | Probe star density tuned to the reference void band. |
| Ink opacity | 0.92 | 0.85 | Reference ink reads translucent, not near-opaque. |
| Star opacity | 0.50 | 0.35 | Background stars stay behind the ink. |
| Station dot r | 0.075 | 0.06 | Dot scales to the reference point size. |
| Label scale | 0.55 | 0.46 | Label glyphs do not overpower the figure. |
| Label final opacity | `labelP` (1.0) | `0.85 * labelP` | Matches reference label alpha. |
| Head glow opacity / scale | 0.85 / 0.85 | 0.60 / 0.70 | Ember stand-in glow softened to reference. |
| `REST_SCALE` | 1.0 | 1.05 | Baseline hold height 67.0% vs band 70.3%; rest scale closes the height deficit (73.8% vs reference 74.1%). |
| A settle | `1.05 − 0.05q`, divisor 0.5333 | `REST_SCALE + 0.05(1−q)`, divisor `A_END` 0.7758 | 0.5333 encodes the stale 99-frame window; probe boundary matches the committed 144 f / 4.800 s clock. |
| C exit scale | `1 + 0.45q` | `REST_SCALE · (1 + 0.15q)` | Reference 047 leaves the figure in frame; the root ×1.45 enlargement overscans. |
| C exit offset | `(−1.9q, +1.8q)` | `(−0.6q, 0)` | Reference 047 shows no up-left flight; root flight is a C23 stand-in. |
| C boundaries | 2.8667 / 3.300 | `C_START` 4.1697 / `C_END` 4.800 | Re-anchored to the 144-frame window (C27). |

Residuals after the port: hold width still over the reference (78.9% vs 66.2%), mean luma
still low (3.2 vs 6.2). These are logged as C24 framing/material debt in the ledger; the
ported set is the single shipped set — no dual values remain in the root device.

**Root hold re-measure (`cb4004e8`, f1347 / 44.9s, full world layer with smoke void):**
98.4%×94.7%, mean 18.1, lit 5.40% vs reference 045 66.2%×74.1%, mean 6.2, lit 2.19%.
The mirror numbers above omit the global smoke/beam layers; the root excess is mostly the
same brighter void plus the C11 label set (16 stations A–P vs reference 12:
A B C D E F H M N P Q Γ). Circle/chord/diameter geometry and the held-in-frame exit match
the probe plan; per the batch boundary, no camera change was made for the width/overscan
gap. Circle diameters and label spacing were read off 045 against the root still: the two
reference circles sit one upper-left, one lower-center, both inside the frame; ours carries
one large outline clipped at all four edges and one small lower-right circle — the radius
scale and the extra stations drive the width overshoot, logged C11/C24.

## 4. Rehearsal stills inventory

All stills are 1080×1920 PNG, captured through the lane, single frames.

### s11 · `rehearsal/s11/stills/`

| phase | film frame | file | bytes | extent W×H | mean luma | lit share | reference |
|---|---|---|---:|---:|---:|---:|---|
| arrive | f1136 | `at-37.867s.png` | 115,689 | 44.0%×54.9% | 1.9 | 0.76% | 038: 63.8%×83.9%, mean 12.9, lit 3.75% |
| hold | f1192 | `at-39.733s.png` | 269,733 | 66.6%×20.5% | 10.9 | 4.66% | 039: 66.5%×75.9%, mean 8.5, lit 2.20% |
| leave | f1256 | `at-41.867s.png` | 390,217 | 58.1%×32.2% | 16.9 | 7.30% | 040: 78.8%×70.5%, mean 8.4, lit 2.09% |
| boundary | f1262 | `at-42.068s.png` | — | beam + head streak only | — | — | 041: 3.5%×12.4% streak |

### s12 · `rehearsal/s12/stills/`

| phase | film frame | file | bytes | extent W×H | mean luma | lit share | reference |
|---|---|---|---:|---:|---:|---:|---|
| arrive | f1280 | `at-42.667s.png` | 55,328 | 64.4%×64.4% | 1.8 | 0.79% | 043: 61.7%×70.3%, mean 5.1, lit 1.78% |
| hold | f1347 | `at-44.9s.png` | 76,641 | 78.9%×73.8% | 3.2 | 1.52% | 045: 66.2%×74.1%, mean 6.2, lit 2.19% |
| leave | f1401 | `at-46.7s.png` | 74,531 | 80.4%×77.1% | 3.3 | 1.55% | 047: 70.2%×77.9%, mean 7.0, lit 2.51% |

Baseline (pre-port) s12 hold: `rehearsal/s12/stills-baseline/at-44.9s.png` (84,340 B,
75.6%×67.0%, mean 4.1, lit 1.77%) — kept for the §3.2 A/B, not a shipped build.

### Root v6 stills (s11 geometry rework, this batch)

`.hyperframes/artifacts/snapshots/7862689f-ad9b-491c-b51a-d913b262b71c/` (lane
`s11-geom-v6`), contact sheet `stages/stage5/runtime/snapshots/s11-geom-v6.jpg`:

| phase | file | extent W×H | mean luma | lit share | reference |
|---|---|---:|---:|---:|---|
| arrive 38.0s | `frame-00-at-38s.png` | 99.7%×53.5% | 14.3 | 3.18% | 037: 57.5%×80.9%, mean 13.9, lit 4.12% |
| hold 40.0s | `frame-01-at-40s.png` | 98.0%×66.1% | 15.7 | 4.36% | 039: 66.5%×75.9%, mean 8.5, lit 2.20% |
| leave 41.5s | `frame-02-at-41.5s.png` | 90.4%×67.6% | 15.8 | 4.41% | 040: 78.8%×70.5%, mean 8.4, lit 2.09% |

Earlier rejected root builds kept for trace: v4 `195c8f09` (clock bug, wire collapsed),
v5 `17f82df3` (93 nodes, pre-density pass).

## 5. Blocked, not shipped, and open items

- **No continuous-segment video was rendered by this lane.** The deliverable here is the
  two-slot rehearsal stills and pose tables. The continuous s11–s14 / s15–s18 segments,
  ffprobe durations/byte counts, and the void/world/beam/gate/hud full-layer render follow
  the main controller's segment assembly; this lane did not render a segment MP4.
- **Audio:** the rehearsal mirrors carry no audio track. Full-film audio follows stage9's
  current state; this batch did not add or verify audio for s11/s12.
- **Mirror check page_errors** (one-slot mirror, root rig walks the full clock while only the
  owned device is mounted):
  - s11 mirror: `16.461 s` (f493, earlier neighbor slot), `42.068 s` (f1262, s11 tail
    boundary).
  - s12 mirror: `16.461 s` (same earlier neighbor), `46.925 s` / `46.946 s`
    (f1407.8 / f1408.4, s12 tail boundary).
  - The 16.461 s error is identical in both mirrors and sits in an earlier slot; the tail
    errors sit at/after the slot boundary. The three phase instants in each slot render
    clean. The `reading '0'` site was not isolated in the one-slot mirror; **flagged for
    full-mount re-check**, not claimed fixed.
- **DOF:** neither slot enters `DOF_NODES`; both reference arrive and hold are crisp,
  `soft: undefined` on both devices.
- **Beam anchor:** no extra device coordinate requested; head rides the shared curve.
- **Shared-file hunks** (`timing.js` camera replacement, `world.html` import + table row) are
  in `requests/s11.md` / `requests/s12.md` and wait for the main controller to apply after
  the `camera.path` mechanism and six-key contract land in the shared tree
  (`mount/film-boundary.md`).
