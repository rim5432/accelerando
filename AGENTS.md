# HyperFrames Composition Project — accelerando

This folder is a [HyperFrames](https://hyperframes.heygen.com) video: HTML, CSS and seekable
animations (GSAP by default) that the `hyperframes` CLI previews in the browser and renders to
MP4.

**Read in this order.** This file, for what the project is and how to work in it. Then the state:
[`README.md`](README.md) · *The stages* for what each stage is and where its record lives, and the
README or `design/policy.md` of the stage this session is building for its ledger. Which stage that
is comes from the person, not from a page. Then, for anything that builds,
[`stages/roadmap.md`](stages/roadmap.md), for how the build is staged. Then `/hyperframes`, for how
HyperFrames itself works. Then, for a rebuild task,
[`agents/guides/rebuild-stage.md`](agents/guides/rebuild-stage.md) — how a task sits in a stage —
and the guide of its kind; for any other task, the guide it matches, in
[`agents/guides/`](agents/guides/README.md).

A cold start is over when you can say three things without opening another page: which stage owns
the change, which file it is written in, and which check proves it. If you cannot, the page you
skipped is the one that says so — not a summary page to be added beside it.

## Code

This is the page's first rule. On how code is written or shown, it outranks the rest of this page
and every skill, guide and seat. It holds for code written to the repository, for a patch, and for
a code block in a reply.

- **Compact and continuous.** Keep code blocks so: no gratuitous sectioning, no duplicated context,
  no verbose comments.
- **Intent.** Prefer clear naming, types, structure and tests to express it.
- **Comments.** Reserve them for rationale ("why"), constraints, pitfalls and non-obvious decisions.
  Do not narrate what the code plainly does. A comment that retells a stage's plan, rationale or
  aesthetic is not a comment but a stand-in of the record: it is an `E` row in the stage that owns
  the file, and it exits at that stage's line (`stage1/K21`). A semantic setting the code needs
  points at the aesthetic clause that carries it (`stageN/A<n>`); it is not restated beside the
  line, and it does not point at `space.md` or `camera.md` directly — the clause carries that
  pointer.
- **Documentation.** Place file and module documentation at the top. Keep a local comment only where
  it is necessary, and do not relocate a critical explanation away from the code just to centralize
  it.
- **Patches.** Include only the necessary surrounding context, and do not over-fragment the file,
  without compromising readability or safety.

## This project

**Goal.** Rebuild our own version of a reference film as a HyperFrames composition: a vertical,
single-take film that compresses the history of AI onto one exponential curve. We keep its spine
(below). We replace what belongs to its author: the wording, the soundtrack, the credit line, and
the claims the copy makes.

**Target format.** 1080 × 1920 (9:16, vertical) · 30 fps · 91.3 s (2739 frames). These are the
reference film's length and frame rate, taken from its capture
([`reference/00_source/probe.json`](reference/00_source/probe.json)), which is 480 × 852. A departure
from them is a decision, and is written down as one.

**State of the build.** This page carries no state, by rule. One owner per fact: the stage that is
building owns its ledger — `design/policy.md`, where the stage carries one, for the period's line
(sealed, open, frozen or out, with a `Plan` range and the `R` row that argues each status);
`plan.md` for what it builds; `design/scaffold.md`, where it carries one, for what each task's
process must leave and the step that removes it; `runtime/log.md` for what a run produced; and its
README, where it has one, for the state in one page. A stage without a policy sheet keeps its plan's
*Open* / *Not open* line. Which stage is building this session is the person's word, not a page's:
fix it in that stage's folder when work starts, and leave it there when it ends. The root
composition is at the target format; what it mounts is what exists.

**Language.** Everything authored in this repository is written in English: documents, comments,
file names. The reference's own on-screen strings are quoted data.

**Where things are.**

| Path | What it is |
|---|---|
| [`reference/`](reference/README.md) | The reference film: capture, measurements, shot script, timeline facts, notes. Evidence — and `nodes/`, our per-slot set/camera/evidence readings, which are ours and never evidence, plus `grammar/`, the film-wide set and camera grammar those node pages apply. Nothing captured from it ships. |
| [`agents/guides/`](agents/guides/README.md) | A reading guide per kind of task. Open one when the task matches. |
| [`agents/seats/`](agents/seats/) | A handbook per area of work. Optional: open one only when about to work in its area. |
| [`film/`](film/) | The film itself: what the root mounts and what ships — `layers/` (the five compositions), `systems/` (the modules a layer draws from), `devices/` (one module to a node), `timing.js` (the one table), `audio/` — the soundtrack's Csound orchestra now, the bed once it is real. A path the film ships through never carries a stage number. |
| [`stages/`](stages/roadmap.md) | The build's record: one folder per stage, holding its plan, its constraints, its choices and debts, their rationale, its log, its probes and the scripts that take a run — and, where it carries them, `design/policy.md`, the period's line, and `design/scaffold.md`, the exits — one `E` row to one exit contract, a task's base row `E<n>` and a second contract `E<n>.<k>`. Its `design/` carries one look page, `aesthetic.md` (the expression reading and the `A` clauses), and `content.md`, the content register; both decide nothing — the records still hold the decisions, the bindings and the reasons. The object pages — `space.md` (the set), `camera.md` (the camera over it) and `evidence.md` (the ledger against the original) — and their `numbers.csv` live under [`reference/nodes/`](reference/nodes/README.md), one folder per slot, keyed to `reference/07_timeline/nodes.csv`; a stage's `aesthetic.md` points at them and keeps expression only. Nothing under `stages/` ships: a composition there is a probe, kept as evidence and never promoted. |
| `index.html`, `meta.json`, `assets/` | The root composition, which mounts `film/` in the stack's order; the project's metadata; the media the film and its probes use. `compositions/` is the registry's block path and stays empty unless a block is installed. |
| `tools/` | The project's tools, and Stage 0's to keep — not a film stage's: the environment helpers, the records check, the link check and the clock's generator and its checks, each mapped in `tools/README.md` with its command and its readers. Stage 0 is the project's environment, and its policy keeps this folder open ([`stages/stage0/design/policy.md`](stages/stage0/design/policy.md) · P2). A script that builds one node's content lives in that node's stage, not here. |
| `eslint.config.js`, `stylelint.config.js`, `.prettierrc.json` | How the code is checked and laid out. `npm run lint` runs them. |

**The film's tree, and the stages'.** Two trees, and each thing has one home: `film/` is what the
film is, `stages/` is what the build did.

- **The film ships from `film/`.** The root mounts `film/` and nothing else: `index.html` names the
  stack's order and carries the temp track, and every layer, system and device it mounts is a path
  under `film/`. Whatever a stage builds or a later pass polishes, it writes in `film/` — a node's
  device, a frame's module, the one table, the bed — and records it in its own folder.
- **A stage folder is a record.** `design/`, `runtime/`, `probes/` and `tools/` — the scripts that
  take a run. A composition under `stages/` is a probe: of a capability, a hard move, a gate
  package — built to be looked at and **kept as evidence**. It is not a version of the film, and
  nothing is promoted out of it.
- **`work/` is a shelf, and a stage empties its own.** A stage's outputs — renders, probe output,
  caches — live under `work/stage<N>/` while the stage needs them and are deleted when the work they
  served is done and its record is written. `work/<topic>/` is one investigation the tree reads, and
  nothing under `work/` is committed. No finished stage leaves a `work/stage<N>/` behind.
- **Ownership is by window, not by path.** The stage with an open build scope writes `film/`; a
  change there is charged to its `choices.md` and `runtime/log.md` as any build change is. A stage
  whose build has finished owns no file in `film/`; its policy sheet seals that scope, and reopening
  it takes a new period row — its records say what it built, and `git` says when.

**The split, as landed** (stage 2's `C20`). The five compositions stand in `film/layers/`,
the six systems in `film/systems/`, the one table in `film/timing.js`, and its generator and two
checks in `tools/clock/`. `stages/stage2/` holds the record, its probes and the scripts that take a
run. Every file from here is written in `film/`; nothing new is written under a stage folder but a
probe and the scripts that read the film.

**Reading the reference.** Open [`reference/README.md`](reference/README.md) first for its map and
its clock conventions: the per-frame tables, the audio tables, the contact sheets and the prose all
keep the capture clock; only the 1 fps OCR set (`sec` columns) does not. A build starts
from [`reference/07_timeline/`](reference/07_timeline/tracks.md) for the timeline facts, and goes on,
as the task needs, to [`04_audio/`](reference/04_audio/README.md) for sound events, to
[`05_sheets/`](reference/05_sheets/) and [`01_frames/`](reference/01_frames/) for what it looks
like, and to [`06_script/`](reference/06_script/script.md) for the copy and the scene-by-scene
reading. What is not yet known about the original is listed in
[`reference/08_notes/open-questions.md`](reference/08_notes/open-questions.md).

**Reading the stages.** Open [`stages/roadmap.md`](stages/roadmap.md) for the order of the stages,
how a stage is cut, and which document holds which record. Then the stage you are working in:
read its `design/policy.md` first, where it carries one — its `Plan` column admits the tasks, and
its line says what is sealed, open, frozen or out. Every plan stays open; a plan's *Open* /
*Not open* line is only a fallback for a stage with no policy sheet. A task belongs to the stage
whose policy admits it. Stages are growable, but growth is a period row, not a plan reopening:
an open scope may gain a task, and a sealed scope needs a new period row and its rationale. A
build finishing is not a plan close — *done means* holds, the constraints pass, and no separate
sign-off is required. Its `plan.md` says what is in progress, and its `design/constraints.md` what
it is under; where it carries one, `design/scaffold.md` says what each task's process must leave.
Its object pages say the rest: each node's folder under
[`reference/nodes/`](reference/nodes/README.md) holds `space.md` (what it stands in),
`camera.md` (how the camera moves over it and why the set affords the move) and `evidence.md`
(whether it matches the original, frame by frame); stage 1's set/camera grammar stands in
[`reference/grammar/`](reference/grammar/README.md) because this stage has no nodes. For one
task, [`agents/guides/rebuild-stage.md`](agents/guides/rebuild-stage.md) is the must-read: where
the task comes from, how it is worked and checked, where each record goes, and how it is
committed. Nothing is frozen but a policy line, and a change is recorded; `python
tools/stage_check.py` says whether the pending change carries its records.

**Policy.** A `design/policy.md` is a policy sheet, not a page and not a constraint: it explains
nothing of its own, it compresses an open plan for a period, it points to the rows that decide,
and on the line it cites the `R` row that argues each status. It owns
the macro line — what is sealed, open, frozen or out — and the `Plan` admission that ties each
scope to a task range. It is entered from the plan header, admitted by a `system` row; no `K` row
binds it. A status names the period that set it, a move is written `P3 ← P1` with its reasons
chained, and `## Standing` records what the sheet judged the stage worth in that period. It is read
before the plan. A stage without one keeps the older *Open* / *Not open* plan line until it has a
period worth labelling.

**Two kinds of task.** *What does the original do?* is reference work. It is answered from the
evidence and written into the reference's script, timeline and notes. *What should our film do?* is
a decision. It is not in the reference, and it is written to our own files at the root
(`STORYBOARD.md`, `frame.md`, `BRIEF.md`, once they exist). Do not settle both in one pass.

Rebuild work advances in stages, in the order of [`stages/`](stages/roadmap.md): the stages that
are open have their `plan.md` say what is in progress, and nothing outside those stages is built
until it is done. A commit is the build's narrative, and cites the records it changes
([`Git`](stages/roadmap.md#git)).

**When a document and the data disagree**, the data wins. Correct the document where it stands.

**A finish writes state to its owner.** A run's result goes to the stage's `runtime/log.md`; a change
of what stands, to that stage's README, where it has one; a decision, to `design/choices.md`, and its
reason to `rationale.md`. No fourth place: a summary page beside them is a second copy of the state,
and the second copy goes stale first.

**What the person is shown.** The tools carry the numbers; the person carries the judgment of
expression. Keep the two apart.

- **A number is never a question.** Windows, pulses, offsets, seams, contrast and byte equality are
  measured by a script and written in the log. They are not put to the person, and no gate waits on
  their reading of one.
- **A flat sketch is not a review.** A stretch with no device, no imagery and no camera change
  cannot form an impression; showing it asks the person to approve what they cannot see. It is an
  instrument for us, checked by the machine.
- **A review shows expression.** A stretch at speed with its devices, its camera and its motion in
  one frame — the curve's acceleration read through the camera, the head's follow, a node doing its
  verb — or a still of a composed scene. One node is enough when it carries its device and its
  intention.
- **One to three questions, never a parameter.** Does the acceleration read? Does the device perform
  its verb? Does the scene land? If the answer can be counted, it is not asked.
- **If the person cannot see it, it is not ready to show.** Build the missing element — the device,
  the camera move, the imagery — and show it then.

## Worktrees

A stage's **code** is worked in its own worktree; its **records** stay on trunk. One rule for stages
0–6: one or more code workspaces, each at `stages/stage<N>/films/wtN` — `wt1` by default, `wt2`
for a second line — with branch `stage/<N>` for `wt1` and `stage/<N>-wtN` for a later workspace.
A stage that works a named period tags its branch: `wt.tag<N>` (`git config wt.tag3 s3b`) makes
`wt1`'s branch read `stage/<N>-<tag>` — `stage/3-s3b` — while the folder stays `films/wtN`.

**From stage 7 on there is no worktree.** A stage after the frame — 7, 8, 9 and the lock — is
worked in the main tree: no `films/wtN`, no `stage/<N>` branch, no land. It carries a function,
not a period, so it has nothing to land, and the trunk's own history is its record
(`stage1/C90`, first recorded in `stage8/C6`). `wt.py doctor` asks no such stage for a workspace.
The worktree lives under the stage that owns the code, nowhere else: not beside the repository,
not in `_scratch`, not in a hand-named folder. The branch carries `film/**`, the film's root design
files (`STORYBOARD.md`, `frame.md`, `BRIEF.md`), and the stage's `probes/**` and runtime JSON. It
never carries `stages/**/design/**`, `stages/**/runtime/*.md`, `stages/roadmap.md`,
`stages/glossary.md`, `film/timing.js` or `tools/clock/timing.json`; those are written and
committed on trunk, once, at land.

```text
python tools/wt.py new 3                 # stages/stage3/films/wt1, branch stage/3
python tools/wt.py new 3 -Name wt2       # a second line, branch stage/3-wt2
python tools/wt.py land 3 -Subject "stage3/T3.3: ..." -Body "..."
python tools/wt.py rm 3                  # only an abandoned line; land already removes the sandbox
```

`tools/wt.py` also has `init`, `list`, `sync` and `doctor`; the pre-commit hook it installs
refuses a record on a `stage/*` branch. **Only code crosses into the main tree.** `land` squashes
the branch into trunk, regenerates the clock table, commits the record the stage wrote on trunk,
and then removes the sandbox and its branch; a worktree left behind after a land is a leak, not a
spare. `rm` is for an abandoned line. `wt.ps1` is a four-line forwarder for PowerShell muscle
memory; it holds no logic. Read [`agents/worktrees.md`](agents/worktrees.md) before the first one:
it is the day, the path table and the rules. The split between stages is `stage3/C18`; the
worktree rule and its runner are `stage0/C75`, `C76`; the stage-native path and the
empty-after-land rule are `stage0/C86`; the rule for stages 0–6 is `stage3/C33` — `tools/stage_check.py`
rule `P` reports a stage folder that carries its bench beside its records, and `python tools/wt.py doctor`
lists the stages with no `films/wtN` — while from stage 7 the trunk rule is `stage1/C90`. This changes
where code is edited, not who owns which file.

## Commands

Set the environment first, once per shell session. Without it the CLI tries to download Chrome and
hangs offline, and cannot find ffmpeg (see [Machine notes](#machine-notes-windows)).

```bash
. .\tools\env.ps1      # PowerShell
. ./tools/env.sh       # Git Bash, or any other sh

npm install                                # once per machine: the code linters and the formatter
npm run check                              # npm run lint, then runtime + layout + motion + contrast
npm run lint:fix                            # what the lint can fix itself, written to the files
npx hyperframes snapshot --at 1,3,5         # PNG frames at those seconds
npx hyperframes preview --background        # persistent Studio preview, agent-safe
npx hyperframes preview --status            # confirm it is listening
npx hyperframes preview --stop              # stop it when review is finished
npm run render                              # render to MP4
npm run publish                             # the CLI marks this deprecated: npx hyperframes share
```

Less often:

```bash
npm run dev                                 # human-operated foreground preview (blocks until stopped)
npm run lint                               # ESLint, Stylelint and Prettier on the code, without the browser
npx hyperframes lint --verbose              # include info-level findings
npx hyperframes lint --json                 # machine-readable output for CI
npx hyperframes docs <topic>                # data-attributes, gsap, compositions, rendering, audio, transcribe, motion-blur, examples, troubleshooting
npx hyperframes history begin --who <name> --label "<what you are about to do>"   # before editing the project
npx hyperframes history --since mine --who <name>                                  # what the person changed since your last turn
npx hyperframes history end                                                        # when the edit is done
python tools/stage_check.py                  # the stage records of the pending change: every change carries its records
python tools/docs_links.py                   # every relative link and backticked path citation in the tracked markdown resolves
python tools/stage_house.py --strict          # a stage folder holds source and evidence, not a build output
```

- **Studio handoff.** Use `npx hyperframes preview --background`. Do not wrap `npm run dev` in a
  shell or tool background runner: that process is owned by the session that started it and can
  disappear while the browser stays open, leaving refreshes at `ERR_CONNECTION_TIMED_OUT`. Verify
  with `preview --status`, keep it alive through review, and stop it with `preview --stop`.
- **Back from the desktop app.** Once this project has been opened in the HyperFrames desktop app,
  run `npx hyperframes catch-up` before the next change here. It lists what the person asked Framey
  in the app and which files have changed since.
- **Code lint.** `npm run check` runs `npm run lint` first and stops there on a finding: ESLint on
  the scripts, inside the HTML and out of it, Stylelint on the styles, Prettier on the layout. Run
  `npm run lint:fix`; what it leaves is changed by hand.
- **Pinned CLI version.** The scripts pin an exact `hyperframes@X.Y.Z` so the project re-renders
  identically over time. To move up: `npx hyperframes@latest upgrade --project . --check` shows the
  delta; `npx hyperframes@latest upgrade --project .` rewrites the pins. Always unpinned: the pinned
  script would re-run the old version against itself. The lint tools are pinned too, as exact
  `devDependencies`: to move one up, change its version in `package.json` and run `npm install`.

## The film's spine

Six properties carry the film. A change that breaks any of them costs more than it can pay back,
however good it looks. Each is given with the way to check it.

1. **One take.** There are no cuts. The HUD holds still while the world moves, the beam persists and
   only re-aims, and a change of scene is camera travel. The only interruptions are one white flash
   and one black dip. *Check:* across any scene boundary it reads as the same shot — no dissolve,
   wipe or fade, no moving HUD, no beam that disappears.
2. **The curve is the clock.** The exponential axis decides where each scene sits, how long it lasts
   and which way the camera leaves
   ([`reference/07_timeline/axis.md`](reference/07_timeline/axis.md)). Scene durations are generated
   from that mapping. *Check:* no duration is a typed number.
3. **The device carries the meaning.** Each scene has one procedural device performing one verb, and
   the copy only labels it. *Check:* the scene still reads with the sound off and the picture
   blurred.
4. **Scale only rises.** A point becomes a plane, then a volume, a field, a world. *Check:* no later
   scene has a device less general than an earlier one. Screen size is not the measure
   ([`stages/roadmap.md`](stages/roadmap.md), *How a stage is evaluated*).
5. **Seekable, not real-time.** The original is a running program, rendered frame after frame.
   HyperFrames asks for any frame in any order. *Check:* every frame is computable from its time
   alone — nothing carried over from the frame before, no unseeded randomness, no clock.
6. **Match only what was measured.** A rebuild can be only as precise as the reference archive.
   *Check:* before calling a difference an error, rule out a time-base offset, a sampling gap and an
   unmeasured value ([`open-questions.md`](reference/08_notes/open-questions.md)).

## Skills

**Invoke the relevant skill before writing or modifying compositions.** Skills encode framework-specific patterns (e.g., `window.__timelines` registration, `data-*` attribute semantics, shader-compatible CSS rules) that generic web docs don't cover, so compositions written without them break.

`/hyperframes` is the entry point for anything done with HyperFrames. The rest of this list is its
drill-down, loaded for the job at hand.

- `/hyperframes` — the entry point and the work loop for any request to make, edit, animate or
  render. Carries the render contract. Read it before any other skill.
- `/hyperframes-core` — the composition contract: structure, `data-*` timing, tracks,
  sub-compositions, determinism. Before writing any composition.
- `/hyperframes-cli` — the CLI by job: scaffold, check, look at frames, edit the timeline, preview,
  render, publish, project history.
- `/hyperframes-animation` — motion rules, scene blueprints, transitions, runtime adapters.
- `/hyperframes-keyframes` — seek-safe camera moves: punch-in and out, zoom, reframe, paths, masks,
  3D.
- `/hyperframes-creative` — design spec, palettes, typography, narration, beat planning.
- `/hyperframes-audio` — mixing audio that is already placed: fades, levels, automation, ducking,
  effects.
- `/hyperframes-registry` — ready-made blocks and components installed as editable source. Search
  it before hand-building any named visual.
- `/hyperframes-studio` — laying a project out so that it reads well in Studio: tracks, lanes,
  sub-compositions, safe zones.
- `/media-use` — get or make any media (music, sound effects, images, voiceover, avatar and
  generated video, transcripts, cutouts, colour grades) and mix placed audio.
- `/figma`, `/slideshow`, `/remotion-to-hyperframes`, `/reverse-any-video`, `/style-sampling` — the
  rest of the catalog. Use only if installed.

**Changing how real footage or images look or reveal?** Load `/media-use` and read its `references/media-treatments.md` before editing, even when the request only says dark, flat, boring, retro, private, or “make the reveal cooler.” It governs how footage is treated, never whether media may be used. Use canonical media treatments and seek-safe motion; do not improvise equivalent CSS/SVG filters or overlays.

> **Tailwind v4 projects** (`hyperframes init --tailwind`): see `hyperframes-cli/references/init-and-scaffold.md` (Tailwind).

> **Using a HyperFrames plugin?** Load skills from that installed bundle and follow
> its `hyperframes/references/plugin-installation.md` execution rules. The person updates
> the plugin through its plugin manager; the standalone commands below do not apply.
>
> **Standalone skill missing or stale?** Installing and updating skills is the person's step:
> tell them which skill is missing or stale, and do not run the install yourself. For the user:
> `npx hyperframes skills update <name>` installs/refreshes that skill, and bare
> `npx hyperframes skills update` refreshes the core set plus everything already installed —
> neither pulls the full set. Newly installed skills load in a new agent session.

## Machine notes (Windows)

The environment for check, render and preview is not persisted machine-wide. Set it per session by
dot-sourcing the helper for your shell — the first lines of [Commands](#commands):

```powershell
. .\tools\env.ps1      # PowerShell
. ./tools/env.sh       # Git Bash, or any other sh
```

- Browser: no Chrome or chrome-headless-shell is installed here. Without `HYPERFRAMES_BROWSER_PATH`
  the CLI downloads Chrome and hangs offline. The helper points it at the installed Edge, which the
  CLI accepts.
- ffmpeg/ffprobe: installed outside `PATH`. The helper prepends their folder.
- Network: reached through a local proxy (`127.0.0.1:7890`). PowerShell and `gh` use it; Node's
  `fetch` does not below Node 24, and above it only with `NODE_USE_ENV_PROXY=1`. The helper puts the
  toolchain's Node 24 first on `PATH` and sets the proxy variables — without that, the CLI's
  `catalog`, `add` and `share` fail on DNS while everything else works.
- Python: the one on `PATH` is a sandbox build without OpenCV, which the snapshot sheet needs. The
  helper exports `$env:PY` as the 3.12 install that has it; run `stages/stage0/snapshots/snapshot.py`
  with `& $env:PY`.
- Disk: `C:` is small — about 7 GB free here — and `%TEMP%` starts on it. A render copies the whole
  project into a temp folder (2.3 GB for the root), and a failed render leaves its
  `hf-render-span-*` folder behind. Both helpers put `TEMP`/`TMP` at `D:\myhyperframes\tmp`; keep
  any other transient file on `D:`, and delete the `hf-render-span-*` folders you leave.
- The render slot and its cache: `~\.cache\hyperframes` (about 1.1 GB, most of it the Studio
  history) sits on `C:` and holds `locks/render.lock`, the one slot all renders take. Leave its
  path alone, or move it for every agent in one step — a cache per session splits the slot, and
  two renders then starve each other. When `C:` runs low, prune `%TEMP%` first, then the history.
- The paths themselves live in the two helpers. Change both together.

## Traps a fresh agent hits here

- **The tools run from the repository root.** `tools/docs_links.py` resolves every citation
  against the repository the script sits in. Run the root copy; a worktree's copy reads the worktree
  as the root, and every citation into `renders/`, `work/` or a stage the checkout lacks comes back
  unresolved although it exists.
- **Set the environment before any CLI call.** `. .\tools\env.ps1` — without it the CLI downloads
  Chrome and hangs offline, and ffmpeg is not on `PATH` ([Machine notes](#machine-notes-windows)).
- **A single-frame snapshot can come out blank.** It skips the render loop's warm-up, the continent
  builds on its first visible frame, and WebGL's first upload may not have landed. A blank still is
  not a bug until the same frame drawn through a `render --start/--end` range is blank too.
- **The clock table is generated.** `film/timing.js` and `tools/clock/timing.json` come from
  `STORYBOARD.md` through `tools/clock/generate.py`. Edit the storyboard, regenerate, check with
  `generate --check`; never edit the table.
- **A rejected candidate keeps its line.** The stage README records the attempt, the gate it failed
  and the count, and the next attempt is a new row — a deleted failure is a rebuilt failure.

## Linting — ALWAYS RUN AFTER CHANGES

The code's lint runs at four moments. The first two keep a fault from waiting for a render:

1. **After the first write.** As soon as a file has a first version, and before any snapshot, preview or render: `npm run lint:fix`, then `npm run lint`. It needs no browser.
2. **After every edit to code.** Before the next snapshot, preview or render: `npm run lint`.
3. **Before the task is called done.** After creating or editing any `.html` composition, **always** run the full check, clean:

   ```bash
   npm run check
   ```

   Fix all errors before presenting the result. Warnings should be reviewed before rendering.
4. **When code arrives from elsewhere.** After `npx hyperframes catch-up`, a block from the registry, a CLI upgrade or another's commits: `npm run lint`, and `npm run lint:fix` for what it can fix.

`npm run check` runs the lint itself and stops on a finding. Called directly, `npx hyperframes snapshot`, `preview` and `render` do not, and neither does a stage's snapshot script, which calls the first: moments 1 and 2 are on the caller. Any change to code owes the lint — a composition, a script, a config, a table a composition mounts.

The lint holds every `.html`, `.css`, `.js` and `.mjs` in the project to one standard, `reference/` and what runs produced aside: Prettier lays them out, ESLint reads the scripts and Stylelint the styles. In the film's code, a read of the clock or unseeded chance is an error and a timer a warning ([`eslint.config.js`](eslint.config.js)). Prettier trims the spaces at the edges of a block element's text and empties a block that holds only a space: a deliberate space is `&nbsp;`, or sits in an inline element. A probe the film does not mount is reached by its path: `npx hyperframes lint stages/stage0/probes/<name>/index.html`.

Then look at what you changed: `npx hyperframes snapshot --at <seconds>` (or `--range START,END`, `--composition <id>`) at the moments you edited, and read the frames before you reply. A passing check does not show how it looks.

## Key Rules

1. Every timed element needs `data-start` and a duration. `data-start` is what marks it as timed; `data-track-index` is an optional Studio display lane the render never reads
2. Give timed visual elements `class="clip"`. The framework keys visibility off `data-start`, not the class, but the shared `.clip` CSS is what gives a scene its full-frame box, and `lint` warns without it
3. Register one paused root timeline per composition on `window.__timelines`:
   ```js
   window.__timelines = window.__timelines || {};
   window.__timelines["composition-id"] = gsap.timeline({ paused: true });
   ```
   Scene timelines manually added to this root must not be paused. A paused
   child does not advance when the root is seeked. The runtime activates
   registered composition siblings, not arbitrary nested scene timelines.
4. A video with sound keeps it on the `<video>` (`data-has-audio="true"`, no `muted`). Use a separate `<audio>` for music, voiceover, replacement audio, J/L cuts, or audio detached in Studio. Silent footage and b-roll: `muted`.
5. Sub-compositions use `data-composition-src="compositions/file.html"` to reference other HTML files
6. Only deterministic logic — no `Date.now()`, no `Math.random()`, no network fetches

## Documentation

`npx hyperframes docs <topic>` prints the reference docs (no network needed). Topics: `data-attributes`, `gsap`, `compositions`, `rendering`, `audio`, `transcribe`, `motion-blur`, `examples`, `troubleshooting`. For everything else, discover pages through the machine-readable index — do NOT guess URLs:

```
https://hyperframes.heygen.com/llms.txt
```
