# Slot 3 · Deep Blue, 1997

> Node analysis for slot 3. The reference anchor is
> [`reference/07_timeline/nodes.csv`](../../../07_timeline/nodes.csv) idx 3;
> our window is [`film/timing.js`](../../../../film/timing.js) `s03`. This page carries
> the set, the camera, the measured correspondence and the expression in one place. The act's
> shared reading is [`the act index`](../README.md); the stage's act-level clauses are
> [`stages/stage2/design/aesthetic.md`](../../../../stages/stage2/design/aesthetic.md).

| Anchor | |
|---|---|
| Reference | idx 3 · f189–291 · 6.300–9.700 s · 3.400 s |
| Ours | s03 · f224–304 · 7.467–10.133 s · 2.667 s |
| Mark | changed |
| HUD | 1997 · Deep Blue · "A computer beats the world chess champion for the first time" |
| Device | chessboard with pieces; a white ring marks the move |
| Verb | move |
| Claim | the machine wins our own game |
| Set status | set placed (grey answer ring designed), camera placed on the push-slide, arrival and stand designed |
| Sources | IBM · https://www.ibm.com/history/deep-blue · IBM THINK, 2017-05-11, https://www.ibm.com/blogs/think/2017/05/deep-blue/ |

## The set

**Plan task.** [`plan.md`](../../../../stages/stage2/design/plan.md) · T12.2.

- **Station.** The slot's own set, in the family *board with rim* (stage 1 · Space): a
  chessboard of squares with the sixth game of the 1997 rematch standing on it — twenty-six
  pieces after Kasparov's 16…Bc6, the machine's side near — a white move ring opening on a
  square and a grey ring answering for the champion on the square it takes. The board, the tokens
  and the rings are one station; no second board sits behind it ([`STORYBOARD.md`](../../../../STORYBOARD.md)
  · Frame 3; `film/devices/deepblue.js`; [`choices.md`](../../../../stages/stage2/design/choices.md) · C77).
- **Geometry.** The board plane carries eight ranks; the tokens stand on their squares,
  stacked discs a pawn's height or an officer's; the ring lies on the board's plane and
  spreads from the chosen square. At the hold the board is seen obliquely, near edge and
  rim in view; the head parks in clear sky above the far rim, a little right of centre,
  where the beam docks (`film/devices/deepblue.js` · park origin).
- **Extent on screen.** From `frames.csv` `obj_*` at the reference hold:
  - f279, 9.300 s, still / hold: bbox 0,224–479,847 capture px — 479/480 ≈ 99.8 % of
    frame width, 623/852 ≈ 73 % of frame height; centroid (225, 573).
  - f255, 8.500 s, second hold: bbox 0,221–479,801 — 479/480 ≈ 99.8 % width, 580/852 ≈
    68 % height; centroid (223, 579).
  The near pieces and the near rim crop the frame's lower and side edges; the mask reaches
  every board square it shows (`work/evidence/s2-3.jpg`; `reference/05_sheets/g1.jpg`,
  7 s tile).
- **Depth band.** Board slab mid; tokens near on their squares; the ring on the square's
  plane; the parked head in the clear-sky band above the far rim. The near band softens
  first under the depth blur, the far band never (`frame.md` · Motion look, Depth blur;
  `choices.md` · C106).
- **Support · ground · void.** The slab floats on the void; no table, no floor, no shadow
  on a ground. Its median brightness stands apart from the dark field: the reference's
  hold median luma is 39.8 over f189–290 (*measured*, `frames.csv`; the register rounds
  it to 50, `reference/07_timeline/tracks.md` § 4).
- **Light.** The lit-solid model: one key above-left about 45°, a third-fill from the
  right; board and tokens are lit solids, one tone per face, and the board carries the
  one finish in the film: the pieces catch a lobe of the key and a grazing rim, the
  squares a hair proud under a satin band ([`choices.md`](../../../../stages/stage2/design/choices.md) · C113; the
  exception is recorded once in `frame.md` · Light, Materials 1). The reference's
  glossy wood is not carried over as texture — the finish is the key's own light — and
  the only red is the beam's head. The machine's move ring is `paper` with
  its own halo; the champion's answer ring is `smoke` (`choices.md` · C49). Each piece seats in the
  board under a soft shade toward the lower right, the rim's top edge is a lit line, and a mark is a
  soft ring of light with one clean edge (`choices.md` · C104).
