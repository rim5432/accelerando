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
| E1 | T1 | The voxel world's stand-in numbers in the film-owned module — world extent, voxel side, hill profile, pond size, tree count, cone depth and seed — `film/devices/voxel-world.js`'s own stand-in line, read from `C26`, `L2`, `L30`; the finale cloud's probe layout stays with the probe (`probes/cloud/`), and its film module `finale-cloud.js` is retired at P6 (`C74`), so its `L1` stand-ins no longer stand. The probes' own island copies stay with the probes; the stand-in camera distance and height live in the probe's pose file and owe to the slot's own camera line. | `stage5/T11` — the mount batch ports the stand-in numbers to the design's own; `C26`'s probe mirrors stay with the probes. | C26, C24, C74 | R49, R47, R97 | standing — stage 5 pays | `grep -c '^// Stand-in:' film/devices/voxel-world.js` = 0; `test ! -e film/devices/finale-cloud.js` — holds: the film module is retired. |
| E2 | T2 | The search tree's stand-in content in the film module — branch counts, segment lengths and seed — `film/devices/search-tree.js`'s own stand-in line, read from `L9`, `L11`; and the dolly-anchor stand-in `C28`: the probes author poses on `d = 15.4008/zoom` while the rig's law factors `DISTANCE = 15.5` (`film/systems/camera.js`), the two spellings ununified in the tree today. The old probe clock stand-ins — `SLOT_START` 1504 and its three — left in `C27`'s change: the re-anchored probes carry the film windows. | `stage5/T11` | C28, C24 | R51, R47 | standing — stage 5 pays | `grep -c '^// Stand-in:' film/devices/search-tree.js` = 0; `grep -c 'DISTANCE = 15.5' film/systems/camera.js` = 0. |
| E3 | T3 | The paper figure's probe stand-in head glow in the film module (`film/devices/paper-figure.js`'s own stand-in line; read from `L4`–`L6`, `L42`), and its figure layout coordinates, beat anchors, star count and seed. The slice's bench copy: `stages/stage5/snapshots/slice-s12/film` is a second copy of the film's files under the stage folder — the copy class, wherever it stands (`C126`); built outside the probes for the reading `C33` took. Its report, renders and stills are cited outputs (`L50`) and stay; the mirror's work is done. | The head at `stage5/T11`; the copy's trial was `C33`'s answer, recorded `L50`, and has passed — its removal is `C33`'s debt, owed now, not a task's line. | C33, C24 | R56, R47 | standing — stage 5 pays | `grep -c '^// Stand-in:' film/devices/paper-figure.js` = 0; `test ! -e stages/stage5/snapshots/slice-s12/film`. |
| E4 | T4 | The self-build's unchosen label wording: `self-build.js`'s `facts.labels` exports label anchors the module does not draw — no model label ships, the wording is not the module's to choose, and the strings are stage 1's; the mount batch names the anchors and draws the chosen wording (`C24`). The device itself stands in `film/devices/` on the trunk (landed `L90`); the withdrawn stand-ins — the two-shell pair's proportions and edge counts, the 48 fragment seeds, the two guide-stroke coordinates — left with `C59`, superseded by `C65`, not paid by the mount. The first period's body probe (`probes/s13/`, the withdrawn `groot-body.js`) is evidence and stays with the probes. | `stage5/T11` | C65, C24 | R88, R47 | standing — stage 5 pays | `grep -c 'facts\.labels' film/layers/world.html` — the mount's consumer of the anchors — reads 0 today and holds when the mount draws the wording. |
| E5 | T5 | The bare caret: `world-seed.js` stages the slot's prompt as a bare caret (f1678–1726, `CARET_0`/`CARET_FADE_0`/`CARET_GONE`) standing for an in-world prompt whose wording is ours to choose and is not chosen — the reference's in-world string is its author's and is not reproduced (`C66`). The wording is owed to the mount batch with stage 1's strings (`C24`). The device stands in `film/devices/` on the trunk (landed `L90`); the old `site-dust.js` cohort and ring numbers are retired with `C53`. | `stage5/T11` | C66, C24 | R89, R47 | standing — stage 5 pays | `grep -c 'CARET_0' stages/stage5/films/wt1/film/devices/world-seed.js` — the worktree file, which the land moves to the film's own devices folder — reads 0 when the caret is replaced by the chosen wording at the mount; it fails today, the file carrying the caret. |
| E6 | T6 | None in the tree. The rebuilt island is the film's own: `island-model.js`, `island-birth.js` and `island-view.js` carry no stand-in line and no second copy beside them (`C67`, `C68`, `C71`). The lead session's bench — the curve scripts (`line36.mjs`, `speed.mjs`, `facts38.mjs` and the rest), the frame lists, the stills and the sheets — stands under `D:\myhyperframes\_scratch\s1315\`, outside the repository; the clips it made (`s13-15-clip.mp4` and its sides) are cited outputs on the `work/stage5/s13-15-mine/` shelf that `L87`–`L88` name, and cited outputs stay. The old `prompt-typing.js` stand-in is retired; the landed `film/layers/world.html` mounts the island's import set; `prompt-typing.js`'s stand-in is retired (`L90`). | — | C67, C72 | R90, R95 | none | `test -f stages/stage5/films/wt1/film/devices/island-model.js` — holds today: the build's own device stands where the film is being built, no copy beside it; at the land the same file reads `film/devices/island-model.js`. |
| E7 | T7 | None in the tree. The P6 film build is the film's own: the gate is stage 2's layer read only (`film/layers/gate.html`), the wash and the halo are the island devices' designed numbers (`island-view.js` · `setFlood`, `one-world.js` · `WASH`), and no stand-in, copy or trial of T7's stands in `film/` (`C74`); the probe and its copies of world and gate remain evidence (`L21`–`L23`, `L34`). Named, not scaffolding: the halo's outline is still the island's bounding box at the rest pose, not its silhouette — the owner's read, open with the period; and the white's full-frame proof ran on the v2 render (`L96`: 27.97 % peak, 100.0 % exact paper on f2039–2047). | — | C74, C24 | R97, R47 | none | `test -f stages/stage5/probes/s16/index.html` — holds: the probe is evidence. |
| E8 | T8 | None in the tree. The P6 s17 build adds no device: `black-whip.js` is retired, slot 15's world carries the fall, and no stand-in, copy or trial of T8's stands in `film/` (`C74`). Named, not scaffolding: the old streak field and blurred terrain pass are gone with the device; the gate's black hold is stage 2's layer, read only. | — | C74 | R97 | none | `test ! -e film/devices/black-whip.js` — holds: the device is gone. |
| E9 | T9 | None in the tree. The P6 s18 build retired `finale-cloud.js`; `equation-flow.js` carries no `// Stand-in:` line and its equation, loaf, orb and burst are the film's own numbers (`C74`, `L96`). The island's return is `one-world.js`'s, already the film's device. | — | C74 | R97 | none | `grep -c '^// Stand-in:' film/devices/equation-flow.js` = 0 — holds. |
| E10 | T10 | The comments in the live modules that retold the plan, the rationale or the aesthetic — a stand-in of the record (`stage2/C128`): `film/devices/voxel-world.js`, `search-tree.js`, `paper-figure.js`, `self-build.js`, `world-seed.js`, `black-whip.js`, `equation-flow.js`. The retired `groot-body.js`, `site-dust.js` and `prompt-typing.js` are out of the set (`C53`, `C59`). Cut in the change `C42`, log row `L62`; the local why — a unit, an order, a pitfall — stays in the code, and each set, material, motion and expression now cites its `stage5/A<n>` clause (`C41`). | `T10.1` — the comment pass that cut them (`C42`, `L62`). | C42, C53, C59 | R65, R76, R82 | retired | `grep -cE 'space\.md|camera\.md|aesthetic\.md|choices\.md|rationale\.md|plan\.md'` over the live files = 0. |
| E11 | T11 | The batch builds no scaffolding; what stands is the batch's own landing — the devices' figures decided into the committed stack: the stand-in numbers, the copy and dates, the beam, the gates' proof, the effects, the seams (`C24`). Its audit half ran (`L51`–`L58`), and the mount into `film/` stands for all eight slots — the middle run landed at `L88`/`L90`, the last act at `L98`. What the batch has left is the exits named above. | `stage5/T11` | C24, C43 | R66 | standing — stage 5 pays | `grep -l '^// Stand-in:' film/devices/*.js` names five files today: two live (`paper-figure.js`, `voxel-world.js`) and three retired modules (`groot-body.js`, `site-dust.js`, `prompt-typing.js`). |
| E12 | T12 | None in the tree. The continent is the film's own device (`film/devices/continent/{config,field,noise,atlas,mesh,shade,view,birth,place,route}.js`), mounted by `one-world.js`; the probe and its stills are evidence (`probes/s15-continent/`), and `final-check4.mp4`, its cover and the share encode are cited outputs and stay (`L101`); the survey trial's `scan-preview5.mp4`, its cover and contact are evidence (`L102`), and `final-check5.mp4` is the cut with the survey (`L103`). No second world, stand-in line, copy or trial of T12's stands beside it (`C75`), except the survey (`C76`). | — | C75, C76 | R98 | none | `test -f stages/stage5/films/wt1/film/devices/continent/config.js` — holds: the build's own device stands in the film. |

