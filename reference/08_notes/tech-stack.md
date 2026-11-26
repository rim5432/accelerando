# Tech stack — what the original was most plausibly made of

What was the reference film most plausibly made of, and what does that imply for rebuilding it as a
HyperFrames composition? Times are on the capture clock (seconds from the first frame). Each item
carries its evidence and a confidence, and each section with open items ends with what would settle
them. Sizes are in capture pixels (× 2.25 for a 1080-wide frame, if that was the original);
libraries are named by class, because nothing on screen names one.

## 1. Conclusion

1. **One real-time web program: a WebGL 3D scene under a 2D screen-space overlay.** Lit,
   depth-tested 3D of the Three.js class for the world and devices; flat layers above it for the
   beam, its trails and the HUD text. High for "browser: WebGL plus 2D text layers"; medium for
   Three.js itself.
2. **Every frame is a function of time.** The film loops into its own first frame, its trails are
   samples at fixed time offsets, and its odometer is one tweened number. High.
3. **The type is the machine's own.** Four font families, none needing a web font: a DejaVu Sans
   Mono monospace, a Noto Sans CJK gothic, a DejaVu Serif italic and a Times-class bold italic.
   That is a Linux font set. High for the families, medium-high for the machine.
4. **Post-processing is per element.** Glow sits on chosen things, not on the whole frame, and
   there is no grain or vignette. Nothing persists from frame to frame but the pen's ink: what
   reads as a trail is a shutter of 0.43 of a frame ([`effects.md`](effects.md), E1). High.
5. **Most plausibly captured frame by frame**, by stepping a deterministic clock and encoding the
   stills. The Bilibili file is the platform's transcode and says nothing about the capture.
   Medium.

## 2. Certain from the picture

- **It is a program.** Every image is procedural, and the credit line (79.0–82.8 s) says so: "frames
  rendered in real time by code written by Claude Opus 5.5". High.
- **It loops.** The mean luma change between the last frame and the first is 17.0 on a 0–255 scale,
  whole frame, between those of the pairs on either side of the seam (22.4 before it, 13.0 after);
  on the world region `03_motion/stars.csv` reads 21.1 against 28.4 and 16.8: the position is
  continuous. The speed is not quite: it slows from 22 to 13 px a frame over the last
  0.2 s, then 6.6 across the seam and 5 on the opening's first pair (`03_motion/stars.csv`). High.
- **Its holds are still.** No two consecutive frames are identical, and 61 pairs differ by less
  than 0.00005 in mean luma (`diff` reads 0.0000 in `03_motion/frames.csv`), 47 of them in the axis
  reveal's hold (86.7–88.5 s): no grain, no idle jitter. High.
- **Each frame computable from its time alone** is an inference from these and the film's claim, not
  a measurement: a recording of a program that carries state would look the same. High, not
  certain.

## 3. Type

Sizes are in capture pixels. "Weight n" is where a line's ink mass, at matched glyph height, equals
Noto Sans SC at variable weight n (a scratch measurement, ± 50; its script is not in the archive).

