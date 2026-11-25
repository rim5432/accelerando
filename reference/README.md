# reference/ — the reference film

Everything known about the film this project rebuilds lives here: the capture, what was measured
from it, how it has been read, and the timeline facts a build consumes. It is evidence and
specification; a build starts from `07_timeline/` and goes wherever the task needs. Nothing in it
ships — the capture is third-party footage and the soundtrack belongs to its author
(`00_source/source.md`).

This folder is the material of the **reference track**
([what that means](../agents/README.md#two-tracks)). Here for a build task? Start with *the model*
below and the sheets, and read the clock notes before taking a time from any other table.

This file is the live map. If a link in `../agents/` goes stale, start here.

## The film, in one paragraph

A short vertical film about the history of AI, rendered in real time by code and staged as one
continuous camera move. The camera rides an exponential curve: each node on it is a small
procedural object that a red beam ignites, a fixed three-field HUD names it, and the curve's slope
decides how long the moment lasts. The curve stays hidden until the end, when it is revealed as the
coordinate system the whole film used. The reading behind this paragraph is
[`08_notes/RE-notes.md`](08_notes/RE-notes.md).

## Where things live

Numbered in the order the evidence was derived, and sorted into tiers by who reads them.

| Tier | Folder | The question it answers | Start with |
|---|---|---|---|
| Evidence | [`00_source/`](00_source/source.md) | What was captured, and what are its limits? | `source.md`; `probe.json` for the format |
| Evidence | [`01_frames/`](01_frames/) | What did the film look like, second by second? | `1fps/NNN.jpg` — see the clock note below |
| Evidence | [`02_ocr/`](02_ocr/ocr_text.csv) | What text was on screen, and where? | `ocr_text.csv`; `ocr.json` for raw boxes |
| Evidence | [`03_motion/`](03_motion/motion.csv) | Where did the picture change, and how bright was it? | `motion.csv`; `end-curve_zoom.png` |
| Evidence | [`04_audio/`](04_audio/README.md) | What does it sound like, and when do events land? | `README.md`, then `events.json` |
| Evidence | [`05_sheets/`](05_sheets/) | The whole film at a glance | `g1.jpg` to `g6.jpg`; `gx.jpg` fills the gaps |
| Model | [`06_script/`](06_script/script.md) | What happens, scene by scene? | `script.md`; `shots.csv` as a table |
| Model | [`07_timeline/`](07_timeline/axis.md) | What are the facts a build reads? | `axis.md`, `nodes.csv`, `tracks.md` |
| Model | [`08_notes/`](08_notes/RE-notes.md) | What does it mean, and what is still uncertain? | `RE-notes.md`, then `open-questions.md` |
| Method | [`09_scripts/`](09_scripts/) | How was each artifact made? | the script behind the file in doubt |
| Ours | [`10_verify/`](10_verify/) | How close is a rebuild to the original? | `diff/<sec>.png` overlays, our render against the original |

- **Evidence** is the reference track's working material: what was captured, and what was measured
  from it.
- **The model** is what that track concluded, and it is where a build starts.
- **Method** is how each artifact was made — the instrument's manual.
- `10_verify/` is not the reference's at all. It holds our output, kept here so that each pair of
  frames stays together.

## How much to trust each kind of source

From strongest to weakest:

1. **Exact-time stills.** The contact sheets, each tile labelled in seconds. When prose and a sheet
   disagree, the sheet wins.
2. **Measured tables.** OCR, motion, audio. Exact, but only as good as their instrument — read the
   clock and resolution notes first.
3. **The original strings** in the OCR tables. The English copy in the script and the timeline is
   a translation of them.
4. **Prose readings.** The script, the notes, the timeline tables: a model of the film written from
   the sources above. Useful, and revisable.

## Clocks and coordinates

- **Audio tables** (`04_audio/*.csv`, `events.json`): `t` is seconds from the first frame.
- **Contact sheets**: every tile is labelled in seconds from the first frame.
- **The frame set and every table keyed by `sec`** (`02_ocr/`, `03_motion/`): `sec` is the sequence
  number N of `NNN.jpg`, not seconds. Frame N is capture frame `30 × (N − 1) + 14` — about half a
  second *before* N. Confirmed with `09_scripts/frame_timebase.py`; re-run it if the frames are
  ever re-cut.
- **Prose and timeline tables** (`06_script/`, `07_timeline/`, `08_notes/RE-notes.md`) quote picture
  times that were read from `sec` as if it were seconds, so they run late. Read
  [`08_notes/open-questions.md`](08_notes/open-questions.md) before trusting a boundary.
- **Pixels** are capture pixels (frame size in `00_source/probe.json`). OCR `x` and `y` are the
  top-left corner of the detected box, not a baseline. The platform watermark sits in the top strip
  of every frame and is not part of the film.
- **`motion.csv` columns**: `red_x`, `red_y`, `red_px` are the red beam's centroid and pixel count;
  `-1` means no beam detected in that sample. `frame_diff` is the mean absolute difference from the
  previous sample (0–1). `gray_mean`, `gray_top`, `gray_mid` are brightness (0–255) of the frame and
  of its top and middle thirds.
- **`nodes.csv`**: keep `verb` and `claim` together; device names alone lose the argument.
- **`10_verify/` tolerance**: ±2 px on the composition centroid only; typography and brightness are
  checked separately.

## Reading paths

- *The argument and the craft* — `08_notes/RE-notes.md`, then `06_script/script.md`.
- *One moment in the film* — its tile in `05_sheets/`, its samples in `01_frames/1fps/`, its rows
  in `02_ocr/ocr_text.csv` and `03_motion/motion.csv`.
- *A boundary or an event* — `04_audio/events.json` for the true clock, then exact-time stills.
- *A measurement you doubt* — the script in `09_scripts/` that produced it.
- *By task* — the guides in [`../agents/guides/`](../agents/guides/README.md) carry the reading
  paths, one for each kind of task on each track.

## Language

All authored documents here are English. The film's on-screen copy is English in the script and the
timeline only as a translation; the original strings survive as raw OCR in `02_ocr/`.

## Do not

- Do not ship anything from this folder: not a frame, not a stem. The original's wording and credit
  belong to its author — see [`../agents/seats/hud-and-copy.md`](../agents/seats/hud-and-copy.md).
- Do not re-time by hand. Durations follow the curve (`07_timeline/axis.md`).
- Do not treat the reduced-resolution capture as a colour reference. It is structurally accurate,
  chromatically approximate.
- Do not treat `04_audio/stems/bed.wav` as a clean music master; it is a persistence-filter estimate
  (`04_audio/README.md`).

## Large binaries

`00_source/original.mp4` and `01_frames/1fps/` are gitignored: the capture is third-party licensed
footage and both are regenerable (`09_scripts/extract_frames.sh` against the local capture, or a
fresh capture per `00_source/source.md`). Everything carrying analysis value is committed.
