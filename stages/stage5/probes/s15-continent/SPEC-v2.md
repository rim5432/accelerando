# 大陆返工契约（v2）— 同一个岛长大 5 倍

用户否掉 v1 的五条：**风格丢了、把外面读成海、轮廓是圆盘、板块像拼图、不是 MC 经典也不是原岛**。
本契约是返工的唯一口径。**素材与色系一律来自原岛，不许新造。**

## 0 禁则
- 边缘之外是 **void / 空气**。禁止海环、海岸水面、海天 haze、"蓝水"底、任何"这个大陆泡在海里"的读法。
- 禁止圆盘轮廓。禁止 10 个等分软盘拼图。禁止 flat color 顶面。
- 不许改 s15 正片时钟（43.733s / 160f）。

## 1 原岛素材（只读参考，不许改）
| 来源 | 取什么 |
|---|---|
| `film/devices/island-view.js` L19-72 | `S=16` tile 像素、`CELL=32`、`TILES` 15 项、`FACE_TILES`（材料→[top,side,bottom]）、`BASE` 15 个基色 |
| `film/devices/island-view.js` L73-160 | `rnd/clump/tilePixels/paintAtlas` 的涂法：`c4/c8` 双层 clump、`fine` 细噪、`speck` 斑点、grass_side 的草檐、stone 的 4px 短划、banded rock 的横纹 |
| `film/devices/island-model.js` L251-307 | `trunk()`（树干 1 列）、`crown()`（按层半径铺、角必剔、`r===1` 全留、否则 `hash<0.5` 剔）、`TREE` 三种轮廓与 `density/limit` |
| `film/devices/one-world.js` L67-76 | s15 的 `SKY` 三段：day 停 `#5E8AC6 / #84A6D0 / #A6BEDC`（f1762），末尾 slate/near-black 用于 s18 之后，本节不用 |

原岛 `MATERIALS` 顺序（id 必须接着它往后排）：grass, dirt, stone, sand, water, oak_log, oak_leaves, birch_log, birch_leaves, spruce_log, spruce_leaves, snow, chalk, shale。

## 2 尺度（不动）
`R=150 blocks = 75u`，`BLOCK=0.5`，`N=301`。表面方块目标 9–11 万，树 3.0–3.6k，FPV 9.0s / 460–490 blocks / 均速 20–28 u/s。
陆地厚度（顶面到裙摆底）：**32–64 blocks**，碎块再往下到 -85。

## 3 材质表（id 冻结，A/B 两侧必须一致）
| id | 名称 | top | side | bottom | 基色（取自原岛或 MC 经典） |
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
| 20 | water | — | — | — | #4E7FA8（只用于内陆小塘，独立 pass） |

## 4 tile 表（32 格 8×4，32px 一格，16px 画面 + 边距复写）
`grass_top, grass_side, dirt, stone, sand, red_sand, terracotta, podzol_top, podzol_side, mud, gravel, snow, snow_side, ice, chalk, shale, basalt, oak_log, log_top, oak_leaves, birch_log, birch_leaves, spruce_log, spruce_leaves, tuft, flower_y, flower_w, flower_v, reed, water_tex, gravel_dark, terracotta_dark, snow_flecked`
- 前 20 个照抄原岛 `tilePixels` 的对应分支（`grass_top/grass_side/dirt/stone/sand/snow/oak_log/log_top/oak_leaves/birch_log/birch_leaves/spruce_log/spruce_leaves/chalk/shale` 必须逐色一致：同样的 `c4/c8/fine/speck` 权重与 `BASE`）。
- 新增 tile 用同一套 clump 语言补：`red_sand`=BE7A50 加细砂点；`terracotta`=9A5533 加 3-4px 高横向色带（层理）；`podzol_top`=6B4A2F 上撒 20% 橙斑（#B9714A）；`podzol_side`=顶层 4px podzol 色、下面 dirt；`mud`=4B4B33 加深绿斑点；`gravel`=9A9488 撒 6px 深砾；`ice`=BFDCEA 加 2px 白色裂纹；`basalt`=3A3F47 竖向细纹；`snow_side`=顶 5px snow、下 stone。
- **sprite tile 带 alpha**：`tuft / flower_y / flower_w / flower_v / reed` 背景全透明，主体是 16×16 内的像素片（tuft：3-5 根 1px 草叶，根部聚、梢头散，绿色取 grass_top 的暗 0.8 与亮 1.1 两档；花：1px 茎 + 3×3 或 4×4 花头，黄 #E8C24E / 白 #F2EEDF / 紫 #A18BC9）。这些 tile 用 `alphaTest` 的独立材质，不做 per-face 立方体贴图。

## 5 field 数据契约（LAND 侧产出，ART/VIEW 侧消费）
```js
buildWorld({R, seed}) => {
  scale: { R, N, BLOCK, ... },
  heights: Int16Array(N*N),      // 顶面高度，blocks
  mats:    Uint8Array(N*N),      // 上表 id，只填地表
  biomes:  Uint8Array(N*N),      // 0..7
  inside:  Uint8Array(N*N),      // 1 = 大陆内部，0 = void
  depth:   Int16Array(N*N),      // 该列裙摆深度（顶面到裙摆底，0 = 无）
  rimAt(deg) => number,          // 该角度的陆地半径，blocks
  at(x,z), heightAt(x,z), matAt(x,z), biomeAt(x,z),
  trees: Float64Array,           // 每组 5：[x, z, 顶面 h, kind 0 oak/1 birch/2 spruce, height 8..11]
  ponds: [{cx, cz, r, level}],   // ≤ 3 个，r 5–9 blocks，全在内陆
  landmarks: [{name, x, z, kind}],
  caveSites: [{x, z, axis, depth}],  // 2–3 个，供 decor 挖
  stats: { columns, inside, surfaceBlocks, trees, peak, byBiome },
}
```

