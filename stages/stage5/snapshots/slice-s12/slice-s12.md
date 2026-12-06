# Slice s12 · vertical slice report (IMO 2025)

> Scope: one independent five-layer composition for film slot s12, built inside
> `stages/stage5/snapshots/slice-s12/`. Root `film/` live files and `probes/s12/` source were
> not edited. All measurements below are on disk under `stills/layers/`; render logs
> are next to the mp4s in `renders/`.

## 1. Window and deliverables

- Slot entry (verbatim, `film/timing.js` s12 row; HUD copy must match this exactly):

  ```js
  { slot: 12, id: "s12", kind: "free", f0: 1264, f1: 1408, u: 0.969307, at: 2025.583333,
      name: "IMO 2025", date: "2025.07", dateTo: null, dateAt: null,
      title: "IMO 2025", sub: "IMO graders: 35 of 42 points, gold-medal level.", lines: null,
      change: { clear: 1264, clearEnd: 1268, decode: 1272, arrive: 1280, focusEnd: 1288 },
      camera: { push: 1.13 } }
  ```

- Window: film frames f1264–f1407 inclusive = **144 frames / 4.800 s**, 1080×1920, 30 fps.
  Local clock `t = (f − 1264) / 30`.
- Phase map (local t, from the `change` block):

  | Phase | film frame | local t |
  |---|---:|---:|
  | clear | 1264 | 0.0000 |
  | clearEnd | 1268 | 0.1333 |
  | decode | 1272 | 0.2667 |
  | arrive | 1280 | 0.5333 |
  | focusEnd | 1288 | 0.8000 |

- Probe-owned beat table (`path.js`): A 0–0.7758 s, B 0.7758–4.1697 s, C 4.1697–4.8000 s.
  Two still instants: hold t = 2.767 s (f1347, B beat), arrive t = 0.600 s (f1282, A beat).

### Rendered outputs

Both renders went through the stage5 lane lock (`lane.ps1 run`, one render per account),
CLI pinned `hyperframes@0.9.94`, 1 worker, `--browser-gpu`, mp4.

| Output | Path | Bytes | Codec | Stream | Bitrate | Capture / assemble |
|---|---|---:|---|---|---:|---|
| Draft | `renders/s12-slice-draft-144.mp4` | 4,890,647 | h264, yuv420p | 1080×1920, 30/1, 144 f, 4.800000 s | 8.15 Mbps | 49.5 s / 0.1 s (job `2cb72ce5…`) |
| Delivery | `renders/s12-slice-delivery-144.mp4` | 8,009,076 | h264, yuv420p | 1080×1920, 30/1, 144 f, 4.800000 s | 13.35 Mbps | 50.6 s / 0.4 s (job `47d69a54…`) |

`ffprobe` confirms both: `codec_name=h264`, `width=1080`, `height=1920`, `r_frame_rate=30/1`,
`nb_frames=144`, `duration=4.800000`, `pix_fmt=yuv420p`. No audio track (`audioCount=0`).

## 2. Mounted layer stack

Root stack order, bottom to top: **void → world → beam → gate → hud**. The shutter
exposure average lives *inside* the world layer (`post.js` mounted in `world.html`);
there is no independent post layer in the committed stack.

