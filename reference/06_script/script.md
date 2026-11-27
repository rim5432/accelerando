# ACCELERANDO — scene script on the capture clock

## The film in ten lines

1. **Endpoint first (0.0–3.5).** A glide over a bright voxel island, the year 2026 fading in. The island goes out of shot and the film rewinds through star streaks to 1950.
2. **Landmarks (3.5–18.6).** Perceptron, Deep Blue, AlexNet, AlphaGo, Transformer: one date each, the odometer holding, and one holdable object a scene (a slab of ring nodes, a chessboard, a cat photo, a Go board, a dome).
3. **The turn (18.6–29.8).** GPT-3, ChatGPT, Compute Race. The odometer starts ticking, by year and then by month; the objects become an interface and a field of racks.
4. **Frontier (29.8–54.2).** AlphaFold, Reasoning and IMO Gold sit on single dates that hold for 3.7, 6.0 and 5.9 s (m): a chain folds, a tree searches, a figure is drawn. Then Self-Building: wireframe models build the next.
5. **One sentence, one world (54.2–64.8).** A sphere precipitates an island, a prompt is typed beside it, the world builds, the camera climbs to top-down, the island blows out white and falls to black.
6. **Proof, credit, loop (64.8–91.3).** Navier–Stokes: an equation becomes a fluid while the odometer counts days. The credit stands on the beam, the beam is revealed as the exponential curve, the film dives into frame 0.

**How to read the evidence.** Source: `00_source/original.mp4`, 480 × 852, 30 fps, 2739 frames, 91.3 s. Every time
is seconds from the first frame, to 0.1 s. A time in a *Phases* line is **still**: read on an exact-time strip
(`09_scripts/stills.py`, 0.1 s steps) or on a named frame. **(m)** marks a value measured in `03_motion/hud.csv`
or `frames.csv`; **(inf)** marks an inference. *Verb* and *Claim* are readings, not observations. On-screen copy
is an English rendering of the Chinese. This file replaces the v1 script, whose times ran 0.5–5 s late and whose
devices were partly misread. Scene numbers follow the project's scene skeleton. A scene's window runs from its
node change (the year starts rolling) to the next one, so each window opens with its own travel and closes with
its device's exit. The same windows are a table in `shots.csv` (here) and `nodes.csv` (`07_timeline/`).

## The system: six rules

- **One take.** No cuts. The HUD holds still and the beam persists; its head re-aims, and for most of every scene it parks. Between nodes a layer of streaks is drawn while the devices swap (the `coh` column of `frames.csv`), and in most changes the star dots themselves do not move — the sky is at infinity while the camera rides the line (`08_notes/camera.md`). The only interruptions: the white flash at 63.3, the black at 64.8, and 0.3 s of black at 29.5.
- **A node is a HUD and a device.** The HUD names; the device performs one verb below it. The copy never says more than the device shows.
- **The beam is the pen.** A thin line with a glowing red head. It launches with a ring of red circles (3.5), draws the dome's outline (16.1) and the geometry figure (40.8–43.7), parks at the typing position with a red caret for the chat question (21.1), the prompt (55.9) and "Proof complete" (73.7), and ends as the steep part of the curve (85.2).
- **A ring marks the event** (inf: one motif, reused). Rings bloom from the chosen chess piece (9.0) and from move 37 (14.3); the GPT-3 column is crowned by one (19.3); the racks stand in one (25.3); one is all that is left of the sphere when the island precipitates (55.8).
- **Holds lengthen along the film.** 2.2 s at 1958, 4.0 at 2016, 6.0 at 2025.01, 8.1 at 2026.09 (m), and the odometer's unit shrinks from years to months to days. Whether the curve decides them is not established (`07_timeline/axis.md`). What is measured: each arrival falls on a pulse of the music (`07_timeline/rhythm.md`).
- **Where the original breaks "scale only rises".** Screen extent is not monotonic: the chat panel (20.7) is smaller than the dome before it, the IMO figure is flat 2D, Navier–Stokes opens on a line of text. What rises is the generality of the device: a game, a photo, a board, an architecture, an interface, a field, a molecule, a thought, a proof, a self, a world.

