# Stage 5 · The proof (slots 11–18)

Entry point for stage 5. Read this before the reports: it says what exists, what is accepted, and
where the open items are. The per-slot failures live in [`mount/OPEN-ISSUES.md`](mount/OPEN-ISSUES.md);
the mount ledger is [`mount/ledger.md`](mount/ledger.md).

## Layers

| layer | where | state |
|---|---|---|
| probes | `probes/` | complete and committed; the design record for the eight devices |
| mount | `mount/` | all eight slots mounted in the film's five-layer stack; two continuous drafts (`segA`, `segB`); **none accepted** |
| single-scene loop | `mount/iterations/s11/` | s11 only; latest attempt v15; still open |
| slice | `slice-s12/` | one 144-frame vertical slice for s12; evidence, not the accepted shot |

No slot is accepted. `OPEN-ISSUES.md` is the acceptance record, not a baseline and not a freeze.

## What exists now

- The eight devices are in the film stack, each with a `camera.path` row and a device row in
  `film/layers/world.html` (commits `fe0496c`, `9e940ab`, `abe2e50`).
- Two continuous drafts tile the whole block with no seam at f1728:
  - `mount/renders/segA-s11-s14-draft.mp4` — 608 f / 20.266667 s / 27,044,580 B
  - `mount/renders/segB-s15-s18-draft.mp4` — 704 f / 23.466667 s / 25,237,917 B
- Every slot still has an open row in `OPEN-ISSUES.md`: s11 fan, s12 16 stations, s13 exposure,
  s14 band silhouette, s15 detail scale, s16 island beat missing by design, s17 missing green disc,
  s18 terrain stand-in.

## s11 · the only slot in the single-scene loop

`mount/iterations/s11/ref-vs-v15.jpg` is the current reference (038) beside v15 at hold.
v15 is the first attempt with visible fork levels and joint dots (187 nodes, 5.17 × 10.88 u;
seed 1133), but it is not the reference tree: the canopy reads sparse and vertical, the crown top
sits at about 38 % of frame against 038's 27 %, and the lower-left quadrant is bare.

The hold-brightness line is blocked at the layer level, not the device level: with the tree hidden,
void + HUD already reads mean luma 13.5 against 039's 8.5 (1.59×). No device tint can bring the
combined hold under 1.6× of 039. Against 038 (12.9) v15 reads 15.4 (1.19×). The reference choice
(038 arrive vs 039 hold) and a per-slot void gain are open decisions, recorded in `OPEN-ISSUES.md`.

Attempt history and numbers: [`mount/iterations/s11/README.md`](mount/iterations/s11/README.md).

## Documentation map

Each slot has one request (`mount/requests/sXX.md`), one build report in a batch
(`mount/report-*.md`), one measured check (`reconcile/after/sXX.md`), and one acceptance row in
`mount/OPEN-ISSUES.md`. Do not add a new status page; this page is the only state page.

| question | document | role |
|---|---|---|
| why stage 5 exists, what it covers | [`design/plan.md`](design/plan.md) | authoritative intent |
| what it must obey | [`design/constraints.md`](design/constraints.md), [`design/rationale.md`](design/rationale.md) | authoritative constraints |
| what was decided | [`design/choices.md`](design/choices.md) | decision ledger |
| what stands in each slot | [`design/space.md`](design/space.md) | set design |
| how each slot is shot | [`design/camera.md`](design/camera.md) | camera design |
| how it should look | [`design/aesthetic.md`](design/aesthetic.md) | look brief |
| correspondence with the original | [`design/evidence.md`](design/evidence.md) | design-time reading |
| what each slot was asked to build | `mount/requests/s11.md` … `s18.md` | brief |
| what was built | `mount/report-s11-s12.md` … `report-s18.md` | build record |
| what was measured after mounting | `reconcile/after/s11.md` … `s18.md` | measurement |
| what is still wrong or accepted | [`mount/OPEN-ISSUES.md`](mount/OPEN-ISSUES.md) | **sole acceptance record** |
| what landed in the film | [`mount/ledger.md`](mount/ledger.md) | mount inventory |
| what changed against the reference | [`mount/delta-mount.md`](mount/delta-mount.md) | measured delta |
| where writes are allowed | [`mount/film-boundary.md`](mount/film-boundary.md) | write boundary |
| what ran, in order | [`runtime/log.md`](runtime/log.md) | append-only log |
| what s11 has tried | [`mount/iterations/s11/README.md`](mount/iterations/s11/README.md) | attempt log |

**Authority order.** If two pages disagree, `OPEN-ISSUES.md` wins over `reconcile/after/sXX.md`,
which wins over the build report, which wins over `design/`. A lower page is stale evidence, not a
second opinion. `reconcile/delta.md`, `delta-11-14.md`, `delta-15-18.md`, `mirror-drift.md` and
`mount-readiness.md` are probe-era inputs, not current acceptance.

## Boundaries

- Stage 5 commits are path-scoped to `stages/stage5/**`, plus the s11 device file
  `film/devices/search-tree.js`. Other stages may move `HEAD`; their dirty files are not stage 5.
- Root-level `beam.js`, `hud.js`, `film/audio/`, `.waveform-cache/` and the `.git-*msg*` files are
  another session's scatter; leave them alone.
- The one GPU lane is `snapshots/lane.ps1`. One render at a time.

## Order of work

s11 → s12 → s13 → s14 → s15 → s16 → s17 → s18, one at a time. One scene is done only when its three
acceptance lines in `OPEN-ISSUES.md` read clean; until then the record keeps saying it is open.