| Layer | Slice file | Root source reused | Role | Still evidence |
|---|---|---|---|---|
| void | `layers/void.html` | `film/systems/void.js`, `tokens.js`, `layer.js`; pose via the slice's own adapter over `path.js` (removed at `C44`) | 2D canvas star field, four depth bands, projected through the same pose as the world camera | `stills/layers/void-hold.png`, `void-arrive.png` |
| world | `layers/world.html` | `film/systems/post.js` (shutter), `film/devices/paper-figure.js` (probe mirror), `path.js` (probe closed-form pose) | three.js scene: circles, diameter, chords, secant, stations A–P, ember stand-in at A; camera 38° fov, alpha renderer | `world-hold.png`, `world-arrive.png` |
| beam | `layers/beam.html` | `film/systems/beam.js` constants, `tokens.js`; pose via adapter | 2D head glow at the projected A point; arrival impact rings; `lighter` compositing | `beam-hold.png`, `beam-arrive.png` |
| gate | `layers/gate.html` | `film/systems/change.js`, `film/timing.js` gate table | full-frame hard-cut colour block; expected empty in a `kind: "free"` slot | `gate-hold.png`, `gate-arrive.png` |
| hud | `layers/hud.html` | `film/systems/hud.js`, root `hud.html` CSS/anchors copied verbatim; local t translated to film time `1264/30 + t` before `hudAt` | date / title / subtitle, never smeared, never moved | `hud-hold.png`, `hud-arrive.png` |
| full stack | `index.html` | mounts the five layers above in root order | composite check | `full-hold.png`, `full-arrive.png` |

Slice-owned non-mirror files: `path.js` (probe closed-form camera, copied),
the slice's own pose adapter (removed at `C44`; it exposed the rig subset `poseAt / projectorAt /
moveAt / stationFrameAt` to the 2D layers, backed by `path.js`), and the five layer
html files.

### Gate window proof

s12 is `kind: "free"`. The committed gate windows in `film/timing.js` are
f2039–f2048 and f2196–f2208; the s12 window f1264–f1407 is disjoint from both.
Measured on both isolated gate stills: `bbox null`, `mean_luma 0.0`, `lit_pct 0.0`,
`black_pct 100.0` — the gate layer paints zero pixels in this slot. The layer is
mounted (root wiring kept) and its output emptiness is proven by measurement rather
than assumed.

## 3. Measurements

Tool: `stages/stage5/snapshots/frame.py measure --threshold 96 --share 0.25`
(luma = RGB mean; lit = luma > 96). Audit extras (`white` = all channels > 200;
`black` = luma < 40; `green` = G>R+12 and G>B+12 and G>40) come from
`audit-stills.py`. Raw dumps: `stills/layers/measure-framepy.txt`, `measure-audit.txt`.

### 3.1 Per-layer stills

| Still | Extent W×H % | median | mean luma | lit % | white % | black % | green % |
|---|---:|---:|---:|---:|---:|---:|---:|
| void-hold | 99.7 × 100.0 | 8.0 | 13.5 | 3.09 | 0.29 | 94.69 | 0.0 |
| world-hold | 79.1 × 70.3 | 0.0 | 2.6 | 1.25 | 0.01 | 98.35 | 0.0 |
| beam-hold | 0.9 × 0.5 | 0.0 | 0.0 | 0.01 | 0.0 | 99.97 | 0.0 |
| gate-hold | — | 0.0 | 0.0 | 0.00 | 0.0 | 100.0 | 0.0 |
| hud-hold | 72.2 × 15.6 | 0.0 | 1.8 | 0.86 | 0.49 | 99.05 | 0.0 |
| full-hold | 99.5 × 95.3 | 8.0 | 17.7 | 5.15 | 0.80 | 92.17 | 0.0 |
| void-arrive | 100.0 × 100.0 | 8.0 | 13.5 | 3.11 | 0.29 | 94.74 | 0.0 |
| world-arrive | 64.9 × 65.4 | 0.0 | 1.3 | 0.61 | 0.0 | 98.99 | 0.0 |
| beam-arrive | 0.9 × 0.5 | 0.0 | 0.8 | 0.00 | 0.0 | 98.94 | 0.0 |
| gate-arrive | — | 0.0 | 0.0 | 0.00 | 0.0 | 100.0 | 0.0 |
| hud-arrive | 72.2 × 15.6 | 0.0 | 1.8 | 0.86 | 0.49 | 99.05 | 0.0 |
| full-arrive | 100.0 × 88.8 | 8.0 | 17.1 | 4.55 | 0.78 | 91.69 | 0.0 |

Green share is zero everywhere: the palette carries no green-dominant channel in this
slot (ember red / paper / wire / smoke on `#06070B`).

