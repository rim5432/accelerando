# Open questions — living list

What is not yet settled about the reference film. The reverse-engineering lead keeps this list
([that seat's handbook](../../agents/seats/reverse-engineering.md); its method is
[the reference guide](../../agents/guides/reference.md)): add an item when a claim fails its
evidence, and remove it once the evidence settles it. Times are on the capture's own clock —
seconds from the first frame — never the `sec` column (see "Clocks and coordinates" in
[`../README.md`](../README.md)).

The first pass of this list is closed. Every table is now on the capture clock, every boundary is
measured to a frame ([`../04_audio/sync.csv`](../04_audio/sync.csv)), the HUD's behaviour at the
edges is recorded in [`../07_timeline/axis.md`](../07_timeline/axis.md), and the flash and the loop
are measured. What remains is below.

## 1. The curve and the pulses

- **What.** Whether the curve decides where each scene sits, why a scene lasts the pulses it does
  (6, 6, 4, 8, 4, 4, 7, 9, 8, 12, 12, 14, 18, 27: no rule found), and whether the camera leaves a
  scene along its tangent. The curve itself has no fitted parameters, and nothing measures where
  the camera is on it during a scene.
- **Why it matters.** The spine of our film says the curve is the clock. For the original that is
  not established: what is measured is the odometer's holds and walks, and that every arrival falls
  on a pulse of the music.
- **What would settle it.** Fitting the axis from the reveal (82.8–88.3 s) and placing the node
  markers on it, then testing the scene windows against the fit.

## 2. What the capture cannot decide about motion

([`../08_notes/camera.md`](../08_notes/camera.md))

- Whether the camera or the device moves in the lifts, and in GPT-3's column (18.7–20.6 s): the
  star dots are still, the column has parallax.
- The roll rate on the empty sky at 61.0–62.5 s.
- What the white disc that sweeps to the left edge at 61 s is: sun, moon or orb.
- Whether the island falls or the camera drops away at 2.0–2.2 s; what the slab that passes at
  2.6 s is; and what the small blue-white glow at the foot of the beam is, 56.0–57.0 s.

**Settle it** with a 1080p capture, where the stars and the parallax are resolved.

## 3. Type and colour

- **Weights and tracking.** The title's weight (≈ 510–570) and the subtitle's (≈ 330–350) are
  measured to ±50, and the weight, italic and paper-title matches come from scratch scripts that
  are not in `../09_scripts/`. Only the family matches are archived: `font_match.py` and its
  `02_ocr/type_match.csv`, which do not separate weights.
- **Two serifs.** The paper title (17.9–18.1 s) and "Claude Opus 5.5" on the beam (82.0 s) are of
  the Times class; which face cannot be told.
- **The palette.** A few values are sampled in
  [`../08_notes/tech-stack.md`](../08_notes/tech-stack.md) — the voxel tops and sides, the sky —
  and no file measures the palette as a whole.

**Settle it** with a sampling script in `../09_scripts/` and its output beside the frames, on a
1080p capture. Until then a colour or a weight of ours is a decision, never an error.

## 4. Strings that cannot be read

([`../06_script/script.md`](../06_script/script.md), *What the capture cannot decide*)

- The third Self-Building label.
- Two labels stacked on the beam near 79.0–80.0 s, and a small label right of the beam from about
  75.0 s.
- The first word of the monospace line under "Proof complete": "Lean" or "Lemma".

**Settle it** with a 1080p capture. They are the original's strings and ours will be our own, so
this matters to the reading only.

## 5. How it was made

([`../08_notes/tech-stack.md`](../08_notes/tech-stack.md))

- The library: of the Three.js class, by its look; nothing on screen names one.
- A DOM card or a texture for the chat panel; instanced boxes or a merged mesh for the terrain;
  canvas or SVG for the beam overlay.
- The machine: a Linux font set, most plausibly; Menlo and PingFang SC were not tested here.
- Whether the film was stepped frame by frame or recorded in one run.

**Settle it** with the author's post or the source. Two leads on linux.do could not be opened from
this machine (topics 2958403 and 3157969).

## 6. The rhythm's limits

([`../07_timeline/rhythm.md`](../07_timeline/rhythm.md))

- The mix is a 50 kbps AAC, so a quiet tick may be missing from `onsets.csv`.
- The bar line is inferred from a 4-pulse grouping; it is not certain.
- Whether the picture followed the music or both followed one clock.

**Settle it** with a better audio source, if one exists.

## 7. Small drawings

- The stroke-by-stroke order of the IMO figure after its second circle, and the two white squares
  at 44.4 and 44.8 s: a drawing cursor, perhaps.
- Whether the 1950 stop is a node or only a pause: it has a year and no title or device.

## 8. Effects

([`../08_notes/effects.md`](../08_notes/effects.md))

- Whether the island's underside — the vertical streaks under the disc at 1.9 s, 55.9–57.4 s and
  89.5–90.3 s — is geometry or a long trail. The capture cannot decide.
- What the faint rows of equal dots in the void are — at 3.0 s and 9.8–10.1 s, and beading the
  radial streaks at 6.6–7.1 s: the far stars' path samples, or dotted guide lines in the world.
  The capture cannot decide, and they are too faint to build on purpose.

## 9. Capture limits

The capture is a reduced-resolution, no-login download (`../00_source/source.md`): adequate for
structure and timing, approximate for colour and fine type. A higher-resolution capture would
narrow § 2 to § 4 and § 7 to § 8 at once.
