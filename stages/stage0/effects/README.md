# Stage 0 effects — the two the stack does not ship

Both effects are plain ES modules. Neither imports three: the caller injects the vendored
`THREE` namespace into the factory, so the same file can be copied byte-identical into a probe
folder (a probe's folder is served as its own project root, and nothing above it resolves).

Both are seek-pure: a frame depends only on its inputs — `(t, N)` for the shutter,
`(t, focus, radius)` for the depth blur. No history is kept between frames; every call clears its
own target and starts over.

## `shutter.js` — sub-frame accumulation shutter

```js
import { createShutter } from "./shutter.js";

const shutter = createShutter(THREE, {
  renderer, scene, camera,
  pose(time) { /* pose camera and all content at absolute time */ },
  fps: 30,
  shutterOpen: 0.43,
});
shutter.samples = 4;      // 0 = baseline, straight to canvas
shutter.render(t);
```

- **Factory:** `createShutter(THREE, { renderer, scene, camera, pose, fps = 30, shutterOpen = 0.43 })`
  → `{ samples, render(t), dispose() }`.
- **`pose(time)`** re-poses camera and content at an absolute sub-frame time. The shutter calls it
  once per sample, so both a moving camera and moving content smear.
- **Sample timing:** sample `k` is taken at `t − (k + 0.5) / N × shutterOpen / fps`, the middle
  of each sub-exposure inside the 0.43-frame shutter.
- **Accumulation:** each sample renders with its authored opaque materials into a half-float
  sample target (depth cleared per sample), then a full-screen combine pass adds it to a
  ping-pong running sum; a resolve pass divides the sum by `N` and writes the canvas. The addition
  lives in the combine shader: material-level additive blending cannot occlude, which would let
  behind-surfaces show through every front surface.
- **Passes per frame:** `N = 0` → 1 scene render to the canvas (baseline). `N ≥ 1` → `N` scene
  renders + `N` combine passes + 1 resolve = **`2N + 1` passes**.

### Sample counts chosen

| Samples | Role |
|---|---|
| 0 | Baseline: one straight render, no accumulation. The comparison every other number is priced against. |
| 4 | Cheapest non-trivial shutter; four sub-exposures over the 0.43-frame opening. |
| 8 | Smoother smear; the upper end this stage prices. Cost lane measures 0 / 4 / 8 against each other. |

Shutter opening is 0.43 of a 30 fps frame → exposure `0.43 / 30 ≈ 14.33 ms`.

## `depth-blur.js` — blur by depth (depth of field)

```js
import { createDepthBlur } from "./depth-blur.js";

const dof = createDepthBlur(THREE, { renderer, scene, camera, focus: 46, radius: 12 });
dof.focus = 46;   // view-space units; this band stays sharp
dof.radius = 12;  // max blur radius, device pixels
dof.render();     // pose the scene first, then render
```

- **Factory:** `createDepthBlur(THREE, { renderer, scene, camera, focus = 10, radius = 12 })`
  → `{ focus, radius, render(), dispose() }`.
- **Pipeline:** one scene render into a target that owns a depth texture, then one full-screen
  pass that linearises the depth against `camera.near / far`, compares it with `focus`, and
  gathers a fixed disc of taps by circle of confusion. The model is one-sided: a fragment in front
  of the focus plane goes soft, one on or beyond it stays sharp.
- **Passes per frame:** 1 scene render into the depth target + 1 full-screen gather pass =
  **2 passes**.
- **Taps:** 13 fixed taps — center + inner ring of 6 + outer ring of 6. The pattern is fixed, so
  there is no randomness to seed. The pass runs at full resolution; half resolution was allowed
  if quality held, and was not needed here.

### Radii chosen (1080 × 1920, device pixels)

| Act | Radius | Role |
|---|---|---|
| `dof-a` | 12 px | Gentle separation: near band reads soft, far band stays sharp. |
| `dof-b` | 26 px | Strong separation, same frame and focus, so the two are compared and priced against each other. |

Focus sits on the far band (46 view units in the probe); the near band falls out of focus.

## Pitfalls respected in code

- **MSAA off** on the target that owns the depth texture: a multisampled depth buffer cannot be
  tapped as one texture by the post pass.
- **Alpha / premultiply:** the gather averages RGB only; alpha stays at the center pixel. A
  depth blur does not average transparency, and premultiplied alpha over gathered RGB would darken
  edges that were never translucent.
- **Accumulation edges:** the shutter's sample target is single-sample, so a frame at N≥1 has no
  MSAA; its moving edges are not antialiased. The debt is C54, paid at final quality.
- **WebGL2 depth precision:** the attachment is 24-bit; linearisation amplifies quantization near
  the far plane, so the circle of confusion is clamped and cleared-background pixels are held
  sharp. The near/far uniforms and the buffer size are read at each render, so a lens or canvas
  change does not need a new effect.
- **Linear → sRGB:** scene renders go into a linear half-float target; both resolve passes encode
  with the exact sRGB transfer (12.92 below 0.0031308, then 1.055·c^(1/2.4) − 0.055), not
  `pow(1/2.2)`; the shutter unpremultiplies before encoding and re-premultiplies for the canvas.
