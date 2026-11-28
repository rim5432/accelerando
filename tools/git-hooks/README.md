# git-hooks — the stage-branch guard

`pre-commit` is installed into the repository's common `.git/hooks/` by `python tools/wt.py init`,
and by the first `python tools/wt.py new <stage>`. One hook serves every worktree.

On a `stage/<N>` branch it refuses a change to a stage record (`stages/**/design`, `stages/**/runtime/*.md`,
`stages/roadmap.md`, `stages/glossary.md`) and to a generated table (`film/timing.js`,
`tools/clock/timing.json`). On trunk it refuses nothing. The rule and the reason are in
[`agents/worktrees.md`](../../agents/worktrees.md).
