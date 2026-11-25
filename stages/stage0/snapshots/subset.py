"""Stage 0's font pipeline: reproducibly cut a source face down to a stand-in glyph set and
ship it as a WOFF2.

  python stages/stage0/snapshots/subset.py --source <url-or-file> --text-file <glyphs.txt> --out <file.woff2>
  python stages/stage0/snapshots/subset.py --source <url-or-file> --text <glyph text>    --out <file.woff2>

--source     upstream URL or local path to the full source face (TTF/OTF). A URL is downloaded to a
             per-basename cache in the system temp dir; a local path is read as-is. Pin the URL to
             a commit/tag so the same source bytes come back on a rebuild.
--text-file  UTF-8 file holding the exact glyph set to keep; line breaks are formatting, not
             glyphs, and are stripped. Prefer it over --text: it survives shell quoting and
             passes CJK and punctuation through untouched.
--text       the same glyph set as a literal string; use only for a short ASCII set.
--out        destination WOFF2; parent folders are created.

The subset is made with fontTools' subsetter (the engine behind pyftsubset); brotli is the
compression backend the WOFF2 flavour requires. Re-running the same command against the same
source and text reproduces the file byte-for-byte.

What the options drop, and why:
  flavor=woff2       WOFF2 brotli-compresses the outline tables. It is the web format browsers
                     load for @font-face, and it lands well under the raw TTF/OTF size over the
                     wire; brotli is a hard dependency of the compression step.
  layout features off  the GSUB/GPOS lookups (ligatures, contextual alternates, kerning, cursive
                     forms) are pruned. A stand-in title sets plain glyphs; these features are dead
                     weight once the subset runs to a dozen or a hundred glyphs, and kerning on a
                     display stand-in is not worth their bytes.
  glyph names off    the `post` table's glyph names are stripped. Browsers resolve glyphs through
                     the cmap, not the names, so the names are unused at render time.
"""
import argparse
import io
import os
import shutil
import sys
import tempfile
import urllib.request
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont


def proxies():
    """Proxy map for the download. Environment vars win; on Windows fall back to the IE/system
    proxy the registry holds, because urllib skips the registry when any env proxy key is set."""
    found = {}
    if sys.platform == "win32":
        import winreg

        try:
            key = winreg.OpenKey(winreg.HKEY_CURRENT_USER,
                                  r"Software\Microsoft\Windows\CurrentVersion\Internet Settings")
            enabled, _ = winreg.QueryValueEx(key, "ProxyEnable")
            if enabled:
                server, _ = winreg.QueryValueEx(key, "ProxyServer")
                if "=" in server:  # scheme-separated list: http=host:port;https=host:port
                    for part in server.split(";"):
                        scheme, _, host = part.partition("=")
                        found[scheme.strip()] = f"http://{host.strip()}"
                else:
                    found["http"] = found["https"] = f"http://{server}"
        except OSError:
            pass
    for scheme in ("http", "https"):
        var = os.environ.get(f"{scheme}_PROXY") or os.environ.get(f"{scheme}_proxy")
        if var:
            found[scheme] = var
    return found

ap = argparse.ArgumentParser()
ap.add_argument("--source", required=True, help="upstream URL or local path to the full face")
ap.add_argument("--text", help="exact glyph set to keep, as a literal string")
ap.add_argument("--text-file", help="UTF-8 file holding the exact glyph set; line breaks are stripped")
ap.add_argument("--out", required=True, help="destination .woff2 path")
a = ap.parse_args()

if bool(a.text) == bool(a.text_file):
    raise SystemExit("give exactly one of --text and --text-file")
if a.text_file:
    # Line breaks separate the set's lines; they are not glyphs and must not enter the subset.
    glyph_text = Path(a.text_file).read_text(encoding="utf-8").replace("\r", "").replace("\n", "")
else:
    glyph_text = a.text

source = a.source
if source.startswith(("http://", "https://")):
    cache = Path(tempfile.gettempdir()) / "accelerando-font-src" / Path(source).name
    cache.parent.mkdir(parents=True, exist_ok=True)
    if not cache.exists():
        opener = urllib.request.build_opener(urllib.request.ProxyHandler(proxies()))
        with opener.open(source, timeout=120) as resp, open(cache, "wb") as f:
            shutil.copyfileobj(resp, f)
    source = cache

src_path = Path(source)
if not src_path.exists():
    raise SystemExit(f"source face not found: {source}")

# recalcTimestamp=False keeps the source head.modified: otherwise every save restamps to now and
# the WOFF2 bytes differ run to run, which breaks byte-for-byte reproducibility.
font = TTFont(src_path, recalcTimestamp=False)
source_cmap = font.getBestCmap()
missing = sorted({ch for ch in glyph_text if ord(ch) not in source_cmap})
if missing:
    print(f"[!] {len(missing)} requested codepoints are absent from the source: "
          + " ".join(f"{ch} (U+{ord(ch):04X})" for ch in missing))

options = subset.Options()
options.flavor = "woff2"          # brotli-compressed web font; see module docstring
options.layout_features = []      # prune GSUB/GPOS lookups: plain stand-in glyphs, no kerning/ligatures
options.glyph_names = False       # strip post names; the cmap is what the browser reads
options.notdef_outline = True
options.recalc_bounds = True
options.recalc_timestamp = False
options.drop_tables += ["DSIG"]    # the digital signature does not survive a subset and adds nothing

subsetter = subset.Subsetter(options=options)
subsetter.populate(text=glyph_text)
subsetter.subset(font)

out = Path(a.out)
out.parent.mkdir(parents=True, exist_ok=True)
font.flavor = "woff2"
font.save(out)

# Decompressed size: strip the WOFF2 wrapper and save the plain TTF/OTF back to memory.
packed = TTFont(out)
packed.flavor = None
raw = io.BytesIO()
packed.save(raw)

name = packed["name"]
print(f"family:        {name.getDebugName(1)} {name.getDebugName(2)}")
print(f"source:        {src_path.name}  {src_path.stat().st_size:,} bytes")
project = Path(__file__).resolve().parents[2]
rel = out.relative_to(project) if out.is_relative_to(project) else out
print(f"out:           {rel.as_posix()}")
print(f"subset woff2:  {out.stat().st_size:,} bytes")
print(f"decompressed:  {raw.tell():,} bytes (plain TTF/OTF, wrapper removed)")
print(f"glyphs:        {len(packed.getGlyphOrder())}")
print(f"codepoints:    {len({ord(ch) for ch in glyph_text})} requested, {len(missing)} absent")
