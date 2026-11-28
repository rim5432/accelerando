# Mount report · s15 (One Prompt, f1728–1888, 160 f / 5.3333 s)

Expert: mount-s15. Slot window f1728–1888; change row `clear 1728 / clearEnd 1732 / decode
1736 / arrive 1744 / focusEnd 1752`. Camera language: C25 four states — A low fly-through
(0–71 f), B crane lift + pull-back (72–129 f), C reveal hold to nadir (130–159 f).

## 1. Deliverables

| artifact | path | note |
|---|---|---|
| pose table | `mount/poses/s15.json` | 22 keys (≥8 required), `{path:{x,z,poses:[{f,p,t,r}]}}`, paste-ready into `camera.path` |
| mount request | `mount/requests/s15.md` | timing row block, two imports, two devices rows, DOF wiring (sharp/soft), anchors |
| device: island | `film/devices/voxel-world.js` (`buildIsland`) | six-key returned; bright body ported (§5) |
| device: prompt | `film/devices/prompt-typing.js` (`makePromptTyping`) | six-key returned; stand-in string + ember |
| rehearsal mirror | `mount/rehearsal/s15/film-mirror/` | film-style `keyed` path (`film-path.js`), generated `poses.js`, copied film systems/assets |
| eval single source | `mount/rehearsal/s15/tools/eval.mjs`, `eval-out.json` | headless planIsland compare, probe CR vs film Hermite, error table |
| stills | `mount/rehearsal/s15/still/*.png` | 7 frames, 1080×1920; snapshot set `3c8f2d7a-82a9-4f20-ae89-982cf8fee42b` |

No video segment is rendered in this slot: continuous segments f1120–2432 are the shared
render lane's job. The rehearsal produced stills only; no still is used to impersonate a video.
Mirror lint: 0 errors, 0 warnings (`npx hyperframes lint film-mirror`).

## 2. Rehearsal stills — readings vs reference

Index = `round(film frame / 30)`. Metrics: luma = mean RGB; lit = luma > 96; white200 /
white245 = all channels > 200 / > 245; green = G > R+12 and G > B+12 and G > 40; black =
luma < 40. K6 gate is the **>245** share, 0.5%; the >200 column includes the sky token
`#CBD8E4` (203,216,228) and is not the gate.

### 2.1 Ours (mirror, film-law path)

| still | film f | ref idx | median | mean | lit % | white200 % | white245 % (px) | green % | black % |
|---|---|---|---|---|---|---|---|---|---|
| arrive-f1728 | 1728 | 058 | 152.7 | 168.2 | 99.29 | 24.585 | 0.000 (0) | 43.58 | 0.31 |
| state-fly-f1764 | 1764 | 059 | 161.0 | 181.1 | 99.26 | 43.037 | 0.000 (0) | 15.79 | 0.64 |
| state-crane-f1829 | 1829 | 061 | 152.7 | 161.9 | 99.20 | 15.512 | 0.022 (463) | 49.98 | 0.65 |
| state-pullback-f1844 | 1844 | 061 | 159.3 | 182.1 | 99.26 | 48.012 | 0.012 (243) | 28.08 | 0.64 |
| hold-f1845 | 1845 | 062 | 179.3 | 182.7 | 99.26 | 49.043 | 0.011 (235) | 27.49 | 0.64 |
| state-reveal-f1858 | 1858 | 062 | 215.7 | 156.0 | 54.78 | 53.736 | 0.001 (19) | 26.36 | 0.64 |
| leave-f1872 | 1872 | 062/063 | 86.3 | 93.6 | 6.30 | 5.585 | 0.001 (28) | 67.66 | 0.71 |

**K6 check:** worst white245 share is 0.022% (crane, 463 px) — under the 0.5% gate on every
frame. No washed-out sky.

### 2.2 Reference (`reference/01_frames/1fps/`)

| ref | film f implied | median | mean | lit % | white200 % | white245 % | green % | black % |
|---|---|---|---|---|---|---|---|---|
| 058 | 1728 | 110.7 | 103.6 | 72.45 | 0.312 | 0.000 | 21.80 | 0.49 |
| 059 | 1764 | 127.3 | 116.5 | 74.73 | 0.525 | 0.000 | 31.81 | 0.21 |
| 060 | 1800 | 137.3 | 131.8 | 85.32 | 0.470 | 0.000 | 38.77 | 3.73 |
| 061 | 1829 | 128.3 | 123.1 | 78.01 | 1.758 | 0.030 | 33.63 | 0.44 |
| 062 | 1845 | 188.7 | 188.7 | 100.00 | 9.849 | 1.242 | 0.00 | 0.00 |
| 063 | 1887 | 151.0 | 130.9 | 73.11 | 0.593 | 0.011 | 80.14 | 0.27 |

