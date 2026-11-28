# Mount report · s18 · Navier–Stokes (film f2208–2432, 224 f / 7.4667 s, 1080×1920)

Owner: mount-s18. Scope: device `film/devices/equation-flow.js` + `stages/stage5/mount/` artifacts.
No `timing.js`, `layers`, `systems`, probe source were edited; no git run; no staging/restore.

## 0. Deliverables

| Artifact | Path | Status |
|---|---|---|
| Pose table (33 keys, four states) | `stages/stage5/mount/poses/s18.json` | written; ≥8 keys; error rows for all 224 frames |
| Pose generator (self-contained, rerunnable) | `stages/stage5/mount/poses/build-s18.py` | written |
| Rehearsal adapter module | `stages/stage5/mount/rehearsal/s18/film/systems/s18-path.js` | written; auto-generated from `poses/s18.json`, closed-form probe path only — the root rig consumes `camera.path` in `timing.js`, not this module |
| Device six-key completion | `film/devices/equation-flow.js` | `node --check` exit 0; six keys `object/park/play/sharp/flat/soft`; `sharp:null`, `flat:false`, `soft:null`; `makeFinaleCloud` internal exports/calls unchanged |
| Mount request (shared-file edits) | `stages/stage5/mount/requests/s18.md` | written; coordinator applies shared edits |
| Five stills | `stages/stage5/mount/rehearsal/s18/stills/` | equation-0.6 / cloud-2.7 / orb-4.2 / burst-4.567 / terrain-6.4, all 1080×1920 |

Audio: no clip was mounted or verified for this slot; stage 9 status is unknown to this report.
The continuous segments (s11–s14, s15–s18) and their lane rendering are coordinator-level; this
report covers the s18 slice only.

## 1. Five stills · filenames, size, readings

Reading CLI: `frame.py measure --threshold 96 --share 0.25` (green = G>R+12 ∧ G>B+12 ∧ G>40;
white = all channels >200; black = luma <40; lit share threshold 96 / 0.25; luma = RGB mean).

| Still | Size | Bbox (px) | Extent (x0 y0 → x1 y1) | Extent W×H | Median / mean luma | Lit share | Notes |
|---|---|---|---|---|---|---|---|
| `equation-0.6.png` | 1080×1920 | [74,841,1019,1076] | 76,841 → 1006,1064 | 86.2% × 11.7% | 0.7 / 2.7 | 0.83% | Typing band, three-line NS block |
| `cloud-2.7.png` | 1080×1920 | [1,75,1079,1916] | 89,780 → 1079,1721 | 91.8% × 49.1% | 8.0 / 33.3 | 14.46% | 71,584 particles |
| `orb-4.2.png` | 1080×1920 | [95,302,1064,1617] | 265,682 → 813,1236 | core 50.8% × 28.9%; halo 89.8% × 68.5% | 29.3 / 53.5 | 12.55% | Contracted white-pink orb |
| `burst-4.567.png` | 1080×1920 | [0,0,1079,1917] | 0,233 → 1079,1711 | 100.0% × 77.0% | 124.7 / 134.0 | 67.71% | Whiteout glow; streak field not reproduced |
| `terrain-6.4.png` | 1080×1920 | [0,427,1059,1600] | 0,544 → 1054,1582 | 97.7% × 54.1% | 8.0 / 75.0 | 44.21% | top 28.3 / bottom 82.4 / med 8.0; centroid 49.2 / 57.7; gray-beige stand-in |

Readings match the probe v2 device measurements byte-for-byte in silhouette/lit terms (v2 SHA
deterministic). These are **still captures**, not a video; no still is passed off as rendered
motion.

## 2. Six-axis diff · ours vs reference vs ruling

Reference anchors: `reference/01_frames/1fps/072.jpg` (cloud), `073.jpg` (orb), `074.jpg`
(burst), `075.jpg` (proof-complete HUD), `076.jpg` (rise), `077.jpg` (terrain), `079.jpg`
(pull-back label), `080.jpg` (credit subtitle); probe cell `ref-arrive.png` (equation).
1fps index = round(second). Reference-video frame numbers in `frames.csv` are reference-clock,
not film-clock (see §4.1).

