# The continent rework contract (v2) — the same island, grown five times

> Translated from the Chinese original on 2026-12-07; measurements, paths and commands are unchanged.

The owner rejected v1 on five counts: **the style was lost, the outside read as sea, the outline was a disc, the plates looked like a jigsaw, and it was neither MC-classic nor the original island.**
This contract is the single definition for the rework. **Materials and palette come from the original island only; nothing new is invented.**

## 0 Prohibitions
- Beyond the edge is **void / air**. No sea ring, no coastal water surface, no sea-sky haze, no "blue water" bed, no reading of "this continent floats in the sea".
- No disc outline. No ten equal soft-disc plates. No flat-colour top faces.
- Do not change s15's film clock (43.733 s / 160 f).

## 1 The original island's material (read-only reference, do not modify)
| Source | What to take |
|---|---|
| `film/devices/island-view.js` L19-72 | `S=16` tile pixels, `CELL=32`, the 15 `TILES`, `FACE_TILES` (material → [top, side, bottom]), the 15 `BASE` colours |
| `film/devices/island-view.js` L73-160 | how `rnd/clump/tilePixels/paintAtlas` paint: `c4/c8` two-layer clump, `fine` grain, `speck` flecks, grass_side's grass fringe, stone's 4-px dashes, banded rock's horizontal bands |
| `film/devices/island-model.js` L251-307 | `trunk()` (a one-column trunk), `crown()` (laid out by layer radius, corners always cut, `r===1` kept whole, otherwise cut when `hash<0.5`), `TREE`'s three outlines and `density/limit` |
| `film/devices/one-world.js` L67-76 | s15's three-stop `SKY`: day stops at `#5E8AC6 / #84A6D0 / #A6BEDC` (f1762); the slate/near-black at the end belongs after s18 and is not used here |

The original island's `MATERIALS` order (new ids must continue after it): grass, dirt, stone, sand, water, oak_log, oak_leaves, birch_log, birch_leaves, spruce_log, spruce_leaves, snow, chalk, shale.

## 2 Scale (unchanged)
`R=150 blocks = 75u`, `BLOCK=0.5`, `N=301`. Target 90–110k surface blocks, 3.0–3.6k trees, FPV 9.0 s / 460–490 blocks / average 20–28 u/s.
Land thickness (top face to skirt bottom): **32–64 blocks**; debris continues down to −85.

## 3 Material table (ids frozen; the two sides must agree)
| id | Name | top | side | bottom | Base colour (from the original island or MC-classic) |
|---:|---|---|---|---|---|
| 0 | grass | grass_top | grass_side | dirt | #7CC84A |
| 1 | dirt | dirt | dirt | dirt | #8A6242 |
| 2 | stone | stone | stone | stone | #8A8A8A |
| 3 | sand | sand | sand | sand | #DED6A3 |
| 4 | red_sand | red_sand | red_sand | red_sand | #BE7A50 |
| 5 | terracotta | terracotta | terracotta | terracotta | #9A5533 |
| 6 | podzol | podzol_top | podzol_side | dirt | #6B4A2F |
| 7 | mud | mud | mud | mud | #4B4B33 |
| 8 | gravel | gravel | gravel | gravel | #9A9488 |
| 9 | snow | snow | snow_side | stone | #F3F6F6 |
| 10 | ice | ice | ice | ice | #BFDCEA |
| 11 | chalk | chalk | chalk | chalk | #E4E1DA |
| 12 | shale | shale | shale | shale | #4F5A66 |
| 13 | basalt | basalt | basalt | basalt | #3A3F47 |
| 14 | oak_log | oak_log | log_top | oak_log | #6B5334 |
| 15 | oak_leaves | oak_leaves | oak_leaves | oak_leaves | #4C8A2A |
| 16 | birch_log | birch_log | log_top | birch_log | #D9D6CE |
| 17 | birch_leaves | birch_leaves | birch_leaves | birch_leaves | #8DB356 |
| 18 | spruce_log | spruce_log | log_top | spruce_log | #4A3118 |
| 19 | spruce_leaves | spruce_leaves | spruce_leaves | spruce_leaves | #2F5A2C |
| 20 | water | — | — | — | #4E7FA8 (inland ponds only, a separate pass) |

