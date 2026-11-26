# Stage 0 · The gate package

What the person is given at a gate, as [`roadmap.md`](../../roadmap.md) · *How a stage is evaluated*
says it: the stretch rendered as a file, a sheet of its stills, the debts still open each with the
stage that pays it, and the questions that are the person's to decide. This is the whole of it.
It is not a claim that the stage is closed: the person's agreement is the last line of the gate,
and nothing here announces it.

## 1 · The stretch and its sheet

| file | what it covers | frames | wall |
|---|---|---|---|
| [`renders/T10-skeleton-0-12s.mp4`](../../renders/T10-skeleton-0-12s.mp4) | the skeleton's first twelve seconds: the void's stars under the field, the beam, the HUD, four marks | 360 | 0.522 s a frame, 187.8 s, 2.8 MB, draft |
| [`renders/T10-skeleton-44-48s.mp4`](../../renders/T10-skeleton-44-48s.mp4) | across the white-out at 45.65 s | 120 | 0.856 s a frame, 102.7 s, draft |
| [`runtime/snapshots/T7.jpg`](../runtime/snapshots/T7.jpg) | one tile per node's hold — 1, 12, 30, 46, 69, 90 s | — | — |

The two spans measure the skeleton itself, since the manifest priced the probes and not this
composition: 0.52 s a frame where four layers show, 0.86 s where the white-out covers them.
**The whole film, projected from these: 2,739 frames × 0.52 to 0.86 = 24 to 39 minutes at draft.**

## 2 · What the stack can do, and what it costs

Both numbers as C29 fixed them, seconds a frame: *capture* is what the layer costs inside the
browser, *wall* is what the film costs to render.

| what | draft capture | draft wall | delivery capture | delivery wall |
|---|---|---|---|---|
| a 2D act — the HUD's decode and its reels | 0.222 | 0.433 | 0.230 | 0.436 |
| a 2D act — the white-out | 0.219 | 0.414 | 0.225 | 0.429 |
| the void — 300 stars, each a streak | 0.267 | 0.477 | 0.260 | 0.471 |
| the field — 2,400 boxes | 0.476 | 0.656 | 0.522 | 0.700 |
| the field — 24,000 boxes | 0.826 | 1.000 | 0.859 | 1.055 |
| the field — 240,000 boxes | 3.448 | 3.623 | 3.504 | 3.698 |
| a fly-through | 0.746 | 0.922 | 0.754 | 0.940 |
| a dive | 1.082 | 1.257 | 1.079 | 1.262 |
| a climb | 0.712 | 0.884 | 0.705 | 0.895 |
| a whip | 0.955 | 1.129 | 0.934 | 1.137 |
| the pull | 0.587 | 0.767 | 0.604 | 0.790 |
| the shutter at four samples | 2.802 | 2.983 | 2.784 | 2.976 |
| the shutter at eight samples | 5.400 | 5.598 | 5.419 | 5.628 |
| blur by depth at 12 px | 0.923 | 1.102 | 0.907 | 1.087 |
| blur by depth at 26 px | 0.908 | 1.086 | 0.909 | 1.098 |

At film scale — 2,739 frames, one thing everywhere, which no film is:

| if the film were | at draft |
|---|---|
| every frame a 2D act | 20 minutes |
| every frame the 2,400-box field | 30 minutes |
| every frame the 24,000-box field | 46 minutes |
| every frame the 240,000-box field | **2 h 46 min** |
| every frame the shutter at four samples | 2 h 16 min |
| every frame the shutter at eight samples | **4 h 16 min** |

Read the table as a price list and not as a plan: the shape of the design decides which rows it
pays, which is stage 1's and stage 3's to choose, and this is what choosing costs.

## 3 · What the stack cannot do

- **Dissolve.** A white flash or a fade to black cannot be made from the registry: both blocks it
  offers are dissolves, and the spine forbids them ([`choices.md`](choices.md) · C2, `stage0/L13`).
  The white-out is a layer's opacity stepped by the table, proved by the 5.1 still in
  [`runtime/snapshots/T5.1.jpg`](../runtime/snapshots/T5.1.jpg).
