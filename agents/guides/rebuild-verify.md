# Guide · verify ours against the original

> For a task that asks **how close our film is to the reference** — one scene or the whole film —
> and whether each difference matters.

## Orientation

- Two tracks. **You are on the rebuild track**, and you read the reference's evidence in order to
  compare with it.
- **You are working inside a stage.** Every rebuild task is a line of the open stage's
  `design/plan.md`, under its `design/constraints.md`. [`rebuild-stage.md`](rebuild-stage.md) says
  where the task comes from, what it is under, where each record goes, and how it is committed; it
  is read before this guide.
- A rebuild differs from its reference in thousands of ways. The work is not finding them. It is
  sorting them, so that effort goes only to the real ones.
- The standard is in [`../seats/verification.md`](../seats/verification.md).

## What the ask needs

A **scope** — a scene, a stretch, or the whole film — and a build to check. If there is no build,
say so and stop.

## The reading path

### 1 · The rules of comparison

Not optional. No verdict is valid before these are read:

- [`reference/README.md`](../../reference/README.md) — "How much to trust each kind of source" and
  "Clocks and coordinates", in full.
- [`reference/10_verify/`](../../reference/10_verify/) — what the comparison produces, and the
  tolerance that applies.

### 2 · What is meant to differ

- The rebuild deltas: at the end of
  [`reference/08_notes/RE-notes.md`](../../reference/08_notes/RE-notes.md) until our own files
  exist, and then the departure lines in the blocks of `STORYBOARD.md`, the notes of `BRIEF.md`, and
  the decisions recorded under [`stages/`](../../stages/roadmap.md).
- A difference written down as intended is not a defect. One not written down is — or is a decision
  nobody has made yet.

### 3 · What is not known

[`reference/08_notes/open-questions.md`](../../reference/08_notes/open-questions.md), in full. A
boundary not yet measured, a string read off a rolling counter: each will look like a build error. A
verdict must not rest on an open question.

### 4 · Ours

- `STORYBOARD.md`, at the root — which scenes exist, and their status.
- Our frames for the scope: stills at the moments to be compared.

### 5 · The original, for the same moments

Exact-time stills: [`reference/05_sheets/`](../../reference/05_sheets/), or fresh ones pulled for the
scope with [`reference/09_scripts/stills.py`](../../reference/09_scripts/stills.py), whose tiles are
labelled with their frame and time.

### 6 · The craft

`/hyperframes-cli` — snapshot, compare, lint, check.

## How to compare

Four questions, in this order, for every difference:

1. **Same timecode?** Both frames on the same clock — the true one.
2. **Same state?** A settled HUD against a mid-roll one is not a difference. Neither is a device
   beside one still being born.
3. **Which property?** Where the device sits. What the type says. How bright the frame is. How it
   moves. Each has its own evidence and its own tolerance; they are judged one at a time.
4. **Which kind?**
   - *Reference error* — the model had it wrong: a boundary, a string. It goes back to the
     reference track.
   - *Sampling* — the still caught a moment between two of the original's frames, or a reel
     mid-turn.
   - *Deliberate* — written down as a departure.
   - *Real* — none of the above.

Only the last is a build error.

Still frames cannot show motion. Whether ours moves as the original does is judged from a dense strip
across the scene, and in the end by a person watching.

## Write it down

- **Overlays** — ours against the original at the same timecode — in `reference/10_verify/`. They are
  our output, kept there so that each pair stays together.
- **A list of classified differences**, each with its evidence: the two frames, the two rows, the
  rule.
- Then each difference goes where it belongs:
  - *Real* → a scene task: [`rebuild-scene.md`](rebuild-scene.md).
  - *Time base, or sampling* → the reference track: [`reference.md`](reference.md).
  - *Deliberate, or not?* → [direction](../seats/direction.md).

## Look at what you made

A verdict is only as good as its own evidence. Before it is reported: every frame cited exists at the
path given, every time quoted is on the clock named, and the check passes.
