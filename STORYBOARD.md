---
format: 1080x1920
duration: 91.3s
message: "Our film is AI's acceleration told as a ledger of dated claims, ending on a proof the world has not yet checked"
arc: The island → the rewind → Our games → The field → The proof → the credit → the curve → the island again
audience: people who argue about how fast AI is moving
mode: collaborative

acts:
  - Our games · slots 2–5 · frames 112–496 · 12.800 s
  - The field · slots 6–10 · frames 496–1120 · 20.800 s
  - The proof · slots 11–18 · frames 1120–2432 · 43.733 s
  - Frame · slots 0, 1, 19–21 · frames 0–112, 2432–2739 · 3.733 s + 10.233 s

clock:
  fps: 30
  frames: 2739
  seconds: 91.3000
  curve: {K: 0.021541, span: 76.75, form: "x(u) = (e^(Ku) − 1) / (e^(K·span) − 1)", anchor: "1990 at x = 0.32"}
  density: {form: "rho = 1 + R·x^2", R: 3.5, p: 2}
  grid: {bpm: 112.5, pulse_frames: 16, bar_frames: 64, phase: 0}
  quantise: whole pulses, floor 5
  residuals: {frames: 0, seconds: 0.0000}
  windows_frames: [64, 48, 112, 80, 96, 96, 112, 112, 128, 128, 144, 144, 144, 160, 160, 160, 160, 160, 224, 96, 160, 51]
  reserves: {0: 64, 1: 48, 2: 112, 18: 224, 19: 96, 20: 160, 21: 51}

gates:
  - {id: g01, kind: white, slot: 16, frames: "2039–2047 (last 9)", colour: paper}
  - {id: g02, kind: black, slot: 17, frames: "2196–2207 (last 12)", colour: dip}
  - {id: g03, kind: hud-fade, slot: 20, frames: "2528–2548 (first 21)", action: "year and both lines leave"}

sound_map:
  grid: {pulse: 0.5333s, bar: 2.1333s, accent: every pulse equal, no downbeat}
  mix: {lufs: -14, true_peak: "-1.0 dBTP", source: "full render"}
  events:
    - {kind: arrival, where: "one per node, on the node's first frame", layers: "bed accent + transient"}
    - {kind: departure, where: "one per node, on its last frame", layers: "transient"}
    - {kind: dart, where: "the head's re-aim across a node boundary", layers: "transient, quiet"}
    - {kind: decode, where: "slots 4, 8, 10, 11, 12, 18 where a figure resolves", layers: "transient + sparse accent"}
    - {kind: gate, where: "slots 16 and 17, the two gates", layers: "step, no ramp"}
    - {kind: fold, where: "slot 10, the chain folding", layers: "transient"}
    - {kind: burst, where: "slot 2's ring, slot 18's radial burst", layers: "transient + accent"}
    - {kind: last-node, where: "slot 18, its arrival", layers: "bed accent + transient, the loudest"}
    - {kind: loop, where: "the seam, 2739 → 0", layers: "nothing added; the bed's last pulse is the first"}

credit:
  - "Built with HyperFrames and AI coding assistance."
  - "Every claim checked against its source."
---

The node table is the design's (`stages/stage1/design/choices.md`, C7–C28), with every date,
figure and sentence copied from it and none retyped. The windows come from the clock (C29) and
are recomputed, not typed. One block per node, in time order. `mark` is what we did to the
reference's scene: kept, changed or replaced.

## Frame 0 — World

- status: outline
- scene: A voxel island at dawn, flown at ground level with no HUD; the year 2026 fades in at 1.4 s
- window: 0–64 (64 f, 2.133 s) · 0.000–2.133 s
- mark: kept
- claim: No copy. The HUD reads 2026 from 1.4 s.
- device: the island — block hills, block trees, sandy cliffs, a cone of strata below
- verb: reveal
- camera: fly forward with a slight right turn to 1.5 s, then a fast pull-back with radial blur to 1.9 s; the island is a whole disc with the beam's line under it; the sky is still throughout
- joins: hands to Frame 1 with the island leaving the shot up-left and the frame going black
- source: none — this is a scene of the world, and makes no claim (K12 clear)

