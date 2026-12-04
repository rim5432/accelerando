#!/usr/bin/env python3
"""wt — code worktrees for the stage build.

A stage's code is worked in ``stages/stage<N>/films/wt<N>`` on branch ``stage/<N>`` (or
``stage/<N>-wt<N>`` for a second workspace). Its records stay in the main tree and are committed
there. Stages 0–6 only: from stage 7 the code is worked on the trunk, with no worktree and no
branch (``stage1/C90``). A stage branch carries code and evidence only; the pre-commit hook refuses a stage record
or a generated table on it. ``land`` removes the sandbox after the code and the record are
committed, so a landed workspace leaves no worktree behind.

Commands:
    python tools/wt.py init                 install the hook, set wt.trunk
    python tools/wt.py new <N> [-Name wtN]  worktree + branch stage/<N> from trunk
    python tools/wt.py list                 worktrees, branches, unlanded commits, dirty count
    python tools/wt.py sync <N> [-Name wtN] reset a clean sandbox to trunk (refuses unlanded work)
    python tools/wt.py land <N> [-Name wtN] -Subject … squash code, regenerate, commit, remove sandbox
    python tools/wt.py rm <N> [-Name wtN]   remove an abandoned worktree and its branch
    python tools/wt.py doctor               worktrees, render lock, disk, hook
"""

from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
from dataclasses import dataclass
from datetime import datetime
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
GIT = shutil.which("git") or "git"

STAGE_FOLDERS = {"design", "runtime", "probes", "snapshots", "tools", "films", "README.md"}

GENERATED = (
    "STORYBOARD.md",
    "frame.md",
    "film/timing.js",
    "tools/clock/timing.json",
    "stages/stage3/design/plan.md",
    "stages/stage4/design/plan.md",
    "stages/stage5/design/plan.md",
)


class WtError(RuntimeError):
    """A failure the user can act on; printed once, without a traceback."""


def run(cmd, cwd=None, check=True):
    """Run a command, capture both streams, and decode them as UTF-8."""
    try:
        proc = subprocess.run(
            [str(part) for part in cmd],
            cwd=str(cwd) if cwd else None,
            text=True,
            encoding="utf-8",
            errors="replace",
            capture_output=True,
        )
    except FileNotFoundError as exc:
        raise WtError(f"could not run {cmd[0]}: {exc}") from exc
    if check and proc.returncode != 0:
        detail = (proc.stderr or proc.stdout or f"{cmd[0]} exited {proc.returncode}").strip()
        raise WtError(detail)
    return proc


def run_shell(command, cwd=None, check=False):
    """Run one shell command line (used for npm.cmd, which cmd must parse)."""
    try:
        proc = subprocess.run(
            command,
            cwd=str(cwd) if cwd else None,
            shell=True,
            text=True,
            encoding="utf-8",
            errors="replace",
            capture_output=True,
        )
    except FileNotFoundError as exc:
        raise WtError(f"could not run {command}: {exc}") from exc
    if check and proc.returncode != 0:
        detail = (proc.stderr or proc.stdout or f"command exited {proc.returncode}").strip()
        raise WtError(detail)
    return proc


def git(repo, *args, check=True):
    return run([GIT, "-C", str(repo), *args], check=check)


def git_out(repo, *args, check=True):
    return git(repo, *args, check=check).stdout.rstrip()


def find_main():
    proc = run([GIT, "-C", str(HERE), "worktree", "list", "--porcelain"])
    for line in proc.stdout.splitlines():
        if line.startswith("worktree "):
            return Path(line[len("worktree ") :].strip()).resolve()
    raise WtError("no main worktree found")


MAIN = find_main()


def read_trunk():
    proc = run([GIT, "-C", str(MAIN), "config", "--get", "wt.trunk"], check=False)
    if proc.returncode == 0 and proc.stdout.strip():
        return proc.stdout.strip()
    branch = git_out(MAIN, "rev-parse", "--abbrev-ref", "HEAD")
    return branch if not branch.startswith("stage/") else "agents-reference-docs"


