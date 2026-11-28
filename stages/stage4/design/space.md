# Stage 4 · Space

The five stations of act *The field* — slot 6, Transformer (2017), slot 7, GPT-3 (2020),
slot 8, ChatGPT (2022.11), slot 9, Aurora (2023), slot 10, AlphaFold (2024.10) — what stands
in each and what the geometry affords. The grammar of set families, extent bands and depth
bands is stage 1's, cited not restated
([`stage1/design/space.md`](../../stage1/design/space.md)); the frame-by-frame evidence is this
stage's [`evidence.md`](evidence.md). A station not yet built is marked *designed*.

All five stations float on the act's black void; none has a floor, a room, a scale reference
or colour carried as evidence (stage 1 · The ground). This act carries the film's first
interior: slot 9's ring is the second place the camera is inside a set, after the world
(stage 1 · Space, The one rule). The act's other four stations are volumes and one flat
station, read from the front.

**Owner.** Read by [`plan.md`](plan.md) · T1.1, T1.2; entered through · *Design pages* and
*Staging and camera*.
Admitted by [`choices.md`](choices.md) · C7; bound by [`constraints.md`](constraints.md) ·
K12, K16; answered in [`rationale.md`](rationale.md) · C7, K12. Per slot: C10 (6), C11 (7),
C12 (8), C13 (9), C14 (10).

## Stations

### Slot 6 · Transformer, 2017 · designed

- **Owner.** [`plan.md`](plan.md) · *Staging and camera* · Slot 6; [`choices.md`](choices.md) · C10,
  C23, C25; [`constraints.md`](constraints.md) · K12, K16; [`rationale.md`](rationale.md) · C10,
  C23, C36. The set is C23's and C36's; its pages were written to it by the record line at the
  person's order ([`choices.md`](choices.md) · C26, C36).
- **Station.** The slot's own set, in the family *Volume* (stage 1 · Space): a sentence of eleven
  words as a column of word-nodes, the attention a real Transformer gives it drawn between them as
  arcs, and the paper's title on a perspective plane beside the column. The assembly is built from
  the device's verb, *attend* ([`STORYBOARD.md`](../../../STORYBOARD.md) · Frame 6;
  [`choices.md`](choices.md) · C23). The words are Jay Alammar's sentence from *The Illustrated
  Transformer* (2018): "The animal didn't cross the street because it was too tired."
- **Geometry.** Eleven node places, one word to a place, 80 px of the station frame apart up the
  column, each word 64 px and set 28 px right of its node. The model's six layers stand at the
  column's foot from the first frame — six 260 × 20 px wafers on the node line's extension, their
  centres 44 / 39 / 36 / 34 / 34 px apart, the top wafer's centre 340 px under the query's node
  and 100 px under the last word's, the seams dark until each layer is run; once the sentence has
  gone back into them they rise 500 px to the head and stand with it on the fifth wafer
  ([`choices.md`](choices.md) · C34, C36) ([`../runtime/log.md`](../runtime/log.md) · L21). An arc runs from a query word's node to
  a key word's node, bowing left and toward the camera by 0.78 and 0.80 of its span. The arcs are
  the model's, not a stand-in: the last encoder layer of Helsinki-NLP/`opus-mt-en-de` at revision
  `6183067f` — the paper's base shape, six layers, eight heads, `d_model` 512 — on that sentence,
  its tokens merged to words, the eight heads summed into one weight, and a row that does not sum
  to one stops the run. A link below a quarter of the query's total is not drawn, because the
  softmax has already made it nothing; an arc is as thick as the weight. A word's attention to
  itself is no arc but its own brightness. The query's one long-range link — "it" to "animal",
  three or more steps away — is the node's single `ember` accent, held at five px whatever its
  weight. No faces and no fill: words in `wire`, the ember in `core`, the beam's `beam-pink`, the
  void's black.
- **Extent on screen.** The reference's still, for the record, read from `frames.csv` `obj_*`:
  f522 bbox (0, 283)–(479, 851) capture px, the union of its dome, tracer arc and beam at the full
  frame width. Ours is not a dome: at the hold the column's first word-node reads at 741 px on
  screen, the eleven places 80 px apart in the station frame, and the widest drawn arc fixes the
  left edge of the picture's subject; the measured numbers per frame are the ledger's
  ([`../runtime/log.md`](../runtime/log.md) · L14).
- **Depth band.** The column in the middle band, its arcs bowing toward the camera as far as their
  span; the title plane behind and beside it; the HUD's year, title and subtitle hold the screen
  band above; void behind (stage 1 · The depth bands). Nothing sits between the words.