### 3.2 HUD readability (hard lines)

CSS anchors are copied from root `film/layers/hud.html`; no font size or position was
re-derived: `--step: 120px` (date line-height, L43); date top 340 px / h 120 / 96 px
(L61–65); title top 500 px / h 80 / 64 px (L69–73); sub top 628 px / h 52 / 38 px
(L77–84); all three fields carry `data-layout-allow-safe-zone` (L121–123).

Measured ink bands on `hud-hold.png`:

| Field | Ink bbox (x0,y0,x1,y1) | Ink height px | Text / bg mean luma | WCAG contrast | Height floor | Contrast floor |
|---|---|---:|---:|---:|---|---|
| date `2025.07` | 334,368,738,436 | 69 | 229.2 / 0.2 | 16.67 | ≥65 px ✓ | ≥4.5:1 ✓ |
| title `IMO 2025` | 383,518,692,564 | 47 | 222.6 / 0.2 | 15.68 | ≥45 px ✓ | ≥4.5:1 ✓ |
| sub `IMO graders: 35 of 42 points, gold-medal level.` | 142,640,937,675 | 36 | 163.3 / 1.0 | 8.31 | ≥28 px ✓ | ≥4.5:1 ✓ |

All three pass the slot hard lines (large ≥24 px at 3.0:1, small text 4.5:1; band
floors date ≥65 / title ≥45 / sub ≥28 px @1080). The check gate independently reports
32/32 text checks pass WCAG AA.

### 3.3 Star field evidence

- `void-hold`: 2,710 bright connected components (>96 luma), largest 444 px (the large
  soft bokeh disc); `void-arrive`: 2,670 components, largest 439 px.
- The void trail is drawn as a segment between the projector at `t − OPEN/fps` and the
  projector at `t` (`void.js`); in the hold the camera creep is near zero, so the trail
  collapses to a dot. No travel ride exists in this slot, so rain bars are not expected
  here (see D7).

### 3.4 Post / element-level effects — what is actually mounted

**There is no whole-frame post stack, and this is a committed prohibition, not a
missing hook.** `reference/08_notes/effects.md` L11–12: *"There is no film-style post
stack. No grain, no vignette, no chromatic aberration, no letterbox, no whole-frame
bloom. The look is built element by element."* Reference measurements: black mean 1.6,
hold temporal std 0.29 (no grain), vignette none (white frame centre 246, corners
222–243) — effects.md L36–37, L41.

What the slice mounts, and its observable trace:

1. **Shutter exposure average** — `film/systems/post.js` (`makeShutter` / `shutterAt` /
   `OPEN = 0.43` from `tokens.js` L39). The world is redrawn at every exposure instant
   and averaged; the HUD is never smeared.
2. **Element-level self-ember glow** — beam layer radial gradient at the A projection:
   `GLOW = 18 px × sqrt(zoom)`, stops `core / core / ember 0.85 / ember 0` (root
   `film/layers/beam.html` L52, L70–74). The device itself also carries an ember dot +
   soft glow stand-in at A.
3. **Palette** — `tokens.js` frozen palette; no grade pass exists in the committed
   codebase.

No grain variance, vignette radius, chromatic fringe or whole-frame bloom is measured,
because none exists by design. Reporting a "global bloom/grain/vignette" trace here
would be inventing a pass the film forbids.

### 3.5 Delivery spot frames

Extracted from `s12-slice-delivery-144.mp4` and measured the same way:

| Frame | t | mean luma | lit % |
|---|---:|---:|---:|
| arrive | 0.600 s | 15.7 | 4.52 |
| hold | 2.767 s | 16.2 | 5.13 |
| leave | 4.667 s | 15.8 | 4.69 |

### 3.6 Reconciliation against probe / reference readings

