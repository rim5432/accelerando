"""The copies a probe cannot avoid, held to their originals by their bytes.

A probe is served with its own folder as the project root, so it cannot import anything above it:
the film's modules, the shared modules and the world appear inside each probe as copies. The only
thing that keeps them one mechanism instead of five is that each copy is the same bytes. This is
that check, discovered by convention rather than listed:

  stages/stage6/probes/<slot>/film/…           against stages/stage6/probes/s00/film/… (the seed's
                                               copies; the film itself is a prompt against HEAD,
                                               because open stages are editing it)
  stages/stage6/probes/<slot>/assets/lib/…     against assets/lib/…
  stages/stage6/probes/<slot>/modules/island.js  against stages/stage5/probes/head/modules/island.js
  stages/stage6/probes/<slot>/modules/seam.js    against stages/stage6/probes/s00/modules/seam.js
  stages/stage6/probes/<slot>/modules/rig.js     against stages/stage6/probes/s00/modules/rig.js
  stages/stage6/snapshots/{snapshot.py,lane.ps1,proc.py} against stages/stage5/snapshots/…

  python stages/stage6/snapshots/guard.py            report every pair
  python stages/stage6/snapshots/guard.py --check    exit 1 on any difference or absence
"""
import argparse
import hashlib
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
STAGE = HERE.parent
PROJECT = STAGE.parents[1]
PROBES = STAGE / "probes"
SEED = PROBES / "s00"

ap = argparse.ArgumentParser()
ap.add_argument("--check", action="store_true", help="exit 1 on any difference or absence")
a = ap.parse_args()


def sha_bytes(data):
    return hashlib.sha256(data).hexdigest()


def sha_file(path):
    return sha_bytes(path.read_bytes())


def blob(path):
    """The committed bytes at `path`, or None when it is not committed."""
    run = subprocess.run(
        ["git", "-C", str(PROJECT), "show", f"HEAD:{path}"],
        capture_output=True,
    )
    return run.stdout if run.returncode == 0 else None


failures = []
notes = []
pairs = 0


def note(copy, original, want, got):
    """A pair that is watched but not enforced, because its original is still moving."""
    print(f"{'ok  ' if got == want else 'note'}  {copy.relative_to(PROJECT).as_posix()}  ←  {original}")
    if got != want:
        notes.append(f"{copy.relative_to(PROJECT).as_posix()} differs from {original} (not a failure)")



def report(copy, original, want, got):
    global pairs
    pairs += 1
    same = want is not None and got == want
    print(f"{'ok  ' if same else 'DIFF'}  {copy.relative_to(PROJECT).as_posix()}  ←  {original}")
    if not same:
        failures.append(f"{copy.relative_to(PROJECT).as_posix()} ≠ {original}")


for probe in sorted(p for p in PROBES.iterdir() if p.is_dir() and p.name.startswith("s")):
    film_files = sorted((probe / "film").rglob("*")) if (probe / "film").is_dir() else []
    for copy in film_files:
        if not copy.is_file():
            continue
        rel = copy.relative_to(probe).as_posix()
        if probe == SEED:
            # The film is being edited by open stages while this stage runs; the seed carries the
            # bytes the stage adopted, so HEAD is a prompt (what moved and when), not a failure.
            want = blob(rel)
            note(copy, f"HEAD:{rel}", sha_bytes(want) if want is not None else None, sha_file(copy))
        else:
            # One film across five probes: every probe carries the seed's bytes.
            want = (SEED / rel).read_bytes()
            report(copy, f"stages/stage6/probes/s00/{rel}", sha_bytes(want), sha_file(copy))

    lib = probe / "assets" / "lib"
    if lib.is_dir():
        for copy in sorted(lib.iterdir()):
            want = (PROJECT / "assets" / "lib" / copy.name).read_bytes()
            report(copy, f"assets/lib/{copy.name}", sha_bytes(want), sha_file(copy))

    island = probe / "modules" / "island.js"
    if island.is_file():
        if probe == SEED:
            # Stage 5 is still open and editing the island live; the seed is the version the
            # stage adopted, so this pair is a prompt (what changed and when), not a failure.
            want = (PROJECT / "stages/stage5/probes/head/modules/island.js").read_bytes()
            note(island, "stages/stage5/probes/head/modules/island.js", sha_bytes(want), sha_file(island))
        else:
            # One island on both sides of the seam: every probe shares the seed's bytes.
            want = (SEED / "modules" / "island.js").read_bytes()
            report(island, "stages/stage6/probes/s00/modules/island.js", sha_bytes(want), sha_file(island))

    for shared in ("seam.js", "rig.js"):
        copy = probe / "modules" / shared
        if copy.is_file() and probe != SEED:
            want = (SEED / "modules" / shared).read_bytes()
            report(copy, f"stages/stage6/probes/s00/modules/{shared}", sha_bytes(want), sha_file(copy))

for name in ("snapshot.py", "lane.ps1", "proc.py"):
    copy = HERE / name
    want = (PROJECT / "stages/stage5/snapshots" / name).read_bytes()
    report(copy, f"stages/stage5/snapshots/{name}", sha_bytes(want), sha_file(copy))

print(f"\nguard: {pairs} pair{'s' if pairs != 1 else ''}, {len(failures)} difference"
      f"{'s' if len(failures) != 1 else ''}, {len(notes)} note{'s' if len(notes) != 1 else ''}")
for line in failures:
    print(f"  {line}")
for line in notes:
    print(f"  note: {line}")
sys.exit(1 if a.check and failures else 0)
