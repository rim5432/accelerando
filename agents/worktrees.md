# Worktrees — code in the sandbox, records on trunk

A stage's code may be worked in its own worktree. Its records do not leave the main tree. The
split is the one the stage system already makes: `film/` is what the film is, `stages/` is what
the build did. A worktree isolates the first; it does not duplicate the second.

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
python tools/wt.py new 3                  # D:\myhyperframes\wt\stage3, branch stage/3
python tools/wt.py sync 3                 # reset the sandbox to trunk before a new line
python tools/wt.py land 3 -Subject "stage3/T3.3: ..." -Body "stages/stage3/runtime/log.md · L23"
python tools/wt.py rm 3
```

1. Read the stage's records from the worktree's snapshot, or from the main tree; they are the same
   at the start of a line.
2. Work the code under `film/`, the stage's `probes/`, and the film's root design files. Commit on
   `stage/3` as `stage3/<task>: ...`; the commit carries code and evidence only.
3. Before land, write the line's record in the main tree: the `runtime/log.md` row, the task's
   `Status`, any `C`/`K` change. This is the one canonical copy.
4. `python tools/wt.py land 3` takes the trunk lock, squashes `stage/3`, regenerates `film/timing.js` from
   `STORYBOARD.md`, runs `stage_check` (printed, not fatal), refuses a sandbox a live render holds, commits code and record in one
   `stage3/<task>: ...` commit, and resets `stage/3` to the new trunk. `-Check` also runs
   `npm run check` before the commit.
5. The stage's story is `git log --grep '^stage3/' --reverse` on trunk.

## Rules

- A stage branch never carries `stages/**/design`, `stages/**/runtime/*.md`, `film/timing.js` or
  `tools/clock/timing.json`. The hook is the enforcement, not the rule.
- One stage, one worktree; one line at a time. Two stages may work at once — that is what the
  worktree buys — but a second agent inside one stage waits for the line.
- `land` is the only serial point. It refuses tracked changes on trunk outside this stage's
  records, and refuses a dirty worktree or unlanded work. It is not a way to hide another
  agent's changes.
- A sandbox is disposable: its branch is reset to trunk after every land. Do not keep unlanded
  work there across a sync.
- The rule and its runner are `stage0/C75` and `C76`: the worktree is the project's environment,
not a stage's process. The stage boundary is not re-cut here. Stage 3 owns `film/systems`, `film/layers`, the clock and
  its two devices; stage 4 owns its new devices and probes (`stage3/C18`). The worktree changes
  where code is edited, not who owns which file.
