# Stage 1 · Log

One row per finished line or task, in order, newest last: what ran, what it produced, and where.
Results only. Why a thing was run is in [`../design/rationale.md`](../design/rationale.md), and the
order of the work is in the Git history. A row is written after the run, never before.

| ID | Date | Line | What ran | Result | Where |
|---|---|---|---|---|---|
| L1 | 2026-11-26 | T11, the gate package | Assembled the stage's gate package: the reading order, the proposed sentence, the open debts with their payers, the six carried questions' status | **The package prepares the gate and settles nothing.** It carries what the person reads before approving C38; it changes no decision of its own. **Superseded by L2** | [`gate-index.md`](gate-index.md) |
| L2 | 2026-11-26 | T11, the gate | Read the gate as a record: C38 adopted, the package stands, no separate sign-off | **The film is green-lit; nothing is signed.** The sentence is the film's own (C38), and stage 2 is the next container, opened when its work starts | [`gate-index.md`](gate-index.md); [`../design/plan.md`](../design/plan.md) · T11 |

| L3 | 2026-11-28 | code maintenance, the standing reading | Wrote the duty into `plan.md` · *Code maintenance*, `constraints.md` · K20, `choices.md` · C80, `rationale.md` · C80 and `roadmap.md` · *Who owns what*: stage 1 owns the standard and the gate reading of the film's code, and the stage that owns the file pays every edit | **No code touched; K6 stands.** The reading has four passes — module, comment, state, dead — and a finding is a debt row in the paying stage's `choices.md`, not a note | [`../design/plan.md`](../design/plan.md) · *Code maintenance*; [`../design/constraints.md`](../design/constraints.md) · K20; [`../design/choices.md`](../design/choices.md) · C80; [`../../roadmap.md`](../../roadmap.md) · *Who owns what* |

_No build: the stage's work is documents; nothing has run._