- **Support · ground · void.** The assembly floats on void `#06070B` with star particles; no
  ground, no pedestal, no cast shadow on a floor. The dust that condenses into the nodes is the
  same void's own material, gathered out of the air in front of the column
  ([`choices.md`](choices.md) · C25).
- **Light.** The line-and-idea family: words and arcs in `wire`, the beam that draws them in
  `beam-pink`, the query's long-range link in `core`, the head `core` against the void
  ([`frame.md`](../../../frame.md) · Palette, Light). No lit faces: the arcs are strokes and the
  words are type.
- **Occlusion.** The head rides up the column through the dash and strikes the query's node — "it"
  — where the ember arc ends, and rests there; the film's reference parks it at (76, 796) capture px
  at f495 and carries it from (84, 764) to (267, 258) over f496–583
  (`head_runs.csv` stretch 8), and ours is the same place on the sentence's own column.
- **Entrance · exit.** Arrives out of the dash: the dust gathers onto the eleven places from the
  window's first frame, each word wiped out of its node behind the gather, the camera swooping
  from ×0.60 onto the hold and the head riding up the column onto the query's node on the arrival
  pulse ([`choices.md`](choices.md) · C25); leaves as the words wipe back into their nodes, the
  line carries the sentence down into the stack, and the stack rises to the head, which hands it
  to slot 7 as it stands ([`STORYBOARD.md`](../../../STORYBOARD.md) · Frame 6, joins;
  ([`choices.md`](choices.md) · C36)). At the foot the six stand at station-frame y −340 / −384 / −423 / −459 / −493 /
  −527; on the head, from since 90 to the window's end, at y 160 / 116 / 77 / 41 / 7 / −27, the
  whole stack inside y −37…+170 and x ±130 ([`choices.md`](choices.md) · C34); from f608 the stack is slot 7's and this
  device draws nothing.
- **Rhymes.** The arcs against slot 9's radial rack streaks: both are the same record seen as
  strokes leaving a centre (stage 1 · Set rhymes). Volume with slots 7 and 10 in this act.
- **What it affords.** A held frame: the arcs need a still picture to be read as weights, and
  the stack at the foot needs the frame to stay while it rises to the head. The geometry does
  not decide the move — that is [`camera.md`](camera.md).

### Slot 7 · GPT-3, 2020 · designed

- **Owner.** [`plan.md`](plan.md) · *Staging and camera* · Slot 7;
  [`choices.md`](choices.md) · C11, C32, C35, C37; [`constraints.md`](constraints.md) · K12, K16;
  [`rationale.md`](rationale.md) · C11, C32, C35, C37.
- **Station.** The slot's own set, in the family *Volume* (stage 1 · Space): our own wafer
  stack copied upward into a pillar — six thin plates of the same 260 px wafer, the head
  carrying the six where slot 6 left them, identical wafers falling in beneath. The pillar and
  the carried stack are one station ([`STORYBOARD.md`](../../../STORYBOARD.md) · Frame 7), and
  the first six are the same object slot 6 left, not a copy ([`choices.md`](choices.md) · C35).
  C11's borrowed tunnel shell is refused; only the mechanism is kept
  ([`choices.md`](choices.md) · C32). It is the film's only still volume: the camera holds and
  the stack rises past.
- **Geometry.** Six wafers on one another, each 260 px wide and 20 px thick; the inherited gaps
  stand 44 / 39 / 36 / 34 / 34 px apart and every slice born in this slot takes 32 px, pitch
  2–2.4× the thickness and then 1.6× ([`choices.md`](choices.md) · C34, C37). The pillar's width is the wafer's
  width: no plate is ever wider than the wafer. Forty-eight new slices by the window's end;
  once past legibility the middle becomes too many to count; the foot is still growing while
  the top has left the frame.
- **Extent on screen.** From `frames.csv` `obj_*`, the reference's still:
  - f573, 19.100 s, hold: bbox (55, 593)–(298, 851) — 243/480 ≈ 51 % of frame width, band
    69.6 %–100 % of frame height.
  - f561, 18.700 s, arrival: bbox (0, 481)–(479, 851), the union of rising verticals; the
    verticals enter from below.
  - f594, 19.800 s, second hold: bbox (42, 444)–(361, 751), ≈ 67 %W, looking into the open
    reference mass.
  - f614, 20.467 s, and f615, 20.500 s, departure: `obj_n` 0; the mass has left the top,
    only rain and the head remain.
  - Ours: the six stand at y 160 / 116 / 77 / 41 / 7 / −27 in the station frame, the whole
    stack inside y −37…+170 and x ±130, the head on the fifth. The column rises 1,300 px by the
    window's end: its crown is out of the frame's top at k105–106 and its foot, at y ≈ −283, is
    still in the frame and still growing; a slice fades across y 520–820 as it rises
    ([`choices.md`](choices.md) · C34, C37) ([`../runtime/log.md`](../runtime/log.md) · L21).
