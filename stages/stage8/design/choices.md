# Stage 8 · Choices

One row per decision, in order, newest last:

- a *choice*;
- a *change* to a constraint, naming its ID — a later stage writes an earlier stage's as
  `stage0/K3`;
- a *debt*: what the stage leaves undone, and the stage that pays it;
- a *system* row: a change to [`roadmap.md`](../../roadmap.md) made while this stage was open.

Why each was taken is in [`rationale.md`](rationale.md), under the same ID.

The rows below were taken in writing the stage's design, before it opened. Each is confirmed,
changed or dropped when the stage opens, and a change is a row of its own.

Corrected on 2026-11-26, after the audit of the designs, at the person's ask; each correction
is a row in [`stage0/design/choices.md`](../../stage0/design/choices.md) · C17–C26.

| ID | Date | Kind | The question | What was on the table | Taken | Changes |
|---|---|---|---|---|---|---|
| C1 | 2026-11-26 | choice | What polish may change | Whatever makes the film better, content included; the film as designed, made good | The film as designed, made good. A node added here is a node built without an act, a gate and a log | `constraints.md` · K1 |
| C2 | 2026-11-26 | choice | How the passes are cut | One pass that looks at everything; one thing to a pass, in an order | One thing to a pass, in this order: rhythm and easing, the camera, the devices, copy and type, light and material, the deltas, cost | [`plan.md`](plan.md) · *Tasks* |
| C3 | 2026-11-26 | choice | Whether polish is its own stage | Inside the seams stage, after it; its own stage, before the sound and the lock | Its own stage | [`roadmap.md`](../../roadmap.md) · *The order* |
| C4 | 2026-12-05 | choice | Whether the lens — the frame's response, its light, its surface — is this stage's work | A stage of its own after the seams; a pass of this stage; left to the lock | This stage's, as passes of its own: the picture is made good, and given the camera that looks at it. Weight, not realism: the look stays `frame.md`'s | [`plan.md`](plan.md) · *Its object*, *Tasks* · T6–T12 |
| C5 | 2026-12-05 | change · revises C2 | Where the lens passes sit in the order | C2's seven passes as they stand; the lens passes after *Light and material*; the lens passes last | C2's order with the lens passes after *Light and material* and before *The deltas*: the lens, sampling, light, surface and the dark side, line weight, glow that lights, depth blur. The deltas, cost and hand-off follow, renumbered | [`plan.md`](plan.md) · *Tasks* |
| C6 | 2026-12-05 | system | How the stages after stage 6 are worked | A worktree and a `stage/<N>` branch per stage, as stages 0–6; the trunk | The trunk. A stage after stage 6 carries a function, not a period: it is open, long-lived, and may be worked beside another | [`constraints.md`](constraints.md) · K7; [`roadmap.md`](../../roadmap.md) · *Worktrees* and [`AGENTS.md`](../../../AGENTS.md) · *Worktrees* still state the old rule and are to be corrected |
| C7 | 2026-12-05 | choice | What the lens passes answer | The person's notes; a recorded delta | The person's notes of 2026-12-05: the picture is far from a filmed one, and some of its materials read thin and plastic. The lens passes are those two notes, one thing to a pass | [`constraints.md`](constraints.md) · K3 |
| C8 | 2026-12-05 | system | Whether this stage carries the standard's exit ledger | No sheet, because its passes leave the film's code and the record and the bench is cleared by hand; or the ledger, one `E` row to each of T1–T15, with the stage's one shelf booked | The ledger, taken at `stage1/C87`: `E1`–`E14` name what stays and build no scaffolding, `E15` books the shelf `work/stage8/` and the hand-off that clears it. The state is the scaffolding's, never the task's | [`scaffold.md`](scaffold.md) |
| C9 | 2026-12-05 | choice | Whether this stage carries a look page of its own, and what it may set | No page, the lens read only against `frame.md`; or one page — the lens's expression reading, admitting no palette, no family and no number, and landing every setting as a change to `frame.md` | The page, for the lens only: it argues what "filmed" means here from the reference's own camera (no post stack, a physical shutter, a real depth) and holds each lens task to a clause; `A1`–`A16` are the citable form, and every law they name is a row of `frame.md` when its pass lands. **Amended 2026-12-05:** `C10` adds `A17`–`A18`; counts read eighteen | [`aesthetic.md`](aesthetic.md); [`plan.md`](plan.md) · header |
| C10 | 2026-12-05 | choice | When the floor's four laws are calibrated, and what a shutter sample is | All four at the head of the lens, each instant an instant of the same picture; or the response and the falloff at the head, the grain and the fringe after the light and the surfaces, and each instant carrying a projection offset | **The split and the projection.** `T6.1`–`T6.2` go first — every later pass is judged through the response and the falloff; `T6.3`–`T6.4` are calibrated last, after `T12`, against the picture's final noise floor and final contrast. `T7.1`'s offset is a sub-pixel move of the projection, never a longer shutter: the instant does not move, so a hold is not softened to buy resolution. `A17`–`A18` name both | [`aesthetic.md`](aesthetic.md) · A17–A18; [`plan.md`](plan.md) · T6–T7 |