- **Motion blur the platform will do for you.** `data-motion-blur` blurs an element whose *transform*
  changed; a canvas whose content moves under a still transform is never one, and the whole-frame
  integration has no surface in 0.9.94 (C15, C21). Only the shutter above can blur 3D content, and
  2D content is smeared by drawing it as its own 0.43-frame travel.
- **A driver without `EXT_color_buffer_float`.** Both effects assume a renderable half-float
  target; there is no LDR fallback ([`choices.md`](choices.md) · C36). Present on this 780M,
  unproven anywhere else.
- **A colour-matched resolve.** At N=0 the frame goes through three's own encode; through the
  shutter and the blur, a hand-rolled `pow(1/2.2)` (C35). Cheap to fix, not fixed; stage 8 pays.
- **A half-resolution depth gather.** It exists on paper; the built one is full resolution and
  that is what was priced (C38).
- **Any registry block as it comes.** All four classes were read as metadata and none fits;
  all four are hand-built (C39, `stage0/L13`).
- **Media without an `id`.** It fails `check` at error level (C33, C44) — and the render is *not*
  silent: the id-less act was rendered and it played (`stage0/L37`). What binds is the gate, not
  the sound, so the rule is obeyed for the gate's sake.
- **A second lane.** One GPU: any measurement taken while something else renders is a wrong
  number, and there is no way to repair it afterwards (C29).
- **A cheap 240,000-box field.** 3.45 s a frame is what that count costs; the count is a choice,
  not a constant (C34).

## 4 · What is owed, and who pays

| debt | what is owed | who pays |
|---|---|---|
| C34 | 240,000 instances is an upper bound, not a promise | priced now: stage 3 fixes the count the design needs |
| C35 | the resolves' `pow(1/2.2)` against three's piecewise sRGB | stage 8, when a look is graded against the N=0 baseline |
| C36 | no LDR fallback where the extension is absent | any second render target; stage 10 if the film is rendered elsewhere |
| C37 | `near 0.05` to `far 5000` is a licence to band | stage 3, which owns the camera's real ranges |
| C38 | the half-resolution gather is unbuilt | stage 3, and only if the lane's 26 px misses the budget |
| C39 | the survey read metadata; no item's source was opened | whoever first installs one, from stage 1 on |

## 5 · The questions that are the person's

1. **The field's count.** 240,000 costs 3.6 s a frame at draft. Hold it and pay, cut to 24,000
   (1.0 s a frame), or let stage 3 decide by what the camera actually sees? The reference's own
   count was never measured; ours is a stand-in at one box to a ground column.
2. **Shutter samples.** Four costs 3.76× the same move, eight costs 7.24×; the smear's length is
   0.43 of a frame either way, and the samples only smooth its edge. Is the smoother smear worth
   the 7.24?
3. **The blur's radius.** 12 px and 26 px are the same price, so this is a look and not a budget.
   Which do we want?
4. **The spine's flashes.** The capture has two whites (63.3 and 73.3 s) and two blacks (29.5 and
   64.8), where [`AGENTS.md`](../../../AGENTS.md)'s spine names one of each (C4). Which does our
   film keep?
5. **The registry.** All four classes are hand-built. Do we build them and move on, or should
   stage 1 spend a day looking again before it commits?
6. **The HUD against the white-out.** At 45.65 s the stand-in HUD meets white at 1:1
   (`stage0/L18`). Stage 1 decides the type; does the person want the rule set now — the HUD
   survives the white-out, or the white-out covers it?

## 6 · What this package rests on

- **A frame asked on its own equals the same frame played in order** — five rows, byte for byte:
  `stage0/L15` (device), `L23` (the skeleton, three ways), `L32` (void), `L33` (beam-post),
  `L34` (both effects' acts).
- **The table is the only clock** — one row moved twice moved the film (`stage0/L20`), and the
  layers read the frame from the table rather than a copy (`stage0/L35`).
- **The stack's order is not reordered** — `stage0/L19`.
- **Nothing captured from the reference is used** — K5, and `stage0/L22` for the film's own code.
- **The costs** — [`runtime/costs.json`](../runtime/costs.json), 58 kept runs and 6 discarded
  warm-ups in one lane, both qualities, medians of the pairs the manifest asked for.