### 2.1 Geometry

| Axis | Ours | Reference | Ruling |
|---|---|---|---|
| Equation block | Three-line NS band centered mid-frame; thin slab near z=0, upright | `ref-arrive.png`: typed `∂u/∂t + (u…)` lower-middle, embers below centre, model labels at right | Block placement matches; right-side labels are global HUD, not device geometry |
| Cloud | Near-spherical dust scatter, dense core at upper centre over red glow | 072: elongated horizontal cigar, double lobe, tilted left-low / right-high | **Deviation retained** (D1): ours reads as a sphere; reference is an anisotropic double lobe |
| Orb | Single contracted white-pink sphere, halo around | 073: two bright cores kept inside the same elongated lobe | **Deviation retained** (D2): ours collapses the double core to one orb |
| Burst | Solid whiteout sphere + diffuse gray halo filling 77% height | 074: radial short white dash streaks sweep across the whole frame, no solid body | **Deviation retained** (D3), largest visual gap; see §5 |
| Terrain | Two peaked voxel block mass, gray-beige, fills lower 54% | 077: green voxel island, two snow-capped peaks right, blue pond lower-right, open sky | **Deviation retained as stand-in** (D4): real island routed through voxel-world at mount; see §5 |

### 2.2 Composition

| Ours | Reference | Ruling |
|---|---|---|
| Field centred on the beam; head ember dot on the centre line; no overlay title in the probe stills | Title/date block locked top centre in every frame; proof labels left/lower-left; model labels right; pond and peaks occupy lower-right | Centre beam composition matches; top title, left proof line, right labels, lower-right pond are layer/HUD composition owned by global stages, not this device |
| Cloud occupies middle band; terrain rises from lower edge | 076: terrain enters from bottom edge; 077: island fills lower two-thirds, sky kept above | Entry motion direction matches; our probe still sits at the hold frame |

### 2.3 Camera

| Ours | Reference | Ruling |
|---|---|---|
| Path poses in `s18.json`: hold at station (f2208–2253), track/lock toward centre through cloud→orb→burst (f2261–2361), then pull-back for terrain (f2366–2432); roll peaks 6.3° at f2307, returns 0 | 072–073 near-station look at the lobe; 074 burst fills frame; 077 island seen from a raised pulled-back station; 079 pulls back further to read the top label | Travel arc matches: locked centre through the contraction, dolly-out to read terrain. Pose error table §3 |

### 2.4 HUD

| Ours | Reference | Ruling |
|---|---|---|
| Rehearsal mirror mounts no HUD layer; stills carry no text overlay | 072–077 top: date `2026.09.xx`, title `纳维-斯托克斯方程`, subtitle `千禧年难题之一：AI 给出证明，待同行评审`; 075: `证明完毕 ■`, `Lean · No goals`, `GPT-6 Astra`, `Gemini 3.8 Flash`; 079: top `Claude Opus 5.5`; 080: credit subtitle `画面由 Claude Opus 5.5 编写的代码实时渲染 by YZ` | HUD strings are owned by stage 1 / HUD layer and must be read verbatim from `film/timing.js`; this slot must not write or paraphrase them. The proof-complete beat (075) sits between burst and rise and is a HUD beat, not a device phase |

### 2.5 Material

| Ours | Reference | Ruling |
|---|---|---|
| Equation: flat off-white ink on void; cloud: warm-white dust particles; orb/burst: white-pink emissive with gray halo; terrain: gray-beige voxel blocks | 072/073: warm white stardust on black; 074: white dashes; 077: saturated green voxel, white snow caps, blue water | Dust/ink/emitters match the probe v2 palette; terrain color is the stand-in gap. Green island, snow and pond come from the committed voxel-world device, not a recolor of this stand-in |

### 2.6 Motion

