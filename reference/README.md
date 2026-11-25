# reference/ — video reverse-engineering archive

Everything measured, extracted or written about the reference film lives here. This folder is
evidence and specification; the composition code consumes `07_timeline/` only.

```
reference/
  00_source/    capture + probe + provenance    original.mp4, probe.json, source.md
  01_frames/    frame extraction                 1fps/ (001..091.jpg; 1 fps = 30 frames)
  02_ocr/       per-frame text                   ocr.json (boxes, scores), ocr_text.csv (sec,line,text)
  03_motion/    numeric motion analysis          motion.csv (beam centroid, frame diff, brightness)
                                                 end-curve_zoom.png (3x crop of the closing curve)
  04_audio/     mix, stems, measurements         mix.wav, stems/bed.wav, stems/transient.wav,
                                                 audio_profile.csv, events.json, README.md
  05_sheets/    labelled contact sheets          g1..g6 (3x2 grids), gx (gap filler: 2/3/4/17/30/56s)
  06_script/    shot script                       script.md (scene by scene), shots.csv (machine-readable)
  07_timeline/  the only facts the build reads    nodes.csv (20 rows: t0,t1,device,verb,claim),
                                                 axis.md (exponential mapping), tracks.md (layer split)
  08_notes/     written analysis                 RE-notes.md (axis, nodes, shots, beats, sound, deltas)
  09_scripts/   reproducible extraction          extract_frames.sh, ocr_frames.py, motion_track.py,
                                                 contact_sheet.py, audio_split.py
  10_verify/    frame-accurate diff vs original  (empty until the first render exists)
```

## Reading order

1. `00_source/source.md` — what was captured, and its limits (480P, no login).
2. `05_sheets/` — look at the film in seven sheets before trusting any number.
3. `06_script/script.md` — the shot script; `shots.csv` if you want it parsed.
4. `07_timeline/axis.md` + `nodes.csv` + `tracks.md` — mapping, nodes, and layer split.
5. `08_notes/RE-notes.md` — the argument, the shot grammar, the beats, what to change.
6. `02_ocr/ocr_text.csv` — exact copy, one row per sample (see Conventions for the clock).
7. `03_motion/motion.csv` — evidence for transitions and the brightness curve.
8. `04_audio/README.md` — bed/SFX split, its measurements and its failure modes.

## Conventions

- Clocks. Audio tables (`04_audio/*.csv`, `events.json`) and the contact sheets keep seconds from
  the first frame. The frame set does not: `01_frames/1fps/NNN.jpg` carries a sequence number N,
  and frame N is capture frame `30 × (N − 1) + 14` — about half a second *before* N. Every table
  keyed by `sec` (`02_ocr/`, `03_motion/`) uses that N. Confirmed with
  `09_scripts/frame_timebase.py`; re-run it if the frames are ever re-cut.
- Prose and timeline tables (`06_script/`, `07_timeline/`, `08_notes/RE-notes.md`) quote picture
  times that were read from `sec` as if it were seconds, so they run late. Read
  `08_notes/open-questions.md` before trusting a boundary.
- `motion.csv`: `red_x/red_y/red_px` = red beam centroid in a 480-wide frame, `-1` = beam not
  detected that second; `frame_diff` = mean abs difference vs the previous second (0–1);
  `gray_mean/top/mid` = brightness (0–255) of frame and its top/middle thirds.
- `nodes.csv`: keep `verb` and `claim` together — device names alone lose the argument.
- Language: all authored docs are English. The film's on-screen copy is English here as a
  translation; the original Chinese strings survive only as raw OCR in `02_ocr/ocr.json`.
- `10_verify/` will hold `diff/<sec>.png` overlays (render vs original at the same timecode).
  Tolerance ±2 px on composition centroid only; typography and brightness are checked
  separately.

## Large binaries

`00_source/original.mp4` and `01_frames/1fps/` are gitignored: the capture is third-party
licensed footage and both are regenerable (`09_scripts/extract_frames.sh` against the local
capture, or a fresh capture per `00_source/source.md`). Everything carrying analysis value is
committed.

## Do not

- Do not re-time by hand. Durations come from `07_timeline/axis.md` (curve slope).
- Do not treat the 480P capture as colour reference for final grading. It is structurally
  accurate, chromatically approximate.
- Do not treat `stems/bed.wav` as a clean BGM master; it is a persistence-filter estimate from
  a 50 kbps AAC source.
