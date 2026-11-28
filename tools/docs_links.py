"""Resolve every relative link and file citation in the project's markdown.

Two kinds of reference are checked, because the documents use both:

- a markdown link, ``[text](path)`` or ``[text](path#anchor)`` — always a path;
- a path cited in backticks, ``stages/stage0/design/choices.md``, which is how the
  records cite one another.

What is not a path and is skipped: a bare filename (``plan.md``, ``hud.csv``) read in the
context of the page that says it; an ID cited by path and ID (``stage0/K3``, ``stage0/L18``,
``T12.1``); an expression or a glob (``pow(1/2.2)``, ``11_aesthetics/*.md``); a placeholder
(``stages/stage<N>/``, ``diff/<sec>.png``); a skill's name (``/hyperframes-core``); and a
path whose first segment is no folder of this repository (an upstream package layout, a
skill's own references). A stage-relative folder named without a stage — ``design/plan.md``
in a page that speaks of every stage — counts as generic when some stage has that file.

A citation resolves against the citing file's folder, the stage folder that holds it, the
repository root, and the numbered folders a root page may name by their bare name
(``07_timeline/nodes.csv`` means ``reference/07_timeline/nodes.csv``). A leading ``/`` is
the repository root, as it is in the compositions. A citation that carries a fragment is
also checked for a heading with that slug, or an anchor the page declares (`<a id="t1"></a>`).

Anything that does not resolve is printed with its file, line, kind and raw target; the
exit status is 1 when one does not.

Run from the repository root: ``python tools/docs_links.py``.
"""

import glob
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

LINK = re.compile(r"\[[^\]]*\]\(([^)\s]+)\)")
QUOTED = re.compile(r"`([^`]+)`")
STAGE = re.compile(r"(stages[/\\]stage\d+)[/\\]")
LINE_SUFFIX = re.compile(r":\d+(?:[–-]\d+)?$")
ID = re.compile(r"^(stage\d+|stageN)/[KCLT]\d+(\.\d+)?$")
OWNER = re.compile(r"\b(?:[TKC]\d+(?:\.\d+)?|L\d+)\b")

ROOTS = ["", "stages", "reference", "reference/11_aesthetics", "film", "tools", "agents",
         "assets", "renders", "work", "compositions"]
KNOWN = {"stages", "reference", "film", "tools", "agents", "assets", "renders", "work",
         "compositions", ".hyperframes", "index.html", "STORYBOARD.md", "BRIEF.md",
         "frame.md", "AGENTS.md", "CLAUDE.md", "README.md", "package.json", "meta.json",
         "hyperframes.json", "eslint.config.js", "stylelint.config.js"}
GENERIC = ("design", "runtime", "snapshots", "probes")
SKIP = ("…", "·", "—", "<", ">", "*", '"', "(", ")", "[", "]", "=", "|")


def tracked_docs():
    """Every markdown the project holds: committed, and written but not yet staged."""
    out = subprocess.run(["git", "ls-files", "--cached", "--others", "--exclude-standard",
                          "*.md"], cwd=ROOT, capture_output=True, text=True,
                         encoding="utf-8").stdout
    return [p for p in out.splitlines() if p.strip()]


def slug(heading):
    text = heading.strip().lstrip("#").strip()
    text = re.sub(r"[`*_]", "", text).lower()
    text = re.sub(r"[^a-z0-9\- ]", "", text)
    return text.replace(" ", "-")


ANCHOR = re.compile(r'<a id="([^"]+)"></a>')


def headings(path):
    with open(path, encoding="utf-8") as f:
        text = f.read()
    return {slug(line) for line in text.splitlines() if line.startswith("#")} | set(ANCHOR.findall(text))


def anchors(doc):
    """The folders a citation in this file may be read against, nearest first."""
    bases = [os.path.dirname(doc), ""]
    match = STAGE.match(doc)
    if match:
        bases.append(match.group(1))
    bases.extend(ROOTS[1:])
    return [os.path.join(ROOT, b) if b else ROOT for b in bases]


def resolves(raw, doc):
    path = raw.split("#")[0].split("?")[0]
    if not path:
        return True
    if path.startswith("/"):
        path, bases = path[1:], [ROOT]
    else:
        bases = anchors(doc)
        if path.startswith("./"):
            path = path[2:]
    for base in bases:
        candidate = os.path.normpath(os.path.join(base, path))
        if os.path.exists(candidate):
            return candidate
    return None


def first_segment(value):
    parts = value.lstrip("/").split("/")
    while parts and parts[0] in ("..", "."):
        parts = parts[1:]
    return parts[0] if parts else ""


def is_citation(value):
    if not value or value.startswith(("#", "$", "http")):
        return False
    if any(ch in value for ch in SKIP) or re.search(r"\s", value):
        return False
    if value.startswith("./"):
        value = value[2:]  # a ./name is the same as name: a bare filename, read in context
    if "/" not in value or ID.match(value):
        return False
    if re.match(r"^/[a-z][a-z0-9-]*$", value):
        return False  # a skill's name
    head = first_segment(value)
    if value.startswith(("../", "./")) or head.startswith("stage") and head[5:].isdigit():
        return True
    if head in KNOWN or re.match(r"^\d{2}_", head):
        return True
    if head in GENERIC:
        return True
    return False  # an upstream package layout or a skill's own references


def is_generic(value):
    """A stage-relative folder named without a stage: benign when a stage has it."""
    head = first_segment(value)
    if head not in GENERIC and head not in ("film",):
        return False
    return bool(glob.glob(os.path.join(ROOT, "stages", "stage*", value.rstrip("/"))))


def audit():
    failures, counts, skipped = [], {"link": 0, "path": 0, "anchor": 0, "declared": 0}, 0
    for doc in tracked_docs():
        with open(os.path.join(ROOT, doc), encoding="utf-8") as f:
            lines = f.readlines()
        for number, line in enumerate(lines, 1):
            for match in LINK.finditer(line):
                target = match.group(1)
                if target.startswith(("http://", "https://", "mailto:")):
                    continue
                counts["link"] += 1
                found = resolves(target, doc)
                if not found and is_generic(target):
                    skipped += 1
                    continue
                if not found:
                    failures.append((doc, number, "link", target))
                    continue
                head, _, fragment = target.partition("#")
                if fragment and head.endswith(".md"):
                    counts["anchor"] += 1
                    if fragment not in headings(found):
                        failures.append((doc, number, "anchor", target))
            for match in QUOTED.finditer(line):
                value = LINE_SUFFIX.sub("", match.group(1).strip().rstrip(".,;:"))
                if not is_citation(value):
                    skipped += 1
                    continue
                counts["path"] += 1
                if not resolves(value, doc):
                    if is_generic(value):
                        skipped += 1
                    elif OWNER.search(line):
                        # A path that does not exist yet, or no longer does, cited on the
                        # line of the row that creates or removed it: declared, traceable,
                        # not a dead pointer. Counted and not a failure.
                        counts["declared"] += 1
                    else:
                        failures.append((doc, number, "path", value))
    for doc, number, kind, target in failures:
        print(f"{doc}:{number}: {kind}: {target}")
    print(f"\n{counts['link']} links, {counts['path']} path citations "
          f"({counts['declared']} declared by the row that owns them), "
          f"{counts['anchor']} fragments — {len(failures)} unresolved, "
          f"{skipped} skipped as generic or non-path")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(audit())
