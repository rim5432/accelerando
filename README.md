# accelerando

A 91.3-second vertical film — 1080 × 1920, 30 fps, 2,739 frames — in one take: AI's acceleration
told as a ledger of dated claims, ending on a proof the world has not yet checked. Twenty-two
nodes, one red point, one camera, no cuts. It is HTML that seeks instead of playing, rendered with
HyperFrames.

The one sentence is **the film's own**
([`stages/stage1/design/choices.md`](stages/stage1/design/choices.md) · C38) — the record carries it,
not a separate signature.

## Where each fact lives

One owner per fact. The execution copy is written at the depth a build needs and does not decide:
where a copy and its owner disagree, the owner wins and the copy is corrected.

| The fact | The owner — the decision | The execution copy |
|---|---|---|
| What the stack can do, and what a frame costs | [`stages/stage0/design/`](stages/stage0/design/) · K1–K20, L43–L44 | — |
| What the film is, and for whom | [`stage1/design/choices.md`](stages/stage1/design/choices.md) · C38 | [`BRIEF.md`](BRIEF.md) |
| The 22 nodes: date, window, claim, device, verb, camera, joins, source | [`stage1/design/choices.md`](stages/stage1/design/choices.md) · C6–C28 | [`STORYBOARD.md`](STORYBOARD.md), one block a node |
| The clock: curve, density, grid, windows, residual | [`stages/stage2/design/choices.md`](stages/stage2/design/choices.md) · C10 (the law, which moves [`stage1`](stages/stage1/design/choices.md) · C29) | [`tools/clock/generate.py`](tools/clock/generate.py) · `CLOCK`; `STORYBOARD.md`, front matter |
| The look: colours, light, materials, type, contrast | [`stage1/design/choices.md`](stages/stage1/design/choices.md) · C30–C33 | [`frame.md`](frame.md) |
| The table every layer reads: each node's window, and the two colour gates as frame runs | [`stage1/design/choices.md`](stages/stage1/design/choices.md) · C6–C29 (the rows) · [`stage0/design/choices.md`](stages/stage0/design/choices.md) · C63 (the gate's form) | [`film/timing.js`](film/timing.js), which [`tools/clock/generate.py`](tools/clock/generate.py) writes from the storyboard; [`stages/stage0/timing.js`](stages/stage0/timing.js) is the stand-ins' |
| The sound: grid, mix, the nine events | [`stage1/design/choices.md`](stages/stage1/design/choices.md) · C32–C33 | `STORYBOARD.md`, front matter · `sound_map` |
| The order: eleven stages, ten batches | [`stage1/design/choices.md`](stages/stage1/design/choices.md) · C34, C43 | [`stages/roadmap.md`](stages/roadmap.md) |
| How a run is judged, and how it is accepted | [`stages/roadmap.md`](stages/roadmap.md) · *How a stage is evaluated* | [`stage0/design/choices.md`](stages/stage0/design/choices.md) · C60 |

## The build

Eleven stages: 0 the environment — the stack and its tools, 1 the design, 2 the slice, 3–5 the
three acts, 6 the frame, 7 the seams, 8 polish, 9 sound, 10 lock. The slice is the pilot — slots 2–3 at final quality — and it
sets the bar every later node is held to. The 22 slots fall into ten batches, cut where the stack
changes. [`stages/roadmap.md`](stages/roadmap.md) is the order and the rules; this page is the map.

## Where things are

- `index.html`, `compositions/`, `assets/` — the root and its media. The root mounts the five
  compositions from `film/layers/` by path ([`stages/stage2/design/plan.md`](stages/stage2/design/plan.md) ·
  T1.2) and carries the temp track, which is generated and not kept in Git:
  `python stages/stage2/tools/make_track.py` writes it. Stage 0's stand-ins stay where they were
  built, unmounted.
- `film/` — the film itself: `layers/`, `systems/`, `devices/` as nodes are built, `timing.js`,
  `audio/` — the soundtrack's Csound orchestra now, and the bed once it is real — and `masters/`,
  the rendered spans a patch splices into, with the page that says which is current and which tree
  each came off. A path the film ships through carries no stage number.