## 6 形态（不圆）
`rim(θ) = R * (0.60 + 0.40 * shape(θ))`，`shape` = 3 个主岬角（宽 25–40°，凸出 0.28–0.40 R）+ 2–3 个海湾（凹进 0.18–0.30 R）+ 三倍频 domain-warp（`noise(θ*k*2.3 + 1.7)` 扰动，幅度 ≥ 0.12 rad）。
- 硬度：岬角外侧是断崖（高度在 6–10 blocks 内跌到 1–3 blocks），海湾是缓沙滩；至少 1 处 >40 blocks 的直立断崖。
- 半岛：一条 60–90 blocks 长、20–30 宽、最窄 8 blocks 的陆桥，末端一块 25 blocks 高的孤峰。
- 内部：2 座主峰（76 / 68 blocks）+ 1 条 40 blocks 高的山脊，山脊走向与轮廓不平行。

## 7 群系（7 个大区，靠气候场，不靠软盘）
`temp = f(z)`（南暖北冷，加 ±0.18 噪声）、`humid = noise(0.02)+距水体衰减`、`alt = heights`。
```
alt > 52               → SNOW（76 峰顶）
alt 40..52 & temp<0.5  → GLACIER
temp<0.30              → TAIGA（云杉）
temp 0.30..0.62        → WOOD（橡+桦混交）
temp>0.72 & humid<0.35 → DUNE（沙丘）
temp>0.72 & humid>0.35 → BADLANDS（红岩台地+terracotta 层）
humid>0.72 & alt<12    → BOG（泥沼+红树）
其余                    → MEADOW（草甸/花田）
```
- 边界用 `warp(±6 blocks)` 的噪声扭曲，并在 4–6 blocks 内做 **材质过渡带**（两个群的代表材质按噪声阈值交替，不许硬边）。
- 大区宽度：任一群系在 301 网格上至少 **60 blocks** 连贯（山脊两侧分属不同群系是允许的）。
- 允许 ≤3 个小飞地（≤14 blocks）。

## 8 树与草
- `crown()` 照抄 island-model：`layers` 为 `[dy, r]`，铺 `2r+1` 方块，`r===1` 全留；否则角位 `|dx|==|dz|==r` 时 `hash<0.5` 剔。三种轮廓与原岛一致：
  oak `t=4` `[-2,2],[-1,2],[0,1],[1,1]`；birch `t=5` `[-2,1],[-1,2],[0,1],[1,1]`；spruce `t=7` `[-4,2],[-3,1],[-2,2],[-1,1],[0,1],[1,0]`。
- 树干 1 列，树高 8–11 blocks；树冠铺到相邻列更高的列就跳过（`has()` 语义）。
- 草/花/芦苇用 sprite tile 的十字双面片（2 quad），**不是纯色三角**；每株 1–2 片，偏下不接顶。

## 9 裙摆（断裂岩层 + 悬垂根/碎块）
- 每个内部列按 `depth` 下挂：`depth = base(d) + 22*noise`，`d` = 该列到最近边缘的距离；最外层 6–10 blocks 只有 2–8 blocks 的薄檐，往里逐渐加深到 40–64。
- 挂块用 `stone → shale → basalt` 随深度换材质（层理），并且 **按 3–5 列一组断开**（`gaps`：噪声 <0.42 的列不出块），形成断裂的柱帘，不是连续锥面。
- 悬垂物：`depth>26` 的列里 3% 长出 8–20 blocks 的 `oak_log` 根须（带 1 层 `podzol`），根须朝下、末端 1 方块更细；另在裙摆外 8–20 blocks 悬 40–80 块 1–3 方块大小的碎块（`stone/shale`），带缓慢下垂的层次。
- 禁止 14 环等距阶梯锥（v1 的"蛋糕边"）。

## 10 视图
- 天空：`top #5E8AC6 / mid #84A6D0 / bot #A6BEDC` 的竖向渐变，无雾、无 veil、无 haze 环、无水面环。
- 光照：烘焙太阳 + sky 环境（线性光）；面与面之间保留暗边；atlas 用 `NearestFilter`（近）+ mipmap（远）。
- 相机口径（两张 960×540 预演）：
  - **hero 3/4**：方位 210–225°，仰角让 **underside 与不规则 skyline 同时可读**（相机 y ≈ 岛屿底面 +0.25×厚度，眼睛在崖面中线附近，fov 34–38）；天空占上半，崖面 + 裙摆占下 2/3，**不许裁掉裙摆底缘**。
  - **top-down**：正俯视、北在上、盘径占幅 92–96%，仅作布局图，**不作交付主图**。
  - 背景任何位置不许出现水平"海平面"线。

## 11 验收
1. 960×540：hero 3/4 + top-down 各一张 → 交给 MainAgent 看。
2. 通过后 3840×2160 hero 3/4 一张（top-down 可选，不作主图）→ 发飞书。
3. 图的任何区域都不许读出"海/水环/地平线"；轮廓不许读成圆；群系不许读成等分拼图。