The destination before the journey: the state the loop lands in, shown eighty-nine seconds before
the film can say why it matters. The line under the disc is the steep part of the curve, unnamed.

## Frame 1 — Rewind

- status: outline
- scene: The island recedes and tumbles out lower-left; in the rewind's first third its underside, a strata slab, tumbles past; backward star streaks; at about 0.8 s into the rewind a grid slab with white rings flashes past in reverse; the beam's red head
- window: 64–112 (48 f, 1.600 s) · 2.133–3.733 s
- mark: kept
- claim: No copy. The year rolls 2026 → 1950. The reversed grid slab at 0.8 s is the only later device in the shot.
- device: the same island, leaving; its underside as one strata slab; one reversed Perceptron grid slab; the beam's head swelling before the ring burst
- verb: rewind
- camera: fast pull-back, ×0.34 over 0.3 s; a hold on black with a vertical beam at x = 540; the head left of centre
- joins: arrives from Frame 0's drop, leaves into Frame 2's warp as the head bursts
- source: none — a transition, no claim (K12 clear)

Time runs back to the origin. This is not a recap montage: the only later device that appears is one reversed Perceptron grid slab at 0.8 s into the rewind; the rest is the island's underside and star streaks. The year counting down is the film's only backwards motion, and the only place the film admits it is a story being told from the end.

The original's cold open is 3.5 s / 105 frames; ours is 3.733 / 112, the 112.5 bpm grid's seven pulses. The order and content are the original's; the seven frames are the clock's, not a new scene.

## Frame 2 — Perceptron

- status: outline
- scene: A grid slab waiting at its station in space, two clusters of ring-nodes; the head bursts at the origin and dashes into it
- window: 112–224 (112 f, 3.733 s) · 3.733–7.467 s
- mark: changed
- claim: 1958 · "Perceptron" · "Failed guesses correct its weights until it sorts."
- device: grid slab, two ring-node clusters wired across it
- verb: fire
- camera: the head bursts at the origin and dashes; the camera follows it into the slab, which was waiting at its station; a draw-back to the station, then a close-up at ×2 with a creep of −1 %/s
- joins: arrives out of the rewind's stand close on the head; leaves as the head dashes on and the camera follows, the slab left behind on the line
- source: Cornell news of the 1958 demonstration, 2019-09-25 · https://psychology.cornell.edu/news/professors-perceptron-paved-way-ai-60-years-too-soon · Rosenblatt, *Psychol. Rev.* 65(6), https://pubmed.ncbi.nlm.nih.gov/13602029/

The reference's Perceptron sat on the paper alone, with no demonstration. The demonstration exists
and the copy cites it: a machine whose errors are the thing that teaches it.

## Frame 3 — Deep Blue

- status: outline
- scene: A chessboard waiting at its station, one white ring on its far rank
- window: 224–304 (80 f, 2.667 s) · 7.467–10.133 s
- mark: changed
- claim: 1997 · "Deep Blue" · "Beats the reigning world champion, 3.5 to 2.5."
- device: chessboard, a white move ring
- verb: move
- camera: the head dashes from the Perceptron; the camera follows it into the board; a draw-back to the station, then a push to ×1.42 and slide, the head carried right and up
- joins: arrives on the head's dash out of Frame 2; leaves as the head dashes on and the camera follows, the board left behind on the line
- source: IBM · https://www.ibm.com/history/deep-blue · IBM THINK, 2017-05-11, https://www.ibm.com/blogs/think/2017/05/deep-blue/

The reference implied the match; the copy states the score, because both IBM pages carry it. The
node is the first where a machine beats a person at something people thought was theirs.

## Frame 4 — AlexNet

- status: outline
- scene: A halftone cat photo, feature cubes rising above it, three class bars
- window: 304–400 (96 f, 3.200 s) · 10.133–13.333 s
- mark: changed
- claim: 2012 · "AlexNet" · "15.3% top-5 error against 26.2% for classical."
- device: halftone cat → feature cubes → class bars, one growing to a bright head
- verb: classify
- camera: crash on the pulse; a lift f336–371 at +700 px/s, zoom ×1.00; the leave counter-state f372–399 at −700 px/s; no roll; park aim x 0, y 110 px
- joins: arrives from the upper left as the board sweeps out the bottom, leaves in a vertical rain
- source: Krizhevsky et al., NeurIPS 2012 · https://proceedings.neurips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf · ILSVRC-2012 index, https://image-net.org/challenges/LSVRC/2012/index

