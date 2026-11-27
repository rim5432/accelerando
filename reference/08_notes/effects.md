# Effects and post — what is done to the image, and what each thing is for

Track: effects and post. Question: which effects does the reference film use, how are they most
plausibly made, and what is each one for. Times are seconds from the first frame (capture clock,
`t = f / 30`). Pixel sizes are capture pixels on a 480-wide frame: multiply by 2.25 for 1080.
Evidence is tagged *still* (read on exact-time strips), *measured* (from a table or a pixel probe)
or *inferred*. Read with `tech-stack.md` (what the program was made of) and `camera.md`.

## 1. Overview

1. There is no film-style post stack. No grain, no vignette, no chromatic aberration, no letterbox,
   no whole-frame bloom. The look is built element by element (*measured*, section 2).
2. One rule makes most of the motion: **a shutter of about 0.4 of a frame**. Every moving thing is
   drawn from where it was 0.43 frame earlier to where it is now.
3. That is why stars become rain, the pen's head becomes a comet, a leaving board becomes a smear
   and the pen's ink becomes a dashed line. One constant explains all four (*measured*).
4. Almost nothing persists from frame to frame. There is no afterimage buffer for the world: a
   pixel the head has just left is black one frame later (*measured*). Only ink stays; the beam's
   own fan closes over about 0.1 s.
5. Glow is a halo on a few emissive things, the red head above all. The HUD is a crisp layer above
   a soft world, with no more than a 2-3 px softness of its own.
6. Depth of field is real and is the scene-change accent: a device arrives out of focus and pulls
   in; it leaves by melting out of focus or being smeared.
7. The star field is the film's speedometer: dots when still, parallel rain when travelling
   sideways (to 12.2 s) or upward (from 15.5 s), radial streaks when diving forward.
8. The HUD behaves like a terminal: odometer reels for the date, one glyph landing per frame for
   the title, plain opacity fades.
9. Two exposure events stand in for cuts: the island going white (63.27-63.60) and the orb's
   two-frame white (73.30-73.37).
10. The last frame steps into the first like any other frame, with no HUD at either end.

## 2. The post stack: present and absent

| Check | Result | Evidence |
|---|---|---|
| Black level | mean 1.6 of the darkest pixels; no grain (temporal std 0.29 in a still hold) | *measured* |
| Vignette | none: a white frame reads 246 centre, 222-243 in the corners | *measured* |
| Chromatic aberration | none: R, G and B edges of a lit square coincide within 1 px | *measured* |
| Afterimage | none for the head: luma 89 at its position in one frame, 0.9 in the next | *measured* |
| HUD scrim | none: the sky behind the HUD dims by nothing (at 62.0 s, over the sky from 58.0 to 63.2 s); the HUD washes out in the flash | *measured* |
| Grain, letterbox, scanlines, glitch | none seen on any strip | *still* |

## 3. Catalogue

"Made" is always *inferred* unless marked. Times are on the capture clock.

