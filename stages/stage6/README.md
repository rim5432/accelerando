# Stage 6 · The frame (slots 0, 1, 19, 20, 21)

Entry point for stage 6. Read this before the reports: it says what exists, what is accepted, and
where the open items are. The stage holds the film's frame — the state the loop lands in and the
travel that lands there — five windows of one batch: frames 0–112 and 2432–2739, 419 frames /
13.9667 s.

**Now (2026-12-05).** The five windows are probed on stand-in content (`L1`–`L16`; five probe
folders, 507 files). The mount batch opened 2026-12-02
([`design/policy.md`](design/policy.md) · P2, [`design/choices.md`](design/choices.md) · C33) in
the stage worktree `films/wt1` (branch `stage/6`, opened from trunk `7473387`): slots 19 and 20 are
**landed on the trunk at `adf10f1`** — the credit's two typed lines, the reveal's curve as its own
device, `curve-axis.js`, the camera as key poses on `STORYBOARD.md`'s camera lines, and the head's
exit. The branch's four conflicts with stage 5's land were resolved before the land; the generated
tables were regrown on the trunk and were not carried from the branch (`L21`, `L24`). Their clips
stand on the shelf: `work/stage6/s19-20/s19-20-v2.mp4` (f2432–2687, 256 f, 1,984,030 B, sha1
`22b52109d6dfe535e2904b6bd63c3dabe7c20499`) and
`work/stage6/s19-20/seam-18-19-v1.mp4` (f2400–2459, 60 f, 616,743 B), with their side-by-sides
(`L19`–`L20`). Slots 0, 1 and 21 are **probe only, not mounted**; their mounts are payable now that
stage 5's island has landed (`C43`), and slot 21's path still holds the reveal's rest pose. The seam
into the credit is broken on the trunk at f2432 — slot 18's field is cut without a clear — a
stage-18 debt (`C42`, `L20`), its numbers read on the pre-P6 slot 18 (`C44`). No acceptance read has
been made: the person has not watched the act at speed.

## Layers

| layer | where | state |
|---|---|---|
| probes | `probes/` | five draft windows on stand-in content — `s00`, `s01`, `s19`, `s20`, `s21`; committed; the design record for the five sets and cameras (`L1`–`L16`) |
| worktree | `films/wt1/` (branch `stage/6`) | slots 19–20 **landed** at `adf10f1` — `film/layers/{beam,hud,world}.html`, `film/systems/{camera,curve,hud,void}.js`, `film/devices/curve-axis.js` and its readers; the four stage-5 conflicts resolved in `ca372f2`; the sandbox removed after the land (`C33`, `L24`). The generated tables were regrown on the trunk, not carried (`L21`) |
| shelf | `work/stage6/s19-20/` | the two clips and their side-by-sides, Git-ignored; the readings are the log's (`L19`–`L20`) |
| stage dossier | [`reference/nodes/stage6/`](../../reference/nodes/stage6/README.md) | the act's space in the index page, and one folder per slot — `node0`, `node1`, `node19`, `node20`, `node21`, each with `README.md`, `space.md`, `camera.md`, `evidence.md` and `numbers.csv` |
| records | `design/`, `runtime/log.md` | plan, constraints, choices, rationale, the look page, the content register, the policy sheet, the exit ledger (`scaffold.md` · `C46`); log `L1`–`L25`; stills `runtime/snapshots/` |

No slot is frozen as a baseline; the log's rows are the record, not a freeze.

## What exists now

- **Slot 0 · the opening (f0–64).** Probe only — not mounted: the glide forward and the drop back to
  the disc; the disc stand measures 51.9 % against the design's 52.7 % (`L6`–`L7`, `L16`). Its world
  path is not yet posed (`C17`), and the mount is payable now that stage 5's island has landed
  (`C43`).
- **Slot 1 · the rewind (f64–112).** Probe only — not mounted: the tail carries in lit — masked
  luma 66.2 against 66.4 on slot 0's f63 — the year rolls 2026 → 1950, one reversed slab passes and
  one burst opens (`L9`–`L10`). Its mount is payable now that the island has landed (`C43`).