| Where (s) | Class | Evidence | Conf. |
|---|---|---|---|
| Year odometer | Monospace, DejaVu Sans Mono family, regular or lighter | Dotted zero, a 1 with a serif foot, a square point. Pitch-to-digit-height 0.796 against 0.792 for DejaVu Sans Mono, 0.767 Ubuntu Mono, 0.833 Consolas. Ink 0.81 × the face's regular weight and 0.59 × its bold. Digit 28 px tall, so font ≈ 37–38 px; the 22.3 px pitch is the face's own advance: no tracking was added | High |
| Axis labels (86.0, 86.6) | The same mono, bold, set tighter than the year | "1950 1970 1990 2010" white, "2026" red. Ink at least 1.36 × the bold face's, some of it perhaps a halo | Medium-high |
| Title | Chinese gothic of the Noto Sans CJK SC / Source Han Sans family, **weight ≈ 510–570** (Medium) | Glyph match 0.70 against 0.59 for Microsoft YaHei and 0.58 for DengXian. Strokes equal weights 500–600 beside 300 and 400. Size ≈ 27 px, letter-spaced about 0.06–0.09 em. Latin titles ("Transformer", "ChatGPT") are the same family at the same weight | High for the family, medium for the weight |
| Subtitle | The same family, **weight ≈ 330–350** | Ink mass sits between Light and Regular. Size ≈ 15 px. Too small here to separate families (0.11–0.18 against every candidate), so it inherits the title's | Medium |
| Prompt typed in the world (55.9–56.5) | The same family, weight ≈ 310 (Light) | "做一个我的世界" ("make me a world of my own"), ≈ 20 px, white, screen-centred and un-tilted, typed one glyph every 2 frames behind a red caret | Medium |
| Credit line (79.0–82.8) | Title family; "by YZ" in the subtitle's | "Frames rendered in real time by code written by Claude Opus 5.5", in the title's place | Medium-high |
| Chat panel (21.0–24.9) | The same family, regular or lighter | "Can machines think?" and "That depends on how we define 'thinking'.", crisp, with a red caret | Medium |
| Labels on the beam (66–80) | The same family, small and grey | "GPT-6 Astra", "Gemini 3.8 Flash", "DeepSeek R-Pro", ≈ 10 px | Low |
| Paper title (17.9–18.1) | Bold italic serif of the Times family | "Attention Is All You" is 146 × 25 px of ink, squeezed to about 0.6 of its natural width by the plane it lies on. STIX and Times New Roman bold italics score 0.69–0.72 with 1.04–1.09 × their ink; the regular italics need 1.31–1.38 ×; Computer Modern 0.42–0.55. Font ≈ 30 px | Medium |
| "Claude Opus 5.5" on the beam (read at 82.0) | The same Times-class bold italic | Cambria Bold Italic 0.86, Times New Roman Bold Italic 0.82, DejaVu Serif Italic 0.60. ≈ 22 px, with 1.3–1.75 × the ink of every bold candidate: a stroke or halo thickens it | Medium-high |
| Equation (typed 64.8–66.3) | Italic serif of the DejaVu Serif family, regular weight | Footed t, u and p beside the candidates. DejaVu Serif Italic and Bold Italic score 0.58–0.68, Times italic 0.50–0.51. Its ink equals the regular italic (1.01), not the bold (0.83). Not a math typesetter: a slash fraction, every glyph from one face, no upright operators | Medium-high |

