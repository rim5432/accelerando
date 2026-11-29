# Stage 5 · The proof (slots 11–18)

Entry point for stage 5. Read this before the reports: it says what exists, what is accepted, and
where the open items are. The mount batch's audit ran (`L51`–`L58`); its bench — requests, build
reports, rehearsal mirrors and the reconciles — left with the period (`C45`), and the numbers it
produced stay in the log.

## Layers

| layer | where | state |
|---|---|---|
| probes | `probes/` | complete and committed; the design record for the eight devices |
| slice | `slice-s12/` | one 144-frame vertical slice for s12; evidence, not the accepted shot |

No slot is accepted. The log's audit rows are the acceptance record, not a baseline and not a freeze.

## What exists now

- The eight devices are in the film stack, each with a `camera.path` row and a device row in
  `film/layers/world.html` (commits `fe0496c`, `9e940ab`, `abe2e50`).
- Two continuous drafts tile the whole block with no seam at f1728 — 608 f / 20.266667 s /
  27,044,580 B (segA, s11–s14) and 704 f / 23.466667 s / 25,237,917 B (segB, s15–s18); both
  readings stand in the log (`L57`–`L58`).
- Every slot still carries an open row in the audit: s11 fan, s12 16 stations, s13 exposure, s14
  band silhouette, s15 detail scale, s16 island beat missing by design, s17 missing green disc,
  s18 terrain stand-in.

## s11 · the only slot in the single-scene loop

v15 is the first attempt with visible fork levels and joint dots (187 nodes, 5.17 × 10.88 u;
seed 1133), but it is not the reference tree: the canopy reads sparse and vertical, the crown top
sits at about 38 % of frame against 038's 27 %, and the lower-left quadrant is bare.

The hold-brightness line is blocked at the layer level, not the device level: with the tree hidden,
void + HUD already reads mean luma 13.5 against 039's 8.5 (1.59×). No device tint can bring the
combined hold under 1.6× of 039. Against 038 (12.9) v15 reads 15.4 (1.19×). The reference choice
(038 arrive vs 039 hold) and a per-slot void gain are open decisions, recorded in the audit
(`L51`–`L58`).

## Documentation map

| question | document | role |
|---|---|---|
| why stage 5 exists, what it covers | [`design/plan.md`](design/plan.md) | authoritative intent |
| what it must obey | [`design/constraints.md`](design/constraints.md), [`design/rationale.md`](design/rationale.md) | authoritative constraints |
| what was decided | [`design/choices.md`](design/choices.md) | decision ledger |
| what stands in each slot | [`design/space.md`](design/space.md) | set design |
| how each slot is shot | [`design/camera.md`](design/camera.md) | camera design |
| how it should look | [`design/aesthetic.md`](design/aesthetic.md) | look brief |
| correspondence with the original | [`design/evidence.md`](design/evidence.md) | design-time reading |
| what ran, in order | [`runtime/log.md`](runtime/log.md) | append-only log |

**Authority order.** If two accounts disagree, the audit rows (`L51`–`L58`) win over `design/`;
a design page states intent, the log states what ran. A lower page is stale evidence, not a second
opinion.

## Boundaries

- Stage 5 commits are path-scoped to `stages/stage5/**`, plus the s11 device file
  `film/devices/search-tree.js`. Other stages may move `HEAD`; their dirty files are not stage 5.
- Root-level `beam.js`, `hud.js`, `film/audio/`, `.waveform-cache/` and the `.git-*msg*` files are
  another session's scatter; leave them alone.
- The one GPU lane is `snapshots/lane.ps1`. One render at a time.

## Order of work

s11 → s12 → s13 → s14 → s15 → s16 → s17 → s18, one at a time. One scene is done only when its
audit row reads clean; until then the record keeps saying it is open.