| # | Effect and look | Used (s) | Most plausible making | Cheap parameters | Job |
|---|---|---|---|---|---|
| E1 | **Shutter smear.** A moving thing is stretched along its own path: points into bars, the head into a capsule, a leaving board into a streaked ghost, the falling island into a green blur | All travel; exits 9.70-9.77, 24.27-24.60, 64.50-64.67; dives 13.63-13.90, 90.20-90.40 | Each thing is drawn from its position a fixed time earlier to its position now. No state carries over | Shutter 0.43 of a frame: a star stepping 33 px draws a 14 px bar, 61 px a 26.5 px bar (*measured*, 15.67 and 15.83) | Speed you can see; hides that there are no cuts |
| E2 | **Star rain.** Soft white dots, 2-10 px, a few large and blurry, that turn into short parallel bars when the camera travels | Nearly every gap between devices; 3.53-3.97, 15.53-16.30, 18.83-20.70, 47.1-48.0, 64.5-64.9, 79.7-80.6 | Points at several depths, each a segment along its screen velocity | Direction 165-178° (near-horizontal) to 12.2 s, 90-111° (near-vertical) from 15.5 s on (*measured*); bar 8-16 px, 30-45 px in rushes (*measured*) | Gives the void a velocity; the direction is the curve's slope |
| E3 | **Radial warp.** Stars run into long lines away from one point; near stars become fat soft streaks | 6.63-7.10 (into Deep Blue; point at the right edge, a third of the way down), 29.37-29.47, 73.40-73.90, 90.20-90.40 | The same star segments under a fast forward move; the point is the travel direction | Lines up to about 250 px, half the frame width (*still*); lasts 0.1-0.5 s | The dive: forward motion is spent on the two hard arrivals and the loop |
| E4 | **Beam and head.** A straight line, white far from the head and pink near it. The head is a white-pink core in a red halo. In fast travel the head is a capsule and the line a narrow fan | Throughout. Long capsules at 6.93, 18.70, 20.93, 73.57 | A flat 2D line from an off-screen tail to the head; the head is a sprite; capsule and fan are E1 | Line 3 px across at half height; core radius 3-5 px; red saturated to about 8 px, a quarter brightness at 12 px, black by 16-18 px; swollen from 2.9 to 4.0 s (24-33 px to black) and calm again by 4.6 s; capsules 36-320 px; fan 55 px wide at 9.87, closing to a single line by 10.03, about 0.1 s after its head leaves the frame (*measured*, *still*) | The eye's anchor and the only red; the pen |
| E5 | **Pen ink.** A dashed white line that stays: the dome's rim, the circles of the geometry scene | 16.13-16.47 (a white tracer draws the dome's arc before the head arrives), 40.43-46.4 | The tracer leaves a mark while the shutter is open; the marks are never erased | Dash 7-8 px for each 17-19 px of travel, 40%, one dash per frame (*measured*, 16.33); the dash grows with speed | Shows that the world is drawn, so the last reveal is fair |
| E6 | **Glow.** A soft halo around small very bright things: the head, the orb, the sun, node markers, ink, wireframe cores, the curve | Head throughout; orb 83.9-84.9; sun 61.1-61.5; curve 85.3-89.5 | A radial-gradient sprite per emissive thing; a tight shadow on text | Head halo is Gaussian: 10 px in red when calm (*measured*, 65.33), 22 px in red and 14 px in green while swollen (*measured*, 3.33). HUD text: 4 to 14 row brightness within 5 px of a stroke, and 135 to 12 in one pixel at its edge (*measured*). White pieces and stones never glow | Says "light" and "hot"; makes a dot read as far away |
| E7 | **White-outs.** (a) The island disc turns white with a green-yellow rim while the corners stay black. (b) The whole frame is white | (a) 63.27-63.60. (b) 73.30-73.37 | (a) The exposure of one object on a near-rectangular envelope. (b) A white layer for one or two frames | (a) World luma climbs 163 to 204 over 63.10-63.23, rise in 3 frames, 0.20 s hold with 70-76% of the frame above 235, fall in 3 frames (*measured*). (b) Two frames at luma 220 and 242, after the cloud has condensed for 1.3 s (*measured*) | The only interruptions; the two births of a world |
| E8 | **Depth of field.** A diorama: far and near things are soft. A device arrives as a blur and pulls into focus; it leaves by melting | In: chessboard 7.13-7.57, cat photo 10.03-10.37, Go board 12.30-12.63, chat panel 20.97-21.23. Out: protein 33.60-33.87, chat panel 24.27-24.60, racks 29.47 (blurred discs 60-80 px) | A blur per element set by its distance from a focus distance, which is animated | Arrival: 3-9 frames at 5-20% of the settled sharpness, then 2-5 frames (0.07-0.17 s) to sharp. Exit: 1-6 frames (*measured*, edge energy). Static proof: near stones soft at 14.40-14.70 with the camera still (*measured*, *still*) | Scale and the miniature feel; the focus pull is the "it has arrived" accent |
| E9 | **Year odometer.** Digits in fixed cells; a turning digit is a vertical smear that lands | Every change; month ticks 25.5-28.9; day ticks 74.3-79.7 | One number tweened, each digit a strip sliding under a mask, blurred while fast | Last reel starts first. 1950 to 1958: 3.53-3.93. 1997 to 2012: 9.67-10.30. 1958 to 1997: 6.30-7.23. Ticks of 3-4 frames, one every 0.2-0.6 s (*still*, `hud.csv`) | Time moving; the unit shrinking from years to days |
| E10 | **Title decode and fades.** Glyphs land one per frame from the left, each with a one-frame vertical smear. The old title and subtitle fade out in place | Every change; HUD in 1.40-1.70; HUD out 82.20-82.93 | Per-glyph stagger; opacity tweens | 3 glyphs 3.60-3.73; 7 glyphs 10.13-10.40; 11 glyphs 16.67-17.00 (*still*). Out in 4 frames, 0.13 s. Subtitle in over about 5 frames, starting 0.17-0.27 s after the title's first glyph. Credit line out 82.20-82.33, year out 82.47-82.93 (*measured*) | A machine reading the world; the HUD never moves, so the take holds |
| E11 | **Typewriter.** Text appears a glyph at a time behind a red caret | Chat 21.3-21.7 and 22.7-23.7 (frame by frame, 2026-11-27); prompt 55.90-56.40; equation 64.9-66.6 | A per-glyph reveal on the clock | About 70 ms a glyph in the chat, 70-100 ms in the prompt (*still*); the equation takes 1.7 s (*still*) | A sentence causes what follows |
| E12 | **Island underside.** Vertical streaks hang under the island, each starting in its block's colour and fading to pale grey, together a concave underside | 1.90-2.10, 55.90-57.40, 89.53-90.30 | One gradient line per terrain column | Columns grow 100 to 170 px in 0.13 s at 1.9 s; about 0.6-0.9 of the disc's width at 90.0 s (*still*). Geometry or a long trail: the capture cannot decide | The world is extruded data |
| E13 | **Draw-on.** Lines appear as sweeping arcs or a left-to-right weave | Circles 40.43-46.4; dome shell by 16.9-17.40; tree 34.5-37.5; chain 30.07-30.67 | Arc-length or width driven by time | A circle in about 0.3 s; the dome in about 0.5 s (*still*) | Cause, then construction |
| E14 | **Particles.** The equation brightens, breaks into dots that keep its shape for 0.1 s, then drifts into a tilted cloud that condenses into the orb. A dust core sits inside the racks | 66.87-73.27; dust 25.5-29.4 | Glyph mask sampled into points, moved by an analytic swirl; the cloud contracts | Break-up 67.13-67.80; condensation 68.0-73.27 (*still*) | A symbol becomes a simulation |
| E15 | **Ring pulses.** (a) A band of about 12 thin circles sweeps out of the head and off the frame. (b) A cream ring spreads on a board | (a) 3.43-3.53, once in the film. (b) Chess 8.93-9.23; Go stone 14.30-14.83 | (a) An ellipse with a radial stripe texture, scaled fast. (b) A flat ring on the board plane, so the blur of E8 catches it as it nears | (a) Radius 55 px at 3.43, off the frame by 3.53 (*still*). (b) 10 to 120 px (*still*) | Punctuation: a landing, a move |
| E16 | **Sky fades.** The void warms to dawn; at the loop the sky switches on | Dawn 56.2-58.0; switch 90.03-90.13 | The background colour on a curve | Black, then rgb(29,22,25) at 56.57, rgb(72,68,79) at 56.97, rgb(114,127,137) at 58.17. Daylight sky about rgb(119,145,178). The loop switches in under 3 frames (*measured*) | The world comes alive |
| E17 | **Axis reveal.** A head, then an orb, climb the line; the line opens from edge-on to face-on; tick labels decode; markers pulse in turn | Climb 82.87-85.33; opening 85.33-85.87; labels 85.60-85.90; pulses 88.2-89.0 | The camera turns about the curve's vertical axis | Opening 0.54 s (*still*) | The payoff: the beam was the curve's steep part |
| E18 | **Loop.** The island returns and the camera dives in | 89.53-90.40, then frame 0 | The end state and the start state are the same shot | Step across the seam 21.1 mean luma difference on the world region, against 28.4 before and 16.8 after (*measured*, `03_motion/stars.csv`) | Endless recursion |

