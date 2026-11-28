# agents/ — further reading, when a task needs it

[`AGENTS.md`](../AGENTS.md) is the working page: the goal, the target format, the commands, the
film's spine and the framework's rules. Nothing in this folder is required reading.

- **Open a guide** when the task matches one. A guide is a reading path for one kind of task.
- **Open a handbook** only when about to work in its area. A handbook is the standard for that area.

## While nothing is built

If `index.html` still shows the scaffold's `Title` heading, the film does not exist yet, and neither
do its own files at the root: `STORYBOARD.md`, `frame.md`, `BRIEF.md`. Then:

- A task about one scene, the look, the soundtrack or a shared layer delivers a **written proposal**
  to the place its guide names: a scene's block in `STORYBOARD.md` (create the file with that
  block), the design spec, or the event map. It may add a throwaway prototype. It does not change
  the canvas of `index.html`.
- `BRIEF.md` is not created by a task. It is the person's confirmed intent for the whole film, and
  it is written with them.
- A task about what the original does writes to the reference's script, timeline and notes, never
  to the files above.

## Two tracks

- **Reference work** asks *what does the original do?* Read the evidence under `reference/`; write
  the answer into its script, timeline and notes. Done means the archive is more precise than it
  was.
- **Rebuild work** asks *what should our film do?* Read what already exists of ours, then what the
  original does there, then the skill for the job. Write the result to our files or our
  compositions. Done means something of ours is built or written down.
- Settle the first before the second, and not in the same pass. A fact the reference's notes lack is
  added to [`reference/08_notes/open-questions.md`](../reference/08_notes/open-questions.md) for
  reference work to settle. It is not re-measured in the middle of a rebuild task, and it is not
  guessed.

The rebuild track advances in stages, in the order of
[`stages/`](../stages/roadmap.md). A plan stays open; its policy sheet says which scope is in
progress. Each stage writes two kinds of page, and the difference between them is what keeps a
moving build readable.

**Its records** — `plan.md`, `constraints.md`, `choices.md`, `rationale.md` and `runtime/log.md`.
They carry what the stage intends, what binds it, what it decided and why, and what a run produced.
A decision, a binding or a reason lives in them and nowhere else. A `K` row is a constraint on the
build and on the record, stated as a command, a path and its check; it may say where a value lives,
and it does not decide the look or explain the expression. What an earlier stage handed on
is in that stage's `constraints.md`; a later stage that changes it writes the change in its own
`choices.md` and its reason in its `rationale.md`.

**Its design pages** — `space.md`, `camera.md`, `evidence.md`, `aesthetic.md` and `content.md`,
where the stage carries them. They read the set, the camera, the proof against the original, the
expression, and the state of the content. They are not records and decide nothing: a decision a
page names is a row of `choices.md`, a thing it needs true is a row of `constraints.md`, and a
reason is a row of `rationale.md`. The explanatory pages are admitted by the plan's *Design pages*
table — each page, the tasks that read it and the `C`/`K` rows that admit and bind it, and the page
names the same back ([`stage1`](../stages/stage1/design/constraints.md) · K17, K18); a page no plan
line reaches is an orphan. The content register is a page of state, not of explanation: it is
reached from the plan's header, by the row that admits it (`stage1` · C52, C79). `choices.md` records the
decision that put a page there, and `rationale.md` cites it for the reading behind a choice, by
link; no other record restates what the page says. A page is a reading, not a result: a stage that
is not building carries its pages written, not yet read by a build.

**Its policy sheet** — `design/policy.md`, where the stage carries one. It is neither a record nor
a page: it explains nothing, it compresses an open plan for a period, and it gives each scope a
status — sealed, open, frozen or out — stamped with the period that set it (`P1`), with a `Plan`
task range, the `C`/`K` rows that decide and the `R` that argues it. Under the line it judges the
stage, one paragraph a period.
It is entered from the plan header and admitted by a `system` row; no `K` row binds it. Read it
before the plan. Only stages 0–3 carry one today.

A stage says what is built, when and under which constraints; a guide says how to do one kind of
task. A task in a content stage's plan names the guide it follows. The stage records are answerable
for the quality of the build; the design files at the root, for the film's design.

## Guides — by task