## Scenes

### 0 · Opening world · 0.0–2.0 · `2026` fades in at 1.4; no title, no subtitle
- **Device: to reveal.** A bright voxel island in daylight: green block hills, block trees, sandy cliffs, blue water, and under the surface a cone of strata columns. **Claim:** the destination is shown first.
- **Phases.** 0.0–1.5 low glide over the terrain. 1.4 the year fades in. 1.5–1.9 fast pull-back with radial blur: the island is a floating disc. 2.0 the disc seen whole from the side, the beam hanging under it.

### 0b · Rewind · 2.0–3.5 · `2026` → `1950` (rolls 2.2–3.1; `1950` holds 3.1–3.5)
- **Device: to rewind.** The island leaving, then star streaks and the beam's red head. **Claim:** back to the beginning.
- **Phases.** 2.0–2.2 the island exits upward in blur; black by 2.2. 2.4–2.7 a strata slab tumbles past (inf: the island's own underside). 2.7–3.0 backward star streaks; the head flies right to left; at 2.9 a grid slab with white rings flashes past in reverse (inf: the Perceptron's). 3.1–3.5 hold: a red head near x = 140 in still stars.

### 1 · Perceptron · 3.5–6.3 · `1958` lands 4.1, then holds
- **Strings.** Title "Perceptron" (感知机). Subtitle: "A neural network that learns from its own mistakes."
- **Device: to fire.** A dark grid slab carrying two clusters of white ring nodes, a large one and a small one; from 5.1 thin lines join the two, and no third cluster appears — read as an input layer and an output layer, with no hidden layer between (*still*, native crops at 5.13, 5.33, 5.60 and 6.00 s; the reading is *inferred*). **Claim:** the first neuron, drawn as structure that lights up.
- **Phases.** 3.5 a ring of red circles bursts from the head: the launch. 3.5–3.9 star-streak travel, the head jumping right then returning left. 4.0 a fan of small rings bursts from the head. 4.1–4.4 the slab swings in from the upper left and the rings land on it. 4.4–5.0 a red tint passes from the small cluster to the large one. 5.1–5.4 the slab tips on edge. 5.4–6.3 two clouds of ring nodes stand beside a thin line. 6.4–6.6 it streaks away.

### 2 · Deep Blue · 6.3–9.7 · `1997` lands 7.2, then holds
- **Strings.** Title "Deep Blue" (深蓝). Subtitle: "A computer beats the world chess champion for the first time."
- **Device: to move.** A chessboard with white and dark pieces. **Claim:** the machine wins our own game.
- **Phases.** 6.3–7.1 travel (the head leaves the frame at 6.5 and returns at 7.3). 7.1–7.5 the board swings in from the lower right and settles at a low angle. 7.5–9.0 glide along the board, the head at the left edge. 9.0–9.6 a white ring blooms from a white piece and spreads across the board: the move. 9.7–9.8 the board tips away and streaks out.

### 3 · AlexNet · 9.7–11.9 · `2012` lands 10.4, then holds
- **Strings.** Title "AlexNet". Subtitle: "Neural networks learn to see — the deep learning era begins." In the world: "tabby cat" (虎斑猫), "Egyptian cat" (埃及猫), "lynx" (猞猁).
- **Device: to classify.** A halftone cat photo on a card, a stack of feature-map cubes above it, a bar chart of class labels. **Claim:** seeing becomes naming.
- **Phases.** 9.7–10.3 travel. 10.3 the photo enters. 10.4–10.6 the beam strikes it from the lower left. 10.5–11.0 cubes of grey slices rise above the photo as the camera climbs. 11.3–11.9 three class labels with bars: "tabby cat" grows a long bar that ends in a bright head, "Egyptian cat" a short one, "lynx" a dot. 11.8–12.0 it streaks away.

