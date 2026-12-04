# Worktrees — code in the sandbox, records on trunk

A stage's code is worked in its own worktree at `stages/stage<N>/films/wtN` (`wt1` by default;
`wt2` for a second line), on branch `stage/<N>` — or `stage/<N>-<tag>` when the stage works a
named period, the tag read from `wt.tag<N>` (`git config wt.tag3 s3b`; `wt.py new 3 -Tag s3b`).
Its records do not leave the main tree. One rule for stages 0–6
(`stage3/C33`): a stage that edits `film/` on the main tree is out of it, and `python tools/wt.py
doctor` lists the stages with no `films/wtN`; `tools/stage_check.py` rule `P` reports a stage folder
that carries its bench beside its records. The split is the one
the stage system already makes: `film/` is what the film is, `stages/` is what the build did. A
worktree isolates the first; it does not duplicate the second.

**From stage 7 on there is no worktree.** A stage after the frame — 7, 8, 9 and the lock — is
worked in the main tree: no `films/wtN`, no `stage/<N>` branch, no land, and `wt.py doctor` asks it
for no workspace. It carries a function, not a period, so it has nothing to land; the trunk's own
history is its record (`stage1/C90`; first written in `stage8/C6`).

The path is stage-native for one reason: a worktree is a copy of the tree, and a copy parked beside
the repository belongs to no stage. Put it under the stage that owns the code and its lifetime is
visible: create it, land it, remove it. `D:\myhyperframes\wt`, `_scratch` and every other hand-named
folder are outside this rule; a worktree there is reported by `wt doctor`, not adopted.

## The split

| Path | Home | In a stage branch |
|---|---|---|
| `film/**`, `index.html`, `assets/**`, configs | worktree | yes — code |
| `STORYBOARD.md`, `frame.md`, `BRIEF.md` | worktree | yes — the film's design at execution depth, not a stage record |
| `stages/stage<N>/probes/**`, `snapshots/**`, `runtime/*.json`, `runtime/snapshots/**` | worktree | yes — code and evidence |
| `stages/**/design/**`, `stages/**/runtime/*.md`, `stages/roadmap.md`, `stages/glossary.md` | trunk only | no |
| `film/timing.js`, `tools/clock/timing.json` | trunk, generated | no — regenerated at land |

[`../tools/git-hooks/pre-commit`](../tools/git-hooks/pre-commit) refuses the fourth row on a
`stage/*` branch. On trunk it allows them.

## Why records stay on trunk

The stage folders already separate the stages: `stages/stage3/design` and `stages/stage4/design`
are two places, and each stage writes only its own. Branching them would add nothing but a second
copy to merge and a question about which copy is true. The records are the build's single account;
they live where the build is integrated, and are written once, at land.

The worktree still carries a read-only snapshot of them so a relative link resolves;
[`../tools/wt.py`](../tools/wt.py) `sync` refreshes it. A file on disk is not a file in the
branch: the branch's diff carries no record.

## The day

```powershell
python tools/wt.py new 3                  # stages/stage3/films/wt1, branch stage/3
python tools/wt.py new 3 -Name wt2        # a second line, branch stage/3-wt2
python tools/wt.py sync 3                 # reset the sandbox to trunk before a new line
python tools/wt.py land 3 -Subject "stage3/T3.3: ..." -Body "stages/stage3/runtime/log.md · L23"
python tools/wt.py rm 3                   # only an abandoned line; land already removes the sandbox
```

1. Read the stage's records from the worktree's snapshot, or from the main tree; they are the same
   at the start of a line.
2. Work the code under `film/`, the stage's `probes/`, and the film's root design files. Commit on
   the workspace branch (`stage/3` for `wt1`, `stage/3-wt2` for the second) as `stage3/<task>: ...`;
   the commit carries code and evidence only.
3. Before land, write the line's record in the main tree: the `runtime/log.md` row, the task's
   `Status`, any `C`/`K` change. This is the one canonical copy.
4. `python tools/wt.py land 3` takes the trunk lock, squashes the workspace branch, regenerates
   `film/timing.js` from `STORYBOARD.md`, runs `stage_check` (printed, not fatal), refuses a sandbox
   a live render holds, commits code and record in one `stage3/<task>: ...` commit on trunk, then
   removes the worktree and its branch. **Code is the only thing that crosses; the record is
   committed where it already stands.**
5. The stage's story is `git log --grep '^stage3/' --reverse` on trunk.

## Rules

- A stage branch never carries `stages/**/design`, `stages/**/runtime/*.md`, `film/timing.js` or
  `tools/clock/timing.json`. The hook is the enforcement, not the rule.
- A stage may have several workspaces (`wt1`, `wt2`), each on its own branch. Use a second only
  when the two lines touch different code files; records are still written once on trunk, at land.
  A worktree that is not `stages/stage<N>/films/wtN` is outside the rule and must not be used for
  stage code.
- `land` is the only serial point. It refuses tracked changes on trunk outside this stage's
  records, and refuses a dirty worktree or unlanded work. It is not a way to hide another
  agent's changes. It commits code and the record in one transaction, then removes the sandbox;
  a worktree kept after a land is a second copy and a leak.
- A sandbox is disposable: its branch is reset to trunk after every land and then removed. Do not
  keep unlanded work there across a sync. An abandoned line is removed with `wt rm`, never left in
  the stage folder.
- A stage folder holds records only — `design/`, `runtime/`, `probes/`, `snapshots/`, `tools/`, its
  `films/` worktree — and its runs' output lives under `work/stage<N>/`; no hand-named workspace and no
  copy of the tree sits beside the records (`../stages/roadmap.md`, *The film's tree, and the stages' folders*).
- The rule and its runner are `stage0/C75`, `C76`; the stage-native path and the empty-after-land
  rule are `stage0/C86`. The worktree is the project's environment, not a stage's process. The
  stage boundary is not re-cut here. Stage 3 owns `film/systems`, `film/layers`, the clock and
  its two devices; stage 4 owns its new devices and probes (`stage3/C18`). The worktree changes
  where code is edited, not who owns which file.
