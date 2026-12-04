# s15-continent · field 模块返工交付报告

> **Historical record.** This report covers an earlier field-rework round; `tools/field-check.mjs`,
> `tools/preview-map.mjs`, `decor.js` and `macro.html` are no longer in the probe. The current
> state and commands are in [`README.md`](README.md).

范围：只改了 `modules/field.js`、`tools/field-check.mjs`、`tools/preview-map.mjs`。
`config.js / mesh.js / atlas.js / view.js / index.html / path.js / decor.js / macro.html / tools/macro*` 未触碰；未跑 GPU 快照。第二轮只动形态（轮廓/半岛/走廊安全），群系、材质、树逻辑未返工。

## 1. 实测原文 `node tools/field-check.mjs 150`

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

x3 烟测 `node tools/field-check.mjs 90`：205 ms，trees 1285，peak 46，inside 12660/32761 = 38.6%，走廊 13/13，轮廓 0.98/0.55/0.43R，同图 0.6 倍缩放，可跑。

## 2. 预览图（top-down 布局色图，含 0.6R / 0.8R / 1.0R 参考圆）

绝对路径：

```
D:\myhyperframes\accelerando\stages\stage5\films\wt1\stages\stage5\probes\s15-continent\stills\map-v2.png
```

PPM 留档：`stills\map-v2.ppm`。参考圆仅用于核对"不圆"，不属于世界。

## 3. `buildWorld` API 与 SPEC-v2 §5 逐字段对照

| §5 契约字段 | 实现字段 | 类型 / 取值 | 调整说明 |
| --- | --- | --- | --- |
| `scale: { R, N, BLOCK, ... }` | `scale` | 透传 `scaleOf(R)`：`preset, R, k, N, BLOCK, RIM_MIN, RIM_MAX, RIM_R, THICK, SKIRT_LOW, CORRIDOR_CLEAR, TREE_SCALE, isthmus` | 无改名；`k = R/150`，x3/x5/x6 同图缩放。 |
| `heights: Int16Array(N*N)` | `heights` | `Int16Array` | 一致。顶面高度 blocks。 |
| `mats: Uint8Array(N*N)` | `mats` | `Uint8Array` | 一致。只填地表 id。 |
| `biomes: Uint8Array(N*N)` | `biomes` | `Uint8Array` 0..7 | 一致。 |
| `inside: Uint8Array(N*N)` | `inside` | `Uint8Array` 1=大陆 / 0=void | 一致。 |
| `depth: Int16Array(N*N)` | `depth` | `Int16Array` 2..64 | 一致。按到最近边缘距离给薄檐→内部加深，带 `22*noise` 起伏。 |
| `rimAt(deg) => number` | `rimAt` | 函数，返回 blocks | 一致。3 岬尖峰 + 4 湾（含 1 指状窄湾）+ 三倍频 bearing warp（0.13 rad）。 |
| `at(x,z)` | `at` | 函数 → 平坦下标 | 一致。 |
| `heightAt(x,z)` | `heightAt` | 函数 | 一致，越界 clamp 到边缘列。 |
| `matAt(x,z)` | `matAt` | 函数 | 一致。 |
| `biomeAt(x,z)` | `biomeAt` | 函数 | 一致。 |
| `trees: Float64Array`，每组 5 `[x,z,顶面h,kind,height]` | `trees` | `Float64Array`，每条 5 元 | 一致。kind 0 oak / 1 birch / 2 spruce；总高 8–11。 |
| `ponds: [{cx,cz,r,level}]` ≤3，r 5–9，全内陆 | `ponds` | 普通对象小数组，3 个 | 一致。r 7/6/8，无海。 |
| `landmarks: [{name,x,z,kind}]` | `landmarks` | 普通对象小数组，5 个 | 一致。三峰 + 半岛峰 + 东岬。 |
| `caveSites: [{x,z,axis,depth}]` 2–3 | `caveSites` | 普通对象小数组，3 个 | 一致。供 decor 挖。 |
| —（本轮新增诊断） | `ridges` | 普通对象小数组，2 个 | 两座高雪峰脊线：`{cx,cz,dx,dz,halfLen,h,subs:[{off,h}]}`，供审计量脊顶窄台与次峰高度，不参与消费方渲染。 |
| `stats: {columns, inside, surfaceBlocks, trees, peak, byBiome}` | `stats` | 对象 | 一致。`byBiome` 为各群系列数数组。 |

### 额外保留的兼容别名（不在 §5 内，指向同一批数组，不建第二张对象图）

- `land`：即 `inside` 掩膜，给尚未返工的 shade/mesh/view/decor/path 旧引用过渡。
- `caves`：即 `caveSites`。
- `route`：沿 `CORRIDOR` 控制点的地面高度剖面 `{x,z,h}` 数组。
- `corridor`：缩放后的走廊折线坐标数组。
- `seed`：本次构建种子。

> 字段名调整结论：**§5 列出的字段全部保留原名，没有重命名**；新增仅为顶层 `seed`、上述过渡别名，以及本轮诊断用的 `ridges`。旧 v1 字段（`SEA_Y / grass_dark / flower_* / LAYOUT` 等）在 v2 config 已不存在，未复活。

## 4. 形态自证