### 4 · AlphaGo · 11.9–16.4 · `2016` lands 12.4, then holds
- **Strings.** Title "AlphaGo". Subtitle: "Beats Lee Sedol 4:1; move 37 stuns the Go world."
- **Device: to play.** A wooden Go board with black and white stones. **Claim:** one move nobody expected.
- **Phases.** 11.9–12.1 travel. 12.4 the board swings in from below. 12.5–13.3 stones are played one after another. 13.4–13.7 dive to the board surface. 13.7–14.1 low glide between stones. 14.2 a black stone lands. 14.3–15.0 a white ring blooms around it and spreads. 15.0–15.6 the head enters top right and the board drops away. 15.5–16.4 star-streak travel.

### 5 · Transformer · 16.4–18.6 · `2017` lands 16.5, then holds
- **Strings.** Title "Transformer". Subtitle: "The attention architecture — the common foundation of today's models." In the world: *Attention Is All You Need*.
- **Device: to weave.** A lattice dome, seen almost edge-on. **Claim:** one foundation under everything that follows.
- **Phases.** 16.1–16.7 a dotted arc is drawn left to right: the dome's outline. 16.5–16.9 the head rises from the lower left and meets it at 16.9. 17.1–17.6 the shell weaves in from the left, fine arcs over a woven band. 17.2 the paper title appears under the head and drifts as the camera tracks right. 17.6–18.5 hold. 18.5–18.7 the dome tips away.

### 6 · GPT-3 · 18.6–20.5 · `2018` → `2022`, ticking (18.7, 19.0, 19.3, 19.6, 20.0)
- **Strings.** Title "GPT-3". Subtitle: "175 billion parameters: bigger models, stronger abilities."
- **Device: to scale.** A tall hollow column of fine vertical lines with an open ring at its top. **Claim:** size itself is the ability.
- **Phases.** 18.6–18.9 travel. 18.9–19.3 the column rises from below, the head at its top. 19.3–19.6 the camera rises to look into the open ring while the year ticks. 19.7–19.9 the column leans over and drops. 20.0–20.5 star field only.

### 7 · ChatGPT · 20.5–24.9 · `2022.11` lands 20.9, then holds
- **Strings.** Title "ChatGPT". Subtitle: "Anyone can talk to AI; 100M users in two months." In the world: "Can machines think?" (机器能思考吗？) and the reply "That depends on how we define 'thinking'." (这取决于我们如何定义“思考”。)
- **Device: to answer.** A dark chat panel with an input bar and a send button. **Claim:** anyone can talk to it.
- **Phases.** 20.5–21.0 travel. 20.7–21.1 the panel tilts in from the left. 21.3–21.7 the question is typed in the input bar. 22.4–22.6 it lifts into a bubble at the top right. 22.7–23.7 the reply is typed beside a round avatar dot. 23.7–24.3 hold, the caret staying (frame by frame, 2026-11-27). 24.4–24.9 the panel blurs and sinks away.

### 8 · Compute Race · 24.9–29.8 · `2022.12` ticks at 24.9, then a month a step to `2024.09` at 29.8
- **Strings.** Title "Compute Race" (算力竞赛). Subtitle: "Tens of thousands of GPUs wired into one supercomputer."
- **Device: to wire together.** A ring of racks around a dark pit with a dust core, seen from inside: a circular wall of tall slabs streaked with bright lines. **Claim:** a machine becomes a field.
- **Phases.** 24.9–25.3 star travel; dust gathers at the head. 25.3–25.7 the ring enters around the dust core. 25.7–29.3 hold, the dust swirling, the year ticking, the head parked left of the core. 29.3–29.5 the head darts off and the ring blurs past. 29.5–29.9 black.

### 9 · AlphaFold · 29.8–33.7 · `2024.10` lands 30.0, then holds
- **Strings.** Title "AlphaFold". Subtitle: "AI predicts protein structures; Nobel Prize in Chemistry."
- **Device: to fold.** A blue tube chain that folds into a compact protein. **Claim:** the predicted shape is the proof.
- **Phases.** 29.7–30.0 a wide zigzag appears from top left to bottom right, its ends tinted green and yellow. 30.0–30.6 hold. 30.7–31.2 it contracts and folds. 31.4–33.6 the folded bundle holds, a barrel of blue helices, in slow rotation. 33.6–33.9 it flies off to the lower left.