Hold anchor: our f1845 mean 182.7 matches the recorded probe hold mean 182.7 / ref 182.8
(reconcile `after/s15.md`); this pass's direct read of 062 gives mean 188.7 (bare halo frame,
different exposure slice) — the 182.8 match stands on the reconcile measurement, not this
JPEG re-read.

## 3. Six-axis delta (ours / reference / judgment)

### 3.1 Geometry
- **Ours:** one instanced field, disc rx 12 / rz 13 u, voxel 0.5 u; pond ellipse 3.8×3.0 at
  `[0, 6.2]`; 14 block trees; 52,854 voxels (leaf 1,491 / loam 51,219 / water 144). Strata
  cone hangs below the ground plane; three loam shades, no fifth token.
- **Reference:** cubic voxel island; water basin sits centre-right in 061, tree ring around the
  rim; 063 nadir reads a dense green disc with a pond patch.
- **Judgment:** topology and proportions close. Pond in ours sits in the front corridor
  (probe port), smaller than the root frozen body's 4.5×3.6. Tree count/positions are
  stand-in numbers no design page fixes (device debt), not a reference mismatch call.

### 3.2 Composition
- **Ours:** arrive high oblique over left terrain; fly skims the grass corridor; crane sweeps
  the canopy; pull-back opens the lake basin; C rises toward nadir over the disc.
- **Reference:** 058 high oblique dense treetops, red beam on the right; 059 low grass pass;
  060 treetop sweep; 061 basin with reflections; **062 is a bare sky/white-halo frame with the
  island out of frame**; 063 top-down dense disc.
- **Judgment / open deviation:** at f1845 our frame still holds an island side-oblique, while
  062 has gone to halo sky. The probe C state keeps travelling to the nadir endpoint f1887
  (063); the halo beat in the reference sits between basin and nadir and is not encoded in the
  four-state probe. This gap is listed, not defaulted away: cost = our hold frame carries
  terrain where the reference holds air; remedy would be a C-side sky-halo pose, owed to the
  camera-line pass if the shared writer reads 062 as a composition requirement rather than a
  transition smear.

### 3.3 Camera
- **Ours:** 22 authored keys over 160 f; roll 0 → +6.0° at f1858 → +1.09° at f1887; position
  and aim follow film's cubic Hermite (`camera.js · keyed`), hold keys slope-zero; zoom derived
  from `DISTANCE/|P−T|`, no zoom written per pose.
- **Reference:** four-stage arc — low pass, crane lift, pull-back, top-down reveal; reference
  bearings are stand-ins (no 3-D CSV fit for this slot, C23).
- **Judgment:** arc state order and endpoints match. Interpolation law differs from the probe
  CR spline; residual numbers in §4.

### 3.4 HUD
- **Ours:** date/title/sub read from the committed timing row (`2026.06 / One Prompt / A
  builder's demo; a playable world in minutes.`); the world-band line types
  `"Make me a Minecraft clone."` with a blinking caret and ember anchor.
- **Reference:** Chinese overlay `一句话，一个世界` + subtitle `一句提示词，生成一个能玩的方块世界`;
  the world prompt line sits low over the terrain.
- **Judgment:** HUD layer is global and untouched here. English copy is the committed row;
  the world-line string remains the C24 stand-in until stage 1 strings land (§6). The mirror's
  own timing stand-in (Mythos 5 subtitle seen in the mirror arrive frame) is mirror-only; the
  mounted row uses `film/timing.js` L86–89 verbatim.

### 3.5 Material
- **Ours:** adopted bright daylight body — leaf `#8CCE6B`, loam `#C69A76`, water `#6FA5CC`,
  sky `#CBD8E4`; fog 24/95; ambient 0.46, key `0.85 + 0.15·max(dot,0)`, fill 0.25·max(dot,0);
  grass threshold 0.88.
