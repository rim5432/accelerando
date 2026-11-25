# ACCELERANDO — reverse-engineering notes v3

Source: Bilibili, X-vision, `BV1xSa76yE1C`, 480×852 / 30 fps / 91.301 s / 2739 frames.
Method: 1 fps frame extraction, per-frame RapidOCR, red-channel tracking, frame differencing,
zoom comparison of the closing curve, and a persistence-based bed/SFX split of the mix.

> The picture times quoted below follow the sampled clock and run late. Read
> [`open-questions.md`](open-questions.md) before relying on a boundary.

**Core reading (v3).** This is not a montage of history clips. It is a node-by-node
demonstration of acceleration, laid on a curve that is the film's actual coordinate system.
That curve decides three things at once: where each node sits, how long each segment lasts,
and in which direction the camera leaves the segment. It is hidden for the first 80 seconds and
reveals itself for the last six.

Mapping: x covers 1950→2026 (76 years), y is capability. The steeper the curve, the less real
time fits into the same screen height, so:

- flat region (1950–2012): a decade fits in a few hundred pixels, segments run 2.5–3 s;
- rising region (2012–2025): 4 years, 1 year, months compress into the same width;
- near-vertical region (2026): a sliver of screen height holds 19 days, which is why 2026.09
  gets 13.5 s. **The film is not slowing down at the end; the unit of time collapsed from
  years to days.**

Transitions are therefore not scene changes but advances along the curve tangent: lateral
drift where flat, upward rush where steep, longest speed streaks where vertical.

---

## 1. Node by node

Every segment has the same anatomy: one device carries a verb — it visualises the sentence —
and the copy only names it.

| time | year | node | copy | device / verb | what it argues |
|---|---|---|---|---|---|
| 0–2.5 | 2026 | World | — | low-res voxel archipelago, striated cross-section | give the endpoint first: a world that was generated |
| 2.5–4.5 | 195x | Rewind | — | beam flies backwards, stars streak | drag the camera from 2026 back to the origin |
| 4.5–7.5 | 1958 | Perceptron | A neural network that learns from its own mistakes | neuron fan unfolds from the beam tip | learning is a drawable structure, not a concept |
| 8.0–10.5 | 1997 | Deep Blue | A computer beats the world chess champion for the first time | chessboard raised into a tilted plane | the machine wins at our own game |
| 11.0–13.0 | 2012 | AlexNet | Neural networks learn to see — the deep learning era begins | floating class labels (tabby, Egyptian cat) | "seeing" lands as "it starts naming things" |
| 13.5–16.5 | 2016 | AlphaGo | Beats Lee Sedol 4:1; move 37 stuns the Go world | board + camera roll, the grid tips with the lens | move 37 is the rulebook flipping; roll replaces commentary |
| 17.5–19.5 | 2017 | Transformer | The attention architecture — the common foundation of today's models | wireframe dome viewed almost edge-on, paper title low in frame | "foundation" as literally load-bearing |
| 20.0–21.8 | 2020 | GPT-3 | 175 billion parameters: bigger models stronger abilities | vertical slab racks, stacked | scale becomes physical; parameters become height |
| 22.0–25.5 | 2022.11 | ChatGPT | Anyone can talk to AI; 100M users in two months | a real chat panel in the void, "Can machines think?" typed inside | the interface itself is the news, plus one question beat |
| 26.0–30.0 | 2023.08 | Compute Race | Tens of thousands of GPUs wired into one supercomputer | ring of racks around a dust core, 60° down-angle | one machine becomes one field |
| 31.0–34.5 | 2024.10 | AlphaFold | AI predicts protein structures; Nobel Prize in Chemistry | blue tube ribbon, self-lit | the artifact is the proof |
| 35.0–40.5 | 2025.01 | Reasoning | Thinks before answering and catches its own errors | branching tree, nodes light up, "Wait." mid-branch | the shape of search plus backtrack, performed once |
| 41.5–47.5 | 2025.07 | IMO Gold | AI reaches gold-medal level at the International Math Olympiad | pure 2D linework (circles, chords, A–F) | the one return to paper: this is the math itself |
| 48.0–54.5 | 2026.02→04 | Self-Building | New models help debug their own training and deployment | polyhedron resolves into spheres; model names scroll | subject and object swap |
| 55.0–57.5 | 2026.06 | One Prompt | One prompt generates a playable block world | "Build me a Minecraft" typed at centre | cause compressed to a single line |
| 58.0–65.0 | 2026.06 | World, bright | same copy, HUD now on bright sky | white flash → daylight terrain, lake, shoreline | the flash is the act of generation; only over-exposed frame |
| 65.5–79.0 | 2026.09 | Navier–Stokes | One of the Millennium Problems: AI delivers a proof pending peer review | equation → point cloud → bright orb; model names; date ticks .08→.27; Lean / proof complete | doubt performed as a countdown |
| 79.5–83.0 | 2026.09.27 | Credit | Frames rendered in real time by code written by Claude Opus 5.5 — by YZ | beam reduced to a dot, frame locked | self-reference: the film renders itself |
| 83.5–89.5 | — | Axis recall | 1950 / 1970 / 1990 / 2010 / 2026 | the curve reveals, node markers on it, camera pulls back | 76 years compressed into one object |
| 90.0–91.3 | 2026 | Loop | — | the archipelago returns at SC 01's angle | the curve's end is the start |