- **Depth band.** The stack in the mid-lower band; the head on the fifth wafer of the carried
  six; void behind; HUD screen band above, which the column crosses only as it dissolves. No second plane behind the pillar.
- **Support · ground · void.** Floats on the void; no ground, no plinth, no shadow-catcher.
  The rain falls between the layers, never over a seam (stage 1 · The depth bands).
- **Light.** The seams are white: `paper #F5F2EC` at full strength, additive over the picture;
  the `ember` sits on the head wafer's seam alone, every other seam paper
  ([`choices.md`](choices.md) · C34; [`../runtime/log.md`](../runtime/log.md) · L18). The plates
  themselves are the line family in `wire`; no lit faces
  ([`frame.md`](../../../frame.md) · Palette).
- **Occlusion.** The head stands on the fifth wafer of the carried six while the column rises
  past it; the born wafers land in beneath, each sooner than the last (`head_runs.csv` stretch
  8 M runs to f583; stretch 9 P f585–587 at 288,100; M f588 at 290,79, offscreen top).
- **Entrance · exit.** Arrives carrying slot 6's stack: s07's first frame holds the six s06's
  last left on the head — the same rows, to the pixel — and the camera travels with the head
  while the stack holds its place ([`choices.md`](choices.md) · C32, C35) ([`../runtime/log.md`](../runtime/log.md) · L21); leaves as the column takes off out of
  the top, dissolving under the HUD's band, the empty rain handing to slot 8
  ([`STORYBOARD.md`](../../../STORYBOARD.md) · Frame 7, joins).
- **Rhymes.** Volume with the dome before it and the chain after it; the pillar has no earlier
  station to pair with — it is the film's first upward scale (readings § 7).
- **What it affords.** A near-hold while it grows: the object performs upward, and a camera
  move would compete with the verb. The carried stack has no depth to travel through, so the
  hold reads the rise as the pillar's own. The geometry does not decide the move — that is
  [`camera.md`](camera.md).

### Slot 8 · ChatGPT, 2022.11 · designed

- **Owner.** [`plan.md`](plan.md) · *Staging and camera* · Slot 8;
  [`choices.md`](choices.md) · C12; [`constraints.md`](constraints.md) · K12, K16;
  [`rationale.md`](rationale.md) · C12.
- **Station.** The slot's own set, in the family *Flat station* (stage 1 · Space): one dark
  rounded panel floating in the void, with an input field across its lower edge and a send
  place at the field's end. The panel is screen content that lives in the station band; its
  typed strings follow the screen band's fixity (stage 1 · The depth bands). Panel and typed
  question are one station ([`STORYBOARD.md`](../../../STORYBOARD.md) · Frame 8).
- **Geometry.** A single plane, rounded rectangle; an input bar along its lower edge; the
  question sits in a bubble above the bar; ours carries one question, no reply bubble.
- **Extent on screen.** From `frames.csv` `obj_*`:
  - f702, 23.400 s, hold: bbox (1, 242)–(391, 851) — 390/480 ≈ 81 % of frame width, band
    28.4 %–100 % of frame height.
  - f621, 20.700 s, arrival: bbox (190, 217)–(259, 851), ≈ 14 %W; the panel has not scaled
    in, the head crosses as a streak.
  - f660, 22.000 s, second hold: bbox (10, 248)–(389, 848), ≈ 79 %W.
  - f746, 24.867 s, and f747, 24.900 s, departure: the panel sinks out the bottom, bbox
    (58, 360)–(368, 788) then (54, 432)–(372, 851).
- **Depth band.** Panel mid band; typed question and caret on the panel's own plane, held to
  the screen band's clear space; void behind. No second plane behind the panel.
- **Support · ground · void.** Floats on the void; no ground, no table, no shadow on a floor.
- **Light.** The DOM panel model: flat fills, one inner shadow at the panel's top edge, no
  gradient, no blur; surface `panel`, type `paper` on it, the caret `ember`
  ([`frame.md`](../../../frame.md) · Light, The DOM panel).
- **Occlusion.** The head drops to the input field and parks as that caret, clear of the
  panel's right edge (`head_runs.csv` stretch 13: M f623–638 from 256,36 to 85,613; P
  f639–672 at 83,616; held through f724; M f733–743 drops 82,636 to 71,798 with the panel).
  The panel clears the HUD band; the void does not bleed through our opaque surface.
