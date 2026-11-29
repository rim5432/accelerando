# Stage 2 · Gate Index

This is an index of artifacts, not a design document ([`../design/choices.md`](../design/choices.md) ·
C57); no decision is made in it. Every number below traces to a row of [`log.md`](log.md); the
index settles nothing. The gate was read on 2026-11-27 under the person's delegation of the night
before ([`../design/choices.md`](../design/choices.md) · C42): the package is the record, nothing in it
is the person's agreement, and the expression — the stretch at speed — is theirs to read when they
choose.

## Watch

`renders/` is gitignored: these clips are local artifacts of this machine, not committed files, and
they regenerate on render ([`log.md`](log.md) · L19, L22, L23).

| Clip | Duration · frames · size | What it shows |
|---|---|---|
| `renders/stage2-slice.mp4` | 6.933 s · 208 frames · 36.8 MB | The slice — the burst and the crash at the Perceptron, its hold, the change, the crash at Deep Blue and its hold — against the temp track, from a start on the audio's grid (L19, L22, L24, L25, L26, L27) |
| `renders/stage2-whole.mp4` | 91.3 s · 2739 frames · 55.3 MB | The whole film as the root mounts it, at delivery quality, one worker: the slice where it sits, the flat animatic elsewhere (L23, L24; not re-rendered on L25's revision, while stage 3's session holds the tree) |

## Sheets

Still receipts under [`snapshots/`](snapshots/) and [`bar/`](bar/); each proves the row it is filed
under.

| Sheet | What it proves |
|---|---|
| [`T5.5.jpg`](snapshots/T5.5.jpg) | The arrival: the blink, the coil, the dash, the swing onto the slab, the crash, the draw-back, the close-up (L18, L22) |
| [`T8.jpg`](snapshots/T8.jpg) | The odometer and the decoder (L17) |
| [`T9.1.jpg`](snapshots/T9.1.jpg) | The shutter's tiers through a dash and a draw-back (L18) |
| [`T12.1.jpg`](snapshots/T12.1.jpg) | The Perceptron's hold: pulses along the wires, the amber of failed guesses, two swings, the wave (L19) |
| [`T12.2.jpg`](snapshots/T12.2.jpg) | Deep Blue's hold at the game's own position: the machine's ring whole on f5, the bishop landed under it, the champion's ring open on that square with the pawn charging, the pawn in the ring, the rook's run up the e-file, the rook on e7 with the queen gone (L19, L27) |
| [`T12-blurred.jpg`](snapshots/T12-blurred.jpg) | Each hold blurred with 24 px: the line and the amber, the ring and the lifted token (L19) |
| [`perceptron-boom.png`](snapshots/perceptron-boom.png) | The crash's band at f130: the head white-hot, the rings crossing the slab and the spokes on the front (L25) |
| [`perceptron-boom-band.png`](snapshots/perceptron-boom-band.png) | The crash's band as the annulus: one red band as wide as the frame at 3.8, the flash at the head, the spokes outside it (L26) |
| [`sky-thinned.png`](snapshots/sky-thinned.png) | The Perceptron at 5.65: the sky thinner about the slab, the stars behind its face gone, no rim (L26) |
| [`handoff.jpg`](handoff.jpg), [`flythrough.jpg`](flythrough.jpg) | The two probes (L20) |
| [`perceptron-agreed.png`](bar/perceptron-agreed.png), [`deepblue-agreed.png`](bar/deepblue-agreed.png) | The two stills the person agreed to (L11) |
| [`perceptron-slice.png`](bar/perceptron-slice.png), [`deepblue-slice.png`](bar/deepblue-slice.png) | The same two nodes as the slice builds them, f202 and the last frame f303, both off the shipped clips (L21, L25, L27, L28, L35) |
| [`deepblue-take.png`](snapshots/deepblue-take.png) | Deep Blue at 9.433: the pawn landing on f5 as the bishop is lifted clear of it, the machine's light gone from the square (L27) |
| [`perceptron-learn.png`](snapshots/perceptron-learn.png) | The Perceptron at 6.9, the frame it sorts: the rule and its light green, the cell lines flushed, every wire green under its load, the wave out over the face, and "Got it." under the film's subtitle (L28) |
| [`deepblue-glide-start.png`](snapshots/deepblue-glide-start.png), [`deepblue-glide-mid.png`](snapshots/deepblue-glide-mid.png), [`deepblue-glide-end.png`](snapshots/deepblue-glide-end.png) | Slot 3's dolly into the play, 8.8, 9.6 against 10.133: the board whole at the push's landing; the champion's pawn in the ring as the near rank leaves the bottom; and the machine's rook on e7 at ×2.13, the ring closed about it — the rings and the pieces the only thing that grew, with the head's line still cooling under its dot at 8.8 and 9.6 (L31, L35) |
| [`deepblue-win-note.png`](snapshots/deepblue-win-note.png) | Deep Blue at 10.0: the rook on e7, the taken piece gone, and **AI wins.** under the copy — the win said at the frame it happens and still standing at the cut (L34); off the shipped clip |
| [`perceptron-close.png`](snapshots/perceptron-close.png) | The same device at 5.6, at the material's own scale: the capsule swinging with the line, a pool and a spill on every ring, the tubes' 20×48, the face's three tiers, the board filling the frame at 1.12 (L28) |

## Costs

