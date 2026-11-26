# Guide · rebuild one scene

> For any task about **one scene of our film** — its device, its motion and camera, its text —
> whether you are proposing it, building it or revising it.

## Orientation

- This project rebuilds our own version of a reference film in HyperFrames. Work is split into two
  tracks. **You are on the rebuild track**: you are making *our* film. The reference is the baseline
  you depart from, not a target you have to hit.
- **You are working inside a stage.** Every rebuild task is a line of its stage's
  `design/plan.md`, under its `design/constraints.md`. [`rebuild-stage.md`](rebuild-stage.md) says
  where the task comes from, what it is under, where each record goes, and how it is committed; it
  is read before this guide.
- If what is really being asked is *what the original does here*, you are on the wrong track: use
  [`reference.md`](reference.md).
- The standard is the film's spine, in [`AGENTS.md`](../../AGENTS.md#the-films-spine). Read that
  section once if you have not; every line below assumes it.

## What the ask needs

| The ask names | If it does not |
|---|---|
| The **scene** — its name as in the reference's table (`AlphaGo`, `IMO Gold`) or its device ("the Go board") | Ask once. |
| The **job** — device, motion and camera, or text | Infer it from what was said; otherwise ask once. |
| The **mode** — propose, implement, or revise | Do not ask. What exists of ours decides it: nothing, and the scene is a proposal; a composition, and you are implementing; a complaint about it, and you are revising. |
| What the person wants | Optional. Left open, the choice is yours, inside "What is fixed". |

## The reading path

Three kinds of reading, in this order. Each says when you have read enough.

### 1 · Ours — what already exists for this scene

Read these first, even where they turn out to be empty.

- `STORYBOARD.md`, at the root of the repository — our film scene by scene. Find this scene's block:
  what it is for, its status, its source file, the decisions already made for it, and any recorded
  departure from the reference.
- `frame.md`, at the root — our design spec, once one has been written: the palette, type and
  components this scene has to use.
- The scene's composition: the file its storyboard block names as its source, under
  [`compositions/`](../../compositions/).
- The scene as it renders today, if it is built — a few stills from inside it. The command is in
  [`AGENTS.md`](../../AGENTS.md).

*Enough when* you know which mode you are in — and, in revise mode, what is wrong with what exists.

*If none of it exists*, you are proposing. A proposal is still a deliverable; see "Write it down".

### 2 · The baseline — what the original does in this scene

Start from the reference's **model**. All of it is on the capture clock, to a tenth of a second.

- The scene's row in [`reference/07_timeline/nodes.csv`](../../reference/07_timeline/nodes.csv):
  window, date, title, device, verb, claim.
- Its row in [`reference/07_timeline/tracks.md`](../../reference/07_timeline/tracks.md), § 4: every
  track of the scene side by side — date, device, camera, beam, title, light.
- Its section in [`reference/06_script/script.md`](../../reference/06_script/script.md): the device's
  phases, the copy, how the scene begins and how it leaves.
- The track this task is about, across the film, as the job needs:
  [`reference/08_notes/camera.md`](../../reference/08_notes/camera.md),
  [`reference/08_notes/effects.md`](../../reference/08_notes/effects.md),
  [`reference/07_timeline/rhythm.md`](../../reference/07_timeline/rhythm.md).
- The scene itself: a strip of exact frames across its window, then Read the image.
  `python -I reference/09_scripts/stills.py reference/00_source/original.mp4 /tmp/<scene>.jpg --from <first frame> --step 3 --count 24 --scale 0.5 --cols 6`
  gives 24 tiles at 0.1 s, each labelled with its frame and time; a frame is the time times 30.
  **Look at it; do not measure it.**

*Enough when* you can answer in three sentences: what the device does in this scene, what the camera
does, and how the scene begins and how it leaves.

*If the model cannot answer the three questions*, that is a gap in the reference track. Add one line
to [`open-questions.md`](../../reference/08_notes/open-questions.md) and go on with what the model
and the stills do say. The original is not re-measured inside a scene task.

### 3 · The craft — how to make it in HyperFrames

Only what the job needs:

- **Device** — `/hyperframes-registry` first, since it is searched before any named look is
  hand-built; then `/hyperframes-animation`.
- **Motion and camera** — `/hyperframes-animation` for the motion rules; `/hyperframes-keyframes` for
  camera moves that stay correct when a frame is sought directly.
- **Text** — `/hyperframes-animation` for the decode and the roll. Where the fields sit and how they
  enter is the HUD system's business, shared by every scene:
  [`rebuild-shared-layers.md`](rebuild-shared-layers.md).
- **Any job, before writing a composition** — `/hyperframes-core` for timing attributes and
  determinism, and "Key Rules" in [`AGENTS.md`](../../AGENTS.md).

A skill that is missing or stale is reported to the person. It is never installed by an agent.

## What is fixed, and what is open

### Fixed — for every scene and every job