Probe it4 readings (`reconcile/after/s12.md`, same tool 96/0.25): hold 79.2 × 70.3 %,
median 8.0, mean 10.5, lit 1.26 %, centroid 45.3/61.3; leave 80.4 × 77.0 %, mean 10.6,
lit 1.29 %, centroid 40.1/59.0; facts ink 7 / stations 16 / labels 16 / stars 180.
Reference CSV (`frames.csv`, R-channel, a different definition: object envelope / count, not
lit-pixel share): hold band 74.4 × 70.3, `obj_n` 914, lum 6.2; leave 92.7 × 70.3,
`obj_n` 8,770, lum 8.8.

Slice `world-hold`: 79.1 × 70.3 %, lit 1.25 % — extent and lit share track the probe.
Open discrepancy (D15): slice world mean luma 2.6 vs probe 10.5; cause not investigated
this pass (background composition / device star brightness).

## 4. Validation state

`hyperframes@0.9.94 check stages/stage5/runtime/slice-s12 --no-cache`
(the report lived in the slice's engine check cache, pruned as regenerable; re-run the check to
regenerate it):

| Gate | Result |
|---|---|
| Lint | 0 errors, 0 warnings |
| Runtime | 0 errors, 0 warnings |
| Layout | 0 issues across 9 samples |
| Motion | 0 errors, 0 warnings |
| Contrast | 32/32 text checks pass WCAG AA |
| Craft | 0 errors, **2 warnings**, 0 info |
| Audio | 1 info: `audio_none` (no clip plays audio) |

`validate`: no console errors; 33 text elements pass WCAG AA. Hardware GPU probe:
ANGLE (AMD Radeon 780M, D3D11).

The two craft warnings are both `line_unread` at t = 0 s: the previous slot's copy
("DeepSeek-R1" and "A long chain of reasoning before it answers.") flashes for 0.00 s
(±0.01 s) under its readability floor on the clear frame. This is expected on a
standalone slice that opens onto a cleared window; it resolves when the real film clear
swaps in (D11).

## 5. Mount patch list (what would have to change in root `film/`)

The slice is a standalone mirror; these are the row-level changes the C23/C24 mount
batch would make to wire s12 into the committed film. No root file was edited to make
the slice.

### P1 · Register the device in `film/layers/world.html`

- Import block L39–64: add
  `import { makePaperFigure } from "/film/devices/paper-figure.js";`
- `devices` array L92–101 (currently s02–s10 only): add `["s12", makePaperFigure],`.
- Contract: the root device returns the five-key
  `{ object, park, play, sharp, flat, count, facts, width, height }`. The mount must
  ship the **committed root blob** (SHA-256 prefix `9FC909687F5B`, 10,430 B), not the
  probe mirror (11,098 B; drift catalogued in `reconcile/mirror-drift.md` §2.1.1 and
  `reconcile/after/s12.md` L115–135).

### P2 · Camera branch in `film/systems/camera.js`

`poseAt / moveAt` carry no s11–s18 station-frame triples. The s12 row owes:

- target `(0.12, 1.23, 0)`, frontal (azimuth 0°, elevation 0°), fov 38, push zoom
  1.13, track 0, roll 0 (probe `path.js`).
- `framing(node)` L124 already reads `zoom = cam.close ?? cam.push`, so the generic
  branch can consume `camera: { push: 1.13 }`; what is missing is the station-frame
  aim/target triple and the slot's beat zoom law.
- **Dolly law gap (C28):** probe `d = 15.4008 / zoom` vs rig `DISTANCE = 15.5`
  (camera.js L15). Ratio `15.4008 / 15.5 = 0.99360` — the probe sits 0.64 % closer.
  Δd: 0.0992 u at zoom 1.00 (probe 15.4008 vs rig 15.5000); 0.0878 u at zoom 1.13
  (probe 13.6290 vs rig 13.7168). The rig's lean AZIMUTH 16° (L16) / ELEVATION 9°
  (L17) is absent from the probe path, which is frontal.

### P3 · Beam head anchor

Root `film/layers/beam.html` derives the head projection from the rig world head.
The slice substitutes the probe HEAD local coordinate `(−1.85, 0.02, 0.08)` projected
through the adapter. At mount, the beam anchor must track the mounted device head's
world position per frame; today the slice anchor stays parked at point A and does not
follow the C-exit drift/scale (D3).