- **Entrance · exit.** Arrives out of slot 7's rain; leaves with the panel's fall out the
  bottom, slot 9's ring arriving as it drops
  ([`STORYBOARD.md`](../../../STORYBOARD.md) · Frame 8, joins).
- **Rhymes.** Flat station with the perceptron slab, the chessboard and the equation plane
  (stage 1 · Set families); it is the act's first UI, the arc's hinge from looking to using.
- **What it affords.** A frontal hold with a slow push: a plane has no depth to travel
  through, the push adds pressure and keeps the frame's geometry; the panel itself drops out
  at the leave. The geometry does not decide the move — that is
  [`camera.md`](camera.md).

### Slot 9 · Aurora, 2023 · designed

- **Owner.** [`plan.md`](plan.md) · *Staging and camera* · Slot 9 (T1.1, the treadmill probe);
  [`choices.md`](choices.md) · C13; [`constraints.md`](constraints.md) · K12, K16;
  [`rationale.md`](rationale.md) · C13.
- **Station.** The slot's own set, in the family *Interior* (stage 1 · Space): a circular
  wall of rack slabs around an unresolved dust core, seen from inside. The ring and the core
  are one station ([`STORYBOARD.md`](../../../STORYBOARD.md) · Frame 9). This act's only
  enclosed space, and the film's first interior.
- **Geometry.** A ring of dark slabs with lit slot marks, surrounding the core on every side;
  the core is an unresolved particle cluster at the centre. There is no far side: the wall
  surrounds the camera, and beyond the wall is black. No opposite wall reads for depth.
- **Extent on screen.** From `frames.csv` `obj_*`:
  - f810, 27.000 s, hold: bbox (0, 215)–(479, 851) — 479/480 ≈ 100 % of frame width, band
    25.2 %–100 % of frame height; the rack wall fills the frame perimeter, the core at centre
    (`work/evidence/s4-9.jpg`, tile f810; inside-ring crop `s4-9-core.jpg`).
  - f759, 25.300 s, arrival: bbox (0, 315)–(479, 753), ≈ 100 %W; the ring not yet closed,
    dust gathering at the head.
  - f855, 28.500 s, second hold: the same full-frame ring; racks have streamed outward.
  - f893, 29.767 s, and f894, 29.800 s, departure: `obj_n` 15 then 27; the ring is torn
    away, black with the title's partial decode.
- **Depth band.** Interior: rack wall at the near perimeter, core mid; there is no far band
  in this station. The HUD's three slots hold the screen band above the ring
  (stage 1 · The depth bands).
- **Support · ground · void.** No floor, no ceiling; the wall itself surrounds. The void
  beyond the wall reads as black, not as a room's back wall.
- **Light.** Racks are lit solids: one key above-left about 45°, a third-fill from the right,
  no rim, one tone per plane; the core is the instanced field and particles family, `dust`,
  additive with a clamp; the lit slots carry the small warm light that family allows
  ([`frame.md`](../../../frame.md) · Light, The lit solid / The instanced field).
- **Occlusion.** The head parks left of the core, clear of the wall's slots
  (`head_runs.csv` stretch 14: M f759–786 from 88,514 to 187,429; P f787–819 at 174,426;
  small moves through f882). The nearest racks sit at the frame's perimeter and soften out
  at the edges.
- **Entrance · exit.** Arrives as slot 8's panel drops; leaves as the tunnel is flung off as
  a streaked mass, the black gap handing to slot 10
  ([`STORYBOARD.md`](../../../STORYBOARD.md) · Frame 9, joins).
- **Rhymes.** Dome against tunnel: slot 6's shell seen from outside and above, this ring from
  inside (stage 1 · Set rhymes) — the film moving in.
- **What it affords.** A locked hold with a radial stream: with no far side there is no push
  and no pull that reads; the only surface that can move is the wall, streaming outward from
  the centre while the ring holds. The geometry does not decide the move — that is
  [`camera.md`](camera.md).

### Slot 10 · AlphaFold, 2024.10 · designed

- **Owner.** [`plan.md`](plan.md) · *Staging and camera* · Slot 10;
  [`choices.md`](choices.md) · C14, C15; [`constraints.md`](constraints.md) · K12, K16;
  [`rationale.md`](rationale.md) · C14, C15.
- **Station.** The slot's own set, in the family *Volume* (stage 1 · Space): a smooth tube
  chain drawn as a zigzag, then folded into a bundle; two free ends. The chain and its bundle
  are one station ([`STORYBOARD.md`](../../../STORYBOARD.md) · Frame 10).
