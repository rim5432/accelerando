# Stage 0 · Gate Index

This is an index of artifacts and not a design document (`stage0/C46`); no decision is made in it.
Every number below traces to a log row or to `runtime/costs-claims.json`; the index settles nothing.

## Watch

`renders/` is gitignored: these clips are local artifacts of this machine, not committed files, and
they regenerate on render (`stage0/L36`, `stage0/L47`, `stage0/L50`, `stage0/L52`, `stage0/L53`).

| Clip | Duration · frames · size | What it shows |
|---|---|---|
| `renders/T10-skeleton-0-12s.mp4` | 12.000 s · 360 frames · 2,890,393 B | The opening stretch, four layers showing, draft, single-draw path (`stage0/L36` · `stage0/C56`) |
| `renders/T10-skeleton-44-48s.mp4` | 4.000 s · 120 frames · 1,152,896 B | The white-out held over everything — the gate layer's hard step, not a dissolve (`stage0/L36` · `stage0/L17`) |

Probe receipts, same lane, draft, hardware GPU, no audio:

| Clip | Duration · frames · size | What it proves |
|---|---|---|
| `renders/T7-skeleton.mp4` | 3.000 s · 90 frames · 629,798 B | Root declares 1080 × 1920, 30 fps; first three seconds on the single-draw path (`stage0/L18`) |
| `renders/probe-ride-8s.mp4` | 8.000 s · 240 frames · 544,279 B | One ride between three stations; sky screen layer holds still while u changes (`stage0/L47`) |
| `renders/probe-moves-13s.mp4` | 13.200 s · 396 frames · 2,933,169 B | Eleven camera acts of 1.2 s on one draw path (`stage0/L50`) |
| `renders/probe-follow-8s.mp4` | 8.800 s · 264 frames · 2,922,209 B | Four follow behaviours: chase, spring, lead, bank (`stage0/L52`) |
| `renders/fit-gates-66-75.mp4` | 9.000 s · 270 frames · 3,022,933 B | The 66–75 s stretch crosses both colour gates. `stage0/L53` wrote its clip to `work/fit/`; this `renders/` copy duplicates that clip and has no row of its own |

## Sheets

Still receipts under `stages/stage0/runtime/snapshots/`; each proves the row it is filed under.

| Sheet | Size | What it proves |
|---|---:|---|
| `T7.jpg` | 82,889 B | Six instants across the 91.3 s skeleton; the single-draw receipt — t marks and `ext_float=yes` on every layer, no retrace counter (`stage0/L17`) |
| `T13.1.jpg` | 310,308 B | Six of the eleven moves, spread with their certificates (`stage0/L49`) |
| `T13.2.jpg` | 111,638 B | The translations: DOLLY IN/OUT, TRUCK, BOOM against the static base (`stage0/L49`) |
| `T13.3.jpg` | 109,194 B | The rotations and the lens: ARC, PAN, TILT, ROLL, ZOOM, DOLLY ZOOM (`stage0/L49`) |
| `T13.4.jpg` | 203,961 B | TRUCK, BOOM, PAN, TILT together at half scale — subject slides, camera does not travel (`stage0/L49`) |
| `T14.1.jpg` | 193,101 B | One object bound to one camera: chase, spring, lead, bank (`stage0/L51`) |
| `fit-table.jpg` | 364,788 B | The design's 22 window starts and the three gates against the timing table (`stage0/L53`) |
| `T11.1.jpg` | 50,773 B | The curve as one 3D object in four poses: station, ride, reveal, hold (`stage0/L39`) |
| `T3.5.jpg` | 213,913 B | The three box loads, the particle cloud, the moves and the two blur radii side by side (`stage0/L15`) |
| `T3.7.jpg` | 71,815 B | The five device moves: fly, dive, climb, whip, pull (`stage0/L15`) |
| `T12.1.jpg` | 51,690 B | The ride probe: one curve, three stations, the camera riding between them (`stage0/L46`) |

## Costs

Single-draw lane, one worker, hardware GPU, 30 fps; capture / wall seconds per frame, kept run
(`runtime/costs-claims.json` · `stage0/L44` · method `stage0/C29`). The two-draw record stays in
`runtime/costs.json` (`stage0/L48`).