Thirteen historical/future nodes, plus credit, axis recall and loop. 1950 exists only as the
axis origin, not as a segment.

---

## 2. Four decisions that make the expression work

1. **Device before copy.** All nineteen segments can be read with sound off and at 480P
   resolution, because the shape carries the meaning and the copy only labels it. This is the
   part most worth copying.
2. **Scale rises with the years**: point (neuron fan) → plane (board, linework) → volume
   (slabs, dome) → field (GPU ring) → world (voxel terrain). Late segments are never given a
   smaller object than early ones.
3. **One doubt slot per act.** SC 09 asks whether machines can think; SC 17 keeps "pending
   peer review" in the loudest moment. These two lines are the only places the film argues
   instead of asserts.
4. **The future is made credible by two cheap devices**: invented model names give it
   characters (Opus 4.6, GPT-5.3-Codex, GPT-6 Astra, Gemini 3.8 Flash), and the ticking date
   gives it the present tense.

---

## 3. Shot language

- **HUD is locked in screen space.** Year at y≈12 %, title y≈19 %, subtitle y≈24 %, all
  centred, letter-spaced, never transformed for 19 segments. The one-take illusion lives here:
  the anchor does not move, the world does.
- **Devices are procedural dioramas**, each with roll (±3° class), pitch and slow dolly, plus
  foreground/midground/background parallax.
- **The red beam is the time pointer and the cut substitute.** It sits low in frame, points at
  the current device, re-aims or recoils between segments. Its horizontal drift between
  segments is 40–120 px on a 480-wide base.
- **Only three transition verbs exist**: advance along the curve (streaks), white flash
  (58 s), black dip (79.5 s). No dissolves, no wipes.
- **Brightness is rhythm**: voxel world 104–207, history 4–50, ending 3–7. Dark = thinking,
  white = generation.

## 4. Beats

- Segment lengths 2–4.5 s in the middle, 6–13.5 s in the future section; the long ones are
  explained by the collapsed time unit, not by a slower edit.
- Inside a segment: ignite 0.3–0.6 s → device unfolds/flows 1.5–2 s → copy decodes
  character by character 0.6–1 s (40–60 ms per glyph) → hold 0.5–1 s.
- The year is an odometer, not a fade: 2026 → 195x → 1958, 201 → 2023.08, etc. Digit rolling
  carries "time is moving".
- Except the credit segment, no frame is static (frame-diff mean 0.02–0.18, never zero).

## 5. Sound

- One continuous bed, no gaps until 90.7 s; the only silence is the last half second.
- Bed is bass-led: low band −17.9 dB vs mid −25.6 dB average.
- Loud transients cluster exactly on segment boundaries and typed-character beats:
  12.1, 14.3, 16.5, 20.3, 24.1/24.7/25.2, 37.2/38.3, 46.5, 55.2, 59–64.5, 69.4–74.3.
- Tempo estimate 55 BPM as measured (half-time reading of ~110).
- Detail and caveats: `04_audio/README.md`.

---

## 6. Rebuild deltas

1. Durations come from the curve slope, never typed. Typed durations produce the "it gets
   slower at the end" defect.
2. Small copy on dark needs more contrast: raise subtitle to 60 % grey with 0.02 em outline;
   at 480P the current subtitle is nearly unreadable.
3. The axis-recall segment (6 s) is too thin — add 4–6 device micro-flashes along the curve
   so recall reads as a survey, not an empty shot.
4. SC 14's two halves (2026.02 and 2026.04) are nearly identical wireframe objects; merge them
   or give the second one a different form.

## Evidence index

- `../03_motion/motion.csv` — per-second red-beam centroid, frame diff, brightness.
- `../03_motion/end-curve_zoom.png` — 3× crop, node markers along the curve.
- `../02_ocr/ocr_text.csv` — exact copy with per-second timestamps.
- `../05_sheets/` — six labelled contact sheets plus a gap-filler sheet.
- `../07_timeline/axis.md`, `../07_timeline/tracks.md` — mapping and layer split.
- `../06_script/script.md`, `../06_script/shots.csv` — shot script and machine-readable table.