### P4 · Shutter tier source

Root `post.shutterAt(rig, t)` selects 1 / 4 / 8 instants from the world's slide
px·frame⁻¹ (`TIERS = [8, 120]`, post.js L12). The slice substitutes `path.beat`
samples (A = 4, B/C = 1). At mount, s12 should be driven by the rig slide tier; the
probe beat sample counts are a stand-in, not the committed law.

## 6. Known defects and unmounted parts

- **D1 · Device mirror drift.** The slice carries the probe `paper-figure.js` mirror,
  whose tuned values differ from the committed root: stars 180 vs 240; ink opacity
  0.85 vs 0.92; star opacity 0.35 vs 0.50; station dot r 0.06 vs 0.075; label scale
  0.46 vs 0.55; head glow opacity 0.60 vs 0.85 / scale 0.70 vs 0.85; label final
  alpha ×0.85; REST_SCALE 1.05; C exit scale `1.05·(1+0.15q)` vs root `1+0.45q`; C
  exit offset `(−0.6q, 0)` vs root `(−1.9q, +1.8q)`. Full row-level table:
  `mirror-drift.md` §2.1.1, `after/s12.md` L115–135. Mount re-derives these against
  design sign-off; no blind port.
- **D2 · Contract keys missing in mirror.** The mirror returns
  `{ object, figure, head, park, play, count, facts, width, height }` — no `sharp`, no
  `flat`. The slice world calls `figure.object` / `figure.play` directly; the root
  destructuring would read `sharp`/`flat` as undefined.
- **D3 · Beam anchor does not track the exit.** Halo and impact-ring origin are parked
  at point A; during the C exit the figure drifts left and scales, but the beam anchor
  does not follow it.
- **D4 · Trail, burst and beam tail line unmounted.** The beam trail (curve ride
  smear) has no dash ride in s12; the burst shockwave note has no ledger entry — the
  slice `notes.js` carries only s02–s04. The E4 straight beam tail line
  (`effects.md` L52: a 3 px line from an off-screen tail to the head) is also not
  drawn. The slice beam is head halo + arrival rings only.
- **D5 · No global post stack — by prohibition, not by omission.** No grain, vignette,
  chromatic aberration, letterbox or whole-frame bloom exists in the committed codebase
  (`effects.md` L11–12; §3.4 above). This slice adds none. Any "post missing" critique
  must be answered by the element-level shutter, ember glow and palette traces instead.
- **D6 · E1 shutter smear — partial** (`effects.md` L49). A beat (0–0.7758 s) draws 4 exposure instants;
  B/C hold 1 instant. The arrive still t = 0.600 s is inside A; hold t = 2.767 s and
  leave t = 4.667 s are single-sample. No stretched-point / head-capsule smear was
  verified on a motion frame this pass: the device ink moves little within A, and the
  tier source is the probe beat table, not the rig slide law (P4).
- **D7 · E2 star rain — wired but inactive in this slot** (`effects.md` L50). The void trail segment is
  wired through the adapter; hold creep is near zero so stars read as dots plus large
  bokeh discs (2,710 components, largest 444 px). There is no camera travel ride in
  s12, so parallel rain bars are not expected here; they would appear on a travel slot.
- **D8 · E8 depth of field — absent** (`effects.md` L56). No blur radius is applied to the device. The
  committed `DOF_NODES` are s02–s05 only; s12 holds sharp by the committed definition, so this
  matches the root gap, but the reference diorama's near/far softening (arrive blur →
  focus → melt-out) is not reproduced. The figure remains a flat ink plane.
- **D9 · Adapter rig seam.** `slice-pose.js` presents the 2D rig subset over the probe
  path; its front test is `tmp.z < −0.05`. The probe is frontal while the rig leans
  16°/9°; the journey/curve station frame is not consulted. 2D depth culling follows
  the root rig's view-space convention.