### 10 · Reasoning · 33.7–40.2 · `2025.01` lands 34.2, then holds
- **Strings.** Title "Reasoning" (推理模型, literally "reasoning model"). Subtitle: "Thinks before answering, and catches its own errors." In the world: *Wait.*
- **Device: to search.** A search tree with one bright path. **Claim:** it thinks before it answers, and can say "Wait."
- **Phases.** 33.7–34.2 travel. 34.3–34.5 a root node and a V of two branches. 34.5–36.0 a bright path zigzags up to the right while dim branches spread. 36.0–36.6 the canopy fans out to its full width. 36.7 *Wait.* appears right of the tree. 36.7–38.6 hold. 38.6–38.9 *Wait.* goes and the path's end node flares. 38.9–40.1 hold. 40.1–40.6 the tree streaks away.

### 11 · IMO Gold · 40.2–46.7 · `2025.07` lands 40.8, then holds
- **Strings.** Title "IMO Gold" (IMO金牌). Subtitle: "AI reaches gold-medal level at the International Math Olympiad." In the world: point labels A, B, C, D, E, F, H, M, N, P, Q and Γ in italic serif.
- **Device: to prove.** A plane geometry figure drawn by the beam: circles, chords, secants. **Claim:** gold-medal mathematics, drawn line by line.
- **Phases.** 40.2–40.7 travel. 40.8–41.1 circle 1 from A. 41.3–41.7 circle 2, larger, through A and B. 42.2–42.6 the vertical diameter D–C with N and M, and chords from A. 42.7–43.1 two more circles, one through Γ. 43.2–43.7 secants, one running off to the upper right through F. 43.8–44.5 labels land and a small circle closes the right-hand group. 45.7–46.0 the node at E flares white. 46.7–46.9 the figure tips away.

### 12 · Self-Building · 46.7–54.2 · `2026.02` lands 47.5; ticks to `.03` at 48.3 and `.04` at 50.1
- **Strings.** Title "Self-Building" (开始参与创造自己, literally "begins to take part in creating itself"). Subtitle: "New models help debug their own training and deployment." In the world: "Claude Opus 4.6 · GPT-5.3-Codex", "Gemini 3.1 Pro".
- **Device: to build.** Wireframe solids that build the next one: an icosahedron, a bowl of particles, a sphere, each with a model-name label. **Claim:** new models help build the models that follow them.
- **Phases.** 46.7–47.3 travel. 47.3 dust gathers at the head. 47.6–48.2 it condenses into a wireframe icosahedron, model 1. 48.4–49.2 a shower of particles above weaves a bowl that closes into a sphere, model 2. 49.4–49.9 model 1 re-weaves into a sphere. 50.0–50.4 pull back; a third solid enters below. 50.4–51.2 another bowl forms upper left, particle streams running down to the sphere below.
- **Phases, later.** 51.4–51.8 push in: two spheres stacked. 52.2–53.4 the top sphere is rebuilt under a rain of particles. 53.6–54.2 push in on it: a fine-mesh ball with a bright core. It does not leave: the next node grows out of it.

### 12b · No title · 54.2–57.5 · `2026.05` at 54.4, `2026.06` at 55.2
- **Strings.** Only the year in the HUD. In the world: "Make me a Minecraft" (做一个我的世界, literally "make me a world of my own"), typed with a red caret.
- **Device: to precipitate.** The mesh sphere with a core, then a ring and a voxel island. **Claim:** out of the last model, a world condenses.
- **Phases.** 54.1–54.3 the HUD title and subtitle clear. 54.2–55.0 the big sphere with its glowing core. 55.1–55.4 it shrinks while the other spheres drop down the beam. 55.8–56.2 the shell becomes a ring round the core and an island precipitates under it: strata columns first, then green blocks. 55.9–56.5 the prompt is typed beside it. 56.7–57.4 the camera closes in; a wireframe lattice of cubes spreads over the terrain and the sky turns dusky.

