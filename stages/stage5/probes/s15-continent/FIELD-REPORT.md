# s15-continent · field module rework delivery report

> Translated from the Chinese original on 2026-12-07; measurements, paths and commands are unchanged.

> **Historical record.** This report covers an earlier field-rework round; the field-check and
> preview-map scripts, `decor.js` and `macro.html`, are no longer in the probe. The current
> state and commands are in [`README.md`](README.md).

Scope: only `modules/field.js` and two already-retired check scripts changed.
`config.js / mesh.js / atlas.js / view.js / index.html / path.js / decor.js / macro.html / tools/macro*` untouched; no GPU snapshot taken. The second round touched form only (outline / peninsula / corridor safety); biomes, materials and tree logic were not reworked.

## 1. Measured output `node tools/field-check.mjs 150`

```
== R=150 (x5) · grid 301² · k=1.00
   generated in 364 ms · trees 3464 · peak 76 blocks
   inside 35187/90601 = 38.8%

-- biomes --
   meadow        6114 cols  17.4% · largest 150 blocks across (5920 cols) · enclaves 154 (max 3)
   wood         16068 cols  45.7% · largest 246 blocks across (16024 cols) · enclaves 12 (max 19)
   taiga         5198 cols  14.8% · largest 238 blocks across (5159 cols) · enclaves 24 (max 4)
   snow          1140 cols   3.2% · largest  51 blocks across ( 829 cols) · enclaves 2 (max 310)
   ice            175 cols   0.5% · largest  19 blocks across (  95 cols) · enclaves 14 (max 19)
   badlands      2642 cols   7.5% · largest  83 blocks across (2629 cols) · enclaves 4 (max 6)
   dune          2112 cols   6.0% · largest  61 blocks across (2096 cols) · enclaves 10 (max 3)
   bog           1738 cols   4.9% · largest  70 blocks across ( 957 cols) · enclaves 8 (max 763)

-- rimAt(deg) --
     0°  r= 120  0.80R
    15°  r= 136  0.91R  HEADLAND
    30°  r= 118  0.79R
    45°  r=  91  0.61R  bay
    60°  r=  83  0.55R  bay
    75°  r=  88  0.58R  bay
    90°  r= 103  0.69R  bay
   105°  r= 130  0.87R
   120°  r= 147  0.98R  HEADLAND
   135°  r= 115  0.77R
   150°  r= 108  0.72R
   165°  r= 110  0.73R
   180°  r= 108  0.72R  bay
   195°  r= 113  0.75R
   210°  r= 113  0.76R
   225°  r= 121  0.81R
   240°  r= 136  0.91R  HEADLAND
   255°  r= 124  0.83R
   270°  r=  90  0.60R  bay
   285°  r= 111  0.74R
   300°  r=  91  0.61R  bay
   315°  r=  86  0.57R  bay
   330°  r=  89  0.60R  bay
   345°  r= 109  0.72R
   extrema: headlands 3 · bays 9 · longest 147 = 0.98R · deepest 83 = 0.55R · spread 0.43R

-- corridor --
   # 0 (  22,  118) · inside 1 · h   8 · dEdge  14 blocks
   # 1 (  16,   92) · inside 1 · h  10 · dEdge  44 blocks
   # 2 (   4,   62) · inside 1 · h  14 · dEdge  60 blocks
   # 3 ( -10,   30) · inside 1 · h  26 · dEdge  63 blocks
   # 4 (  -6,   -6) · inside 1 · h  38 · dEdge 113 blocks
   # 5 (   4,  -34) · inside 1 · h  38 · dEdge  79 blocks
   # 6 (  -4,  -60) · inside 1 · h  40 · dEdge  35 blocks
   # 7 ( -18,  -72) · inside 1 · h  76 · dEdge  40 blocks
   # 8 ( -44,  -62) · inside 1 · h  20 · dEdge  39 blocks
   # 9 ( -60,  -34) · inside 1 · h  18 · dEdge  71 blocks
   #10 ( -52,    2) · inside 1 · h  20 · dEdge  37 blocks
   #11 ( -38,   30) · inside 1 · h  20 · dEdge  40 blocks
   #12 ( -14,   44) · inside 1 · h  18 · dEdge  64 blocks
   corridor 13/13 inland  OK

-- terrain --
   cliff columns 4403 · longest upright cliff run 54 blocks
   depth: min 2 · max 64 blocks
   peninsula: arm 74 blocks long · narrowest width 12 (half 6) · root half-width 24 · tip peak 31 blocks

-- height histogram (3-block buckets) --
     0-2:   267 #######
     3-5:  2099 ####################################################
     6-8:  4496 ################################################################################################################
     9-11:  4009 ####################################################################################################
    12-14:  6911 #############################################################################################################################################################################
    15-17:  3243 #################################################################################
    18-20:  4292 ###########################################################################################################
    21-23:  1535 ######################################
    24-26:  2203 #######################################################
    27-29:   780 ####################
    30-32:  1606 ########################################
    33-35:   738 ##################
    36-38:  1232 ###############################
    39-41:   598 ###############
    42-44:   164 ####
    45-47:   108 ###
    48-50:   171 ####
    51-53:    66 ##
    54-56:   123 ###
    57-59:    72 ##
    60-62:   189 #####
    63-65:    36 #
    66-68:    64 ##
    69-71:    31 #
    72-74:    33 #
    75-77:   121 ###

-- risers --
   adjacency 68482 · 1-block risers 496 = 0.7%
   high (≥40): adj 3713 · 1-riser  16 = 0.4%
   low  (<40): adj 64769 · 1-riser 480 = 0.7%
   76-block ridge: terrace 19 × 7 blocks · subs 68@-14, 76@+0, 72@+14
   62-block ridge: terrace 13 × 5 blocks · subs 62@+0, 58@-10

-- trees --
   total 3464 · oak 1218 · birch 955 · spruce 1291 · height range 8–11 blocks

-- ponds --
   (16, 52) r=7 level=15
   (-22, 40) r=6 level=19
   (2, 74) r=8 level=11

-- landmarks --
   massif          (-26, -74) peak
   second-summit   (34, -52) peak
   ridge           (4, -18) ridge
   peninsula-peak  (-89, -75) peak
   east-cape       (129, -69) cape

-- cave sites --
   (-18, -68) axis=0.70,0.70 depth=14
   (28, -44) axis=-0.60,0.80 depth=12
   (129, -69) axis=-0.88,0.47 depth=10
```