| The task | Guide |
|---|---|
| Any rebuild task: how it sits in a stage — where it comes from, what it is under, where its records go, how it is committed | [`guides/rebuild-stage.md`](guides/rebuild-stage.md) |
| One scene of our film: its device, its motion and camera, its text | [`guides/rebuild-scene.md`](guides/rebuild-scene.md) |
| How the whole film looks | [`guides/rebuild-look.md`](guides/rebuild-look.md) |
| What every scene shares: the beam, the HUD system, the gates, the timeline | [`guides/rebuild-shared-layers.md`](guides/rebuild-shared-layers.md) |
| Our soundtrack | [`guides/rebuild-soundtrack.md`](guides/rebuild-soundtrack.md) |
| Ours against the original | [`guides/rebuild-verify.md`](guides/rebuild-verify.md) |
| What the original does: a claim, a boundary, a scene, or the weakest part of its notes | [`guides/reference.md`](guides/reference.md) |

The line to type for each of them is in [`guides/README.md`](guides/README.md). Its form is the
track, the target, the job and the guide:

> Rebuild · scene 06: innovate the motion and camera. Follow `agents/guides/rebuild-scene.md`.

## Handbooks — by area

Each handbook has two halves, and a task needs only one of them. **On the reference** is how to
establish what the original does through that lens: reference work, from the evidence. **On our
film** is what to decide and build for ours: rebuild work, from the reference's notes and our own
files.

| Area | Open it when about to… | Handbook |
|---|---|---|
| Direction | decide what our version is, or settle a conflict between areas | [`seats/direction.md`](seats/direction.md) |
| Reverse-engineering | judge how well the reference is known, or improve its evidence | [`seats/reverse-engineering.md`](seats/reverse-engineering.md) |
| Structure & timing | cut or generate the film's timing | [`seats/structure.md`](seats/structure.md) |
| Devices | build, or study, one of the procedural objects | [`seats/devices.md`](seats/devices.md) |
| Motion & camera | design how a scene moves | [`seats/motion.md`](seats/motion.md) |
| HUD & copy | write the on-screen text, or build the text system | [`seats/hud-and-copy.md`](seats/hud-and-copy.md) |
| Look | set the palette, the light or the type | [`seats/look.md`](seats/look.md) |
| Sound | make our soundtrack, or map the original's | [`seats/sound.md`](seats/sound.md) |
| Systems | build the timeline, the layers, or the determinism they need | [`seats/systems.md`](seats/systems.md) |
| Verification | compare our film with the original | [`seats/verification.md`](seats/verification.md) |

## Words used here

- **The reference, the original** — the film being rebuilt.
- **The model** — what is concluded about the original: `reference/06_script/`,
  `reference/07_timeline/`, `reference/08_notes/`.
- **A scene** — one moment of the film. The same unit is a *segment* in the timeline tables and a
  *frame* in HyperFrames' storyboard.
- **A device** — the procedural object a scene is built around, which performs that scene's verb.
- **The beam** — the thin line with a red head that points at each device, draws it, and travels
  between devices in place of a cut.
- **The baseline** — what the original does in the place a task is about.
- **A record** — `plan.md`, `constraints.md`, `choices.md`, `rationale.md` or `runtime/log.md`: what
  the stage intends, binds, decides or measured. A decision, a binding and a reason live here.
- **A design page** — `space.md`, `camera.md`, `evidence.md`, `aesthetic.md` or `content.md`: a
  reading carried beside the records, admitted by the plan's *Design pages* table, cited for depth
  from `rationale.md` by link, and deciding nothing (`stage1` · K17).
- **A policy sheet** — `design/policy.md`, where the stage carries one: the period's macro line,
  not a page and not a constraint. It compresses an open plan and admits a `Plan` range; it is read
  from the plan header, not the *Design pages* table.
- **Our files** — `BRIEF.md`, `STORYBOARD.md` and `frame.md` at the root, with `compositions/` and
  `assets/`: our film. The three documents are HyperFrames' design files at execution depth: they
  answer to its design requirements, may name the stage and the task that build each part, and
  leave how it was built to [`stages/`](../stages/roadmap.md).

## Editing these pages

Say where a fact lives instead of copying it, and write a constraint as a command, a path and the
way to check it. A value that can change — a time, a count, what exists — belongs in the file that
owns it.