- **Occlusion.** At the hold the nearest tokens read large and leave the lower frame; the
  far rank is smaller against the void. The head parks clear above the far rim
  (`head_runs.csv` stretch 3: parks f229–238 at 149,359 → 151,359; carried f239–293 to
  433,257; camera.md § 4, 7.6–7.9 parked, then carried right and up).
- **Entrance · exit.** Arrives out of slot 2's dash; the reference board swings up from
  below the lower right after the warp (`reference/08_notes/camera.md` § 2 row 2,
  6.5–7.6; `work/evidence/s2-3.jpg` f188, f189). Leaves tipping away up-right under heavy
  blur; the head sweeps down-left out the bottom (`reference/08_notes/camera.md` § 3,
  9.7–10.3; `work/evidence/s2-3.jpg` f290, f291).
- **Rhymes.** The second of the film's two boards, with slot 5's Go board (stage 1 ·
  Rhymes): that one reads stones at body level, this one reads tokens from just above the
  table. It pairs with slot 2's slab as the act's two flat lit planes.
- **What it affords.** A board with a rim: the whole board can read as a map in an oblique
  hold; pushing to the rim commits to the position; sliding along the rank reads the
  moves one after another. The tokens give the macro scale, the rim gives the crossing; the
  ring on a square gives the move a centre. The plane does not afford a dive onto the
  surface in this slot — that macro skim belongs to slot 5. What the station does not
  afford decides the move in [the camera](#the-camera).

## The camera

**Plan task.** [`plan.md`](../../../../stages/stage2/design/plan.md) · T6.2, T12.2.

- **Shot size.** An oblique medium on the whole board at the station stand; the push
  brings the near rank and the chosen square closer, and the dolly that follows it takes
  the play from medium to near, the near edge and the far rim both leaving the frame
  (the set above; `timing.js` s03 `camera.push: 1.42`).
- **Angle.** Oblique, from just above the board, a referee at the table; the stand reads
  about 20° above the plane (`choices.md` · C49). The reference sits at pawn height; ours
  stands above the board once the crash is over.
- **Height.** Above the far rim through the hold; the head's park is in clear sky beyond
  the rim, not over a square.
- **Lens · distance.** The station stand; the push reaches the reference's own ceiling
  (`C65`), the scale's first step up from slot 2 (`choices.md` · C27;
  stage 1 · Shot sizes).
