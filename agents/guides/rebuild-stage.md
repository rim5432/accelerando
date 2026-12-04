# Guide · rebuild inside a stage

> For **any task that builds** — one line of an open stage's plan, whatever its kind. Read it
> before the guide of the task's kind ([`README.md`](README.md)). It says where the task comes
> from, what it is under, where each record of it goes, and how it is committed.

## Orientation

- Two tracks; **you are on the rebuild track**, and the rebuild is built in stages. More than one
  may be building, and every task belongs to one. The system is in
  [`stages/roadmap.md`](../../stages/roadmap.md). This guide is how one task lives in it.
- **A plan stays open; its policy sheet says what is building.** Where a stage carries
  `design/policy.md`, read it before the plan: its `Plan` column admits the task, and its line says
  what is sealed, open, frozen or out. A rebuild task is a line of a task the policy admits. Where
  a stage has no policy sheet, its plan's *Open* / *Not open* line is the only state.
- **Nothing outside a scope the policy admits is built.** If the ask is the work of a later stage,
  name the stage it belongs to and stop: it goes into that stage's plan when its period admits it,
  or it is a debt in the stage's `design/choices.md`.
- **The code goes to `film/`, the record to the stage.** A task's composition, module or table is
  written under `film/`; its records and probes stay in its stage's folder. A
  composition under a stage folder is a probe and never ships.
- **Records, design pages and a policy sheet are three kinds of writing.** The records are
  `plan.md`, `constraints.md`, `choices.md`, `rationale.md` and `runtime/log.md`; the design pages
  are `space.md`, `camera.md`, `evidence.md`, `aesthetic.md` and `content.md`; `design/policy.md`
  is the period's macro line, not a page and not a constraint; and, where the stage carries one,
  `design/scaffold.md` is the exit ledger, one `E` row to one exit contract; a task's base row is
`E<n>` and a second contract is `E<n>.<k>`. A page reads and decides nothing: a
  decision it names is a row of `choices.md`, a thing it needs true is a row of `constraints.md`,
  and a reason is a row of `rationale.md`. Cite a page where its reading is needed: `choices.md`
  for the decision that admitted it, `rationale.md` for the depth behind a choice, by link. A `K`
  row is technical — a command, a path, its check and where a value lives — not what the look
  means. Editing a page settles no question, measures nothing into the record and stands in for no
  log row. Editing a policy sheet is a period row, not a task.
- **Nothing is frozen but a policy line, and nothing moves without a record.** A scope the policy
  seals reopens only by a new period row. A constraint that the work shows wrong is changed, and
  the change is written down as this guide says.
- **Two accountabilities.** The stage records answer for the quality of the build. The film's
  design answers through HyperFrames' design files at the root (`BRIEF.md`, `STORYBOARD.md`,
  `frame.md`), which this task reads and may write, as the guide of its kind says.

## What the ask needs

| The ask names | If it does not |
|---|---|
| The **task** — its ID in its stage's `design/plan.md` (`T7`, `T3.2`), or what it is in words | Find it in the plan. If it is not there, see the third line of Orientation. |
| The **kind** of the task — which [guide](README.md#the-guides) it follows | The task's line in the plan names it. Else, the guide whose object the task's is. |
| What the person wants | Optional. Left open, the choice is yours, inside "What is fixed" and the stage's constraints. |

## The reading path

Four kinds of reading, in this order. Each says when you have read enough.

### 1 · The stage

- [`stages/roadmap.md`](../../stages/roadmap.md), once per session: how the stages are ordered and
  cut, the five documents, what each record carries, how a change is made, how a commit is written.
- Its stage's `design/plan.md`: the task and its lines, what each line must come to, and the
  task's `Status` line — the rows that finish it.
- Its stage's `design/constraints.md`: what the task is under — the film's definition in
  [`AGENTS.md`](../../AGENTS.md), what the earlier stages handed on (written `stage0/K3`), and
  this stage's own rows.
- Its stage's `design/space.md`, `design/camera.md` and `design/evidence.md`, where they exist —
  design pages, not records: what the task's node stands in, how the camera moves over it and why
  the set affords that move, and the ledger row that proves the node corresponds to the original.
  A number is read there and not restated; a node whose ledger row is incomplete has no camera to
  build.
- Its stage's `design/aesthetic.md`, where one exists — a design page: the look and expression this
  task's lines execute. It reads the records and decides nothing; a decision it names is a row of
  `choices.md`.

*Enough when* you can say the task's lines, what each must come to, and every constraint it is
under.

### 2 · Ours

- What already exists for the task: the film's tree under `film/`, the root composition
  [`index.html`](../../index.html), and HyperFrames' design files at the root (`STORYBOARD.md`,
  `frame.md`, `BRIEF.md`, once they exist) — the film's design at execution depth, where the
  guide of the task's kind says they are.