| Ours (device phases) | Reference (1fps sequence) | Ruling |
|---|---|---|
| scatter 0.6 → cloud 1.8 → contract 2.7 → whiteout 4.2 → burst 4.567 → thin 4.8 → terrain 6.4 | 072 cloud → 073 two-core brightening → 074 radial streak burst → 075 proof HUD hold → 076 terrain rise → 077 island hold → 078 labels fade → 079 pull-back → 080 terrain sink / credit | Order confirmed. Our timeline has no dedicated HUD-proof hold device phase; that beat is injected by the global HUD layer between burst and rise. Burst dash sweep and terrain rise easing are the motion gaps behind D3/D4 |

## 3. Pose error table (film cubic rig vs probe closed-form, 224 frames)

Constants: FRAME_H 10.6742 u; PIXEL 0.005559 u/px (179.87 px/u). Radial dolly re-based to film
constant 15.5/zoom (probe law 15.4008/zoom; fixed gap 0.0992 u @ zoom 1 = 17.84 px, registered
C28). Bearing/elevation/roll/target unchanged from the probe authored keys.

| Metric | Worst | Mean | Worst-at frame | Verdict |
|---|---|---|---|---|
| Position total | 40.642 px | 16.900 px | 2421 | Split below |
| Radial (dolly) | 42.383 px | 20.603 px | 2431 | C28 registered dolly-constant gap; grows on the pull-back leg; not an easing error |
| Tangential | 9.426 px | 0.948 px | 2306 | C23 cubic easing residual on the pull-back/terrain leg |
| Target point | 1.825 px | 0.134 px | 2261 | **≤2 px** requirement met |
| Forward aim | 0.206° | 0.028° | 2312 | Within aim tolerance |
| Roll | 0.081° | 0.008° | 2311 | Negligible |
| Zoom gap | 0.011 | — | 2381 | C28 residual |

Tolerance check: target worst 1.825 px ≤ 2 px; aim and roll within tolerance. Radial worst
42.38 px is the known C28 constant, not a pose-table defect; tangential worst 9.43 px is the C23
three-segment easing residual on terrain pull-back, acceptable for the rehearsal but flagged for
the coordinator's rig review.

## 4. Two contradictions · rulings and evidence

### 4.1 Contradiction 1 · reference frames f1955 / f2150 / f2195 / f2300 vs film window f2208–2432

**Ruling: both clocks are valid; the defect is that two clocks were mixed in the registration.
These four numbers are reference-video frame numbers, not film frames. They must not be mapped to
1fps by `round(film frame / 30)`.**

Evidence:

- `reference/07_timeline/nodes.csv` row 18: R18 reference window t0=64.8 s, t1=79.0 s →
  reference frames f1944–2370. All four reference frames fall inside it.
- `reference/03_motion/frames.csv` content rows:

  | Ref frame | Time s | obj_n | Read |
  |---|---|---|---|
  | 1955 | 65.167 | 709 | Black bg 0.9843, luma 5.2 — equation typing state |
  | 2150 | 71.667 | 71584 | Double-lobe cloud |
  | 2195 | 73.167 | 61575 | Orb / two-core brightening |
  | 2235 | 74.500 | 6357 | Proof-complete HUD state |
  | 2300 | 76.667 | 109503 | Voxel terrain |

- `design/camera.md` L280 already records both windows side by side: reference f1944–2370, ours
  f2208–2432.
- g02 black gate ends at f2208, matching the s18 film f0 structure.

Mapping rules that must be kept separate:
- Reference-video frame → 1fps index: `round(t)` (t = frame / 30 in reference clock).
- Film frame → 1fps index: `round(film frame / 30)`. f2208 → 074, f2432 → 081, f2300 → 077.

The film f0/f1 are not wrong; the reference mapping label was wrong. No side is discarded.

### 4.2 Contradiction 2 · cloud has no clean reference frame

**Ruling: there is no clean clean-reference frame for the cloud state in the repo. Only the 1fps
side evidence `072.jpg` (stored as `reconcile/cells/s18/refs/ref-2150-1fps.jpg`, 39,154 B) is
available. `reconcile/cells/s18/ref-hold.png` is the f2235 proof-complete HUD state, not a cloud
frame, and must not be used as a cloud reference.**

