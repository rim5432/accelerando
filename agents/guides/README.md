# guides/ — a reading guide for each kind of task

A guide is the reading path for one kind of task: what to open, in what order, how much of it, and
when you have read enough. It exists so that an agent handed a single line of intent can reach its
focused context without reading the whole project.

The handbooks in [`../seats/`](../seats/) are a different thing: they say what good looks like from
each seat. A guide tells you when to read one.

Every guide can be opened cold. Each restates the little it depends on.

## How to ask

Name three things — the **track**, the **target**, the **job** — and point at the guide. The rest of
the line is yours, in any language.

| You want to… | Say |
|---|---|
| Do **any rebuild task**, or one line of the open stage's plan, whatever its kind | `Rebuild · stage <N>: <the task or its line>. Follow agents/guides/rebuild-stage.md.` |
| Innovate, build or revise **one scene** of our film — its device, its motion and camera, its text | `Rebuild · scene <NN>: <job>. Follow agents/guides/rebuild-scene.md.` |
| Set or change how our film **looks** as a whole | `Rebuild · look: <what you want>. Follow agents/guides/rebuild-look.md.` |
| Change what **every scene shares** — the beam, the HUD system, the gates, the timeline | `Rebuild · shared layers: <what>. Follow agents/guides/rebuild-shared-layers.md.` |
| Make our **soundtrack** | `Rebuild · soundtrack: <scope>. Follow agents/guides/rebuild-soundtrack.md.` |
| Check our film **against the original** | `Rebuild · verify: <a scene, or the whole film>. Follow agents/guides/rebuild-verify.md.` |
| Make what we know about the **original** truer | `Reference · <a claim, a boundary, a scene, or "what is weakest">. Follow agents/guides/reference.md.` |
| Decide what **our version** is, or settle a conflict between seats | `Direction · <the decision>. Read agents/seats/direction.md.` |

Three of those, as they would actually be typed:

> Rebuild · stage 0: T2.2, the cost of the void. Follow `agents/guides/rebuild-stage.md`.

> Rebuild · scene 06: innovate the motion and the camera. Follow `agents/guides/rebuild-scene.md`.

> Reference · the boundary into AlphaFold. Follow `agents/guides/reference.md`.

If the track is not named, the question being asked decides it. *What does the original do?* is the
reference track. *What should our film do?* is the rebuild track. A task that seems to be both is two
tasks, and the reference one comes first: nobody can decide what ours does with a baseline they have
not read.

## The guides

| Track | Guide | For a task about… |
|---|---|---|
| Rebuild | [`rebuild-stage.md`](rebuild-stage.md) | any rebuild task: how it sits in a stage — where it comes from, what it is under, where its records go, how it is committed. Read before the others |
| Rebuild | [`rebuild-scene.md`](rebuild-scene.md) | one scene of our film |
| Rebuild | [`rebuild-look.md`](rebuild-look.md) | the look of the whole film |
| Rebuild | [`rebuild-shared-layers.md`](rebuild-shared-layers.md) | the void, the beam, the HUD system, the gates, the timeline |
| Rebuild | [`rebuild-soundtrack.md`](rebuild-soundtrack.md) | our sound |
| Rebuild | [`rebuild-verify.md`](rebuild-verify.md) | ours against the original |
| Reference | [`reference.md`](reference.md) | anything about what the original does |

## What the rebuild guides assume

Every rebuild task sits in a stage. [`rebuild-stage.md`](rebuild-stage.md) says which stage is
open, where the task comes from in its `plan.md`, what it is under, where each record of it goes,
and how it is committed. Every other rebuild guide assumes it has been read.

After the stage, reading on the rebuild track comes in three kinds, and every rebuild guide walks
them in the same order:

1. **Ours** — what we have already decided and built, in our own files. Read it first, even where
   it is empty: what exists decides whether you are proposing, implementing or revising.
2. **The baseline** — what the original does, taken first from its *model*: the shot script, the
   timeline tables and the notes under [`reference/`](../../reference/README.md). Stills are looked at
   freely. Any other evidence is read with the clock notes of that README in view. What the model
   cannot answer is a gap in the reference track: it goes to
   [`open-questions.md`](../../reference/08_notes/open-questions.md) or to
   [`reference.md`](reference.md), and it is not re-measured inside a rebuild task.
3. **The craft** — the HyperFrames skill for the job.

## What every guide ends with

- **Fixed and open** — what no task may break, which is the spine of the film, and what this task is
  free to change.
- **Write it down** — the file the result belongs in. A task is not finished when the result
  looks right; it is finished when the next agent can find out why it looks that way.
- **Look at what you made** — how to check the result. The commands are in [`AGENTS.md`](../../AGENTS.md),
  together with the environment this machine needs before any of them runs.
