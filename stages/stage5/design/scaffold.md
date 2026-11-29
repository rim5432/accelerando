# Stage 5 · Scaffold — what each task's process left standing

A basic document, peer to [`plan.md`](plan.md), as stage 2 piloted it and this stage adopts while
it is open (`C39`). The plan carries what each task builds; this sheet carries what of that
process must leave, the step that removes it, and the state of its removal. One `E<n>` answers one
`T<n>`: `E1` to `T1`, `E9` to `T9`. A task that built no scaffolding says `none`; a task whose
scaffolding still stands names the stage that pays its exit. It decides nothing and binds nothing;
it is read from the plan's header, with the plan at the gate, and checked by
[`../../../tools/stage_check.py`](../../../tools/stage_check.py) rule `X`.

**What is scaffolding** — the five kinds `stage2/C118`–`C122` name, adopted here by `C39` as they
stand: a stand-in, a placeholder, a trial, a copy, a fixture. Each exits at the line that makes it
unnecessary; `stage2/C123` keeps what is not scaffolding, and `stage2/C124` makes `none` a row.

**What is not.** A probe is evidence and stays, and what it holds stays with it — the ten probes
and their mirrors, cited row by row of [`../runtime/log.md`](../runtime/log.md); `stage2/C123`'s
rule holds here too. The stills and sheets under runtime, the ledger and reconcile files, and the
stage's tools stay. A device the film performs stays — it is the film, not the scaffold; what
stands inside it is what the rows name.

## The exits

| E | Answers | The scaffolding, and where it was built | Exits at | Decision | Reason | State | Check |
|---|---|---|---|---|---|---|---|
| E1 | T1 | The voxel world's stand-in numbers in the film-owned module — world extent, voxel side, hill profile, pond size, tree count, cone depth — `film/devices/voxel-world.js`'s own debt block, read from `C26`, L2, L30: ported to the s15 daylight body at the mount and still stand-in numbers no design page gives; and the finale cloud's probe layout — lobe centres, drift rates, sprite size, seed — named by L1's debt in `film/devices/finale-cloud.js`, the same payer. The probes' own island copies stay with the probes | the mount batch (`C24`), which the plan carries no task for — the row stands until the plan carries it | `C24`, `C26` | `C24`, `C26` | standing — stage 5 pays | `grep -c 'stand-in numbers no design page gives' film/devices/voxel-world.js` = 0 |
| E2 | T2 | The search tree's stand-in content in the film module — branch counts, segment lengths, seed — `film/devices/search-tree.js`'s own debt line, read from L9, L11; and the dolly-anchor stand-in `C28` named: the probes author poses on `d = 15.4008/zoom` while the rig's law factors `DISTANCE = 15.5` (`film/systems/camera.js` L15), and the two spellings stand ununified in the tree today. The old probe clock stand-ins — `SLOT_START` 1504 and its three — left in `C27`'s change: the re-anchored probes carry the film windows (`probes/s11` reads `SLOT_START = 1120`, `probes/s14` 1568) | the mount batch (`C24`), which the plan carries no task for — the row stands until the plan carries it | `C24`, `C28` | `C24`, `C28` | standing — stage 5 pays | `grep -c 'DISTANCE = 15.5' film/systems/camera.js` = 0; `grep -c 'probe stand-ins' film/devices/search-tree.js` = 0 |
| E3 | T3 | The paper figure's probe stand-in head glow in the film module (`film/devices/paper-figure.js`'s own comment; read from L4–L6, L42 — the s12-tuned constants `C30` named were ported in at the mount, stars 180, beat spans on the film clock) and the slice's bench: `stages/stage5/slice-s12/film` is a copy of the film under the stage folder, built outside the probes for the reading `C33` took — its report, renders and stills are cited outputs (L50) and stay; the mirror's work is done | the mount batch (`C24`) for the head, which the plan carries no task for — it stands until the plan carries it; the mirror's exit was `C33`'s answer, a trial's line (`stage2/C120`), and it has passed: thirteen tracked film files and the slice's pose adapter stand under the stage folder, no tracked file outside the slice names them, and because L50 cites what the slice made their removal is a `C` row's (`stage2/C123`) — owed now, not a task's | `C24`, `C33` | `C24`, `C33` | standing — stage 5 pays | `test ! -e stages/stage5/slice-s12/film`; `grep -c 'stand-in' film/devices/paper-figure.js` = 0 |
| E4 | T4 | The body's stand-in build numbers in the film module — proportions, voxel side, part order, arrival offsets, exit morph — `film/devices/groot-body.js`'s own debt block, read from L12, L14, L43: the exit-morph re-time `C30` named was ported in at the mount, the proportions and their like were not | the mount batch (`C24`), which the plan carries no task for — the row stands until the plan carries it | `C24` | `C24` | standing — stage 5 pays | `grep -c 'Stand-in debt' film/devices/groot-body.js` = 0 |
| E5 | T5 | The candidate field's stand-in layout in the film module — ring radius, settled ground disc, shell, cohort shares, seed 1774, the head-glow sprite — `film/devices/site-dust.js`'s own stand-in block, read from L18–L20, L44: the retuned layout was ported in at the mount and still stands as stand-in distances no design page gives | the mount batch (`C24`), which the plan carries no task for — the row stands until the plan carries it | `C24` | `C24` | standing — stage 5 pays | `grep -c 'Stand-in layout' film/devices/site-dust.js` = 0; `grep -c 'SEED = 1774' film/devices/site-dust.js` = 0 |
| E6 | T6 | The typed prompt — the placeholder string `Make me a Minecraft clone.` mounted in the film module, `film/devices/prompt-typing.js`'s own marker, read from L15, L17: a placeholder owed stage 1's placed strings; and the device's stand-in anchor and ember head, the mount's placement debt (L17) | the mount batch (`C24`), with stage 1's placed strings supplying the copy; the plan carries no task for the batch — the row stands until it does | `C24` | `C24` | standing — stage 5 pays | `grep -c 'Make me a Minecraft clone' film/devices/prompt-typing.js` = 0 |
| E7 | T7 | None — slot 16 carries no device (`C15`); the probe and its copies of the world and the gate are evidence (L21–L23, L34); the white's full-frame proof is `C24`'s debt, not a thing built; the gate layer is stage 2's | — | `C15`, `C24` | `C15`, `C24` | none | `test -f stages/stage5/probes/s16/index.html` |
| E8 | T8 | The streak field's stand-in facts in the film module — count, spread, lengths, token split, seed — `film/devices/black-whip.js`'s own stand-in block, read from L24, L30, L35, L40; the module was promoted at the mount batch from the probe's own `modules/streaks.js`, which stays with the probe; and the blurred terrain pass's stand-in bearings, distance and dusk exposure, `C29`'s mounted substance carried on probe numbers (L35, L40) | the mount batch (`C24`), which the plan carries no task for — the row stands until the plan carries it | `C24`, `C29` | `C24`, `C29` | standing — stage 5 pays | `grep -c 'Stand-in debts' film/devices/black-whip.js` = 0 |
| E9 | T9 | The finale's stand-in build numbers in the film module — the four state beats, the orb radius, the terrain profile, the anchors — `film/devices/equation-flow.js`'s own debt block, read from L27–L29, L36, L39; and the stand-in equation block, the copy waiting for stage 1's strings and not faked (L27, the module's own marker) | the mount batch (`C24`), with stage 1's placed strings supplying the copy; the plan carries no task for the batch — the row stands until it does | `C24` | `C24` | standing — stage 5 pays | `grep -c 'Stand-in debt' film/devices/equation-flow.js` = 0 |