Smaller findings, each one line:

- **Launch pop.** A new device appears in one frame, already blurred: Go board at 12.40 (frame change
  0.296), chessboard at 7.13. The "one-frame smear at 9.8 s" is the reverse: three frames of
  diagonal smear at 9.70-9.77 as the chessboard leaves, then one dark frame (*measured*, *still*).
- **Shapes leave as stacks.** In its last 0.17 s (46.73-46.90) the flat geometry of 40-46 s is a
  bundle of about 30 evenly spaced rings and a column of squares: either the shapes extruded into
  wireframe solids or a dense stack of shutter copies. The capture cannot decide (*still*).
- **Dive to black.** At 64.50-64.80 the camera dives into the island (vertical smear, 3 frames) and
  the frame is black in two more. No fade (*still*).
- **Plain rises.** The terrain rise at 75.40-76.20 and the sink at 79.30-80.00 carry no columns.
  The candidate that placed columnar trails there is wrong (*still*).
- **Materials that read as effects** but are scene content: the cat photo as a grid of dots that
  breaks into vertical streaks (10.57-11.1), the stacked-line column at 18.8-19.4, dotted rims on
  the dome and the spheres, moiré on dense wireframes. Do not rebuild the moiré on purpose.
- **The beam's labels** ("GPT-6 Astra", "Gemini 3.8 Flash", the credit) ride the line and smear
  with E1.