- The stage's `design/choices.md` and `runtime/log.md`: what was decided for this task and its
  neighbours, and what was measured.
- The stage's `content.md`, where one exists — a design page: the state of each content ID — its
  owner file, status, source dossier, asset, licence and hash. It points to the owners and decides
  nothing.

*Enough when* you know, for each line, whether it is not started, half built, or waiting only for
its result.

### 3 · The baseline — if the original has a counterpart

- What the original does at this place, read as the guide of the task's kind says. The reference
  is a resource: cite the place relied on by a link in the rationale. What it cannot answer is a
  line in [`open-questions.md`](../../reference/08_notes/open-questions.md), never a guess.

### 4 · The craft

- The guide of the task's kind, and the skills it names.

## Where a run's files go

A stage folder holds records, probe sources and the results a run names. It does not hold a build
output: a probe's `.hyperframes/`, `renders/`, `export/` or `export-*`, `node_modules/`, an mp4, or a copy
of the tree is scratch. Put it under `work/stage<N>/`, which Git ignores; `python
tools/stage_house.py --strict` names what is still there. A probe file or sheet a tracked record cites is
tracked, or the record cannot be read in a fresh checkout (`stage0/K22`).

## Working a line

One line at a time, in the plan's order or the ask's.

1. **Build it** where the plan and the guide of its kind say. A feature's files stay in the stage
   that builds them; the root composition mounts them by path.
2. **Check it.** The code's lint first, as soon as a line's first file is written and before
   anything is rendered: `npm run lint:fix`, then `npm run lint`
   ([`AGENTS.md`](../../AGENTS.md), *Linting*). Then `npm run check`, clean, if code changed, and
   the line's frames: the stage's snapshot script takes them into one labelled sheet under
   `runtime/snapshots/` (`python stages/stage0/snapshots/snapshot.py --line <line> --at <seconds>`
   in stage 0), and a direct seek against playback.
3. **Log the result.** A row in `runtime/log.md`: the line's ID, what ran, what it produced —
   numbers, paths, a verdict. Written after the run, never before. Keep the task's `Status` line
   in `plan.md` current — `Done — L<n>`, or `Open` — and, where the stage carries a
   `design/scaffold.md`, the task's `E` row set at the exit. The snapshot script ends by
   printing the row it owes, with its Result left to fill in, and `python tools/stage_check.py`
   reports a sheet under `runtime/` that no row names.
4. **Record what was decided.** A choice made on the way is a row in `design/choices.md`, with its
   reason as a row of the same ID in `design/rationale.md`.
5. **If the result shows a constraint or the plan wrong, change it.** Correct the row where it
   stands; record a row of kind *change* in `choices.md`, naming it; explain it in `rationale.md`;
   keep the result that showed it in the log.
6. **If something is left for later, name who pays.** A row of kind *debt* in `choices.md`: what,
   why now, and the stage that pays it; and, where the stage carries a `design/scaffold.md`, the
   task's `E` row `standing`, naming the stage and its line.
7. **Check the records.** `python tools/stage_check.py` on the pending change, before it is
   committed.

## A sample, while another agent works