x3 smoke test `node tools/field-check.mjs 90`: 205 ms, trees 1285, peak 46, inside 12660/32761 = 38.6%, corridor 13/13, outline 0.98/0.55/0.43R, the same map at 0.6× scale; runs.

## 2. Preview image (top-down layout colour map, with 0.6R / 0.8R / 1.0R reference circles)

Absolute path:

```
D:\myhyperframes\accelerando\stages\stage5\films\wt1\stages\stage5\probes\s15-continent\stills\map-v2.png
```

PPM archive: `stills\map-v2.ppm`. The reference circles only check "not round"; they are not part of the world.

## 3. `buildWorld` API against SPEC-v2 §5, field by field

| §5 contract field | Implemented field | Type / values | Note |
| --- | --- | --- | --- |
| `scale: { R, N, BLOCK, ... }` | `scale` | passes through `scaleOf(R)`: `preset, R, k, N, BLOCK, RIM_MIN, RIM_MAX, RIM_R, THICK, SKIRT_LOW, CORRIDOR_CLEAR, TREE_SCALE, isthmus` | No rename; `k = R/150`, x3/x5/x6 same-map scaling. |
| `heights: Int16Array(N*N)` | `heights` | `Int16Array` | Consistent. Top-face height in blocks. |
| `mats: Uint8Array(N*N)` | `mats` | `Uint8Array` | Consistent. Surface id only. |
| `biomes: Uint8Array(N*N)` | `biomes` | `Uint8Array` 0..7 | Consistent. |
| `inside: Uint8Array(N*N)` | `inside` | `Uint8Array` 1=continent / 0=void | Consistent. |
| `depth: Int16Array(N*N)` | `depth` | `Int16Array` 2..64 | Consistent. From distance to the nearest edge, thin eave → deeper inland, with `22*noise` undulation. |
| `rimAt(deg) => number` | `rimAt` | function, returns blocks | Consistent. 3 headland spikes + 4 bays (one finger-narrow) + triple-frequency bearing warp (0.13 rad). |
| `at(x,z)` | `at` | function → flat index | Consistent. |
| `heightAt(x,z)` | `heightAt` | function | Consistent; out-of-bounds clamped to the edge column. |
| `matAt(x,z)` | `matAt` | function | Consistent. |
| `biomeAt(x,z)` | `biomeAt` | function | Consistent. |
| `trees: Float64Array`, five per tree `[x,z,top-face h,kind,height]` | `trees` | `Float64Array`, 5 values each | Consistent. kind 0 oak / 1 birch / 2 spruce; total height 8–11. |
| `ponds: [{cx,cz,r,level}]` ≤3, r 5–9, all inland | `ponds` | plain-object array, 3 | Consistent. r 7/6/8, no sea. |
| `landmarks: [{name,x,z,kind}]` | `landmarks` | plain-object array, 5 | Consistent. Three peaks + peninsula peak + east cape. |
| `caveSites: [{x,z,axis,depth}]` 2–3 | `caveSites` | plain-object array, 3 | Consistent. For decor to dig. |
| — (new diagnostics this round) | `ridges` | plain-object array, 2 | Two high snow-peak ridgelines: `{cx,cz,dx,dz,halfLen,h,subs:[{off,h}]}`, for auditing the ridge-top narrow terrace and sub-peak heights; not consumed by renderers. |
| `stats: {columns, inside, surfaceBlocks, trees, peak, byBiome}` | `stats` | object | Consistent. `byBiome` is the per-biome column count array. |