### 13 · One sentence, one world · 57.5–63.3 · `2026.06` holds
- **Strings.** Title "One sentence, one world" (一句话，一个世界). Subtitle: "One prompt generates a playable block world." The title decodes at 57.5–57.7 and the subtitle at 57.8–57.9, after the device has arrived.
- **Device: to generate.** A voxel world in daylight. **Claim:** one sentence makes a playable world.
- **Phases.** 57.4–58.3 blocks fill the lattice and the sky turns blue. 58.4–60.3 low glide over hills and block trees. 60.4–61.7 climb past a lake and a white block dome. 61.8–62.0 all sky. 62.1–62.6 the island disc rises from the bottom edge, top-down. 62.6–63.3 hold top-down: green terrain, blue lakes, a white region below.

### G · White flash · 63.3–63.6 · the year stays `2026.06`
- **Device: to blow out.** The island disc washed to white. **Claim:** generation, shown as light (inf).
- **Phases.** 63.27 the disc begins to blow out from its right side. 63.3–63.5 the whole frame washes white (m: 75 % of pixels above 235). 63.6 the wash begins to recede.

### 13b · Fall to black · 63.6–64.8 · `2026.06` → `.07` (64.4) → `.08` (64.5) → `.09` (64.8)
- **Device: to fall.** The disc receding; terrain smearing past. **Claim:** leave the world.
- **Phases.** 63.6–64.0 the wash recedes; the disc sits top-down with a glowing rim. 64.0–64.4 the disc recedes to the lower left. 64.3–64.4 title and subtitle clear. 64.5–64.8 dive: terrain smears past. 64.8 black, with a thin beam.

### 14 · Navier–Stokes · 64.8–79.0 · `2026.09` lands 64.8, holds to 72.9; the day reel starts at the orb's burst, 73.4, legible from `.11` at 74.1
- **Strings.** Title "Navier–Stokes" (纳维-斯托克斯方程, literally "Navier–Stokes equation(s)"). Subtitle: "One of the Millennium Problems: AI delivers a proof, pending peer review." In the world: the equation "∂u/∂t + (u·∇)u = −∇p + νΔu + f"; "GPT-6 Astra" and "Gemini 3.8 Flash" beside the beam; "Proof complete" (证明完毕) with a block caret, and beneath it "Lean · No goals" (read at ×4, 74.67–74.87 s).
- **Device: to prove.** An equation that becomes a fluid, then a world. **Claim:** peer review, counted in days.
- **Phases.** 64.9–65.1 the HUD decodes on black. 65.0–66.5 the equation is typed above the head. 66.6–67.0 it brightens. 67.1–67.3 the glyphs scatter into particles. 67.3–67.7 they swirl into a tilted cloud. 67.7–72.9 the turbulent cloud drifts, two lobes. 72.9–73.3 it contracts into a glowing orb. 73.3 the orb whites out.
- **Phases, later.** 73.4–73.7 it bursts into radial streaks and the day counter starts. 73.7–74.1 "Proof complete" is typed beside the beam. 74.1–75.1 a burst of particles thins out. 75.1–75.6 voxel terrain with snowy peaks rises from below. 75.6–78.5 hold. 78.5–78.8 title and subtitle fade. 78.9–79.8 the terrain falls away.

### 15 · Credit · 79.0–82.8 · `2026.09.27` lands 79.7, then holds
- **Strings.** In the title's place: "Frames rendered in real time by code written by Claude Opus 5.5" (画面由 Claude Opus 5.5 编写的代码实时渲染). In the subtitle's place: "by YZ". In the world: "Claude Opus 5.5" in bold beside the head.
- **Device: to sign.** The beam alone with its red head. **Claim:** this film was rendered by code the model wrote.
- **Phases.** 79.1–79.2 the credit line decodes; "by YZ" follows at 79.5. 79.7 the bold label appears beside the head. 79.8–82.0 the beam holds. 82.1–82.4 the credit line and "by YZ" fade; the year fades by 82.9.

