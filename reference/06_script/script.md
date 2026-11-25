# ACCELERANDO — shot script (v1, reverse-engineered)

Reverse-engineered screenplay for the reference film. Times are quoted to the half second at
30 fps; `1 s = 30 frames`. They were read from one-frame-per-second samples and run late — see
`../08_notes/open-questions.md` before relying on a boundary. All copy is the English rendering of
the on-screen text — the original Chinese strings survive only as OCR output in
`../02_ocr/ocr_text.csv`.

## Format

- 9:16 vertical, 480×852 capture (master would be 1080×1920), 30 fps, 2739 frames, 91.301 s.
- One continuous camera: no cuts. Segment changes are **beam re-aim**, **white flash**, or
  **black dip** only.
- Fixed HUD, locked to screen space for all 19 segments: year at y≈12 %, title at y≈19 %,
  subtitle at y≈24 % (both centred).
- Sound: one continuous music bed (no gaps except the final 0.5 s), effects landing on
  segment changes. Tempo estimate 55 BPM (half-time reading; musically ~110).

## Logline

Seventy-six years of AI, compressed onto one exponential curve. The camera rides the curve;
each key node is a procedural object the beam ignites. It ends by proving itself: the film was
rendered by code written by the model it just described.

---

### SC 01 · 0.0–2.5 · WORLD

- CAM: slow dolly-in over a voxel archipelago, low internal resolution upscaled — the pixel
  grid is visible.
- ACTION: coastline, cliffs, tree blocks, a vertical striated cross-section under the island.
- HUD: `2026` only. No title, no subtitle.
- SOUND: bed fades in on a low pedal; one soft transient.
- TRANS: beam wakes at the bottom of frame and reverses.

### SC 02 · 2.5–4.5 · REWIND

- CAM: the beam flies backwards, star points stretch into radial streaks.
- ACTION: the world falls away; the year odometer rolls down from 2026 to 195x.
- HUD: year digits rolling, flickering.
- SOUND: reversed whoosh (peak 3.0 s).
- TRANS: beam re-aims, fires forward.

### SC 03 · 4.5–7.5 · PERCEPTRON (1958)

- HUD: `1958` · `Perceptron` · "A neural network that learns from its own mistakes".
- ACTION: a fan of neuron rings unfolds from the beam tip; dashed signal paths run outward.
- CAM: arc around the fan, slight roll.
- SOUND: electric crackle on ignition.
- TRANS: push.

### SC 04 · 8.0–10.5 · DEEP BLUE (1997)

- HUD: `1997` · `Deep Blue` · "A computer beats the world chess champion for the first time".
- ACTION: a chessboard presented as a tilted plane in space; pieces at rest; star stream
  behind it.
- CAM: glide over the board, perspective strongly compressed.
- SOUND: one board-settle transient under the bed.
- TRANS: push.

### SC 05 · 11.0–13.0 · ALEXNET (2012)

- HUD: `2012` · `AlexNet` · "Neural networks learn to see — the deep learning era begins".
- ACTION: classification labels float out of the frame: `tabby cat`, `Egyptian cat`.
- CAM: drift right, labels parallax at different depths.
- SOUND: transient 12.1.
- TRANS: push.

### SC 06 · 13.5–16.5 · ALPHAGO (2016)

- HUD: `2016` · `AlphaGo` · "Beats Lee Sedol 4:1; move 37 stuns the Go world".
- ACTION: 19×19 board, stones in place; the board itself rotates under the camera.
- CAM: dolly 1.35×, roll ≈ −6°, so the grid visibly tips.
- SOUND: transients 14.3, 16.5.
- TRANS: beam passes through.

### SC 07 · 17.5–19.5 · TRANSFORMER (2017)

- HUD: `2017` · `Transformer` · "The attention architecture — the common foundation of
  today's models".
- ACTION: a wireframe dome seen almost edge-on; the paper title `Attention Is All You Need`
  drifts low in frame.
- CAM: near-horizontal view, the dome reads as a load-bearing shell.
- SOUND: low hum, no effect.
- TRANS: push.

### SC 08 · 20.0–21.8 · GPT-3 (2020)

- HUD: `2020` · `GPT-3` · "175 billion parameters: bigger models, stronger abilities".
- ACTION: slabs stacked vertically behind the beam, each slab a rack; height = scale.
- CAM: slow rise along the stack.
- SOUND: transient 20.3.
- TRANS: panel pushes in.

### SC 09 · 22.0–25.5 · CHATGPT (2022.11)

- HUD: `2022.11` · `ChatGPT` · "Anyone can talk to AI; 100M users in two months".
- ACTION: a real chat panel floats in the void. Inside it: `Can machines think?` then the
  reply, typed out — "That depends on how we define 'think'." Caret blinking.
- CAM: hold, minimal drift; the panel is the subject.
- SOUND: keyboard transients 24.1, 24.7, 25.2.
- TRANS: push.

### SC 10 · 26.0–30.0 · COMPUTE RACE (2023.08)

- HUD: `2023.08` · `Compute Race` · "Tens of thousands of GPUs wired into one supercomputer".
- ACTION: a ring of rack segments surrounds a glowing core of dust; seen from above.
- CAM: 60° down-angle, slow orbit; the ring reads as a machine that became a field.
- SOUND: bed only, wide.
- TRANS: orbit continues.

