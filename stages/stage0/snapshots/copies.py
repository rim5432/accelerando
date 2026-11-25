"""The copies a probe cannot avoid, held to their originals by their bytes.

A probe is served with its own folder as the project root, so it cannot import anything above it
(measured: `../shared.js` resolved to `/shared.js` and 404'd — stages/stage0/runtime/log.md · L6).
The film, by contrast, imports the canonical modules by a path inside the repository. So a module
the film and a probe both need exists once, canonically, and appears again as a copy inside the
probe's folder — and the only thing that keeps it one mechanism instead of two is that the copy is
the same bytes. This is that check.

  python stages/stage0/snapshots/copies.py            report every pair
  python stages/stage0/snapshots/copies.py --check    exit 1 on any difference or absence
  python stages/stage0/snapshots/copies.py --sync     rewrite each copy from its original

The pairs live in copies.json beside this file: {"canonical": [copy, …]}. A pair whose original
does not exist yet is reported as absent, not as a match.
"""
import argparse
import hashlib
import json
import shutil
from pathlib import Path

HERE = Path(__file__).resolve().parent
PROJECT = HERE.parents[2]

ap = argparse.ArgumentParser()
ap.add_argument("--check", action="store_true")
ap.add_argument("--sync", action="store_true")
a = ap.parse_args()


def sha(path):
    h = hashlib.sha256()
    with path.open("rb") as f:
        for block in iter(lambda: f.read(1 << 20), b""):
            h.update(block)
    return h.hexdigest()


pairs = json.loads((HERE / "copies.json").read_text(encoding="utf-8"))
bad = 0
for canonical, copies in pairs.items():
    src = PROJECT / canonical
    if not src.is_file():
        print(f"absent   {canonical} — the original is not written yet")
        bad += 1
        continue
    want = sha(src)
    for copy in copies:
        dst = PROJECT / copy
        if not dst.is_file():
            print(f"absent   {copy} — copy of {canonical}")
            bad += 1
        elif sha(dst) != want:
            print(f"differs  {copy} — {sha(dst)[:12]} against {canonical} {want[:12]}")
            if a.sync:
                shutil.copyfile(src, dst)
                print(f"synced   {copy}")
            else:
                bad += 1
        else:
            print(f"same     {copy} = {canonical} ({want[:12]})")

print(f"copies: {bad} problem{'s' if bad != 1 else ''}")
raise SystemExit(1 if (a.check and bad) else 0)