1. **不圆 / 深湾**：4 个海湾（62° pull 0.55、168° 0.58、275° 宽 14 指状 0.60、320° 0.57），最深湾 0.55R（≤0.60R）；岸线内侧 8–14 blocks 做 ±2 blocks 的域抖动 + 零星深咬。
2. **磨尖岬角**：3 个岬角为 ±10° 窄尖峰，最长岬 0.98R；细网格极值 0.98R @119.5°、0.55R @62.5°，**spread 0.43R（≥0.40R）**。
3. **走廊安全**：13 个控制点全部 `inside=1`，最近边缘 14 blocks（≥4），无 void、无贴边；`rimAt` 在每个控制点方位 ±10° 内做局部抬升。
4. **半岛**：陆桥 74 blocks 长，最窄 12 blocks，末端孤峰 31 blocks，两翼落到 void，未随本次改动变化。
5. **高海拔棱线（第三轮）**：仅在 `h > 44 blocks` 段叠加高一档、沿脊走向拉长的 ridged 起伏（主峰 3–9 blocks、二峰弱一档 2–5）+ 主脊沟；44 以下高度不动。整座锥封顶，主峰 76、二峰 62（±1），实测邻域最大值 76 / 62。
6. **地形/裙摆/树**：三峰 76/62/40；最长断崖 54 blocks；depth 2–64；树 3464 棵（oak 1218 / birch 955 / spruce 1291）、高 8–11；x5 构建 364 ms。
7. **台阶粗化（第四/五轮，只动高度场）**：`h ≥ 40` 按粗网格噪声取 3–4-block 档；`h < 40` 固定 2-block 档（半岛陆桥豁免，保留作者轮廓）；台地外缘按位置哈希做 ±1 block 打毛，台地内部（≥2 同档邻列）不抖，会新造 1 阶差的抖动回落为 0。群系仍按原始高度分类，阈值/`inside`/轮廓/洞口未动。1-block riser 占比 **0.7%**（高坡 ≥40 0.4%，低坡 0.7%）。
   - 口径说明：为守住 ≤1% riser 硬门槛，低坡未采用 2/3 变档（混合档距会在补丁边界印 1 阶接缝），高坡变档收在 3–4；逐列变档已改为 16-block 粗网格整区同档，避免相位错位。
8. **脊线重构（第六轮，只动两座高雪峰构造）**：主峰、二峰从单点高斯锥改为**到脊线段最短距离**的高斯脊。主脊中心 `(-26,-74)`、沿 massif→二峰方向（u≈(0.939,0.344)）长 44 blocks，脊身段 58 blocks；次峰 68@−14、76@0、72@+14（间距 14 blocks，短高斯叠加），脊顶窄台 19 × 7 blocks 齐平 76。二脊中心 `(34,-52)`、反向长 28 blocks，脊身段 48 blocks；次峰 62@0、58@−10，窄台 13 × 5 blocks 齐平 62。第三座 40-block 低峰保留单点高斯。邻域实测最大值 76 / 62，未越顶；台面外沿用既有哈希打毛。`inside` 35187、rim 0.98/0.55/0.43、走廊 13/13、洞口/陆桥豁免均未动。
9. **雪线硬覆盖与高坡细台阶（第七轮，只动群系判定 + 高坡量化）**：`h ≥ 44 blocks` 一律判 `snow`，表决段不再把高坡列翻成 bog/ice/wood/taiga；蓝冰只留在 40–43 低肩/洼地（实测 ice 高度区间 40–43，≥44 无 ice/bog/wood/taiga 残留）。`h ≥ 44` 量化从 3–4 档改为固定 2-block 细档，横带更薄、层数更多；40–43 肩带保留 3–4 档，`h < 40` 的 2 档不动。树数按真实分布报 3464，未为凑基线回调密度系数。
10. **高坡材质锁（第八轮，只动 `mats` 写入）**：群系覆盖上一轮只改了 `biomes` 表，`mats` 表仍被岩壁 stone、雪脊石肋与邻列过渡带写成 podzol/stone。材质循环末尾加锁：`h ≥ 44` 的列 `mats = snow`；`40 ≤ h < 44` 只允许 `ice`（冰群系）或 `snow`，禁止 podzol/mud/grass/dirt/stone；`h < 40` 保持原群系材质。探针实测：① `h≥44` mats 仅 `snow 1118`；② `40–43` mats 仅 `snow 483 / ice 175`；③ 主脊采样区 x[-50,-2]、z[-90,-50]、h≥46、步长 2，`snow 188`，**stone 0 · podzol 0**。群系表/形状/脊线/窄台/riser/走廊/inside/洞口未动。

## 5. 残留与已知边界

- **沙丘连通**：东南干区湿度经度轴已放宽（暖度加权的东向干化 + 角部干推），dune 最大连通块 **61 blocks（≥60 门槛）**；dune/恶地共用湿度分界从 0.35 放宽到 0.38（仅 dune 判定行，其余群系阈值未动）。
- **飞地口径**：2–3 列斑点飞地已压到 ≤3 cols；剩余大 detached 块是同群系地理重复区（bog 763、snow 310、ice 19 等），若按"≤3 个且 ≤14 blocks"字面上限严格执行仍超标。
- 消费方 `mesh/view/decor/path/shade` 仍在读 v1 字段，本 probe 未返工；field 侧只挂兼容别名保证不崩。
- ESLint：仅对本次三个文件 `npx eslint` 0 error；旧消费方 `decor.js / view.js / tools/macro-cam.js` 自带未用变量报错，属禁改范围、不在本次处理。Prettier：三个文件 `--check` 通过。
