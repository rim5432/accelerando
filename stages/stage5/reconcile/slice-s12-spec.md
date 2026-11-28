# Slice s12 · read-only judging ruler (IMO 2025)

> **Status.** This file is a ruler, not a deliverable render. It records what a true
> s12 composed frame must show, how each item is measured, and where every number comes
> from. No synthesis, no render, no `lane` was run to produce it. Writes are confined to
> this file and `runtime/snapshots/slice-s12-ref/`. `stages/stage5/slice-s12/` is owned by
> another lane and was not touched; `film/` is read-only here.
>
> **Why this exists.** The earlier s11–s14 drafts were probe pages with only the `world`
> mechanism layer mounted: no void starfield, no beam glow, no HUD copy, no post
> treatment. A probe wiring test cannot be judged as a shot. This ruler lets the composed
> slice be checked against fixed criteria instead of subjective feel.

## 0. Slot clock and geometry (source of truth)

| Item | Value | Source |
|---|---|---|
| Node | `s12`, name `IMO 2025`, kind `free` | `film/timing.js` L73 |
| Window | f0 **1264** – f1 **1408**; frames f1264–1407 inclusive = **144 frames** | `film/timing.js` L73–75 |
| Film time | 1264/30 = **42.1333 s** → 1408/30 = **46.9333 s**; duration **4.800 s** | `film/timing.js` L17 (`fps 30`) |
| Frame / canvas | **1080 × 1920**, 30 fps | `film/timing.js` L17; `film/layers/hud.html` L115–117 |
| HUD date | `2025.07` | `film/timing.js` L74 |
| HUD title | `IMO 2025` | `film/timing.js` L74 |
| HUD subtitle | `IMO graders: 35 of 42 points, gold-medal level.` | `film/timing.js` L75 |
| Change steps | clear 1264 · clearEnd 1268 · decode 1272 · arrive 1280 · focusEnd 1288 | `film/timing.js` L75 |
| Camera | push to ×1.13, frontal, no roll | `film/timing.js` L76; `probes/s12/path.js` |
| Gate in window | none. g01 white f2039–2048, g02 black f2196–2208; both are outside 1264–1408 | `film/timing.js` L115–118; `film/layers/gate.html` L40–47 |
| Note line | none. `NOTES` holds s02/s03/s04 only; s12 has no `note` and no `lines` | `film/notes.js` L7–24 |

Layer order, bottom → top, with z-index (`index.html` L47–65, L78–132; every host
`data-start="0"`, `data-duration="91.3"`):

| z | Layer | Composition source | Role in s12 |
|---|---|---|---|
| 0 | void | `film/layers/void.html` | black sky + starfield behind everything |
| 1 | world | `film/layers/world.html` | one three.js scene: curve, red head, the paper figure |
| 2 | beam | `film/layers/beam.html` | head glow, impact ring, trail, projected at the head |
| 3 | gate | `film/layers/gate.html` | hard-cut rectangle; transparent through s12 |
| 4 | hud | `film/layers/hud.html` | date / title / subtitle; never moves; above the gate |

## 1. Required elements — checklist and measurable criteria

Each row: where it lives, the source parameter that decides it, how the composed slice
is checked, and the criterion. Measurement basis: `tools/stage5/snapshots/frame.py
measure --threshold 96 --share 0.25`; luma = RGB mean; proxy white = all channels
>200; proxy black = luma <40 (`frame.py` source; recorded in the task brief).

### 1.1 HUD date field

