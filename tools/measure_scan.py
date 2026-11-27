"""List every number with a unit in a stage's plan and aesthetic page, for its reader to judge.

A set dimension belongs to a stage's `space.md` and a camera magnitude to its `camera.md`,
and nowhere else (`stage1/K15`); the plan and the aesthetic page carry neither. But a number
is not always a dimension: a material's thickness, a measured ladder, a pixel extent read
off a certificate are the line's own, and only a reader can tell which it is. This tool finds
the lines that carry one; it decides nothing, and its exit status is always 0.

  python tools/measure_scan.py                 every stage's design/plan.md and design/aesthetic.md
  python tools/measure_scan.py stage1 stage3   the stages named, with or without the prefix

Stage 0 is left out unless named: it built the stack before the grammar, has no `space.md` or
`camera.md`, and its numbers are its probes' results (`666 px`, `14°`), not a set's dimensions.

Each hit is printed as `file:line<tab>number and unit<tab>the line, trimmed`, and a file with
none says so. Where the number may move to is in the footer: the stage's `space.md` for a set
dimension, its `camera.md` for a camera magnitude; a stage that has neither page answers to
`stage1`'s, by the grammar (`stage1/C60`, `stage1/C61`).
"""

import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

UNITS = r"px|mm|cm|deg|°"
MEASURE = re.compile(r"(?<![\w.])(\d+(?:\.\d+)?)\s?(" + UNITS + r")(?![\w])")
PAGES = ("design/plan.md", "design/aesthetic.md")
SKIP = ("stage0",)


def stage_dirs(names):
    base = os.path.join(ROOT, "stages")
    found = sorted((d for d in os.listdir(base)
                    if re.fullmatch(r"stage\d+", d) and os.path.isdir(os.path.join(base, d))),
                   key=lambda d: int(d[5:]))
    if not names:
        return [os.path.join(base, d) for d in found if d not in SKIP]
    wanted = {n if n.startswith("stage") else f"stage{n}" for n in names}
    picked = [os.path.join(base, d) for d in found if d in wanted]
    for n in sorted(wanted - {os.path.basename(p) for p in picked}):
        sys.exit(f"no stage folder: stages/{n}")
    return picked


def scan(path):
    hits = []
    with open(path, encoding="utf-8") as f:
        for number, line in enumerate(f, 1):
            match = MEASURE.search(line)
            if not match:
                continue
            text = " ".join(line.strip().split())
            if len(text) > 150:
                text = text[:147] + "..."
            hits.append((number, match.group(0).strip(), text))
    return hits


def main():
    stages = stage_dirs(sys.argv[1:])
    total = 0
    for stage in stages:
        name = os.path.basename(stage)
        for page in PAGES:
            path = os.path.join(stage, page)
            rel = os.path.relpath(path, ROOT).replace("\\", "/")
            if not os.path.isfile(path):
                print(f"{rel}\t-\tno such page")
                continue
            hits = scan(path)
            total += len(hits)
            if not hits:
                print(f"{rel}\t-\tnone")
                continue
            for number, token, text in hits:
                print(f"{rel}:{number}\t{token}\t{text}")
    print()
    print(f"{total} line(s) to read. A set dimension belongs in that stage's design/space.md,")
    print("a camera magnitude in its design/camera.md; a number that is neither stays, and the")
    print("sentence says what it measures.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
