# s13 ooo seek 残留修复报告（post-fix evidence）

口径：hyperframes@0.9.94，探针侧改动，根 `film/` 未触碰（`film/systems/depth.js` 与探针镜像 SHA256 仍一致：`A0253D4E…1F849A`）。

## 1. 根因（先证伪后改，已坐实）

**现象**：s13 hold t2.833，ooo 方向（先跳 t5.036 再回 t2.833）相对 alone/neigh 残留
max 7/255 · 20697 px differ · 10326 px over2；alone-vs-neigh 为 0/0/0。两轮逐位一致，确定性残留，非 headless 抖动。

**隔离实验**：临时旁路 gather 通道（`radius > 0` 分支不调 `gather.renderInto`），ooo-vs-alone 变 0/0/0；旁路后 alone 与基线 alone 全等 0/0/0 → 残留隔离到 depth gather 通道。实验后已还原旁路。

**状态实测**（临时把 renderer 状态 JSON 写进 `#readout` 叠加层，从 PNG 读图；snapshot 不回传 console）：

| 会话 | 帧末状态 |
|---|---|
| alone（干净） | `rt:null, clear:#06070b, alpha:1, autoClear:true` |
| ooo（脏） | `rt:null, clear:#000000, alpha:0, autoClear:true` |

**泄漏点**：`film/systems/depth.js` 的 `renderInto()` 内 `renderer.setClearColor(0x000000, 0); renderer.clear(true,true,true);` 之后从未把 clear color / alpha 还原成 `PALETTE.void` / 1。下一帧 `autoClear` 继承黑/alpha0 清屏；残留像素集中在受光身体与头部光晕、抗锯齿边缘，背景 void 零差异，与「黑底清屏替代 void 清屏、加色光晕与 AA 边缘被压暗」吻合；无错位体素或球体残影。

## 2. 改动（最小、可解释）

仅 `probes/s13/index.html`，`renderAt(t)` 入口新增 5 行（3 行注释 + 2 行复位），第 150–154 行：

```js
// Seek contract: the gather pass overrides the clear colour for its own seen target and
// does not restore it. Reset the bound target and the null-canvas clear before every
// frame, so a seek that lands after a gather beat never inherits that black/alpha-0 clear.
renderer.setRenderTarget(null);
renderer.setClearColor(PALETTE.void, 1);
```

- 入口复位保证每帧从已知 renderer 基线出发；复位值与初始化（第 102 行）同为 `PALETTE.void` / 1，干净路径上不产生任何画面变化。
- 未改任何画面参数（hold 42.5×50.1 / mean 29.7 / lit 15.70%；leave 39.4×49.5 / mean 38.5 / lit 16.05%）；未动 `path.js`、groot-body（C12 机体）、shutter、gather shader 与探针镜像 depth.js。
- 临时诊断插桩（`DEBUG_READOUT`、状态块、readout JSON 叠加）已全部回滚；与备份逐行比对，除上述 5 行外无其他差异。

## 3. 复验结果

### 3.1 seek 纯度（三方向两两 diff，口径 `frame.py diff`：max / differ / over2）

证据帧：`stills/seek-fresh-fix/<alone|neigh|ooo>/at-<t>s.png`，明细见 `seek-fix-report.json`。

| 探针 | 时刻 | alone-neigh | alone-ooo | neigh-ooo |
|---|---|---|---|---|
| s12 | 2.767 | 0/0/0 | 0/0/0 | 0/0/0 |
| s12 | 4.567 | 0/0/0 | 0/0/0 | 0/0/0 |
| s13 | 2.833 | 0/0/0 | 0/0/0 | 0/0/0 |
| s13 | 5.036 | 0/0/0 | 0/0/0 | 0/0/0 |
| s14 | 3.933 | 0/0/0 | 0/0/0 | 0/0/0 |
| s14 | 5.333 | 0/0/0 | 0/0/0 | 0/0/0 |

18 组对比全 0/0/0。另：修复前 `seek-fresh/alone` 与修复后 `seek-fresh-fix/alone` 交叉 diff，s12/s13/s14 六帧全部 0/0/0。

### 3.2 画面三读（修复前后逐字对齐；threshold 96 / share 0.25）

| 时刻 | 读数 | 修复前 | 修复后 | 基线 |
|---|---|---|---|---|
| hold t2.833 | extent | 42.5 × 50.1 | 42.5 × 50.1 | 42.5 × 50.1 |
| hold t2.833 | median luma | 8.0 | 8.0 | 8.0 |
| hold t2.833 | mean luma | 29.7 | 29.7 | 29.7 |
| hold t2.833 | lit share | 15.70% | 15.70% | 15.70% |
| leave t5.036 | extent | 39.4 × 49.5 | 39.4 × 49.5 | 39.4 × 49.5 |
| leave t5.036 | mean luma | 38.5 | 38.5 | 38.5 |
| leave t5.036 | lit share | 16.05% | 16.05% | 16.05% |

修复前/后 alone 帧像素 diff 0/0/0，文件字节一致（hold 51,649 B；leave 101,159 B）。既有主 still `hold-2.833.png` 复测：42.5×50.0 / median 8.0 / mean 29.7 / lit 15.69%（旧记录口径，未覆盖主 still）。

### 3.3 s13 draft 成本重测（同口径：draft · 1 worker · browser GPU · 160 f）

| 字段 | 修复前 | 修复后 |
|---|---|---|
| totalFrames / duration | 160 / 5.3333s | 160 / 5.3333s |
| 产物体积（摘要 / mp4 字节） | 665.7 KB / 681,669 B | 665.7 KB / 681,669 B（字节一致） |
| wall（pipeline checkpoint / 摘要） | 44.779s / 45.2s | 41.553s / 42.3s |
| capture | 39.87s | 37.00s |
| assemble | 0.14s | 0.13s |
| hold(B) draw calls | 5 | 5 |
| wall 秒/帧 | 0.280 | 0.260 |

复位未增加帧内渲染量（无新增 draw call，产物逐字节相同）；wall/capture 差值为同机单次波动，方向不增开销。

### 3.4 Lint

`npx --yes hyperframes@0.9.94 lint probes/s13` → **0 errors, 0 warnings**。

## 4. 边界核对

- 改动文件：仅 `stages/stage5/probes/s13/index.html`。
- 未触碰：根 `film/`、`probes/s12`、`probes/s14`、C12 机体计划/部件/shader/骨线、`path.js` 闭形式路径。
- 已知无害告警保留：X3595 gather shader gradient-in-loop（D3D11，t3.972 / 4.583 两条）。
