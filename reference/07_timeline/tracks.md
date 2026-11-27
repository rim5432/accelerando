# Tracks — what every frame is made of, and what each scene adds

The reference as a build sees it: the tracks every frame is the sum of, what each one does across
the film, what each scene adds to them, and what happens when the film changes scene. It is a model
of the original, arranged so that it can be reproduced. Every time is seconds from the first frame,
to a tenth of a second.

Each track has a file of its own; this one is the view of all of them together.

| Track | Its detail |
|---|---|
| Camera | [`../08_notes/camera.md`](../08_notes/camera.md) |
| Devices and copy, scene by scene | [`../06_script/script.md`](../06_script/script.md), [`nodes.csv`](nodes.csv) |
| Effects and post | [`../08_notes/effects.md`](../08_notes/effects.md) |
| Sound and sync | [`rhythm.md`](rhythm.md) |
| The clock | [`axis.md`](axis.md) |
| How it was most plausibly made | [`../08_notes/tech-stack.md`](../08_notes/tech-stack.md) |

## 1 · The six tracks

| Track | What it is | What it does across the film |
|---|---|---|
| **Void** | A black field with a star field: points of varied size and softness, in depth. | In every scene but the daylight world. It tells a real camera move from a warp: in a real move the star dots drift and turn into rain along the motion; between most scenes they do not move at all, and a layer of streaks is drawn over them. |
| **Device** | One procedural object per scene, in one slot. | Enters, performs one verb, leaves. Its generality rises, from a game to a world; its size on screen does not. |
| **Beam** | A thin pale line with a glowing red head, drawn above the world and below the HUD. | Points at the device, draws it, and is what travels between scenes. Its head parks on a point of the device and re-aims in 0.2–0.5 s. In the last eight seconds the line is shown to be the steep end of the film's curve. |
| **HUD** | Three centred lines fixed in screen space: a date, a title, a subtitle. | The date is an odometer that holds for an event and ticks through a range for a process. The title decodes in; the subtitle follows. |
| **Post** | A shutter smear, glow on a few bright things, depth of field, two white-outs. | Every moving thing is drawn from where it was 0.43 of a frame earlier to where it is. Glow sits on the head, the orb, the ink and the curve. A device arrives out of focus and pulls into focus. There is no grain, no vignette and no bloom over the whole frame, and nothing persists from one frame to the next but the pen's ink ([`../08_notes/effects.md`](../08_notes/effects.md)). |
| **Sound** | One music bed on one straight grid, 110 bpm. | Every onset sits on a pulse, an offbeat or a sixteenth of it. The hit at a scene change is the music's own accent, and it lands with the arrival. The pulse runs unbroken to 90.6 s; silence only in the last half second. |

## 2 · Built once, and added per scene

Six systems are built once and serve every scene:

1. **The void, and a camera that mostly holds.** It makes about a dozen real moves in the whole
   film.
2. **The beam**: its head, its line, and its three jobs (point, draw, travel).
3. **The HUD system**: an odometer with a hold mode and a walk mode; a decoder for the title; a
   fade for the subtitle.
4. **The node change**: one frame, given a different scene at every boundary (§ 3).
5. **The post chain**: the shutter smear, glow, depth of field, the white-outs.
6. **The bed**: one pulse grid, and an accented pulse at every arrival.

Each scene adds six things of its own:

- its **device**: geometry, material, and the animation of its verb;
- its **dates**, and how the odometer moves between them ([`axis.md`](axis.md));
- its **copy**: a title and a subtitle;
- its **camera path**, or its hold;
- what the **beam** does in it;
- its **effects and sound events**.

## 3 · The node change

Twelve changes of scene, from the rewind to Self-Building, share one frame and differ in their last
step. Times are counted from the moment the odometer starts, and the last column says in how many
of the twelve each step holds.

