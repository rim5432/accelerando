# s13 ooo seek residue fix report (post-fix evidence)

> Translated from the Chinese original on 2026-12-07; measurements, paths and commands are unchanged.

Scope: hyperframes@0.9.94, a probe-side change; the root `film/` is untouched (`film/systems/depth.js` and the probe mirror are still SHA256-identical: `A0253D4E…1F849A`).

## 1. The cause (falsified first, then fixed, now confirmed)

**Symptom**: at s13's hold t2.833, the ooo direction (jump to t5.036, then back to t2.833) leaves residue against alone/neigh:
max 7/255 · 20,697 px differ · 10,326 px over2; alone-vs-neigh is 0/0/0. Two rounds bit-identical — a deterministic residue, not headless jitter.

**Isolation**: the gather pass was bypassed for a moment (the `radius > 0` branch skips `gather.renderInto`), and ooo-vs-alone became 0/0/0; the bypassed alone then matched the baseline alone at 0/0/0 → the residue is isolated to the depth gather pass. The bypass was restored after the experiment.

**State measured** (the renderer state JSON was written into the `#readout` overlay for a moment and read from the PNG; snapshot does not return the console):

| Session | State at frame end |
|---|---|
| alone (clean) | `rt:null, clear:#06070b, alpha:1, autoClear:true` |
| ooo (dirty) | `rt:null, clear:#000000, alpha:0, autoClear:true` |

**The leak**: in `film/systems/depth.js` `renderInto()`, after `renderer.setClearColor(0x000000, 0); renderer.clear(true,true,true);` the clear colour and alpha are never restored to `PALETTE.void` / 1. The next frame's `autoClear` inherits the black/alpha-0 clear; the residue pixels sit on the lit body and the head's halo, on antialiased edges, while the void background is identical — consistent with "a black clear replaces the void clear, and the additive halo and AA edges are darkened". No displaced voxels or sphere ghosts.

## 2. The change (smallest, explainable)

Only `probes/s13/index.html`: `renderAt(t)` gains five lines at its entry (three comment lines and two resets), lines 150–154:

```js
// Seek contract: the gather pass overrides the clear colour for its own seen target and
// does not restore it. Reset the bound target and the null-canvas clear before every
// frame, so a seek that lands after a gather beat never inherits that black/alpha-0 clear.
renderer.setRenderTarget(null);
renderer.setClearColor(PALETTE.void, 1);
```

- The entry reset starts every frame from a known renderer baseline; the values match initialisation (line 102), `PALETTE.void` / 1, so the clean path draws nothing differently.
- No picture parameter changed (hold 42.5×50.1 / mean 29.7 / lit 15.70%; leave 39.4×49.5 / mean 38.5 / lit 16.05%); `path.js`, groot-body (C12's body), shutter, gather shader and the probe's mirrored depth.js untouched.
- The temporary diagnostics (`DEBUG_READOUT`, the state block, the readout JSON overlay) are fully rolled back; compared line by line against the backup, nothing differs but those five lines.

## 3. Re-check

### 3.1 seek purity (three directions, pairwise diff; `frame.py diff` definition: max / differ / over2)

Evidence frames: `stills/seek-fresh-fix/<alone|neigh|ooo>/at-<t>s.png`; details in `seek-fix-report.json`.

| Probe | Time | alone-neigh | alone-ooo | neigh-ooo |
|---|---|---|---|---|
| s12 | 2.767 | 0/0/0 | 0/0/0 | 0/0/0 |
| s12 | 4.567 | 0/0/0 | 0/0/0 | 0/0/0 |
| s13 | 2.833 | 0/0/0 | 0/0/0 | 0/0/0 |
| s13 | 5.036 | 0/0/0 | 0/0/0 | 0/0/0 |
| s14 | 3.933 | 0/0/0 | 0/0/0 | 0/0/0 |
| s14 | 5.333 | 0/0/0 | 0/0/0 | 0/0/0 |

All 18 comparisons at 0/0/0. Also: a cross-diff of the pre-fix `seek-fresh/alone` against the post-fix `seek-fresh-fix/alone` — all six frames of s12/s13/s14 at 0/0/0.

### 3.2 Three readings of the picture (pre/post aligned exactly; threshold 96 / share 0.25)

| Time | Reading | Before | After | Baseline |
|---|---|---|---|---|
| hold t2.833 | extent | 42.5 × 50.1 | 42.5 × 50.1 | 42.5 × 50.1 |
| hold t2.833 | median luma | 8.0 | 8.0 | 8.0 |
| hold t2.833 | mean luma | 29.7 | 29.7 | 29.7 |
| hold t2.833 | lit share | 15.70% | 15.70% | 15.70% |
| leave t5.036 | extent | 39.4 × 49.5 | 39.4 × 49.5 | 39.4 × 49.5 |
| leave t5.036 | mean luma | 38.5 | 38.5 | 38.5 |
| leave t5.036 | lit share | 16.05% | 16.05% | 16.05% |

The pre/post alone frames differ at 0/0/0 and are byte-identical (hold 51,649 B; leave 101,159 B). The standing still `hold-2.833.png` re-measured: 42.5×50.0 / median 8.0 / mean 29.7 / lit 15.69% (the older record's definition; the still itself was not overwritten).

### 3.3 s13 draft cost re-measured (same definition: draft · 1 worker · browser GPU · 160 f)

| Field | Before | After |
|---|---|---|
| totalFrames / duration | 160 / 5.3333s | 160 / 5.3333s |
| output size (digest / mp4 bytes) | 665.7 KB / 681,669 B | 665.7 KB / 681,669 B (byte-identical) |
| wall (pipeline checkpoint / digest) | 44.779s / 45.2s | 41.553s / 42.3s |
| capture | 39.87s | 37.00s |
| assemble | 0.14s | 0.13s |
| hold(B) draw calls | 5 | 5 |
| wall seconds/frame | 0.280 | 0.260 |

The reset adds no rendering inside a frame (no new draw call, byte-identical output); the wall/capture difference is single-run variance on the same machine, and its direction adds no cost.

### 3.4 Lint

`npx --yes hyperframes@0.9.94 lint probes/s13` → **0 errors, 0 warnings**.

## 4. Boundary check

- Changed: `stages/stage5/probes/s13/index.html` only.
- Untouched: the root `film/`, `probes/s12`, `probes/s14`, C12's body plan/parts/shader/skeleton lines, `path.js`'s closed-form path.
- Known harmless warning left: X3595 gather shader gradient-in-loop (D3D11, two hits at t3.972 / 4.583).