- **Reference:** brighter afternoon voxels; 061 water reads with light streaks; 063 canopy
  dense green.
- **Judgment:** K5 panel-on-leaf contrast passes 40/40 on the bright body (frozen body was
  39/40, fail). Hold green share ours 27.49% vs 061 33.63%; 063's 80.14% green is the nadir
  reading, which our f1872 sample (67.66%) approaches but does not reach — the nadir endpoint
  lands at f1887, after the leave sample.

### 3.6 Motion
- **Ours:** shutter 4 instants on A/B, 1 on C (probe scheme, mirrored in the harness); DOF
  tier A 12 px / B `DOF_RADIUS_MAX` (26) / C 0; prompt glyph count closed-form from absolute
  time, no carried state.
- **Reference:** 059/060/061 visibly soft near-band; 063 crisp.
- **Judgment:** C reveal/hold sharp. The A/B soft look in the stills is dominated by the
  4-instant shutter smear; the depth gather's near-band CoC is a second-order layer on this
  large-block voxel field (§3.7).

### 3.7 DOF wiring and on/off control (mirror measurement)

Device contract as implemented (`film/layers/world.html · dofAt` gate):
`!node || !DOF_NODES.has(node.id) || !sharp → radius 0`. The island device returns a non-null
`sharp` and a device-owned `soft(frame)`; `soft` overrides the beat table after it, so the
curve has no boundary step. The prompt row keeps `sharp: null, soft: undefined`; because
`devices.find` returns the first match, the island row is the slot's DOF owner.

Control capture: same mirror, four plateau frames, gather on vs forced off
(`window.__DOF_OFF`), snapshot sets `17a580fc…` (on) / `119a2d6f…` (off). Metrics:
`sharp_hf` = mean abs first-neighbour luma diff; `sharp_lap` = mean abs 3×3 Laplacian response
(second-derivative detail, more blur-sensitive); both on the 0–255 scale. Luma shares are
identical between the two phases.

| frame | state / radius | HF on | HF off | Lap on | Lap off | note |
|---|---|---|---|---|---|---|
| fly f1764 | A · 12 px | 0.44 | 0.44 | 1.17 | 1.16 | flat terrain band, no near object |
| crane f1829 | B · 26 px | 0.42 | 0.41 | 1.14 | 1.09 | weak separation within metric noise |
| pullback f1844 | B · 26 px | 0.55 | 0.55 | 1.45 | 1.38 | weak separation within metric noise |
| nadir f1887 | C · 0 | 0.25 | 0.25 | 0.64 | 0.64 | **byte-identical** (MD5 match), radius-0 path clean |

Honest reading: the gather-on/off delta sits within ±0.01 HF and ±0.07 Lap; this voxel scene
has large flat blocks and, at the sampled beats, little foreground nearer than the focus
plane, so the CoC cannot be separated from the shutter smear by these two proxies. The C nadir
proves the radius-0 branch renders the plain frame (identical bytes). Stronger near-band blur
is a render-lane calibration matter, not a wiring gap; the device-side gate condition
(non-null `sharp`) is met.

## 4. Pose and dolly-law error

### 4.1 Constants

| constant | film | probe | note |
|---|---|---|---|
| DISTANCE | 15.5 | 15.4008 | law gap 0.0992 u @ zoom 1 = 0.64%, inside the 1–2 pp reconcile tolerance (C28, recorded stand-in paid at mount) |
| FOV | 38° | 38° | — |
| FRAME_HEIGHT | 10.67416 | 10.67416 | — |
| PIXEL | 0.0055595 u/px (1 u = 179.874 px) | same | — |

### 4.2 Authored-key conversion

At every authored key, probe → film conversion error ≤ 0.01 px (same unit chain; only the
dolly-law constant differs, §4.1).

### 4.3 Interpolation residual (film Hermite vs probe CR spline), sampled every frame

| measure | value | worst frame |
|---|---|---|
| max position residual | 11.14 px | f1879 |
| max aim residual | 16.68 px | f1775 |
| max roll residual | 0.026° | — |

Top residual frames:

| film f | dP px | dT px |
|---|---|---|
| 1879 | 11.14 | 8.83 |
| 1775 | 11.04 | 16.68 |
| 1776 | 11.00 | 16.51 |
| 1774 | 10.87 | 16.50 |
| 1880 | 10.80 | 8.54 |
| 1777 | 10.70 | 15.96 |
| 1773 | 10.48 | 16.00 |
| 1778 | 10.14 | 15.03 |