- **Geometry.** One emissive tube strung as the protein's chain; unfolded it crosses the
  frame as a wide zigzag; folded it contracts into a barrel of helices; the two ends stay
  free at the bundle's lower left.
- **Extent on screen.** From `frames.csv` `obj_*`:
  - f948, 31.600 s, hold: bbox (59, 236)–(419, 851) — 360/480 ≈ 75 % of frame width, band
    27.7 %–100 % of frame height.
  - f900, 30.000 s, arrival / unfolded: bbox (60, 227)–(417, 851), ≈ 74 %W, zigzag across
    the frame.
  - f930, 31.000 s, second hold / mid-fold: bbox (5, 228)–(396, 847), ≈ 82 %W, the chain
    contracting into the tangle.
  - f1010, 33.667 s, and f1011, 33.700 s, departure: bbox (13, 231)–(475, 851) then
    (28, 240)–(472, 851); the bundle held, head at the right, about to drop lower-left.
- **Depth band.** Chain and bundle mid band; void behind; no second plane. The free ends read
  against the dark field at the bundle's lower left.
- **Support · ground · void.** Floats on the void; no ground, no plinth, no shadow-catcher.
- **Light.** The tube model: emissive along the length, brighter where the curve is steep;
  no shadow, no reflection; glow on the chain alone where used
  ([`frame.md`](../../../frame.md) · Light, The curve's tube).
- **Occlusion.** The bundle overlaps its own folded segments; the free ends clear at lower
  left. The head tracks with the bundle and drops lower-left with it
  (`head_runs.csv` stretch 15: M f896–903 from 58,688 to 76,473; P f904–912 at 79,471;
  stretch 16 M f934–940; stretch 19 M f953–956; stretch 20 M f963–966; stretch 21 M
  f972–1002 to 407,453; M f1007–1098 to 115,479).
- **Entrance · exit.** Arrives on the flung tunnel; leaves as the tangle drops out lower-left on
  the drop hand-off, the join finding slot 11's root
  ([`STORYBOARD.md`](../../../STORYBOARD.md) · Frame 10, joins).
- **Rhymes.** Volume with the dome and pillar before it; the tube chain has no earlier pair.
  The self-fold is the act's closing verb.
- **What it affords.** A near-hold while it folds: the object performs, a camera move would
  compete with the verb; after the fold the bundle releases and drops out lower-left along the
  drop hand-off to slot 11. A Volume affords no horizontal travel: stacked layers are separated
  only by vertical travel, so the leave is the bundle dropping, not a glide across the frame
  (stage 1 · Volume; [`camera.md`](camera.md) · Rule 4). The geometry does not decide the move —
  that is [`camera.md`](camera.md).

## What this act's space refuses

- **No floor.** None of the five stations gets a ground plane; the bottom of the frame is
  black or empty sky (stage 1 · What the space refuses).
- **No room but slot 9.** No station encloses the camera except the ring; no set has a
  ceiling or a back wall otherwise.
- **No scale reference.** Nothing in frame is a known object; every size is relative to the
  station beside it, and the station's fraction of frame width is the only ruler.
- **No colour as evidence.** The capture is 480 × 852 and structural; our palette is
  `frame.md`'s, and a set's colour is never read off the reference.

## Sources

| What | Where |
|---|---|
| Set families, depth bands, support and entrance/exit grammar | [`stage1/design/space.md`](../../stage1/design/space.md) |
| Station extents on screen, per hold | [`reference/03_motion/frames.csv`](../../../reference/03_motion/frames.csv) `obj_*` |
| Head parks and rides | [`reference/03_motion/head_runs.csv`](../../../reference/03_motion/head_runs.csv) |
| HUD boxes and their fixed centre | [`reference/03_motion/hud.csv`](../../../reference/03_motion/hud.csv) |
| Node windows, devices, verbs | [`reference/07_timeline/nodes.csv`](../../../reference/07_timeline/nodes.csv); [`STORYBOARD.md`](../../../STORYBOARD.md) Frames 6–10 |
| One still per node | [`reference/11_aesthetics/imagery/stills.csv`](../../../reference/11_aesthetics/imagery/stills.csv) |
| Per-node imagery and material | [`reference/11_aesthetics/imagery/scenes.md`](../../../reference/11_aesthetics/imagery/scenes.md) nodes 6–10; [`readings.md`](../../../reference/11_aesthetics/imagery/readings.md) § 6–10 |
| Evidence sheets for this act | `work/evidence/s4-6.jpg`, `s4-7.jpg`, `s4-8.jpg`, `s4-9.jpg`, `s4-9-core.jpg`, `s4-10.jpg` (gitignored) |