## Standing

Judged today, 2026-11-29, from the tree and the log: nine rows — eight standing, one none, none
retired. The eight standing carry one payer between them: the stand-in content the eight film
device modules perform, all exiting at the mount batch (`C24`), and the plan carries no task for
the batch — each standing row says so, and rule `X` reports each until the plan carries a task
that takes its exit (`C39` names this as what the plan owes, not solved here). Beside them, under
`E3`, the slice's film mirror: its exit was `C33`'s answer and has passed, and its removal is a
`C` row's, owed now. The one stand-in this stage paid — the probes' clock offsets — left in `C27`'s
change and is named under the row that carries it. The trials left at their rows: the mount's two
flat controls rolled back (L51), the rejected seat trial restored and recorded (L39). The eight
devices are the film's; the stand-ins inside them are what the rows name.

## The boundary

This sheet answers for T1–T9 of this stage and no other. What belongs to stages 3, 4 and 6 is
theirs: the systems and layers they hold, the other halves of the seams. The mount batch is this
stage's debt (`C24`) and no task of this plan carries it; its workspace under mount is the batch's
own bench — its reports, renders and stills are cited outputs (L51–L58) and stay, its benches are
named by the batch's records, and this sheet does not answer for them. The readiness ledger in
reconcile is read, not restated: its tally of 39 rows is the pre-mount audit's own, and the rows
above carry what the tree says today.

## The check

[`../../../tools/stage_check.py`](../../../tools/stage_check.py) rule `X` reads this sheet: one
`E<n>` row per plan task, each naming a `C` this stage's choices carry and its rationale keys,
each state one of the three, and a standing row naming the stage that pays it and, where the
payer's plan is open, the payer's line — eight rows here stand with no line to name, because the
payer is the mount batch and the plan carries no task for it. The commands in the *Check* column
are the row's own proof, run from the repository root; while a row stands, each of its checks
fails today for the thing it names. They were run on 2026-11-29, and their numbers are in
[`../runtime/log.md`](../runtime/log.md) · L59.