**Honest gate status:** the ≤2 px pose gate is **not** met on inter-frame residuals. The
≤2 px figure applies to authored-key conversion; the frame-between numbers above are the
generic Hermite-vs-CR interpolation-law difference, concentrated in the A→B and B→C
transitions. They are disclosed rather than rounded away. Per-key dolly zoom delta stays under
0.038 (zoom 3.68→0.68 range); full per-frame table in `eval-out.json · errorTable`.

### 4.4 Per-state pose anchors (probe control points, re-homed)

| state | probe control | zoom (probe / film) | note |
|---|---|---|---|
| A start f1728 | P [−1.2, 5.3, −2.5], T [0, 3.6, 2.0], r 0 | 3.106 / 3.126 | fly entry |
| A→B f1800 | P [1.2, 5.3, 7.0], T [0, 3.8, 10.0], r 0 | 4.323 / 4.351 | fly exit / crane entry |
| B f1829 | P [3.0, 19.0, 15.0], T [0, 12.0, 0], r 6° | 1.898 / 1.910 | crane lift apex |
| C end f1887 | nadir P [0, d3, 0], T [0, 0, 0], r 1° | 0.679 / 0.683 | d3 = 15.4008/0.67 = 22.986 u probe; film law 15.5/0.67 = 23.134 u |

## 5. World body adjudication (root vs s15 probe drift)

### 5.1 The two bodies

| item | root frozen body (before port) | s15 probe drift body (adopted) |
|---|---|---|
| total voxels | 52,555 | 52,854 |
| leaf / loam / water | 1,230 / 51,122 / 203 | 1,491 / 51,219 / 144 |
| pond | `[0, 7.0]` rx 4.5 / rz 3.6 | `[0, 6.2]` rx 3.8 / rz 3.0 |
| leaf / loam / water token | `#7CBF5A / #B98A63 / #4E7FA8` | `#8CCE6B / #C69A76 / #6FA5CC` |
| sky | `#B7C5D3` | `#CBD8E4` |
| fog near/far | 34 / 130 | 24 / 95 |
| shader | key `0.82+0.18`, fill 0.16, no ambient floor | amb 0.46, key `0.85+0.15`, fill 0.25 |
| grass threshold | 0.82 | 0.88 |

### 5.2 s15 two-side quantification

| measure | frozen body baseline | adopted bright body | source |
|---|---|---|---|
| hold f1845 median luma | 160.7 | 180.3 (probe it2) / 179.3 (mirror) | probe stills `seek-alone` vs `seek-fresh/alone`; mirror §2.1 |
| hold f1845 mean luma | 163.0 | 182.7 | same; reconcile `after/s15.md` |
| K5 panel-on-leaf contrast | 39/40 fail | 40/40 pass | reconcile record |
| K6 >245 white share | — | 0.016% (326 px) probe; 0.011% (235 px) mirror hold | under 0.5% gate |
| lit share hold | — | 99.26% | mirror §2.1 |

### 5.3 Ruling: adopt the drift body into the root module (option A), keep one copy

Reasons:
1. The hold mean match to the reference (182.7 vs 182.8) is reachable only on the bright
   body; the frozen body sits 20+ luma dark and fails K5 contrast.
2. K6 holds on the bright body: >245 white 0.016–0.022%, far under the 0.5% gate; the lift is
   token/fill daylight, not sky wash.
3. s16 inherits the s15 reveal endpoint and shares the island material; the seam at f1888
   needs one body on both sides.
4. Keeping two bodies (root frozen + probe drift) violates the single-system world rule
   (K10: the world is one system; opening, island, landing build none).

### 5.4 Impact on s16 / s17 (frozen-body baselines, read-only compare)

The root module now feeds head, s16, s17 when their rows wire. Baseline stills were captured
on the frozen body; no bright-body rerun was executed for those slots in this pass.