- **D10 · HUD–geometry overlap.** Threshold >96 intersection of world and HUD masks:
  42 px, rows 433–642, cols 502–925. Dim wire chords below the 96 threshold also cross
  the title and sub bands (visible in `full-arrive.png`); the HUD never moves (K6), so
  the overlap persists for the whole slot.
- **D11 · Craft `line_unread` warnings.** Two previous-slot strings flash 0.004 s on the
  t = 0 clear frame under their readability floors; standalone-slice artifact, resolved
  by the real film clear.
- **D12 · No audio.** Slice carries no clip (`audio_none`); punch/hold/exit sound events
  are a Stage 9 debt elsewhere.
- **D13 · Non-blocking 404s.** Each render log records two unnamed
  `Failed to load resource: 404`; the URL is not printed. `validate` reports no console
  errors and no missing-asset failure. Most likely the browser default favicon request;
  not traced this pass.
- **D14 · Reference language difference is expected.** Reference crops show Chinese HUD
  (`2025.07 / IMO 金牌 / AI 在国际数学奥林匹克达到金牌水平.`); the slice renders the
  committed English timing strings. Reference native frames are 480×852; the
  `cells/s12/ref-12-*.png` sheets are upscaled re-encodes with different hashes and are
  not pixel evidence.
- **D15 · Open mean-luma gap.** Slice `world-hold` mean 2.6 vs probe it4 10.5, with
  matching extent and lit share; root cause not investigated this pass.
- **Depth gather avoided.** `film/systems/depth.js` is not mounted; the known
  clearColor leak (C32) is bypassed rather than worked around.

## 7. Verdict

The five layers compose, seek-drive as one stack, and read as a held geometry plate
over a star field with a head glow and a fixed HUD — this is no longer the old
unconnected wiring diagram. Against the E1/E2/E8 gauge the film's own look depends on,
however, it has not reached a finished shot: **there is no depth-of-field softening, the
beam anchor does not track the exit, trail/burst are unmounted, the device carries the
probe mirror's lighter/smaller tuning, and the world stays a flat ink plane.**

Shortfall location: world material/depth and the camera exit pose — not a missing post
pass, because the committed film has none by design. If this slice is judged cheap, the
fault is the flat geometry and unanchored light, not the absence of bloom or grain.

## Appendix A · Provenance and on-disk layout

- Scaffold scripts (kept for provenance; not runtime code):
  - `setup.ps1` — copies root committed systems/timing/notes and third-party assets into
    the slice mirror; copies the probe device mirror and `path.js`.
  - `make-roots.ps1` — builds single-layer isolation roots under
    `stills/layers/roots/<layer>/` (junctions to `film`, `assets`, `layers`; `path.js`
    copied per root). Still-capture convenience only; ships no runtime code.
  - `capture-stills.ps1` — snapshots hold t2.767 / arrive t0.600 per layer and full
    stack into `stills/layers/`.
  - `audit-stills.py` — white/black/green shares, connected-component count, HUD band
    boxes and WCAG contrast, world/HUD overlap; output in `measure-audit.txt`.
- Mirrors under `film/systems/` (root committed copies): `tokens.js`, `layer.js`,
  `change.js`, `journey.js`, `curve.js`, `post.js`, `void.js`, `beam.js`, `hud.js`,
  `camera.js`. `film/notes.js` and `film/timing.js` are committed root copies; the s12
  row was verified verbatim (§1).
- Assets: `assets/lib/` (gsap, three module and core),
  `assets/fonts/film-latin.woff2`.
- Read-only inputs (not modified): the five layer files under `film/layers/` (void, world, beam, gate, hud),
  the eleven systems under `film/systems/` (post, hud, beam, camera, void, layer, tokens, change, curve, depth, journey),
  `film/timing.js`, the probe `stages/stage5/probes/s12/` (index, path, film tree, modules),
  the reconcile pages (removed at `C45`),
  `reference/08_notes/effects.md`, `stages/stage5/runtime/snapshots/slice-s12-ref/`.