### 16 · Axis reveal · 82.8–89.4 · no year
- **Device: to reveal.** The beam revealed as the exponential curve, with the island disc as its last node. **Claim:** every moment sat on one curve.
- **Phases.** 82.8–83.2 the label fades; small model labels sit along the beam. 83.3–84.4 a small grey disc appears at the foot of the beam and travels up it, becoming the island. 84.4–85.3 the camera pulls back and the island recedes to the top of the line. 85.2–85.6 the line bends: its foot sweeps left into a flat base, and labels appear beneath it (1950, 1970, 1990, 2010 in white; 2026 in red). 86.0–88.8 hold on the whole curve: node markers along it, a dense column of tiny labels in the steep part.

### 17 · Loop · 89.4–91.3 · no year
- **Device: to loop.** The island disc growing into the opening terrain. **Claim:** the end is the start.
- **Phases.** 89.4–90.0 the island grows, seen from below. 90.0–90.2 the terrain rushes in with motion blur. 90.2–91.3 the opening glide. The last frame differs from frame 0 by about one frame of glide (m).

## The node change

Nine of the eleven boundaries from 6.3 to 47.5 keep one frame (m, confirmed on strips); AlphaGo → Transformer and
GPT-3 → ChatGPT are in the table for their last steps only (below). The year starts rolling and the old device begins
to leave within 0.1 s of each other, except at Compute Race → AlphaFold, where the year is already ticking. 0.1–0.2 s
later the old subtitle clears and the old title
fades, each in about 0.13 s, the subtitle first or together. Then 0.3–0.5 s of star-streak travel with the head
re-aiming. The new title decodes left to right, each glyph a vertical reel, in 0.2–0.3 s.

The last three do not keep one order. The new device, the new year and the new subtitle land within 0.7 s of one
another, and which of them is last varies: the year at the first three boundaries here (at AlphaGo together with the
device) and at AlphaFold, the subtitle at six others, and at Transformer the device and the subtitle land together. The year lands
0.1–0.9 s after it started: at once for a single year (2016 → 2017, 2017 → 2018), 0.5–0.9 s for a longer roll.
The frame is set out in `07_timeline/tracks.md`, § 3; the moment of each event is in `04_audio/sync.csv`, and
every arrival falls on a pulse of the music (`07_timeline/rhythm.md`).

| Boundary | Old device leaves | Year starts | Old sub clears | Old title fades | Travel | New title decodes | New device enters | New sub decodes | Year lands |
|---|---|---|---|---|---|---|---|---|---|
| Perceptron → Deep Blue | 6.4–6.6 | 6.3 | 6.4–6.5 | 6.4–6.6 | 6.4–7.2 | 6.9–7.1 | 7.1–7.5 | 7.0–7.2 | 7.2 |
| Deep Blue → AlexNet | 9.7–9.8 | 9.7 | 9.7–9.8 | 9.7–9.9 | 9.7–10.3 | 10.1–10.4 | 10.3 | 10.4 | 10.4 |
| AlexNet → AlphaGo | 11.8–12.0 | 11.9 | 11.9–12.0 | 11.8–12.1 | 11.9–12.1 | 12.2–12.6 | 12.4 | 12.4–12.6 | 12.4 |
| AlphaGo → Transformer | 15.0–15.6 | 16.4 | 16.3–16.4 | 16.3–16.4 | 15.5–16.6 | 16.7–16.9 | 16.1 outline, 17.1 shell | 16.9–17.1 | 16.5 |
| Transformer → GPT-3 | 18.5–18.7 | 18.6 | 18.5–18.6 | 18.5–18.6 | 18.6–18.9 | 18.9–19.1 | 18.9 | 19.1–19.2 | 18.7, then ticks |
| GPT-3 → ChatGPT | 19.7–19.9 | 20.5 | 20.7–20.8 | 20.7–20.9 | 20.4–21.0 | 21.0–21.3 | 20.7–21.1 | 21.1–21.4 | 20.9 |
| ChatGPT → Compute Race | 24.4–24.9 | 24.9 | 25.0–25.1 | 25.1 | 24.7–25.1 | 25.3–25.4 | 25.3–25.7 | 25.3–25.5 | ticking from 24.9 |
| Compute Race → AlphaFold | 29.3–29.5 | ticking | 29.3–29.5 | 29.4–29.5 | none; black 29.5–29.9 | 29.8–29.9 | 29.7 | 29.9–30.1 | 30.0 |
| AlphaFold → Reasoning | 33.6–33.9 | 33.7 | 33.7–33.8 | 33.7–33.9 | 33.7–34.1 | 34.1–34.3 | 34.3 | 34.4–34.5 | 34.2 |
| Reasoning → IMO Gold | 40.1–40.6 | 40.2 | 40.3–40.4 | 40.2–40.4 | 40.3–40.6 | 40.7–40.9 | 40.8 | 40.9–41.0 | 40.8 |
| IMO Gold → Self-Building | 46.7–47.0 | 46.7 | 46.7–46.9 | 46.7–47.0 | 46.8–47.1 | 47.4–47.6 | 47.3 dust, 47.6 solid | 47.7–47.8 | 47.5 |