TRUNK = read_trunk()
STAGES = MAIN / "stages"
WORKTREE_NAME = re.compile(r"wt\d+")
DEFAULT_WORKSPACE = "wt1"


def read_tag(number):
    """The period a stage is working, as a branch suffix: wt.tag<N> sets it (s3b)."""
    proc = run([GIT, "-C", str(MAIN), "config", "--get", f"wt.tag{number}"], check=False)
    if proc.returncode == 0 and proc.stdout.strip():
        return proc.stdout.strip()
    return ""


def stage_root(number):
    return STAGES / f"stage{number}"


def common_git_dir():
    out = git_out(MAIN, "rev-parse", "--git-common-dir")
    path = Path(out)
    if not path.is_absolute():
        path = MAIN / path
    return path.resolve()


@dataclass(frozen=True)
class Stage:
    number: int
    name: str
    workspace: str
    path: Path
    branch: str


def stage_info(number, workspace=DEFAULT_WORKSPACE):
    if not number or not re.fullmatch(r"\d+", number):
        raise WtError("a stage number is required (new 3, land 4, ...)")
    if not WORKTREE_NAME.fullmatch(workspace or ""):
        raise WtError("a workspace is wt1, wt2, ...")
    n = int(number)
    root = stage_root(n)
    if not root.is_dir():
        raise WtError(f"no stage folder at {root}")
    tag = read_tag(n)
    if tag and not re.fullmatch(r"[a-z0-9]+", tag):
        raise WtError(f"wt.tag.{n} is {tag!r}; a tag is lower-case letters and digits (s3b)")
    if tag:
        branch = f"stage/{n}-{tag}"
    else:
        branch = f"stage/{n}" if workspace == DEFAULT_WORKSPACE else f"stage/{n}-{workspace}"
    return Stage(n, f"stage{n}", workspace, root / "films" / workspace, branch)


def dirty_lines(repo):
    return [line for line in git_out(repo, "status", "--porcelain").splitlines() if line.strip()]


def ahead_count(repo, branch):
    return int(git_out(repo, "rev-list", "--count", f"{TRUNK}..{branch}"))


def render_lock():
    path = Path.home() / ".cache" / "hyperframes" / "locks" / "render.lock"
    if not path.exists():
        return None
    try:
        value = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return None
    return value if isinstance(value, dict) else None


def assert_no_render(path):
    lock = render_lock()
    project = lock.get("project") if lock else None
    if not project:
        return
    a = os.path.normcase(os.path.abspath(str(path)))
    b = os.path.normcase(os.path.abspath(str(project)))
    if b == a or b.startswith(a + os.sep):
        raise WtError(f"a render holds {path} (pid {lock.get('pid')}); wait for it or stop it first")


def project_python():
    configured = os.environ.get("PY")
    if configured and Path(configured).exists():
        return configured
    return sys.executable


def ensure_tree():
    STAGES.mkdir(parents=True, exist_ok=True)

    configured = run([GIT, "-C", str(MAIN), "config", "--get", "wt.trunk"], check=False)
    if configured.returncode != 0 or not configured.stdout.strip():
        git(MAIN, "config", "wt.trunk", TRUNK)

    hooks = common_git_dir() / "hooks"
    hooks.mkdir(parents=True, exist_ok=True)
    source = HERE / "git-hooks" / "pre-commit"
    if not source.exists():
        raise WtError(f"missing hook source: {source}")
    target = hooks / "pre-commit"
    if target.exists():
        old = target.read_text(encoding="utf-8", errors="replace")
        if "wt: a stage branch carries code" not in old:
            stamp = datetime.now().strftime("%Y%m%d%H%M%S")
            shutil.copyfile(target, target.with_name(f"pre-commit.bak-{stamp}"))
    shutil.copyfile(source, target)
    try:
        os.chmod(target, 0o755)
    except OSError:
        pass