- **Faint rows in the void.** Rows of equal dots, luma up to 60, cross the void around 3.0 and
  9.8-10.1 s, and bead the radial streaks at 6.6-7.1 s (*still*, *measured*). They are either the
  far stars' path samples or dotted guide lines in the world: the capture cannot decide. Too faint
  to build on purpose. Bright stars are continuous bars at 12x (*still*).

### Verdicts on the candidates

| Candidate | Verdict | What it is |
|---|---|---|
| Afterimage trails, bright pixels fed back with a decay | Rejected as a mechanism | A 0.43-frame shutter. Nothing persists: a dot bright in one frame is black in the next, for the head, the beam and the void's dots alike (*measured*, 3.00 and 10.00 s). What reads as a dotted trail is the pen's ink (E5) or the void's faint rows (below) |
| The ring the head leaves at 3.5 s | Confirmed, once | An arrival pulse, E15a. It falls while the head's halo is swollen from its landing (2.9-4.0 s) |
| Glow on the head, text and bright objects | Confirmed, narrowed | Wide on emissive things only; text has a 2-3 px softness, not a bloom |
| Stars that streak: rain, or radiating from a point | Confirmed | E2 parallel, E3 radial |
| One-frame smear at a scene launch | Corrected | Devices pop in blurred in one frame; smears 2-3 frames long belong to exits |
| Odometer and decode reels; title and subtitle fades | Confirmed | E9, E10; the fades are plain opacity, 4 frames out |
| Depth of field at 13.6-13.9 | Confirmed real | Near stones are soft at 14.40-14.70 with the camera still |
| Equation into particles; protein into glass | Confirmed; "glass" renamed | The protein only goes out of focus as it falls (33.60-33.87) |
| White flash; orb white-out | Confirmed, split | The first is one object, corners black; the second is the whole frame for one or two frames |
| Terrain rising with columnar trails | Corrected | Columns belong to the island's underside (1.9, 55.9-57.4, 89.5-90.3), not to those rises |
| Seamless loop | Confirmed | E18 |

## 4. Effects by scene

| # | Scene (s) | Effects on stage |
|---|---|---|
| 0 | Opening world (0.0-2.0) | HUD fades in 1.40-1.70. Pull-back with radial smear 1.70-1.90. Underside columns 1.90-2.10 |
| 0b | Rewind (2.0-3.5) | Beam hangs under the island from 1.97. Structures pass in smear 2.37-2.50. Head whips 2.90-3.10, capsule 36-61 px. Rain 3.53-3.97 |
| 1 | Perceptron (3.5-6.3) | Arrival ring 3.43-3.53. Dotted ring fan flies in 3.97-4.07. Slab pulls into focus 4.30-4.53 |
| 2 | Deep Blue (6.3-9.7) | Radial warp 6.63-7.10. Board arrives blurred 7.13, sharp by 7.57. Selection ring 8.93-9.23. Exit smear 9.70-9.77, dark 9.80-9.83. Beam fan 9.80-10.03 |
| 3 | AlexNet (9.7-11.9) | Photo blurred 10.03-10.27, sharp 10.37, as a dot grid. It breaks into upward vertical streaks from 10.57. Cubes rise above it, soft |
| 4 | AlphaGo (11.9-16.4) | Board pops in blurred 12.40, sharp 12.63. Dive 13.63-13.90. Stone ripple 14.30-14.83. Rain 15.53-16.30 |
| 5 | Transformer (16.4-18.6) | Tracer inks the arc 16.13-16.47. Head arrives 16.50-16.80. Dome weaves in by 16.9-17.40. Paper title glows |
| 6 | GPT-3 (18.6-20.5) | Vertical rush 18.83-19.37 while the year ticks. Vertical rain to 20.7 |
| 7 | ChatGPT (20.5-24.9) | Panel arrives tilted and blurred 20.97, sharp 21.23. Typewriter 21.40-23.60. Melts out 24.27-24.60 |
| 8 | Compute Race (24.9-29.8) | Dust core with soft discs. Month ticks. Radial warp 29.37-29.47, blurred discs 29.47 |
| 9 | AlphaFold (29.8-33.7) | Chain drawn 30.07-30.67. Focus-out exit 33.60-33.87 |
| 10 | Reasoning (33.7-40.2) | Tree grows 34.5-37.5. Glow on the found path's end 38.9-40.0. Vertical rain 33.7-35.7 |
| 11 | IMO Gold (40.2-46.7) | Arcs draw 40.43-46.4. Leaves as stacks of rings 46.73-46.90. Head capsule about 100 px |
| 12 | Self-Building (46.7-54.2) | Vertical rain. Dome dotted rim 51.7-52.2. Labels smear with the shutter |
| 12b | The world seed, no title (54.2-57.5) | Sphere turns edge-on into a ring 55.80-55.90. Underside columns 55.90-57.40. Prompt typed 55.90-56.40. Dawn 56.2-58.0 |
| 13 | One sentence, one world (57.5-63.3) | Climb in smear 59.9-60.2. Sun glow 61.1-61.5. White-out 63.27-63.60 |
| 13b | Fall to black (63.6-64.8) | Dive 64.50-64.80. Black in two more frames |
| 14 | Navier-Stokes (64.8-79.0) | Black with the beam; the equation typed 64.9-66.6. Particles 66.87-73.27. White-out 73.30-73.37, burst to 73.9. Plain rise 75.40-76.20. Day ticks |
| 15 | Credit (79.0-82.8) | Plain sink 79.30-80.00. Labels on the beam. Credit line fades 82.20-82.33, year 82.47-82.93 |
| 16 | Axis reveal (82.8-89.4) | Head, then orb, climb 82.87-85.33. Curve opens 85.33-85.87. Labels decode. Markers pulse 88.2-89.0 |
| 17 | Loop (89.4-91.3) | Approach with columns 89.53-90.20. Sky switches 90.03-90.13. Zoom smear 90.20-90.40. Seam |