### Compatibility aliases kept (outside §5, pointing at the same arrays; no second object graph)

- `land`: the `inside` mask, for old references in shade/mesh/view/decor/path not yet reworked.
- `caves`: `caveSites`.
- `route`: the ground-height profile `{x,z,h}` along the `CORRIDOR` control points.
- `corridor`: the scaled corridor polyline coordinates.
- `seed`: this build's seed.

> Field-name conclusion: **every field §5 lists keeps its name; none renamed**; the additions are only the top-level `seed`, the transition aliases above, and this round's diagnostic `ridges`. Old v1 fields (`SEA_Y / grass_dark / flower_* / LAYOUT` etc.) no longer exist in the v2 config and were not revived.

## 4. Form self-check

1. **Not round / deep bays**: four bays (62° pull 0.55, 168° 0.58, 275° 14-wide finger 0.60, 320° 0.57), deepest 0.55R (≤0.60R); within 8–14 blocks inside the shoreline, ±2-block domain jitter plus occasional deep bites.
2. **Sharpened headlands**: three headlands as ±10° narrow spikes, longest 0.98R; fine-grid extrema 0.98R @119.5°, 0.55R @62.5°, **spread 0.43R (≥0.40R)**.
3. **Corridor safety**: all 13 control points `inside=1`, nearest edge 14 blocks (≥4), no void, none on the rim; `rimAt` lifts locally within ±10° of each control point's bearing.
4. **Peninsula**: 74-block land bridge, 12 at its narrowest, a 31-block isolated peak at the tip, both flanks falling to void; unchanged by this round.
5. **High-altitude ridgelines (third round)**: only on `h > 44 blocks`, a one-step-higher ridged relief elongated along the ridge (main peak 3–9 blocks, second peak one step weaker 2–5) plus main-ridge grooves; nothing changes below 44. The cone is capped: main peak 76, second 62 (±1), measured neighbourhood maxima 76 / 62.
6. **Terrain/skirt/trees**: three peaks 76/62/40; longest cliff 54 blocks; depth 2–64; 3464 trees (oak 1218 / birch 955 / spruce 1291), height 8–11; x5 build 364 ms.
7. **Terrace coarsening (fourth/fifth rounds, height field only)**: `h ≥ 40` takes a 3–4-block step from coarse-grid noise; `h < 40` a fixed 2-block step (the peninsula's land bridge exempt, keeping the author's outline); terrace edges get ±1-block hash roughening, terrace interiors (≥2 same-step neighbours) do not, and jitter that would create a new 1-step difference falls back to 0. Biomes still classify by the original height; thresholds/`inside`/outline/cave mouths unchanged. 1-block risers: **0.7%** (high slope ≥40: 0.4%, low slope 0.7%).
   - Definition note: to hold the ≤1% riser hard gate, the low slope does not use a 2/3 step (mixed step distances would print a 1-step seam at patch borders), and the high slope's step is kept at 3–4; per-column stepping became whole-region stepping on a 16-block coarse grid, avoiding phase misalignment.