| Step | What happens | Tracks | At | Holds |
|---|---|---|---|---|
| 1 | The odometer starts to roll, and the old device leaves — together, or the device a little earlier. | HUD date, device | 0 | 8 of 12 |
| 2 | The old subtitle clears, and the old title a frame later or with it. | HUD title, subtitle | within 0.25 s of the odometer starting | 10 of 12 |
| 3 | The gap. The beam's head darts to where the next device will be, and a layer of streaks is redrawn every frame. The star dots stay where they are — the sky is at infinity, so a ride does not displace it — and the travel is the camera's ride along the line (*inferred*; the earlier *overlay, not a camera move* is withdrawn, *What the still dots mean*). | Void, beam | +0.1 to +0.6 | — |
| 4 | The new title decodes, from left to right. | HUD title | +0.25 to +0.7 | 11 of 12 |
| 5 | The arrival. The new device appears in one frame, out of focus, and pulls into focus in 0.07–0.17 s. The new date and the new subtitle land within 0.7 s of it. Which of the three is last varies. | Device, post, HUD | +0.5 to +0.9 | — |

The counts leave out what a change does not have. The rewind has no old device and no old copy to
clear, and its title decodes 0.17 s after the odometer restarts. At AlphaGo → Transformer and
GPT-3 → ChatGPT the old device leaves before the odometer starts, and at Compute Race → AlphaFold
the odometer is already walking.

**What the still dots mean.** The star field sits at infinity or on the screen layer, so the
camera's travel along the line does not displace it; the dots' stillness is the sky, not a still
camera. The ride is *inferred*, from the reveal that turns the line into the curve face-on
([`axis.md`](axis.md), *The closing curve*) and from every station being framed into the same width
band — each device fills about half to four fifths of the frame, its pushes ×1.07 to ×1.42
([`../08_notes/camera.md`](../08_notes/camera.md), §5). The overlay reading is withdrawn
(2026-11-26); the ride's exact path stays unmeasured.

Worked example, the Perceptron to Deep Blue: the odometer starts at 6.3 and the discs streak away at
6.4; the old subtitle and title clear at 6.4; the beam travels to 6.9; *深蓝* decodes from 6.9; the
chessboard enters at 7.1; its subtitle decodes at 7.2; and the date lands at 7.2. The moment of every
event is a row of [`../04_audio/sync.csv`](../04_audio/sync.csv).

**Which lands last.** The date, in the first three scenes and in AlphaFold — at AlphaGo together
with the device. The subtitle, from GPT-3 on. The device and the subtitle together, in Transformer.

**On the music.** Every arrival falls on a pulse of the bed, and the title decodes on the offbeat
half a pulse before it. Scene lengths are whole pulses: 6, 6, 4, 8, 4, 4, 7, 9, 8, 12, 12, then 14,
18, 27 and 21.2 to the loop ([`rhythm.md`](rhythm.md), § 3). Nothing inside a scene is locked to the
grid: typed glyphs, the odometer's walk, stones and particles run free.

**Where the frame breaks**

- **Into Perceptron (3.5).** Nothing to clear: the film starts from black and the 1950 stop. The
  launch is a ring of red circles round the beam's head.
- **AlphaGo → Transformer, and GPT-3 → ChatGPT.** The old device leaves 0.5–1.4 s before the odometer
  starts, and a star field with nothing in it fills the gap.
- **Compute Race → AlphaFold (29.5).** No streaks. The ring blurs past and the world is black for
  about 0.3 s, 29.5–29.9, while the HUD goes on decoding.
- **Self-Building → the world (54.2).** No travel and at first no title. The HUD clears, only the
  date remains for 3.2 s, and the device comes first: the island precipitates at 55.8 and the prompt
  is typed at 55.9–56.5. The title decodes at 57.5, a second after the prompt.
- **The world → Navier–Stokes (63.6).** A dive replaces the travel: white, then black at 64.8, and
  the title decodes on the black.
- **Navier–Stokes → the credit (78.5).** The old title and subtitle fade and no new title comes. A
  sentence takes the title's place while the scene goes on.

## 4 · Scene by scene, every track

Light is the median brightness of the world on a 0–255 scale, from `../03_motion/frames.csv`, over
the scene's window in [`nodes.csv`](nodes.csv). Positions are capture pixels of the 480 × 852 frame.

