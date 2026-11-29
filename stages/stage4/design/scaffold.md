# Stage 4 · Scaffold — what each task's probe carries that must not survive it

A basic document, peer to [`plan.md`](plan.md), written while this stage is open (`C48`). The
standard is stage 1's, which owns the stage system (`stage1/C85`, `C87`); stage 2's sheet is the
pilot (`stage2/C117`) and stage 5's the second application (`stage5/C39`); this stage's is the
third. It applies the standard and states no rule of its own — the credit for it is stage 1's. The
plan carries what each task builds; this sheet carries what of that process must leave, the step
that removes it, and the state of its removal. One `E<n>` answers one `T<n>`: `E1` to `T1`, `E6`
to `T6`. A task that built no scaffolding says `none`; a task whose scaffolding still stands names
the stage that pays its exit. It decides nothing and binds nothing; every row's judgment is a `C`
row and its reason the row [`rationale.md`](rationale.md) numbers, read from its *Answers* cell —
rule `X` reads it there. It is read from the plan's header, with the plan at the
gate, and checked by [`../../../tools/stage_check.py`](../../../tools/stage_check.py) rule `X`.

**What is scaffolding** — the five kinds `stage2/C118`–`C122` name, adopted here as they stand
(`C48`): a stand-in, a placeholder, a trial, a copy, a fixture; and the class stage 1 added
(`stage1/C86`, `stage1/K21`), which stage 2 reads one step wider (`stage2/C128`): a comment that
retells a record is a stand-in of the record, not a comment. Stage 1's own sheet carries the
standard's application (`stage1/C87`).
Each exits at the line that makes it unnecessary; `stage2/C123` keeps what is not scaffolding, and
`stage2/C124` makes `none` a row rather than a blank.