Delivery quality unless said; capture and wall seconds a frame where both were taken
([`costs.json`](costs.json) · L20, L22).

| What | Seconds a frame | Where |
|---|---|---|
| The ride at ×3.3 on the film's curve — the handoff probe | 0.33 / 0.87 | `handoff-ride` · L20, L22 |
| The pull-back from the line to the curve, the shutter at eight instants | 1.76 / 2.31 | `handoff-pull` · L20, L22 |
| A fly-through over 240,000 columns, the blur by depth | 2.08 / 3.03 | `flythrough-blur` · L20 |
| The same fly-through, the shutter at eight instants and the blur in each | 14.24 / 15.20 | `flythrough-both` · L20 |
| The slice's sweep — 13 frames of the render command, one worker, `--crf 0`, its start included | 3.51 | L22 |
| A hold — 12 frames of the same | 2.72 | L22 |
| The whole film at delivery quality — 2739 frames in 374 s, wall | 0.137 | L23, L24 |

## *Done means*, each line with what shows it

| Line of [`plan.md`](../design/plan.md) | What shows it |
|---|---|
| Each row in force holds, and its check has run | L21, L22: the rows' commands, word for word |
| Order and rhythm checked by measurement before a device is built (`K14`); the two stills seen and agreed before one is built to them (`K15`) | L9, L10, L11 |
| The two nodes and the change play at speed across every layer, against the temp track, and read as one shot | The clip with its sound: twelve pulses within 0.009 frames (L19); read frame by frame as one shot under the delegation (L22). Watched at speed by the person: no (`C42`) |
| The seek test at every event of the change has its row | L21; L22 — the fault at f240 and its fix |
| The hardest move has its cost at delivery quality in the log, and its frames under `runtime/` | L20; [`handoff.jpg`](handoff.jpg), [`flythrough.jpg`](flythrough.jpg) |
| `npm run check` is clean | 0 errors, 12 warnings, all outside the slice (L22); 0 errors, 9 warnings on L26's build |
| Every debt a row of `choices.md` naming its payer; every debt this stage pays has its line's row | `C17`, `C26`, `C31`, `C37`, `C42`, `C53`, `C58`; L4, L10, L17, L18, L19, L21 |
| Every `E` row of [`../design/scaffold.md`](../design/scaffold.md) is retired, none, or standing with its payer | `scaffold.md` · E1–E19: ten retired, eight none, one standing (E2, stage 9); E1's root copies stood until L59, then were deleted — the count read eight, nine, two in the interval (`C126`); the Check column run — 41 commands, 38 pass and E2's 3 fail for the track that stands (L58, L59, L60); rule `X` reads the shape |

## Open debts and their payers

Every row of kind *debt* in [`../design/choices.md`](../design/choices.md).

- **C42** — the person's look at what the stage built from T8 on. Pays: the person, on their return;
  what they overturn is a row of its own.
- **C53** — what the stage leaves owed: the reveal's stand — the film's sky is a solid white block
  from ×1/15 in — and the nearest bands cover the curve at ×1/75 (stage 6); the slab crosses the HUD's
  band for three frames of its sweep, and the subtitle's reading floor meets stage 3's first windows
  (stages 3–5); a depth blur inside the slice is not worn (T9.3).
- **C31** — what T5 left owed: the camera lines not built (fly, dive, climb, whip, pull, a lagging
  follow) are read by the stage that builds a node (stages 3–5); the sky's box beyond ×0.34, which
  the reveal reaches (stage 6). Its shutter tier was paid here (L18).
- **C37** — what the new grammar leaves owed: the rewind's last stand, ×5 at the origin (stage 6);
  the dashes of the wall, where the stations are under a unit apart (stages 4 and 5); the roll out
  of 1997 (stage 3). Its HUD clause and its park were paid here (L17, L19).
- **C17** — the head on the black gate. Pays: stage 5, which builds slot 17.
- **C26** — the two stand-in devices and the sphere head: paid here (L18, L19). Its edges are not:
  see `C58`.
- **C58** — a face's edge: the devices' outlines are drawn lines in `wire`, and the look
  asks a plane's edge a single pixel darker. Pays: stage 3, with the first device it builds.

## The questions

Expression, and only what a number cannot say ([`../../roadmap.md`](../../roadmap.md) · *What the
person is given*):

1. Does the acceleration read — does the head burst, speed up and hit?
2. Does each device perform its verb — does a line that carries its wrong rings over read as a
   machine learning from failed guesses; do three moves under a white ring and a grey one read as a
   game won?
3. Does the scene land, against the reference's energy, and as one shot?

## Reading order

1. [`../design/constraints.md`](../design/constraints.md) · the rows in force and the hands on, each
   with its check.
2. [`../design/choices.md`](../design/choices.md) · `C43`–`C94` — the night's decisions and
   the debts; [`../design/rationale.md`](../design/rationale.md) to each.
3. [`log.md`](log.md) · L17–L39 — the rows the clips and sheets cite.
4. [`../design/aesthetic.md`](../design/aesthetic.md) · the two slots, read to the build.
5. The two clips, then the sheets, in the order above.

## What remains

Nothing to sign: the package is the reading
([`../../roadmap.md`](../../roadmap.md) · *How a stage is evaluated*). The person's reading of the
expression is owed (`C42`); what they overturn is a row of the stage then open. Stage 3 is the next
container, opened when its work starts; its tasks are cut when it opens.