### Cold open

| Scene | Date | Device | Camera | Beam | Title | Light |
|---|---|---|---|---|---|---|
| Opening world 0.0–2.0 | 2026, fading in low and large at 1.4 | A bright voxel island in daylight: block hills and trees, sandy cliffs, a cone of strata below | A fly-through at ground level to 1.5; a drop back to show the island whole, 1.5–1.9 | A line hanging under the disc | none | daylight, 103 |
| Rewind 2.0–3.5 | 2026 → 1950, rolling 2.2–3.1 | The island falls away; a strata slab tumbles past; then star streaks | A fast pull-back, 1.9–2.2; then a hold on black to 3.5 | Wakes as a streak; its head flies right to left and parks at (144, 461) | none | dark, 2 |

### Years — a single date per scene, 2–4 s each

| Scene | Date | Device | Camera | Beam | Title | Light |
|---|---|---|---|---|---|---|
| Perceptron 3.5–6.3 | 1958, lands 4.1 | A burst of rings from the beam's head; a grid slab with two clusters of ring nodes swings in at 4.1 and tips on edge at 5.1 | A warp in, settled by 5.0; then a hold | Launches with a ring of red circles at 3.5; head parked below the slab from 5.3 | Perceptron | dark, 12 |
| Deep Blue 6.3–9.7 | 1997, lands 7.2 | A chessboard swings in from the lower right, 7.1–7.5; a white ring blooms from a piece and spreads across the board, 9.0–9.6: the move | A push-in and a slide along the board, 7.6–9.7 (×1.4); the board tips away at 9.7 | Head at the board's left edge | Deep Blue | the board fills the frame, 50 |
| AlexNet 9.7–11.9 | 2012, lands 10.4 | A cat photo, 10.3; cubes of grey slices rise above it, 10.5–11.0; three class labels with bars, 11.3–11.9 | A lift from 10.4 — content streams down at about 380 px/s — then a reverse at 11.8 | Strikes the photo from the lower left | AlexNet | dark, 21 |
| AlphaGo 11.9–16.4 | 2016, lands 12.4 | A Go board swings in from below, 12.4; stones are played one after another, 12.5–13.3; a white ring blooms from move 37, 14.3–15.0 | A hold, then a slow push to 13.4; a dive with a roll, 13.4–13.6; a low glide between the stones, 13.7–14.1; the board drops away, 15.0–15.6 | Rises from the lower left; parked at the end of the subtitle line | AlphaGo | the board fills the frame, 98 |

### Months — the date begins to walk, scenes stretch to 6 s

| Scene | Date | Device | Camera | Beam | Title | Light |
|---|---|---|---|---|---|---|
| Transformer 16.4–18.6 | 2017, lands 16.5 | The beam draws the dome's outline, 16.1–16.7; the shell weaves in, 17.1–17.6; the paper's title appears below, 17.2 | The rise eases out by 16.5; a near-hold; rises past the dome, 17.8–18.6 | Draws the outline, and meets it at 16.9 | Transformer | dark, 13 |
| GPT-3 18.6–20.5 | ticks 2018 → 2022: 18.7, 19.0, 19.3, 19.6, 20.0 | A hollow column of fine lines with an open ring at its top, rising, 18.9–19.3; the column leans over and drops, 19.7–19.9 | The star dots do not move. Whether the camera rides the column cannot be told from the capture | Head at the top of the column | GPT-3 | dark, 9 |
| ChatGPT 20.5–24.9 | 2022.11, lands 20.9 | A chat panel tilts into place, 20.7–21.1; a question is typed, 21.3–21.7, and lifts into a bubble, 22.4–22.6; a reply is typed, 22.7–23.7 | Still, with a slow push (×1.07); the panel drops out, 24.4–24.8 | Parks at the input field, with a red caret | ChatGPT | dark, 23 |
| Compute Race 24.9–29.8 | 2022.12 → 2024.09, a month a step, about 0.23 s each | The inside of a ring of racks around a dust core, 25.3–29.3 | Locked inside the ring: the racks stream past as a treadmill, and the camera does not move | Head parked left of the dust core | Compute Race | dark, 20 |
| AlphaFold 29.8–33.7 | 2024.10, lands 30.0 | A wide zigzag chain appears, 29.7–30.0; contracts and folds, 30.7–31.2; the bundle turns slowly | A hold; the tangle flies off to the lower left, 33.6–33.9 | Rises to the chain's start and parks below its left end | AlphaFold | dark, 20 |
| Reasoning 33.7–40.2 | 2025.01, lands 34.2 | A root and a V of two branches, 34.3; a bright path zigzags up to the right, 34.5–36.0; the canopy fans out, to 36.6; *Wait.* stands beside the tree, 36.7–38.6 | A pull-back while the tree grows (×0.83); a punch at 36.4–36.7; a glide to the right; a hold from 38.3 | Head at the root, then riding right along the search front | Reasoning | dark, 7 |
| IMO Gold 40.2–46.7 | 2025.07, lands 40.8 | The beam draws a figure: circles, a diameter, chords, secants, 40.8–44.5; lettered points; the node at E flares white, 45.7–46.0 | A punch at the entry, 40.1–41.3; then a hold with a very slow push (×1.13) | Is the pen, at point A | IMO Gold | dark, 4 |