**The copy, read as a class (`C126`).** The copy is any second copy of the film's files — a
tree or a loose module, wherever it stands; it is not the folder it happens to sit in. The class
stood in the slice's own film segment — fourteen paths on 2026-11-29, thirteen film files and
the slice's own pose adapter — was read once (`E3`, `C33`'s answer, `L50`), and was removed at
`C44`. What is not a copy: the probes' mirrors, which stay with their probes as evidence (`C123`), and
the rehearsal mirrors that were this period's bench — they left with it (`C45`).

## Standing

Judged today, 2026-12-03: eleven rows — one retired, four `none`, six standing. The six
standing carry one payer: the mount batch, `stage5/T11` (`C24`); the film-owned pose functions
against the rig (`C23`), the stand-in numbers, the copy and dates, the beam, the gates'
full-frame proof, the effects and the seams wait for it. P6 retired `black-whip.js`,
`finale-cloud.js` and their two exhausted rows; s16's v2, s17's no-device build and s18's
island return close E7–E9 as `none`. The mount half stands for slots 11–18: the devices are in the
trunk's `film/`, the middle run landed (`L88`, `L90`) and the last act at `L98`; what the batch
still pays is its exits — the stand-ins replaced, E4's wording, E5's caret, the copy and dates,
the beam, the gates' proof, the effects and the seams. It also owes the
bench this sheet's exits remove: `mount/` and `reconcile/` left at `C45`; the slice and the lock
live on the bench shelf now — `snapshots/slice-s12/` and `work/stage5/.lane` (`C47`). Nothing else
this stage built as scaffolding stands: the narration comments left at T10's pass (`C128`,
`C42`); the paid probe clock offsets left in `C27`'s change; the trials left at their rows. The
devices are the film's; the stand-ins inside them are what the rows name.

The stage folder carries `films/wt1/` — the code worktree, `C46` — and nothing outside its
seven allowed names; the lock and the slice sit on the bench shelf, where `C47` put them.

## The boundary

This sheet answers for T1–T11 of this stage and no other. What belongs to stages 3, 4 and 6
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

Numbers run today, 2026-12-03, from the repository root: the standing modules each carry one
`// Stand-in:` line — E1 `voxel-world.js` = 1, E2 `search-tree.js` = 1 and `DISTANCE = 15.5` = 1,
E3 `paper-figure.js` = 1 — so each `= 0` check fails for the thing it names; P6 closed E8 and
E9: `black-whip.js` is absent (`test ! -e` holds) and `equation-flow.js` reads 0 (`= 0` holds),
so those two rows are `none` and their checks say nothing about an exit. E3's copy is gone
(`test ! -e` holds); E4's mount consumer `facts.labels` in `film/layers/world.html` reads 0 and
fails; E5's check fails today — the world-seed device stands in the worktree's `film/devices/`
and is not on the main tree before the land; E6's check holds
(`stages/stage5/films/wt1/film/devices/island-model.js` exists, the film's own device); E7's
probe check holds; E10's retelling and direct page cites read 0 per file and pass; E11's check
names five files (two live, three retired).