| Item | Source row | Draft capture / wall | Delivery capture / wall |
|---|---|---:|---:|
| 240,000 boxes | `device-boxes-240000` · T3.2 | 2.008 / 2.197 | 1.908 / 2.092 |
| 24,000 boxes | `device-boxes-24000` · T3.2 | 0.520 / 0.699 | 0.546 / 0.736 |
| fly | `device-fly` · T3.7 | 0.436 / 0.613 | 0.434 / 0.623 |
| dive | `device-dive` · T3.7 | 0.615 / 0.801 | 0.600 / 0.799 |
| climb | `device-climb` · T3.7 | 0.462 / 0.650 | 0.415 / 0.602 |
| whip | `device-whip` · T3.7 | 0.559 / 0.741 | 0.518 / 0.717 |
| pull | `device-pull` · T3.7, T3.8 | 0.396 / 0.579 | 0.395 / 0.582 |
| shutter N=4 | `device-fly-s4` · T5.5, T5.6 | 1.612 / 1.795 | 1.620 / 1.817 |
| shutter N=8 | `device-fly-s8` · T5.5, T5.6 | 3.155 / 3.368 | 3.115 / 3.339 |
| depth blur 12 px | `device-dof-a` · T5.7 | 0.562 / 0.755 | 0.561 / 0.749 |
| depth blur 26 px | `device-dof-b` · T5.7 | 0.555 / 0.742 | 0.561 / 0.749 |

Projection: over 2,739 frames the two measured stretches project to 17–27 minutes for the film at
draft (`stage0/L36`).

## What the stack cannot do

Open debts, each with its payer (`stage0/design/choices.md`).

- **C34** — 240,000 instances is an upper bound, not a promise; the ladder is priced, nothing external settles it. Pays: stage 3's device layer, if the top misses the budget.
- **C35** — closed in stage 0: both resolves now use the exact sRGB transfer (`stage0/C52`). Not open; recorded so the row is not mistaken for one.
- **C36** — both effects assume a renderable half-float target; no LDR fallback exists. Pays: stage 10 (delivery), before the film renders on another driver.
- **C37** — the probe's near/far ratio amplifies far-plane quantisation; a nearer camera or longer throw could band. Pays: stage 3's device layer, which owns the real ranges.
- **C38** — the half-resolution blur variant exists on paper only; the priced path is full resolution. Pays: stage 3's device layer, only if the 26 px number misses the per-frame budget.
- **C39** — the registry survey read metadata only; no item's source was reviewed. Pays: the first task that installs one; stage 1 decides whether any is used.
- **C49** — every curve number in the probe is a stand-in; the reference's curve was never fitted. Pays: stage 1 (clock and shape with the node table) and stage 2 (camera pose), whichever needs a number first.
- **C53** — the depth focus pull is not rendered, and no frame carries both shutter and depth blur. Pays: stage 3's device layer, which owns the arrival.
- **C54** — every shutter frame at N≥1 resolves a single-sample target; moving edges are not antialiased. Pays: stage 8's final-quality render, which chooses supersampling or an MSAA resolve.
- **C62** — stills taken before the one-draw path are to be re-photographed; the seam is re-tested at 20–30 s and at the 240,000 load. Pays: stage 2's slice.

## The six questions

One line each; the row that settled or took it. Numbers are not restated here (`stage0/design/plan.md` · *What the person decides*).

1. **The field's count** — handed to stage 3 as a debt · `stage1/C36`.
2. **The shutter's samples** — handed to the wearing layer as a debt · `stage1/C37`.
3. **The blur's radius** — settled here as a look · `stage1/C31`.
4. **The spine's flashes** — settled: one white, one black, both hard steps · `stage1/C39`.
5. **The registry** — answered: no second look; a block is read before it is trusted · `stage1/C35`.
6. **The HUD against the white-out** — settled: the HUD is covered by the white · `stage1/C31`.

## Reading order

1. `stage0/design/constraints.md` · K11–K18 — the limits in force, each with its check.
2. `stage0/design/choices.md` · C34–C39, C49, C53, C54, C62 — the debts and their payers; C46 on why this index is not a sixth document.
3. `stage0/runtime/log.md` · L15, L17, L18, L36, L39, L44, L46–L53 — the rows the clips and sheets cite.
4. `stage0/runtime/costs-claims.json` — the single-draw lane's runs; `costs.json` the two-draw one.
5. The Watch clips, then the Sheets, in the order above.

## What remains

Nothing to sign: the package is the reading, and the costs stand as the record (`stage0/C66`,
`stage0/L57`).