### Days — wireframes become a world, scenes of 6–14 s

| Scene | Date | Device | Camera | Beam | Title | Light |
|---|---|---|---|---|---|---|
| Self-Building 46.7–54.2 | 2026.02, lands 47.5; ticks to .03 at 48.3 and .04 at 50.1 | Wireframe solids build one another, each with a model's name: an icosahedron, 47.6–48.2; a bowl closing into a sphere, 48.4–49.2; two spheres stacked, 51.4; the top one rebuilt, 52.2–53.4 | A hold while the stack sinks in steps; a glide right and back, 50.4–53.3; pushes in at 51.4 and 53.6 | Rides up past the solids at 175 px/s; no red head from 51.4 | Self-Building | dark, 6 |
| The world seed 54.2–57.5 | 2026.05, then 2026.06 at 55.2 | The sphere shrinks; its shell becomes a ring and an island precipitates under it, 55.8–56.2; a prompt is typed beside it, 55.9–56.5; a lattice of cubes spreads over the terrain, 56.7 | A glide to the left with a roll, 55.1–55.7; a dive onto the island | Parks at the typing position, a red caret | none | dark to grey, 31 |
| One sentence, one world 57.5–63.3 | 2026.06, holds | Blocks fill the lattice and the sky turns blue, 57.4–58.3 | A low glide over hills, 58.4–60.3; a climb past a lake and a white dome, to 61.7; all sky, 61.8–62.0; the island disc rises into a top-down view, 62.1–62.6; holds | A pale vertical line; no red head | One sentence, one world | daylight, 127 |
| White flash 63.3–63.6 | 2026.06 | The island disc blows out: at the peak 76 % of the frame is above white | Exposure | washed out | stays | white |
| Fall 63.6–64.8 | 2026.06 → .07 → .08 → .09, in three steps | The wash recedes; the disc recedes to the lower left; a dive, with terrain smearing past; black at 64.8 | A whip with a roll: three swings, 63.5–64.7 | A thin line on the black | stays | dark |
| Navier–Stokes 64.8–79.0 | 2026.09 lands at 64.8 and holds to 72.9; the day reel starts at the orb's burst, 73.4, and turns to 79.7 — legible from .11 at 74.1, slowing as it goes | An equation is typed, 65.0–66.5; scatters into particles, 67.1–67.3; a turbulent cloud drifts, 67.7–72.9; contracts into an orb with a white-out at 73.3; a radial burst; "Proof complete" is typed, 73.7–74.1; voxel terrain rises, 75.1–75.6; holds to 78.5 | A hold while the equation types, then a sideways track; a pull-back down the beam, 73.9–78.4 (×0.42); a hold | Head at the origin while the equation types; absent through the cloud; model names ride up the line | Navier–Stokes | dark, 31 |
| Credit 79.0–82.8 | 2026.09.27, lands 79.7 | The terrain falls away, 78.9–79.8; the beam and one name | A climb up the beam from 78.4 (×3.3); a hold from 81.2 | Vertical; the head descends to its own label at 237 px/s | the credit sentence, with "by YZ" beneath | dark, 3 |
| Axis reveal 82.8–89.4 | none: the HUD fades, 82.3–83.0 | A disc is born at the beam's foot and travels up it, 83.3–84.4; the line, seen edge-on until now, opens into the face of the curve as the camera turns, 85.3–85.9; the axis is labelled 1950 to 2026; the node markers pulse in turn, 88.2–89.0 | A pull-back from 82.3, to about ×1/75 by 86.3; a dead hold, 86.3–88.3; the dive begins at 88.4, slowly | The line itself | none | dark, 4 |
| Loop 89.4–91.3 | none | The disc at the curve's end grows into the island; the opening glide | A dive that compounds to ×57 from 88.4; it slows to 13 px a frame over its last 0.2 s, and 6.6 across the seam | none | none | daylight, 75 |

