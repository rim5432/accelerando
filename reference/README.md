# reference/ — the reference film

Everything known about the film this project rebuilds lives here: the capture, what was measured
from it, how it has been read, and the timeline facts a build consumes. It is evidence and
specification; a build starts from `07_timeline/` and goes wherever the task needs. Nothing in it
ships — the capture is third-party footage, and the soundtrack is neither ours nor, most plausibly,
its uploader's ([`04_audio/README.md`](04_audio/README.md)).

This folder is the material of the **reference track**
([what that means](../agents/README.md#two-tracks)). Here for a build task? Start with *the model*
below, and read the clock notes before taking a time from any other table.

This file is the live map. If a link in `../agents/` goes stale, start here.

## The film, in one paragraph

A 91-second vertical film in one take. A fixed three-line HUD — a date, a title, a subtitle —
holds still while a procedural scene moves under it: one small machine per milestone of AI, in a
star field. A thin beam with a glowing red head travels from one to the next and draws each one
into being. The date is an odometer that holds for an event and walks through a range for a
process. At the end the camera pulls back and turns, the beam opens from a line into the steep
end of an exponential curve, and the film loops into its first frame. The reading is
[`08_notes/RE-notes.md`](08_notes/RE-notes.md).

## Where things live

Numbered in the order the evidence was derived, and sorted into tiers by who reads them.

| Tier | Folder | The question it answers | Start with |
|---|---|---|---|
| Evidence | [`00_source/`](00_source/source.md) | What was captured, and what are its limits? | `source.md`; `probe.json` for the format |
| Evidence | [`01_frames/`](01_frames/) | What did the film look like? | exact-frame strips from `09_scripts/stills.py`; the 1 fps set only for OCR |
| Evidence | [`02_ocr/`](02_ocr/ocr_text.csv) | What text was on screen? | `ocr_text.csv` for the original strings; `type_match.csv` for the type |
| Evidence | [`03_motion/`](03_motion/) | What does each frame measure? | `hud.csv` for the date and the HUD, `frames.csv` for light, change and the beam, `camera.csv` for camera motion, `stars.csv` for the star drift between scenes and across the loop's seam, `head_runs.csv` for where the beam's head parks and how it moves |
| Evidence | [`04_audio/`](04_audio/README.md) | What does it sound like, and where is the pulse? | `beat.json` for the grid, `onsets.csv` for the onsets, `sync.csv` for which picture events sit on it |
| Evidence | [`05_sheets/`](05_sheets/) | The whole film at a glance | `g1.jpg` to `g6.jpg`; `gx.jpg` fills the gaps; `ride.jpg` for the three changes read in `camera.md` §3 |
| Model | [`06_script/`](06_script/script.md) | What happens, scene by scene? | `script.md`; `shots.csv` as a table |
| Model | [`07_timeline/`](07_timeline/tracks.md) | What are the facts a build reads? | `tracks.md` for all tracks side by side, `axis.md` for the clock, `rhythm.md` for sync, `nodes.csv` |
| Model | [`08_notes/`](08_notes/RE-notes.md) | How does it work, and what is still uncertain? | `RE-notes.md`, then `camera.md`, `effects.md`, `tech-stack.md`, `open-questions.md` |
| Model | [`11_aesthetics/`](11_aesthetics/README.md) | Who made it, who was it made for, and was what was arranged what was felt? | its `README.md`, the two dossiers, then [`correspondence.md`](11_aesthetics/correspondence.md) |
| Method | [`09_scripts/`](09_scripts/) | How was each artifact made? | [What made each artifact](#what-made-each-artifact) |
| Ours | [`10_verify/`](10_verify/) | How close is a rebuild to the original? | `diff/<sec>.png` overlays, our render against the original |
| Ours | [`nodes/`](nodes/README.md) | What did we make of each slot — set, camera, correspondence, numbers? | `nodes/README.md`; one folder per slot with `space.md`, `camera.md`, `evidence.md`, `numbers.csv` |
| Ours | [`grammar/`](grammar/README.md) | What does every node's set and camera obey? | `grammar/README.md`, then `space.md` and `camera.md` |

- **Evidence** is the reference track's working material: what was captured, and what was measured
  from it.
- **The model** is what that track concluded, and it is where a build starts.
- **Method** is how each artifact was made — the instrument's manual.
- `10_verify/` is not the reference's at all. It holds our output, kept here so that each pair of
  frames stays together.
- `nodes/` is ours too: one folder per slot, keyed to the reference's own node index. It keeps
  the set (`space.md`), the camera (`camera.md`), the measured correspondence (`evidence.md`) and
  the numbers (`numbers.csv`) beside the raw frame and the measured row they answer to; the
  expression stays in the stage's one `aesthetic.md`. It is a reading, never evidence of the
  original's intent; the reference's own pages remain the stronger source wherever they disagree.
- `grammar/` is the film-wide layer those node folders apply: the seven set families and eight
  moves, the rig and the scale bound. It moved out of stage 1's design folder; stage 1's plan and
  `choices.md` still admit it, and no reproduction stage re-decides it.

## How much to trust each kind of source

From strongest to weakest:

1. **Exact-frame stills.** The contact sheets and any strip from `09_scripts/stills.py`, each tile
   labelled with its frame and time. When prose and a still disagree, the still wins.
2. **Measured tables.** The per-frame tables of `03_motion/` and the audio tables of `04_audio/`.
   Exact, but only as good as their instrument — read what each column is in "Clocks and
   coordinates", and the limits at the top of the script that made it.
3. **The original strings** in the OCR table. The English copy in the script and the timeline is a
   rendering of them.
4. **Prose readings.** The script, the notes, the timeline tables: a model of the film written from
   the sources above. Useful, and revisable.

**Statements and reception** ([`11_aesthetics/`](11_aesthetics/README.md)) are another kind of
source, about the people around the film rather than its content. The author's title, a viewer's
comment and the platform's counters are quoted with the date they were left; they are exact about who
said what. A viewer's reading of a scene is one viewer's, and a portrait of an audience is a reading.

## Clocks and coordinates

- **The capture clock.** `f` is the capture frame and `t = f / 30` is seconds from the first frame.
  Everything measured per frame is on it — `03_motion/frames.csv`, `hud.csv` and `camera.csv`
  (whose rows start at f = 1) — and so are `stars.csv`, `head_runs.csv` and `04_audio/sync.csv`,
  and every time quoted under `06_script/`, `07_timeline/` and
  `08_notes/`. Quote a time to a tenth of a second on this clock, and nothing else.
- **Audio tables** (`onsets.csv`, `beat.json`, `audio_profile.csv`): seconds from the first frame.
  An onset is placed to about ±10 ms.
- **The 1 fps frame set and its OCR** (`01_frames/1fps/`, `02_ocr/ocr_text.csv`) are kept only for
  the original strings. There `sec` is the sequence number N of `NNN.jpg`, and frame N is capture
  frame `30 × (N − 1) + 14`, about half a second *before* N. `04_audio/events.json` is the same
  kind of leftover, a 0.1 s estimate made before the grid existed: read `beat.json` for the pulse.
- **Pixels** are capture pixels (frame size in `00_source/probe.json`). OCR `x` and `y` are the
  top-left corner of the detected box, not a baseline. The platform watermark sits in the top strip
  of every frame and is not part of the film.
- **`frames.csv`**: `flash` is the share of pixels above 235 and `black` the share of world pixels
  below 10; `diff` is the mean luma change from the frame before (0–1); `tip_x`, `tip_y` is the
  beam's glowing red head; `obj_n` and `obj_x0..obj_y1` are the device's bright pixels once stars
  are removed.
- **`hud.csv`**: `year` is the string the odometer shows while all its digits are legible, and `?`
  while a reel is turning or the world behind it is too bright; `title_ink` and `sub_ink` are the
  bright pixels of those two lines. Read its runs, not single frames: a blurred frame can print a
  wrong string for a frame or two (`2022.12` at 20.83–20.87 s, before `2022.11` lands), the 1950
  stop (3.1–3.5 s) is never read and stands on stills only, and in the daylight world the year is
  legible only to 60.7 s.
- **`camera.csv`**: `dx`, `dy` is where the content at the frame's centre moved, in pixels per
  frame; `zoom` is the scale minus one per frame; a row whose `inliers` is below 0.5 is noise.
- **`stars.csv`** (`09_scripts/star_drift.py`): per window, the median shift of the star dots
  between consecutive frames, in capture pixels per frame — positive is content moving right or
  down — beside the band of the ordinary luma change. Its seam rows compare the last frames with
  the first.
- **`head_runs.csv`** (`09_scripts/beam_head.py`): each stretch of the beam's head, split into
  parked runs and moves, with the head's position, a move's distance and speed, and the content's
  motion beside it. It has rows for 33 of the 56 stretches the head is tracked in: the 23 shortest
  (39 frames in all) are left out, so a count of stretches comes from `frames.csv`.
- **`sync.csv`**: one row per picture event, with `t_picture`, the nearest pulse, and the offset in
  ms and in pulses. `offset_ms` is picture minus pulse: positive is after the pulse.
- **`nodes.csv`**: keep `verb` and `claim` together; device names alone lose the argument.
- **A danmaku's time** (`11_aesthetics/audience/danmaku.csv`) is the player's position when it was
  sent: seconds of the upload, which begin with the capture's first frame. Read it to a tenth of a
  second, beside the capture clock, never to a frame.
- **`10_verify/` tolerance**: ±2 px on the composition centroid only; typography and brightness are
  checked separately.

## What made each artifact

Commands are typed from the repository root; where a script works from another folder, that is
said. `<mp4>` is `reference/00_source/original.mp4`, and ffmpeg must be on the path first.
Every script's limits are at its top.

| Artifact | Made by | Command, or what is missing |
|---|---|---|
| `00_source/original.mp4` | BBDown | not a script: `00_source/source.md` |
| `00_source/probe.json` | ffprobe | on the capture |
| `01_frames/1fps/` | `09_scripts/extract_frames.sh` | from `reference/`: `bash 09_scripts/extract_frames.sh 00_source/original.mp4` |
| `02_ocr/ocr.json` | `09_scripts/ocr_frames.py` | from `reference/`: `python 09_scripts/ocr_frames.py` (needs `rapidocr_onnxruntime`) |
| `02_ocr/ocr_text.csv` | — | `ocr.json` flattened to one row per box; that step was not kept |
| `02_ocr/type_match.csv`, `type_match.png` | `09_scripts/font_match.py` | `python -I reference/09_scripts/font_match.py <mp4> reference/02_ocr`. The table is the evidence; the picture is one column, 17,686 px tall |
| `03_motion/frames.csv` | `09_scripts/frame_metrics.py` | `python -I reference/09_scripts/frame_metrics.py <mp4> reference/03_motion/frames.csv` |
| `03_motion/hud.csv` | `09_scripts/hud_track.py` | `python -I reference/09_scripts/hud_track.py <mp4> reference/03_motion` |
| `03_motion/camera.csv` | `09_scripts/camera_motion.py` | `python -I reference/09_scripts/camera_motion.py <mp4> reference/03_motion/camera.csv` |
| `03_motion/stars.csv` | `09_scripts/star_drift.py` | `python -I reference/09_scripts/star_drift.py <mp4> reference/03_motion/stars.csv` |
| `03_motion/head_runs.csv` | `09_scripts/beam_head.py`, reading the two tables above it | `python -I reference/09_scripts/beam_head.py reference/03_motion/head_runs.csv` |
| `03_motion/end-curve_zoom.png` | — | an unlabelled ×3 crop of the curve's foot, from the first pass: its frame was not recorded |
| `04_audio/mix.wav`, `stems/`, `audio_profile.csv`, `events.json` | `09_scripts/audio_split.py` | from `reference/04_audio/`: `python ../09_scripts/audio_split.py ../00_source/original.mp4 .` |
| `04_audio/beat.json`, `onsets.csv`, `pulse.png` | `09_scripts/audio_grid.py` | `python -I reference/09_scripts/audio_grid.py <mp4> reference/04_audio` |
| `04_audio/sync.csv` | — | read off `hud.csv`, `frames.csv` and stills against the grid in `beat.json`; the pass's script was not kept. Its `year_land` and `year_tick` rows are the first legible frame of `hud.csv`, exactly; its other HUD rows are within three frames of what the tables show |
| `05_sheets/g1.jpg` to `g6.jpg`, `gx.jpg` | `09_scripts/contact_sheet.py` | `python reference/09_scripts/contact_sheet.py <mp4> <t> <t> ...`: three tiles to a row, labelled in seconds. It writes `contact_sheet.jpg` into the working folder and leaves its tiles in `/tmp` |
| `05_sheets/ride.jpg` | `09_scripts/stills.py` | `python -I reference/09_scripts/stills.py <mp4> reference/05_sheets/ride.jpg --list <frames> --cols 6 --scale 0.5`: 18 stills across three changes — 6.3–7.3, 24.4–25.5, 82.3–87.0 — each tile labelled with its frame and time |
| `06_script/shots.csv`, `07_timeline/nodes.csv` | written from the script | no script |
| `11_aesthetics/audience/page.csv`, `page.json`, `danmaku.csv`, `comments.csv` | `09_scripts/reception.py` | `. ./tools/env.sh`, then `python -I reference/09_scripts/reception.py reference/11_aesthetics/audience`. No login: every danmaku, and only the three most-approved comment threads and the three newest comments (19 of 108 on 2026-11-26). Each run adds a row to `page.csv`; the other files are of the last run |
| `11_aesthetics/*.md`, `11_aesthetics/imagery/stills.csv` | `09_scripts/stills.py` | `python -I reference/09_scripts/stills.py reference/00_source/original.mp4 work/aesthetics-sheet.jpg --list reference/11_aesthetics/imagery/stills.frames --cols 4 --scale 0.22`: 22 stills, one per node, at the time in `stills.csv`; the scene readings are in `imagery/readings.md`. The prose also rests on the script and the tables above; its three readers are constructed |
| `10_verify/` | ours | its `diff/<sec>.png` overlays are gitignored: a pair of frames holds one of the original's |

To read a frame's own time, `python -I reference/09_scripts/frame_timebase.py <mp4>
reference/01_frames/1fps` prints the capture frame behind each `NNN.jpg`.

## Reading paths

- *The argument and the craft* — `08_notes/RE-notes.md`, then `06_script/script.md`.
- *Who made it, who it was made for, and what was felt* — `11_aesthetics/README.md`, its two
  dossiers (`author/context.md`, `audience/context.md`), then `11_aesthetics/correspondence.md`.
- *All tracks of one scene* — its rows in `07_timeline/tracks.md`, then the file of the track in
  question.
- *One track across the film* — `08_notes/camera.md`, `08_notes/effects.md`,
  `07_timeline/rhythm.md` or `08_notes/tech-stack.md`.
- *One moment in the film* — a strip from `09_scripts/stills.py` at the frames in question; its rows
  in `03_motion/frames.csv` and `hud.csv`.
- *A boundary or an event* — `04_audio/sync.csv` for the moment of each step and its pulse,
  `03_motion/hud.csv` for the HUD, then exact-frame stills.
- *A measurement you doubt* — the script in `09_scripts/` that produced it.
- *By task* — the guides in [`../agents/guides/`](../agents/guides/README.md) carry the reading
  paths, one for each kind of task on each track.

## Language

All authored documents here are English. The film's on-screen copy is English in the script and the
timeline only as a rendering; the original strings survive in `02_ocr/`.

## Do not

- Do not ship anything from this folder: not a frame, not a stem. The original's wording and credit
  belong to its author — see [`../agents/seats/hud-and-copy.md`](../agents/seats/hud-and-copy.md).
- Do not re-time by hand. Follow the clock in `07_timeline/axis.md`.
- Do not treat the reduced-resolution capture as a colour reference. It is structurally accurate,
  chromatically approximate.
- Do not treat `04_audio/stems/bed.wav` as a clean music master; it is a persistence-filter estimate
  (`04_audio/README.md`).
- Do not read a time out of `01_frames/1fps/`, `02_ocr/` or `04_audio/events.json` as if it were on
  the capture clock.

## Large binaries

`00_source/original.mp4` and `01_frames/1fps/` are gitignored: the capture is third-party licensed
footage and both are regenerable (`09_scripts/extract_frames.sh` against the local capture, or a
fresh capture per `00_source/source.md`). Everything carrying analysis value is committed.