## 5. For our rebuild

Every item below is a function of time alone: offsets are fixed time offsets and nothing is carried
from the frame before, so all of it is seek-safe.

**Carries the look: build these.**

1. **Shutter smear (E1).** The cheapest true form is a 2D canvas or SVG layer drawn from the root
   time: every moving point is a line from `p(t - 13 ms)` to `p(t)`. For DOM devices, use 4-6
   copies of the element whose tweens start 3 ms apart, each at opacity 1/K; that is the same
   function of time with K samples. Use it only where something moves fast.
2. **Star field (E2, E3).** One canvas, 200-400 stars in three depth bands, each a polyline of
   about 16 samples from `p(t - 13 ms)` to `p(t)`, length capped at about 560 px at 1080. It reads
   as a bar when slow and as a beaded row when fast, as in the original's radial warp. A forward
   camera move gives the radial warp for free.
3. **Beam and head (E4).** An SVG line with a white-to-pink gradient; the head a radial-gradient
   sprite (core 7-11 px, red halo a quarter brightness at 27 px and gone by 40 px, at 1080) plus a
   round-capped capsule of length 0.43 times its step.
4. **Glow (E6).** `drop-shadow` or a radial-gradient sprite on emissive elements only. HUD text:
   `text-shadow: 0 0 6px rgba(255,255,255,.25)`. No whole-frame bloom.
5. **Depth of field (E8).** `filter: blur(var(--coc))` per element, with `--coc` set from distance
   to a focus distance that each scene animates. Arrival: start from about 12 px of blur and fall
   to 0 in 0.07-0.17 s. It is what makes each arrival an event.
6. **HUD (E9, E10).** Odometer: one tweened date, each digit a strip in an overflow-hidden cell,
   `blur()` while it runs. Decode: per-glyph spans staggered by one frame, each landing from a
   short vertical offset with a blur in a single frame. Fades: opacity, 0.13 s out.
7. **Typewriter (E11)** with a red caret, about 70 ms a glyph.
8. **White-outs (E7).** A brightness curve on the island layer: 3 frames up, 0.20 s hold, 3 frames
   down. Two white frames for the orb, then the burst.
9. **Pen ink (E5)** where our beam draws: keep the samples of each frame's first 40%.
10. **Island underside (E12).** One vertical gradient line per column, block colour to pale grey.

**Optional:** ring pulses (E15), the beam's fan (it falls out of item 1), draw-on arcs (E13), the
dawn fade (E16), node pulses (E17), the particle dissolve (E14; a build-time sampling of the glyph
mask plus a sum-of-sines drift is enough).

**Do not build:** grain, vignette, chromatic aberration, an afterimage or feedback buffer, a dotted
star grid, the moiré.

**Readability note.** The original puts white HUD text on a pale sky with no scrim (58.0-63.2 s)
and loses it in the flash. That is a defect of the original, not a look to keep.