A sample is a span, not a still: `npx hyperframes render <dir> --start <s> --end <s> --quality
draft` writes mp4 only, at a whole frame rate, the clip starting at 0 and carrying the span's
sound. A still is cheaper: `npx hyperframes snapshot <dir> --at <s>,<s>` writes the stills and a
contact sheet and takes no render slot. Look with stills; render a span only when rhythm or
motion is the question.

**The slot is one per account, not one per project.** Every render, CLI or Studio, claims
`~/.cache/hyperframes/locks/render.lock`, whose record names the holder's pid, project and start;
the default waits, polling a second, and `--no-wait` fails at once (`render_locked`).
`HYPERFRAMES_RENDER_LOCK=off` lets renders run side by side, and they starve each other;
`HYPERFRAMES_RENDER_LOCK_DIR` shares one slot across accounts. A live pid holds the slot however
long it lives, hung or not: read the record before calling a render slow, and kill only your own.

**The cost is the whole project, not the span.** The plan copies the project into the session's
temp folder — on `D:` here, under `hf-render-span-*` — everything but `node_modules`, `.git`,
`.cache`, `output`, `failures`, `dist`, `.next` and `.turbo`, then compiles the whole film before
the span's first frame. Measured here on 2026-11-27: the 2.37 GB root, two draft seconds, 331 s,
60 s of it capture; `stages/stage2/probes/handoff` (2.2 MB), two seconds, 77 s; three stills,
13.8 s. So a sample runs in the stage's probe, where the film is the node's own, with its copies
synced from `film/` first; the root is rendered for a gate, not for iteration, and a span stays
at two or three seconds.

A sample is not a record. `renders/` is ignored; the log row carries the command, the span and
the tree it was taken on — `git status` before the render, so a frame that looks wrong can be
traced to a change that is not yours.

## What is fixed, and what is open

**Fixed**

- The spine, in [`AGENTS.md`](../../AGENTS.md#the-films-spine).
- The task's stage's constraints in force.
- The task's stage itself: nothing of a later stage is built.
- What each record carries: results in the log, decisions in the choices, all explanation in the
  rationale.
- Where a feature's files live: in the stage that builds them.

**Open**

How each line is built, within the ask, the constraints and the guide of the task's kind. Any
constraint — by changing it with its record, as in step 5.

## Write it down

- **What is built** — where the guide of the task's kind says: the stage's features, the
  compositions.
- **What the film is** — HyperFrames' design files at the root, as the guide of the task's kind
  says. They answer to its design requirements, and a frame of the storyboard may name the stage
  and the task that builds it.
- **What it produced** — `runtime/log.md`.
- **How it was built, and why it came out as it did** — `design/choices.md` and
  `design/rationale.md`. The records answer for the build and do not carry the design; the design
  files answer for the design and do not carry the build.

A line is not finished when it looks right. It is finished when its result is in the log and the
next agent can find why it looks that way.

## Commit

- **Subject:** `stage<N>/<task>: <what was done>`.
- **Body:** the records the commit produced or changed, by path and ID —
  `stages/stage0/runtime/log.md · L4` — and any constraint it keeps or changes.
- **Size:** one commit per line or per task, at the fineness the work had. The history is the
  build's narrative: it cites results and reasons, and does not restate them.

## Look at what you made

- **The line's frames** — a snapshot at its first frame, several through it, its last. Read them
  before reporting.
- **Direct seeks.** A snapshot renders its moment without the frame before it; playback does not.
  If they disagree, something carries state.
- **Beside what the line must come to** — its line in the plan, and the check of each constraint
  it is under.
- **The code** — `npm run check`, clean.
- **The records** — `python tools/stage_check.py`, clean, and each `E` row's own check run.
- **The pages against their owners** — `python tools/measure_scan.py <stage>` lists every line of
  the stage's `design/plan.md` and `design/aesthetic.md` that carries a number with a unit. Read
  each line: a set dimension moves to `space.md`, a camera magnitude to `camera.md`; a number that
  is neither — a material's width, a measured ladder — stays, and the sentence says what it
  measures. The tool lists; the reading is yours.
- **For the person** — the Studio preview, if the change is one to watch. How to open it and stop
  it is in [`AGENTS.md`](../../AGENTS.md).
