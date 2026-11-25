# Stage 10 · Choices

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
| C1 | 2026-11-26 | choice | What happens to a fault found at the lock | It is fixed here; it is a row of `choices.md` — a debt with the stage that pays it, or a departure written as deliberate | A row. A fix at the lock is a change no gate has seen | `constraints.md` · K1 |
| C2 | 2026-11-26 | choice | How a difference from the reference is sorted | Found and listed; classified before it is reported | Classified, four ways: the reference's error, a sampling artefact, deliberate, real. Only the last is a fault of the build | `constraints.md` · K3 |
| C3 | 2026-11-26 | choice | Whether the film is published | Published at the lock; delivered, and published only if the person asks | Delivered; published only if the person asks | `constraints.md` · K5 |
