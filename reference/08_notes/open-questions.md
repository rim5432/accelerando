# Open questions — living list

What is not yet settled about the reference film. The reverse-engineering lead keeps this list
([that seat's handbook](../../agents/seats/reverse-engineering.md); its method is
[the reference guide](../../agents/guides/reference.md)): add an item when a claim fails its
evidence, and remove it once the evidence settles it. Times below are on the capture's own clock —
seconds from the first frame — never the `sec` column (see "Clocks and coordinates" in
[`../README.md`](../README.md)).

## 1. Picture tables and prose run late — `sec` is not seconds

- **What.** `01_frames/1fps/` was cut at one frame per second, so `NNN.jpg` carries a sequence
  number N, not a time. Frame N is capture frame `30 × (N − 1) + 14`, about half a second *before*
  N. `02_ocr/ocr_text.csv`, `02_ocr/ocr.json` and `03_motion/motion.csv` are keyed by that N. The
  segment windows in `../07_timeline/nodes.csv` and `../06_script/shots.csv`, the scene windows in
  `../06_script/script.md`, the time column in `RE-notes.md` and the frame-diff bullets in
  `../07_timeline/axis.md` were all read as if N were seconds.
- **Evidence.** Every sampled frame was matched against the capture
  (`../09_scripts/frame_timebase.py`). All of them agree, with one frame of play where the picture
  is almost still. Spot checks agree: on the exact-time sheets the Perceptron HUD is already up at
  4 s and Deep Blue at 7 s, where `nodes.csv` places those boundaries later; the year already reads
  `2022` while the GPT-3 title is still on screen; the credit text is up before the 79th second
  ends.
- **Why it matters.** Every boundary the build reads is late — by about half a second, and by more
  than a second at some of them. Picture evidence and sound evidence are on different clocks, so
  "the transient lands on the cut" cannot even be checked until both use one.
- **What would settle it.** Re-cut each boundary from exact-time stills, or from the transient list
  in `../04_audio/events.json`, which is already on the true clock; then rewrite the windows on that
  clock. Re-cut the frame set with explicit timestamps, so that N is a true second.

## 2. Boundaries are known only to the sample

One frame per second cannot place a boundary more closely than the sample spacing. The windows in
`nodes.csv` leave short gaps between consecutive segments, and the HUD rows show those gaps are a
real state — title cleared, year rolling, and by the stills the object in transit — not slack. What
is missing is their length and their internal order. **Settle it** with dense stills across each
boundary, and record a boundary as an interval (first change to settled) rather than one number.

## 3. Prose claims the tables do not support

Re-read the rows each one cites before reusing it; then correct the prose or narrow the claim.

- *No still frame outside the credit.* The smallest frame differences in `../03_motion/motion.csv`
  fall at the start of the Navier–Stokes segment and at the end of the axis recall. The credit's are
  larger.
- *The history section is dark.* The Go-board samples are nearly as bright as the daylight opening,
  because the board is a lit object filling the frame.
- *Copy decodes after the object unfolds.* The title is mid-decode in the same sample that first
  shows the object (AlphaGo, Self-Building), and on the 30 s sheet (AlphaFold). The beats overlap.
- *The title of the prompt segment.* It appears in three wordings across the files. The original
  string is in `../02_ocr/ocr_text.csv` and reads closer to "One sentence, one world".

## 4. HUD behaviour at the edges

The settled anchors of the three HUD fields hold across the film, but the opening does not follow
them: the year sits lower through the opening world and the rewind, then takes its settled position
at the first node. Elsewhere the year begins rolling toward the next date while the current title
is still on screen; the title then clears, and the new one decodes. Neither behaviour is in
`../06_script/script.md`. Unknown: whether the year is attached to something in the world during the
rewind, and the timing of clear, roll and decode. **Settle it** with dense stills over the opening
and across two or three later boundaries.

## 5. Not measured yet

No palette sampling. No typography metrics beyond OCR box corners. No per-object geometry or
line-weight notes. No durations for the white flash and the black dip. No fitted parameters for the
axis curve. The colour values quoted in `../07_timeline/tracks.md` have no measurement file behind
them. **Settle it** by adding a measurement script to `../09_scripts/` and its output next to the
data it measures.

## 6. Capture limits

The capture is a reduced-resolution, no-login download (`../00_source/source.md`): adequate for
structure and timing, approximate for colour and fine type. A higher-resolution capture would
narrow several of the items above at once.