| Aspect | Value / criterion | Source |
|---|---|---|
| Layer / element | `#layer-hud-date`, `.hud-field`, `data-layout-allow-safe-zone` | `film/layers/hud.html` L121, L20–32 |
| Copy in slice | Must read exactly `2025.07` (film clock copy, not the reference video's Chinese title) | `film/timing.js` L74 |
| Position | `left: 0; width: 1080px; text-align: center`; `top: 340px; height: 120px`; centred on x = 540 | `hud.html` L21–25, L61–63; `frame.md` L73 |
| Type | font-size **96 px**, line-height **120 px**, letter-spacing `0.08em`, color `var(--paper)` `#F5F2EC`, face `Film Latin`, `white-space: nowrap` | `hud.html` L64–66, L25, L30–31 |
| Rendered ink band (1080×1920) | Expected date ink band ≈ **65–85 px** tall. *Threshold note: the 96 px em is the film CSS value; the 65–85 px ink band is a self-defined cap-height band anchored on the reference hold frame (see §4). The repo has no existing rendered-glyph-height threshold.* | `hud.html` L64; self-defined band |
| Contrast | `paper` on `void` `#06070B` = **18.02:1** (computed WCAG ratio; matches `frame.md` L80 "passes AA at every size"). Audit rule: ≥24 px text is large → threshold **3.0:1**; 96 px is large. | computed from `tokens.js` L5,L8; `frame.md` L80; hyperframes 0.9.94 `contrast-audit.browser.js` L412, L672 |
| Phase behavior | Held date; no reel roll in s12 (no `dateTo`, no `dateAt`). `dateLines` returns a held text line. | `film/systems/hud.js` L49–68; `timing.js` L74 |

### 1.2 HUD title field

| Aspect | Value / criterion | Source |
|---|---|---|
| Layer / element | `#layer-hud-title`, `.hud-field`, `data-layout-allow-safe-zone` | `hud.html` L122 |
| Copy in slice | Must read exactly `IMO 2025` | `timing.js` L74 |
| Position | `top: 500px; height: 80px`, centred | `hud.html` L69–71 |
| Type | font-size **64 px**, line-height **80 px**, letter-spacing `0.06em`, `var(--paper)` | `hud.html` L72–74, L25 |
| Rendered ink band | Expected ≈ **45–60 px** tall. *Self-defined band, anchored on reference hold; no repo glyph-height threshold exists.* | self-defined; `hud.html` L72 |
| Contrast | paper/void 18.02:1; 64 px large text, ≥3.0:1 required — clears. | as §1.1 |
| Phase behavior | Decode: glyphs land one per frame from `decode` f1272; `decoded = frame − decode + 1`; each glyph eases in over `STEPS.glyphFor = 2` frames. Old title fades out over clear f1264→1268. | `film/systems/change.js` L47; `film/systems/hud.js` L83–86, L156–159; `change.js` L11 |

### 1.3 HUD subtitle field

| Aspect | Value / criterion | Source |
|---|---|---|
| Layer / element | `#layer-hud-sub`, `.hud-field`, `data-layout-allow-safe-zone` | `hud.html` L123 |
| Copy in slice | Must read exactly `IMO graders: 35 of 42 points, gold-medal level.` | `timing.js` L75 |
| Position | `top: 628px; height: 52px`, centred | `hud.html` L77–82 |
| Type | font-size **38 px**, line-height **52px**, color `var(--smoke)` `#ACB1BB` | `hud.html` L83–85, L77–80 |
| Rendered ink band | Expected ≈ **28–42 px** tall. *Self-defined band, anchored on reference hold.* | self-defined; `hud.html` L83 |
| Contrast | `smoke` on `void` = **9.36:1** (computed). Audit: 38 px large → ≥3.0:1; clears. `frame.md` L83 records smoke/void passes AA at the subtitle size only. | computed from `tokens.js` L5,L9; `frame.md` L83; audit L412/L672 |
| Phase behavior | Subtitle fades in under the title: opacity `clamp((decoded − 1) / STEPS.subFor)`, `subFor = 8` frames; old subtitle fades with clear. | `hud.js` L87–90; `change.js` L12 |

### 1.4 Void starfield

| Aspect | Value / criterion | Source |
|---|---|---|
| Layer / element | `#layer-void` canvas, 1080×1920, background `var(--void)` `#06070B` | `film/layers/void.html` L12, L24–35 |
| Star bands | Four depth bands, fixed densities/sizes/alphas: `[250,600]` d0.0828 size2 α0.5; `[35,100]` d0.206 size3 α0.66; `[5,14]` d2.03 size4 α0.85; `[0.6,4.5]` d1.28 size3.2 α0.8 | `film/systems/void.js` L16–21 |
| Shades / large | Shades `[0.55, 0.8, 1]`; 1/7 of a band's stars at 2× width | `void.js` L22–23 |
| Soft discs / twinkle | Bokeh depth `[1.5,4]`, radius `[5,12]`, α `[0.28,0.6]`; twinkle 150 sparks, radius `[2.5,7]`, rate `[0.55,1.7]`, α `[0.1,0.4]` | `void.js` L26, L30–36 |
| Layout rule | Seeded LCG (seed 1950); drawn share `min(1, zoom²)`; trail spans the shutter exposure `OPEN/fps`, `OPEN = 0.43` frame | `void.js` L143, L211, L52; `tokens.js` L39 |
| Clearing veil | `CLEARING` keys only s02/s03/s06; **s12 has no clearing veil** — stars are not thinned behind the figure. | `void.js` L43–47 |
| Measured reference anchor (480×852, body below y240) | Hold: lit >60 luma **2.58 %**, **1591** local maxima, median max luma 136. Leave: 5.28 %, 1973, 154. Arrive (rain streak frame): 0.36 %, 198, 85. *Reference-side anchor only; the slice's own count follows `void.js` densities, not this number.* | own measure, §4 table |
| Slice criterion | Outside the HUD band, the void must carry a distributed field of small paper/white points — not a blank black sky, not a dotted guide grid. A blank or single-colour void fails. | `void.js` L16–36; `effects.md` L168 (do not build a dotted star grid) |

### 1.5 Beam / head glow

| Aspect | Value / criterion | Source |
|---|---|---|
| Layer / element | `#layer-beam` 2D canvas, composite `"lighter"` | `film/layers/beam.html` L14–19, L160 |
| Glow sprite | Base radius `GLOW = 18` px; radial gradient: `core` `#FFF1EE` at 0→0.1, `ember` `#E8483F` α0.85 at 0.32, ember α0 at 1 | `beam.html` L52, L70–74 |
| Live radius | `radius = GLOW · √zoom · (1 + 0.12·(light − 1))` | `beam.html` L158 |
| Trail | Ember `rgba(ember, 0.92·weight)`, line width 1.8 → 4.0 across the 10 samples | `beam.html` L101–102 |
| Impact ring | At the arrive pulse, 8 paper-alpha rings, life 3 frames, born radius 30 px, +170 px/frame | `film/systems/beam.js` L107, L108–118; `beam.html` L56–67 |
| Burst ring | Only a `burst` node opens one; s12 camera has no `burst`, so no burst spokes/flash in this slot. | `beam.js` L23, L57–85; `timing.js` L76 |
| Measured reference anchor (480, body) | Ember-ish pixels (R > G+18, R > B+18, R > 60): hold **647** px, mean RGB (150, 88, 86); leave 686 px (153, 89, 85); arrive 733 px (134, 65, 64). Hot-white (>200 all) body px: hold 230, leave 367, arrive 0. | own measure, §4 |
| Slice criterion | A red/white head glow must sit at the head's projected place, additive over the world; no whole-frame bloom. A missing glow, or a glow painted as a full-frame wash, fails. | `beam.html` L76–84; `effects.md` L150–151, L168 |

### 1.6 World geometry subject (paper figure)

| Aspect | Value / criterion | Source |
|---|---|---|
| Device module | `film/devices/paper-figure.js` — flat ink on void: three circles, a diameter, chords, a secant, stations A–P, one letter per point; ink `wire` `#C9CDD4`; no surface, no solid | `paper-figure.js` L1–6, L34–46, L50+ |
| Present from frame 0 | Ink stands whole from the window's first frame; no empty lead-in, no fade-up (K13) | `paper-figure.js` L13–15 |
| Probe stand-in head | Ember dot + soft glow parked at point A; the real mounted beam head waits for the mount batch | `paper-figure.js` L22–24 |
| DOF | `DOF_NODES` = s02/s03/s04/s05 only; s12 holds sharp, no depth-blur radius | `film/layers/world.html` L153, L166–197 |
| Shutter | World drawn at every exposure instant and averaged; tiers 1 / 4 / 8 instants by world slide (<8 px / <120 px / above); exit tail 3 frames at top tier | `film/systems/post.js` L11–15, L18–37; `world.html` L278–284 |
| Slice criterion | The frame must carry the line figure (circles/chords/secant + station labels) on the void plane, centred in the Slot 12 band; an empty world, a voxel body, or a wireframe unrelated to the plane figure fails. World bbox / luma / object-count comparisons are recorded in `reconcile/after/s12.md` and are not repeated here. | `paper-figure.js`; `after/s12.md` L63–78 |

### 1.7 Gate layer

Transparent through s12 (no gate frame in 1264–1408). The slice must not paint a white or black full-frame rectangle in this window. `gate.html` L40–47; `timing.js` L115–118.

## 2. HUD typography and readability — measured conditions

### 2.1 Field layout (film CSS, 1080×1920)

| Field | top | height | font-size | line-height | letter-spacing | colour | Source |
|---|---|---|---|---|---|---|---|
| date | 340 px | 120 px | 96 px | 120 px | 0.08em | paper `#F5F2EC` | `hud.html` L61–67 |
| title | 500 px | 80 px | 64 px | 80 px | 0.06em | paper `#F5F2EC` | `hud.html` L69–75 |
| sub | 628 px | 52 px | 38 px | 52 px | — | smoke `#ACB1BB` | `hud.html` L77–86 |

All fields: `left: 0; width: 1080px; text-align: center`, face `Film Latin`,
`white-space: nowrap` (`hud.html` L20–32). The three slots never move (`frame.md` L72–76;
`hud.js` K6 comment L1).

### 2.2 Phase machine (clear / decode / arrive / focusEnd)

Driven entirely by the instant through `hudAt(t)` → `makeHud(fields)`; one seek path,
`hf-seek` event carries `event.detail.time` (`film/systems/layer.js` L5–11; `hud.js`
L73–110, L178–205).

| Phase | Frames (s12) | What the HUD does | Source |
|---|---|---|---|
| clear | 1264 → 1268 | Old title / old subtitle opacity `1 − step.clear`; clear ramps 0→1 over the 4 frames. | `change.js` L44; `hud.js` L84, L88 |
| decode | from 1272 | New title glyphs enter one per frame; `decoded = frame − decode + 1`; per-glyph opacity over `glyphFor = 2` frames. | `change.js` L47; `hud.js` L85, L156–159; `change.js` L11 |
| arrive | 1280 | Arrival pulse; subtitle starts its 8-frame `subFor` fade under the title; beam impact ring lives 3 frames. | `hud.js` L89; `change.js` L12; `beam.js` L107–118 |
| focusEnd | 1288 | End of the push/pull-focus; `pushFor = focusEnd − arrive = 8` frames. | `change.js` L49; `timing.js` L75 |

### 2.3 Readability thresholds

**Existing repo / audit criteria (use these first):**

- Contrast audit, hyperframes 0.9.94: text is "large" when `fontSize ≥ 24` px, or
  `≥ 19` px with weight ≥ 700; large text needs WCAG ratio **≥ 3.0:1**, normal text
  **≥ 4.5:1** (`contrast-audit.browser.js` L412, L672).
- s12 fields are 96 / 64 / 38 px — all large by that rule → 3.0:1 threshold.
- Computed palette ratios (WCAG relative luminance, sRGB):

| Pair | Ratio | Audit AA (large ≥3.0) | Source |
|---|---|---|---|
| paper `#F5F2EC` / void `#06070B` | 18.02:1 | pass | `tokens.js` L5,L8; computed |
| smoke `#ACB1BB` / void | 9.36:1 | pass | `tokens.js` L5,L9; computed |
| ember `#E8483F` / void | 5.21:1 | pass | `tokens.js` L5,L13; computed; `frame.md` L81 |
| paper / dip `#000000` | 18.79:1 | pass | `frame.md` L86; computed |

**Measured readability conditions on the composed slice:**

1. **Copy match.** Each field's rendered string equals the `timing.js` entry verbatim
   (§0). No missing glyph, no fallback CJK face, no placeholder.
2. **Ink band height.** Date ≥ 65 px, title ≥ 45 px, sub ≥ 28 px at 1080×1920.
   *Self-defined: the repo ships no rendered-glyph-height threshold; these bands are
   anchored on the reference hold frame's measured ink bands (§4) scaled ×2.25 from the
   480 capture.*
3. **Contrast against the actual backdrop.** Sample the field's ink against the pixels
   behind it; paper/smoke on the void must clear the audit ratio above. If a bright world
   shape sits behind a field, the field must still clear 3.0:1 against that local
   backdrop — the film has no HUD scrim (`effects.md` L40; `frame.md` L74–76).
4. **No text/geometry occlusion.** Station labels or figure lines must not cross the HUD
   bands (date y340–460, title y500–580, sub y628–680) in a way that breaks a glyph's
   legibility. The HUD sits at z4 above the world, but overlap that erases a stroke
   still fails readability.
5. **Safe zone.** Fields carry `data-layout-allow-safe-zone`; the audit's safe-zone check
   is opted out for them (`hud.html` L121–126; `layout-audit.browser.js` L130–132).
   Film CSS defines no explicit safe-zone inset margin; the three bands stay in the upper
   frame third the camera framing keeps clear (`frame.md` L74–76).

## 3. Do-not-touch list (film口径 must be carried over, not re-invented)

The slice must reuse the film's own parameters. Changing any of these amounts to
starting another look.

| Item | Fixed by | Do not |
|---|---|---|
| Star density / depth bands / size / alpha | `void.js` L16–21 | Do not raise density to fill the sky, enlarge dots, or add a dotted guide grid |
| Star shades / large-star ratio / bokeh / twinkle | `void.js` L22–36 | Do not retune brightness curves or spark count |
| Head glow radius, gradient stops, additive blend | `beam.html` L52, L70–74, L158, L160 | Do not widen the halo into a bloom, or switch blend to source-over |
| Trail colour / width | `beam.html` L101–102 | Do not recolor the trail to paper or thicken it |
| Palette tokens | `tokens.js` L4–21 | Do not introduce a colour the palette does not name; inks stay `wire`, light `paper`/`core`, red `ember`/`beamPink` |
| Shutter exposure | `tokens.js` L39 `OPEN = 0.43`; `post.js` L11–15 tiers | Do not lengthen the exposure into motion blur, or freeze a one-instant still |
| Black level | void `#06070B` (`tokens.js` L5); reference darkest-pixel mean ≈1.6, hold temporal std 0.29 (`effects.md` L36) | Do not crush to dead `#000`, or lift the floor to grey |
| **Whole-frame grain** | absent by design — `effects.md` L11, L41, L168 | Do not add film grain, noise, or a temporal-noise floor |
| **Vignette** | absent by design — `effects.md` L37 (white frame reads 246 centre, 222–243 corners) | Do not add a corner darkening or radial shade |
| **Whole-frame bloom / grade / chromatic aberration** | absent by design — `effects.md` L11, L168; `post.js` is shutter averaging only (`post.js` L39–123) | Do not add a full-frame bloom pass, colour grade, or CA fringe. Glow belongs to emissive elements only (`effects.md` L54, L150–151) |
| HUD text shadow | None on date/title/sub; `text-shadow` exists only on the note row (`hud.html` L95–103), and s12 has no note | Do not add a white drop-shadow behind the three main fields |

> **Post reality check.** `film/systems/post.js` contains the shutter exposure-averaging
> pass only; there is no bloom, grain, grade, or vignette system anywhere under `film/`
> (grep over `film/` returns no such pass). The "post" track in the roadmap
> (`roadmap.md` L27–30) is built with the layer that wears the effect; there is no
> standalone post stage. Any slice that introduces a full-frame post stack is off the
> film口径, even if it looks "finished".

## 4. Reference side — three phases, observed readings

**Sources (canonical, native 480 × 852 capture):**
`reconcile/ref/ref-1224.png` (arrive), `reconcile/ref/ref-1347.png` (hold),
`reconcile/ref/ref-1401.png` (leave). The `reconcile/cells/s12/ref-12-*.png` copies are
1080×1920 upscaled re-encodes (SHA-256 differs from the canonical files); they were not
used for the crops.

> **Clock note.** The reference frames are the source video's own beats at f1224 / f1347 /
> f1401 on its capture clock; the film s12 window is f1264–1408. The arrive reference
> (f1224) sits before the film window's first frame — it is the transition-in beat, kept
> as the arrive row per `reconcile/after/s12.md` L56. Do not map f1224 onto a film frame.

> **Copy caveat.** The reference video carries its own Chinese HUD
> (`IMO 金牌` / `AI 在国际数学奥林匹克达到金牌水平`). The slice must carry the film
> clock's English copy from `timing.js` (§0). The reference frames are evidence for
> **layout, legibility, starfield and glow visibility** — not for wording.
>
> **Watermark.** Top-left `X-vision bilibili` (y18–42 capture px) is a source-video
> overlay, not film HUD; it is excluded from every HUD band measurement.

### 4.1 Observed HUD per phase (480 × 852 capture px; luma >150 ink mask)

| Phase | Source frame | Date band (y / ink px / mean RGB) | Title band | Subtitle band |
|---|---|---|---|---|
| arrive | `ref-1224.png` | y93–123, 31 px, RGB (203, 200, 201) | y149–170, 22 px, RGB (200, 200, 197) | **none** — subtitle not yet in |
| hold | `ref-1347.png` | y93–120, 28 px, RGB (205, 202, 203) | y144–170, 27 px, RGB (207, 205, 205) | y186–205, 20 px, RGB (177, 169, 174) |
| leave | `ref-1401.png` | y93–121, 29 px, RGB (204, 200, 202) | y146–170, 25 px, RGB (207, 204, 204) | y186–199, 14 px (partial), RGB (177, 168, 174) |

- Date/title ink reads paper-white; subtitle ink reads smoke-grey — matches the film
  token split (`paper` / `smoke`).
- Reference HUD sits higher in the frame than the film CSS bands (film date top 340 /
  title 500 / sub 628 at 1080 width); the reference layout is not the film layout. The
  slice follows the film CSS positions, not the reference's y offsets.
- **HUD evidence exists in all three reference phases** (arrive shows date+title only,
  per the decode/sub-in timing). This is not a "reference has no HUD" slot.

### 4.2 Observed starfield / glow per phase (body below y240 capture px)

| Phase | Lit >60 luma share | Local maxima (>60) | Maxima median luma | Ember-ish px (mean RGB) | Hot-white px (>200 all) |
|---|---|---|---|---|---|
| arrive | 0.36 % | 198 | 85 | 733 · (134, 65, 64) | 0 |
| hold | 2.58 % | 1591 | 136 | 647 · (150, 88, 86) | 230 |
| leave | 5.28 % | 1973 | 154 | 686 · (153, 89, 85) | 367 |

- Arrive is the shatter-rain streak frame: sparse dots, mostly streaks; the low star
  count is that phase's state, not a missing void.
- Hold/leave carry a distributed dot field across the void around the figure; the red
  head glow sits left-mid with a thin trail down the frame.
- Corner floor luma measured 0.47–1.27 across the three frames; peak 250–254. The floor
  stays near black, not crushed (`effects.md` L36).

### 4.3 Crop manifest — `runtime/snapshots/slice-s12-ref/`

All crops are 1:1 pixel-box cuts from the canonical 480×852 PNGs; no resize, no
resample, no retouch. Full-frame files are byte copies of the source PNGs. Pixel identity
between crop and source box was verified programmatically.

| File | Source | Content | Box (capture px, x0,y0,x1,y1) | Crop size | SHA-256 (16) |
|---|---|---|---|---|---|
| `s12-arrive-full.png` | `ref/ref-1224.png` | full frame, byte copy | — | 480×852 | `967697b5d0302dfd` |
| `s12-arrive-hud.png` | `ref/ref-1224.png` | HUD band cut | (0, 60, 480, 310) | 480×250 | `fe59215afe32697b` |
| `s12-hold-full.png` | `ref/ref-1347.png` | full frame, byte copy | — | 480×852 | `f1d9ab9e925370b3` |
| `s12-hold-hud.png` | `ref/ref-1347.png` | HUD band cut | (0, 60, 480, 310) | 480×250 | `5542c74467ce7cdd` |
| `s12-leave-full.png` | `ref/ref-1401.png` | full frame, byte copy | — | 480×852 | `2724f9a9e847305f` |
| `s12-leave-hud.png` | `ref/ref-1401.png` | HUD band cut | (0, 60, 480, 310) | 480×250 | `6317a4f7b7a40a20` |

HUD box in film 1080×1920 coordinates (×2.25): **(0, 135, 1080, 698)**. The box
y60–310 capture covers the reference date/title/sub bands and the film CSS band
(date 340–460, title 500–580, sub 628–680 scaled down); the top 60 px hold the source
watermark, which is excluded.

## 5. Known mount gaps — where a five-layer composition could stall

Recorded from the committed source; this ruler does not fix them. If the synthesis lane
cannot mount five layers, the blocker should be named in one of these terms rather than
papered over:

1. **HUD seek interface.** `hudAt(t)` / `makeHud(fields)` are self-contained and draw
   from the seek instant alone (`hud.js` L73–110, L178–205; `layer.js` L5–11). A
   standalone page must mount the six field hosts and call the same draw path on each
   `hf-seek`; there is no separate per-field seek API. If the HUD shows no copy, check
   that the time reaches `hudAt` and that the date/title/sub hosts exist — not a missing
   "HUD render button".
2. **World device mount.** Committed `world.html`'s device map registers s02–s10 only
   (`world.html` L92–101). The s12 module `film/devices/paper-figure.js` exists, but it is
   not mounted in the committed world yet; station-frame pose triples and the film
   zoom/roll law are the C23 mount debt (`after/s12.md` L161–163). The probe's closed-form
   `path.js` camera is a stand-in, not the film rig.
3. **Camera.** Probe and film both use fov 38 (`probes/s12/index.html` L88;
   `film/systems/camera.js` L21), but the film station-frame mount, aim y and push law
   ×1.13 are owed to the mount batch; a probe-only camera that never resolves to the
   film rig will mis-frame the figure even if layers stack.
4. **Audio.** No audio in this probe or in the slice scope; sound events for punch/hold/
   exit are stage 9's debt (`after/s12.md` L164). Absence of audio is not a picture
   defect for this ruler.

## 6. 这一格像镜头的三条硬线

One of these fails → the slice is still **not a shot**, regardless of how clean the
probe wiring looks. The fix direction after a fail is named per line.

1. **HUD reads as copy, not as missing text.** In the hold frame all three fields are
   present, verbatim to `timing.js`, clear of the audit contrast ratio, inside their ink
   bands, and not broken by geometry. Missing field, wrong wording, sub-28 px subtitle,
   or glyphs crossed out by a line → fails. *Direction if still weak: typography and
   layout* — field spacing, local backdrop contrast, label/figure overlap — not the world
   model.
2. **Five layers are actually stacked, with the void and glow present.** Starfield sits
   behind the figure, the head glow rides the head, the plane figure reads on the void,
   the gate is transparent, and the HUD is on top. A black field with white line work and
   no sky, no glow, no copy is the probe机关, not the shot. *Direction if still weak:
   world / layer assembly* — check each host mounted at its z-index and reading the one
   clock; do not add effects to compensate for a missing layer.
3. **The light and black level follow the film口径.** Floor stays `#06070B`-adjacent,
   inks are palette `wire`/`paper`/`smoke`/`ember`, the 0.43-frame shutter leaves its
   trace on motion, and there is no added grain, vignette, full-frame bloom, or grade.
   A slice that reaches for a generic "cinematic" post to look finished fails this line.
   *Direction if still weak: material and colour* — ink weight/opacity, station label
   clarity, palette discipline.

If the five-layer slice passes these three and still reads cheap, the problem is no
longer the missing layers: it is the **world arrangement, materials, or composition** —
figure spread and station placement, ink density and label legibility, subject scale and
negative space in the frame. That is where the next round goes; another probe layer must
not be handed in as a sample.
