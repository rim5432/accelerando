# Stage 5 · Scaffold — what each task built that must not survive it

A basic document, peer to [`plan.md`](plan.md), piloted at `stage2/C117` and re-read here at
`C40`. The plan carries what each task builds; this sheet carries what of that process must
leave, the step in the plan that removes it, and the state of its removal. One `E<n>` answers
one `T<n>`: E1 to T1, E11 to T11. A task that built no scaffolding says `none`; a task whose
scaffolding still stands names the stage that pays its exit.

It decides nothing and binds nothing. Every row's judgment is a `C` row and its reason an
`R` row; the row carries the schedule, not the argument. Read from the plan's header, the plan
at the gate, checked by `tools/stage_check.py` rule X, as `C39` records for this pass.

**What is scaffolding.** Each kind leaves with the line that replaces it:

- **Stand-in** — geometry, numbers, a face or a comment that stands in the film's tree or code
  for the real thing (`C118`, `C128`).
- **Placeholder** — a bed, a clip or a copy the real thing replaces.
- **Trial** — a pattern, a variant or an effect built and not kept.
- **Copy** — a second copy of the film's files, a tree or a loose module, wherever it stands
  (`C126`).
- **Bench file** — the working product of a task's run: a curve script, a frame list, a
  working still, a mirror or a sheet, which leaves with the period that completion ends
  (`C127`).
- **Fixture** — a control or a span built to prove a test.

**What is not.** A probe is evidence and stays (`C123`); what it holds stays with it. An
output a log row cites stays. The stage's tools that take a run stay: a tool is the proof of
the means, not the thing it made. The stage's records stay. A device the film performs stays —
it is the film, not the scaffold.

## The exits