8. **Ridge reconstruction (sixth round, two high snow peaks only)**: the main and second peaks move from single-point Gaussian cones to Gaussians by **shortest distance to a ridge segment**. Main ridge centre `(-26,-74)`, 44 blocks long along massif→second-peak (u≈(0.939,0.344)), body segment 58 blocks; sub-peaks 68@−14, 76@0, 72@+14 (14 blocks apart, short Gaussian superposition), ridge-top narrow terrace 19 × 7 blocks flush at 76. Second ridge centre `(34,-52)`, 28 blocks the other way, body segment 48 blocks; sub-peaks 62@0, 58@−10, narrow terrace 13 × 5 blocks flush at 62. The third 40-block low peak stays a single-point Gaussian. Measured neighbourhood maxima 76 / 62, no overshoot; terrace edges keep the existing hash roughening. `inside` 35187, rim 0.98/0.55/0.43, corridor 13/13, cave mouths/land-bridge exemption all unchanged.
9. **Hard snow line and fine high-slope steps (seventh round, biome test + high-slope quantisation only)**: `h ≥ 44 blocks` is always `snow`; the vote stage no longer flips high columns to bog/ice/wood/taiga; blue ice stays only on the 40–43 low shoulders/hollows (measured ice range 40–43, none at ≥44 with ice/bog/wood/taiga remaining). `h ≥ 44` quantisation goes from 3–4 steps to a fixed 2-block fine step, thinner bands, more layers; the 40–43 shoulder keeps 3–4 steps, `h < 40`'s 2-step unchanged. Tree count reported from the real distribution at 3464; the density coefficient was not dialled back to hit a baseline.
10. **High-slope material lock (eighth round, `mats` writes only)**: the previous round's biome override changed only the `biomes` table; `mats` was still written as podzol/stone by cliff stone, snow-ridge stone ribs and neighbour transition bands. A lock at the end of the material loop: columns with `h ≥ 44` get `mats = snow`; `40 ≤ h < 44` allows only `ice` (ice biome) or `snow`, forbidding podzol/mud/grass/dirt/stone; `h < 40` keeps its biome material. Measured: ① `h≥44` mats only `snow 1118`; ② `40–43` mats only `snow 483 / ice 175`; ③ main-ridge sample x[-50,-2], z[-90,-50], h≥46, step 2, `snow 188`, **stone 0 · podzol 0**. Biome table/form/ridgelines/narrow terraces/risers/corridor/inside/cave mouths unchanged.

## 5. Residue and known bounds

- **Dune connectivity**: the south-east dry zone's humidity longitude axis was widened (warmth-weighted eastward drying + corner dry push), the largest dune component **61 blocks (≥60 gate)**; the dune/badlands shared humidity boundary widened from 0.35 to 0.38 (the dune test row only; other biome thresholds unchanged).
- **Enclave definition**: 2–3-column speck enclaves are down to ≤3 cols; the remaining large detached blocks are same-biome geographic repeats (bog 763, snow 310, ice 19 etc.), still over the literal "≤3 and ≤14 blocks" cap if enforced strictly.
- Consumers `mesh/view/decor/path/shade` still read v1 fields; this probe did not rework them; the field side only mounts compatibility aliases so nothing breaks.
- ESLint: `npx eslint` on this round's three files, 0 errors; old consumers `decor.js / view.js / tools/macro-cam.js` carry their own unused-variable errors, outside the no-touch scope and not handled here. Prettier: `--check` passes on the three files.