## 4 Tile table (32 cells 8×4, 32 px per cell, 16 px picture + margin repeat)
`grass_top, grass_side, dirt, stone, sand, red_sand, terracotta, podzol_top, podzol_side, mud, gravel, snow, snow_side, ice, chalk, shale, basalt, oak_log, log_top, oak_leaves, birch_log, birch_leaves, spruce_log, spruce_leaves, tuft, flower_y, flower_w, flower_v, reed, water_tex, gravel_dark, terracotta_dark, snow_flecked`
- The first twenty copy the original island's `tilePixels` branches (`grass_top/grass_side/dirt/stone/sand/snow/oak_log/log_top/oak_leaves/birch_log/birch_leaves/spruce_log/spruce_leaves/chalk/shale` must match colour for colour: the same `c4/c8/fine/speck` weights and `BASE`).
- New tiles extend the same clump language: `red_sand` = BE7A50 with fine sand flecks; `terracotta` = 9A5533 with 3–4-px horizontal bands (bedding); `podzol_top` = 6B4A2F with 20% orange flecks (#B9714A); `podzol_side` = a 4-px podzol top over dirt; `mud` = 4B4B33 with dark-green flecks; `gravel` = 9A9488 with 6-px dark gravel; `ice` = BFDCEA with 2-px white cracks; `basalt` = 3A3F47 with vertical fine lines; `snow_side` = a 5-px snow top over stone.
- **Sprite tiles carry alpha**: `tuft / flower_y / flower_w / flower_v / reed` are fully transparent in the background, the body being pixel pieces inside 16×16 (tuft: 3–5 one-px blades, gathered at the root, spread at the tip, greens at grass_top's dark 0.8 and light 1.1; flowers: a 1-px stem plus a 3×3 or 4×4 head, yellow #E8C24E / white #F2EEDF / violet #A18BC9). These tiles use a separate `alphaTest` material, not per-face cube mapping.

## 5 field data contract (produced by LAND, consumed by ART/VIEW)
```js
buildWorld({R, seed}) => {
  scale: { R, N, BLOCK, ... },
  heights: Int16Array(N*N),      // top-face height, blocks
  mats:    Uint8Array(N*N),      // id from the table above, surface only
  biomes:  Uint8Array(N*N),      // 0..7
  inside:  Uint8Array(N*N),      // 1 = continent interior, 0 = void
  depth:   Int16Array(N*N),      // skirt depth for this column (top face to skirt bottom; 0 = none)
  rimAt(deg) => number,          // land radius at that bearing, blocks
  at(x,z), heightAt(x,z), matAt(x,z), biomeAt(x,z),
  trees: Float64Array,           // five per tree: [x, z, top-face h, kind 0 oak/1 birch/2 spruce, height 8..11]
  ponds: [{cx, cz, r, level}],   // ≤ 3, r 5–9 blocks, all inland
  landmarks: [{name, x, z, kind}],
  caveSites: [{x, z, axis, depth}],  // 2–3, for decor to dig
  stats: { columns, inside, surfaceBlocks, trees, peak, byBiome },
}
```

## 6 Form (not round)
`rim(θ) = R * (0.60 + 0.40 * shape(θ))`, `shape` = three main headlands (25–40° wide, 0.28–0.40 R proud) + 2–3 bays (0.18–0.30 R recessed) + a triple-frequency domain warp (`noise(θ*k*2.3 + 1.7)` perturbation, amplitude ≥ 0.12 rad).
- Hardness: outside each headland a cliff (height dropping to 1–3 blocks within 6–10 blocks); bays are gentle beaches; at least one upright cliff >40 blocks.
- Peninsula: a 60–90-block-long, 20–30-wide land bridge, 8 blocks at its narrowest, ending in a 25-block isolated peak.
- Interior: two main peaks (76 / 68 blocks) + a 40-block ridge; the ridge's bearing is not parallel to the outline.

## 7 Biomes (seven regions, by climate field, not by soft discs)
`temp = f(z)` (warm south, cold north, ±0.18 noise), `humid = noise(0.02) + distance-to-water falloff`, `alt = heights`.
```
alt > 52               → SNOW (the 76 peak)
alt 40..52 & temp<0.5  → GLACIER
temp<0.30              → TAIGA(spruce)
temp 0.30..0.62        → WOOD(oak+birch mixed)
temp>0.72 & humid<0.35 → DUNE(sand dunes)
temp>0.72 & humid>0.35 → BADLANDS(red-rock mesa + terracotta bedding)
humid>0.72 & alt<12    → BOG(mire + mangrove)
otherwise              → MEADOW(meadow / flower fields)
```
- Boundaries warped by `warp(±6 blocks)` noise, with a 4–6-block **material transition band** (the two regions' representative materials alternating by noise threshold; no hard edge).
- Region width: any biome at least **60 blocks** continuous on the 301 grid (a ridge with different biomes on its two sides is allowed).
- ≤3 small enclaves (≤14 blocks) allowed.

## 8 Trees and grass
- `crown()` copies island-model: `layers` as `[dy, r]`, laying `2r+1` blocks, `r===1` kept whole; otherwise at corner positions `|dx|==|dz|==r`, cut when `hash<0.5`. Three outlines as the original island:
  oak `t=4` `[-2,2],[-1,2],[0,1],[1,1]`; birch `t=5` `[-2,1],[-1,2],[0,1],[1,1]`; spruce `t=7` `[-4,2],[-3,1],[-2,2],[-1,1],[0,1],[1,0]`.
- Trunk one column, tree height 8–11 blocks; a crown skips a neighbouring column that is taller (`has()` semantics).
- Grass/flowers/reeds use sprite tiles' crossed two-sided quads (2 quads), **not flat colour triangles**; one or two per plant, low, not touching the top.

## 9 The skirt (broken rock bedding + hanging roots/debris)
- Each interior column hangs by `depth`: `depth = base(d) + 22*noise`, `d` = distance to the nearest edge; the outermost 6–10 blocks get only a 2–8-block thin eave, deepening inward to 40–64.
- Hanging blocks switch `stone → shale → basalt` with depth (bedding), and **break every 3–5 columns** (`gaps`: columns with noise <0.42 render none), forming broken column curtains, not a continuous cone.
- Hangings: 3% of columns with `depth>26` grow 8–20-block `oak_log` roots (with one layer of `podzol`), pointing down, one block thinner at the tip; outside the skirt, 8–20 blocks out, 40–80 debris blocks of 1–3 blocks (`stone/shale`), in slowly sagging layers.
- No 14-ring equidistant stepped cone (v1's "cake edge").

## 10 View
- Sky: a vertical gradient `top #5E8AC6 / mid #84A6D0 / bot #A6BEDC`, no fog, no veil, no haze ring, no water ring.
- Light: baked sun + sky ambient (linear light); dark edges kept between faces; atlas `NearestFilter` near + mipmap far.
- Camera definition (two 960×540 previews):
  - **hero 3/4**: azimuth 210–225°, elevation so that **the underside and the irregular skyline are both readable** (camera y ≈ island bottom +0.25× thickness, eye near the cliff face's midline, fov 34–38); sky occupies the upper half, cliff + skirt the lower two-thirds, **the skirt's bottom edge must not be cropped**.
  - **top-down**: straight down, north up, disc 92–96% of the frame; layout only, **not the delivery image**.
  - No horizontal "sea level" line anywhere in the background.

## 11 Acceptance
1. 960×540: one hero 3/4 + one top-down → to the MainAgent.
2. Once passed, one 3840×2160 hero 3/4 (top-down optional, not the main image) → to Feishu.
3. No region of the image may read as "sea / water ring / horizon"; the outline must not read as a circle; biomes must not read as equal plates.