- Orb side evidence: `073.jpg` only.
- Equation: probe cell `ref-arrive.png`; terrain: `076/077.jpg`; burst: `074.jpg`.
- Any cloud silhouette claim beyond "double-lobe horizontal dust cloud" is an inference from
  072, not a measured reference frame.

## 5. Re-checked by-design deviations · reference frame, reason, cost, fix path

| ID | Deviation | Reference | Why retained this mount | Cost | Fix path (out of this slot's device change set) |
|---|---|---|---|---|---|
| D1 | Cloud near-spherical instead of horizontal double-lobe cigar | 072 | Particle count and lit/extent readings match probe v2 (14.46%, 91.8×49.1); anisotropic lobe shaping needs accumulator density remap | Silhouette differs from the reference cloud read; the two-lobe split is not visible | Elliptical density / anisotropic drift in `finale-cloud` accumulator; re-measure 072 lobe axis ratio before changing |
| D2 | Orb single contracted sphere instead of two-core lobe | 073 | Contract phase closes the core to one emission per probe design | Double-core brightening of 073 lost | Two-emitter contract branch; needs reference core separation from 073 |
| D3 | Burst whiteout glow sphere instead of radial dash streak field | 074 | Whiteout bridge preserves the cut into terrain; dash emitter was never built in the probe | **Largest gap**: 074's frame-filling streaks are absent; ours reads as a blown-out glow | Dedicated dash-streak emitter with radial sweep; register as a follow-up device phase, not a camera fix |
| D4 | Terrain gray-beige voxel stand-in instead of green island + snow + pond | 077 | Probe stand-in seat (`scaleX 1.06 / scaleY 2.3 / seatDown 1.8`) anchors position only | Color, caps, pond and island outline do not match; centroid/extent are placeholders | Mount routes the committed voxel-world `buildIsland` terrain; re-home the seat against the real island; do not recolor the stand-in |

Order and duration re-check: equation → cloud → orb → burst → terrain is confirmed against 072–077.
Retaining D1–D4 does not damage the closed readings (silhouette/lit numbers match v2); changing
them would require new emitter/island work outside this mount's device scope, and the rig pose
table does not depend on those shapes.

## 6. Blocked items

- **B1 · Root mount: device parked on the predecessor's station (layer-side one-line fix pending).**
  This is the real root cause of the empty root slot, located this session on a rig replica —
  see §7. The device itself constructs and its direct-render path paints; the world dock fallback
  for the `change: null` row anchors the device to the dash-gap (predecessor) station instead of
  s18's own station, so the whole field sits below the camera frustum. The minimal fix lives in
  `film/layers/world.html` (dock fallback `node.f0` → `node.f0 + CHANGE.arrive`), outside this
  slot's device/mount write scope; it is requested in `requests/s18.md` §2.3. Until that lands,
  root frames stay empty (§7.2 readings).
- **B2 · Cloud no clean reference** (§4.2); orb side evidence only 073.
- **B3 · `change: null` arrive fallback — closed (NPE did not occur).** The world dock fallback
  (`dock = node.change ? node.change.arrive : node.f0`) handles the null row without an NPE
  (`validate` 0 error; no exception in any check/validate pass). The separate arrive-offset defect
  in that fallback is the B1 station-docking issue above, not an NPE; it is tracked under B1 only.
- **B4 · Terrain: `buildIsland` not wired (blocked, by ruling).** The device keeps its gray-beige
  voxel stand-in; the committed green island from `voxel-world.js` is **not** attached as a child
  of `equation-flow`. Cost of this ruling: reference 077 is a green voxel island with snow-capped
  twin peaks and a lower-right pond; ours is a gray voxel block, so the slot's last beat degrades
  from "the world returns to the island" to "returns to a gray block". If wired later,
  `buildIsland` must be mounted as a sub-object of `equation-flow`, and it shares the same
  same-module double-instance tradeoff as the second s15 row (`makePromptTyping` beside
  `buildIsland`): two instances of one island module in the world at once.
- **B5 · Audio unverified**: no stage-9 clip checked for f2208–2432; absence here is not a
  verified no-track.
- **B6 · DOF ruling**: s18 is **not** added to `DOF_NODES`; device names `sharp: null`,
  `soft: null`, so `dofAt` returns radius 0 for it regardless.

## 7. Round 2 · root mount diagnosis (this session)

### 7.1 Root cause

The root mount calls `play(since, ride)` only; it never calls the device's own `render()`, so the
offscreen half-float accum/resolve pipeline never runs in root (that part of the coordinator's
read was correct). **It is not, however, why pixels are absent**: an isolated rig replica that
adds the device straight to a scene and renders `scene → camera` (no accum pass) shows the additive
dust Points, equation sprite, beam line, head glow and instanced terrain painting on screen. The
direct-render path works.

The empty slot is a **station docking** defect in the change-less dock fallback:

- `world.html` mounts a non-flat device with `stationFrameAt((dock + 1) / FPS)`, where
  `dock = node.change ? node.change.arrive : node.f0` (the change-less fallback).
- `stationFrameAt(t)` reads `stationAt(t) = curve.pointAt(journeyAt(t).s)`. At `t = (f0 + 1)/FPS`
  the journey gap is still 0 (the dash has not launched), so `s` interpolates to the **previous
  node's** parameter, not this node's own.
- s18 has `change: null` and advances the date to 2026.75 (`paramOf = 1.0`); its predecessor s17
  sits at 2026.5 (`paramOf ≈ 0.9967`). The fallback anchors s18's origin on s17's lower station
  instead of s18's own station.

Replica projection at t = 76.3 s (camera already arrived at s18's own station, foot =
`pointAt(1.0) = (160, 240, 0)`; camera `(155.71, 242.3, 14.72)`):

| Anchor | World origin | NDC (x, y) | Screen px (x, y) | Verdict |
|---|---|---|---|---|
| Current fallback dock (f0 = 2208, s17 station) | (159.48, 230.8, 0) | (−0.259, **−2.028**) | (400, **2907**) | Below the 1920 px frame, out of frustum |
| s18 own station (`pointAt(1.0)`) | (160, 240, 0) | (0, **−0.139**) | (540, **1094**) | On frame centre |

Vertical gap ≈ 9.2 u below the camera aim; horizontal 0.56 u. The basis/roll are consistent with
the neighbors — this is a pure station translation, not a pose-table or orientation defect.

**Why the neighbors survive this fallback:** s14/s15 carry a real `change`, so at their dock
`gap = 1` and the frame lands on their own station. s17 is also change-less, but s16 and s17
share `at = 2026.5` (same parameter), so the predecessor-station error has no vertical gap. s18
is the first change-less slot whose own date advances past its predecessor, which exposes the
fallback.

**Fix requested (layer scope, not applied here):** in `film/layers/world.html` the change-less
dock fallback must mirror `changeOf`'s synthesized arrive — `node.f0 + CHANGE.arrive` (16
frames), not `node.f0`. Validated in the replica: with `dock = 2224` the origin projects to NDC
(−0.017, −0.419), screen (531, 1363), and the equation state (three-line NS block + ember head +
beam) renders on frame.