def allowed_trunk_path(path, number):
    path = path.replace("\\", "/")
    if path.startswith(f"stages/stage{number}/design/"):
        return True
    parts = path.split("/")
    if (
        len(parts) == 4
        and parts[0] == "stages"
        and parts[1] == f"stage{number}"
        and parts[2] == "runtime"
        and parts[3].endswith(".md")
    ):
        return True
    return path in ("film/timing.js", "tools/clock/timing.json")


def trunk_changes():
    changes = []
    for line in git_out(MAIN, "status", "--porcelain").splitlines():
        if line.startswith("??"):
            continue
        path = line[3:].strip()
        if " -> " in path:
            path = path.split(" -> ", 1)[1].strip()
        if len(path) >= 2 and path.startswith('"') and path.endswith('"'):
            path = path[1:-1]
        changes.append(path)
    return changes


def cmd_init(_args):
    ensure_tree()
    print(f"wt: trunk={TRUNK}")
    print(f"wt: stage worktree=stages/stage<N>/films/wtN")
    return 0


def cmd_new(args):
    if int(args.stage) >= 7:
        raise WtError("from stage 7 the code is worked on the trunk; no worktree (stage1/C90)")
    if getattr(args, "tag", None):
        if not re.fullmatch(r"[a-z0-9]+", args.tag):
            raise WtError("a tag is lower-case letters and digits (s3b)")
        git(MAIN, "config", f"wt.tag{int(args.stage)}", args.tag)
    info = stage_info(args.stage, args.name)
    if info.path.exists():
        raise WtError(f"{info.path} already exists")
    if git(MAIN, "branch", "--list", info.branch).stdout.strip():
        raise WtError(f"branch {info.branch} already exists; remove it first")

    ensure_tree()
    info.path.parent.mkdir(parents=True, exist_ok=True)
    git(MAIN, "worktree", "add", str(info.path), "-b", info.branch, TRUNK)
    print()
    print(f"worktree  {info.path}")
    print(f"branch    {info.branch} from {TRUNK}")
    print(f"records   {MAIN / 'stages' / info.name}  (read there, write there at land)")
    print(f"code      the worktree, under film/ and stages/{info.name}/probes")
    return 0


def worktree_entries():
    """Every worktree Git knows, with the ones that follow the stage path split out."""
    entries = []
    for block in git_out(MAIN, "worktree", "list", "--porcelain").split("\n\n"):
        path = None
        branch = None
        for line in block.splitlines():
            if line.startswith("worktree "):
                path = Path(line[len("worktree ") :].strip()).resolve()
            elif line.startswith("branch refs/heads/"):
                branch = line[len("branch refs/heads/") :].strip()
        if path is None:
            continue
        managed = None
        try:
            relative = path.relative_to(MAIN.resolve()).as_posix()
        except ValueError:
            relative = None
        if relative:
            match = re.fullmatch(r"stages/stage(\d+)/films/(wt\d+)", relative)
            if match:
                managed = (int(match.group(1)), match.group(2), branch)
        entries.append((path, managed))
    return entries


def cmd_list(_args):
    proc = git(MAIN, "worktree", "list")
    print(proc.stdout.rstrip())
    entries = worktree_entries()
    managed = [(path, meta) for path, meta in entries if meta is not None]
    if managed:
        print()
        for path, (number, workspace, branch) in sorted(managed, key=lambda item: (item[1][0], item[1][1])):
            if not branch:
                branch = "detached"
            ahead = run(
                [GIT, "-C", str(path), "rev-list", "--count", f"{TRUNK}..{branch}"],
                check=False,
            ) if branch != "detached" else None
            dirty = run([GIT, "-C", str(path), "status", "--porcelain"], check=False)
            ahead_text = ahead.stdout.strip() if ahead and ahead.returncode == 0 else "?"
            dirty_count = len(dirty.stdout.splitlines()) if dirty.returncode == 0 else -1
            print(
                f"stage{number}/{workspace:<5} {branch:<14} "
                f"ahead {ahead_text:<3} dirty {dirty_count}"
            )

    outside = [path for path, meta in entries if meta is None and path != MAIN.resolve()]
    if outside:
        print()
        print("outside stages/stage<N>/films/wt<N> (not this project's worktree):")
        for path in outside:
            print(f"  {path}")
    return 0


