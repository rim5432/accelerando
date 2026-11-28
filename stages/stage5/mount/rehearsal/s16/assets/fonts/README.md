# Fonts

## The film's face

`film-latin.woff2` is the face the HUD sets (stage 2 · T4.1): IBM Plex Sans Regular, a grotesque
whose figures are lining and whose digits are tabular by construction — each is 600 units of the
1,000-unit em — so the year changes in place without jittering (`frame.md` · Type).
`python stages/stage2/tools/make_face.py --check` holds the file, its glyph list and its licence to
what the script writes.

| File | Family | Licence | Full face | Subset (WOFF2) | Glyphs |
|---|---|---|---|---|---|
| `film-latin.woff2` | IBM Plex Sans Regular | SIL OFL 1.1 (`OFL-IBMPlexSans.txt`) | 200,500 B | 6,616 B | 98 |

- **Upstream (pinned tag):**
  https://raw.githubusercontent.com/IBM/plex/v6.4.0/IBM-Plex-Sans/fonts/complete/ttf/IBMPlexSans-Regular.ttf
- **Glyph set** (`film-latin.glyphs.txt`): printable ASCII U+0020–U+007E plus `–` U+2013 and `→`
  U+2192 — every character the node table's date, title, subtitle and credit lines hold. No CJK,
  and the HUD names no fallback family: a glyph outside the set has no face to reach.
- **Features kept:** `ccmp`, `locl`, `liga`, `kern`. The face carries no `tnum` or `lnum`: it needs
  none, and the script fails if the cut's ten digits differ in width.

## Stand-in fonts

Two subset faces stage 0 cut to prove the pipeline — a face added under `assets/`, declared by an
in-file `@font-face`, loaded before the first frame — at the smallest glyph set the stand-in copy
needs. The film no longer sets the Latin one; its probes still do.

| File | Family | Licence | Full face | Subset (WOFF2) | Decompressed | Glyphs |
|---|---|---|---|---|---|---|
| `standin-latin.woff2` | Noto Sans Regular | SIL OFL 1.1 (`OFL-NotoSans.txt`) | 393,200 B (384.0 KiB) | 5,780 B (5.64 KiB) | 11,188 B (10.93 KiB) | 106 |
| `standin-cjk.woff2` | Noto Sans CJK SC Regular | SIL OFL 1.1 (`OFL-NotoSansCJKsc.txt`) | 16,437,364 B (15.68 MiB) | 7,072 B (6.91 KiB) | 10,000 B (9.77 KiB) | 72 |

Glyphs = glyphs in the subset file (`.notdef` included); cmap codepoints are 105 and 71
respectively. The full source faces are **not** shipped: their sizes above are recorded from the
file the subset was drawn from.

## standin-latin.woff2

- **Family:** Noto Sans, Regular (upright, no italic cut).
- **Upstream (pinned commit):**
  https://raw.githubusercontent.com/notofonts/noto-fonts/ffebf8c1ee449e544955a7e813c54f9b73848eac/unhinted/ttf/NotoSans/NotoSans-Regular.ttf
- **Source repo:** https://github.com/notofonts/noto-fonts/tree/ffebf8c1ee449e544955a7e813c54f9b73848eac/unhinted/ttf/NotoSans
- **Licence:** SIL Open Font License 1.1 — `OFL-NotoSans.txt`.
- **Source face:** 3,748 glyphs, 2,840 cmap codepoints; 393,200 bytes.
- **Subset:** 5,780 bytes WOFF2; 11,188 bytes decompressed; 106 glyphs (105 cmap codepoints).
- **Glyph set** (also in `standin-latin.glyphs.txt`): printable ASCII U+0020–U+007E, plus the
  title punctuation `° · – — ‘ ’ “ ” • …`. No CJK.

  ```
   !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\]^_`abcdefghijklmnopqrstuvwxyz{|}~
  °·–—‘’“”•…
  ```

## standin-cjk.woff2

- **Family:** Noto Sans CJK SC, Regular (the scale the real Chinese face will be drawn from; the
  full region OTF is ~10–20 MB).
- **Upstream (pinned commit):**
  https://raw.githubusercontent.com/notofonts/noto-cjk/f8d157532fbfaeda587e826d4cd5b21a49186f7c/Sans/OTF/SimplifiedChinese/NotoSansCJKsc-Regular.otf
- **Source repo:** https://github.com/notofonts/noto-cjk/tree/f8d157532fbfaeda587e826d4cd5b21a49186f7c/Sans/OTF/SimplifiedChinese
- **Licence:** SIL Open Font License 1.1 — `OFL-NotoSansCJKsc.txt` (© 2014–2021 Adobe Systems
  Incorporated; © 2014–2021 Google LLC).
- **Source face:** 65,535 glyphs, 44,810 cmap codepoints; 16,437,364 bytes (15.68 MiB).
- **Subset:** 7,072 bytes WOFF2; 10,000 bytes decompressed; 72 glyphs (71 cmap codepoints).
- **Glyph set** (also in `standin-cjk.glyphs.txt`): the stand-in line `光沿着时间的曲线生长`,
  digits `0123456789`, the space and ASCII punctuation, and the Chinese punctuation
  `，。、：；？！“”‘’（）《》—…·`. It carries no Latin letters; Latin runs fall back to the Latin
  face.

  ```
  光沿着时间的曲线生长
  0123456789
   !"#$%&'()*+,-./:;<=>?@[\]^_`{|}~
  ，。、：；？！“”‘’（）《》—…·
  ```

## Regenerate

The subset is built by `stages/stage0/snapshots/subset.py` (fontTools subsetter + brotli). Run
from the project root; the source URL is downloaded to a temp cache on first use.

```powershell
python stages/stage0/snapshots/subset.py --source https://raw.githubusercontent.com/notofonts/noto-fonts/ffebf8c1ee449e544955a7e813c54f9b73848eac/unhinted/ttf/NotoSans/NotoSans-Regular.ttf --text-file assets/fonts/standin-latin.glyphs.txt --out assets/fonts/standin-latin.woff2

python stages/stage0/snapshots/subset.py --source https://raw.githubusercontent.com/notofonts/noto-cjk/f8d157532fbfaeda587e826d4cd5b21a49186f7c/Sans/OTF/SimplifiedChinese/NotoSansCJKsc-Regular.otf --text-file assets/fonts/standin-cjk.glyphs.txt --out assets/fonts/standin-cjk.woff2
```

Tool versions this was built with: Python 3.13.18, fonttools 4.69.1, brotli 1.2.1.

## What the subset drops, and why

- **WOFF2 flavour** — brotli-compressed web font; the format browsers load for `@font-face`,
  roughly a third smaller than the raw TTF/OTF over the wire.
- **Layout features (GSUB/GPOS)** — ligatures, contextual alternates, kerning and cursive forms
  are pruned. A stand-in title sets plain glyphs; these features are dead weight at this glyph
  count, and kerning on a display stand-in is not worth their bytes.
- **Glyph names** — the `post` table names are stripped; the browser resolves glyphs through the
  cmap, not the names.
- **DSIG** — the digital signature cannot survive a subset and adds nothing.

A browser-based load timing is taken later by the stage's cost lane; the numbers here are byte
sizes and glyph counts only.