### 7.2 Root five-frame readings vs the probe stills

Root snapshots `.hyperframes/artifacts/snapshots/faf50553-62e1-4e00-9bce-94f5bf8e5dae`
(lane `s18-root`, `--at 74.2,76.3,77.8,78.17,80.0`); reading CLI `frame.py measure --threshold 96
--share 0.25`. Extent bbox covers only the HUD band y7–667 in every root frame; the 100% bbox is
the threshold grid, not device pixels.

| State (probe local t) | Root s | Root lit% | Root med/mean | Root extent | Still lit% | Still med/mean | Still extent (W×H) | Δ lit (R−S, pp) | Δ mean (R−S) |
|---|---|---|---|---|---|---|---|---|---|
| equation 0.6 | 74.2 | 3.65 | 8.0 / 15.0 | 0,7 → 1040,667 | 0.83% | 0.7 / 2.7 | 86.2% × 11.7% | +2.82 | +12.3 |
| cloud 2.7 | 76.3 | 3.56 | 8.0 / 14.7 | 0,7 → 1041,667 | 14.46% | 8.0 / 33.3 | 91.8% × 49.1% | −10.90 | −18.6 |
| orb 4.2 | 77.8 | 3.56 | 8.0 / 14.7 | 0,7 → 1041,667 | 12.55% | 29.3 / 53.5 | core 50.8×28.9 / halo 89.8×68.5 | −8.99 | −38.8 |
| burst 4.567 | 78.17 | 3.65 | 8.0 / 20.4 | 0,7 → 1041,667 | 67.71% | 124.7 / 134.0 | 100.0% × 77.0% | −64.06 | −113.6 |
| terrain 6.4 | 80.0 | 3.56 | 8.0 / 14.7 | 0,7 → 1041,667 | 44.21% | 8.0 / 75.0 | 97.7% × 54.1% | −40.65 | −60.3 |

