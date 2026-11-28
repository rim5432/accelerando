# Stage 0 · Policy — the environment's periods

A policy sheet, not a page and not a constraint. It explains nothing of its own; it labels the
period, admits what the plan may run, points to the rows that decide, and on the line cites the `R`
row that argues the period a row stands in. It is read from [`plan.md`](plan.md)'s header, not from the *Design
pages* table.

## Period

**P1 · Tech init** (S0) — 2026-11-26 → 2026-11-27. **State: open — permanent.** The build is finished
(L1–L59); the plan is not closed. This stage answers for the environment: the shell and the
commands, the frame's guarantees and their price, and the tools — never what the film shows (K9,
K14, K18, K20). It stays open because the environment is the one thing whose object outlives its
build, and keeping it is this stage's. It compresses T1–T9 and T11–T14.

**P2 · The tools, maintained** (S0b) — opened 2026-11-29, in progress. **State: open — building.**
Opened by the person's word of 2026-11-29 — this stage carries a policy too, and its open scope is
the project's tools, kept by the agents that use them ([`choices.md`](choices.md) · C72). The
folder's map is the period's first result (`L60`), and it compresses T15–T17.

The index is the sheet's own: `P<n>` numbers this stage's periods, and a row's period or a
judgement carries the one it was written in.

## The line

The `Plan` column is the admission, by the plan's own numbers — named, never restated. A period
claims its set in `Compresses`, and the rows under it name exactly that set. A task inside a period's
range is not rewritten; a new task outside the `In` is a period row, not a task. The plan stays
open either way. A row is this
stage's to answer for and no other's: another stage's goal, its plan, its files are read at most —
never edited here, never answered for ([`../../roadmap.md`](../../roadmap.md) · *Who owns what*).
The `Reason` column names the `R` row that argues the period a row stands in; the pointer still names
what decides it.

A row's status is the period it was last set or moved in, and nothing else: nothing here closes and
nothing reopens. The stage and its plan are open, so a row whose status is the current period is the
one still moving, and every other row stands as the period it names left it. A later period that
moves a row opens as its own row in `choices.md`, writes the move as `P3 ← P2`, and adds its reason
to the chain — `R106 → R110` — so the row belongs to both periods and neither link is dropped. The
move is a `C`; its why is an `R`; and the `R` cites the `L` rows the move rests on — the results,
cited and not restated.

Seven scopes stand as P1 left them; the tools' row is P2's and still moving; the film's is not
this stage's. What separates them is not the period but use: what a later reader may take from them,
and where the live version of it now sits.

| Scope | Status | Plan | In | Out | Pointer | Reason |
|---|---|---|---|---|---|---|
| The toolchain — in service | **P1** | T1 | The pin at 0.9.94 and every command that runs through it; Edge where no Chrome exists; `ffbin` on `PATH`; the three linters and the format; `snapshots/snapshot.py`; how a probe is reached, folder or `--composition` — each run once on the scaffold, and each still the command the film runs | A second environment or browser, a new pin, a fourth linter; the two helpers' upkeep, which is the tools scope's | K1, K2; L1–L6, L55; [`tools/README.md`](../../../tools/README.md) | R99 |
| The ground — evidence, and still runs | **P1** | T2–T4, T6 | The six stand-in pages — void, world, device, beam, HUD, gate — and the table they read; the probes that proved them — `void`, `device`, and `beam-post`, whose three parts serve the beam, the pull and the decode; the layered receipt, and the look the ground's page reads | A page promoted into the film ([`constraints.md`](constraints.md) · K6); a capability proven twice; a look the film has moved on from — that reaches [`aesthetic.md`](aesthetic.md) and the film's own frame, not these pages | K3, K6, K7, K14, K18, K20; L7–L11, L18, L24–L33, L38, L44–L45 | R100 |
| The two effects — evidence, and the film has its own | **P1** | T5 | The shutter on the 3D canvas and the blur by depth, built once under this stage's folder — half float only, the exact sRGB transfer, the only accumulation path on a 3D canvas — each with its cost at draft and at delivery and its seek | A second implementation here; a rebuild in a later layer — the film's own are `film/systems/post.js`, stage 2's shutter, and `film/systems/depth.js`, stage 3's head probe | K8, K11–K13; L11, L16, L28–L29, L34; [`../effects/`](../effects) | R101 |
| The camera — evidence, and the rig is stage 1's | **P1** | T11–T14 | The curve as one object over the flat field and on the axis; the ride; the eleven moves, each with its certificate; the follow — every pose a closed form of time, priced | A twelfth move; a second scheme; the rig itself, which is [`../../stage1/design/camera.md`](../../stage1/design/camera.md)'s | K9, K19; L39–L41, L46–L47, L49–L52 | R102 |
| The skeleton — rules the film inherits | **P1** | T7 | The root's format; the stack's mount order; one table every layer reads; everything built once; seeded, nothing carried; the seek; the design's twenty-two rows fitted; one world under one camera | The film's own root, which is stage 2's, and the table the clock generates — `index.html` and `film/timing.js` are theirs | K3, K4, K10, K19; L17–L23, L35–L36, L43, L53–L54; `probes/fit/` | R103 |
| The pipelines — rules | **P1** | T8 | A font under `assets/`, declared in-file; an audio file on an element with an `id` and a `data-start`; the registry read once, its blocks installed by the first task that needs one | A second font path, a second audio path; an item installed on a title ([`constraints.md`](constraints.md) · K15) | K15, K16; L9, L12–L14, L37; [`../probes/pipeline/`](../probes/pipeline) | R104 |
| The hand-off — rows that hold on | **P1** | T9 | K7–K20 written and confirmed, each with its rationale; the six questions this stage could not answer moved to stage 1, each with the row that carries it — the rows themselves move by a change row where they stand, not by this sheet | A later stage restating a number from here; a hands-on row moved without a change row | K7–K20; L42; [`../../stage1/design/plan.md`](../../stage1/design/plan.md) | R105 |
| The tools | **P2** | T15–T17 | Every script under `tools/`: a row in `tools/README.md` — what it does, the command that runs it, what reads it; a tool added, corrected or retired, with every place that cites it moved in the same change; the two environment helpers changed together | A capability the film needs; a change to `film/`, `index.html`, `compositions/` or `assets/`; a change to a stage's records; a tool that decides a value a record owns; a render slot or a cache of its own | C72, K21; [`../../../tools/README.md`](../../../tools/README.md) | R106 |
| The film | **P1** | — | — | Every file the film renders — `index.html`, `compositions/`, `film/`, `assets/` — belongs to the stage that builds it | [`../../roadmap.md`](../../roadmap.md) · *Who owns what* | R107 |

