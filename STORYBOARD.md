---
format: 1080x1920
duration: 91.3s
message: "Our film is AI's acceleration told as a ledger of dated claims, ending on a proof the world has not yet checked"
arc: The island → the rewind → Our games → The field → The proof → the credit → the curve → the island again
audience: people who argue about how fast AI is moving
mode: collaborative
head: >-
  The red head is away only where a window's camera line says "the head is away": its first
  beat darts it out by an edge, its travel is carried into the window, and the first later
  window that does not say so brings it back to the frame.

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
  windows_frames: [64, 48, 112, 80, 96, 96, 112, 112, 128, 128, 144, 144, 144, 160, 160, 160, 80, 80, 384, 96, 160, 51]
  reserves: {0: 64, 1: 48, 2: 112, 16: 80, 17: 80, 18: 384, 19: 96, 20: 160, 21: 51}

gates:
  - {id: g01, kind: white, slot: 16, frames: "1959–1967 (last 9)", colour: paper}
  - {id: g02, kind: black, slot: 17, frames: "2036–2047 (last 12)", colour: dip}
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
- device: courses of rack staves round the axis, lit all round, streaming out of the far end and past the lens; the window's clean dashes rising off its face as its slab drops, at their light mid-flight and fading as they fan into the throat, gone before the tunnel's own dust stands; the head's spark burst on the pulse — a corona and long jets, white cooling to ember — and the sparks that stream up-left along the trail through the hold; the trail a warm glow and a bright core laid behind the head with pulses of light running up it; the comet of fine specks at the head's lower right and soft discs adrift about it; motes in the tunnel; a heart of 6,200 fine grains standing at the far end, still while the courses run past it, dense to its axis, never resolving; a second burst of sparks at the head mid-glide, spent before the hold; the sky empty inside
- verb: wire
- camera: stand elev -50°, stand roll -128°; path x 0 z 0; pose f836 p -750.03,84.4,2480.43 t -33.61,-185,0 r -1.04; pose f839 p -750.03,84.4,2480.43 t -33.61,-185,0 r -1.04; pose f843 p -704.79,-1002.14,2327.8 t 838.84,4389.64,-3216.33 r 0; pose f851 p -659.56,-2088.68,2175.18 t -208.93,190.38,452.56 r -128; pose f854 p -659.56,-2088.68,2175.18 t -208.93,190.38,452.56 r -128; pose f863.5 p -453.22,-2144.78,1722.7 t -2.56,134.38,0 r -129.7; pose f864 p -453.22,-2144.78,1722.7 t -2.56,134.38,0 r -129.7 — the window before's stand held to f839 while its face gives off its particles, one swing up after them to f843, the gaze on the tunnel's far end, then the slide in to f851, the picture turning on its ray as the camera settles high against the wall, a beat there on the stream alone to f854, the slide back onto the stand to the pulse as the red head races in from the upper left with its trail behind it; the courses stream past the held camera; glide f864–936, ×1.08, aim 200 px, aim x -92 px; hold f936–952, ×1.00, aim 200 px, aim x -92 px; leave f952–970, aim 200 px, aim x -92 px, shake 26 px
- joins: arrives as Frame 8's panel drops — its dashes rise off the window's face from f831, the camera holds the window's stand, swings up after them and turns on its view ray onto the tunnel's stand while the far courses wipe in from k−23, landing on the hold at the pulse without a crash; leaves as the tunnel is flung off from f968, gone by the window's last frame
- measured: the stand read back — the picture's up 128° off the unrolled up, the elevation −50° from the pulse on — and the camera (66, −186) px off the tunnel's axis as the hold opens and 302 px at the glide's end, never nearer the staves than 998 px; the head's centre off the film f846–854 through the swing, back inside at f856 (62, 659), on its dock at the pulse (472.8, 910.7), carried by the glide to (294, 886) and kept there within 0.3 px to the tear; the wall wiped in from its far end — 0 px at k−23 to 1,251 px at k−11, the far courses showing from k−19, 12.4 courses passing over k30–90 with no stave under 60 px a frame, the conveyor 1,775 px a frame at k108; the window's dashes 260/260/152 drawn at k−27/−22/−17, none from k−10 on, the longest tail 200 px, 86.3 % of the young ones within 35° of the window's up; the sparks none at k−1 and 140 alive at k1, 80/81/78/70 drawn at k12/40/72/100, 77 of 77 of the stream up-left of the head at k30, none at k112; the trail lit from the pulse, the first ring out of the frame leaving by the left edge at y 412 at k20, hidden in every other slot; the comet (67, 47), (86, 51), (103, 55), (97, 52) px right and below the head at k12/40/72/100; the heart 6,200 grains drawn at k50, the widest 2.0 px, 7.7 px of drift over k50–51 while the courses run; the second flare 79 more sparks about the head at k47 than at k44, spent by k60; the note `More GPUs!` f910–946, in over two frames and out over four; the ring lit all round — at f900 the frame's top band mean luma 38.4 (the original's f800: 35.2), the bottom 32.5 (the original's 37.8); the tremor 26 px, nothing of the tunnel drawn on f976. `stages/stage4/snapshots/tunnel.mjs` — 20 lines, PASS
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
- device: a chain that comes up standing where the camera lands, folds by shrinking into its own knot, then holds while the head — thrown out bare to its right flank, a bare dot through the whole stand — drifts out and climbs out of the frame's top, its wake drawn only by that climb; and the chemistry medal stands in the picture's lower-right corner — a modelled coin 176 px across carrying the reference's own strike, two faces and the band between them, turned −19° → −8° off the lens, settling into the corner f992–1050 and gone by f1114, with the note `THE NOBEL PRIZE` / `IN CHEMISTRY` in ember set right-aligned against it (0.79 W, 0.823–0.865 H), in f1002–1044 and gone by f1114
- verb: fold
- camera: the tunnel is flung off; the chain stands in place and is drawn; the camera lands and the chain is already standing at its size, no tube and no band carrying in from the tunnel; it folds by shrinking into its own knot while the head is thrown out to the tangle's right flank through the fold (glide f1004–1012 head x 240 px, head 130 px; glide f1012–1026 head x 315 px, head 50 px); it drifts out along that flank (glide f1032–1090 head x 430 px, head 55 px); then the leave f1092–1112 head 2670 px, head x 440 px: the head runs up its hair and out of the frame's top, and the tangle holds to the last frame
- joins: arrives on the flung tunnel, leaves as the head runs up out of the top on a wake it draws itself and the tree's root is found
- measured: bundle 66.1 %W × 50.1 %H, fill 0.290–0.295, crossings 82–84/100², body blue ≈161 (mean; was ≈156), tube radius 11 px @1080, the tube re-laid at 1,200 rings × 32 sides, amber/leaf tips on the two free ends; the body is not drawn until the camera has landed (f1004): the arrival shows the dash and the stars only, the strand then comes up in place at its standing size with no tube macro and no band; the fold shrinks it into the knot (f1014–1038), the head thrown out during it — parked off the tangle's right flank at 0.769 W × 0.545 H by f1026 — bare, no thread under it — drifts out to 0.880 W by f1090, and leaves f1092–1112, 2,670 px up, its wake drawn by the climb itself (5.2 px wide, from 36.55, half the frame by 36.65, gone by 36.83) and clearing with it, off the frame's top by f1102; the tangle holds to f1120 with no stretch, no dim and no ghost; the medal 176 px across at 0.884 W × 0.841 H (centre 947, 1620), its face the reference's strike printed onto an 11-step gold ramp, turned −19° → −8°, one alpha on every material, settling 0.945 → 1 and rising 4.5 px, in f992–1050 and gone by f1114; the note two lines in ember, 30 px on a 40-px lead, 0.17 em, right-aligned to 0.79 W at 0.823–0.865 H, eased in f1002–1044 and gone by f1114. Debts: crossings ≈4× below REF ≈332/100²; body blue ≈161 vs REF 176–208; fill 0.290–0.295 above REF 0.188–0.235; bundle width under the REF 75.6 / 65.2 / 65.8 %W states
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
- camera: pull-back ×0.83 while the tree grows, then a punch and a glide right, then a hold; the leave f1247–1261 head 1500 px: the head runs out of the frame's top before the clear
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
- device: beam-drawn plane figure, points A–P as staging; ribbon ink at two weights, the circumcircle of △ACD as a dashed ring, and the whole page ringing once it closes
- verb: prove
- camera: a punch as the tree shatters, then a hold with a very slow push of ×1.05, the head creeping from the first point; the dash enter 1200 px: it takes the head back out of the sky; aim x 110, y 0
- joins: arrives out of Frame 11's streaks, leaves as the figure enlarges and flies off up-left
- source: Google DeepMind, 21 Jul 2025 · https://deepmind.google/discover/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/

The reference reported the model's own claim. The graders' score is the number that survived being
opened, so it is the number in the copy. The page carries no date; the HUD claims the month only.

## Frame 13 — AI begins building itself

- status: outline
- scene: An icosahedron weaves in low and densifies; its crown emits line shards and small code tokens upward, the cloud knits into an open bowl above, and the bowl pours its tokens back down while it closes onto the ball as the next, denser self; the finished self's strands swell to yarn, and the whole column steps down-right in two bell pulses, the older self leaving by the bottom edge; at the seam the third bowl is open, pouring into the third ball, with an earlier-self tip entering below
- window: 1408–1568 (160 f, 5.333 s) · 46.933–52.267 s
- mark: kept
- claim: 2026.04 · "AI begins building itself" · "A new model helps debug its own training and deployment." · dates 2026.02@1423, 2026.03@1447, 2026.04@1502
- device: one self-building icosphere lineage on a working position — weave, emit, knit bowl, pour, seal, yarn swell, two sink pulses, a crown bowl open through the seam; thin bright edges and vertex dots; no core, no head, no line
- verb: build
- camera: arrive f1408–1424, eased in and out; the head is away: leave f1408–1420 head x 190 px, head 1500 px, a dart out the top edge while the crossing runs, and it stays out through the window; the frame itself holds still after the crossing — the scene's motion is the world's own, the device's two sink pulses, not the camera's
- joins: arrives out of Frame 12's fling, leaves with the exit sphere and its core standing for Frame 14's smash
- source: reference\00_source\original.mp4 · 48.0–51.4s, the card's original copy

The reference's claim was models building models: wireframe solids, bowls, rival model labels, a
guide stroke with the head riding it. The person's correction of 2026-11-30 governs what ours
shows: there is no snowman — one polyhedron approximating a sphere repeatedly splits open,
spills its own lines and re-closes bigger; growing is subdividing and re-closing at a larger
radius; the small spheres are earlier selves. The fine read of the same day (three rounds, not
one) sets the mechanism: each self's crown emits its lines upward, the cloud knits into a bowl
above, the bowl pours down and seals as the next self, the whole column stepping down-right in
two bell pulses while the camera holds still — the measured frame never zooms, rolls or pans.
The red head is not in the shot: its beat darts it out of the top edge and the window says the
head is away. No model label ships (each self exports a label anchor for whoever names them);
the tokens in the spill are ours and generic; the exit is the open bowl, the third ball and the
entering tip — the core belongs to slot 14 and ignites there.

## Frame 14 — World-seed

- status: outline
- scene: A mesh sphere with a bright core hangs over void; three companion spheres and a guide line with a red head; the shell opens and the voxel world rises inside it
- window: 1568–1728 (160 f, 5.333 s) · 52.267–57.600 s
- mark: replaced
- claim: 2026.06 · "" · "" · dates 2026.05@1568, 2026.06@1654
- device: the world-seed mesh sphere, its shell opening onto the voxel world; three companions; a guide line
- verb: hatch
- camera: the head is away, carried from Frame 13; path x 0 z 0; pose f1568 stand; pose f1674 stand f1568; lift f1650–1656 head −1500 px head x −190 px; pose f1677 p -823.3,-578.6,2694.7 t 160.6,-1004.4,-739.3 r 0 u 0,1,0; pose f1680 p -767.9,-74.3,2920.2 t 179,-808.3,-499.1 r 0 u 0,1,0; pose f1683 p -687.5,816.4,3238.4 t 203.1,-525,-145.5 r 0 u 0,1,0; pose f1686 p -604.6,1865.8,3552.1 t 216.6,-271.6,231.1 r 0 u 0,1,0; pose f1689 p -516.6,3000.3,3848.6 t 229.5,-12,616.6 r 0 u 0,1,0; pose f1692 p -420.2,4147.9,4116.4 t 254.3,289.5,988.6 r 0 u 0,1,0; pose f1695 p -325.2,5198.8,4360.3 t 291.2,625.7,1331.4 r 0 u 0,1,0; pose f1698 p -274.5,5846.4,4485.3 t 306,788.3,1523.9 r 0 u 0,1,0; pose f1701 p -269.8,6011.4,4496.8 t 863.4,-1148.8,-1331.1 r 0 u 0,1,0; pose f1704 p -269.8,6011.4,4496.8 t 863.4,-1148.8,-1331.1 r 0 u 0,1,0; pose f1707 p -269.8,6011.4,4496.8 t 863.4,-1148.8,-1331.1 r 0 u 0,1,0; pose f1710 p -269.8,6011.4,4496.8 t 863.4,-1148.8,-1331.1 r 0 u 0,1,0; pose f1713 p -269.8,6011.4,4496.8 t 863.4,-1148.8,-1331.1 r 0 u 0,1,0; pose f1716 p -269.8,6011.4,4496.8 t 863.4,-1148.8,-1331.1 r 0 u 0,1,0; pose f1719 p -269.8,6011.4,4496.8 t 863.4,-1148.8,-1331.1 r 0 u 0,1,0; pose f1722 p -267.8,6007,4486.2 t 306,790.8,1536.1 r 0 u 0,1,0; pose f1725 p -243.5,5949.9,4355.6 t 334.9,761.1,1388.3 r 0 u 0,1,0; pose f1728 p -179.9,5799.6,4022.7 t 406.2,657.3,1026.7 r 0 u 0,1,0; the frame keeps Frame 13's stand through the lineage's last two cycles and the seed's implosion (to f1674), then cranes up and back to the raised overlook off the island's corner (f1674–1701), rest to rest on one eased speed — the dot at the frame's lower left, the ground empty toward its upper right — and holds there, still, while the island paves itself in from nothing at the dot, column by column toward the upper right, each at its own time — the front a line across the island that reaches its middle by f1716 and its far rim by f1726 — every block lifting into place out of step with its neighbours, forty frames near and forty-four far, the far ones from deeper; it leaves the raised overlook from rest at f1720 and is mid-descent at the frame's end; the prompt is a bare caret
- joins: arrives as the self-build's last shell; leaves as the world's terrain rises inside it, handing Frame 15 the world
- source: reference/00_source/original.mp4 · 52.267–57.5 s; no model name in the capture

The reference's object is a world-seed sphere: a mesh shell with a bright core, three companion spheres and a guide line whose red head sits at the top. Its shell opens and the world grows inside it; the date reads 2026.05 then 2026.06, the change measured at f1654 (55.13 s). The invented `Mythos 5` model, the candidate cloud, the landing ring and the "9 of 14 drug targets" claim are withdrawn (C53).

## Frame 15 — One sentence, one world

- status: outline
- scene: The world fills in from its start edge under the overlook; the frame takes the descent over the pixel island and the river climb through the continent's lake and gorge to the col; the lift begins the rise; the HUD card decodes at 59.0; no in-world prompt
- window: 1728–1888 (160 f, 5.333 s) · 57.600–62.933 s
- mark: changed
- claim: 2026.06 · "One sentence, one world." · "A single prompt builds a playable block world."
- device: voxel world; the HUD card at 59.0; no in-world prompt
- verb: generate
- camera: the head is away; path x 0 z 0; pose f1728 p -179.9,5799.6,4022.7 t 406.2,657.3,1026.7 r 0 u 0,1,0; pose f1731 p -131.8,5686,3770.6 t 218.1,2616.5,1927.4 r 0 u 0,1,0; pose f1734 p -13.5,5368.9,3222.2 t 337.6,2340.5,1312.5 r 0 u 0,1,0; pose f1737 p 101.9,5029.5,2754.9 t 456.3,2056.7,760.2 r 0 u 0,1,0; pose f1740 p 223.1,4658.5,2307.8 t 581.9,1756.1,212.7 r 0 u 0,1,0; pose f1743 p 347.8,4274,1873 t 711.4,1456.8,-334.4 r 0 u 0,1,0; pose f1746 p 475.1,3885.7,1442.5 t 843.3,1168.4,-886.1 r 0 u 0,1,0; pose f1749 p 604.6,3499.8,1010.5 t 976.4,896.7,-1444.6 r 0 u 0,1,0; pose f1752 p 735.9,3120.8,573 t 1110.1,645.8,-2010.9 r 0 u 0,1,0; pose f1755 p 868.9,2752.6,126.8 t 1243.6,418.3,-2584.7 r 0 u 0,1,0; pose f1758 p 1003.3,2398.8,-330.5 t 1376.7,216.3,-3165.7 r 0 u 0,1,0; pose f1761 p 1138.7,2062.8,-800.6 t 1508.8,41.2,-3753.2 r 0 u 0,1,0; pose f1764 p 1275,1748,-1285 t 1639.8,-105.6,-4346.5 r 0 u 0,1,0; pose f1767 p 1411.5,1458.1,-1784.6 t 1769.4,-223.4,-4944.7 r 0 u 0,1,0; pose f1770 p 1548,1196.5,-2300 t 1897.4,-311.7,-5547.3 r 0 u 0,1,0; pose f1773 p 1687.9,959.9,-2847.1 t 2027.7,-376.7,-6169.7 r 0 u 0,1,0; pose f1776 p 1838.2,744.5,-3459.2 t 2167.8,-425.8,-6845 r 0 u 0,1,0; pose f1779 p 2002.6,558.3,-4160.3 t 2321.6,-454,-7597.6 r 0 u 0,1,0; pose f1782 p 2181,418.4,-4960.9 t 2489.6,-447.7,-8438.9 r 0 u 0,1,0; pose f1785 p 2369.8,341.2,-5855.2 t 2668.7,-393.5,-9364.2 r 0 u 0,1,0; pose f1788 p 2564.3,329.6,-6821.9 t 2854.5,-291.7,-10353.4 r 0 u 0,1,0; pose f1791 p 2761.4,360.7,-7827.1 t 3046,-168.1,-11374.1 r 0 u 0,1,0; pose f1794 p 2956.3,400.3,-8847 t 3260.8,-57,-12402.2 r 0 u 0,1,0; pose f1797 p 3122.4,449.5,-9908.7 t 3456.2,41.7,-13467.3 r 0 u 0,1,0; pose f1800 p 3244.3,546.3,-11027.3 t 3615.5,159.5,-14584.6 r 0 u 0,1,0; pose f1803 p 3313.3,686.4,-12211.7 t 3749.9,309.3,-15762.6 r 0 u 0,1,0; pose f1806 p 3341.8,807.7,-13455.9 t 3860.9,439.9,-16996.7 r 0 u 0,1,0; pose f1809 p 3371.9,937.2,-14730.9 t 3977.2,573.4,-18258.3 r 0 u 0,1,0; pose f1812 p 3466,1007.5,-16013.2 t 4153.1,641.8,-19525.5 r 0 u 0,1,0; pose f1815 p 3677.8,1035.7,-17282.8 t 4435.7,664.7,-20779.9 r 0 u 0,1,0; pose f1818 p 4014.3,1086.9,-18524.5 t 4833.8,708.4,-22006.9 r 0 u 0,1,0; pose f1821 p 4412.3,1213.9,-19743.5 t 5289.9,828.9,-23211 r 0 u 0,1,0; pose f1824 p 4774.3,1348.2,-20972.7 t 5714.1,961.7,-24423.7 r 0 u 0,1,0; pose f1827 p 5043.1,1441.9,-22226.2 t 6054.5,1064.2,-25657.9 r 0 u 0,1,0; pose f1830 p 5254.5,1380.3,-23489.7 t 6347.1,1026.7,-26899 r 0 u 0,1,0; pose f1833 p 5492.7,1256.9,-24748.8 t 6667.9,945.1,-28134.6 r 0 u 0,1,0; pose f1836 p 5824.8,1247,-25992.5 t 7073.5,993.3,-29356.7 r 0 u 0,1,0; pose f1839 p 6257,1471.9,-27182.5 t 7557.9,1282.7,-30531.2 r 0 u 0,1,0; pose f1842 p 6733.9,1912.9,-28294.7 t 8057.4,1724.6,-31634.6 r 0 u 0,1,0; pose f1845 p 7215.9,2434.6,-29369.8 t 8534.4,2246.3,-32711.6 r 0 u 0,1,0; pose f1848 p 7686.6,3000.5,-30427.3 t 8976.4,2812.2,-33780.3 r 0 u 0,1,0; pose f1851 p 8158.6,3546.8,-31487.3 t 9403.1,3358.5,-34857.5 r 0 u 0,1,0; pose f1854 p 8626.7,4097.5,-32510.8 t 9817,3909.2,-35900.4 r 0 u 0,1,0; pose f1857 p 9086.9,4638.9,-33480.6 t 10220.2,4450.6,-36889.7 r 0 u 0,1,0; pose f1860 p 9537.5,5119.6,-34404.2 t 10615.3,4931.3,-37831.3 r 0 u 0,1,0; pose f1863 p 9971.4,5507.6,-35284.6 t 10998,5319.3,-38727.3 r 0 u 0,1,0; pose f1866 p 10375.5,5811.1,-36112 t 11356.9,5622.8,-39567.9 r 0 u 0,1,0; pose f1869 p 10743.1,6026.1,-36883.1 t 11684.4,5786,-40346.9 r 0 u 0,1,0; pose f1872 p 11075.7,6135.2,-37604.5 t 11981.8,5838.9,-41073.3 r 0 u 0,1,0; pose f1875 p 11371.6,6218.7,-38269.1 t 12246.3,5869.5,-41741.1 r 0 u 0,1,0; pose f1878 p 11639.5,6263.5,-38888.4 t 12485.3,5865.6,-42362.3 r 0 u 0,1,0; pose f1881 p 11890.2,6272,-39477.2 t 12708,5829.7,-42952.4 r 0 u 0,1,0; pose f1884 p 12132.6,6291.7,-40047.8 t 12894.2,5505.3,-43474.6 r 0 u 0,1,0; pose f1887 p 12372.8,6320.2,-40612.8 t 13055.4,4966.6,-43875.2 r 0 u 0,1,0; pose f1888 p 12450.3,6353.1,-40795.2 t 13105.3,4817.1,-43981.6 r 0 u 0,1,0; the frame takes Frame 14's descent from the raised overlook and glides over the pixel island toward its far shore (f1728–1790.8); a climb of the continent's river from the shore, through the lake and the gorge to the col (f1790.8–1875); it lifts off the line there and begins its rise (f1875–f1888); the place is the line of the probe s15-continent from the shore to the col, on its own clock, entered 18 u high over the island with Frame 14's speed and acceleration kept; the lens opens over the entry and stands (lens f1728–f1764 66 °); no roll anywhere
- joins: arrives on Frame 14's descent, leaves into the white gate with the disc blowing out
- source: reference/00_source/original.mp4 · 57.5–63.3 s

The reference's card reads “One sentence, one world” / “One prompt builds a playable block world”. The image shows the world; the line is the reference's own card, not a lab's or a builder's claim. The in-world prompt is Frame 14's and is gone here; this frame carries only the HUD card at 59.0.

## Frame 16 — The white gate

- status: built
- scene: The camera rises off Frame 15's lift and climbs over the continent to look straight down on it, the continent keeping its place in the picture; as it comes to rest a 32-block survey band crosses the land from rim to rim, then the world's own light gathers — the bloom swells, the blocks bleach from the rim in, a halo lights about its outline — and the frame steps to paper at the gate
- window: 1888–1968 (80 f, 2.667 s) · 62.933–65.600 s
- mark: kept
- claim: No copy. The year holds 2026.06.
- device: the continent seen whole from above, a 32-block survey band crossing it, then washed by its own light — its bloom, its blocks bleaching, a halo about its outline; the gate layer
- verb: none
- camera: path x 0 z 0; pose f1888 p 12450.3,6353.1,-40795.2 t 13105.3,4817.1,-43981.6 r 0 u 39.1,0,-92; pose f1889 p 12672,6553.4,-41316.6 t 13242.3,4512.5,-44223.7 r 0 u 39.1,0,-92; pose f1891 p 12872.7,6945.2,-41789 t 13359.3,4476.7,-44360.3 r 0 u 39.1,0,-92; pose f1892 p 13047.9,7570.2,-42201.1 t 13454.1,4756.9,-44406.1 r 0 u 39.1,0,-92; pose f1893 p 13193.8,8459.4,-42544.2 t 13525,5380.7,-44375.5 r 0 u 39.1,0,-92; pose f1895 p 13307.6,9634.5,-42812 t 13570.2,6361,-44280.7 r 0 u 39.1,0,-92; pose f1896 p 13387.5,11108,-42999.9 t 13588.7,7699.1,-44131.7 r 0 u 39.1,0,-92; pose f1897 p 13432.4,12884.3,-43105.6 t 13579.8,9387.2,-43936.5 r 0 u 39.1,0,-92; pose f1899 p 13442.2,14960,-43128.6 t 13543.7,11409.9,-43701.4 r 0 u 39.1,0,-92; pose f1900 p 13417.2,17325,-43069.8 t 13481.4,13746.4,-43431.7 r 0 u 39.1,0,-92; pose f1901 p 13358.6,19963,-42931.9 t 13394.1,16371.3,-43132.4 r 0 u 39.1,0,-92; pose f1903 p 13267.9,22852,-42718.7 t 13283.8,19255.7,-42808.3 r 0 u 39.1,0,-92; pose f1904 p 13147.5,25965.4,-42435.4 t 13152.8,22368,-42465.3 r 0 u 39.1,0,-92; pose f1905 p 12999.9,29272.2,-42088.1 t 13003.2,25674.8,-42106.6 r 0 u 39.1,0,-92; pose f1907 p 12828.1,32738.3,-41683.8 t 12831.3,29140.9,-41702.4 r 0 u 39.1,0,-92; pose f1908 p 12635.3,36326.5,-41230.4 t 12638.6,32729.1,-41249 r 0 u 39.1,0,-92; pose f1909 p 12425.3,39997.7,-40736.3 t 12428.6,36400.2,-40754.8 r 0 u 39.1,0,-92; pose f1911 p 12201.7,43711.3,-40210.2 t 12204.9,40113.9,-40228.7 r 0 u 39.1,0,-92; pose f1912 p 11968.3,47426.2,-39661.1 t 11971.6,43828.8,-39679.7 r 0 u 39.1,0,-92; pose f1913 p 11729.1,51101.1,-39098.4 t 11732.4,47503.7,-39117 r 0 u 39.1,0,-92; pose f1915 p 11488,54695.5,-38531.3 t 11491.3,51098,-38549.8 r 0 u 39.1,0,-92; pose f1916 p 11248.8,58170.1,-37968.6 t 11252.1,54572.7,-37987.1 r 0 u 39.1,0,-92; pose f1917 p 11015.3,61487.9,-37419.1 t 11018.6,57890.4,-37437.6 r 0 u 39.1,0,-92; pose f1919 p 10790.8,64614.4,-36891 t 10794.1,61017,-36909.6 r 0 u 39.1,0,-92; pose f1920 p 10578.6,67518.7,-36391.9 t 10581.9,63921.3,-36410.4 r 0 u 39.1,0,-92; pose f1921 p 10381.7,70174.1,-35928.4 t 10384.9,66576.6,-35947 r 0 u 39.1,0,-92; pose f1923 p 10202.3,72558.3,-35506.5 t 10205.6,68960.9,-35525.1 r 0 u 39.1,0,-92; pose f1924 p 10042.7,74655.1,-35130.9 t 10045.9,71057.7,-35149.4 r 0 u 39.1,0,-92; pose f1925 p 9904.1,76453.9,-34805 t 9907.4,72856.5,-34823.5 r 0 u 39.1,0,-92; pose f1927 p 9787.6,77951.4,-34530.9 t 9790.9,74354,-34549.5 r 0 u 39.1,0,-92; pose f1928 p 9693.4,79151.6,-34309.3 t 9696.7,75554.2,-34327.8 r 0 u 39.1,0,-92; pose f1929 p 9620.9,80067,-34138.8 t 9624.2,76469.6,-34157.3 r 0 u 39.1,0,-92; pose f1931 p 9568.9,80718.7,-34016.4 t 9572.2,77121.3,-34035 r 0 u 39.1,0,-92; pose f1932 p 9535.3,81137.8,-33937.2 t 9538.6,77540.4,-33955.8 r 0 u 39.1,0,-92; pose f1933 p 9516.9,81365.5,-33893.9 t 9520.2,77768,-33912.5 r 0 u 39.1,0,-92; pose f1935 p 9509.7,81454,-33877 t 9513,77856.5,-33895.5 r 0 u 39.1,0,-92; pose f1936 p 9508.6,81467.2,-33874.4 t 9511.9,77869.8,-33893 r 0 u 39.1,0,-92; pose f1938 p 9508.6,81467.2,-33874.4 t 9511.9,77869.8,-33893 r 0 u 39.1,0,-92; pose f1940 p 9508.6,81467.2,-33874.4 t 9511.9,77869.8,-33893 r 0 u 39.1,0,-92; pose f1942 p 9508.6,81467.2,-33874.4 t 9511.9,77869.8,-33893 r 0 u 39.1,0,-92; pose f1943 p 9508.6,81467.2,-33874.4 t 9511.9,77869.8,-33893 r 0 u 39.1,0,-92; pose f1945 p 9508.6,81467.2,-33874.4 t 9511.9,77869.8,-33893 r 0 u 39.1,0,-92; pose f1947 p 9508.6,81467.2,-33874.4 t 9511.9,77869.8,-33893 r 0 u 39.1,0,-92; pose f1949 p 9508.6,81467.2,-33874.4 t 9511.9,77869.8,-33893 r 0 u 39.1,0,-92; pose f1951 p 9508.6,81467.2,-33874.4 t 9511.9,77869.8,-33893 r 0 u 39.1,0,-92; pose f1953 p 9508.6,81467.2,-33874.4 t 9511.9,77869.8,-33893 r 0 u 39.1,0,-92; pose f1954 p 9508.6,81467.2,-33874.4 t 9511.9,77869.8,-33893 r 0 u 39.1,0,-92; pose f1956 p 9508.6,81467.2,-33874.4 t 9511.9,77869.8,-33893 r 0 u 39.1,0,-92; pose f1958 p 9508.6,81467.2,-33874.4 t 9511.9,77869.8,-33893 r 0 u 39.1,0,-92; pose f1960 p 9508.6,81467.2,-33874.4 t 9511.9,77869.8,-33893 r 0 u 39.1,0,-92; pose f1962 p 9508.6,81467.2,-33874.4 t 9511.9,77869.8,-33893 r 0 u 39.1,0,-92; pose f1964 p 9508.6,81467.2,-33874.4 t 9511.9,77869.8,-33893 r 0 u 39.1,0,-92; pose f1966 p 9508.6,81467.2,-33874.4 t 9511.9,77869.8,-33893 r 0 u 39.1,0,-92; pose f1967 p 9508.6,81467.2,-33874.4 t 9511.9,77869.8,-33893 r 0 u 39.1,0,-92; pose f1968 p 9508.6,81467.2,-33874.4 t 9511.9,77869.8,-33893 r 0 u 39.1,0,-92; the frame lifts off the line at the col, its speed carried, and climbs while its forward run spends itself, the view tilting down to the world beneath until the craft is at rest above the range's north side (f1888–f1936); a hold there, the whole continent in the picture and the pixel island at its foot, as the land's own light gathers to the gate (f1936–f1962); the lens stands open through the still and the gate, so the step out of the white is the world hanging in its rim of light with the corners dark; no roll anywhere
- joins: arrives on Frame 15's lift mid-move, its speed carried; leaves on the top-down rest, the white continent hanging out of the white into Frame 17
- source: none — the film's own step (C39); the capture's first white

The film's only white, nine frames, a step and not a dissolve. Before it the light is the world's
own and never covers half the frame; the gate carries the peak. The HUD goes under it: paper on
white is 1.12:1 and the film would rather cover the date than print it illegibly.

## Frame 17 — The fall to black

- status: built
- scene: Out of the white the white continent hangs whole from above, its wash sinking back into colour under a rim of light; the camera lets go and drops straight down over the centre, the ground opening under it, swings level over the peak and off the far rim, the ground streaming down the picture into black
- window: 1968–2048 (80 f, 2.667 s) · 65.600–68.267 s
- mark: kept
- claim: No copy. The year holds 2026.06 → 09.
- device: the continent out of the white, then the ground rushing up and streaming past — slot 15's world to its last lit frame; nothing new
- verb: none
- camera: path x 0 z 0; pose f1968 p 9508.6,81467.2,-33874.4 t 9511.9,77869.8,-33893 r 0 u 39.1,0,-92; pose f1969 p 9508.6,81467.1,-33874.4 t 9508.6,77869.6,-33874.4 r 0 u 0.391,0,-0.92; pose f1970 p 9508.6,81465.7,-33874.4 t 9508.6,77868.3,-33874.4 r 0 u 0.391,0,-0.92; pose f1971 p 9508.6,81460,-33874.4 t 9508.6,77862.5,-33874.4 r 0 u 0.391,0,-0.92; pose f1972 p 9508.6,81445.2,-33874.4 t 9508.6,77847.7,-33874.4 r 0 u 0.391,0,-0.92; pose f1973 p 9508.6,81415,-33874.4 t 9508.6,77817.5,-33874.4 r 0 u 0.391,0,-0.92; pose f1974 p 9508.6,81362.2,-33874.4 t 9508.6,77764.7,-33874.4 r 0 u 0.391,0,-0.92; pose f1975 p 9508.6,81278.6,-33874.4 t 9508.6,77681.2,-33874.4 r 0 u 0.391,0,-0.92; pose f1976 p 9508.6,81155.5,-33874.4 t 9508.6,77558,-33874.4 r 0 u 0.391,0,-0.92; pose f1977 p 9508.6,80983.6,-33874.4 t 9508.6,77386.1,-33874.4 r 0 u 0.391,0,-0.92; pose f1978 p 9508.6,80753.6,-33874.4 t 9508.6,77156.2,-33874.4 r 0 u 0.391,0,-0.92; pose f1979 p 9508.6,80456.2,-33874.4 t 9508.6,76858.8,-33874.4 r 0 u 0.391,0,-0.92; pose f1980 p 9508.6,80082.3,-33874.4 t 9508.6,76484.8,-33874.4 r 0 u 0.391,0,-0.92; pose f1981 p 9508.6,79623,-33874.4 t 9508.6,76025.5,-33874.4 r 0 u 0.391,0,-0.92; pose f1982 p 9508.6,79070.1,-33874.4 t 9508.6,75472.6,-33874.4 r 0 u 0.391,0,-0.92; pose f1983 p 9508.6,78416.1,-33874.4 t 9508.6,74818.6,-33874.4 r 0 u 0.391,0,-0.92; pose f1984 p 9508.6,77654.1,-33874.4 t 9508.6,74056.7,-33874.4 r 0 u 0.391,0,-0.92; pose f1985 p 9508.6,76778.3,-33874.4 t 9508.6,73180.8,-33874.4 r 0 u 0.391,0,-0.92; pose f1986 p 9508.6,75783.5,-33874.4 t 9508.6,72186,-33874.4 r 0 u 0.391,0,-0.92; pose f1987 p 9508.6,74665.9,-33874.4 t 9508.6,71068.4,-33874.4 r 0 u 0.391,0,-0.92; pose f1988 p 9508.6,73422.6,-33874.4 t 9508.6,69825.2,-33874.4 r 0 u 0.391,0,-0.92; pose f1989 p 9508.6,72051.9,-33874.4 t 9508.6,68454.5,-33874.4 r 0 u 0.391,0,-0.92; pose f1990 p 9508.6,70553.2,-33874.4 t 9508.6,66955.7,-33874.4 r 0 u 0.391,0,-0.92; pose f1991 p 9508.6,68927.1,-33874.4 t 9508.6,65329.6,-33874.4 r 0 u 0.391,0,-0.92; pose f1992 p 9508.6,67175.3,-33874.4 t 9508.6,63577.8,-33874.4 r 0 u 0.391,0,-0.92; pose f1993 p 9508.6,65300.6,-33874.4 t 9508.6,61703.1,-33874.4 r 0 u 0.391,0,-0.92; pose f1994 p 9508.6,63307.1,-33874.4 t 9508.6,59709.6,-33874.4 r 0 u 0.391,0,-0.92; pose f1995 p 9508.6,61199.6,-33874.4 t 9508.6,57602.2,-33874.4 r 0 u 0.391,0,-0.92; pose f1996 p 9508.6,58984.2,-33874.4 t 9508.6,55386.7,-33874.4 r 0 u 0.391,0,-0.92; pose f1997 p 9508.6,56667.7,-33874.4 t 9508.6,53070.2,-33874.4 r 0 u 0.391,0,-0.92; pose f1998 p 9508.6,54257.5,-33874.4 t 9508.6,50660.1,-33874.4 r 0 u 0.391,0,-0.92; pose f1999 p 9508.6,51762.1,-33874.4 t 9508.6,48164.6,-33874.4 r 0 u 0.391,0,-0.92; pose f2000 p 9508.6,49190.1,-33874.4 t 9508.6,45592.6,-33874.4 r 0 u 0.391,0,-0.92; pose f2001 p 9508.6,46550.6,-33874.4 t 9508.6,42953.2,-33874.4 r 0 u 0.391,0,-0.92; pose f2002 p 9508.6,43853.1,-33874.4 t 9508.6,40255.6,-33874.4 r 0 u 0.391,0,-0.92; pose f2003 p 9508.6,41106.8,-33874.4 t 9508.6,37509.4,-33874.4 r 0 u 0.391,0,-0.92; pose f2004 p 9508.6,38321,-33874.4 t 9508.6,34723.5,-33874.4 r 0 u 0.391,0,-0.92; pose f2005 p 9508.6,35504.4,-33874.4 t 9508.6,31906.9,-33874.4 r 0 u 0.391,0,-0.92; pose f2006 p 9508.6,32665.1,-33874.4 t 9508.6,29067.6,-33874.4 r 0 u 0.391,0,-0.92; pose f2007 p 9508.6,29810.6,-33874.4 t 9508.6,26213.1,-33874.4 r 0 u 0.391,0,-0.92; pose f2008 p 9508.6,26946.9,-33874.4 t 9508.6,23349.4,-33874.4 r 0 u 0.391,0,-0.92; pose f2009 p 9508.6,24078.8,-33874.4 t 9508.6,20481.3,-33874.4 r 0 u 0.391,0,-0.92; pose f2010 p 9508.6,21209.5,-33874.4 t 9508.6,17612,-33874.4 r 0 u 0.391,0,-0.92; pose f2013 p 9514.7,18340.2,-33888.9 t 9514.7,14742.7,-33888.9 r 0 u 0.391,0,-0.92; pose f2016 p 9592.8,15479.4,-34072.6 t 9592.8,11881.9,-34072.6 r 0 u 0.391,0,-0.92; pose f2019 p 9866.7,12703.6,-34716.9 t 9866.7,9106.1,-34716.9 r 0 u 0.391,0,-0.92; pose f2022 p 10431.8,10238.7,-36046.5 t 10479.4,6643.3,-36158.3 r 0 u 0.391,0.034,-0.92; pose f2025 p 11283.4,8390.7,-38049.9 t 11547.5,4857.1,-38671.1 r 0 u 0.384,0.188,-0.904; pose f2028 p 12320.4,7318.3,-40489.6 t 12903.9,4044.6,-41862.3 r 0 u 0.356,0.415,-0.837; pose f2031 p 13429.2,6897.5,-43098.1 t 14265.9,4004.9,-45066.5 r 0 u 0.315,0.595,-0.74; pose f2032 p 13429.2,6897.5,-43098.1 t 14265.9,4004.9,-45066.5 r 0 u 0.315,0.595,-0.74; pose f2044 p -678.039,2068.023,2647.043 t 89.708,1789.211,0 r 0 u -0.03,1,0; pose f2048 p -678.039,2068.023,2647.043 t 89.708,1789.211,0 r 0 u -0.03,1,0; the fall: Frame 16's last key is this window's first, at rest; a drop over the range's north side to 125 u over the continent's base by f2010, its speed the smootherstep's own, 5.32 world units a frame at the turn with no step of speed there; a turn to level whose heading eases in and out, over the col and down the range's north slope and off the north rim, the last of it under black; the view straight down while the ground streams down the picture, pitching up from the turn's half to 48°; a level run under black to the gate; and the stand the law holds at Frame 18's dock, taken under the gate and held from f2044; the picture's up is the drop's own plane; the lens, open since Frame 15's entry, closes to the film's own under the black (lens f2033–f2044 38 °)
- joins: arrives on Frame 16's rest as the white gate lifts, at rest; the continent's last lit frame is f2032, black from f2033, the black gate covering f2036–2047; leaves on the stand Frame 18 opens on
- source: none — the film's own step (C39); the capture's first black

The film's only black, twelve frames, a step. The date crosses it, because paper on dip is
18.79:1 and the film has one place where the date can be read in the dark.

## Frame 18 — Navier–Stokes

- status: built
- scene: Out of the black the last claim's date stands and an equation is written stroke by stroke above the parked head; it brightens and breaks into dust that gathers into a long loaf tilted up to the right; the loaf draws onto the head into an orb, which whitens and bursts into rays and a hanging field; under the thinning field the film's pixel island rises whole from below as the camera is thrown back, the beam standing on it, and holds
- window: 2048–2432 (384 f, 12.800 s) · 68.267–81.067 s
- mark: changed
- claim: 2026.09.01 → 09.08 · "Navier–Stokes" · "10,000 agents, 88 hours; unconfirmed, disputed." · the days roll to 78.6 s
- device: the equation as drawn wire whose own grains are the dust; the loaf; the orb at the head; the burst's rays; and the island of slots 15–17 itself, back from devices/one-world.js — nothing closed, no verdict, no second terrain
- verb: prove
- camera: path x 0 z 0; pose f2048 p -771.785,413.151,2647.043 t -4.037,134.339,0 r 0 u -0.03,1,0; pose f2060 p -771.785,413.151,2647.043 t -4.037,134.339,0 r 0 u -0.03,1,0; pose f2072 p -771.785,413.151,2647.043 t -4.037,134.339,0 r 0 u -0.03,1,0; pose f2084 p -771.785,413.151,2647.043 t -4.037,134.339,0 r 0 u -0.03,1,0; pose f2095 p -771.785,413.151,2647.043 t -4.037,134.339,0 r 0 u -0.03,1,0; pose f2107 p -771.785,413.151,2647.043 t -4.037,134.339,0 r 0 u -0.03,1,0; pose f2119 p -771.785,413.151,2647.043 t -4.037,134.339,0 r 0 u -0.03,1,0; pose f2131 p -771.785,413.151,2647.043 t -4.037,134.339,0 r 0 u -0.03,1,0; pose f2134 p -771.785,413.151,2647.043 t -4.037,134.339,0 r 0 u -0.03,1,0; pose f2173 p -772.17,413.26,2646.771 t -4.293,134.374,-0.054 r 0 u -0.03,1,0; pose f2175 p -774.583,413.957,2645.041 t -5.918,134.589,-0.398 r 0 u -0.03,1,0; pose f2178 p -780.322,415.659,2640.85 t -9.842,135.104,-1.227 r 0 u -0.03,1,0; pose f2180 p -789.981,418.621,2633.634 t -16.569,135.976,-2.649 r 0 u -0.03,1,0; pose f2183 p -803.557,422.953,2623.209 t -26.238,137.212,-4.694 r 0 u -0.03,1,0; pose f2186 p -820.547,428.64,2609.713 t -38.679,138.774,-7.327 r 0 u -0.03,1,0; pose f2188 p -840.055,435.57,2593.544 t -53.475,140.593,-10.459 r 0 u -0.03,1,0; pose f2191 p -860.895,443.549,2575.302 t -70.016,142.57,-13.962 r 0 u -0.03,1,0; pose f2193 p -881.692,452.324,2555.729 t -87.562,144.591,-17.68 r 0 u -0.03,1,0; pose f2196 p -900.986,461.608,2535.647 t -105.299,146.536,-21.442 r 0 u -0.03,1,0; pose f2199 p -917.336,471.097,2515.9 t -122.4,148.28,-25.073 r 0 u -0.03,1,0; pose f2201 p -929.422,480.491,2497.296 t -138.081,149.713,-28.409 r 0 u -0.03,1,0; pose f2204 p -936.146,489.521,2480.543 t -151.662,150.739,-31.305 r 0 u -0.03,1,0; pose f2206 p -936.739,497.964,2466.195 t -162.625,151.288,-33.651 r 0 u -0.03,1,0; pose f2209 p -930.862,505.667,2454.585 t -170.671,151.328,-35.386 r 0 u -0.03,1,0; pose f2212 p -918.707,512.57,2445.771 t -175.782,150.869,-36.503 r 0 u -0.03,1,0; pose f2214 p -901.105,518.725,2439.474 t -178.277,149.973,-37.071 r 0 u -0.03,1,0; pose f2217 p -879.622,524.318,2435.019 t -178.871,148.765,-37.239 r 0 u -0.03,1,0; pose f2219 p -856.542,529.666,2431.344 t -178.667,147.427,-37.239 r 0 u -0.03,1,0; pose f2222 p -832.133,534.708,2428.492 t -177.666,145.975,-37.071 r 0 u -0.03,1,0; pose f2224 p -804.647,539.001,2427.61 t -174.771,144.257,-36.503 r 0 u -0.03,1,0; pose f2227 p -773.035,542.24,2429.456 t -169.273,142.179,-35.386 r 0 u -0.03,1,0; pose f2230 p -736.966,544.257,2434.387 t -160.855,139.707,-33.651 r 0 u -0.03,1,0; pose f2232 p -696.707,545.006,2442.42 t -149.541,136.859,-31.305 r 0 u -0.03,1,0; pose f2235 p -653.02,544.542,2453.287 t -135.633,133.69,-28.409 r 0 u -0.03,1,0; pose f2237 p -607.041,543.002,2466.495 t -119.651,130.293,-25.073 r 0 u -0.03,1,0; pose f2240 p -560.175,540.585,2481.383 t -102.28,126.779,-21.442 r 0 u -0.03,1,0; pose f2243 p -513.977,537.535,2497.181 t -84.305,123.275,-17.68 r 0 u -0.03,1,0; pose f2245 p -470.045,534.12,2513.071 t -66.554,119.912,-13.962 r 0 u -0.03,1,0; pose f2248 p -429.903,530.615,2528.24 t -49.842,116.816,-10.459 r 0 u -0.03,1,0; pose f2250 p -394.893,527.277,2541.94 t -34.909,114.1,-7.327 r 0 u -0.03,1,0; pose f2253 p -366.058,524.335,2553.55 t -22.362,111.85,-4.694 r 0 u -0.03,1,0; pose f2256 p -344.033,521.961,2562.63 t -12.618,110.125,-2.649 r 0 u -0.03,1,0; pose f2258 p -328.931,520.26,2568.98 t -5.843,108.937,-1.227 r 0 u -0.03,1,0; pose f2261 p -320.231,519.244,2572.699 t -1.893,108.251,-0.398 r 0 u -0.03,1,0; pose f2263 p -316.665,518.814,2574.245 t -0.258,107.968,-0.054 r 0 u -0.03,1,0; pose f2266 p -316.108,518.746,2574.49 t 0,107.924,0 r 0 u -0.03,1,0; pose f2272 p -316.108,518.746,2574.49 t 0,107.924,0 r 0 u -0.03,1,0; pose f2278 p -316.108,518.746,2574.49 t 0,107.924,0 r 0 u -0.03,1,0; pose f2284 p -316.108,518.746,2574.49 t 0,107.924,0 r 0 u -0.03,1,0; pose f2290 p -316.108,518.746,2574.49 t 0,107.924,0 r 0 u -0.03,1,0; pose f2296 p -316.108,518.746,2574.49 t 0,107.924,0 r 0 u -0.03,1,0; pose f2302 p -316.108,518.746,2574.49 t 0,107.924,0 r 0 u -0.03,1,0; pose f2308 p -316.108,518.746,2574.49 t 0,107.924,0 r 0 u -0.03,1,0; pose f2314 p -316.108,518.746,2574.49 t 0,107.924,0 r 0 u -0.03,1,0; pose f2320 p -316.108,518.746,2574.49 t 0,107.924,0 r 0 u -0.03,1,0; pose f2323 p -318.774,520.849,2578.135 t 0,107.596,0 r 0 u -0.03,1,0; pose f2326 p -336.243,534.624,2602.014 t 0,105.446,0 r 0 u -0.03,1,0; pose f2329 p -380.145,569.247,2662.029 t 0,100.041,0 r 0 u -0.03,1,0; pose f2332 p -458.91,631.363,2769.701 t 0,90.346,0 r 0 u -0.03,1,0; pose f2335 p -578.04,725.312,2932.553 t 0,75.681,0 r 0 u -0.03,1,0; pose f2338 p -740.391,853.346,3154.488 t 0,55.696,0 r 0 u -0.03,1,0; pose f2341 p -946.451,1015.85,3436.172 t 0,30.33,0 r 0 u -0.03,1,0; pose f2344 p -1194.618,1211.56,3775.417 t 0,-0.219,0 r 0 u -0.03,1,0; pose f2347 p -1481.478,1437.784,4167.556 t 0,-35.531,0 r 0 u -0.03,1,0; pose f2350 p -1802.086,1690.623,4605.828 t 0,-74.997,0 r 0 u -0.03,1,0; pose f2353 p -2150.242,1965.188,5081.759 t 0,-117.854,0 r 0 u -0.03,1,0; pose f2356 p -2518.773,2255.82,5585.542 t 0,-163.22,0 r 0 u -0.03,1,0; pose f2359 p -2899.807,2556.312,6106.417 t 0,-210.124,0 r 0 u -0.03,1,0; pose f2361 p -3285.055,2860.128,6633.053 t 0,-257.547,0 r 0 u -0.03,1,0; pose f2364 p -3666.089,3160.62,7153.927 t 0,-304.452,0 r 0 u -0.03,1,0; pose f2367 p -4034.619,3451.252,7657.71 t 0,-349.817,0 r 0 u -0.03,1,0; pose f2370 p -4382.776,3725.816,8133.642 t 0,-392.675,0 r 0 u -0.03,1,0; pose f2373 p -4703.384,3978.655,8571.914 t 0,-432.141,0 r 0 u -0.03,1,0; pose f2376 p -4990.244,4204.88,8964.053 t 0,-467.453,0 r 0 u -0.03,1,0; pose f2379 p -5238.41,4400.59,9303.297 t 0,-498.002,0 r 0 u -0.03,1,0; pose f2382 p -5444.47,4563.094,9584.982 t 0,-523.367,0 r 0 u -0.03,1,0; pose f2385 p -5606.821,4691.128,9806.917 t 0,-543.352,0 r 0 u -0.03,1,0; pose f2388 p -5725.951,4785.076,9969.768 t 0,-558.017,0 r 0 u -0.03,1,0; pose f2391 p -5804.716,4847.192,10077.44 t 0,-567.713,0 r 0 u -0.03,1,0; pose f2394 p -5848.619,4881.815,10137.455 t 0,-573.117,0 r 0 u -0.03,1,0; pose f2397 p -5866.087,4895.591,10161.335 t 0,-575.268,0 r 0 u -0.03,1,0; pose f2400 p -5868.754,4897.694,10164.98 t 0,-575.596,0 r 0 u -0.03,1,0; pose f2410 p -5868.754,4897.694,10164.98 t 0,-575.596,0 r 0 u -0.03,1,0; pose f2419 p -5868.754,4897.694,10164.98 t 0,-575.596,0 r 0 u -0.03,1,0; pose f2429 p -5868.754,4897.694,10164.98 t 0,-575.596,0 r 0 u -0.03,1,0; pose f2432 p -5868.754,4897.694,10164.98 t 0,-575.596,0 r 0 u -0.03,1,0; the stand the law holds from the black through the writing; a sway to the eye's left that swings the loaf's near end against its far one and settles in front of the head (f2134–2266); the locked centre through the orb's whitening and its burst; the pull-back the burst throws, 14.6 to 72 world units — a fifth of the law's stand — swinging to the island's start side, on one smootherstep to the island's hold (f2320–2400), the head at four tenths of the height and the island whole beneath it; every key carries the station's up
- joins: arrives on Frame 17's last key, at rest, the head dashing up to its dock over the first sixteen frames; leaves at rest on the island's hold, the stand the credit climbs from
- source: OpenAI, 8 Sep 2026 · https://openai.com/index/navier-stokes-solution/ · Science/AAAS, 8 Sep 2026, https://www.science.org/content/article/how-ai-math-breakthrough-ignited-controversy

The reference closed on a settled proof. It was announced, unconfirmed and disputed by working
mathematicians the same day; the film says the claim and its dispute on screen, not a verdict. It is the
loudest node because it is the least certain one, and that is the piece's argument.

## Frame 19 — The credit

- status: outline
- scene: The beam climbs and signs two lines under the terrain
- window: 2432–2528 (96 f, 3.200 s) · 81.067–84.267 s
- mark: changed
- claim: No date. Two lines, typed.
- device: the beam's head and its own label
- verb: sign
- camera: a climb up the beam at ×3.3, content falling; then a hold and a pull-back — slot 18's rest held two frames, the settle onto the park by f2444 (the head at 21 % W / 52 % H), the hold while the first line types to f2452, the slide to the frame's centre by f2470, and the shrink from there with the head its fixed point, cruising at ×0.24 from f2516; path x 0 z 0; pose f2432 p -771.78,413.15,2647.04 t -4.04,134.34,0 r -1.66; pose f2434 p -771.78,413.15,2647.04 t -4.04,134.34,0 r -1.66; pose f2440 p -563.86,349.23,2647.04 t 203.88,70.42,0 r -1.66; pose f2446 p -454.88,315.59,2647.04 t 312.87,36.78,0 r -1.66; pose f2452 p -454.88,315.59,2647.04 t 312.87,36.78,0 r -1.66; pose f2458 p -536.21,307.44,2657.13 t 234.46,27.56,0 r -1.66; pose f2464 p -704.63,296.92,2723.74 t 85.36,10.03,0 r -1.66; pose f2470 p -838.94,304.67,2892.5 t 0,0,0 r -1.66; pose f2476 p -927.29,336.75,3197.12 t 0,0,0 r -1.66; pose f2482 p -1061.38,385.45,3659.44 t 0,0,0 r -1.66; pose f2488 p -1244.08,451.8,4289.35 t 0,0,0 r -1.66; pose f2494 p -1474.82,535.59,5084.89 t 0,0,0 r -1.66; pose f2500 p -1749.57,635.37,6032.16 t 0,0,0 r -1.66; pose f2506 p -2060.84,748.41,7105.38 t 0,0,0 r -1.66; pose f2512 p -2397.72,870.75,8266.87 t 0,0,0 r -1.66; pose f2518 p -2745.93,997.2,9467.43 t 0,0,0 r -1.66; pose f2520 p -2862.3,1039.46,9868.63 t 0,0,0 r -1.66; pose f2522 p -2978.66,1081.72,10269.83 t 0,0,0 r -1.66; pose f2524 p -3095.02,1123.98,10671.03 t 0,0,0 r -1.66; pose f2526 p -3211.39,1166.23,11072.23 t 0,0,0 r -1.66; pose f2528 p -3327.75,1208.49,11473.43 t 0,0,0 r -1.66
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
- camera: pull-back at ×0.34, accelerating; the warp to ×1/75; ease out; a dead hold of 2 s — from the seam the aim leaves the head and the line rushes up, the head off the film by f2538; the dolly takes its second rise from f2536 to its peak at f2564 and the camera swings to the face-on stand, the J's foot in the frame by f2553, its top back by f2568, easing out at f2589 (the curve at 21–79 % W, 26–75 % H), still from f2589; path x 0 z 0; pose f2528 p -3327.75,1208.49,11473.43 t 0,0,0 r -1.66; pose f2530 p -3447.79,1243.24,11874.81 t -1.69,-21.92,0 r -1.66; pose f2532 p -3588.09,1235.78,12277.29 t -21.5,-279.23,0 r -1.66; pose f2534 p -3764.34,1151.59,12681.85 t -84.38,-1096.98,0 r -1.67; pose f2536 p -3987.68,964.03,13089.39 t -201.22,-2619.92,0 r -1.68; pose f2538 p -4275.71,657.62,13538.27 t -360.65,-4703.22,0 r -1.71; pose f2540 p -4679.59,237.16,14206.08 t -537.81,-7021.95,0 r -1.75; pose f2542 p -5243.15,-287.84,15278.23 t -716.59,-9362.69,0 r -1.75; pose f2544 p -5989.52,-908.72,16907.99 t -895.59,-11703.44,0 r -1.71; pose f2546 p -6920.52,-1618.63,19216.61 t -1075.11,-14044.14,0 r -1.64; pose f2548 p -8017.37,-2412.98,22293.33 t -1255.5,-16384.63,0 r -1.54; pose f2550 p -9243.02,-3289.31,26195.03 t -1437.28,-18725.32,0 r -1.42; pose f2552 p -10545.77,-4246.73,30945.74 t -1621.17,-21065.6,0 r -1.3; pose f2554 p -11864.09,-5284.83,36535.87 t -1729.42,-23409.45,0 r -1.17; pose f2556 p -13132.25,-6402.4,42921.46 t -1684.76,-25756.5,0 r -1.05; pose f2558 p -14286.26,-7595.99,50023.21 t -1619.17,-28103.02,0 r -0.93; pose f2560 p -15269.7,-8858.46,57725.66 t -1720.58,-30446.58,0 r -0.81; pose f2562 p -16039.01,-10177.88,65876.37 t -3018.02,-32049.33,0 r -0.7; pose f2564 p -16567.56,-11536.68,74285.35 t -5011.81,-30855.81,0 r -0.59; pose f2566 p -16847.57,-12911.68,82715.38 t -6702.88,-29271.51,0 r -0.49; pose f2568 p -16891.67,-14274.31,90882.3 t -8245.5,-27655.75,0 r -0.39; pose f2570 p -16735.98,-15590.15,98533.41 t -9649.96,-26123.85,0 r -0.31; pose f2572 p -16433.03,-16822.23,105465.23 t -10896.96,-24753.85,0 r -0.23; pose f2574 p -16042.82,-17935.02,111525.05 t -11962.28,-23599.42,0 r -0.17; pose f2576 p -15624.56,-18898.13,116612.31 t -12826.22,-22689.14,0 r -0.12; pose f2578 p -15229.74,-19689.54,120679.76 t -13479.89,-22025.07,0 r -0.08; pose f2580 p -14896.98,-20298.21,123734.37 t -13930.74,-21584.03,0 r -0.04; pose f2582 p -14648.87,-20725.94,125837.88 t -14201.92,-21327.05,0 r -0.02; pose f2584 p -14491.04,-20988.42,127107.02 t -14336.03,-21202.6,0 r -0.01; pose f2586 p -14413.08,-21115.62,127713.44 t -14382.22,-21160.17,0 r 0; pose f2588 p -14390.8,-21151.69,127883.38 t -14389.79,-21153.24,0 r 0; pose f2589 p -14389.9,-21153.15,127890.2 t -14389.9,-21153.15,0 r 0; pose f2649 p -14389.9,-21153.15,127890.2 t -14389.9,-21153.15,0 r 0; pose f2688 p -14389.9,-21153.15,127890.2 t -14389.9,-21153.15,0 r 0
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
- camera: a dive at ×57, the rate doubling every 0.2 s; then a level-out into the opening glide, slowing 22 → 13 px/frame — the rest pose held through the window until the island it dives into has landed (stage 6 · T5); path x 0 z 0; pose f2688 p -14389.9,-21153.15,127890.2 t -14389.9,-21153.15,0 r 0; pose f2738 p -14389.9,-21153.15,127890.2 t -14389.9,-21153.15,0 r 0
- joins: the last four frames match Frame 0's first four in position and speed; the seam is off the pulse grid, as the capture's is
- source: none — the film's own structure (C28)

The loop is a landing, not a cut. The seam sits 0.5 s off a bar so the bed does not restart on
it, and the speed is close but not equal across it, which is the capture's own defect and is
kept.
