# Roadmap — the stages of the build

The stage system exists for the build. It says what is built, in what order, under what
constraints, and where each record of the build lives. The reference is not staged: it is a
resource, and a stage that relies on it links to the place under
[`reference/`](../reference/README.md).

## The order

Eleven stages. Eight stand whatever our film's acts are: the stack, the design, the slice, the
frame, the seams, polish, sound, and lock and delivery. One stands to each act of our film, and
our film has three ([`stage1/design/choices.md`](stage1/design/choices.md) · C6). Each stage's design is in its own `design/plan.md`:
its object, what *done* means, and its tasks cut to lines
([`stage0/design/choices.md`](stage0/design/choices.md) · C11). A stage that is not building carries its
design there and says so.

What the order was cut by. Three things in the film decided it
([`stage0/design/choices.md`](stage0/design/choices.md) · C1, C2):

- **The content decides the stages.** What the film shows rises act by act: lit solids in *Our
  games*, structures and text inside the world in *The field*, wireframes, particles and a voxel
  world in *The proof*, then the ending. Each act needs what the act before it built. So each act
  is one stage, and a stage closes when its stretch of the film plays across every layer.
- **The rendering decides the order inside a stage.** A frame is the sum of six tracks in one
  order — void, device, beam, HUD, post, sound — and each rests on the ones below it: the beam
  parks on a device, the HUD stands over both. A stage builds its nodes in that order.
- **Post is built with the layer that wears it.** The original has no whole-frame post. Each
  effect belongs to one element: the shutter smear to whatever moves, the focus pull to a
  device's arrival, the glow to the beam's head
  ([`effects.md`](../reference/08_notes/effects.md), § 1). There is no post stage.

| Stage | The one question it asks | Its counterpart in a traditional production | Its slots, and its seconds |
|---|---|---|---|
| [0 · Tech init](stage0/design/plan.md) | Can this stack do it, and at what cost? | Pre-production: the technical tests | none — the stack |
| [1 · Design](stage1/design/plan.md) | What is our film, and why? | Development, and the creative side of pre-production: the script, the storyboard, the schedule | all 22, as text |
| [2 · The slice](stage2/design/plan.md) | Does the grammar hold? | The pilot: one stretch finished at final quality before the rest is made | 2–3 · 6.400 s |
| [3 · Our games](stage3/design/plan.md) | Does each node stand? | Production: an act shot whole | 2–5 · 12.800 s, building 4–5 |
| [4 · The field](stage4/design/plan.md) | Does each node stand? | Production: an act shot whole | 6–10 · 20.800 s |
| [5 · The proof](stage5/design/plan.md) | Does each node stand? | Production: an act shot whole | 11–18 · 43.733 s |
| [6 · The frame](stage6/design/plan.md) | Are the beginning and the end one object? | The opening and closing sequences | 0, 1, 19–21 · 13.966 s |
| [7 · The seams](stage7/design/plan.md) | Is the whole film one shot? | The joins a traditional film makes in the edit | all, at their boundaries |
| [8 · Polish](stage8/design/plan.md) | Where is it still weak? | The fine cut | all |
| [9 · Sound](stage9/design/plan.md) | Does every change have a sound? | Audio post-production, on a locked picture | all |
| [10 · Lock and delivery](stage10/design/plan.md) | Is every line right? | Picture lock, the screening, QC and delivery | all |

Stage 0 is the one stage whose object outlives its build: what it leaves is the project's
environment — the shell, the tools, the checks — and its policy keeps it open
([`stage0/design/policy.md`](stage0/design/policy.md) · P2).

**Why a slice.** The systems serve every scene and are judged across the film; a node is judged in
its window. Built together into the first act, neither can be judged on its own, and the quality
every later node is held to is not seen until many nodes exist. Apart, the slice makes that bar
visible before any other node is built
([`stage0/design/rationale.md`](stage0/design/rationale.md) · R21).

**Why a polish.** A pass that asks *where is it still weak* is open, and a gate that asks *is every
line right* is closed. One is run after the other, the closed one last.

**Why the seams are a stage.** The change of scene is one frame across five of the six tracks
([`tracks.md`](../reference/07_timeline/tracks.md), § 3). The original shares that frame across
most of its changes of scene and departs from it at the rest, and its gates fall in different
acts. Each act builds its own boundaries and gates as it goes; the seams stage takes them all
together, which is where the first property of the spine — one take — is checked on the whole
film.

Stages 3 to 5 are named after our film's acts, and their plans carry our nodes
([`stage1/design/choices.md`](stage1/design/choices.md) · C6, C43).

## How a stage is cut

A stage is cut into tasks, and a task into lines.

