# Camera — how the one take is made

- **Scope.** How the camera moves, scene by scene, and how it carries the film from one scene to the next without a cut. Times are seconds from the first frame (capture clock). Pixels are capture pixels of the 480 × 852 frame (× 2.25 for 1080 × 1920).
- **Sources.** `03_motion/camera.csv`, `frames.csv` and `hud.csv` (*measured*); exact-time strips from `09_scripts/stills.py` (*still*); and two tables flagged `stars` (*measured*): `03_motion/stars.csv`, from `09_scripts/star_drift.py` — the signed drift of the star dots between consecutive frames (phase correlation of the high-passed world region) in each gap between devices, and the loop seam, the last frames against the first; and `03_motion/head_runs.csv`, from `09_scripts/beam_head.py` — where the head parks, and the moves between. *Inferred* marks a reading.
- **How to read the speeds.** "Content" is what the picture does on screen. Content moving *down* means the camera rises or the device sinks: from one camera the capture cannot tell which, and a rebuild only needs the relative motion. Content is in px/s at the frame centre. Zoom is the %/s change of the picture's scale (positive: it grows). Roll is in °/s (positive: clockwise). `ok` counts frames with `inliers ≥ 0.5` among the frames of a phase. Speeds are means over the passing frames; a peak follows in brackets where a spike hides behind the mean. In every table, speeds and positions are *measured* and looks are *still*, unless a cell says otherwise.

## The big picture

One camera does three things. It **holds still while a device performs**. It **hops to the next device with a half-second warp that is mostly an overlay**. And about a dozen times it **really moves**: lifts and drops, the fall after the flash, and the ending.

- **It holds far more than it travels.** 1,660 of 2,738 frame pairs fit one shift-scale-roll move. The long scenes pass on every frame with no motion at all: ChatGPT 21.4–24.4, IMO Gold 41.3–46.6, black hold 65.0–66.7, the curve 86.3–88.3. Their device does the moving. (*measured*)
- **Between scenes the world stands still.** In seven of the thirteen scene changes the star dots drift under 1 px per frame. What travels is a layer of streaks redrawn every frame, the old device flying out, the new one flying in, and the beam's head. (*measured* `stars`; *still* on consecutive native crops at 3.7 s and 10.0 s)
- **Real travel is vertical.** Where the picture truly streams, it streams up or down at 230–900 px/s, and the stars turn into rain that lies along the motion. (*measured*)
- **Scale changes only at the turns.** Inside the history scenes the picture scales by ×0.8–1.4 over whole seconds. The two large changes are the last: the reveal and the dive (§5). (*measured*, compounded frame by frame)

## 1. The vocabulary: eight moves