**What is not.** A probe is evidence and stays (`stage2/C123`): the eight probe folders — the head
probe, three drafts of slot 6's stand, one for each of slots 7–10 — and the stills, sheets, costs
and ref tables taken beside them. What a probe built for itself stays with it: its own pose module
(the three `s06-pose.js`, `s09-pose.js`, `s10`'s `pose.js`) and the head probe's two stand-in
devices, `stand-ring.js` and `stand-weave.js` — its readings of the treadmill and the ink, not
copies. The stage's scripts that take a run stay. The five devices the film performs stay —
[`../../../film/devices/transformer.js`](../../../film/devices/transformer.js), `column.js`,
`panel.js`, `racks.js`, `chain.js` — they are the film, not the scaffold; what stands in their
headers is what the rows name, and `transformer.js` says at its inks that the device draws no beam
head, trail or impact stand-in. What is scaffolding here is the copy each probe runs on and the
narration in each slot's module, one row to a task.

**The copies.** A probe is served with its own folder as the project root, so a probe that wants
the film's systems carries them (`stage0/C28`, the rule when this pass was cut). Each copy is a
`film/` subtree of nine to eleven modules — the systems, `timing.js` and the slot's own device as
the probe held it — and one or two of those modules are byte-identical to the film's own.
`stage1/C84` refuses a probe a `film/` subtree and a byte-identical module at all: a probe is its
own project, `index.html`, `probe.json` and third-party `assets/lib` only. The copies were legal
when they were cut and are scaffolding now; the exit is owed, and no probe carries a `probe.json`
yet — the change that takes the exit gives it one.

## The exits

| E | Answers | The scaffolding, and where it was built | Exits at | Decision | Reason | State | Check |
|---|---|---|---|---|---|---|---|
| E1 | T1 | The head probe's rig copy, `stages/stage4/probes/head/film`: ten modules — seven systems, `timing.js` and the two `devices/stand-*.js`; `systems/tokens.js` alone is byte-identical to the film's, seven of the shared modules diverge — among them `systems/change.js`, which holds the header the film's wrote before its second comment pass — and the two `stand-*.js` are the probe's own and stay | The change that rebuilds the probe as its own project — its modules outside a `film/` path, no module byte-identical to the film's, and its `probe.json` — `stage4/T7.1` ([`choices.md`](choices.md) · C52); the row stands until it lands | `C48`, `C2` | `R67`, `R13` | standing — stage 4 pays | `test ! -e stages/stage4/probes/head/film` |
| E2 | T2 | Slot 6's three probes' copies — `probes/s06/film` (ten modules), `probes/s06-attend/film` (eleven, including `devices/transformer-attention.js`, byte-identical to the film's) and `probes/s06-attention/film` (ten); four modules across the three are byte-identical to the film's, and the three `s06-pose.js` are the probes' own and stay. And `film/devices/transformer.js`'s header, which retells C40's design — the sentence on an oval, the arcs as ribs, the reference's reading — a stand-in of the record (`stage1/C86`, `stage1/K21`); `stage1/scaffold.md` · `E12`, entry 14, already names this module and its payer — stage 4, at its gate — while the other four modules this sheet names were mounted after that reading and are not in the table yet | A change that rebuilds the three folders as their own projects (no `film/` subtree, no byte-identical module, a `probe.json` each), and the comment pass at this stage's line under `stage1/C86`, shaped as a citation of [`aesthetic.md`](aesthetic.md) · `A6`–`A12` rather than a retelling (`stage1/C89`) — `stage4/T7.1` and `stage4/T7.2` ([`choices.md`](choices.md) · C52); the row stands until both land | `C48`, `C23`, `C40`, `C46` | `R67`, `R43`, `R60`, `R64` | standing — stage 4 pays | `test ! -e stages/stage4/probes/s06/film -a ! -e stages/stage4/probes/s06-attend/film -a ! -e stages/stage4/probes/s06-attention/film`; `grep -c 'a row of words under a woven dome' film/devices/transformer.js` = 0 |
| E3 | T3 | `probes/s07/film`: ten modules, `tokens.js` byte-identical, nine diverged — among them `column.js`, the sixth design's copy as the probe held it, and `post.js`; no module of its own. And `film/devices/column.js`'s header, which retells C47's reading of the reference's pipe — the solid tube, the mouth, the climb — a stand-in of the record | The same change for the folder, and the same comment pass for the module, citing [`aesthetic.md`](aesthetic.md) · `A13`–`A18` rather than retelling it (`stage1/C89`) — `stage4/T7.1` and `stage4/T7.2` ([`choices.md`](choices.md) · C52); the row stands until both land | `C48`, `C42`, `C47` | `R67`, `R62`, `R65` | standing — stage 4 pays | `test ! -e stages/stage4/probes/s07/film`; `grep -c 'a cage of lines' film/devices/column.js` = 0 |
| E4 | T4 | `probes/s08/film`: nine modules, `tokens.js` byte-identical, eight diverged — among them `panel.js`, the slot's device as the probe held it; no module of its own. And `film/devices/panel.js`'s header, which retells the panel's world — the input bar, the reply beside its avatar, the alpha plane — a stand-in of the record | The same change for the folder, and the same comment pass for the module, citing [`aesthetic.md`](aesthetic.md) · `A19`–`A25` rather than retelling it (`stage1/C89`) — `stage4/T7.1` and `stage4/T7.2` ([`choices.md`](choices.md) · C52); the row stands until both land | `C48`, `C12` | `R67`, `R29` | standing — stage 4 pays | `test ! -e stages/stage4/probes/s08/film`; `grep -c 'first flat interface' film/devices/panel.js` = 0 |
| E5 | T5 | `probes/s09/film`: ten modules, `tokens.js` byte-identical, eight diverged; `s09-pose.js` is the probe's own and stays. And `film/devices/racks.js`'s header, which retells the enclosed ring — the radial belt, the unresolved core, the flung exit — a stand-in of the record | The same change for the folder, and the same comment pass for the module, citing [`aesthetic.md`](aesthetic.md) · `A26`–`A30` rather than retelling it (`stage1/C89`) — `stage4/T7.1` and `stage4/T7.2` ([`choices.md`](choices.md) · C52); the row stands until both land | `C48`, `C13` | `R67`, `R30` | standing — stage 4 pays | `test ! -e stages/stage4/probes/s09/film`; `grep -c 'first enclosed space' film/devices/racks.js` = 0 |
| E6 | T6 | `probes/s10/film`: eleven modules, `tokens.js` byte-identical, nine diverged; `pose.js`, at the copy's top, is the probe's own and stays. And `film/devices/chain.js`'s header, which retells the fold — the unfolded serpentine, the one continuous motion, the lower-left drop — a stand-in of the record | The same change for the folder, and the same comment pass for the module, citing [`aesthetic.md`](aesthetic.md) · `A31`–`A34` rather than retelling it (`stage1/C89`) — `stage4/T7.1` and `stage4/T7.2` ([`choices.md`](choices.md) · C52); the row stands until both land | `C48`, `C14` | `R67`, `R31` | standing — stage 4 pays | `test ! -e stages/stage4/probes/s10/film`; `grep -c 'unfolded serpentine' film/devices/chain.js` = 0 |
| E7 | T7 | None — `T7` takes the exits rather than builds: what it leaves is each probe its own project, the five headers citations, the bench on `work/stage4/`, and the code in `stages/stage4/films/wt1` | — (`E1`–`E6` exit there; `T7` builds no scaffolding of its own) | `C52` | `R71` | none | `test -z "$(git ls-files 'stages/stage4/probes/*/film/*')"` |

## Standing

Judged today, 2026-11-29, from the tree and the log: seven rows — six `standing`, one `none`, none
`retired`; one payer, this stage. Two classes stand. The copies: eighty-one tracked modules under the
eight `film/` subtrees, nine of them byte-identical to the film's own — `systems/tokens.js` in
all eight, `devices/transformer-attention.js` in one — and seventy-two that are not: sixty-five
diverged, seven the probes' own. Eight of the diverged are the copies of
`systems/change.js`: they differ from the film's by the header alone, the film's having taken its
second comment pass after they were cut, so the header they hold is the older, retelling one — it
leaves with the copies. The narration: five modules' headers (`transformer.js`,
`column.js`, `panel.js`, `racks.js`, `chain.js`), each retelling its slot's design in sentences a
page already carries, read as a stand-in of the record under `stage1/C86` and `stage1/K21`; their exit is the comment pass, and the
pass has a shape now — each header shrinks to a citation of the clause that carries its setting (`A6`–`A12`,
`A13`–`A18`, `A19`–`A25`, `A26`–`A30`, `A31`–`A34`), never a pointer to `space.md` or `camera.md` (`stage1/C89`).
Rule X reported
each row while the plan carried no exits; `T7` now does (`C52`), so each standing row names its line
and `E7` is `T7`'s own, `none` — the standard is still stage 1's (`C48`). The sweep is
`git ls-files 'stages/stage4/probes/*/film/*' | wc -l` — 81 today, 0 when the last probe is its own.

## The boundary

This sheet answers for T1–T7 of this stage and no other. The mount batch is `C30`'s and no task of
this plan carries it; what it built is the film's own files, and its workspaces and readings are
the batch's bench, named by the log rows that took them, not by this sheet. The readings taken
beside the probes — the rebuild's ref tables and after-snapshots, the critique's pairs and notes —
are evidence and stay, cited by the log rows that took them; a tracked record that cites them lands
with them (roadmap · *A probe or sheet a tracked record cites is tracked*). What belongs to stages
3, 5 and 6 — the systems and layers they hold, the other halves of the seams, the probes they
carry — is theirs. A later stage that carries a `scaffold.md` writes its own `E` rows; this sheet
does not reach into its folder.

## The check

[`../../../tools/stage_check.py`](../../../tools/stage_check.py) rule `X` reads this sheet: one
`E<n>` row per plan task, each naming a `C` this stage's choices carry and the `R` whose *Answers* names it, each
state one of the three, and a standing row naming the stage that pays it and the payer's line — the
six here name `T7.1` and `T7.2`, and `E7` is `T7`'s own, `none`. The commands in the *Check* column are the row's own proof, run from the
repository root through Git Bash; while a row stands, each of its checks fails today for the thing
it names. They were run on 2026-11-29, and their numbers are in
[`../runtime/log.md`](../runtime/log.md) · L28.