Six changes do not fit the order:

- **1950 → Perceptron (3.5–4.1).** Nothing to clear. The launch is a ring of red circles round the head at 3.5; travel 3.5–4.0; title 3.6–3.9; subtitle 3.8–4.0; device 4.0–4.1; year lands 4.1. The year moves up into its settled place during this travel.
- **AlphaGo → Transformer and GPT-3 → ChatGPT.** The old device leaves 0.6–1.4 s before the year rolls, and a star field with nothing in it fills the gap. Transformer's outline starts being drawn before its year rolls.
- **Compute Race → AlphaFold.** No star streaks: the old HUD clears, a bright slab crosses, 0.3 s of black, 29.5–29.9.
- **Self-Building → world (54.1–57.9).** No travel and at first no title: the HUD clears at 54.1–54.3 and only the year remains for 3.2 s. The device comes first (sphere 54.2, island 55.8, prompt 55.9–56.5, terrain 56.7); the title decodes at 57.5–57.7, the subtitle at 57.8–57.9.
- **World → Navier–Stokes (64.3–65.2).** A dive replaces the travel. Title and subtitle clear at 64.3–64.4, black at 64.8, title 64.9–65.1, subtitle 65.1–65.2.
- **Navier–Stokes → Credit (78.5–79.8).** The old title and subtitle fade at 78.5–78.8 and no new title comes; the credit line takes the title's place at 79.1–79.2. Then the credit line and "by YZ" fade at 82.1–82.4, and the year by 82.9.

## The year odometer

The year is an odometer: a tween of the date shown through per-digit vertical reels. A turning reel matches no
glyph, which is why `hud.csv` prints `?` during a roll. Settled, a year is 4 glyphs 28 px tall spanning x
198–281; `2026.09` is 7 glyphs spanning 165–315; `2026.09.27` is 10 spanning 131–348: the row widens
symmetrically about x = 240 (m). It **holds** for a single-date event and **ticks** through a range for a
process (m from the legible runs of `hud.csv`, confirmed on HUD crops):

| Shown | From | To | Kind | Note |
|---|---|---|---|---|
| 2026 | 1.4 | 2.2 | hold | fades in; larger and lower than the settled row |
| roll to 1950 | 2.2 | 3.1 | roll | 0.9 s, backward |
| 1950 | 3.1 | 3.5 | hold | 0.4 s |
| roll to 1958 | 3.5 | 4.1 | roll | 0.6 s |
| 1958 | 4.1 | 6.3 | hold | 2.2 s |
| 1997 | 7.2 | 9.6 | hold | 2.4 s |
| 2012 | 10.4 | 11.9 | hold | 1.5 s |
| 2016 | 12.4 | 16.4 | hold | 4.0 s |
| 2017 | 16.5 | 18.6 | hold | 2.1 s |
| 2018 to 2022 | 18.7 | 20.4 | tick | five steps: 18.7, 19.0, 19.3, 19.6, 20.0 |
| 2022.11 | 20.9 | 24.8 | hold | 3.9 s |
| 2022.12 to 2024.09 | 24.9 | 29.8 | tick | monthly, 22 steps about 0.23 s apart; 2024.05 and 2024.08 are never legible |
| 2024.10 | 30.0 | 33.7 | hold | 3.7 s |
| 2025.01 | 34.2 | 40.2 | hold | 6.0 s |
| 2025.07 | 40.8 | 46.7 | hold | 5.9 s |
| 2026.02 to 2026.04 | 47.5 | 54.2 | tick | three uneven steps: 47.5, 48.3, 50.1 |
| 2026.05 to 2026.06 | 54.4 | 64.2 | tick | two steps, 54.4 and 55.2; 06 then holds 9.0 s |
| 2026.09 | 64.8 | 72.9 | hold | 8.1 s |
| 2026.09 → 2026.09.27 | 73.4 | 79.7 | tick | daily; legible from .11 at 74.1; a step every 0.2 to 0.4 s, and 0.8 s into the last |
| 2026.09.27 | 79.7 | 82.8 | hold | 3.1 s; the credit line fades at 82.1–82.4, the year by 82.9 |