def cmd_sync(args):
    info = stage_info(args.stage, args.name)
    if not info.path.exists():
        raise WtError(f"no worktree at {info.path}")
    assert_no_render(info.path)

    dirty = dirty_lines(info.path)
    if dirty:
        raise WtError("the worktree is dirty; commit or discard first:\n" + "\n".join(dirty))
    ahead = ahead_count(info.path, info.branch)
    if ahead > 0:
        raise WtError(f"{info.branch} has {ahead} unlanded commit(s); land first")

    git(info.path, "reset", "--hard", TRUNK)
    print(f"synced {info.name} to {TRUNK}")
    return 0


def cmd_land(args):
    info = stage_info(args.stage, args.name)
    if not info.path.exists():
        raise WtError(f"no worktree at {info.path}")
    assert_no_render(info.path)
    if not args.subject:
        raise WtError('land needs -Subject "stage3/T3.3: ..."')

    dirty = dirty_lines(info.path)
    if dirty:
        raise WtError("the worktree is dirty; commit first:\n" + "\n".join(dirty))
    ahead = ahead_count(info.path, info.branch)
    if ahead == 0:
        raise WtError(f"nothing to land on {info.branch}")

    staged = [line for line in git_out(MAIN, "diff", "--cached", "--name-only").splitlines() if line]
    if staged:
        raise WtError("trunk has staged changes; commit them first:\n" + "\n".join(staged))

    bad = [path for path in trunk_changes() if not allowed_trunk_path(path, info.number)]
    if bad:
        raise WtError(
            f"trunk has uncommitted work outside {info.name}'s records:\n  "
            + "\n  ".join(bad)
        )

    lock_path = common_git_dir() / "wt-land.lock"
    fd = None
    acquired = False
    try:
        try:
            fd = os.open(lock_path, os.O_CREAT | os.O_EXCL | os.O_WRONLY)
            acquired = True
        except FileExistsError:
            raise WtError(f"another land holds {lock_path}") from None
        os.write(
            fd,
            f"pid={os.getpid()} stage={info.number} at={datetime.now().astimezone().isoformat()}\n".encode(
                "utf-8"
            ),
        )
        os.close(fd)
        fd = None

        py = project_python()
        check = run([py, "tools/stage_check.py"], cwd=MAIN, check=False)
        if check.stdout.strip():
            print(check.stdout.strip())
        if check.stderr.strip():
            print(check.stderr.strip(), file=sys.stderr)
        print()

        merge = run([GIT, "-C", str(MAIN), "merge", "--squash", info.branch], check=False)
        if merge.returncode != 0:
            raise WtError((merge.stderr or merge.stdout).strip())
        if merge.stdout.strip():
            print(merge.stdout.strip())

        generate = run([py, "tools/clock/generate.py"], cwd=MAIN, check=False)
        if generate.returncode != 0:
            detail = (generate.stderr or generate.stdout).strip()
            raise WtError(f"clock generation failed:\n{detail}")
        if generate.stdout.strip():
            print(generate.stdout.strip())

        git(MAIN, "add", "-u", "--", *GENERATED)
        git(MAIN, "add", "-u", "--", f"stages/{info.name}")

        if run([GIT, "-C", str(MAIN), "diff", "--cached", "--quiet"], check=False).returncode == 0:
            raise WtError("the merge and the records add nothing to trunk")

        if args.check:
            checked = run_npm(["run", "check"])
            if checked.stdout.strip():
                print(checked.stdout.strip())
            if checked.stderr.strip():
                print(checked.stderr.strip(), file=sys.stderr)
            if checked.returncode != 0:
                raise WtError(
                    "npm run check failed; the merge is staged, fix and commit by hand"
                )

        message = args.subject
        if args.body:
            message += f"\n\n{args.body}"
        handle, message_path = tempfile.mkstemp(prefix="wt-commit-", suffix=".txt")
        try:
            with os.fdopen(handle, "w", encoding="utf-8", newline="\n") as stream:
                stream.write(message + "\n")
            committed = run([GIT, "-C", str(MAIN), "commit", "-F", message_path], check=False)
            if committed.returncode != 0:
                raise WtError((committed.stderr or committed.stdout).strip())
            if committed.stdout.strip():
                print(committed.stdout.strip())
        finally:
            try:
                os.unlink(message_path)
            except OSError:
                pass

        head = git_out(MAIN, "rev-parse", "HEAD")
        git(info.path, "reset", "--hard", head)
        print(f"landed {info.branch} as {head}")
        try:
            remove_worktree(info, force=True)
            print("sandbox removed")
        except WtError as exc:
            print(f"wt: landed, but the sandbox was not removed: {exc}", file=sys.stderr)
    finally:
        if fd is not None:
            os.close(fd)
        if acquired:
            try:
                lock_path.unlink()
            except OSError:
                pass
    return 0