| slot | baseline still (frozen) | median / mean | green % | black % | expected shift from bright body |
|---|---|---|---|---|---|
| s16 verify t0.4 | `probes/s16/stills/verify/at-0.4s.png` | 62.3 / 61.2 | 61.53 | 0.0 | leaf/loam tokens lift ~0.07–0.11 lightness; framed close on terrain, band share may move a few pp |
| s16 onset t5.333 | `probes/s16/stills/onset/at-5.333s.png` | 62.3 / 61.6 | 61.53 | 0.0 | same; 0.218% >245 is beam/head highlight, not sky |
| s17 seq t3.6 | `probes/s17/stills/seq/at-3.6s.png` | 8.0 / 12.8 | 0.00 | 93.20 | pre-black sequence; small visible band only |
| s17 seq t4.6 / seek t4.8 | `probes/s17/stills/seq/at-4.6s.png`, `seek-alone/at-4.8s.png` | 8.0 / 9.0 | 0.00 | 99.17 | world behind black; material invisible, zero visual impact |

**Residual debt (blocked, §6):** s16/s17 bright-body mirror renders were not re-run — world
rebake is slow and those slots' experts own their re-measurement after wiring. The s16
verify/onset frames in particular must be re-checked on the mounted body for green/lit band
edges. The head probe is not a mounted film node; its probe copy was not synced.

### 5.5 Cost of the ruling

- Probe mirrors (`head`, `s16`, `s17` `modules/island.js`) remain the frozen body and now
  diverge from the root. They are read-only for this batch; syncing them to the adopted body
  is a mount-close cleanup, not a s15 change.
- The root header comment was rewritten to state this single-body ruling (the old comment
  claiming byte-identical probe copies was stale).

## 6. Blocked / outstanding

| item | status | reason / owner |
|---|---|---|
| C24 world-line string | blocked | `"Make me a Minecraft clone."` is the probe stand-in, flagged in the device source comment; committed copy waits for stage 1 strings. Not sourced here. |
| s16/s17 bright-body re-render | blocked | not run in this pass; their experts re-measure after wiring against the adopted root body (§5.4). |
| DOF gather empirical strength | open | device wiring meets the dofAt gate (non-null `sharp`, own `soft` curve); mirror on/off proxies do not separate the gather from the shutter smear beyond noise (§3.7). Near-band blur strength is a render-lane calibration matter, not a wiring gap. |
| stage 9 audio | none registered | `cues.csv` ends at frame 293 (slot 2–4 era); no f1728–1888 cue. No event claimed; bed pending the sound stage. |
| s15 halo beat (062 bare sky) | open deviation | reference 062 holds air where ours holds terrain; remedy is a camera-line pose, not silently kept (§3.2). |
| Full film segment render | out of scope | continuous f1120–2432 segment, ffprobe/hold-arrive/leave reads, belong to the shared render lane; this slot delivered rehearsal stills only. |
| Probe source edits | none made | probe `s15` tree untouched; mirror is a separate scaffold under `mount/rehearsal/s15/`. |

## 7. Check trail

- Mirror `lint`: 0 errors, 0 warnings.
- Mirror `check` (lane `mount-s15`): **Check passed.** Lint 0/0; Motion 0/0; Contrast 40/40
  WCAG AA; Runtime 1 pre-existing GLSL X3595 derivative-loop warning (shared film system
  shader, not this device); Layout 1 info (`#world` canvas touches left edge at t1.481s,
  full-bleed terrain); Craft 2 `line_unread` warnings on the mirror's stale HUD stand-in
  strings (`Mythos 5` / drug-target subtitle — mirror `film/timing.js` copy, replaced by the
  committed s15 row at mount); Audio `audio_none` info, no clip plays.
- Mirror `validate`: 0 errors; the 3 WCAG contrast warnings at t4.8s are the global HUD
  subtitle over dark terrain, owned by the HUD layer, not the s15 devices.
- Headless count check: root `planIsland` = 52,854 / leaf 1,491 / loam 51,219 / water 144,
  matching the probe drift body (`eval-out.json · island`).
- Still capture through lane `mount-s15`; both snapshot sets logged, the first
  (`07b33b89…`) predates the absolute-frame fix and is superseded by `3c8f2d7a…`.
- DOF on/off control: snapshot sets `17a580fc…` (soft on) and `119a2d6f…` (soft off), four
  plateau frames each; nadir C frame byte-identical between phases (MD5
  `34181520…889`). Post-DOF-wiring mirror `check` (revision `406178cd…`): **Check passed**,
  same profile — Lint 0/0, Motion 0/0, Contrast 40/40 AA, no new warnings.
