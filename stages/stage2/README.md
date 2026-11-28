# Stage 2 · The slice (f96–f303)

Entry point for stage 2. Read this before the pages: it says what exists, where the state lives, and
what is open. The state itself is `design/policy.md` — the periods and the verdicts; this page only
maps it, so nothing here is a second opinion. The record was brought level with the film on
2026-11-29 ([`design/choices.md`](design/choices.md) · C114).

## Layers

| layer | where | state |
|---|---|---|
| design | `design/` | the record as it stands: plan, constraints, choices C1–C114, rationale, policy (S2–S2f, V1–V7), and the five look pages |
| runtime | `runtime/` | the evidence: log L1–L50, the gate's index, C29's costs, the stills every row names, `bar/` the gate's package, the two probes' renders |
| audio | `audio/` | the bench: `make_track.py`, `measure_onsets.py` — the build tool of `film/audio/`, not the track |
| probes | `probes/` | flythrough and handoff, each self-contained (three.js and gsap vendored); the grammar's first reads |
| snapshots | `snapshots/` | the tools — `snapshot.py`, `proc.py`, `hud_rows.py`, `measure-manifest.json`; their pictures land in `runtime/snapshots/` |
| type | `type/` | `make_face.py`, the type face's generator |

## What exists now

- The slice, as last delivered: `renders/stage2-s2f-slice.mp4` — 208 f / 6.933333 s / 8,442,520 B
  (sound `stage2-s2f-slice-sound.mp4`, 8,448,187 B). It is f96–f303, 3.2–10.13334 s: the
  Perceptron's trouble and the change, Deep Blue's hold.
- The whole film at this stage's grammar: `renders/stage2-whole.mp4` — 2,739 f / 91.300 s /
  58,033,308 B. Rendered 2026-11-27; it predates S2c–S2f and is not the current film.
- 85 tracked files; the stage's last commit `833744c`. Six periods: S2 stays open-permanent as the
  build's plan, S2b–S2f are sealed, and the slice was rendered again at the end of each of the last
  three (L47, L49, L50).
- Readings: `check` on the export tree — Lint clean, Runtime 0 err / 3 warn, Layout 0 / 0 / 1 info,
  Craft 0 err / 7 warn, Audio 0 / 0, Check passed; onsets 12 pulses, worst 0.009 frames (L50).
  `tools/stage_check.py` finds nothing in stage 2.
- The gate was read 2026-11-27 under the person's delegation ([`runtime/gate-index.md`](runtime/gate-index.md)
  · T14): the package is a record of artifacts and decides nothing.

## What is open

- **C42** — the person's own read, at speed, of the whole and the slice. Nothing built since the
  gate — the C103 board, the C106 blur, the C107 comet, the C110 resonance, the C111–C113 batch —
  is their agreement until then. Three batches are delivered and not accepted.
- No scope is open; the build is finished and the plan stays open as the entry.

## The directory, as it stands (2026-11-29)

- **Git: clean.** 85 tracked files, nothing untracked, nothing ignored inside `stages/stage2/`
  (`git status --ignored` empty). There is nothing here to sweep.
- **Three byte-identical stills, kept on purpose.** `runtime/bar/` is the gate's frozen package and
  stands alone: `perceptron-agreed.png` also serves as `runtime/stills/perceptron.png`,
  `deepblue-agreed.png` as `runtime/stills/deepblue.png`, `deepblue-slice.png` as
  `runtime/snapshots/s2d-end.png`. Each path is cited by a different page (`gate-index.md`, `log.md`,
  `design/constraints.md`), so a dedupe would break a record to save a copy.
- **`snapshots/` holds tools, not pictures.** It is the plan's wording, kept because `plan.md` ·
  T10 cites `../snapshots/snapshot.py`; renaming it would be a link edit for a cosmetic gain.
- **`probes/` vendors its libraries twice** (three.js and gsap, four files) — each probe is a
  self-contained read, which is the point of a probe.
- **`renders/` is gitignored and is the only real pile.** 22 stage 2 clips, 234 MB. Three are
  current — `stage2-whole`, `stage2-s2f-slice` and `-sound`; one is the gate's seven-second slice
  (`stage2-slice`); the other 18 are superseded drafts (`animatic`, `t5`, `t5-stars`, `arrival`,
  `node2`, `node3`, `full-aiwin`, `full-ember`, `s2d-slice`, `s2d-dof`, `s2d-comet`, `s2e-slice`).
  Nothing there is committed, and none of it was deleted without the person's word.

## Documentation map

| question | document | role |
|---|---|---|
| why stage 2 exists, what it covers | [`design/plan.md`](design/plan.md) | authoritative intent |
| what it must obey | [`design/constraints.md`](design/constraints.md) | authoritative constraints |
| why a thing was done | [`design/rationale.md`](design/rationale.md) | reasoning, one row per choice |
| what was decided | [`design/choices.md`](design/choices.md) | decision ledger, C1–C114 |
| where the stage stands | [`design/policy.md`](design/policy.md) | **periods, scope, verdicts — the state** |
| what stands in each slot | [`design/space.md`](design/space.md) | set design |
| how each slot is shot | [`design/camera.md`](design/camera.md) | camera design |
| how it should look | [`design/aesthetic.md`](design/aesthetic.md) | look brief |
| what the film is asked to say | [`design/content.md`](design/content.md) | the two beats and the change |
| correspondence with the original | [`design/evidence.md`](design/evidence.md) | design-time reading |
| the whole film's look | [`../../frame.md`](../../frame.md) | the film's bible; stage 2 adds one exception, the board's |
| what ran, in order | [`runtime/log.md`](runtime/log.md) | append-only log, L1–L50 |
| what the gate holds | [`runtime/gate-index.md`](runtime/gate-index.md) | index of artifacts |
| what each run cost | [`runtime/costs.json`](runtime/costs.json) | C29's method and runs |
| what the slice must still hold | [`../../tools/stage_check.py`](../../tools/stage_check.py) | the stage's own check |

**Authority.** If two pages disagree, `policy.md` wins for the stage's standing, `choices.md` for
what was decided, `log.md` for what ran. A page that disagrees with a choice is stale evidence, not
a second opinion — C114 brought the last three to the film, and a later deviation writes a row
before it writes a page.
