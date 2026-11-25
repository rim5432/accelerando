"""Regenerate the T8.2 stand-in bed from the recorded ffmpeg command.

  python stages/stage0/snapshots/make-audio.py            write assets/audio/standin-bed.wav
  python stages/stage0/snapshots/make-audio.py --check    regenerate to a temp file and compare
                                                           its bytes with the committed WAV

The bed is synthesised by ffmpeg alone; nothing captured from the reference ships (K5). Three
steady sines run the whole 2.000 s, and one short blip lands a third of the way in. Every source
is a deterministic lavfi `sine`, whose phase accumulates from the sample count with no random
number, so two runs on the same ffmpeg build come out byte-identical; `--check` proves it against
the committed file. Bit-exactness is tied to that build: a different ffmpeg / Lavf version can
round samples or write the WAV header differently, so another build should be checked rather than
assumed identical.

Set the environment first (`. ./tools/env.ps1`): ffmpeg is not on PATH otherwise.
"""
import argparse
import hashlib
import shutil
import subprocess
import tempfile
from pathlib import Path

STAGE = Path(__file__).resolve().parents[1]
PROJECT = STAGE.parents[1]
WAV = PROJECT / "assets" / "audio" / "standin-bed.wav"

# The recorded command (assets/audio/README.md). One lavfi sine per input; the graph mixes the
# three steady tones and delays the 0.030 s blip to 667 ms, one third of the 2.000 s bed.
INPUTS = [
    "sine=frequency=220:duration=2:sample_rate=48000",
    "sine=frequency=330:duration=2:sample_rate=48000",
    "sine=frequency=440:duration=2:sample_rate=48000",
    "sine=frequency=1200:duration=0.03:sample_rate=48000",
]
FILTER = (
    "[0:a]volume=0.14[t0];"
    "[1:a]volume=0.14[t1];"
    "[2:a]volume=0.14[t2];"
    "[3:a]afade=t=out:st=0.015:d=0.015,adelay=667|667,volume=0.4[t3];"
    "[t0][t1][t2][t3]amix=inputs=4:duration=longest:normalize=0[a]"
)


def build_cmd(out: Path) -> list[str]:
    cmd = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error"]
    for src in INPUTS:
        cmd += ["-f", "lavfi", "-i", src]
    cmd += [
        "-filter_complex",
        FILTER,
        "-map",
        "[a]",
        "-ac",
        "2",
        "-ar",
        "48000",
        "-c:a",
        "pcm_s16le",
        "-t",
        "2.000",
        str(out),
    ]
    return cmd


def sha(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for block in iter(lambda: f.read(1 << 20), b""):
            h.update(block)
    return h.hexdigest()


ap = argparse.ArgumentParser()
ap.add_argument(
    "--check",
    action="store_true",
    help="regenerate to a temp file and compare bytes with the committed WAV",
)
a = ap.parse_args()

if not shutil.which("ffmpeg"):
    raise SystemExit("[!] ffmpeg is not on PATH. Dot-source tools/env.ps1 first (AGENTS.md, Commands).")

if a.check:
    if not WAV.is_file():
        raise SystemExit(f"[!] {WAV.relative_to(PROJECT)} is not here to compare against.")
    with tempfile.TemporaryDirectory() as d:
        tmp = Path(d) / "standin-bed.wav"
        subprocess.run(build_cmd(tmp), cwd=PROJECT, check=True)
        want, got = sha(WAV), sha(tmp)
    if want == got:
        print(f"identical  {WAV.relative_to(PROJECT)}  sha256 {want[:16]}…")
    else:
        print(f"differs    committed {want[:16]}…  regenerated {got[:16]}…")
        raise SystemExit(1)
else:
    WAV.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(build_cmd(WAV), cwd=PROJECT, check=True)
    print(f"wrote  {WAV.relative_to(PROJECT)}  {WAV.stat().st_size} bytes  sha256 {sha(WAV)[:16]}…")
