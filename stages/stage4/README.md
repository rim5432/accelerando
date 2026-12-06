# Stage 4 · The second act (slots 6–10)

Entry point for stage 4. Read this before the reports: it says what exists, what stands, and the
one row the stage still owes. The five windows are built and each has been read on its own drafts;
the act as a whole has not been played at speed, and that gate is the stage's only unwritten row.

**Now (2026-12-03).** Slot 10's last two reads — “the medal model's precision is a problem, and the fade-in and fade-out are abrupt” and
“let's add that red English note too — a Nobel note to stress it” — are answered by a printed coin and an
inscription set beside it (`C87`, `C88`, `L69`), and the person's “very good, stage 4 is about done” reads the
five windows as done (`L70`). What stands is in the film on the trunk: the five devices, the systems
they changed and the HUD's note, landed `d3f1b1f` (`L63`) and worked on the trunk itself since
(`L64`–`L69`). What is not: the gate — one draft from f496 to f1120, played against the temp track,
and the person's read of it ([`policy.md`](design/policy.md) · *Standing*).

## Layers

| layer | where | state |
|---|---|---|
| probes | [`probes/`](probes/) | the eight probes, each its own project — `index.html`, `probe.json`, no `film/` subtree (`scaffold.md` · E1–E7, retired) |
| worktree | `films/wt5/` (branch `stage/4-wt5`) | the last sandbox; merged into the trunk at `d3f1b1f` (`L63`), left on disk with edits of its own; nothing left to land |
| snapshots | [`snapshots/`](snapshots/) | harnesses: `tunnel.mjs` (slot 9's twenty lines, `PASS`), `seams.mjs`, `sleeve.mjs`, `frame.py`, `measure.py`, `pipe.py` |
| runtime | [`runtime/log.md`](runtime/log.md), `runtime/snapshots/` | `L1`–`L70`; the stills each round read |
| stage dossier | [`reference/nodes/stage4/`](../../reference/nodes/stage4/README.md) | five node folders — set, camera, evidence, numbers — and the act's shared space and evidence notes |

No slot is frozen as a baseline; the log's rows are the acceptance record, not a freeze.

## What exists now

- **Slot 6 · Transformer** — `film/devices/transformer.js` and `film/systems/sprites.js`: eleven
  word-nodes on an oval lying on the world, the attention a real encoder gives them woven into a
  dome, six layer passes round the row, the intake drawn as words sucked onto the arcs, and
  `it means animal` at 32 px on the crown (`C39`–`C42`, `C46`, `C53`, `C74`; `L2`, `L12`–`L15`,
  `L21`–`L22`, `L26`, `L52`).
- **Slot 7 · GPT-3** — `film/devices/column.js`: the person's spiral, eighteen helical threads
  round the trail's line, 480 lights climbing them, and the steady seconds carrying a red storm on
  the threads themselves — two currents, thread-to-thread arcs, 96 sparks, a white-hot filament at
  each crest, `Scaling Law` set on the weave, the camera trembling under it (`C42`, `C47`, `C54`,
  `C75`; `L3`, `L8`, `L20`, `L27`, `L40`, `L53`–`L56`).
- **Slot 8 · ChatGPT** — `film/devices/panel.js` with `camera.head`: a glass panel in the station
  band, the question typed one glyph a frame, the head falling onto the voice socket at the field's
  left end and rising back before the card goes, the reply's last run `anyone's hands.` in ember
  over its own wash, the run and the socket beating three times together (`C12`, `C58`, `C73`,
  `C76`–`C79`; `L4`, `L6`, `L23`, `L57`–`L61`).
- **Slot 9 · Aurora** — `film/devices/racks.js` with `makeCurveTrail`, `pathAt` and `stand roll` in
  `camera.js`, and `FADE.s09`: the tunnel of rack courses lit all round, the window's dashes rising
  into its mouth, the vapour field, the spark burst and the stream up the trail, the heart of 6,200
  grains at the far end, `More GPUs!` in `ember` (`C13`, `C56`, `C61`–`C72`, `C80`–`C81`; `L5`,
  `L24`, `L42`, `L45`, `L47`–`L51`, `L62`).
- **Slot 10 · AlphaFold** — `film/devices/chain.js`, the coin in `film/layers/world.html`, its face
  in `film/devices/nobel-medal-face.js`, the slot's note in `film/notes.js`, and the note's `place`
  in `film/systems/hud.js` / `film/layers/hud.html`: the chain standing where the camera lands and
  folding into its own knot, the head thrown out bare to the tangle's right and climbing out on a
  wake it draws itself, the chemistry medal printed from the person's own reference and settling
  into the lower-right corner, `THE NOBEL PRIZE` / `IN CHEMISTRY` right-aligned against it (`C14`,
  `C45`, `C55`, `C59`–`C60`, `C63`, `C82`–`C88`; `L7`, `L25`, `L41`, `L44`, `L46`, `L64`–`L69`).

## Documentation map

| question | document | role |
|---|---|---|
| why stage 4 exists, what it covers | [`design/plan.md`](design/plan.md) | authoritative intent |
| what it must obey | [`design/constraints.md`](design/constraints.md), [`design/rationale.md`](design/rationale.md) | authoritative constraints, `K1`–`K23` |
| what was decided | [`design/choices.md`](design/choices.md) | decision ledger, `C1`–`C89` |
| which period claims what | [`design/policy.md`](design/policy.md) | the periods, `P1`–`P2` |
| what the exits are | [`design/scaffold.md`](design/scaffold.md) | `E1`–`E7`, retired at `T7` |
| what stands in each slot | [`reference/nodes/stage4`](../../reference/nodes/stage4/README.md#the-acts-space) | set design, per node |
| how each slot is shot | [`reference/nodes/stage4`](../../reference/nodes/stage4/README.md) | camera design, per node |
| correspondence with the original | [`reference/nodes/stage4`](../../reference/nodes/stage4/README.md#the-acts-evidence-notes) | design-time reading, per node |
| how it should look | [`design/aesthetic.md`](design/aesthetic.md) | look brief, `A1`–`A74` |
| what ran, in order | [`runtime/log.md`](runtime/log.md) | append-only log |

**Authority order.** If two accounts disagree, the log's rows win over `design/`; a design page
states intent, the log states what ran. A lower page is stale evidence, not a second opinion.

## Boundaries

- Stage 4's commits are path-scoped to `stages/stage4/**`, plus the files its windows built:
  `film/devices/transformer.js`, `column.js`, `panel.js`, `racks.js`, `chain.js`,
  `nobel-medal-face.js`, and the systems and layers it changed — `film/systems/{curve,camera,void,
  sprites,hud}.js`, `film/layers/{world,hud}.html`, `film/notes.js`, `film/timing.js`,
  `STORYBOARD.md`. Other stages may move `HEAD`; their dirty files are not stage 4's.
- `index.html`, `reference/nodes/stage6/*`, `stages/stage5/probes/_device-contract/*`,
  `stages/stage6/*` and the edits inside `films/wt5` are other lines' work; leave them alone.
- One render at a time.

## Order of work

`T1`–`T7` are done (`L1`–`L34`); the five windows are built and each read (`L52`–`L69`). The gate is
next: one draft f496–f1120 against the temp track, and the person's read. When it is read, the debts
each `C` row names are the mount's (`C19`, `C20`); until then the record keeps saying the stage is
open.