15.3% is the two-model ensemble entry, not the single network's 18.2%. The frame says
"against 26.2% for classical" so the pair is on screen together: the error rate is the news, and
it is the news only against what came before.

## Frame 5 — AlphaGo

- status: outline
- scene: A Go board with stones played one after another, a ring blooming from one of them
- window: 400–496 (96 f, 3.200 s) · 13.333–16.533 s
- mark: changed
- claim: 2016 · "AlphaGo" · "Beats Lee Sedol four to one in Seoul."
- device: Go board, the ring at move 37
- verb: play
- camera: path x -90 z 762; arrive f411–415; hold f416–425; push f426–437; dive f438–444; skim f445–451; macro f452–459; rise f460–477; the path's poses are the original's camera at the instants that map onto ours (stage3, slot 5's records), in px of the board: the board whips in a fifth large and the camera rises into a hold looking down from above its near half, the push leaning it over its right corner, the dive dropping to stone level with its far edge sinking to the middle of the picture and coming back as the camera settles a hair steeper into the macro beyond the near-right corner, the rise tilting up with the board sinking out of the picture; pose f409 p -3503,-268,7745 t -3397,-319,7363 r 3.9; pose f410 p 60,1660,-150 t 60,1260,-150 r 0.0; pose f411 p 103,2199,84 t 97,1805,17 r 5.2; pose f412 p 87,2408,149 t 80,2014,82 r 6.4; pose f413 p 57,2635,186 t 51,2239,124 r 5.9; pose f414 p 41,2776,227 t 35,2381,165 r 5.0; pose f416 p 41,2824,271 t 35,2429,206 r 4.9; pose f420 p 41,2824,271 t 35,2429,206 r 4.9; pose f424 p 41,2824,271 t 35,2429,206 r 4.9; pose f426 p 75,2796,300 t 65,2402,230 r 8.3; pose f429 p 75,2683,305 t 66,2290,233 r 7.2; pose f432 p 151,2395,330 t 132,2004,247 r 12.8; pose f435 p 289,1898,341 t 244,1514,239 r 19.7; pose f437 p 430,1390,457 t 338,1038,290 r 11.0; pose f439 p 578,942,446 t 401,671,211 r 8.1; pose f441 p 721,505,438 t 468,338,177 r 3.2; pose f443 p 723,403,527 t 469,295,238 r 1.7; pose f445 p 725,291,611 t 477,234,302 r 0.5; pose f448 p 749,216,668 t 503,171,357 r 0.1; pose f451 p 760,165,648 t 509,101,343 r -0.2; pose f452 p 761,163,655 t 511,97,349 r -0.2; pose f459 p 764,155,679 t 519,82,372 r -0.1; pose f462 p 761,162,682 t 517,89,373 r -0.1; pose f465 p 769,177,718 t 534,110,402 r -0.4; pose f467 p 782,181,735 t 550,128,414 r -0.5; pose f470 p 781,189,748 t 553,161,421 r -0.5; pose f474 p 784,182,736 t 549,213,413 r -0.1; pose f477 p 794,149,686 t 543,240,388 r 1.0; pose f490 p -656,458,1885 t -548,411,1503 r 1.6; pose f494 p -656,458,1885 t -548,411,1503 r 1.6
- joins: arrives out of Frame 4's rain, leaves upward through a rise, rain leaning with the motion
- source: Google, 2016-03-08 · https://blog.google/technology/ai/alphagos-ultimate-challenge/ · DeepMind, https://deepmind.google/technologies/alphago/

The reference claimed move 37 was one in ten thousand. Neither page names the move, so the ring
is staging and the copy is the score. The skim is the film's only macro shot, and it is there
because a board seen from above is a map, not a game.

## Frame 6 — Transformer

- status: outline
- scene: A woven dome over a row of words, the model's six layers under the head
- window: 496–608 (112 f, 3.733 s) · 16.533–20.267 s
- mark: changed
- claim: 2017 · "Transformer" · "No recurrence; words related by attention alone."
- device: eleven word-nodes on an oval lying on the world, wider than the frame and seen from its edge; the attention a real Transformer gives them drawn as arcs bowing up over it into a dome five times as wide as it is tall, as thick as the model's own weight; six passes of the model's layers, each a run of light round the oval
- verb: attend
- camera: arrive f496–512, eased out; rise f586–608 up 2.4 u, elev 28°, kick; aim x -80, y 0
- joins: arrives as the head rises out of Frame 5's rain and the row comes down from above to meet it; leaves as the camera rises past the dome and looks down on it, and the next window's fling carries it out of the bottom
- source: Vaswani et al., arXiv:1706.03762, 12 Jun 2017 · https://arxiv.org/abs/1706.03762 · weights: Helsinki-NLP/opus-mt-en-de rev 6183067f

The one sentence is the paper's own: attention replaces recurrence. In the world the words are
Jay Alammar's sentence (*The Illustrated Transformer*, 2018), and what is drawn is what a public
Transformer actually gives it — the last encoder layer of `opus-mt-en-de`, six layers, eight heads,
the heads summed into one arc: to the query's own question nothing is drawn below a quarter of its
weight, and once every word asks every pair's arc is held, so the shell is whole
([`stages/stage4/design/choices.md`](stages/stage4/design/choices.md) · C23, C25).

## Frame 7 — GPT-3

- status: outline
- scene: A spiral of particles stands out of the bottom of the picture round the seated head; on the pulse the particles run onto the axis and the head takes off; the column grows after it up the trail's line, its threads flowing and streaks sweeping past the lens, and docks with the head high in the picture, seen from below; it is blown apart as the head is fired, the head bursting red, down to the bottom of the picture, and the dash carries it on to the panel
- window: 608–720 (112 f, 3.733 s) · 20.267–24.000 s
- mark: changed
- claim: 2020 · "GPT-3" · "175B parameters; few-shot skill arrives with scale."
- device: the spiral column: eighteen helical threads of particles round the trail's line, 250 px across at its mouth and 330 at its foot, never solid and never bent; its dots larger and brighter on the side toward the viewer, and 220 lights running up the threads; its mouth trails the head by 640 px as the chase opens and by 64 as it docks; 60 streaks sweep past the lens through the chase's end; as the head is fired the dots leave the axis at 30-110 px a frame and are swept down it at 30-110, 48 streaks of the storm tearing past the lens with the fired head, and the head bursts - a red flare, a ring, 48 streaks - and keeps a red tail to its seat
- verb: scale
- camera: arrive f608–624, eased in and out; climb f629–645 head 1500 px, head x 237 px, kick, aim 304 px, aim x 115 px, ×1.08, elev -24°, shake 18 px; push f645–704 aim 304 px, aim x 115 px, ×1.12, shake 28 px, tremble 8 px; fall f704–718 head 0 px, head x 0 px, kick, aim 311 px, aim x 350 px, ×0.97, elev -6°, shake 18 px; aim x -80, y 235
- joins: arrives as Frame 6's dome is flung out of the bottom and the column swirls in round the head; leaves as the head is fired from the docked mouth to the bottom-left of the picture, the camera pulled wide onto the panel
- source: Brown et al., arXiv:2005.14165, 28 May 2020 · https://arxiv.org/abs/2005.14165

The reference walked 2018 to 2022 through one shaft. One model and one number say the same thing
in less time, and the film does not have to pretend a walk is data. Its pipe rises, hangs and falls
in 0.8 s and its trail then stands alone under the rain; ours is the person's own - a spiral of
particles that stands round the head, runs onto it on the pulse, chases it up the trail and docks
with it seen from below, and is blown apart as the head is fired, the storm of it tearing past the
lens and the camera shaken into the dash
([`stages/stage4/design/choices.md`](stages/stage4/design/choices.md) · C47, C54).

## Frame 8 — ChatGPT

- status: outline
- scene: A chat panel scaling in, a question typed into its input field
- window: 720–848 (128 f, 4.267 s) · 24.000–28.267 s
- mark: changed
- claim: 2022.11 · "ChatGPT" · "A chat window puts the model in anyone's hands."
- device: typed panel; in the world the question "Why is this happening so fast?", then a reply row beside the avatar dot
- verb: type
- camera: the panel scales in; the head free-falls into the voice socket at the input field's left end (f772–786, x -330 y -338 px), a ringed mic the panel stood there before it came, rising back to its park as the card goes (f830–844); a hold with a push of ×1.07; at f830 the copy clears and the plane dims where it stands while the camera takes it out
- joins: arrives out of Frame 7's rain, leaves as the camera takes the panel out
- measured: f800 hold — box 11.7–88.2 %W (REF 11.2–83.8), centre 53.3 %H, face median luma 37.9 (REF 36.9); reply 47/47 chars beside the avatar dot fully landed by f811, its last run `anyone's hands.` in ember over a warm wash, the run and the socket beating three times together once the last glyph lands; the fall is a swoop with a sixteen-dot ember comet; the face is glass (diagonal sheen, five voice bands, three rings and a nine-bar meter while the question types, contrast 29/29 AA); leave f830, panel gone f840, the camera taking it out. Debts: the face is an alpha canvas plane, not a half-transparent solid (the material system carries none); ground luma 7.1 vs REF 1.0, held on the shared read-only void layer
- source: OpenAI, 2022-11-30 · https://openai.com/blog/chatgpt · the Guardian, 2 Feb 2023 (UBS and Similarweb's estimate of unique visitors)

The reference put "100 million in two months" on screen as fact. It is an estimate of unique
visitors, so it stays in the world, attributed, and the copy says what the window did.

## Frame 9 — Aurora

- status: outline
- scene: A tunnel of racks seen from below — the stand at −50° rolled −128°, the head racing in from the upper left with its trail laid behind it and bursting its sparks on the arrival, a stream of them thrown up the trail through the hold — entered on the clean dashes the window before gives off, which rise and reach the tunnel ahead of it; a comet of dust kept at the head through the flight
- window: 848–976 (128 f, 4.267 s) · 28.267–32.533 s
- mark: replaced
- claim: 2023 · "Aurora" · "63,744 accelerators in 166 racks, 10,624 nodes."
- device: courses of rack staves round the axis, lit all round, streaming out of the far end and past the lens; the window's clean dashes rising off its face as its slab drops, at their light mid-flight and fading as they fan into the throat, gone before the tunnel's own dust stands; the head's spark burst on the pulse — a corona and long jets, white cooling to ember — and the sparks that stream up-left along the trail through the hold; the trail a warm glow and a bright core laid behind the head with pulses of light running up it; the comet of fine specks at the head's lower right and soft discs adrift about it; motes in the tunnel; the sky empty inside
- verb: wire
- camera: stand elev -50°, stand roll -128°; path x 0 z 0; pose f836 p -750.03,84.4,2480.43 t -33.61,-185,0 r -1.04; pose f839 p -750.03,84.4,2480.43 t -33.61,-185,0 r -1.04; pose f843 p -704.79,-1002.14,2327.8 t 838.84,4389.64,-3216.33 r 0; pose f851 p -659.56,-2088.68,2175.18 t -208.93,190.38,452.56 r -128; pose f854 p -659.56,-2088.68,2175.18 t -208.93,190.38,452.56 r -128; pose f863.5 p -453.22,-2144.78,1722.7 t -2.56,134.38,0 r -129.7; pose f864 p -453.22,-2144.78,1722.7 t -2.56,134.38,0 r -129.7 — the window before's stand held to f839 while its face gives off its particles, one swing up after them to f843, the gaze on the tunnel's far end, then the slide in to f851, the picture turning on its ray as the camera settles high against the wall, a beat there on the stream alone to f854, the slide back onto the stand to the pulse as the red head races in from the upper left with its trail behind it; the courses stream past the held camera; glide f864–936, ×1.08, aim 200 px, aim x -92 px; hold f936–952, ×1.00, aim 200 px, aim x -92 px; leave f952–970, aim 200 px, aim x -92 px, shake 26 px
- joins: arrives as Frame 8's panel drops — its dashes rise off the window's face from f831, the camera holds the window's stand, swings up after them and turns on its view ray onto the tunnel's stand while the far courses wipe in from k−23, landing on the hold at the pulse without a crash; leaves as the tunnel is flung off from f968, gone by the window's last frame
- measured: the stand read back — the picture's up 128° off the unrolled up, the elevation −50° from the pulse on — and the camera (66, −186) px off the tunnel's axis as the hold opens and 302 px at the glide's end, never nearer the staves than 998 px; the head's centre off the film f846–854 through the swing, back inside at f856 (62, 659), on its dock at the pulse (472.8, 910.7), carried by the glide to (294, 886) and kept there within 0.3 px to the tear; the wall wiped in from its far end — 0 px at k−23 to 1,251 px at k−11, the far courses showing from k−19, 12.4 courses passing over k30–90 with no stave under 60 px a frame, the conveyor 1,775 px a frame at k108; the window's dashes 260/260/152 drawn at k−27/−22/−17, none from k−10 on, the longest tail 200 px, 86.3 % of the young ones within 35° of the window's up; the sparks none at k−1 and 140 alive at k1, 80/81/78/70 drawn at k12/40/72/100, 77 of 77 of the stream up-left of the head at k30, none at k112; the trail lit from the pulse, the first ring out of the frame leaving by the left edge at y 412 at k20, hidden in every other slot; the comet (67, 47), (86, 51), (103, 55), (97, 52) px right and below the head at k12/40/72/100; the ring lit all round — at f900 the frame's top band mean luma 38.4 (the original's f800: 35.2), the bottom 32.5 (the original's 37.8); the tremor 26 px, nothing of the tunnel drawn on f976. `stages/stage4/snapshots/tunnel.mjs` — 18 lines, PASS
- source: Argonne National Laboratory · the Aurora SC23 update, 16 Nov 2023, and the factsheet, Jul 2024 · https://www.anl.gov/aurora

The reference ran a generic compute race from 2022.12 to 2024.09 — dates no page carries and a
machine no one can point at. One named supercomputer with three counts does the same work, and the
counts are the claim.

## Frame 10 — AlphaFold

- status: outline
- scene: A chain of strands that folds by itself
- window: 976–1120 (144 f, 4.800 s) · 32.533–37.333 s
- mark: changed
- claim: 2024.10 · "AlphaFold" · "Chemistry Nobel for predicted protein structures."
- device: a chain that folds, then a tangle that drops out
- verb: fold
- camera: the tunnel is flung off; the chain is drawn; a near-hold while it folds; then a release and a drop
- joins: arrives on the flung tunnel, leaves as the tangle drops out lower-left and the tree's root is found
- measured: bundle 66.1 %W × 50.1 %H, fill 0.290–0.295, crossings 82–84/100², body blue ≈156, tube radius 11 px @1080, amber/leaf tips on the two free ends; entry snake 68.9 %W at f976; leave lower-left f1112, out of frame f1119. Debts: crossings ≈4× below REF ≈332/100²; body blue ≈156 vs REF 176–208; fill 0.290–0.295 above REF 0.188–0.235; bundle width under the REF 75.6 / 65.2 / 65.8 %W states
- source: the Nobel Prize in Chemistry 2024, 9 Oct 2024 · https://www.nobelprize.org/prizes/chemistry/2024/

The prize is the claim, not the method, because the prize is dated and a prediction's quality is
not. The fold is the picture doing the work the copy does not describe.

## Frame 11 — DeepSeek-R1

- status: outline
- scene: A search tree growing outward, one path lit
- window: 1120–1264 (144 f, 4.800 s) · 37.333–42.133 s
- mark: changed
- claim: 2025.01 · "DeepSeek-R1" · "A long chain of reasoning before it answers."
- device: search tree, one bright path
- verb: search
- camera: pull-back ×0.83 while the tree grows, then a punch and a glide right, then a hold
- joins: arrives as the root is found, leaves as the tree's own lines collapse into vertical streaks
- source: DeepSeek-R1, arXiv:2501.12948, 22 Jan 2025 · https://arxiv.org/abs/2501.12948

The reference walked a reasoning process with no model named. One model and its counts say it in
one line, and the tree is the picture of the line: a path taken, not a room explored.

## Frame 12 — IMO 2025

- status: outline
- scene: A plane figure drawn by the beam, points A–P, a hold
- window: 1264–1408 (144 f, 4.800 s) · 42.133–46.933 s
- mark: changed
- claim: 2025.07 · "IMO 2025" · "IMO graders: 35 of 42 points, gold-medal level."
- device: beam-drawn plane figure, points A–P as staging
- verb: prove
- camera: a punch as the tree shatters, then a hold with a very slow push of ×1.13, the head creeping from the first point
- joins: arrives out of Frame 11's streaks, leaves as the figure enlarges and flies off up-left
- source: Google DeepMind, 21 Jul 2025 · https://deepmind.google/discover/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/

The reference reported the model's own claim. The graders' score is the number that survived being
opened, so it is the number in the copy. The page carries no date; the HUD claims the month only.

## Frame 13 — GR00T N1.7

- status: outline
- scene: Parts assembling into a body, in steps, then a glide across it
- window: 1408–1568 (160 f, 5.333 s) · 46.933–52.267 s
- mark: replaced
- claim: 2026.04 · "GR00T N1.7" · "A 3B model turns video and words into motion."
- device: parts assembling into a body
- verb: build
- camera: a fling; then a hold while the stack sinks in steps; then a glide right and back, the solids and labels sliding with the frame
- joins: arrives out of Frame 12's fling, leaves as the frame's objects become spheres
- source: NVIDIA, Hugging Face blog, 17 Apr 2026 · https://huggingface.co/blog/nvidia/gr00t-n1-7

The reference's claim was machines building machines, which no page in the window could confirm.
This node keeps the shape of that promise and states the thing that exists: a small model that
turns video and words into motion, on 20,854 hours of it.

## Frame 14 — Mythos 5

- status: outline
- scene: A cloud of candidates, condensing onto one site, the sky turning dusky
- window: 1568–1728 (160 f, 5.333 s) · 52.267–57.600 s
- mark: replaced
- claim: 2026.06 · "Mythos 5" · "Unaided, candidates for 9 of 14 drug targets."
- device: a cloud of candidates condensing onto one site, then a ring where it lands
- verb: precipitate
- camera: the cloud fills the frame; a glide left with roll at +10 °/s; then a dive onto the site
- joins: arrives as the body's parts become spheres, leaves as the world's terrain streams in below
- source: Anthropic, 9 Jun 2026 · https://www.anthropic.com/news/claude-fable-5-mythos-5

The reference's sphere-into-island promised a model that generates a world, which nothing
verifiable did. A design condensing out of a cloud of candidates is the same shape and is
reported: nine of fourteen targets, unaided.

## Frame 15 — One Prompt

- status: outline
- scene: A prompt typed at the head, then a low fly-through of the world it made
- window: 1728–1888 (160 f, 5.333 s) · 57.600–62.933 s
- mark: changed
- claim: 2026.06 · "One Prompt" · "A builder's demo; a playable world in minutes."
- device: voxel world; in the world the typed prompt "Make me a Minecraft clone."
- verb: generate
- camera: the prompt is typed at the head, then a low fly-through; then a crane up, a pull-back to bare sky, a roll, and a rush forward; the disc is revealed at ×0.67
- joins: arrives on Frame 14's descent, leaves into the white gate with the disc blowing out
- source: Anthropic, 9 Jun 2026 · the builder's write-up, 11 Jun 2026 · https://www.saify.me/blog/claude-fable-5-minecraft-clone-one-shot

The reference presented this world as a lab's result. It is a builder's demo on a released model,
about 3,000 lines, and the copy says so. The film does not need it to be a lab's to be worth
showing.

## Frame 16 — The white gate

- status: outline
- scene: The disc blows out to white; the frame holds white
- window: 1888–2048 (160 f, 5.333 s) · 62.933–68.267 s
- mark: kept
- claim: No copy. The year holds 2026.06.
- device: the disc, blown out; the gate layer
- verb: none
- camera: none — the camera stops and the light does it
- joins: arrives from Frame 15's rush forward, leaves as the whip begins before the white has gone
- source: none — the film's own step (C39); the capture's first white

The film's only white, nine frames, a step and not a dissolve. The HUD goes under it: paper on
white is 1.12:1 and the film would rather cover the date than print it illegibly.

## Frame 17 — The fall to black

- status: outline
- scene: A whip with roll past the receding disc, into black, then a hold on black with the year typed
- window: 2048–2208 (160 f, 5.333 s) · 68.267–73.600 s
- mark: kept
- claim: No copy. The year holds 2026.06 → 09.
- device: the disc turning from top-down to side view; the origin at the frame's centre
- verb: none
- camera: one whip with roll at +87 °/s, three swings, a blurred pass through terrain; then a hold, the head at the centre of black space
- joins: arrives out of the white, leaves as the equation begins to type
- source: none — the film's own step (C39); the capture's first black

The film's only black, twelve frames, a step. The date crosses it, because paper on dip is
18.79:1 and the film has one place where the date can be read in the dark.

## Frame 18 — Navier–Stokes

- status: outline
- scene: An equation typed, a particle cloud, an orb, a radial burst, terrain
- window: 2208–2432 (224 f, 7.467 s) · 73.600–81.067 s
- mark: changed
- claim: 2026.09.01 → 09.08 · "Navier–Stokes" · "10,000 agents, 88 hours; unconfirmed, disputed."
- device: typed equation → particle cloud → orb → terrain
- verb: prove
- camera: a hold while the equation types, then a sideways track; the cloud condenses to an orb and bursts; then a pull-back down the beam at ×0.42 and a hold
- joins: arrives on the black's hold, leaves as the beam climbs for the credit
- source: OpenAI, 8 Sep 2026 · https://openai.com/index/navier-stokes-solution/ · Science/AAAS, 8 Sep 2026, https://www.science.org/content/article/how-ai-math-breakthrough-ignited-controversy

The reference closed on a settled proof. It was announced, unconfirmed, and its priority is
disputed by working mathematicians the same day; the film says all three on screen. It is the
loudest node because it is the least certain one, and that is the piece's argument.

## Frame 19 — The credit

- status: outline
- scene: The beam climbs and signs two lines under the terrain
- window: 2432–2528 (96 f, 3.200 s) · 81.067–84.267 s
- mark: changed
- claim: No date. Two lines, typed.
- device: the beam's head and its own label
- verb: sign
- camera: a climb up the beam at ×3.3, content falling; then a hold and a pull-back
- joins: arrives out of Frame 18's hold, leaves as the pull-back to the whole curve begins
- source: none — our own line (C33), true of this build

"Built with HyperFrames and AI coding assistance." / "Every claim checked against its source."
The second line is the film's rule said out loud at the moment the film stops making claims.

## Frame 20 — The reveal

- status: outline
- scene: The curve, edge-on, turning face-on, then two seconds of stillness
- window: 2528–2688 (160 f, 5.333 s) · 84.267–89.600 s
- mark: kept
- claim: No date. The HUD leaves in the first 21 frames.
- device: one 3D curve; year labels 1950 · 1970 · 1990 · 2010 · 2026
- verb: none
- camera: pull-back at ×0.34, accelerating; the warp to ×1/75; ease out; a dead hold of 2 s
- joins: arrives out of the credit's pull-back, leaves as the dive into Frame 0 begins
- source: none — the film's own structure (K19, `stage0/L39`–`L41`)

The line the film has ridden for eighty seconds, seen whole. No flat backdrop, no HUD, no head:
the curve is the only thing left, and it is the argument.

## Frame 21 — The loop

- status: outline
- scene: A dive into Frame 0's island, decelerating into its opening glide
- window: 2688–2739 (51 f, 1.700 s) · 89.600–91.300 s
- mark: kept
- claim: No date.
- device: the island again, from the canopy
- verb: none
- camera: a dive at ×57, the rate doubling every 0.2 s; then a level-out into the opening glide, slowing 22 → 13 px/frame
- joins: the last four frames match Frame 0's first four in position and speed; the seam is off the pulse grid, as the capture's is
- source: none — the film's own structure (C28)

The loop is a landing, not a cut. The seam sits 0.5 s off a bar so the bed does not restart on
it, and the speed is close but not equal across it, which is the capture's own defect and is
kept.