These are the spine. Breaking any one of them costs more than any improvement can pay back.

- **One take.** Nothing in the scene may read as a cut: no fade or wipe in or out, no beam that
  disappears.
- **The HUD never moves.** All motion is motion of the world.
- **The device carries the meaning.** It performs its verb on screen: never simply present, and
  never still while it is on screen. How it arrives is the scene's choice. The original's devices
  are drawn by the beam, rise, fly in, grow, or precipitate out of another object
  ([`tracks.md`](../../reference/07_timeline/tracks.md), § 4).
- **The camera leaves along the curve** ([`AGENTS.md`](../../AGENTS.md#the-films-spine), spine 2).
  For the original this is not established
  ([`open-questions.md`](../../reference/08_notes/open-questions.md)).
- **Everything is a pure function of time**: nothing carried over from the frame before, no unseeded
  chance.
- **The scene's window** follows the curve's mapping, as its neighbours' windows do. It is not a
  number to type.
- **The device's claim**, and its rung on the ladder of scale — unless the ask changes them.

Two more come from the reference's measured grammar. They are not lines of the spine; they are kept
unless the person says otherwise:

- **A change of scene follows the node change**: its frame, in the same order at every boundary —
  the odometer starts as the old device leaves, the old copy clears, the title decodes, then device,
  date and subtitle arrive ([`tracks.md`](../../reference/07_timeline/tracks.md), § 3). Which of
  the three lands last is the scene's choice: the original keeps no order there.
- **The date holds for an event and walks through a range for a process**
  ([`axis.md`](../../reference/07_timeline/axis.md)). Which one a scene's date does follows from
  what the scene claims.

### Open — by job

**Motion and camera.** Yours to choose: the camera's path and speed; the depth structure and its
parallax; the order in which things move; how the device is born and how it leaves; the character of
the streaks.

Test every idea against one question: *does this make the single take more convincing?*

Questions worth asking before you choose:

- Which of our acts is this scene in — *Our games*, *The field*, *The proof*? Its window is in
  `STORYBOARD.md`. The reference's own bins (years, months, days) are not our acts, and its 2–4 /
  4–6 / 6–14 s rule of thumb is not ours: our windows run from 48 to 224 frames, set by the clock.
  A short window makes the moment brief; a long one can hold and let the device do the work.
- Does the camera arrive with velocity, and leave with it? A scene that settles before the next one
  begins reads as a cut, however smooth each half is on its own.
- What does the device's verb suggest? A chain folds — does the camera wait for it? A board fills
  with stones — does the camera dive in to read them? A tree grows — does the camera rise with it?
- What does the eye hold on to while everything else moves?
- What ends this scene — travel, the flash, or the white-out — and is the camera already committed
  to it?

**Device.** Geometry, material, light, inner motion, detail. Yours to choose, within the families in
[`../seats/devices.md`](../seats/devices.md).

**Text.** The wording, as long as it fits the line the layout gives it. It is written for our film;
the reference's strings are its author's.

## Write it down

A scene task is not finished when the composition looks right. It is finished when the next agent
can find out why it looks that way.

- **Code** — the scene's composition, named as the source in its storyboard block.
- **A decision, or a departure from the reference** — the scene's block in `STORYBOARD.md`.
  HyperFrames keeps a free paragraph under each scene, and any `- key: value` line added to it; put
  there what you decided and why. A departure that is not written there will be reported later as an
  error.
- **A rule that now applies to every scene** — not here. It belongs on the shared layers or in the
  look: [`rebuild-shared-layers.md`](rebuild-shared-layers.md),
  [`rebuild-look.md`](rebuild-look.md).
- **A gap in the reference model** — a new item in
  [`open-questions.md`](../../reference/08_notes/open-questions.md).

If `STORYBOARD.md` does not exist yet, create it with this scene as its first block. It is
HyperFrames' own per-scene plan file: a short front matter, then one `## Frame N — Title` section per
scene, made of `- key: value` lines and a paragraph. Its format is defined in the `/hyperframes`
skill, under the storyboard reference.

Do not create `BRIEF.md` as a side effect of a scene task. The brief is the person's confirmed intent
for the whole film, and it is written with them.

## Look at what you made

- **A strip of stills across the scene** — its first frames, several through its middle, its last.
  Motion is judged over time, so more than three. Read them before you report.
- **Direct seeks.** A snapshot renders its moment without the frame before it; playback in the
  preview does not. If the two disagree at the same moment, something is carrying state from one
  frame to the next.
- **Beside the reference**, at the same moments in its stills. You are checking that the device is
  legible and that its claim survives — not that the pixels match. Pixel matching is
  [`rebuild-verify.md`](rebuild-verify.md).
- **The check** — `npm run check`, clean, after any change to a composition.
- **For the person** — the Studio preview, so that the scene can be watched at speed. How to open it
  and how to stop it is in [`AGENTS.md`](../../AGENTS.md).
