# Stage 0 · Constraints

*In force* is what this stage builds under. *Hands on* is what the stages after it build on,
written as the stage closes. A row is a command and a path, with the way it is checked. Why each
row holds is in [`rationale.md`](rationale.md), under the same ID.

A row is changed as [`roadmap.md`](../../roadmap.md) says: corrected here, and recorded in
[`choices.md`](choices.md) as a *change* that names it.

The film's definition — the spine, the target format, and that nothing captured from the reference
ships — is in [`AGENTS.md`](../../../AGENTS.md) and is not repeated here.

## In force while the stage is built

| ID | Constraint | Check |
|---|---|---|
| K1 | `index.html` is the target format: 1080 × 1920, 30 fps, 91.3 s. | Its `data-width`, `data-height`, `data-duration` and `data-fps`; a rendered second probes as 1080 × 1920 at 30 fps |
| K2 | Every frame is computed from its time alone: nothing carried from the frame before, seeded randomness only, no clock. | The seek test, T7.6, finds no differing pixel; `grep -rnE --include=*.html --include=*.js --include=*.mjs --exclude-dir=probes --exclude-dir=snapshots --exclude-dir=lib -e "Math\.random" -e "Date\.now" -e "performance\.now" index.html stages/stage0/timing.js stages/stage0/void stages/stage0/world stages/stage0/device stages/stage0/beam stages/stage0/hud stages/stage0/gate stages/stage0/effects` is empty |
| K3 | Every layer reads one timing table. In this stage the table holds stand-in rows. | Change one row of the table: every layer's frames move |
| K4 | The 3D systems are one composition and one camera — the curve, the stations and the red head share a scene; the layers are mounted in `index.html` in the stack's order — void (the sky), world, beam, gate, HUD — and the order is named in a comment at the top of the file. | The order of the layers in `index.html` equals the comment; the world is the only composition that draws the curve, the stations and the head; `void`, `beam`, `hud` and `gate` are 2D overlays |
| K5 | Nothing captured from the reference is used: no file, frame or sound under `reference/` is referenced by the film — `index.html`, `compositions/`, `assets/` or a stage's features; a probe is not the film (K6) and may cite the reference's notes. | `grep -rn --include=*.html --include=*.js --include=*.mjs --include=*.css --exclude-dir=probes "reference/" index.html compositions assets stages` is empty |
| K6 | A probe stays under `stages/stage0/probes/`, and the film does not import it. | `grep -rn --include=*.html --include=*.js --include=*.mjs --include=*.css "probes/" index.html compositions assets stages --exclude-dir=probes` is empty |

## Hands on

_Drafted with the design; confirmed, corrected or added to as the stage closes._

K1 to K5 above are the film's definition, made this stage's own: the stages after cite them as
`stage0/K1`, and they hold on after this stage closes. What this stage builds for them:

| ID | Constraint | Check |
|---|---|---|
| K7 | Each layer is proven at the target format with the effect it wears, and its cost at draft and at delivery is a row in the log — the five stand-ins together by the skeleton's receipt (`stage0/L18`), and each layer's own receipt written by the stage that builds it | The single-draw cost rows are `stage0/L44`, and `stage0/L24` to `L30` stay as the two-draw record, their numbers in [`runtime/costs.json`](../runtime/costs.json) and [`runtime/costs-claims.json`](../runtime/costs-claims.json); the five-layer receipt is `stage0/L18` with the mounting `L19`; stage 1's `choices.md` names those rows where it rests on one, and no row here restates a number |
| K8 | The shutter on the 3D canvas and the blur by depth are each built once, under this stage's folder, with their cost; every later layer uses them and builds none | A later task that rebuilds one is a change to this row |
| K9 | The camera is posed by closed forms — one scheme, a pure function of the act and its progress, realised as one function per move — and it is posed on the axis as on the flat field: at a station it looks into the curve's own plane and the curve reads as a line, between stations it travels along it, and the reveal pulls back off it. Each of its moves and each of those poses has its cost in the log | Stage 2's camera builds on the scheme, and starts again only where the design's differs; T11.2 to T11.5 prove the poses and the cost rows `stage0/L41` price them |
| K10 | The timing table stands at its path under this stage's folder, with stand-in rows, until the design's generator replaces them | Stage 2's T1 finds it mounted and read by every layer, as `stage0/L19` proved it here |
| K11 | Both 3D effects need a colour buffer that can be rendered to as half float, and there is no LDR fallback: a driver without `EXT_color_buffer_float` fails at the first frame rather than degrading (C36). | `grep -n "HalfFloatType" stages/stage0/effects/shutter.js stages/stage0/effects/depth-blur.js`; the device mark reads `ext_float=yes` in `stage0/L18`, measured on this 780M |
| K12 | Content on the 3D canvas is blurred only by this stage's shutter: `data-motion-blur` cannot see a canvas whose content moves under a still transform, and its whole-frame integration has no surface in 0.9.94 (C15, C21). | `grep -rn "data-motion-blur" index.html stages/stage0/void stages/stage0/world stages/stage0/device stages/stage0/beam stages/stage0/hud stages/stage0/gate` is empty, and the film's only accumulation path is the factory of `stage0/effects/shutter.js` (`stage0/L16`) |
| K13 | Every frame that goes through a resolve — the shutter at N≥1 and the blur by depth — is encoded by the exact sRGB transfer (12.92 below 0.0031308, then 1.055·c^(1/2.4) − 0.055), not `pow(1/2.2)`, and not three's own path until stage 8 grades the film (C35, C52). Tone mapping stays `NoToneMapping` while the accumulation path exists: three tone-maps a material only when it is drawn to the canvas, so the shutter's N=0 baseline would take `renderer.toneMapping` and its N≥1 resolve would not (C67). | `grep -n "1.0 / 2.4" stages/stage0/effects/shutter.js stages/stage0/effects/depth-blur.js` finds both resolves; `grep -n "2.2"` finds neither; `grep -rnE "toneMapping\s*[=:]" index.html compositions assets stages --exclude-dir=probes --exclude-dir=runtime --exclude-dir=lib --exclude-dir=snapshots` finds no setter; no still is a colour reference of record before grading |
| K14 | The field's count is not settled: 240,000 boxes is an upper bound, priced at 2.008 capture and 2.197 wall seconds a frame at draft (C34, `stage0/L44`). | The ladder of `stage0/L44`, its runs in [`runtime/costs-claims.json`](../runtime/costs-claims.json) and [`runtime/costs.json`](../runtime/costs.json) (the two-draw record); every later count is compared against it, and stage 3 sets the one it needs |
| K15 | A registry item is metadata until its source is opened; nothing is installed on the strength of a title, a tag or a licence line (C39). | `stage0/L13` records what was read — names, types, titles, tags, licences — and the task that installs one reads its source before it names the item |
| K16 | A media element carries an `id` and a `data-start`. The id-less case fails `check` at error level, though the render is audible (C33, C44). | `npx hyperframes check stages/stage0/probes/pipeline` fails on `media_missing_id`, and `stage0/L37` measures the sound that the message says is silence |
| K17 | Numbers are taken on one lane: a measurement taken beside any other render is void, and `--workers 1` on the hardware GPU is the only setting they can be taken under (C29). | [`runtime/costs-claims.json`](../runtime/costs-claims.json) holds the single-draw lane's runs with their `plan_ms`, [`runtime/costs.json`](../runtime/costs.json) the old two-draw one, and a re-measure states its loneliness the way `stage0/L44` does |
| K18 | The HUD's contrast against the white-out is stage 1's to decide: at 45.65 s the stand-in HUD meets white at 1:1 (`stage0/L18`). | Stage 1's `frame.md` carries the rule, and `npx hyperframes check .` reports the contrast of whatever type it brings |
| K19 | The curve is one object in 3D and is never drawn flat: no layer holds a 2D backdrop, an SVG or a second graph of it, and the beam's 2D line lies on the curve's edge-on projection — within 1 px — at every frame the line is drawn on (C47). | In the film's own code — `grep -rn "TubeGeometry" index.html compositions stages/stage0/void stages/stage0/world stages/stage0/device stages/stage0/beam stages/stage0/hud stages/stage0/gate` — the curve is built once and no copy sits beside it (one hit, the world layer's, since C64); the projection's own extent is measured per frame, as `stage0/L39` reads it in the probe — 0 × 1,033 px at a station against 925 × 1,387 face-on; the layer that draws the beam compares its line against that projection, and a gap above 1 px fails |