| E | Answers | The scaffolding, and where it was built | Exits at | Decision | Reason | State | Check |
|---|---|---|---|---|---|---|---|
| E1 | T1 | The voxel world's stand-in numbers in the film-owned module — world extent, voxel side, hill profile, pond size, tree count, cone depth and seed — `film/devices/voxel-world.js`'s own stand-in line, read from `C26`, `L2`, `L30`; and the finale cloud's probe layout — lobe centres, drift rates, sprite size, seed — named by `L1`'s debt in `film/devices/finale-cloud.js`, the same payer. The probes' own island copies stay with the probes; the stand-in camera distance and height live in the probe's pose file and owe to the slot's own camera line. | `stage5/T11` — the mount batch ports the stand-in numbers to the design's own; `C26`'s probe mirrors stay with the probes. | C26, C24 | R49, R47 | standing — stage 5 pays | `grep -c '^// Stand-in:' film/devices/voxel-world.js` = 0; the finale cloud's `L1` stand-ins carry no module marker, their proof is `L1`'s row. |
| E2 | T2 | The search tree's stand-in content in the film module — branch counts, segment lengths and seed — `film/devices/search-tree.js`'s own stand-in line, read from `L9`, `L11`; and the dolly-anchor stand-in `C28`: the probes author poses on `d = 15.4008/zoom` while the rig's law factors `DISTANCE = 15.5` (`film/systems/camera.js`), the two spellings ununified in the tree today. The old probe clock stand-ins — `SLOT_START` 1504 and its three — left in `C27`'s change: the re-anchored probes carry the film windows. | `stage5/T11` | C28, C24 | R51, R47 | standing — stage 5 pays | `grep -c '^// Stand-in:' film/devices/search-tree.js` = 0; `grep -c 'DISTANCE = 15.5' film/systems/camera.js` = 0. |
| E3 | T3 | The paper figure's probe stand-in head glow in the film module (`film/devices/paper-figure.js`'s own stand-in line; read from `L4`–`L6`, `L42`), and its figure layout coordinates, beat anchors, star count and seed. The slice's bench copy: `stages/stage5/slice-s12/film` is a second copy of the film's files under the stage folder — the copy class, wherever it stands (`C126`); built outside the probes for the reading `C33` took. Its report, renders and stills are cited outputs (`L50`) and stay; the mirror's work is done. | The head at `stage5/T11`; the copy's trial was `C33`'s answer, recorded `L50`, and has passed — its removal is `C33`'s debt, owed now, not a task's line. | C33, C24 | R56, R47 | standing — stage 5 pays | `grep -c '^// Stand-in:' film/devices/paper-figure.js` = 0; `test ! -e stages/stage5/slice-s12/film`. |
| E4 | T4 | The assembling body's stand-in proportions, voxel side, part order, arrival offsets, exit morph and seed — `film/devices/groot-body.js`'s own stand-in line; the body's voxel plan, parts, shader, tokens and bones untouched (`C12` lock), read from `L12`, `L13`, `L20`, `L43`. | `stage5/T11` | C24 | R47 | standing — stage 5 pays | `grep -c '^// Stand-in:' film/devices/groot-body.js` = 0. |
| E5 | T5 | The candidate field's stand-in ring radius, ground disc radius, shell dimensions, cohort shares and seed, plus the head-glow sprite — `film/devices/site-dust.js`'s own stand-in line; the cohort shell, ground and suspended layout tightened toward the hold band, read from `L14`, `L16`, `L18`, `L44`. | `stage5/T11` | C24 | R47 | standing — stage 5 pays | `grep -c '^// Stand-in:' film/devices/site-dust.js` = 0. |
| E6 | T6 | The typed prompt's placeholder string (`Make me a Minecraft clone.`), type start, glyph interval, blink period, canvas layout and anchor point; the stand-in anchor and ember head (`L15`, `L17`) — `film/devices/prompt-typing.js`'s own stand-in line. | `stage5/T11` | C24 | R47 | standing — stage 5 pays | `grep -c '^// Stand-in:' film/devices/prompt-typing.js` = 0. |
| E7 | T7 | None. Slot 16 carries no device (`C15`); the probe and its copies of world and gate are evidence (`L21`–`L23`, `L34`); the white's full-frame proof is `C24`'s debt, not a thing built; the gate layer is stage 2's. | — | C15, C24 | R38, R47 | none | `test -f stages/stage5/probes/s16/index.html` — holds: the probe is evidence. |
| E8 | T8 | The streak field's stand-in streak count, spread, lengths, token split and seed — `film/devices/black-whip.js`'s own stand-in line, promoted at the mount batch from the probe's own `modules/streaks.js`, which stays with the probe; and the blurred terrain pass's stand-in bearings, distance and dusk exposure, `C29`'s mounted substance carried on probe numbers (`L35`, `L40`). | `stage5/T11` | C29, C24 | R52, R47 | standing — stage 5 pays | `grep -c '^// Stand-in:' film/devices/black-whip.js` = 0. |
| E9 | T9 | The hand-off's stand-in four state beats, orb radius, terrain profile and anchors — `film/devices/equation-flow.js`'s own stand-in line; the stand-in equation block, the copy waiting for stage 1's strings and not faked (`L27`). | `stage5/T11` | C24 | R47 | standing — stage 5 pays | `grep -c '^// Stand-in:' film/devices/equation-flow.js` = 0. |
| E10 | T10 | The comments in the eight modules that retold the plan, the rationale or the aesthetic — a stand-in of the record (`stage2/C128`): `film/devices/voxel-world.js`, `film/devices/search-tree.js`, `film/devices/paper-figure.js`, `film/devices/groot-body.js`, `film/devices/site-dust.js`, `film/devices/prompt-typing.js`, `film/devices/black-whip.js`, `film/devices/equation-flow.js`. Cut in the change `C42`, log row `L62`; the local why — a unit, an order, a pitfall — stays in the code, and each set, material, motion and expression now cites its `stage5/A<n>` clause (`C41`). | `T10.1` — the comment pass that cut them (`C42`, `L62`). | C42 | R65 | retired | `grep -cE 'space\.md|camera\.md|aesthetic\.md|choices\.md|rationale\.md|plan\.md'` over the eight files = 0. |
| E11 | T11 | None — the mount batch builds no scaffolding; it is the exit of E1–E9 and of the bench named below. Its audit half ran (`L51`–`L58`); the mount into `film/` has not started (`C21`). The bench this period left, every working product no log row cites (`C127`): `mount/iterations/`, `mount/poses/`, `mount/rehearsal/`, `mount/requests/`, `mount/tools/`, the five `report-s*-*.md`, `mount/ledger.md`, `mount/film-boundary.md`; `reconcile/cells/`, `reconcile/ref/`, `reconcile/refs/`, `reconcile/delta-11-14.md`, `reconcile/delta-15-18.md`, `reconcile/mount-readiness.md`, `reconcile/after/d-constant.md`, `reconcile/after/s12.md`, the eight `s5-*-reconcile.jpg`. | — (the batch's own line, `stage5/T11`, pays the standing rows and removes the bench). | C24 | R47 | none | `test -d stages/stage5/mount -a -d stages/stage5/reconcile` — holds today, the bench is still here; `test ! -e stages/stage5/mount/poses -a ! -e stages/stage5/reconcile/cells` fails today. |
| E12 | T12 | The batch's bench — the two proof strips and any measure script the reading leaves under `work/stage5/`: `work/stage5/s18-thinning-strip.jpg` (the burst-thinning strip), `work/stage5/s17-black-hold-strip.jpg` (the black-hold strip), and the measure scripts `work/stage5/*.py` the strips were read with. | The change that lands the batch — `stage5/T12`; the bench files leave with the period that completion ends (`stage2/C127`). | C43 | R66 | retired — after the batch's land at `stage5/T12` | `test ! -e work/stage5/s18-thinning-strip.jpg -a ! -e work/stage5/s17-black-hold-strip.jpg -z "$(ls work/stage5/*.py 2>/dev/null)"` |

**The copy, read as a class (`C126`).** The copy is any second copy of the film's files — a
tree or a loose module, wherever it stands; it is not the folder it happens to sit in. Today
the class stands in `stages/stage5/slice-s12/film`: `git ls-files
stages/stage5/slice-s12/film | wc -l`, taken 2026-11-29, names fourteen paths — thirteen film
files and the slice's own pose adapter, `stages/stage5/slice-s12/film/systems/slice-pose.js`. The row that carries it
is E3; its trial was `C33`'s answer, recorded `L50`, and has passed, its removal a `C` row's.
What is not a copy: the probes' mirrors, which stay with their probes as evidence (`C123`), and
the rehearsal mirrors under `mount/rehearsal/`, which are this period's bench, not the class.

## Standing

Judged today, 2026-11-29: twelve rows — two retired, two `none`, eight standing. The eight
standing carry one payer: the mount batch, `stage5/T11` (`C24`); the film-owned pose functions
against the rig (`C23`), the stand-in numbers, the copy and dates, the beam, the gates'
full-frame proof, the effects and the seams wait for it. The batch still owes two halves: the
mount into `film/` — the eight devices ported into the committed stack, the stand-ins replaced,
the exits paid — and the bench this sheet's exits remove, the working surface under `mount/`,
`reconcile/`, `slice-s12/` and `.lane/`, which leaves with the batch's period. Nothing else
this stage built as scaffolding stands: the narration comments left at T10's pass
(`C128`, `C42`); the paid probe clock offsets left in `C27`'s change; the trials left at
their rows. The eight devices are the film's; the stand-ins inside them are what the rows
name.

The stage folder carries `mount/`, `reconcile/`, `slice-s12/` and `.lane/` outside the four
parts — the bench those exits remove, not this sheet's to move.

## The boundary

This sheet answers for T1–T12 of this stage and no other. What belongs to stages 3, 4 and 6
is theirs: the systems and layers they hold, the other halves of the seams. The payer line's
two forms: `stage5/T11` names the batch; `stage5/T11.1` and `stage5/T11.2` name its audit
half and its mount half. A later stage that carries a `scaffold.md` writes its own E rows; this
sheet does not reach into its folder.

## The check

Rule X reads: one `E<n>` row per plan task, `E<n>` answering `T<n>`, each row naming a `C`
that exists and an `R` that answers it, each state one of `retired`, `none`, or `standing`
with a stage that exists, a standing row naming the payer's plan line where the payer's plan
is open. The commands in the Check column are the row's own proof, run from the repository
root; a retired row's commands run where the row says, and a standing row's at the stage that
pays it. While a row stands, each of its checks fails today for the thing it names; a check
that already holds says nothing about the exit.

Numbers run today, 2026-11-29: the eight standing modules each carry one `// Stand-in:` line
(`grep -c` = 1, so the `= 0` check fails); E2's `DISTANCE` line reads 1; E3's copy still
exists (`test ! -e` exits 1); E10's retelling and direct page cites read 0 per file and pass;
E7's probe check holds; E11's bench check holds; E12's bench paths do not stand today, and its
exit check reads clean until the batch's land at `stage5/T12`.
