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

_Written as the stage closes, by T9.1._
