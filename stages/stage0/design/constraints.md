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
| K2 | Every frame is computed from its time alone: nothing carried from the frame before, seeded randomness only, no clock. | The seek test, T7.6, finds no differing pixel; `grep -rnE --include=*.html --include=*.js --include=*.mjs --exclude-dir=probes "Math\.random|Date\.now|performance\.now" index.html compositions assets stages` is empty |
| K3 | Every layer reads one timing table. In this stage the table holds stand-in rows. | Change one row of the table: every layer's frames move |
| K4 | The layers are mounted in `index.html` in the stack's order — void, device, beam, HUD, the white-out — and the order is named in a comment at the top of the file. | The order of the layers in `index.html` equals the comment |
| K5 | Nothing captured from the reference is used: no file, frame or sound under `reference/` is referenced by the film — `index.html`, `compositions/`, `assets/` or a stage's features. | `grep -rn --include=*.html --include=*.js --include=*.mjs --include=*.css "reference/" index.html compositions assets stages` is empty |
| K6 | A probe stays under `stages/stage0/probes/`, and the film does not import it. | `grep -rn --include=*.html --include=*.js --include=*.mjs --include=*.css "probes/" index.html compositions assets stages --exclude-dir=probes` is empty |

## Hands on

_Drafted with the design; confirmed, corrected or added to as the stage closes._

K1 to K5 above are the film's definition, made this stage's own: the stages after cite them as
`stage0/K1`, and they hold on after this stage closes. What this stage builds for them:

| ID | Constraint | Check |
|---|---|---|
| K7 | Each layer is proven at the target format with the effect it wears, and its cost at draft and at delivery is a row in the log — the five stand-ins together by the skeleton's receipt (`stage0/L18`), and each layer's own receipt written by the stage that builds it | Stage 1's `choices.md` names those rows where it rests on one |
| K8 | The shutter on the 3D canvas and the blur by depth are each built once, under this stage's folder, with their cost; every later layer uses them and builds none | A later task that rebuilds one is a change to this row |
| K9 | The camera is posed by closed forms — one scheme, a pure function of the act and its progress, realised as one function per move — and each of its moves has its cost in the log | Stage 2's camera builds on the scheme, and starts again only where the design's differs |
| K10 | The timing table stands at its path under this stage's folder, with stand-in rows, until the design's generator replaces them | Stage 2's T1 finds it mounted and read by every layer, as `stage0/L19` proved it here |
