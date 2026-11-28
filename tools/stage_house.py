#!/usr/bin/env python3
"""Report what a stage folder holds against the stage-folder rule (stage0/K22).

A stage folder carries records, probe sources and the results a run names. It does
not carry a build output: a `.hyperframes` cache, a render, an exported copy of the
repository, an install, an mp4. Those belong under `work/`, which Git ignores, or
nowhere. A file under `stages/` that a stage's pages cite is tracked: a fresh
checkout must be able to read every cross-stage citation, and another stage's
scratch — its `work/` or a lab it keeps — is named in text, not linked. A stage's
code worktree at `stages/stageN/films/wtN` is a copy of the tree, not a build
output; it is skipped.

This tool reports; it never deletes or stages. `--strict` exits 1 when it finds
anything.
"""

from __future__ import annotations

import argparse
import os
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STAGES = ROOT / "stages"

OUTPUT_DIRS = {
    ".hyperframes",
    ".cache",
    ".waveform-cache",
    ".lane",
    "renders",
    "export",
    "node_modules",
    "dist",
    "build",
}
OUTPUT_PREFIXES = ("export-",)
OUTPUT_SUFFIXES = (".mp4",)
WORKTREE_NAME = re.compile(r"wt\d+")

CITE_BACKTICK = re.compile(r"`([^`\n]+)`")
CITE_LINK = re.compile(r"\]\(([^)\n]+)\)")


def git(*args: str) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        ["git", "-C", str(ROOT), *args],
        capture_output=True,
        text=True,
        encoding="utf-8",
    )


def tracked_files() -> set[str]:
    out = git("ls-files", "-z").stdout
    return {p for p in out.split("\0") if p}


def is_output_dir(name: str) -> bool:
    return name in OUTPUT_DIRS or name.startswith(OUTPUT_PREFIXES)


def is_stage_worktree(root: str, name: str) -> bool:
    """A stage code worktree is a copy of the tree, not a stage's output."""
    return Path(root).name in ("film", "films") and WORKTREE_NAME.fullmatch(name) is not None


def is_output_file(name: str) -> bool:
    return name.endswith(OUTPUT_SUFFIXES)


def dir_stats(path: Path) -> tuple[int, int]:
    count = 0
    size = 0
    for root, _dirs, files in os.walk(path):
        for name in files:
            count += 1
            try:
                size += (Path(root) / name).stat().st_size
            except OSError:
                pass
    return count, size


def stage_outputs(stage: Path) -> list[tuple[Path, int, int]]:
    found: list[tuple[Path, int, int]] = []
    for root, dirs, files in os.walk(stage):
        for name in list(dirs):
            if is_stage_worktree(root, name):
                dirs.remove(name)
                continue
            if is_output_dir(name):
                path = Path(root) / name
                count, size = dir_stats(path)
                found.append((path, count, size))
                dirs.remove(name)
        for name in files:
            if is_output_file(name):
                path = Path(root) / name
                try:
                    size = path.stat().st_size
                except OSError:
                    size = 0
                found.append((path, 1, size))
    return found


def resolve_citation(doc: Path, stage: Path, raw: str) -> Path | None:
    raw = raw.strip()
    if not raw or "://" in raw or raw.startswith("#"):
        return None
    raw = raw.split("#", 1)[0]
    for base in (doc.parent, stage, ROOT):
        target = (base / raw).resolve()
        try:
            target.relative_to(ROOT)
        except ValueError:
            continue
        if target.exists():
            return target
    return None


def cited_untracked(stage: Path, tracked: set[str]) -> list[tuple[Path, int, int]]:
    docs = [stage / "runtime" / "log.md"]
    if (stage / "design").is_dir():
        docs.extend(sorted((stage / "design").glob("*.md")))
    found: list[tuple[Path, int, int]] = []
    seen: set[Path] = set()
    for doc in docs:
        if not doc.is_file():
            continue
        text = doc.read_text(encoding="utf-8", errors="replace")
        # A backtick is a name, a link is a promise: a probe source named in a cell
        # must be tracked; any file under stages/ that a page links must be too,
        # because a clone cannot follow a link into a stage's scratch.
        for pattern, probes_only in ((CITE_BACKTICK, True), (CITE_LINK, False)):
            for match in pattern.finditer(text):
                raw = match.group(1)
                if probes_only and "probes/" not in raw:
                    continue
                target = resolve_citation(doc, stage, raw)
                if target is None or target in seen:
                    continue
                rel = target.relative_to(ROOT).as_posix()
                if target.is_dir():
                    # A directory citation names a probe, not a file; its files are
                    # reported by the build-output walk or by the files it cites.
                    continue
                if rel.startswith("work/"):
                    # Scratch is named in text, never cited as a document: a record
                    # may point at work/ but the proof is the tracked page.
                    continue
                if not rel.startswith("stages/"):
                    continue
                if rel in tracked:
                    continue
                count = 1
                try:
                    size = target.stat().st_size
                except OSError:
                    size = 0
                seen.add(target)
                found.append((target, count, size))
    return found


def human_size(size: int) -> str:
    if size >= 1 << 30:
        return f"{size / (1 << 30):.2f} GB"
    if size >= 1 << 20:
        return f"{size / (1 << 20):.1f} MB"
    if size >= 1 << 10:
        return f"{size / (1 << 10):.0f} KB"
    return f"{size} B"


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--strict", action="store_true", help="exit 1 when anything is found")
    args = parser.parse_args()

    tracked = tracked_files()
    findings: list[tuple[str, Path, int, int, str]] = []
    if not STAGES.is_dir():
        print("stage house: no stages/ folder", file=sys.stderr)
        return 2

    for stage in sorted(STAGES.glob("stage*")):
        if not stage.is_dir():
            continue
        for path, count, size in stage_outputs(stage):
            findings.append((stage.name, path, count, size, "build output"))
        for path, count, size in cited_untracked(stage, tracked):
            findings.append((stage.name, path, count, size, "cited, not tracked"))

    for stage, path, count, size, kind in sorted(findings, key=lambda f: (f[0], str(f[1]))):
        print(f"{stage:8} {path.relative_to(ROOT).as_posix():48} {human_size(size):>9} {count:>6} files  {kind}")

    total = sum(f[3] for f in findings if f[4] == "build output")
    print(f"stage house: {len(findings)} findings; {human_size(total)} of build output")
    return 1 if args.strict and findings else 0


if __name__ == "__main__":
    raise SystemExit(main())
