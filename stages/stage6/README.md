# Stage 6 · The frame (slots 0, 1, 19, 20, 21)

Entry point for stage 6. Read this before the reports: it says what exists, what is accepted, and
where the open items are. The stage holds the film's frame — the state the loop lands in and the
travel that lands there — five windows of one batch: frames 0–112 and 2432–2739, 419 frames /
13.9667 s.

**Now (2026-12-05).** The five windows stand on the trunk. Slots 19–20 landed at `adf10f1`; slots 0, 1 and 21 were mounted in the main tree (`C48`, `L27`), not in a worktree: a new `layer-prologue` (`film/layers/prologue.html`, hosted by `index.html`) carries the opening, the rewind and the loop on stage 5's own island, `film/devices/opening/` carries their poses, the film's beam is gated off across the three windows, and the s00 year is read low and large. The reveal's last node — the island disc at the top of the J — is stood in `film/layers/world.html` (`TOP_DISC`) for f2528–2688, so `C41` is paid. The loop opens on the opaque void and lands on slot 0's pose; slot 1's pull-back tail carries the island out lit and the one ring burst stays the film's own at slot 2. `C25`, `C26`, `C27`, `C29`, `C32`, `C38`, `C39`, `C40`, `C41` and `C49` close the mount batch: the picture is whole f0–f2739 and the batch is sealed. The person's word of 2026-12-05 closes the act's read — the whole film is done (`C51`) — so stage 6 closes. The f2432 join (`C42`, `C44`) is stage 7's first task, not missing picture. The island's lattice slits stay with stage 5 (`C31`).

## Layers

| layer | where | state |
|---|---|---|
| probes | `probes/` | five draft windows on stand-in content — `s00`, `s01`, `s19`, `s20`, `s21`; committed; the design record for the five sets and cameras (`L1`–`L16`). The three island slots' probes are now evidence, not the picture |
| main tree | `film/`, `index.html` | slots 0, 1 and 21 **mounted** 2026-12-05 (`C48`, `L27`): `film/layers/prologue.html`, its host in `index.html`, `film/devices/opening/` (six runtime modules), the s00 date override in `film/layers/hud.html`, the prologue gate in `film/layers/beam.html`, and the reveal's `TOP_DISC` in `film/layers/world.html`. No worktree was opened; the work is on `main` |
| shelf | `work/stage6/s19-20/` | the two clips and their side-by-sides, Git-ignored; the readings are the log's (`L19`–`L20`) |
| stage dossier | [`reference/nodes/stage6/`](../../reference/nodes/stage6/README.md) | the act's space in the index page, and one folder per slot — `node0`, `node1`, `node19`, `node20`, `node21`, each with `README.md`, `space.md`, `camera.md`, `evidence.md` and `numbers.csv` |
| records | `design/`, `runtime/log.md` | plan, constraints, choices, rationale, the look page, the content register, the policy sheet, the exit ledger (`scaffold.md` · `C46`); log `L1`–`L28`; stills `runtime/snapshots/` |

No slot is frozen as a baseline; the log's rows are the record, not a freeze.

## What exists now

- **Slot 0 · the opening (f0–64).** **Mounted on the trunk** 2026-12-05 (`C48`, `L27`): the
  stage-5 island stands in `layer-prologue` from f0; the glide runs at player height and the drop
  back holds the disc on its line with the year low at the left; the disc's measured width at f63
  reads inside the design's 52.7 % band, and its f63 pose is the loop's own seam pose.
- **Slot 1 · the rewind (f64–112).** **Mounted on the trunk** 2026-12-05 (`C48`, `L27`): the
  stage-5 island carries out lit over f64–66, the set's head, beam and one reversed slab stand in
  the void, the odometer rolls 2026 → 1950, and the film's one ring burst opens at slot 2 rather
  than twice (`T2.3`). The head parks at the probe's measured place and the beam's line carries
  through the black.
- **Slot 19 · the credit (f2432–2528).** **Landed on the trunk** at `adf10f1`: the two lines type a
  glyph a frame — line 1 f2436–2483, line 2 f2484–2523; the head parks at (227, 998) = 21.0 % W /
  52.0 % H, held f2446–2452, against the reference's 21.0 % / 52.0 %; the slide holds the frame's
  centre (540, 960) from f2470 to the seam (`L17`). Clip: `s19-20-v2.mp4`.
- **Slot 20 · the reveal (f2528–2688).** **Landed on the trunk** at `adf10f1`: the rush peaks
  23.58 u/f at f2564 and falls to 0 by f2592; the rest from f2588 — head (854, 499) = 79.0 % W /
  26.0 % H, the curve's box 21.0–79.0 % W and 26.0–75.0 % H at 711.0 units, the dates along the
  bottom at 77.3 % H; the curve's top is back in the frame about f2567 against the original's f2576
  (`L17`, `L19`). Clip: `s19-20-v2.mp4`.
- **Slot 21 · the loop (f2688–2739).** **Mounted on the trunk** 2026-12-05 (`C48`, `L27`): the
  loop opens on the opaque void with the island small and on its line, dives through the canopy,
  levels out and lands on slot 0's first frame in position and in speed. The reveal's own curve is
  not drawn under it (the loop's black is opaque), so the picture is one island again, not a second
  world.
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

- Stage 6 commits are path-scoped to `stages/stage6/**` plus the frame's own files it mounts.
  Slots 19–20 wrote `film/` in `films/wt1` and landed at `adf10f1`; slots 0, 1 and 21 were mounted
  directly on `main` (`C48`), since stage 7 onward the film is refined on the trunk.
- Stage 4's film work, stage 5's `films/wt1`, the root `index.html` and
  `stages/stage5/probes/_device-contract/` are other sessions' files; they are not stage 6's.
  The mount's own edits are committed on `main` (`46dcd00`, `716a589`) and the tree is clean.
- The one GPU lane is `snapshots/lane.ps1`. One render at a time.
- The s18 → s19 boundary is stage 18's to clear (`C42`); this stage reads it and does not cut it.

## Order of work

The five windows are mounted and the mount batch is sealed (`C49`): T3–T4 at `adf10f1`, T1–T2 and
T5 in the main tree (`C48`, `L27`). The picture is whole f0–f2739, and the person's word closes the
act's read (`C51`): stage 6 is done. Stage 7 starts with the f2432 join (`C42`, `C44`); the island's
lattice slits stay with stage 5 (`C31`).
