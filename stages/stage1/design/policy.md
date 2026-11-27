# Stage 1 · Policy — the design period

A policy sheet, not a page and not a constraint. It explains nothing; it labels the period,
admits what the plan may run, and points to the rows that decide. It is read from
[`plan.md`](plan.md)'s header, not from the *Design pages* table.

## Period

**S1 · Design** — 2026-11-26 → 2026-11-28. **State: open — permanent.** The build is finished;
the plan is not closed. The line seals the plan's scopes, not the plan.

## The line

The `Plan` column is the admission. A task inside a sealed range is not reopened; a new task
outside the `In` is a period row, not a task. The plan stays open either way.

| Scope | Status | Plan | In | Out | Pointer |
|---|---|---|---|---|---|
| The design | **sealed** | T1–T11 | The acts, the node table, the clock, the grammar, the look, the sound, the build order | New nodes or acts, a new page, a new layer, a new clock value | C6–C43; K7–K15 |
| Code reading | **open** | — | The four passes at each stage's gate — module, comment, state, dead | Any edit to `film/` by this stage | C80; K20 |
| Elaboration | **out** | — | — | Not this period; the base is stage 2's to prove | C80; [`../../stage2/design/choices.md`](../../stage2/design/choices.md) · C42 |

## Focus

- The build is finished; the plan stays open as the entry.
- The only live scope is the code reading; nothing new is designed.
- The base is not self-certified here: stage 2's slice proves the grammar, and its expression read
  is C42.
- No elaboration sheet, no candidate register, no new page.

## Verdicts

| Verdict | What is sealed | Row |
|---|---|---|
| V1 | The film's one sentence | C38 |
| V2 | The acts and the node table | C6–C28 |
| V3 | The clock and its generator | C29 |
| V4 | The grammar, the look and the sound | C30–C32, C41 |
| V5 | The roadmap and the plans of stages 2–6 | C43 |

A verdict is not a signature: it seals a scope, and the plan stays open. A later period may
overturn one; it writes a new period row and its rationale. History keeps the old label.

## Reopen

A sealed scope reopens only by a new period row in [`choices.md`](choices.md), with its row in
[`rationale.md`](rationale.md). A later stage may not widen it by editing this sheet.