- **Path and states.** States stand on `timing.js` s03 `change`; reference boundaries are
  evidence in [the correspondence](#the-correspondence):
  - **Ride** (f224–239, 7.467–7.967 s): the head dashes from slot 2's slab; the camera
    follows the head, the board waiting at its station.
  - **Crash** (f240, 8.000 s, `change.arrive`): onto the board; the station catches the
    impact and the ring blooms on the chosen square.
  - **Draw-back** (f240–251, 8.000–8.333 s, `REVEAL` 12): the camera recoils from the
    crash and settles on the station framing (`choices.md` · C35, C68).
  - **Breath** (f252–255, 8.333–8.467 s, `BREATH` 4): it stands there, the board seen whole
    (`choices.md` · C68).
  - **Push into the play** (f256–303, 8.467–10.100 s): one named move in two beats. The push
    commits to the board over its first eight frames and lands at f264 (×1.42); from f264
    the same move keeps magnifying — the beat's own `zoom` 0.5 carries the hold from ×1.42
    to ×2.13 over thirty frames — while the aim slides onto the squares the moves land on:
    115 px across the frame and 172 px down it, so the near rank leaves the bottom, the
    far rim keeps a band of sky above it and the HUD stays on sky. The picture is a dolly
    into the play, not a truck past it: the two rings and the pieces between them are the
    only thing growing, and the squares outside them leave the frame (`choices.md` · C50,
    C68, C84). It settles at f294, nine frames before the leave.
  - **Leave** (f304, 10.133 s): the head dashes on; the board is left behind on the
    line.
- **Speed.** The ride runs with the head; the reference push-slide mean travel +72, −41 px/s
  is evidence only ([the correspondence](#the-correspondence)). The glide's own travel is 115 px
  right and 172 px down over thirty frames — 11 % of the frame's width and 9 % of its
  height — against a magnification that grows by half again in the same frames: the
  squares grow faster than the aim moves, so the second beat reads as a push and not as a
  pan, and the head, off the board above its far rim, rises in the frame as the dolly
  magnifies about the station (`choices.md` · C71, C84).
- **Zoom.** The dash ends at ×2.2 (`Z_CRASH`), the bend `C69` as at slot 2
  (`choices.md` · C68). The push goes to ×1.42 (`timing.js` s03 `camera.push: 1.42`) — the
  reference's own measured ceiling, the recorded bend `C65` under `stage1/C67`, reachable
  because the bend is on a row. No pull-back inside the node after the push; the glide's
  own magnification takes the hold from ×1.42 to ×2.13 (`GLIDE.s03.zoom` 0.5), which is
  past that ceiling and lands on the crash's own ×2.2 — the ceiling is this hold's entry
  scale, not its end, because from f264 the subject is the two squares the moves land on
  and a board kept at ×1.56 holds half of itself in frame at a scale where a piece is a
  token ([`choices.md`](../../../../stages/stage2/design/choices.md) · C84).
- **Roll.** No named roll this slot. The reference push-slide carries −2 °/s inside the
  glide band ([the correspondence](#the-correspondence)); ours names none, and the dive/skim
  pair belongs to slot 5
  (`frame.md` · Motion look, Roll; stage 1 · The moves, rule 5).
- **Focus.** No focus pull: the arrival is in focus and the draw-back is the camera's own
  recoil (`choices.md` · C35, T9.3). The table's `focusEnd` f248 is the fifth step's mark;
  the push here is the hold's own travel from the breath's end, not the step's length
  (`choices.md` · C68). The hold is crisp on the board and the ring, and
  it wears the look's depth blur (`choices.md` · C106): sharp from f5 back and over a piece in the
  air, the near ranks softening first, by 12 px. The blur opens over the draw-back, so nothing
  arrives out of focus (`frame.md` · Motion look, Depth blur).
- **Motion blur.** Ride and crash take the faster tiers; the push, the dolly and the hold stay
  crisp; tier per move owed to the camera/post task at the open (`choices.md` · C31, C33).
  The board's leave takes the heavy blur as it tips away.
- **Anchors.** The HUD's three fields keep their bands fixed (`hud.csv` f279: year x
  198–282, title y 132–171, subtitle y 185–199). The head parks in clear sky above the
  far rim, a little right of centre, and rises in the frame as the dolly magnifies about
  the station while the play settles below the HUD's sky (`choices.md` · C48, C84).
- **Occlusions.** Near tokens read large and leave the lower frame through the dolly; the
  far rim keeps a band of sky above it, so the HUD never sits on board. The head stays
  clear above the board, never over a token.
- **Transition out.** The board tips away up-right under heavy blur; the head sweeps
  down-left out the bottom, handing the next slot its dash
  (`STORYBOARD.md` · Frame 3, joins; `reference/08_notes/camera.md` § 3, 9.7–10.3).
- **Why this move.** The station is a board with a rim ([the set](#the-set)):
  the oblique whole board reads as a map, and the game is the three plies it plays. A
  truck along the rank moves the board but leaves the play the same size throughout, which
  is what the second build's note named — the still squares were the subject and the
  pieces were not ([`choices.md`](../../../../stages/stage2/design/choices.md) · C84). So the second beat keeps pushing: the
  camera takes the two squares the moves land on from medium to near, and the rim leaving
  the frame is what says it has gone in rather than along. The dive is still slot 5's; this
  slot stays above the table, and the crash, the draw-back and the 20° stand are ours.

### The path curve

- **Frame.** The film's world: x the curve's run, y its rise, z toward the viewer; the station
  frame at the head's point, its up `along` rotated by the roll (the rig,
  [`stage1/design/camera.md`](../../../../stages/stage1/design/camera.md) · *The rig, and the camera's own
  path*). This is the camera's trajectory P(t), not the clock curve
  (`reference/07_timeline/axis.md`) and not the narrative arc.
- **Station.** P(s = 0.6124) = (97.98, 2.29, 0) [`computed`]; the roll is −17.55° at this
  station. Across the rig the roll runs −19.98° at the first change to +1.72° at s = 1.
- **Poses** [`computed` from the rig; the frame marks are computed at the module as it stands]:
  - start (f224, dash): position (15.165, 2.188, 7.560), target (16.908, 0.637, 0),
    up (0.342, 0.940, 0), zoom 1.947, d 7.91 u.
  - arrival (f240): position (96.990, 4.012, 6.689), target (98.589, 2.707, 0),
    up (0.302, 0.954, 0), zoom 2.2, d 7.00 u.
  - hold (f264, the push landed): zoom 1.42, d = 15.4008/1.42 = 10.85 u; position
    (95.662, 4.814, 10.363), target (98.139, 2.792, 0).
  - end (f303): zoom 2.13, d = 15.4008/2.13 = 7.23 u; position (96.013, 3.635, 6.909),
    target (97.665, 2.287, 0).
- **Rule.** position = target + view/zoom: a dolly along the station's ray; the aim's offset is
  held in screen pixels; the track follows the head along the curve through the dash law; the
  push is smoothstep, the dolly's growth linear, the aim's lead smoothstep (rig easing).
- **d(t), v(t), a(t).** d = 15.4008/zoom: 7.91 u at the start, 7.00 u at the crash, 10.85 u
  at the hold, 7.23 u at the end [`computed`]. v and a split into the track (the curve's tangent times
  ṡ) and the dolly; no speed in the hold. Crash v 127.14 u/s, a 21,217.3 u/s²
  [`computed at the module as it stands`].
- **Curvature.** κ_c(s = 0.6124) = 0.0123 u⁻¹ (an 81-unit radius) [`computed`]; the dolly
  term −V·zoom′/zoom² adds to the track curvature; κ = 0 in the hold. Crash κ 0.312
  [`computed at the module as it stands`].
- **Length.** Track arc 81.4 u plus dolly 8.4 u = 89.8 u over the slot [`computed`]. The
  dolly term, not the track, does the work after the crash: the board's normal brings the
  two squares the moves land on closer, the aim only settles them under the HUD's sky.
- **Screen.** 255 px/unit at the hold (179.9·1.42); 383 px/unit at the glide's end
  (179.9·2.13); the crash reads 395.8 px/unit (179.9 · 2.2); a point 6 u
  behind the station is at ≈0.64 of the station's scale at the hold and ≈0.55 at its end
  [`computed`]. The %/s and
  °/s quoted above are the screen column ([the correspondence](#the-correspondence)); this block
  is geometry, not a second speed column.
- **Smooth / broken.** Smooth through the ride and the hold; the derivative breaks at the
  gap's start, the arrival pulse, the draw-back's end and the push's end — position continuous,
  speed not; break frames f226, f240, f246, f251, f256 [`computed at the module as it stands`].
- **Measured, computed, designed.** The reference side is screen only
  (`reference/03_motion/camera.csv` f189–194, ok 4/6; f228–290, ok 63/63: dx +72.2,
  dy −40.8 px/s, zoom +16.4 %/s, roll −2.07 °/s; [the correspondence](#the-correspondence)): a
  3-D reference path is not recoverable and is never claimed. Ours is computed from the rig;
  the oblique stand, crash and draw-back are the designed move, the push into the play is
  placed (`C35`, `C50`, `C84`); the ×1.42 entry and the ×2.13 end are the recorded bend
  `C65` read as the hold's growth, and `C84` carries the reason.
- **What the set pays for.** The *board with a rim* affords a push along the normal into the
  play, and a rim that leaves the frame is the only travel the plane gives without a truck
  ([the set](#the-set); stage 1 · camera families).
- **Where the rest is.** Set: [the set](#the-set). Proof:
  [the correspondence](#the-correspondence). Rig:
  [`stage1/design/camera.md`](../../../../stages/stage1/design/camera.md) · *The rig*. Decided by `C60`,
  `C63`, `C67`, `C84`; bound by `K19`, `K20`, `K26`; reasons: [`rationale.md`](../../../../stages/stage2/design/rationale.md) · R77, R80, R92, R112, R83, R84, R93.

## The correspondence

- **Node.** Slot 3 · Deep Blue, 1997 · ours f224–304, 7.467–10.133 s · reference f189–291, 6.300–9.700 s
- **Arrival.** f189, 6.300 s — slot 2's station still leaving as the head dashes on (extent, [the set](#the-set)); board rise begins f195, 6.500 s
- **Hold.** Push-slide hold f228–290, 7.600–9.667 s; second hold f255, 8.500 s
- **Departure.** f290, 9.667 s — board beginning to smear, head red capsule upper-left; next slot first f291, 9.700 s
- **Still.** f279, 9.300 s (`stills.csv` f279)
- **Set observed.** f188, 6.267 s: slot 2's two clusters, gap last; f189: same, copy clearing; f255: board from the oblique hold, dark and white glossy pieces, head upper-left on the beam; f279: board fills the frame, near white pieces large, near edge cropped, move ring low in frame; f290: board tipping away, year rolling; f291: board blurred, head streak right. Sheet `work/evidence/s2-3.jpg`; `reference/05_sheets/g1.jpg`, 7 s tile
- **Camera measured.** § 2 row 2. Leave f189–194, 6.300–6.467 s: the note −76, −35 px/s, zoom +17 %/s, roll 0, ok 4/7; `reference/03_motion/camera.csv` f189–194, ok 4/6: dx −75.8 [+0.2], dy −35.1 [−0.1], zoom +0.0056 frac/frame (+16.7 %/s, [−0.3]), roll −0.17 °/s [note rounds to 0]. Rise f195–227, 6.500–7.567 s: the note's phase fails (1/33); `reference/03_motion/camera.csv` f195–227, ok 0/33 — thin fit, no mean reported. Push-slide f228–290, 7.600–9.667 s: the note +72, −41 px/s, zoom +17 %/s (×1.42), roll −2 °/s, ok 63/64; `reference/03_motion/camera.csv` f228–290, ok 63/63: dx +72.2 [+0.2], dy −40.8 [+0.2], zoom +0.0055 frac/frame (+16.4 %/s; cumulative ×1.41), roll −2.07 °/s [−0.07]
- **RE source.** `reference/08_notes/camera.md` § 2 · row 2, § 3 gaps 6.4–7.2 and 9.7–10.3, § 4 park (150,360) 7.6–7.9 then carried right/up at 163 px/s; `reference/11_aesthetics/imagery/readings.md` § 3; `reference/06_script/script.md` § 2 Deep Blue; `reference/07_timeline/tracks.md` § 4; `reference/08_notes/effects.md` E15b, E8; `reference/07_timeline/nodes.csv` idx 3; `reference/11_aesthetics/imagery/stills.csv` f279
- **Our side.** *Set placed (grey answer ring designed); camera placed on the push-slide, arrival and stand designed.* [`plan.md`](../../../../stages/stage2/design/plan.md) · T12.2; `timing.js` s03: the change steps; camera: push and slide ([the camera](#the-camera)). Set [the set](#the-set)
- **Difference.** Arrival: reference board rises from below after the warp; ours head-led dash, crash, draw-back. Stand: reference pawn height; ours about 20° above the board. Materials: reference glossy wood and specular pieces; ours lit-solid matte tokens; grey answer ring added. The push (recorded bend `C65`) and the head carried right/up are kept. Window 3.400 s RE → 2.667 s ours
- **Status.** set `placed`; camera `placed` (push-slide), arrival/stand `designed`

## The expression

### The clauses

**Object pages.** [the set](#the-set); [the camera](#the-camera).

| # | Clause | Decided |
|---|---|---|
| A22 | Slot 3 is a lit board in the void, the game's position on the ranks; a white ring opens on a square, a grey ring answers for the champion; a map, not a collector's table. | C77 |
| A23 | Each ring sits on a bloom of paper light that opens with it and stays after the ring has gone; a move leaves its square lit. | C74, C104 |
| A24 | A mark is a soft ring of light with one clean edge, not a target; each piece seats under a soft shade; the board's face returns a satin sheen; the rim takes the key. | C104, C113 |
| A25 | A move leaves a wake — `paper` for the machine, `wire` for the champion; a taken piece is dust and a ring on its square, the queen's the largest. | C104 |
| A26 | The camera lands on the board and goes in: the push closes on the play while the aim settles on the two landing squares; the near rank leaves the bottom and the far rim rises clear of the HUD's sky. | C84 |
| A27 | The hold is seen through a lens: the near rank soft, the play and a piece in the air over it sharp, the far rank sharp. | C106 |
| A28 | At the rook's landing the win is a word in the film's own row — **“AI wins.”** in `ember`, whole as it lands and held until the cut; the word and the dot answer on one flare. | C88, C94 |
| A29 | The three pulses sit on the clock's spacing; the winning landing clears the boundary by its own gap. | C77, C78 |

### The reading

**Plan task.** [`plan.md`](../../../../stages/stage2/design/plan.md) · T12.2.

**The content.** 1997 · "Deep Blue" · "Beats the reigning world champion, 3.5 to 2.5." The source
is IBM's history and THINK ([`STORYBOARD.md`](../../../../STORYBOARD.md) Frame 3). The claim is a result,
not a first: the score is the human half; the move is the machine's half. The board is the game the
score's last half point came from — the sixth of the 1997 rematch, standing at the position after
Kasparov's 16…Bc6 — and the hold plays the three plies before the resignation: the bishop offered on
f5, the pawn that takes it, the rook that takes the queen ([`choices.md`](../../../../stages/stage2/design/choices.md) · C77).

**The look.** A lit board in the void, the game's own position standing on the ranks, a white ring
opening on a square and a grey ring answering for the champion; a map, a terrain, a stage — not a
collector's table. Each ring sits on a bloom of paper light that opens with it, and the bloom stays — a
quiet light — once the ring has gone, so a move leaves the square it lands on lit ([`choices.md`](../../../../stages/stage2/design/choices.md)
· C74, C104). A mark is a soft ring of light with one clean edge, not a target; each piece seats in the
board under a soft shade, and the rim takes the key; a move leaves a wake along its path, paper for the
machine's and wire for the champion's; and a piece a move takes is a burst of dust and a ring of light on
its square, the queen's the largest ([`choices.md`](../../../../stages/stage2/design/choices.md) · C104). The camera is the
second half of that stage: it lands on the board and then goes in — the push closes on the play
while the aim settles on the two squares the moves land on, the near rank leaving the bottom and
the far rim rising clear of the HUD's sky — so the hold is a
camera taken into the play, the only thing growing being the rings and the pieces between them
([`choices.md`](../../../../stages/stage2/design/choices.md) · C84). The hold is seen through a lens: the near rank soft, the play and
a piece in the air over it sharp, the far rank sharp ([`choices.md`](../../../../stages/stage2/design/choices.md) · C106). The set's
geometry and its depth bands are [the set](#the-set); the camera that meets it is
[the camera](#the-camera). At the frame the machine's rook lands, the win is a word in the
film's own row — **AI wins.**, in the same `ember` the dot is drawn in, under the copy, whole
as it lands and held until the cut takes it, so the node ends on the statement instead of
fading it ([`choices.md`](../../../../stages/stage2/design/choices.md) · C88); the word and the dot answer each other on one flare,
so the win lands lit and leaves lit ([`choices.md`](../../../../stages/stage2/design/choices.md) · C94); the
three pulses sit on the clock's spacing, which leaves the winning landing clear of the
boundary (C77, C78 revised in the numbers).

**The expression.** The imagery makes the board a map; the animation makes the win a move — the
machine's move marked in white, the champion's answer in grey on the very square the first move
offered, the machine's again; the camera makes the viewer a referee; the sound keeps the same room.
Together they carry the copy: the machine beats the champion 3.5 to 2.5. The score is in the copy;
the move is in the rings; the win is quiet, not a blow; the chord does not take a third, so the win
is not a triumph. The ring is a mark of the move, and a second ring answers it on the same square. The
strike runs through the ranks, a hop at a time from the far rank, so the board is struck and not swung
only; and the win is on the board before it is in the note — the rook's run up the e-file leaves a line of
light, and the queen's square opens in a ring and stays the brightest ([`choices.md`](../../../../stages/stage2/design/choices.md) · C104).

**What is withheld.** The squares' names and the moves' notation: the game is shown, not read out,
and the viewer must bring chess to see what the bishop on f5 cost. The
reference's ring is a ripple of surprise; ours is a mark of the move. The sound's withheld third is
the withheld judgment. The reference's move narrative is arrangement evidence, not our copy
([`correspondence.md`](../../../11_aesthetics/correspondence.md) row 3).

**What the viewer brings.** The rules and the stakes of chess. The board and the tokens read as a
diagram without it; the rings say *a move* only to someone who knows what a move costs.

**Where it fails.** Without the wood, the board can read as a diagram, not a game — the tokens'
height and the camera's stand are what keep it a game; the ring can be missed if it is too thin; the
push can read as a product shot if the dolly outruns the moves. A checkerboard diagram, tokens and a ring
decoration, with the win only in the copy, fails the same check: the moves must be seen
([`plan.md`](../../../../stages/stage2/design/plan.md) · T12.2).

**The sound.** The same open fifth is under the board; the hand-off from slot 2 does not change the
chord. The title decodes ahead of the arrival; the arrival lands on the accent
and the doubled click. The crash, the push and the moves have no sound of their own; the
score is in the copy, not in the harmony. The same chord across the machine's win is the withheld
judgment: the open fifth has no third, so it cannot say triumph or tragedy. The resonance is the
continuity: the same low room, the same click, the accent at the new arrival. The board is larger than
the slab; the chord does not grow with it — the win is quiet. The event times are the clock's, in
[the correspondence](#the-correspondence) and [`film/timing.js`](../../../../film/timing.js).