- **Three corrections to what was handed over.** The title is the *heavier* gothic (Medium against
  the subtitle's Light-to-Regular), not "light" against "regular". The equation is not LaTeX but a
  Unicode string in one italic. The prompt is typed at 55.9–56.5 s, not at 57.0–57.3 s.
- **Read `02_ocr/type_match.csv` by coverage.** Its year-glyph means average whichever glyphs
  fitted: cmtt10 scores 0.853 on two glyphs and Courier New Bold 0.808 on four, above DejaVu Sans
  Mono's 0.759 on all eleven. On full coverage DejaVu Sans Mono and its bold weight lead.

Settled by: a 1080p capture for the weights, the tracking and the two serifs; the source for the
families.

## 4. Rendering and post

- **A GPU-rendered, lit, depth-tested 3D scene.** A chess set of lathed, glossy pieces with specular
  highlights and planar reflections in the board (8.2–9.0 s); a Go board of shaded stones (13.2
  s); a smooth-shaded blue tube (32.8 s); a ring of racks around the camera in true perspective
  (27.0–27.7 s); thousands of point sprites (70.0 s); wireframes of plain lines and translucent
  faces (48.0, 52.0, 18.0 s). High for real-time WebGL; medium for Three.js, whose stock parts
  have exactly this look.
- **The voxel world is one box per ground column,** flat-shaded by normal under a near-vertical sun
  (no cast shadow visible at this size; medium), with a per-block colour jitter and no textures:
  tops about rgb(122,176,103), visible sides about rgb(31,69,58) and rgb(21,48,49) at 1.0 s. A
  block's edge runs 5–30 px across the frame in the opening and closing shots; the island at 90.0
  s shows each column's side as a vertical stripe. The sky is a gradient dome, rgb(187,188,204) a
  third of the way down to rgb(143,154,185) at the bottom (61.7 s). High for the model; instanced
  boxes or a merged mesh, the capture cannot tell.
- **Glow is per element, not a whole-frame bloom.** At 86.0 s the red "2026" has a halo and the
  white "1950" beside it has none; white pieces and stones stay crisp; the beam's head, the orb
  (73.3 s) and the equation (67.0 s) glow. An additive sprite or a canvas shadow blur, on chosen
  elements. High.
- **Trails are a shutter smear, not a feedback buffer.** Each moving thing is drawn from where it
  was 0.43 of a frame earlier to where it is: the beam's head is a capsule, a leaving board a
  streaked ghost, a rising sphere a row of partial copies (52.0 s). Rows of equal faint dots also
  cross the void, at 3.0 s and 9.8–10.1 s: the far stars' path samples, or dotted guide lines in
  the world. The capture cannot decide ([`effects.md`](effects.md), *Faint rows in the void*).
  High for the shutter; the faint rows undecided.
- **The beam is a flat overlay.** A straight 2D line from the bottom of the frame to a red glowing
  head whose capsule length is its speed, drawn over devices (the chat panel at 22.0 s, the paper
  title at 18.0 s): above the 3D canvas, below the HUD text. High; canvas or SVG cannot be told
  apart.

Settled by: the source for the library; a 1080p capture for antialiasing and the moiré on dense
meshes.

## 5. Text and UI

- **The odometer is one tweened date seen through per-digit vertical reels.** `03_motion/hud.csv`
  reads it legibly on the way: 2022.12, 2023.01 to 2023.12 and 2024.01 to 2024.09 between 2022.11
  (settled to 24.9 s) and 2024.10 (29.9 s), then day by day, 2026.09.11 to .27, between 74.1 and
  79.7 s. Mid-roll a cell shows the bottom of one glyph over the top of the next (1956, 1957, then
  1958 at 4.1 s). High.
- **A title is laid out whole, centred, then revealed left to right,** one glyph a frame in its
  final place, entering from below: "ChatGPT" takes 21.0–21.3 s and "Transformer", eleven glyphs,
  16.7–17.0 s. The prompt is centred while it grows.
- **The chat panel is a flat card in true perspective.** Translucent (stars show through), rounded
  corners, a thin light border, a grey pill bubble, a dot avatar, a pill input with a round arrow
  button. Born at the beam's head, it grows from 105 × 104 px to 347 × 432 px in 7 frames
  (20.9–21.1 s) while its centre falls from y ≈ 190 to y ≈ 450. Its first frame is a keystone, the
  top edge 0.72 times the bottom; 1.0 by 21.1 s. That is a 2D surface under a real perspective
  transform: an HTML element with CSS 3D, or a canvas texture on a plane in the 3D scene. A Canvas
  2D affine transform can only make a parallelogram. High.
- **The equation is typed, not typeset:** from 64.8 s one glyph every 3 frames, complete at 66.3 s,
  centred while it grows; it glows at 67.0 s and breaks into particles by 67.3 s. High. Small
  model names ride the beam like stations (66–80 s), scrolling up as the camera climbs. Medium.

Settled by: the source, for a DOM card against a texture. Nothing else here is open.

## 6. Pipeline

- **Most plausible: stepped, not recorded.** The program takes a time (a `render(t)` or `seek(t)`);
  a driver of the Playwright or Puppeteer class steps it at 1/30 s from 0 to 91.3 s, captures each
  frame, and ffmpeg encodes the stills. For it: the loop closes in position, and every
  intermediate date is legible on the way, as a uniform time step makes them. The genre works this
  way: a sibling loop's published prompt asks for one HTML file whose "every style is computed
  from time inside seek(t)", rendered with Playwright and four blended sub-frames per frame. That
  is context, not evidence. Medium-high. A screen recording of one loop is not excluded (no
  duplicate frames, but a vsync-locked recording would show none either; low), and the capture
  cannot decide: it is Bilibili's transcode.
- **The fonts place the machine.** Not Windows (high): its default monospace, Consolas or Courier
  New, has no dotted zero, Microsoft YaHei scored 0.59 against 0.70, and its generic serif is
  Times, not DejaVu Serif; macOS fails the last test too. Most plausibly Linux (medium-high),
  where generic monospace and italic serif resolve to DejaVu Sans Mono and DejaVu Serif Italic,
  the named labels to a Times-metric face such as Liberation Serif, and the Chinese to Noto Sans
  CJK: a desktop browser, or a headless Chromium in a container. Untested here, for lack of the
  fonts: Menlo and PingFang SC.

Settled by: the author's post, or the source.

## 7. Is the source public?

**No public source for this film turned up** in eight queries on 2026-11-26 (the Bilibili ID, the
title, the credit line with "one take", prompt and open-source terms, the author, two prompt
collections). These are third-party pages, recorded for what they show; nothing in them was
followed.

- **Read:** https://www.bilibili.com/video/BV1xSa76yE1C — uploader X-vision, published 2026-09-29
  12:35:01, no link to code, an HTML file or a prompt, no library named. X-vision's blurb reads as
  a collector of resources and the film credits "by YZ", so this is probably not its first
  publication.
- **Read, about the genre and not this film:** https://github.com/xianyu110/awesome-claude-opus-5.5,
  whose how-to recommends a single HTML file rendered frame by frame, then MP4 with ffmpeg. Search
  says its `cases.csv` lists this film; it did not open from this machine. Not opened:
  https://github.com/joeseesun/opus-video-prompts and Bilibili BV1SLi3BBEMk, an explainer.
- **Found by search, not opened (linux.do times out here):** linux.do/t/topic/2958403, dated
  2026-09-27, "A one-take history of AI made with Opus 5.5", possibly the author's first share;
  and linux.do/t/topic/3157969, dated 2026-11-12, "A history-of-math video made with Opus 5.5,
  open-sourced". If the second is by the same hand, its code would settle most of section 1.

- **The uploader, the upload and its neighbours:** the author's dossier,
  [`../11_aesthetics/author/context.md`](../11_aesthetics/author/context.md). On 2026-11-26 the
  first linux.do topic refused again: a Cloudflare challenge to a script, no connection for two
  readers.

## 8. For our rebuild

| Original technique | In a HyperFrames composition |
|---|---|
| 3D world, lit devices, one camera | One Three.js scene on the `three` adapter: a `renderAt(t)` on every `hf-seek`, `data-duration` on the root, the camera posed by the axis mapping, each device visible only inside a window declared once |
| Voxel terrain and island | An `InstancedMesh` of unit boxes, one per column, colour by a seeded hash, shading by face normal; the build is CPU work, so register it on `window.__hf.buildReady` |
| Chess set, Go board, tube | Procedural geometries (lathe, tube) with a standard material and a hemisphere fill; reflections by a planar reflector or a mirrored copy. None of it keeps history |
| Particles, stars, dust | Points or sprites at a position that is a closed form of (seed, t); the `typegpu` adapter if the count needs the GPU; never an integrator |
| Equation into particles into orb | Sample the glyphs' pixels once, at build, from an offscreen canvas; each particle follows an analytic path from its pixel to its slot in the cloud and the orb, by eased time |
| Beam, glow, trails, streaks, beam labels | A 2D canvas or SVG above the WebGL canvas, redrawn in the timeline's `onUpdate`: the head at path(t), a capsule from path(t − 0.43 frame) to path(t), one line segment per star from star(t − Δ) to star(t), glow as an additive gradient sprite or a blurred layer, the beam's labels as small DOM text placed along the line by t with two to four ghost copies. Not `AfterimagePass`: it feeds on the previous frame. The engine's `motionBlur` option smears the whole frame, in the final render only |
| Year, title, subtitle | DOM text in timed clips (`data-start`, `class="clip"`), set in font files that ship with the project |
| Odometer | One tweened date on a proxy object; each digit a fixed-pitch cell with `overflow: hidden`, its column's `translateY` a pure function of the value |
| Title decode; typed prompt and equation | The line centred from the start; each glyph in a clipped span, staggered `yPercent` and opacity, a frame apart. A typed string is cut to `floor((t − t0) × 30)` characters, each new glyph faded in |
| Chat panel and paper title in perspective | A DOM card tweened through `perspective()`, `rotateX()` and `scale`; or html-in-canvas, the card captured as a texture on a plane |
| White flash, fall to black, loop | A full-frame layer gated by the same timeline, in opacity: no dissolve. The end state must equal the start state in speed as well as pose; the original's does not quite |

**The three hardest.**

1. **Closed-form motion for everything that evolves.** Trails, streaks, the dissolve and the
   particle scenes all look like simulations, and none may be one: a frame is asked for out of
   order. Every moving thing needs an analytic path, or a per-frame track baked once and read by
   index.
2. **One world, one canvas, 91 seconds, on demand.** Every device lives in one scene behind one
   camera, so each window must be declared once and read everywhere, shader compiles and mesh
   builds must finish before the first seek, and the DOM layers (GSAP) and the canvas (`hf-seek`)
   must read one timing table.
3. **Type parity from shipped files.** Four families are needed — a mono in regular and bold, a
   Chinese gothic near weights 500 and 350, a DejaVu Serif italic and a Times-class bold italic —
   and the Chinese one is large unless subset to the glyphs used. The capture is too coarse to
   pin the weights, so ours are a decision for the look seat, written in the design spec, not
   copied.