### SC 11 · 31.0–34.5 · ALPHAFOLD (2024.10)

- HUD: `2024.10` · `AlphaFold` · "AI predicts protein structures; Nobel Prize in Chemistry".
- ACTION: a blue tube ribbon spirals through the dark, self-lit; the structure is the message.
- CAM: tracks the ribbon's helix.
- SOUND: bed only.
- TRANS: ribbon extends.

### SC 12 · 35.0–40.5 · REASONING (2025.01)

- HUD: `2025.01` · `Reasoning` · "Thinks before answering, and catches its own errors".
- ACTION: a branching search tree grows upward; nodes light one by one; `Wait.` appears mid-
  branch, then the branch re-routes.
- CAM: rises with the growth.
- SOUND: transients 37.2, 38.3 (node ticks).
- TRANS: push.

### SC 13 · 41.5–47.5 · IMO GOLD (2025.07)

- HUD: `2025.07` · `IMO Gold` · "AI reaches gold-medal level at the International Math
  Olympiad".
- ACTION: pure 2D line geometry — circles, chords, labelled points A–F. No 3D object.
- CAM: static, only a 1.04× imperceptible push.
- SOUND: transient 46.5 (last stroke).
- TRANS: line-work grows out of frame.

### SC 14 · 48.0–54.5 · SELF-BUILDING (2026.02 → 2026.04)

- HUD: year runs `2026.02` → `2026.03` → `2026.04` · `Self-Building` · "New models help
  debug their own training and deployment".
- ACTION: a wireframe polyhedron resolves into a sphere, then a second sphere; model names
  tick past on the right: `Claude Opus 4.6`, `GPT-5.3-Codex`, `Gemini 3.1 Pro`.
- CAM: orbit, dolly 1.2×.
- SOUND: bed, sparse ticks.
- TRANS: push.

### SC 15 · 55.0–57.5 · ONE PROMPT (2026.06)

- HUD: `2026.06` · `One Prompt, One World` · "One prompt generates a playable block world".
- ACTION: a prompt is typed at centre of frame: `Build me a Minecraft`.
- CAM: static, then a 1.1× push on the last character.
- SOUND: transient 55.2 (enter).
- TRANS: WHITE FLASH — the only over-exposed frame in the film.

### SC 16 · 58.0–65.0 · WORLD, BRIGHT (2026.06)

- HUD: same as SC 15, but the HUD now sits on bright sky and loses contrast.
- ACTION: full voxel terrain in daylight — hills, lake, shoreline, block trees. Camera skims
  the surface, low and fast.
- CAM: low glide, roll near 0, speed streaks at entry only.
- SOUND: brightest bed section; transients 59.0, 60.1, 61.2, 63.4, 64.5.
- TRANS: hard black dip.

### SC 17 · 65.5–79.0 · NAVIER–STOKES (2026.09)

- HUD: `2026.09` · `Navier–Stokes` · "One of the Millennium Problems: AI delivers a proof,
  pending peer review".
- ACTION: the equation floats left of the beam; then a point cloud condenses into a bright
  orb; right side lists `GPT-6 Astra`, `Gemini 3.8 Flash`; the date ticks `.08 → .12 → .15 →
  .19 → .22 → .25 → .27`; `Lean` and `Proof complete` appear last.
- NOTE: this is the longest segment (13.5 s) because the curve is near vertical here — the
  time unit has collapsed from years to days.
- CAM: almost no motion; the only movement is the cloud condensing and the date counter.
- SOUND: bed, dense ticks 69.4, 72.1, 73.2, 74.3.
- TRANS: black dip.

### SC 18 · 79.5–83.0 · CREDIT (2026.09.27)

- HUD: `2026.09.27` · no title · "Frames rendered in real time by code written by Claude
  Opus 5.5 — by YZ".
- ACTION: the beam is now a single red dot; everything else is black and still.
- CAM: locked.
- SOUND: bed decays; the only near-silence in the film arrives at 90.7 s.
- TRANS: pull-back.

### SC 19 · 83.5–89.5 · AXIS RECALL

- HUD: no year. Axis labels at bottom: `1950 1970 1990 2010 2026`.
- ACTION: the exponential curve reveals itself, near-vertical at the top; node markers sit
  along it; a subject travels up the curve; camera pulls back to show the whole 76 years.
- CAM: continuous pull-back, from curve interior to full view.
- SOUND: bed swells then thins.
- TRANS: dissolve into the world.

### SC 20 · 90.0–91.3 · LOOP

- HUD: none.
- ACTION: the voxel archipelago returns at the same angle as SC 01. The curve's end is the
  start.
- SOUND: final 0.5 s fades to silence (90.7–91.2).
- TRANS: end.

---

## Continuity notes for the rebuild

1. The beam's screen x drifts 40–120 px between segments (480-wide base) — it never exits
   frame. That drift is the whole "one-take" illusion: re-aiming, not cutting.
2. Year text is an odometer, not a fade. Every segment starts by rolling the digits from the
   previous year to the new one.
3. Scale of objects grows monotonically: single point → plane → volume → field → world.
   Never give a late segment a smaller object than an earlier one.
4. Keep exactly one "question" beat (SC 09) and one "doubt" beat (SC 17). They are the only
   places where the film argues instead of asserts.