The last frame continues into the first. The content differs by 21 luma units on the world, inside
the band of the opening's own pairs; the speed steps down a little at the seam
(`../03_motion/stars.csv`).

## 5 · The gates

Six moments step outside the node change:

| Gate | When | What every track does |
|---|---|---|
| White flash | 63.3–63.6 | The island disc goes white; the HUD is washed out with it; the date keeps 2026.06. The peak is on a pulse of the music, 63.36. |
| Orb white-out | 73.3 | The cloud contracts into one bright object and bursts into radial streaks; the day reel starts. The bed drops out for half a second, and the bass hits at 73.32. |
| Fall to black | 64.8 | Not an interruption: the Navier–Stokes scene begins on black, with the beam alone and the title decoding. |
| Black gap | 29.5–29.9 | The world is black for about 0.3 s between Compute Race and AlphaFold; the HUD goes on decoding. |
| HUD fade | 82.3–83.0 | The three lines fade; the beam stays; the year is the last to go. |
| Loop | 91.3 → 0 | The camera dives into the curve's end node and comes out in the opening shot. |

## 6 · What holds across the film

Measured, from `../03_motion/`.

- **The HUD keeps its rows.** The date's digits stand in rows 93–120 in every scene. The opening
  alone puts the date lower and larger, and the reveal alone fades it.
- **Most changes keep one frame.** The odometer starts as the old device leaves, in 8 of the 12
  changes; the old copy clears within 0.25 s, in 10; the title decodes on the offbeat before the
  arrival; device, date and subtitle land around one pulse (§ 3).
- **Scene lengths are whole pulses of the bed.** Why a scene gets the pulses it does follows no
  rule found yet ([`axis.md`](axis.md)).
- **The camera mostly holds.** About a dozen real moves in 91 s, most of them vertical lifts and
  drops at 230–900 px/s. Between most scenes the star dots do not move — the sky is at infinity, so
  the ride does not show in it.
- **The beam's head parks.** It sits on a point of the device for most of every scene. It is
  tracked in 1,716 of the 2,739 frames, in 56 stretches; its longest absences are 57.1–64.7 (the
  world, the flash, the fall), 69.5–73.4 (the particle cloud) and 51.4–55.0 (the spheres).
- **Dark for history, daylight for the generated world, white at the two gates.** The history
  scenes have a median brightness of 4–23, except the two boards, which fill the frame at 50 and
  98. The daylight world is 103–139.

## 7 · What is not established

- Why a scene lasts the pulses it does, and whether the curve decides where it sits. What is
  measured: each arrival falls on a pulse, and the lengths are whole pulses
  ([`rhythm.md`](rhythm.md)).
- Whether the camera or the device moves in the lifts, and in GPT-3's column
  ([`../08_notes/camera.md`](../08_notes/camera.md)).
- The palette, the exact typefaces and their weights, and the library the original was written with
  ([`../08_notes/tech-stack.md`](../08_notes/tech-stack.md)).

The rest is in [`../08_notes/open-questions.md`](../08_notes/open-questions.md).