Δ = root − still (lit in percentage points; mean luma in 0–255 units). These deltas are **not** a
device quality gap: the root lit% floor 3.56–3.65% is the HUD glyph band only, and device
contribution is zero in every state (the whole field is below the frustum, §7.1). The positive
equation Δ (+2.82 pp) comes from that HUD baseline exceeding the faint still, not from pixels our
device painted. Post-fix re-measurement (five frames, same CLI) is owed once the layer dock patch
lands; still readings above are the probe closed-form deterministic captures.

### 7.3 Device-side changes kept this session

- `play(since)` maps the root frame clock onto local seconds:
  `t = clamp((since + 16) / 30, 0, 224/30)` (FPS 30, `CHANGE.arrive` 16), matching `site-dust`'s
  promoted-device contract; the probe closed-form `render()` path keeps raw seconds through `flow(t)`.
- Temporary mount diagnostics were removed (green marker box, DOM error panel, `window.__s18Flow`
  hook). `node --check` exit 0.
- Root `check`: **0 error** (report `.hyperframes/artifacts/checks/b1ebb596-1103-4bb0-8405-82a7486b1d9a.json`,
  `ok: true`; lint/runtime/layout/motion/contrast/craft/audio all `errorCount 0`; total 0 err /
  9 warn / 1 info). Residual, none introduced by this device:
  - 3 runtime `console_warning` X3595 gradient-in-loop, at 4.877 / 5.072 / 15.217 s (early slots,
    pre-existing shader, `three.core.js` L2014);
  - 6 craft warnings: 4 `line_unread` on early HUD notes (`2026` 1.524 s; `Got it.` 7.011 s;
    `AI wins.` 10.06 s; `Almost. It's Cat.` 13.108 s) and 2 `dead_stretch` (64.02–67.83 s,
    85.05–88.30 s), all `hud.html` / composition-level;
  - 1 layout info `content_overlap` at 81.099 s, HUD sub `10,000 agents, 88 hours; unconfirmed,
    disputed.` (`hud.html`), a HUD-zone overlap, not device geometry.
  `node --check` exit 0; no dangling diagnostic references remain in the device.

### 7.4 Rejected hypotheses

- **Offscreen accum/resolve never on screen** (coordinator hypothesis 1): confirmed that the rig
  calls only `play()`, but the isolated direct-render replica paints without the accum pass, so the
  missing resolve is not the absence cause; a carrier plane sampling the resolve texture is not
  required for presence. The retained offscreen targets are probe-path only and stay inert in root.
- **Pose-table orientation / basis** (coordinator hypothesis 2, and the s13 `flat` control
  experiment): the replica shows the offset is a station translation to the predecessor point; the
  frame basis and roll match the neighbors. The 33-key pose table is not the cause.
- **Constructor throw / factory not called**: `validate` reports 0 error; the isolated constructor
  completes and returns all six keys. No browser console was capturable this session (the CLI
  forwards no console dump; the bu window binding timed out on retry), but no exception surfaced in
  any check/validate pass.