## Standing

Judged at P2: nine scopes — seven standing since P1, one moving in P2, one not this stage's — and
sixteen tasks, thirteen done and three standing. Nothing this stage built appears in a frame, and every frame is
rendered through it: its weight is zero in the picture and total in the making. Its responsibility
has changed in kind, not in size — from proving the stack to keeping what the proof left — and the
direction is continuation: the build ends, the keeping does not.

A later period that judges this differently writes its own paragraph below, stamped with its `P`;
none is deleted.

## Focus

- Seven standing since P1, one moving in P2, one not this stage's. The build is finished; the plan
  stays open as the entry, and the gate's index is the reading (`C66`).
- **In service** is the environment: the film renders through the pin and the shell, the checks run
  on every commit, and the tools are this stage's to keep (`K21`).
- **Evidence** is the ground, the two effects and the camera — what the environment was proved on.
  Each still runs; none ships; a probe is never promoted into the film (`K6`).
- **Inherited** is the skeleton's rules, the pipelines' rules and the hand-off's rows: set here,
  and the files they live in are later stages'. `K7`–`K20` hold on after this stage, and a row that
  moves one is a change row where it stands.
- The record system is not on this line: it changes by a `system` row in whatever stage is open,
  and this stage wrote its first rows (`C1`–`C26`, `C61`). Its own keeping is a duty, not a scope:
  the five pages and this sheet stay true by `tools/stage_check.py` and `tools/docs_links.py`, and a
  change is logged the day it lands — a plan left open is a plan kept current (`C74`).

## Verdicts

| Verdict | Scope, as P1 left it | Rows |
|---|---|---|
| V1 | The stack does it at the target format — 1080 × 1920, 30 fps, 91.3 s — and the commands are the film's own | K1, K2; L1–L4, L55 |
| V2 | Six layers proven at that format with the effects they wear, and the ground's look read from a page | K7, K14, K18, K20; L7, L18, L24, L44 |
| V3 | The two effects the stack does not ship: built once, half float only, exact sRGB, the only accumulation path on a 3D canvas | K8, K11–K13; L16, L28–L29 |
| V4 | The camera is a closed form of time over the field and on the axis, and every move has its certificate | K9, K19; L39–L41, L46–L52 |
| V5 | One world in the stack's order, one table, the seek, and the design's rows fitted | K3, K4, K10; L17–L23, L53–L54 |
| V6 | A font, an audio file and a registry block each get in by one path, and the path is checked | K15, K16; L9, L12–L14, L37 |
| V7 | The hand-off: every row the stages after this build on is written, and the open questions have their payers | K7–K20; L42 |

All seven were written at P1. A verdict is not a signature: it records what a period concluded, and
the plan stays open. A later period may overturn one; it writes a new period row and its rationale.
History keeps the old label.