def npm_path():
    for name in ("npm.cmd", "npm.exe", "npm"):
        found = shutil.which(name)
        if found:
            return found
    raise WtError("npm not found on PATH")


def run_npm(arguments):
    npm = npm_path()
    if os.name == "nt" and npm.lower().endswith((".cmd", ".bat")):
        command = '"' + npm + '" ' + " ".join(arguments)
        return run_shell(command, cwd=MAIN, check=False)
    return run([npm, *arguments], cwd=MAIN, check=False)


def remove_worktree(info, force=False):
    if not info.path.exists():
        raise WtError(f"no worktree at {info.path}")
    assert_no_render(info.path)

    dirty = dirty_lines(info.path)
    if dirty and not force:
        raise WtError("the worktree is dirty; commit, or pass -Force:\n" + "\n".join(dirty))
    ahead = ahead_count(info.path, info.branch)
    if ahead > 0 and not force:
        raise WtError(f"{info.branch} has {ahead} unlanded commit(s); land first, or pass -Force")

    remove_args = [GIT, "-C", str(MAIN), "worktree", "remove", str(info.path)]
    if force:
        remove_args.append("--force")
    removed = run(remove_args, check=False)
    if removed.returncode != 0:
        # Git can unregister the worktree and still fail to delete the folder on Windows.
        # The checks above already authorised the removal; prune and delete the remainder.
        run([GIT, "-C", str(MAIN), "worktree", "prune"], check=False)
        for _ in range(3):
            if not info.path.exists():
                break
            shutil.rmtree(info.path, ignore_errors=True)
            time.sleep(0.2)
        if info.path.exists():
            raise WtError((removed.stderr or removed.stdout).strip())
    if removed.stdout.strip():
        print(removed.stdout.strip())

    deleted = run(
        [GIT, "-C", str(MAIN), "branch", "-D" if force else "-d", info.branch],
        check=False,
    )
    if deleted.returncode != 0:
        raise WtError((deleted.stderr or deleted.stdout).strip())
    if deleted.stdout.strip():
        print(deleted.stdout.strip())

    # The stage folder stays; the film mount it lent the worktree does not.
    try:
        info.path.parent.rmdir()
    except OSError:
        pass
    print(f"removed {info.name}")


def cmd_rm(args):
    info = stage_info(args.stage, args.name)
    remove_worktree(info, force=args.force)
    return 0