- **A roll's length does not follow its distance** (m). A single step, a year or a month, takes 0.1–0.2 s. Three to eleven months take about 0.5 s, four to eight years 0.5–0.65 s, six to seven months 0.6–0.75 s, fifteen years 0.8 s, and 39 to 76 years 0.9 s. The day reel turns without pause, slowing from a step every 0.2 s to one every 0.4 s, and 0.8 s into the last.
- **Ticks are locked to events, not to a metronome.** Self-Building steps when a new model appears (48.3, 50.1). The day reel starts at the orb's white-out (73.3) and eases into its last value (79.7).
- **The opening is the exception.** The year fades in at 1.4, then grows and slides down: by 2.1 its glyphs are 45 px tall and 128 px wide, centred at y ≈ 187, against 28 px, 84 px and y ≈ 106 when settled (m). It rises back into place during the first forward travel, 3.6–3.9.
- **A `?` is not always a roll.** The reader loses the string when a bright device fills the frame (the Go board at 13.3–14.5, the daylight world after 58.5). The strips show `2016` and `2026.06` holding through those.

## Text inside the world

| Scene | String (English rendering) | Look | On screen |
|---|---|---|---|
| AlexNet | tabby cat, Egyptian cat, lynx, each with a bar | bold label and bar | 11.3–11.9 |
| Transformer | *Attention Is All You Need* | bold italic serif, small | 17.2–18.5 |
| ChatGPT | "Can machines think?" / "That depends on how we define 'thinking'." | sans, typed with a red caret | 21.1–24.4 |
| Reasoning | *Wait.* | bold italic serif | 36.7–38.6 |
| IMO Gold | A B C D E F H M N P Q Γ | italic serif, one letter a point | 40.9–46.7 |
| Self-Building | "Claude Opus 4.6 · GPT-5.3-Codex", "Gemini 3.1 Pro", a third label | small sans | 47.6–56.0 |
| 12b | "Make me a Minecraft" | sans, typed with a red caret | 55.9–57.4 |
| Navier–Stokes | ∂u/∂t + (u·∇)u = −∇p + νΔu + f | italic serif of one face, typed | 65.0–67.0 |
| Navier–Stokes | "GPT-6 Astra", "Gemini 3.8 Flash"; "Proof complete" and a block caret; "Lean · No goals" beneath | small sans; bold CJK; monospace | 64.9–79.8 |
| Credit | "Claude Opus 5.5" | bold sans beside the head | 79.7–83.2 |
| Axis reveal | 1950 1970 1990 2010 in white, 2026 in red; a column of tiny labels | monospace | 85.5–88.8 |

## What the capture cannot decide

- Small labels: the third Self-Building label, two labels stacked on the beam near 79.0–80.0, and a small label right of the beam from about 75.0.
- The stroke-by-stroke order of the IMO figure after its second circle, and the two white squares at 44.4 and 44.8 (a drawing cursor, inf).
- Whether the 1950 stop is a node or only a pause: it has a year and no title or device.
- Whether the island falls or the camera drops away at 2.0–2.2 (only the relative motion is on screen), and the identity of the slab that passes at 2.6 and of the small blue-white glow at the foot of the beam at 56.0–57.0.