- **A task is one node's piece of one layer**: its device; its camera; what the beam does in it;
  its date and copy; its effects; its sound events. What belongs to no one node is a task by
  itself: a system every node uses, one change of scene, one gate.
- **The lines of a task are its phases.** They come from the script's reading of the original and
  from what our design says for ours. A line carries what it must come to.
- **Every detail of the film is one line of one task.** The depth of the cut is what gives control
  over the detail: a detail without a line is a detail nobody checks.
- **A content stage is made in batches.** A batch is a run of neighbouring scenes that share a
  stack, so that a mechanism is built once, where it first appears, and used after. Batches run in
  time order. Our 22 slots fall into ten
  ([`stage1/design/choices.md`](stage1/design/choices.md) · C34): the slice's two nodes are one
  and the frame's five are one; the other eight are set out in the plans of stages 3 to 5.
- **The hardest move comes first.** Before its first batch, a stage probes the hardest move it
  will need, at delivery quality on stand-in content, and writes down its cost. A risk is met at
  the head of the stage that carries it, not found at its end.
- Stages 0 and 1, and the passes after the acts, are cut the same way by their own objects: a
  piece of the stack; a document of the design; one pass over the film.

One task, as it stands in a plan (slot 5's, with its lines named by what each comes to):

> **AlphaGo's device.** The board arrives from below · stones are played one after another through
> the node's hold · one stone lands, its ring blooming from it · the board drops away at the node's
> departure. Each line carries its frames from the clock, not a number typed here.

## How a stage is evaluated

A stage is judged at four levels, each in the place it is made
([`stage0/design/choices.md`](stage0/design/choices.md) · C12).

| Level | What is judged | How |
|---|---|---|
| **The line** | One line of one task | Its frames are looked at; `npm run check` is clean if a composition changed; a frame sought on its own equals the same frame played in order; the result is a row in `log.md` |
| **The unit** | A node, a system, a change of scene | In frames, not on paper: a strip across it, and the stretch played at speed |
| **The gate** | The stage | The closed list in its `plan.md`, *Done means*, each line with what shows it; the stage's stretch played at speed; the package stands as the record, with the person's direction where given — no separate signature |
| **The expression** | The stretch at speed, carrying its devices, its camera and its motion | The person: one to three questions about what a number cannot say — does the acceleration read, does the device perform its verb, does the scene land. Never asked of a sketch with no scene in it |

The words the gates use, and the test that settles each:

| The word | The test |
|---|---|
| The claim reads | The sound off, and a still from the node's hold, blurred: the device is seen doing its verb |
| The device performs | On a strip across the node it is never simply present and never still while it is on screen, and it leaves as an event |
| The camera's motive holds | The node's line in the plan says why this distance and why moving or still, and the frames show it |
| Scale rises | The generality of each device is not below the one before it. Screen size is not the measure: the reference's own is not monotonic |
| One take | No fade, wipe or dissolve; no beam that leaves; no HUD that moves; no seam at which the picture settles before the next scene begins |
| Nothing is typed | Every window is generated: the table equals the generator's output when the generator is run again, and no layer carries a duration of its own — a search of the film's code, outside the generator and its table, for a literal duration is empty |
| On the clock | Each event the design puts on the grid lands within half a frame of its pulse |

A stage may carry its own slot-specific acceptance criteria in its README; stage 5's
*Slot-18 ending · acceptance criteria* is the current example.

**How a stretch is watched.** *Played at speed* is a file, not a preview: the stretch rendered as
a span, `npx hyperframes render --start <s> --end <s> --quality draft`, which carries the span's
sound. A preview's playback depends on the machine holding the frame rate, and on this one that is
not yet measured; a rhythm is judged on a file. A pass looks at a draft span of what it covers.
The whole film is reviewed in 20–30 s segments, two at a time, stitched; a seam is accepted by the
first frame of a segment against the same frame of a continuous run
([`stage0/runtime/log.md`](stage0/runtime/log.md) · L43, [`stage0/design/choices.md`](stage0/design/choices.md) · C60).
The film whole, at delivery quality, is rendered when a stage first needs its cost — stage 7, at
its opening — and when a stage closes; each is a row in the log, with its seconds a frame.

**The invariants.** Every gate repeats the properties of the spine its stage could have broken,
and three that hold for the whole build: a frame sought on its own equals the same frame played in
order; the stack's order is not reordered; nothing captured from the reference is used.

**Where the person is.** Where the person chooses to look: the design's green light, the slice that
sets the bar, the acts, the polish's direction, the lock. Not at every line: a line's numbers are
the tools' to check, and are not put in front of them. A gate does not wait on a signature.

**What the person is given.** At each of these, one package, and nothing to read whole: the
stretch rendered as a file, carrying its devices, its camera and its motion; a sheet of its stills,
one to a node; the debts still open, each with the stage that pays it; and one to three questions,
each about expression — whether the acceleration reads, whether a device performs its verb, whether
a scene lands. Measurements are not questions: the windows, the pulses, the offsets, the seams and
the contrast are checked by the tools and stated as passed. A sketch with no scene in it is not
shown; it cannot form an impression. The package is the record; a gate is read when the person
chooses, not signed.

**Where a plan says the person has watched or agreed**, the log row or the still is the record of
that viewing; it is a reading, not a separate signature. The constraints remain the binding check.

## The film's tree, and the stages' folders

The film ships from `film/`: one tree, and no stage number in any path in it. A stage's folder is
its record; what it builds is written into `film/` while it is open.

| In `film/` | What it holds |
|---|---|
| `layers/` | The five mounted compositions: `void.html`, `world.html`, `beam.html`, `gate.html`, `hud.html` |
| `systems/` | The modules every node uses: the palette, the curve, the camera, the journey, a layer's mount and draw, the sky |
| `devices/` | One module per device, added as a node's device is built |
| `timing.js` | The clock's table, generated; the one time every layer reads |
| `audio/` | The film's sound, from stage 9; until then the temp track is an asset |

| In the stage folder | What it holds |
|---|---|
| `design/` | `plan.md`, `constraints.md`, `choices.md`, `rationale.md` — what was intended, what was decided, and why; and, where a stage carries them, the four explanatory pages `space.md` (the set), `camera.md` (the camera and its path block), `evidence.md` (the correspondence ledger) and `aesthetic.md` (the expression reading and its `A` clauses), plus `content.md` (the content register) — none of which decide anything; and, where a stage carries one, `scaffold.md` — the exits, one `E` row to an exit contract (a task's base `E<n>`, a second `E<n>.<k>`); and, where a period is worth labelling, `policy.md` — the macro line, not a page and not a constraint |
| `runtime/` | `log.md`, and what runs produced: measurements, sheets of frames, verdicts |
| `tools/` | The stage's own scripts that take a run — the temp track, the face, the snapshot, a measurement — and their instruments: for a line, which frames at which moments |
| `probes/` | Compositions and experiments that will not ship. A composition under a stage is a probe; nothing there is promoted to `film/` |
| `films/wtN/` | The stage's code worktree for stages 0–6 — `wt1`, or `wt2` for a second line — a copy of the tree Git never carries; created before the first code edit and removed at land; its branch is `stage/<N>`, tagged `stage/<N>-<period>` when the stage works one (`wt.tag<N>`) ([`../AGENTS.md`](../AGENTS.md) · *Worktrees*, [`../agents/worktrees.md`](../agents/worktrees.md)). From stage 7 on the row does not apply: the code is worked on the trunk (`stage1/C90`) |

A stage folder is not a bin: it holds the records, the probe sources and the results a run names; a
build output — `.hyperframes/`, `renders/`, `export/` or `export-*`, `node_modules/`, an mp4, a copy of the
tree — lives under `work/` or nowhere ([`stage0/design/constraints.md`](stage0/design/constraints.md) · K22).
No hand-named workspace sits in a stage folder: `mount/`, `reconcile/`, `slice-s12/`, `rebuild/`, a copy of the
film's tree or a `renders/` is bench, and bench has one shelf, `work/stage<N>/`. `films/` is the exception and not
bench: it is the stage's worktree, and it is never tracked. A probe or sheet a tracked record cites is tracked;
`python tools/stage_house.py --strict` reports what a fresh checkout would lack.

Scratch has one shelf. `work/stage<N>/` holds what a stage's runs produced and Git must not carry —
renders, probe outputs, caches; `work/<topic>/` holds one investigation the whole tree reads, named by
its topic, and the contact sheets by slot sit in `work/evidence/`. Nothing under `work/` is committed,
and a record cites a path there as provenance, not as proof; a scratch script no record needs lives
outside the tree. A stage clears its own `work/stage<N>/` when the work it served is done and its
record written. Every link a stage page carries resolves in a fresh clone: a file under stages/
that it links is tracked, and a path under work/ — this stage's or another stage's lab — is named
in text, never linked; python tools/stage_house.py reports the rest.

The root composition, `index.html`, mounts `film/layers/…` by path and reads `film/timing.js`; no
path it mounts carries a stage number. A stage owns the work in its window, not the files: while
its build scope is open it writes `film/`, and when that build has finished no file of `film/`
belongs to it; a scope moves only by a new period row. The task names the file it
produces, under `film/`.

**Before a stage opens**, its `design/` holds what is settled, and only that
([`stage0/design/choices.md`](stage0/design/choices.md) · C16): in the `plan.md` its object, its
gate and the tasks that do not wait on the design; in the `constraints.md` its rows in force,
citing those handed on, and its *hands on* drafted; in the `choices.md` the decisions its design
rests on, each with what was on the table; in the `rationale.md` a row to each; and in the
`plan.md` a line naming every debt whose payer this stage is, with the row that opened it. The
stages are joined by the IDs of their constraints: a stage cites `stage2/K5` and does not restate
it. The log stays empty until a run. No composition, module or system of the film sits in the
folder: what the stage builds goes to `film/`, and a composition it keeps under `probes/` is a
probe.

## The five documents

**Constraints and their rationale carry the consistency.** They are what keeps the tasks of one
stage, and the stages with one another and with the whole film, saying the same thing. So each is
written from the film's own structure — the spine, the node table, the layers — and never from
what is convenient at the moment.

| Document | Carries | Written | One row, or one task, per |
|---|---|---|---|
| `design/plan.md` | The stage's object, what *done* means, and its tasks in the order they depend on one another, each cut to lines | its object and what *done* means when the stage's order is set; its tasks and lines when it opens, and a task when the stage shows it needs one | task `T<n>`, line `T<n>.<m>` |
| `design/constraints.md` | What holds. *In force*: the rows the stage builds under — those handed on, cited as `stage0/K3`, and its own. *Hands on*: what the stages after it build on. A row is a command and a path, with the way it is checked | in force drafted with the stage's design and confirmed before the work it governs; hands on drafted with the design and confirmed as the stage closes | constraint `K<n>` |
| `design/choices.md` | What was decided: a *choice*; a *change* to a constraint, naming its ID; a *debt* — what the stage leaves undone, and the stage that pays it; a *system* row — a change to this page, to the film's tree, or to the design a stage carries before it opens, made while another stage was open | as it is decided; the decisions a design rests on are written with it, before the stage opens, and each is confirmed, changed or dropped when the stage opens | `C<n>` |
| `design/rationale.md` | Why each constraint holds and each choice was made, seen from the viewpoint it answers to: a property of the spine, a dependency between the layers, the content's structure, or a lens of one of the [seats](../agents/README.md) | with its constraint or its choice | `K<n>`, `C<n>` |
| `runtime/log.md` | What each run produced: measurements, paths to frames and renders, verdicts | after the run, never before | finished line or task `L<n>` |

**The pilot.** Stage 2 carries a sixth basic document at the plan's level, `design/scaffold.md`,
the exit ledger (`C117`). An `E` row is one exit contract: one scaffolding thing, or a task's group
of scaffolding that shares one state; a group whose parts do not share one state splits into
`E<n>.<k>`. It fixes what of that task's process is scaffolding, where it stands, the step in the
plan that removes it, the `C` row that judges it, the `R` row that
explains it, its state — `retired`, `none`, or `standing` with the stage that pays its exit — and
the check that proves the state. `E<n>` answers `T<n>`; a task with a second contract carries it as
`E<n>.<k>` (`k ≥ 2`). The row is written with the plan: a task has its base `E` row from the day it
is cut into the plan, `standing` with what it will build and the step and the stage that pay, or
`none`; its state is set, with its check run, in the change that takes each exit. The state is the
scaffolding's, not the task's: a task may be open with its scaffold retired, or closed with a debt
standing. A `standing` row's *Exits at* names the payer's line, written `stage<N>/T<n>`, or its line
`stage<N>/T<n>.<m>`, where the payer's plan carries it. It decides nothing
and binds nothing; it is read from the plan header and with the plan at the gate, and
`tools/stage_check.py` reads its completeness where a stage carries one. A stage that is open
writes the rows of its finished tasks once, from its log and its tree, and the rows of its tasks to
come before their first line is worked. It is not one of the five, and a stage that does not carry
one owes only what the older rule said: it clears its own `work/stage<N>/`.

Five design pages are carried beside these, and are not records.

| Page | Carries | Written | Ids |
|---|---|---|---|
| `design/space.md` | The set, per node: geometry, extent on screen, depth band, support · ground · void, light, occlusion, entrance and exit, the rhymes, and what the geometry affords. It decides nothing, binds nothing, requires nothing | with the stage's design, from `frames.csv` and stills; a node not yet built is marked designed | no ID — a slot |
| `design/camera.md` | The camera, per node: shot size, angle, height, lens, path and states, speed, zoom, roll, focus, blur, anchors, the transition out, and the move the set entails. The grammar of sets and moves is stage 1's | with the stage's design, after its evidence row; a slot whose ledger row is incomplete admits no camera | no ID — a slot |
| `design/evidence.md` | The proof of correspondence, one ledger row per node: the original's frames and times, the still, the set observed, the measured camera row, the RE source, our side, the difference, the status. It decides nothing | before a node's camera is chosen, and updated when the ledger changes | no ID — a slot |
| `design/aesthetic.md` | The expression reading: what space, camera and animation make visible, what they withhold, what the viewer must bring, where they fail, and the borrow/change/refuse line to the reference — and, where written, its numbered clauses (`A` rows), each one setting naming the `C` that decides it; the clauses cite, they do not decide. It reads no set dimension and no camera magnitude — those are cited from the pages above | with the stage's design, where the look can be read from the records; what is not designed is marked owed, with the stage that pays it | no ID — a slot or an act; clauses are `A<n>` and a comment cites `stageN/A<n>` |
| `content.md` (in `design/`) | The register of content state: content IDs, owner file, status, source dossier, asset, licence, hash, and the change flow. The strings stay in `STORYBOARD.md`, the checks in `constraints.md`; it tracks and decides nothing, duplicates no value, and points to its owner | as content enters the stage; updated when a row's source, asset or status changes | one row per content ID |

These pages decide nothing: a decision any of them names is a row of `choices.md`, a thing it needs
true is a row of `constraints.md`, and a reason belongs to `rationale.md`. They are read from the
plan, not from each other: each stage's `plan.md` carries a *Design pages* table naming the page,
what it explains, the task IDs that read it and the `C`/`K` rows that admit and bind it, and each
page names back the plan's task IDs, its `C` and `K` rows and the rationale row of each
([`stage1`](stage1/design/constraints.md) · K17, K18). A page reachable from no plan line is an
orphan, and no pointer runs one way. The grammar — every set family and every move — stands in
[`reference/grammar/`](../reference/grammar/README.md) ([`space`](../reference/grammar/space.md) and
[`camera`](../reference/grammar/camera.md)); stage 1 admits it and carries no evidence page, because
its nodes are the reproduction stages' (stage1 · C62); each reproduction stage carries its own nodes' three pages
beside its aesthetic page: [`stage2`](../reference/nodes/stage2/README.md), [`stage3`](../reference/nodes/stage3/README.md),
[`stage4`](../reference/nodes/stage4/README.md), [`stage5`](../reference/nodes/stage5/README.md),
[`stage6`](../reference/nodes/stage6/README.md). Stage 0 is ground, not a reproduction stage, and carries none of
the three: the probe it sets is the ground the grammar stands on. Stages 7 to 10 are passes and
carry no page of their own (stage1 · C57). Each stage's pages are admitted by
its own `system` row and bound by its own `K` rows; those stages have not opened, so their pages are
written but not yet read by a build.

A stage may also carry a policy sheet, `design/policy.md`, where a period is worth labelling. It is
not a page and not a constraint: it compresses an open plan, gives each scope the period it stands
in, and ties it to a `Plan` task range. The plan is the expansion and the sheet
the compression: every task belongs to a period, which claims its set in `Compresses`, and a
period's work that no task carries is a task to write, not a dash. It is entered from the plan
header, admitted by a `system` row; no `K` row binds it. The form is stage 1's, which owns the
standard (`stage1` · C85); stage 0's sheet was its first application.

A row is cited as its path and its ID: `stages/stage0/design/choices.md · C2`, or
`stages/stage0/design/rationale.md · R1`.

Terms are defined once in [`glossary.md`](glossary.md): line, task, stage, gate, lane, mark,
receipt, package, hands on, payer. A document uses them in that sense and does not redefine them.

## Who owns what

Each page owns one part of the design, and must not carry another's. No page absorbs another's
authority, and none is omittable: the facts, the bindings, the decisions, the reasons, the reading
and the register are separate records.

| Page | It owns | It must not own |
|---|---|---|
| `BRIEF.md` | Why the film exists: the spine's intent, the customisations (language, grid, no narration) | The look, a node's copy, the order of work |
| `STORYBOARD.md` | Each node as an object: date, title, claim, the device's verb, window, joins, the HUD's strings, the source | How it is built, what the look means, any check |
| `frame.md` | The constitution of the look: palette, light as meaning, materials, type, the gates, the motion look and its limits | Any node's content, any task, any number the clock generates |
| `design/plan.md` | The stage's object, *done means*, its tasks and lines in dependency order, the design file each line executes, and its *Design pages* table — the entry to its explanatory pages | Decisions, binding values, reasons |
| `design/scaffold.md` | The exits: one `E` row to one exit contract — what a task's process built that must not survive it, where it stands, the step that removes it, its state and its check; `E<n>` is a task's base row, `E<n>.<k>` a second contract; each row's `C` and `R` named | A decision, a reason, the film's code, a probe's evidence, a record's files |
| `design/constraints.md` | What holds, as a command and a path with its check | The reasoning, the meaning of the look |
| `design/choices.md` | Decisions, changes, debts, system rows: what was on the table, what was taken | Binding statements (those are `K`), reasons (`rationale.md`), the reading of expression |
| `design/rationale.md` | Why each `K` holds and each `C` was taken, from the viewpoint it answers to | New decisions, results |
| `design/space.md` | The set: what stands in a node, its geometry, its extent, its depth band, its support, ground and void, its light, its occlusion, and what the geometry affords | Any camera number, any transition, any reading of meaning |
| `design/camera.md` | The camera: shot size, angle, height, lens, path and states, speed, zoom, roll, focus, blur, anchors, the transition out, and why the set entails the move — and, per node, its own `Camera path curve` block under stage 1's rig: the poses, `d(t)`, the curve's curvature, the length, where a derivative breaks and what the screen reads | Any set dimension, any expression reading, the rig itself (stage 1's), a 3-D path for the reference |
| `design/evidence.md` | The proof of correspondence: per node, the original's frames and times, the still, the set observed, the measured camera row, the RE source, our side, the difference, the status | A decision, a defence, a value of ours that the film has not set |
| `design/aesthetic.md` | The expression reading: what space, camera and animation make visible, what they withhold, what the viewer must bring, where they fail, slot by slot and act by act, and the borrow/change/refuse line to the reference — with its numbered clauses (`A` rows), one setting each, naming the `C` that decides it | Any set dimension, any camera magnitude, any new decision, any binding number no `C` carries, any task, any result, any feeling attributed to an audience, or an audience of the reference's taken as ours |
| `content.md` (in `design/`) | The register of content state (IDs, owner file, status, source dossier, asset, licence, hash) and the change flow | The strings (the storyboard owns them), the checks (constraints own them), the reasons |
| `runtime/log.md` | Results: what a run measured or produced | Reasons, the narrative |
| `reference/` | Evidence about the reference film, its aesthetic reverse-engineering included | Anything about our film, and our audience |

The weights, in order:

- **The facts are not arguable.** `BRIEF.md`, `STORYBOARD.md` and `frame.md` are facts to the
  stages; a stage that departs from them writes a row.
- **Constraints bind.** A `K` row holds until a change row moves it.
- **Choices decide.** A `C` row records what was on the table and what was taken.
- **Rationale answers.** It says why each `K` holds and each `C` was taken, from the viewpoint it
  answers to.
- **The plan is the entry.** `design/plan.md` is where a build starts: it carries a *Design pages*
  table naming each explanatory page, what it explains, the task IDs that read it and the `C`/`K`
  rows that admit and bind it. Every plan line that executes a page names it, and no plan line
  restates a page's value.
- **The exits are named.** `design/scaffold.md` is the plan's counterpart: every task says what of
  its process must leave, the step that removes it, and the row that judges it; a task that built
  no scaffolding says so. It carries no decision and no reason.
- **The code is written by its stage, read here.** Stage 1 owns the standard and the gate reading of
  `film/`'s module design and comment hygiene; a comment that retells a record is a stand-in, an
  `E` row in the paying stage's `scaffold.md` (`stage1/K21`); the stage that owns the file pays every
  edit (`stage1/C80`, `stage1/K20`), and `stage1/K6` keeps this stage from writing it.
- **Space describes.** A `space.md` says what stands and what it affords; it decides no move and
  reads no meaning. Stage 1's grammar holds the set families; a stage's page holds its own nodes.
- **Camera composes.** A `camera.md` chooses the position and the move a set entails, at the speeds
  the grammar allows. It holds no set dimension and no reading of meaning, and it is written only
  after its node's `evidence.md` row is complete.
- **The camera is an object, and the rig is written once.** Stage 1's `camera.md` holds the rig —
  the frame, the pose, the dolly law, the curve and its curvature, the easing and where it breaks —
  and every reproduction stage carries one `Camera path curve` block per node under it
  (`stage1/K19`). A block states a node's trajectory in the world, never the film's clock and never
  the narrative arc; a designed move the module cannot yet pose is a debt with a payer; and the
  reference's path stays on the screen, because it never gave one in depth.
- **Evidence proves.** An `evidence.md` is the only page that may claim correspondence with the
  original: frames and times, the still, the measured row, our side, the difference. A node without
  a complete row is not evidenced, whatever the prose says.
- **The aesthetic page reads and decides nothing, and it is the code-facing layer.** Its only
  authority is over the meaning of what is already designed, and it carries no dimension or
  magnitude, no count and no frame count: it cites the page that does. Its `A` clauses are that
  authority made citable — one setting to a row, the `C` that decides it named on the row, the
  object page it cites where one carries the dimension. A comment points at a clause, never at
  `space.md` or `camera.md` directly.
- **The register tracks and decides nothing.** It holds where the content's state lives, not the
  content itself.
- **Each page answers to its rows.** Every section of an explanatory page names the `C` row that
  decided it and the `K` row it answers to; a value with no row behind it is a debt, written as one
  with its payer. No page is an orphan and no pointer runs one way.

A page that starts to carry another's authority is a change to this section: recorded as a row of
kind `system`, in the stage that was open when it moved.

## Three kinds of record

The log, the history and the rationale each carry one thing.

| Record | Carries | Left to the others |
|---|---|---|
| `runtime/log.md` | **Results.** What a run measured or produced: numbers, paths, verdicts. | The story of the work, and the reasons |
| The Git history | **The narrative.** What was done, in the order it was done, at the fineness the work had. | Results and reasons: it cites them by path and ID |
| `design/rationale.md` | **The knowledge.** Why each constraint holds and each choice was made: plain cause and effect. | What happened, and what it measured |

All explanation is in `rationale.md`: a constraint, a choice and a log row state facts under their
ID. A rationale answers to the macro plan — this page, and the stage's `plan.md`. Where it
disagrees with either, one of them is corrected, and the correction is a row in `choices.md`.

## The trace of a run

Every run leaves a trace: what it produced under `runtime/`, and a row in `log.md` that names it.
Three things say so, and none of them depends on being remembered:

- **The snapshot script says it.** A stage's snapshot script takes a line's frames, keeps them as
  one labelled sheet under `runtime/snapshots/`, and ends by printing the row the run owes the
  log — with its Result left to fill in.
- **The check says it.** `python tools/stage_check.py` reports a file under `runtime/` that no
  row of `log.md` names, and a change under `runtime/` that leaves `log.md` untouched.
- **The link check says it.** `python tools/docs_links.py` resolves every relative markdown link
  and every backticked path citation in the tracked markdown, against the citing file's folder,
  its stage folder, the repository root and the numbered reference folders. A bare filename, an
  expression, a glob, a placeholder, a skill name and an upstream package path are not citations;
  a non-existent path is accepted as declared only on the line of the `T`/`K`/`C`/`L` row that
  creates or removes it. A markdown link must resolve, and its fragment must name a heading.
  Run it from the repository root. The script's base (`ROOT`) follows the script's own location,
  not the shell cwd: invoking the copy under a `films/wtN` worktree sets the base to that
  checkout, which does not materialize the untracked `renders/`, `work/` and reference source
  dirs, and inflates the unresolved count; calling the root script from a worktree cwd still
  resolves against the real root. A high unresolved count from a worktree copy is a location
  artifact, not a document defect.
- **The guide says it.** [`rebuild-stage.md`](../agents/guides/rebuild-stage.md), *Working a
  line*, step 3.

## Two accountabilities

The stage system is answerable for the quality of the build: how each thing was made, measured,
changed and deferred. It is not answerable for the film's design.

The film's design lives in HyperFrames' own files at the root — `BRIEF.md`, `STORYBOARD.md`,
`frame.md`, and what the other [guides](../agents/guides/README.md) name. They are the project's
design files at execution depth, in HyperFrames' formats, and they answer to its design
requirements. The guides say how each is written.

The two refer to each other and neither stands in for the other. A frame of the storyboard may
name the stage and the task that builds it — `stage 2 · T12.1` — and a task's line in a plan names
the design file it executes. What the film is, is written in the design files; how it was built,
and why it came out as it did, in the stage's records.

## Changing what was designed

Nothing is frozen. The design-time and the run-time records are kept in different folders so that
the distance between them can be seen, not to keep either from moving.

1. **Design for the good result first.** A plan or a constraint is written as well as it can be
   when the stage opens. A later change is a cost the stage carries, not the way the stage works.
2. **A run can show a design wrong.** Then the design changes. The row is corrected where it
   stands in `constraints.md`; the change is a row of kind *change* in `choices.md`, naming that
   row; its reason is a row in `rationale.md`; the result that showed it stays in `log.md`. A
   later stage does the same in its own folder, writing the earlier stage's ID as `stage0/K3`.
3. **A debt keeps a stage focused.** What a stage decides not to finish — a shortcut, a probe left
   unmeasured, a question handed forward — is a row of kind *debt* in `choices.md`: what, why now,
   and the stage that pays it. At close, every debt names the stage that pays it.
4. **The explanation is not optional.** `python tools/stage_check.py` checks the pending change,
   and `python tools/stage_check.py --range <a>..<b>` each commit in a range. It reports a
   constraint changed without a choice and a rationale, a choice without its rationale, and a
   build change without a result in a log. It reports a change outside the stages that are open:
   a design changed in a stage that is not open without a *system* row in an open stage's
   `choices.md`, and anything built under a stage folder instead of `film/`. It reports; with
   `--strict` it also fails.
5. **This page changes the same way.** So does the design a stage carries before it opens. The
   change is a row of kind *system* in the `choices.md` of a stage that was open.

## Git

The history is the build's narrative, and each stage reads its own part of it by prefix.

- **Subject:** `stage<N>/<task>: <what was done>`, in the lowercase style of the rest of the
  history (`agents: …`, `reference: …`). This system and its pages are `stages: …`.
- **Granularity:** one commit per line or per task, at the fineness the work had. The small steps
  of a long task are the history's to keep, not the documents'.
- **Cite, do not restate.** The body names the records the commit produced or changed —
  `stages/stage3/runtime/log.md · L14`, `stages/stage3/design/choices.md · C3` — and any
  constraint it keeps or changes.
- **Worktrees:** stages 0–6 work their code in one or more workspaces at
  `stages/stage<N>/films/wtN` (`wt1` default); their records stay on trunk and land with the code.
  The rule and its runner are `stage0/C75`, `C76`; the stage-native path and the
  empty-after-land rule are `stage0/C86`; [`../agents/worktrees.md`](../agents/worktrees.md) is
  the day. **From stage 7 on there is no worktree:** the stage is worked on the trunk, with no
  branch and no land, because it carries a function and not a period (`stage1/C90`).
- **A stage's story:** `git log --grep '^stage0/' --reverse`.

## Working a stage

A stage opens when what it takes from the stages before stands — their *hands on* rows, drafted with
their design and confirmed as they close, and the rows it builds on — not when those stages have
closed. More than one stage may be open at once ([`stage0/design/choices.md`](stage0/design/choices.md) · C59,
C61): one film has one writer, so the overlap is a row of kind *system* in an open stage's
`choices.md`, naming the boundary between the stages' files, and a row taken from a stage that is
still open is its draft until that stage confirms it at its close.

1. **Open.** What it takes from the stages before stands, as above. Take up the stage's `design/`
   as it stood while the stage was not open: correct the object and the *Done means* of its
   `plan.md` where the stages before showed them wrong, and cut its tasks to lines from what
   those stages handed on; confirm, change or drop each row of its `choices.md`; confirm its rows
   in force — those handed on, cited as `stage0/K3`, and its own — and add any row it needs before
   it builds, each with its row in `rationale.md`. Take up every debt whose payer this stage is:
   the plan carries a line for each, naming the row that opened it; and, where a stage before
   carries a `scaffold.md`, every `standing` `E` row whose payer this stage is. Its snapshot script
   is the stage before's, copied unchanged into its `snapshots/`: it finds its stage from its own
   place.
2. **Work.** One line at a time. A line is finished when its frames have been looked at, `npm run
   check` is clean if code changed, its result is a row in `log.md`, and — where the stage carries
   a `design/scaffold.md` — its `E` row is set. A measurement is not shown
   to the person as a question: the tools carry the numbers, and a review shows a composed
   stretch's expression ([`AGENTS.md`](../AGENTS.md) · *What the person is shown*). Before a
   system or a
   named visual is hand-built, the registry is searched, as [`AGENTS.md`](../AGENTS.md) says of
   `/hyperframes-registry`; what it had, and why it was used or not, is a row in the log. A task
   of a
   content stage names the [guide](../agents/guides/README.md) it follows: the stage says what is
   built, when and under which constraints; the guide says how. Every rebuild task is read first
   through [`rebuild-stage.md`](../agents/guides/rebuild-stage.md): how one task sits in a stage.
3. **Close.** When *done* means holds — the gate, as *How a stage is evaluated* says — write the
   *hands on* rows with their rationale, see that every debt names the stage that pays it, and that
   every `E` row is `retired`, `none`, or `standing` with its payer, its check run. Closing
   gates nothing: the stage after this one opens when its own work starts, under the paragraph
   above. The package is the record; no separate sign-off is required.

Nothing is built outside the stages that are open. A stage writes `film/` while it is open; when
two are open, a task belongs to the stage that names it, and its records go there.
