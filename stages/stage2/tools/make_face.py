"""The film's face: IBM Plex Sans Regular, cut to the glyphs the HUD can show and kept with the
features its digits need. It needs fontTools and brotli — the Python on PATH has both — and a download
goes through the environment's proxy (`. ./tools/env.sh`).

    python stages/stage2/tools/make_face.py            write assets/fonts/film-latin.woff2 and its glyph list
    python stages/stage2/tools/make_face.py --check    write nothing; exit 1 if a file differs from what would be written

The glyph set is every character the table's HUD can show — each node's date, dateTo, title, sub and
lines — plus printable ASCII, so a claim may change without the face being cut again. Its figures are
lining and its digits tabular by construction, every one as wide as the next: no feature carries them,
so none needs keeping, and the cut is checked for that (frame.md · Type).
"""

from __future__ import annotations

import argparse
import io
import json
import sys
import tempfile
import urllib.request
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
TABLE = ROOT / "tools" / "clock" / "timing.json"
FONTS = ROOT / "assets" / "fonts"
OUT, GLYPHS, LICENCE = FONTS / "film-latin.woff2", FONTS / "film-latin.glyphs.txt", FONTS / "OFL-IBMPlexSans.txt"
SOURCE = "https://raw.githubusercontent.com/IBM/plex/v6.4.0/IBM-Plex-Sans/fonts/complete/ttf/IBMPlexSans-Regular.ttf"
FEATURES = ["ccmp", "locl", "liga", "kern"]


def fetch(url: str) -> bytes:
    """A file from the web, kept once per name in the temp dir so a rebuild reads the same bytes."""
    path = Path(tempfile.gettempdir()) / url.rsplit("/", 1)[-1]
    if not path.exists():
        try:
            path.write_bytes(urllib.request.urlopen(url, timeout=60).read())
        except OSError as error:
            raise SystemExit(f"{url} could not be fetched ({error}); set the environment first: . ./tools/env.sh")
    return path.read_bytes()


def glyph_set(table: dict) -> str:
    chars = set(range(0x20, 0x7F))
    for node in table["nodes"]:
        for key in ("date", "dateTo", "title", "sub"):
            chars.update(map(ord, node[key] or ""))
        chars.update(map(ord, "".join(node["lines"] or [])))
    extra = "".join(chr(c) for c in sorted(chars) if c >= 0x7F)
    return "".join(chr(c) for c in sorted(chars) if c < 0x7F) + "\n" + (extra + "\n" if extra else "")


def cut(source: bytes, text: str) -> bytes:
    options = subset.Options()
    options.layout_features = FEATURES
    options.hinting = False
    options.notdef_outline = True
    font = subset.load_font(io.BytesIO(source), options)
    subsetter = subset.Subsetter(options)
    subsetter.populate(text=text)
    subsetter.subset(font)
    out = io.BytesIO()
    font.flavor = "woff2"
    font.save(out)
    return out.getvalue()


def read_face(data: bytes, text: str) -> dict:
    """What the cut must hold: every glyph, and digits of one width — lining, by their names."""
    font = TTFont(io.BytesIO(data))
    cmap = font.getBestCmap()
    missing = sorted({c for c in text if c.strip()} - set(map(chr, cmap)))
    digits = [cmap[ord(d)] for d in "0123456789"]
    facts = {
        "missing": missing,
        "digits": digits,
        "tabular widths": sorted({font["hmtx"][g][0] for g in digits}),
        "glyphs": font["maxp"].numGlyphs,
        "upem": font["head"].unitsPerEm,
        "x-height": font["OS/2"].sxHeight,
        "cap height": font["OS/2"].sCapHeight,
        "ascender": font["hhea"].ascent,
        "descender": font["hhea"].descent,
    }
    assert not missing, f"the cut lacks {missing}"
    assert len(facts["tabular widths"]) == 1, f"the digits have {len(facts['tabular widths'])} widths: {facts['tabular widths']}"
    assert digits == "zero one two three four five six seven eight nine".split(), digits
    return facts


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--check", action="store_true", help="write nothing; exit 1 if a file differs from what would be written")
    args = ap.parse_args()
    table = json.loads(TABLE.read_text(encoding="utf-8"))
    text = glyph_set(table)
    data = cut(fetch(SOURCE), "".join(text.split()))
    licence = fetch(SOURCE.rsplit("/", 1)[0] + "/license.txt")
    written = {OUT: data, GLYPHS: text.encode("utf-8"), LICENCE: licence}
    facts = read_face(data, "".join(text.split()))
    if args.check:
        stale = [p.name for p, content in written.items() if not p.exists() or p.read_bytes() != content]
        print(f"{'ok' if not stale else 'FAIL'}: the face, its glyph list and its licence {'are' if not stale else 'are not'} what the script writes{': ' + ', '.join(stale) if stale else ''}")
        sys.exit(1 if stale else 0)
    for path, content in written.items():
        path.write_bytes(content)
    print(f"wrote {OUT.relative_to(ROOT).as_posix()}: {len(data):,} bytes; {len(set(text) - set(chr(10)))} characters, "
          f"{sum(c >= chr(0x7F) for c in set(text))} beyond ASCII")
    print(f"  {facts['glyphs']} glyphs, {facts['upem']} units to the em, x-height {facts['x-height']}, cap height {facts['cap height']}, "
          f"ascender {facts['ascender']}, descender {facts['descender']}; lining digits, each {facts['tabular widths'][0]} wide")


if __name__ == "__main__":
    main()