def cmd_doctor(_args):
    cmd_list(_args)
    print()

    lock = render_lock()
    if lock:
        print("render lock: held")
        print(json.dumps(lock, ensure_ascii=False))
    else:
        print("render lock: free")

    root = Path("D:/") if Path("D:/").exists() else Path(MAIN.anchor)
    try:
        free = shutil.disk_usage(str(root)).free / (1024 ** 3)
        print(f"{root} free {free:.1f} GB")
    except OSError:
        pass

    stages = sorted((ROOT / "stages").glob("stage*"))
    no_wt = []
    for stage in stages:
        if int(stage.name[5:] or 0) >= 7:  # stage1/C90: from stage 7 on, the code is worked on the trunk
            continue
        plan = stage / "design" / "plan.md"
        if not plan.is_file():
            continue
        films = stage / "films"
        has = [p.name for p in films.iterdir() if p.is_dir()] if films.is_dir() else []
        if not has and not re.search(r"^>\s*\**Not open", plan.read_text(encoding="utf-8"), re.M):
            no_wt.append(stage.name)
    print("no films/wtN: " + (", ".join(no_wt) or "none"))

    hook = common_git_dir() / "hooks" / "pre-commit"
    if hook.exists():
        print(f"hook: {hook}")
    else:
        print("hook: missing (run python tools/wt.py init)")
    return 0


def build_parser():
    parser = argparse.ArgumentParser(
        prog="wt",
        description=__doc__,
        formatter_class=argparse.RawDescriptionHelpFormatter,
        allow_abbrev=False,
    )
    sub = parser.add_subparsers(dest="command")

    init = sub.add_parser("init", help="install the hook", allow_abbrev=False)
    init.set_defaults(func=cmd_init)

    new = sub.add_parser("new", help="worktree + branch stage/<N> from trunk", allow_abbrev=False)
    new.add_argument("stage")
    new.add_argument("-Name", "--name", dest="name", default=DEFAULT_WORKSPACE)
    new.add_argument(
        "-Tag",
        "--tag",
        dest="tag",
        default=None,
        help="the period the stage works; the branch reads stage/<N>-<tag> (s3b)",
    )
    new.set_defaults(func=cmd_new)

    listing = sub.add_parser("list", help="worktrees, branches, unlanded commits, dirty count", allow_abbrev=False)
    listing.set_defaults(func=cmd_list)

    sync = sub.add_parser("sync", help="reset a clean sandbox to trunk", allow_abbrev=False)
    sync.add_argument("stage")
    sync.add_argument("-Name", "--name", dest="name", default=DEFAULT_WORKSPACE)
    sync.set_defaults(func=cmd_sync)

    land = sub.add_parser("land", help="squash code, regenerate the table, commit code + record", allow_abbrev=False)
    land.add_argument("stage")
    land.add_argument("-Name", "--name", dest="name", default=DEFAULT_WORKSPACE)
    land.add_argument("-Subject", "--subject", dest="subject", default=None)
    land.add_argument("-Body", "--body", dest="body", default=None)
    land.add_argument("-Check", "--check", dest="check", action="store_true")
    land.set_defaults(func=cmd_land)

    remove = sub.add_parser("rm", help="remove the worktree and its branch", allow_abbrev=False)
    remove.add_argument("stage")
    remove.add_argument("-Name", "--name", dest="name", default=DEFAULT_WORKSPACE)
    remove.add_argument("-Force", "--force", dest="force", action="store_true")
    remove.set_defaults(func=cmd_rm)

    doctor = sub.add_parser("doctor", help="worktrees, render lock, disk, hook", allow_abbrev=False)
    doctor.set_defaults(func=cmd_doctor)

    return parser


def main(argv=None):
    argv = list(sys.argv[1:] if argv is None else argv)
    if not argv:
        argv = ["list"]
    args = build_parser().parse_args(argv)
    try:
        return args.func(args) or 0
    except WtError as exc:
        print(f"wt: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