- `stages/stage<N>/` — the record: its `design/` (plan, constraints, choices, rationale; the object
  pages `space.md`, `camera.md` and `evidence.md` where the stage carries them — the set, the camera
  over it, and the ledger against the original; and `aesthetic.md`, the expression reading, and
  `content.md`, the content register — none of them decides anything), its `runtime/` (log and what
  runs produced), `probes/`, and `tools/` — the stage's own scripts that take a run. Nothing there
  ships; a composition there is a probe.
- `tools/` — what builds and guards the tree: the environment helpers, the records check, the link
  check and the clock's generator and its checks, each mapped in
  [`tools/README.md`](tools/README.md) with its command and its readers. Stage 0's policy keeps it
  ([`stages/stage0/design/policy.md`](stages/stage0/design/policy.md) · P2).
- `work/` — scratch, gitignored and never committed: a stage's own outputs under `work/stage<N>/`
  (renders, probe outputs, caches), one investigation of the whole tree under `work/<topic>/`, and
  the contact sheets by slot under `work/evidence/`. A record cites a path there as provenance; the
  proof is the tracked page.

## Working on it

- [`AGENTS.md`](AGENTS.md) — the machine, the commands, the film's spine.
- [`stages/roadmap.md`](stages/roadmap.md) — how the build is staged, and where each record lives.
- [`agents/guides/rebuild-stage.md`](agents/guides/rebuild-stage.md) first, then the guide of the
  task's kind — [`agents/guides/README.md`](agents/guides/README.md).
- A run's results go to `runtime/log.md`, its decisions to `design/choices.md`, its reasons to
  `design/rationale.md`. `python tools/stage_check.py` is run before every commit.

## Watching, and accepting

A review render is 20–30 s segments, two at a time, stitched. A seam is accepted like any other
frame: the first frame of a segment against the same frame of a continuous run — 45.6 PSNR
aligned, 24.5 one frame either side
([`stages/stage0/runtime/log.md`](stages/stage0/runtime/log.md) · L43). Video is stitched with
`-c copy`; audio is decoded to PCM and encoded once, because AAC priming would put about 20 ms at
every join. Acceptance looks at the same cuts, seams included.

## Now

- Stage 0: open; its proofs are in (the ride, the moves, the follow), and the design's
  twenty-two rows have been run on its table (T7.7). Its scaffold preview ran and answered over
  HTTP (L55), and the gate's index of artifacts is assembled
  ([`stages/stage0/runtime/gate-index.md`](stages/stage0/runtime/gate-index.md)); the gate is the
  package, not a sign-off. Its policy is new
  ([`stages/stage0/design/policy.md`](stages/stage0/design/policy.md) · P2): the stack is sealed,
  and the tools are the one scope in hand. The film itself moved on 2026-11-26: its root mounts
  stage 2's compositions and reads the table the generator writes.
- Stage 1: open; its design and deliverables are in — `BRIEF.md`, `STORYBOARD.md`, `frame.md`, the
  roadmap, and the plans of stages 2–6; the gate package is prepared
  ([`stages/stage1/runtime/gate-index.md`](stages/stage1/runtime/gate-index.md)), and the one-line
  thesis is adopted (C38); the gate is a record, not a sign-off.
- Stage 2: open since 2026-11-26. Every line has its row (L1–L23): the slice is built end to end —
  the odometer and the decoder, the head leading and gathering speed into the crash, the shutter,
  two devices that perform, the change read from one row — and `renders/stage2-slice.mp4` is the
  clip, `renders/stage2-whole.mp4` the whole film as it stands; two probes price the film's hardest
  moves. The gate package is assembled
  ([`stages/stage2/runtime/gate-index.md`](stages/stage2/runtime/gate-index.md)) and was read on
  2026-11-27 under the person's delegation (C57): the gate is a record, not a sign-off, and the
  expression is theirs when they choose (C42). Stage 3 is the next container, opened when its work
  starts.
  [`stages/stage2/runtime/log.md`](stages/stage2/runtime/log.md) says what is done and
  [`stages/stage2/design/plan.md`](stages/stage2/design/plan.md) what is in progress.

## License

The code and original text in this repository are MIT-licensed; see [`LICENSE`](LICENSE). The
third-party reference evidence under [`reference/`](reference/) is not covered by that licence: its
capture, stills and quoted audience material remain their authors' and are kept as research
evidence, not as redistributable assets. [`reference/README.md`](reference/README.md) says what may
and may not ship.