| Move | What it looks like | In `camera.csv` | Typical speed | Where it is used |
|---|---|---|---|---|
| **Hold**, often with a slow push | Nothing moves but the device. HUD, beam head and stars sit still. | `inliers ≥ 0.9`, `dx`, `dy` under 0.3 px/frame, zoom 0 to +0.17 %/frame | under 5 px/s; push +2 to +5 %/s | 5.0–6.3, 12.7–13.1, 21.4–24.4, 38.3–40.1, 41.3–46.6, 65.0–66.7, 86.3–88.3 |
| **Warp between scenes** | 0.2–0.5 s of streaks while the old device flies out and the new one in. Star dots stay put. | no passing rows; `coh` rises to 0.4–0.7 for dashes, above 0.9 for rain | devices 400–1,500 px/s, peaking at 2,800 (read on the beam's head); stars under 30 px/s | nearly every scene change, 3.5–47.5 |
| **Lift or drop** | The whole picture streams vertically. Stars become streaks along the motion. | `dy` over 7 px/frame; zoom near 0; `coh` above 0.6, `ori` near 90 for vertical travel | 230–900 px/s | 10.4–11.8, 14.7–16.0, 17.8–18.6, 24.4–24.8 |
| **Lateral glide** | The picture slides sideways, often with a slight roll. Stars stay dots. | `dx` 2–8 px/frame, roll ±0.1–0.35 °/frame, plenty of passing rows | 70–250 px/s; roll 2–10 °/s | 7.6–9.7, 37.2–38.1, 50.4–53.3, 55.1–55.7, 67.8–70.5 |
| **Dive or punch-in** | The picture magnifies fast, usually with travel. | zoom over +1 %/frame (peak +14) | +35 to +270 %/s; roll to ±60 °/s | 13.4–13.6, 36.4–36.7, 46.7–47.1, 78.4–81.2, 88.4–90.4 |
| **Pull-back** | The picture shrinks toward a fixed point and the device is seen whole. | zoom under −0.5 %/frame (peak −8.7) | −17 to −80 %/s in scenes; −169 %/s sustained in the warp | 1.9–2.2, 4.5–5.0, 12.5–12.6, 34.5–35.6, 62.5–63.2, 73.9–77.8, 82.3–86.3 |
| **Whip with roll** | The picture swings across and turns at once. One damped wobble. | `dx`, `dy` 15–130 px/frame, roll 2–6 °/frame | 600–3,800 px/s; roll 24–195 °/s | 63.5–64.7 (after the flash); 61.0–62.5 (the sky) |
| **Fly-through** | A real 3D camera over voxel terrain; parallax everywhere. | no passing rows although `diff_world` is 0.08–0.11 | near terrain about 150 px/s downward | 0.0–1.5, 56.9–62.6, 90.3–91.3 |

## 2. Per scene

Speeds are *measured*. "Seen" is *still*. `stars` marks a shift read from `stars.csv`, used where the fit has too few passing rows. Strips confirmed the numbers wherever they looked odd: the fan at 6.55–6.85, the rise at 14.7–16.0, the tunnel, both whips, the warp and the dive.

| # | Scene | Phase (s) | Move | Content x, y (px/s) | Zoom (%/s) | Roll (°/s) | ok | Seen; what holds still |
|---|---|---|---|---|---|---|---|---|
| 0 | Opening world | 0.0–1.5 | fly-through: forward glide with a slight right turn | 0, +150 at first; then left and down, up to −210, +150 (noisy) | — | — | 6/45, unreliable | no HUD until 1.4 s; sandy mountain leaves left by 0.9 s |
| 0 | | 1.5–1.9 | drop back to show the island whole | one frame passes | | | 1/13 | underside columns come into view; a thin line hangs below the disc |
| 0b | Rewind | 1.9–2.2 | fast pull-back | +9, −255 (peak 440) | −129 (peak −227) | −3 | 3/10 | disc recedes and tumbles out lower-left; black from 2.2 s |
| 0b | | 2.2–3.5 | hold | −11, +7 | +4 | 0 | 14/40 | vertical beam at x = 240; year rolls 2026 → 1950; head swells at (144, 461) from 3.2 s |
| 1 | Perceptron | 3.5–4.5 | warp in | — | — | — | fails | ring burst at the head; head sweeps down-left; discs and slab fly in |
| 1 | | 4.5–5.0 | arrive and settle | +76, +166 (peak 685) | −57 | +3 | 10/16 | slab overshoots and settles by itself |
| 1 | | 5.0–6.3 | hold | +5, +1 | −1 | 0 | 39/40 | head parked at (238, 671) from 5.3 s |
| 2 | Deep Blue | 6.3–6.5 | old device leaves | −76, −35 | +17 | 0 | 4/7 | discs and slab flung up-left |
| 2 | | 6.5–7.6 | warp, then the board rises from below | — | — | — | 1/33 | head whips to the upper-right corner and back left |
| 2 | | 7.6–9.7 | push-in and slide | +72, −41 | +17 (×1.42) | −2 | 63/64 | board's far edge; head parked at (150, 360) to 7.9, then carried right and up at 163 px/s |
| 3 | AlexNet | 9.7–10.4 | leave, warp, photo arrives | — | — | — | fails | board tips away up-right under blur; head sweeps out the bottom |
| 3 | | 10.4–11.8 | lift, then reverse | −7, +384 (peak 1,053) to 11.7; at 11.8, −195, −470 | +3 | +1 | 32/43 | photo, feature maps and labels sink; star dots fall too, about 10 px/frame |
| 4 | AlphaGo | 11.9–12.6 | drop; board rises from below | +86, −284 | −77 | −2 | 4/22 | head rises from bottom-left to (279, 179) in 0.5 s |
| 4 | | 12.7–13.4 | hold, then slow push | −3, +1 (to 13.1); then −42, +21 | +2; then +50 | 0 | 22/22 | head parked at (277, 179), the end of the subtitle |
| 4 | | 13.4–13.6 | dive with roll | +302, −114 (peak 1,077) | +144 | −24 | 6/7 | board surface rushes up |
| 4 | | 13.6–14.7 | skim, then hold | +20, −607 (14.2–14.4); then +9, −2 | +1; then 0 | −1 | 13/34 | grazing shot of stones; head parked at the right edge (479, 299) 14.4–14.7 |
| 4 | | 14.7–16.0 | rise: content falls down-left | −209, +506 (`stars`) | −6 | +4 | 7/39 | board drops away below; head carried out the bottom; rain tilted along the motion |
| 5 | Transformer | 16.1–17.7 | rise eases out, then near-hold | −113, +333 (to 16.5), then +24, −3 | −12; then −3 | −1; then 0 | 14/49 | dashed dome outline drawn 16.1–16.5; shell weaves in 17.1–17.7; head at (150, 460), then (277, 466) |
| 5 | | 17.8–18.6 | rise past the dome | +69, +225 | −1 | −3.3 | 23/25 | eases from +450 to +90 px/s; dome seen from above by 18.6 |
| 6 | GPT-3 | 18.7–20.6 | still | under 22 (`stars`) | — | — | fails | column grows upward past a climbing head; rain overlay throughout |
| 7 | ChatGPT | 20.7–21.3 | panel scales in; camera still | −16, −1 | +4 | 0 | 4/19 | head free-falls from (256, 36) to (85, 613) in 0.5 s |
| 7 | | 21.4–24.8 | hold with slow push, then the panel drops | 0, +2; then +4, +453 (peak 1,107) | +2.6 (×1.07); then +10 | 0 | 100/103 | head parked at the input field (83, 616); star dots fall with the panel, 501 px/s |
| 8 | Compute Race | 25.3–25.6 | tunnel arrives | — | — | — | fails | head enters from the left at about 490 px/s |
| 8 | | 25.5–29.4 | locked inside the ring | fit says +415, −136 | fit says +142 | fit says −26 | 10/118 | *inferred*: a treadmill of racks, not a camera move. The fit compounds to ×316, yet the dark opening stays at x 199–215, y 444–459. Head parked at (174, 426) 26.2–27.3 |
| 9 | AlphaFold | 29.4–31.0 | tunnel flung off; chain drawn; hold | +3, +3 | +1 | 0 | 16/49 | head rises 352 px to (79, 471) and parks |
| 9 | | 31.0–34.4 | near-hold, then release | +5, −8 (peak 121); then −111, +8 | +4 (peak +17); then +4 | 0; then +2 | 67/103 | chain folds by itself; head tracks right to (407, 453); tangle drops out lower-left |
| 10 | Reasoning | 34.5–35.6 | pull-back while the tree grows | −20, +70 | −17 (×0.83) | 0 | 34/34 | head near the root (133, 469) |
| 10 | | 35.6–38.1 | punch, then glide right | −190, +82 (36.4–36.7); then +100, −29 (37.2–38.1) | +78; then −27 | +2; then −1 | 76/76 | blurred at 36.5; tree shifted left in frame |
| 10 | | 38.3–40.1 | hold | 0, +2 | 0 | 0 | 55/55 | head rides right at 86 px/s, parks at (312, 467) from 38.9 |
| 11 | IMO Gold | 40.1–41.3 | punch; tree shatters; head returns | −65, +119; then −9, −12 | +42; then −3 | 0 | 16/37 | vertical streaks are the tree's own lines; head out the bottom and back up to point A (121, 481) |
| 11 | | 41.3–46.6 | hold with a very slow push | −3, +2 | +2 (×1.13) | 0 | 160/160 | head creeps from (113, 482) to (47, 496), at most 27 px/s |
| 12 | Self-Building | 46.7–47.1 | fling | +180, +234 | +42 | 0 | 3/13 | figure enlarges and flies off up-left |
| 12 | | 47.6–50.4 | hold while the stack sinks in steps | +6, +38 (peak 470) | +1 | 0 | 76/85 | head rides up steadily at 175 px/s (47.6–48.9), then right along the top |
| 12 | | 50.4–53.3 | glide right, then back | +102, +91; then −25, +38 | +3; then +5 | −3.4; then +1.6 | 78/88 | solids and labels slide with the frame |
| 12b | (no title) | 54.2–56.9 | sphere fills the frame; glide left with roll; dive onto the island | −226, +112 (55.1–55.7) | −3; the dive +86 | +10 | 11/82 | ring forms, island precipitates; sky turns from black to dusky purple |
| 13 | One sentence, one world | 56.9–59.8 | prompt typed at the head, then low fly-through | — | — | — | fails | terrain streams down and outward; trees and mountains rise as they pass |
| 13 | | 59.8–62.6 | crane up, pull back to bare sky, roll, rush forward | −582, −566 (61.0–61.7); then −465, −339 | −29; then −21 | −6; then +24 | 12/85 | island shrinks to a strip and goes; a white disc sweeps to the left edge in 0.5 s; terrain rushes back in, blurred |
| 13 | | 62.5–63.2 | rise: disc revealed | −20, −147 | −39 (×0.67) | +1 | 22/22 | round island against black space |
| G | White flash | 63.3–63.6 | none | — | — | — | — | the disc blows out and returns; the whip begins at 63.5, before the white has gone |
| 13b | Fall to black | 63.5–64.7 | whip with roll | −1,470, +762 (peak 3,844) | +5 | +87 (peak 195) | 32/37 | three swings, left, right, left: the disc turns from top-down to side view; blurred pass through terrain at 64.6 |
| 13b | | 65.0–66.7 | hold on black | −1, 0 | 0 | 0 | 52/52 | head at (225, 532); model names typed beside the beam |
| 14 | Navier–Stokes | 66.5–70.5 | hold while the equation types, then sideways track | −24, +4; then −120, +56 | +7; then +2 | +2; then +6.3 | 86/121 | cloud band keeps its place; head at the right edge |
| 14 | | 70.5–73.6 | cloud condenses to orb; white-out; radial burst | — | — | — | 1/94 | 73.35–73.6: particles radiate from the centre, an explosion rather than travel |
| 14 | | 73.9–78.4 | pull-back down the beam, then hold | +19, −151 (peak −320); then −7, +22 | −22 (×0.42; peak −58); then +4 | 0 | 135/136 | content rises toward a point above the frame; terrain enters below at 75.2 |
| 15 | Credit | 78.4–81.2 | climb up the beam: content falls | −60, +325 (peak 687) | +42 (×3.3; peak +82) | +1 | 84/85 | terrain drops out below by 79.6; head descends steadily at 237 px/s |
| 15 | | 81.2–82.3 | hold, then pull-back | 0, +5; then +165, −67 | 0; then −52 | 0; then +1 | 34/34 | head parked at (101, 443), then slides to (237, 427) |
| 16 | Axis reveal | 82.3–83.9 | pull-back, accelerating | +6, −85 | −64 (×0.34) | 0 | 47/49 | head parked at (236, 426), the fixed point; HUD fades 82.3–83.0 |
| 16 | | 83.9–86.3 | the warp, then ease out | +249, −751 (peak −1,030); then +44, −152 | −169 (peak −262; ×0.052); then −41 (×0.69) | 0 | 62/73 | content rushes up, vertical streaks; orbs climb the beam; island disc enters below; line bends into a J at 85.3–85.7 and relaxes into the curve |
| 16 | | 86.3–88.3 | hold | 0, −1 | −1 | 0 | 61/61 | whole curve on screen; no HUD, no beam head |
| 17 | Loop | 88.4–90.4 | dive: content rushes down | −116, +342 (peak 1,355) | +80 (peak +427; ×57) | 0 | 38/61 | zoom rate doubles every 0.2 s, from +3 to +270 %/s; disc fills the frame by 90.1; blurred pass through the canopy 90.2–90.4 |
| 17 | | 90.4–91.3 and the seam | level out into the opening glide | +2, +700 easing to +390; then 0, +150 | +52; then +26 | +2; then −7 | 11/26 | slows 22 → 21 → 19 → 17 → 15 → 13 px/frame over the last 0.2 s (`stars`), 6.6 across the seam, 5 on the opening's first pair: the content is continuous, and the speed nearly so |

**Where the skeleton moves** (*measured*, confirmed *still*): the rewind's camera move starts at 1.5 s, not 2.0, and the island is gone by 2.2 s; AlphaGo's dive is 13.4–13.6 s, and a skim (13.6–14.4) and a hold (14.4–14.7) follow it; the credit's climb starts at 78.4 s, not 79.0, and its line is typed from about 78.8 s; the loop's dive starts at 88.4 s, inside the skeleton's "axis reveal", and the still hold on the curve is 86.3–88.3; and there is no radial fan at 16.1–16.3, where those dashes are the dome's outline being drawn.

## 3. Transitions: what happens in the gaps

A gap lasts 0.3–1.0 s. In it the beam's head darts to where the next device will be, the old device is flung off, a streak layer flickers, and the new device arrives from an edge (*still*). Star drift is the median per frame (`stars`).

| Gap (s) | Streaks (*still*) | Star dots (px/frame) | Old device | Beam's head |
|---|---|---|---|---|
| 1.9–2.4 opening → rewind | the island's own columns stretch vertically | not measurable | island disc recedes, tumbles out lower-left | absent until 2.4 |
| 3.5–4.0 rewind → Perceptron | diagonal dashes rising to the right, about 15°–20° | 0.9 | none (black) | leads down-left, peak 1,400 px/s |
| 6.4–7.2 Perceptron → Deep Blue | dashes, then a fan converging on the upper-right corner (6.55–6.85) | 0.3 | discs and slab flung up-left in 0.2 s | whips to the upper-right corner, back across to the left |
| 9.7–10.3 Deep Blue → AlexNet | diagonal dashes, about 20° | 0.6 | board tips away up-right under heavy blur | sweeps down-left out of the bottom |
| 11.8–12.5 AlexNet → AlphaGo | vertical rain | not separable: the stack fills the frame | stack leaves upward | rises from bottom-left, 1,130 px/s |
| 15.7–16.4 AlphaGo → Transformer | rain tilted along the motion | 18: falls at (−209, +506) px/s, easing | board drops away below | carried out the bottom; dome outline drawn 16.1–16.5 |
| 17.8–18.9 Transformer → GPT-3 (no gap: a rise) | rain | 9: falls | dome sinks below | carried down-right with the dome |
| 20.0–20.7 GPT-3 → ChatGPT | rain overlay | 0.5 | column leaves upward | free-falls from the top, 1,130 px/s |
| 24.4–25.4 ChatGPT → Compute | rain | 17 with the panel, 1.5 after it has gone | panel drops out the bottom | goes with the panel, returns from the left |
| 29.4–29.9 Compute → AlphaFold | tunnel flung off as a streaked mass, then rain | 0.4 | tunnel torn away in 0.2 s | at the left edge, then up to the chain's start |
| 34.0–34.4 AlphaFold → Reasoning | rain | 3 leftward while the tangle leaves | tangle drops out lower-left | dips to the bottom, rises to the root |
| 40.2–41.0 Reasoning → IMO | the tree's own lines stretch into vertical streaks, then rain | 0.5 | tree collapses | out the bottom, back up to point A |
| 46.8–47.5 IMO → Self-Building | rain | 0.5 | figure enlarges, flies off up-left | out the bottom-right, back up |

- **When they fall like rain.** (*still*) Whenever the content streams vertically: the lifts (10.4–11.8, 17.8–18.6, 24.4–24.8), the drop at 11.8, the rise at 14.7–16.0, and the two axial moves at the end (up in the warp, down in the dive).
- **When they point sideways.** (*still*) Twice only: dashes about 15°–20° rising to the right, redrawn every frame (3.5–4.0, 9.7–10.3). In both the head darts to the lower left and the new device comes in from the upper left, as if the camera had swung in from the upper right. The star dots do not move — the sky is at infinity or on the screen layer, so a swing would not show in them.
- **When they radiate.** (*still*) Three times: the fan converging on the upper-right corner at 6.55–6.85, with the beam pointing at that corner; the racks of the tunnel, which stream outward from the ring's centre for 3.8 s while the ring holds still; and the orb's burst at 73.35–73.6, which is an explosion, not travel.
- **How streaks relate to travel** (*inferred*). They take the beam's line, not the old device's: the head leads, the old device is flung another way, and the streaks lie along the head's path or point where it is going. The streak layer is an overlay; the travel under it is the camera's ride along the line. The star dots' stillness measures the sky — at infinity or on the screen layer, a ride does not displace it — and not the camera: the earlier reading, *the travel is an overlay, not a camera move*, is withdrawn (2026-11-26). What supports the ride: the reveal turns the line into the curve face-on ([`../07_timeline/axis.md`](../07_timeline/axis.md), *The closing curve*), and each station is framed into the same width band with pushes of ×1.07 to ×1.42 (§5), which is what a camera keeping its offset to the station gives. The ride's own path stays *inferred*.

## 4. What stays fixed

**The HUD never moves.** The year is centred at x = 240 in all 1,770 frames where every digit is legible (the ink box wavers by a pixel or two), through Deep Blue's push-in, AlphaGo's dive and roll, the fall's whip and the warp. The title's bottom row is 171–172 and the subtitle's band is 174–199 in every settled frame (*measured* from `hud.csv`). The HUD is absent at both ends of the loop: it fades in at 1.4 s and out at 82.3–83.0 (title and subtitle clear at 82.3, the year fades 82.8–83.0).

**The beam is not HUD.** Its line runs from the head off to an edge of the frame, and it travels with the world. But its head parks for most of every scene, on a point that belongs to the device (*measured* from `tip_x`, `tip_y`; the "On" column is *still*):

| Parked (s) | Head at (x, y) | On |
|---|---|---|
| 2.7–2.8; 3.2–3.4 | (233, 418); (144, 461) | black space; it swells there before the ring burst |
| 5.3–6.2 | (238, 671) | below the Perceptron slab |
| 7.6–7.9 | (150, 360) | just above the chessboard's back rank, left |
| 12.7–13.1; 14.4–14.7 | (277, 179); (479, 299) | the end of the subtitle line; the right edge of the frame, above the board |
| 21.3–24.1 | (83, 616) to (77, 628) | the left end of the chat input field |
| 26.2–27.3 | (174, 426) | beside the tunnel's dust core |
| 30.1–30.4 | (79, 471) | below the chain's left end |
| 38.9–40.1 | (312, 467) | the search front, beside the goal |
| 41.3–46.6 | (113, 482) to (47, 496) | point A |
| 65.0–66.7 | (225, 532) | the centre of black space: the origin |
| 81.2–81.6; 82.3–83.4 | (101, 443); (236, 426) | beside its own credit label; the fixed point of the pull-back |

- **How it re-aims** (*measured*). A dart lasts 0.2–0.5 s, covers 100–600 px, and runs at a mean of 400–1,500 px/s, peaking at 600–2,800 px/s. Its line thickens into a pink band while it moves (*still*). Twice it rides instead: up at 175 px/s (47.6–48.9) past the solids being built, down at 237 px/s (79.3–81.2) to the credit label.
- **It leaves and comes back.** (*measured*) Out the bottom and back up at 9.8–10.7, 40.1–41.3 and 46.7–47.5; out the top and back down at 19.6–21.3.
- **It is world-fixed only sometimes.** (*measured*) In Deep Blue's push (8.0–9.8) it moves with the content but about twice as fast in x. In the axis pull-back (82.3–83.4) it holds its screen position while everything shrinks toward it.
- **It is absent when a world takes over.** (*measured*) A head is tracked in 1,716 of 2,739 frames, in 56 stretches. The longest absences are 57.1–64.7 (the world scene, the flash, the fall: at 58.0 the beam is a white line pointing out of the top, *still*), 69.5–73.4, 51.4–55.0, and after 85.7 for good.

## 5. The arc

- **The opening is a miniature of the ending** (*still*; the identification of the line is *inferred*). The film starts at ground level on an island, with no HUD. At 1.5 s the camera drops back until the island is a whole disc hanging at the top of a thin vertical line. At 1.9–2.2 s it pulls back once more and the island falls away into black. That line is the steep part of the curve, shown 82 s before it is named.
- **The subject grows and the camera keeps its distance.** Slab, board, photo, board again, dome, column, panel: each sits in empty space and fills about half to four fifths of the frame's width (*still*). The camera stays in front and only nudges in: ×1.42 on Deep Blue, ×1.13 on IMO Gold, ×1.07 on ChatGPT (*measured*).
- **Inside, then macro, then ground again.** (*still*) Compute Race is the first time the camera is inside the device rather than in front of it. AlphaGo's skim is the only macro shot. At 55.1–56.9 the objects have become spheres and a world, and the camera dives to ground level for the second time.
- **The world scene repeats the opening and answers it.** (*still*; *measured*) A fly-through at ground level, a crane up, a pull-back until the island is a whole disc (×0.67), then the flash and a fall past it.
- **The longest travel runs along the beam, and the widest shot is the last but one.** (*measured*) Down it (73.9–78.4, ×0.42), up it (78.4–81.2, ×3.3). Then the pull-back to the whole curve compounds to about ×1/75 over 82.3–86.3 s, followed by two seconds of perfect stillness.
- **The loop closes on the same island, and the seam is clean in position** (*measured*, `stars.csv`). The dive compounds to ×57 over 88.4–91.3 s, passes through the canopy and levels out. The last frame differs from the first by 21 luma units on the world region, inside the 17–30 of the opening's first pairs. It slows as it lands, 22 → 13 px/frame over the last 0.2 s, then 6.6 across the seam and 5 on the opening's first pair. The step at the seam is about three frames' worth of that slowing: small beside the dive's 500 px/s, but not zero, so the speed is not quite continuous.

## For our rebuild: eight rules

1. **Hold the camera while the device works.** A scene is a still frame with a slow push of 2–5 %/s at most. Put the motion in the device and in the beam's head.
2. **Keep two anchors: the HUD and the parked head.** The HUD never moves. The head parks on a point that belongs to the device, and re-aims in 0.2–0.5 s at 400–1,500 px/s, leaving and re-entering by an edge.
3. **Ride the line between stations, and keep the sky still.** The change is the camera's travel along the line the head rides — 0.2–0.5 s of ride — and the streak layer is its overlay. Star dots stay where they are because the sky is at infinity, not because the camera stands still (corrected 2026-11-26).
4. **Save real travel for vertical moves.** Lifts and drops at 230–900 px/s, with rain drawn along the direction of motion.
5. **Spend roll rarely.** 2–10 °/s in glides, −24 °/s once in AlphaGo's dive, +87 °/s once in the fall after the flash. Everything else is roll-free.
6. **Pull back to reveal, dive in to commit, and ease both.** The final pair is about ×1/75 over 4.0 s and ×57 over 2.9 s, with a two-second dead hold between them.
7. **Make the loop a landing, not a cut.** End with a dive that decelerates into the first frame's glide, and keep the HUD off both sides of the seam.
8. **Keep the large scale changes for the turns.** Inside a scene, at most ×1.4. The big ones belong to the island seen whole (1.9–2.2, 62.5–63.2) and to the curve (82.3–91.3).

**What the capture cannot decide.** Whether the camera or the device moves in the lifts and in GPT-3 (18.7–20.6), where the star dots are still but the column has parallax; the roll rate on the empty sky at 61.0–62.5, where six frames pass and the white disc's path shows a turn but not its rate; and what that white disc is (sun, moon or orb).