- **Slot 19 · the credit (f2432–2528).** **Landed on the trunk** at `adf10f1`: the two lines type a
  glyph a frame — line 1 f2436–2483, line 2 f2484–2523; the head parks at (227, 998) = 21.0 % W /
  52.0 % H, held f2446–2452, against the reference's 21.0 % / 52.0 %; the slide holds the frame's
  centre (540, 960) from f2470 to the seam (`L17`). Clip: `s19-20-v2.mp4`.
- **Slot 20 · the reveal (f2528–2688).** **Landed on the trunk** at `adf10f1`: the rush peaks
  23.58 u/f at f2564 and falls to 0 by f2592; the rest from f2588 — head (854, 499) = 79.0 % W /
  26.0 % H, the curve's box 21.0–79.0 % W and 26.0–75.0 % H at 711.0 units, the dates along the
  bottom at 77.3 % H; the curve's top is back in the frame about f2567 against the original's f2576
  (`L17`, `L19`). Clip: `s19-20-v2.mp4`.
- **Slot 21 · the loop (f2688–2739).** Probe only — not mounted: the loop lands on slot 0's pose to
  the digit in position and in speed, its tail pairs sit inside the opening's own band, and the
  joint is one strip (`L12`–`L14`). Its mount is payable now that the island has landed (`C43`).
- **The seam into the credit.** At f2432 the frame holds slot 18's field — s18's voxel terrain, the
  lower ~45 % of the frame — and at f2432 it is gone, one camera pose across it (`L20`). The
  reference has nothing cut before f2400. The row is stage 18's (`C42`).

## Documentation map

| question | document | role |
|---|---|---|
| why the frame exists, what it covers | [`design/plan.md`](design/plan.md) | authoritative intent |
| what it must obey | [`design/constraints.md`](design/constraints.md), [`design/rationale.md`](design/rationale.md) | authoritative constraints and their reasons |
| what was decided | [`design/choices.md`](design/choices.md) | decision ledger — choices, changes, debts, system rows |
| what each period admits | [`design/policy.md`](design/policy.md) | the periods, the line, and what each scope excludes |
| what stands in each slot | [`reference/nodes/stage6/`](../../reference/nodes/stage6/README.md) | the act's space in the index; each slot's `space.md` in its node folder |
| how each slot is shot | [`reference/nodes/stage6/`](../../reference/nodes/stage6/README.md) | each slot's `camera.md` |
| how it should look | [`design/aesthetic.md`](design/aesthetic.md) | look brief, section by slot |
| what copy is owed | [`design/content.md`](design/content.md) | content register |
| correspondence with the original | [`reference/nodes/stage6/`](../../reference/nodes/stage6/README.md) | each slot's `evidence.md` and `numbers.csv` |
| what ran, in order | [`runtime/log.md`](runtime/log.md) | append-only log |

**Authority order.** A design page states intent; the log states what ran. If two accounts
disagree, a log row wins over a design page, and a design page's value that no `C` or `K` row
admits is a debt, not a fact. The node pages hold the numbers; the plan cites them and restates
none (`K19`, `K20`).

## Boundaries

- Stage 6 commits are path-scoped to `stages/stage6/**`; the mount writes `film/` only in
  `films/wt1` until the land, and then only the shared modules the frame needs (`C33`).
- Stage 4's film work, stage 5's `films/wt1`, the root `index.html` and
  `stages/stage5/probes/_device-contract/` are other sessions' dirty files; they are not stage 6's.
- The one GPU lane is `snapshots/lane.ps1`. One render at a time.
- The s18 → s19 boundary is stage 18's to clear (`C42`); this stage reads it and does not cut it.

## Order of work

The probes (T1, T2, T5) are done; the credit and the reveal (T3, T4) are landed at `adf10f1`; the
hand-off rows (T6) are drafted. Next: slots 0, 1 and 21 — probe only, not mounted — now that the
island has landed (`C43`); the seam `C42` re-taken (`C44`) before it is paid; then the act watched
at speed — the plan's *Done means* line answers only after that, and until then the record keeps
saying it is open.
