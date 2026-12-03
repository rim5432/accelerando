# Stage 5 · The proof (slots 11–18)

Entry point for stage 5. Read this before the reports: it says what exists, what is accepted, and
where the open items are. The mount batch's audit ran (`L51`–`L58`); its bench — requests, build
reports, rehearsal mirrors and the reconciles — left with the period (`C45`), and the numbers it
produced stay in the log.

**Now (2026-12-03).** The whole proof act stands as a first cut. The middle run — slots 13–15 —
is rebuilt and sealed at P4 ([`design/policy.md`](design/policy.md) · P4, `C72`): the three
devices (`self-build.js`, `world-seed.js`, `one-world.js` with the island modules) stand in
`film/devices/` and are mounted in the trunk's `film/`; the stage branch committed them
(`bfcbcce`) and the land carries them (`L90`). P5's `s16-v1` is superseded at P6 (`C74`): s16 now
swings over slot 15's island and rests top-down at f1996 (`s16-v2`), s17 opens on that rest and
drops through the island to black with no `black-whip.js`, and s18 writes the equation into a
dust loaf, bursts its orb and lets `one-world.js`'s island return in place of
`finale-cloud.js`. The build commit is `1557993` (kept on `archive/stage5-1557993`) and landed on the trunk as
`3e6e965`; the three clips — `work/stage5/s16/s16-v2.mp4`,
`work/stage5/s17/s17-v4.mp4`, `work/stage5/s18/s18-v3.mp4` — stay on the shelf, Git-ignored.
P6 stays open on its named polish — the s16 halo outline, the s17/s18 pixel ledgers, s18's HUD
overlap at 81.099 s — not on the land. The node analyses and the stage's own records
stand in [`reference/nodes/stage5/README.md`](../../reference/nodes/stage5/README.md);
`design/space.md`, `design/camera.md` and `design/evidence.md` are redirects. Slot 12 is
delivered and accepted (`L78`); P6 remains open on those items.

## Layers

| layer | where | state |
|---|---|---|
| probes | `probes/` | complete and committed; the design record for the eight devices |
| slice | `snapshots/slice-s12/` | one 144-frame vertical slice for s12; evidence, not the accepted shot (`C47`) |
| worktree | `films/wt1/` (branch `stage/5`, now synced to the trunk) | the rebuilt middle run and the P6 proof act — `film/`, `STORYBOARD.md`, the probe copies; the middle run committed `bfcbcce` and landed (`C46`, `C72`; `L90`), the P6 build committed `1557993` (kept on `archive/stage5-1557993`) and landed (`C74`; `3e6e965`, `L98`); branch and worktree synced, ahead 0 / dirty 0 (`L99`) |
| stage dossier | [`reference/nodes/stage5/`](../../reference/nodes/stage5/README.md) | act index, eight node folders and the copy/sequence records — set, camera, evidence, numbers; moved from `design/` 2026-12-02 |

No slot is frozen as a baseline; the log's audit rows are the acceptance record, not a freeze.

## What exists now

- The devices that stand are in the film stack, each with a `camera.path` row and a device row in
  `film/layers/world.html` (commits `fe0496c`, `9e940ab`, `abe2e50`); P6 retires
  `black-whip.js` and `finale-cloud.js`, so the proof act adds no device it did not already
  carry. The worktree's `film/` carries the rebuilt middle run — `world.html` mounts
  `makeSelfBuild`, `makeWorldSeed` and `makeOneWorld` for s13–s15 — landed on the trunk
  (`L88`, `L90`).
- Two continuous drafts tile the whole block with no seam at f1728 — 608 f / 20.266667 s /
  27,044,580 B (segA, s11–s14) and 704 f / 23.466667 s / 25,237,917 B (segB, s15–s18); both
  readings stand in the log (`L57`–`L58`).
- The rebuilt middle run's clips stand on the shelf: `work/stage5/s13-15-mine/` — `s13-15-clip.mp4`
  (480 f / 16.0000 s), `s14-15-clip.mp4` (320 f / 10.6667 s) and their side-by-side, hashes in
  `L88`; the P6 proof act's clips are `work/stage5/s16/s16-v2.mp4` (194 f / 6.4667 s),
  `work/stage5/s17/s17-v4.mp4` (191 f / 6.3667 s), `work/stage5/s18/s18-v3.mp4` (224 f /
  7.4667 s) and the joined `work/stage5/s18/s17-18-v4.mp4` (395 f / 13.1333 s), `L96`–`L97`.
- Every slot still carries an open row in the audit: s11 fan, s12 16 stations, s13 exposure, s14
  band silhouette, s15 detail scale, s16 halo outline, s17's pixel ledger, s18's HUD overlap at
  81.099 and its pixel ledger. The 85.05–88.30 s dead stretch belongs to slot 20, not this act.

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
| what stands in each slot | [`reference/nodes/stage5`](../../reference/nodes/stage5/README.md#the-acts-space) | set design, per node |
| how each slot is shot | [`reference/nodes/stage5`](../../reference/nodes/stage5/README.md#the-acts-camera) | camera design, per node |
| how it should look | [`design/aesthetic.md`](design/aesthetic.md) | look brief |
| correspondence with the original | [`reference/nodes/stage5`](../../reference/nodes/stage5/README.md#the-acts-evidence-notes) | design-time reading, per node |
| what copy is owed | [`reference/nodes/stage5/content.md`](../../reference/nodes/stage5/content.md) | content register |
| the middle-run sequence | [`reference/nodes/stage5/sequence-13-15.md`](../../reference/nodes/stage5/sequence-13-15.md) | sequence lock |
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

s11 built; s12 delivered and accepted (`L78`); s13 → s14 → s15 built and sealed at P4, landed on the trunk (`L90`);
s16 → s17 → s18 built as P6's first cut (`C74`), landed (`3e6e965`, `L98`), open on s16's halo
outline, s17/s18's pixel ledgers and s18's HUD overlap. One scene is done only when its record
reads clean; until then the record keeps saying it is open.
