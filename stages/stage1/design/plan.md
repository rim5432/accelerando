# Stage 1 · Design — our film, and the order it is built in

> Not open. Its design-time files are written: what it decides, what it designs under, what its
> design already rests on, and why. Its tasks are cut when stage 0 closes, from what stage 0 hands
> on ([`../../stage0/design/plan.md`](../../stage0/design/plan.md), T9).

> **The one question.** What is our film, and why?

In force: [`constraints.md`](constraints.md). Decisions and debts: [`choices.md`](choices.md).
Why: [`rationale.md`](rationale.md). Results: [`log.md`](../runtime/log.md).

## Its object

Two things that everything after it stands on:

1. **Our film, node by node.** What it claims, in what order, with what proof: the acts, and in each
   its nodes — what a node expresses, its date, its title and subtitle, its device and its verb —
   and around it `BRIEF.md`, `STORYBOARD.md`, `frame.md` and the sound's event map, at the root, in
   HyperFrames' formats. Its design motive is written in our words: the reference's notes say why
   the original did a thing, and are not ours.
2. **The order it is built in.** The acts of our film, each cut into batches; the two nodes of the
   slice; the hardest move of each stage after this one.

## What it has in hand

- **The stack, proven and costed** — stage 0's `log.md`: what may be promised, and what may not.
- **The reference's cut, as the working example**
  ([`choices.md`](choices.md) · C2): twenty-two scenes in nine batches
  ([`roadmap.md`](../../roadmap.md), *How a stage is cut*), set out in the plans of stages 2 to 6.
- **The reference's hard scenes**, each with the stage that proves it: in the plans of stages 2 to
  6, under the head probe's task, and in their rationales under that probe's row.
- **The rebuild deltas** at the end of
  [`RE-notes.md`](../../../reference/08_notes/RE-notes.md): to be moved into our files, and deleted
  there.

## What it decides

Each becomes a row of [`choices.md`](choices.md), with its row in [`rationale.md`](rationale.md).

- **The node table** of our film, and the acts it falls into: each node's date, title and subtitle,
  and each date, number and claim with the source that was opened for it
  ([`constraints.md`](constraints.md) · K12). The copy inside the world is decided the same way —
  a reply, a prompt, an equation, a label.
- **The clock.** The curve, and where each node sits on it. The speed law: how the red point's place
  on the curve becomes each window. The pulse grid, and on which of its beats an arrival may fall.
  And how the two meet, where the curve gives a length that is not a whole pulse. With the windows
  go the grammar's constants, which the generator gives too: how long a re-aim takes, a decode's
  rate, the fades, and where the five steps of a change fall about the arrival pulse.
- **The red point.** The camera rides the line the head rides: every node in one world along the
  curve, and the change of scene the camera's travel between two stations
  ([`camera.md`](../../../reference/08_notes/camera.md), §3, §5 — the ride is *inferred* there, and
  the still star dots are the sky at infinity, not a still camera; the earlier *staged* reading is
  withdrawn, `stage0/C58`). What it decides is the ride's terms, not whether to ride: the camera's
  offset from the head, the stations' spacing, and how far the reveal pulls off the line. **The
  curve is 3D**: it may never be drawn as a flat backdrop — the reveal turns the same object from
  edge-on to face-on (`stage0/K19`, `stage0/L39`).
- **The camera.** Its vocabulary, and each node's camera with its motive.
- **The look.** The palette; light as meaning; one lighting model to a material family; type as
  files that ship. Written once, in `frame.md`.
- **The look's first rule, carried in: the HUD against the white-out** (`stage0/K18`) — whether
  the HUD survives the white-out or is covered by it; and with the cut, whether the film keeps
  the capture's two whites and two blacks or one of each (C4). Answered here as this stage's
  rows, or taken from the person's answer to stage 0's *What the person decides*.
- **The sound.** The grid; the event map; where the bed's accents must fall; the mix's character,
  and the loudness the film is delivered at; and how the bed is to be had — a means the slice
  proves on its temp track ([`stage2`](../../stage2/design/plan.md) · T2.1), and until then a debt
  of this stage naming the slice. The reference's arrivals fall on one beat of the bar in nine of
  the eleven scenes that keep the frame, which is what lets a bed with a backbeat carry them
  ([`rhythm.md`](../../../reference/07_timeline/rhythm.md), § 5).
- **The credit.** Our line, and our name for what made the film, true of us (`stage6/K8`).
- **The build order.** The batches of each act; the slice's two nodes — its first two after the
  opening; the hardest move of each stage.
  Whether any registry block is worth a second look before it is built by hand
  (`stage0/K15`).
- **The language of the on-screen copy**, which decides whether a Chinese font ships.
- **Where the opening is built** — taken with the frame, in stage 6
  ([`choices.md`](choices.md) · C1); to be confirmed.
- **The unsettled lines of the spine in `AGENTS.md`** ([`choices.md`](choices.md) · C4). Spine 1
  names one white flash and one black dip; the capture has two of each — white at 63.3 and 73.3,
  black at 29.5 and 64.8. If ours keeps the black at 29.5, the months build it (`stage4/K9`).
  Spine 2 generates durations from the curve, where the reference's are whole pulses.

No code is written ([`constraints.md`](constraints.md) · K6).

## What stage 0 found

What the stack has proven, and what it has not, each bound by the row that says so. Each of these
lands in this stage's [`choices.md`](choices.md) as its own row when it binds.

- **Motion is two effects and one hand-drawn smear.** A shutter costs 2N+1 passes and a blur by
  depth a full-resolution gather (`stage0/L16`, C15). No frame may ask for motion blur on a layer
  the stack renders as one pass, and each defocused layer in a frame is another render. The 2D
  layers' smear is a 0.43-frame travel drawn per object (`stage0/L7`, `stage0/L10`), not an effect
  that can be called on anything.
- **Nothing dissolves.** The only white-flash blocks the registry offers are dissolves and are
  refused on the spine (`stage0/L13`). If this stage keeps the white flash and the black dip (C4's
  spine 1), both are layer steps — the gate layer's hard cut is the proof (`stage0/L11`) — and no
  fade may be written anywhere.
- **Every piece of media carries an `id`.** Without one `check` fails `media_missing_id` at error
  level; the probe's render still played the id-less element, so the rule binds the gate, not the
  sound (`stage0/L37`, C44). The event map this stage designs is the first place it binds:
  every `<audio>` it names is declared with `id` and `data-start`.
- **The table is the only clock.** Every layer reads `timing.js`, and moving one row moves the film
  (`stage0/L19`–`L21`). The generator this stage writes emits that shape — node rows and gate rows,
  half-open intervals — and the layers go on reading it. Nothing is typed into a layer.
- **The HUD's contrast against the white-out is unset.** At the gate the stand-in HUD meets white
  at 1:1 (`stage0/L18`). Whatever type and colour the look decides must survive the white-out; the
  skeleton hands on the problem, not the answer.
- **The faces ship by subset, and the subsets are near-empty.** Latin 5,780 B and CJK 7,072 B, the
  CJK face holding no Latin letters (`stage0/L9`). The method is proven; coverage is this stage's,
  with the language of the copy — and a line that mixes scripts needs both faces.
- **Five camera moves are proven; anything beyond them is stage 2's to re-prove.** `fly`, `dive`,
  `climb`, `whip` and `pull`, with the shutter sampling over `fly` as an effect tier rather than a
  sixth move (`stage0/L15`). This stage may promise a move
  the stack has proven, or name the one it needs as stage 2's risk — not assume it. A camera asked
  closer than the probe's moves the depth band's risk with it (C37).
- **No registry block arrives as it comes.** The four classes are hand-built and the survey read
  metadata only (C39, `stage0/L13`). No decision here may rest on a block being available or
  behaving as its title says.
- **Colour is a shade unsettled.** At N=0 a frame goes through three's own encode; at N≥1, and
  through the blur by depth, through a hand-rolled `pow(1/2.2)` (C35). The look is decided here, but
  no still is a colour reference of record until the film is graded — that debt is stage 8's.
- **The frame is fixed.** 1080 × 1920, 30 fps, 91.3 s, declared by the root (`stage0/L18`). The node
  table fits inside it; a longer film is a change of the frame, not of the table.

## Done means

- Each row of *In force* in [`constraints.md`](constraints.md) holds, and its check has run.
- Every date, number and claim of the copy has its source, and each source was opened
  ([`constraints.md`](constraints.md) · K12).
- One sentence answers *what is our version of this film*, and it is the person's.
- The roadmap's table is rewritten for our acts, and the plans of the stages after this one carry
  our nodes.
- The difficulty of each of our scenes is written where its stage will read it: in the plan of the
  stage that proves it.
- The *hands on* rows of `constraints.md` are confirmed, corrected or added to.
- The person has read it and agreed. This is the film's one green light.

## Tasks, in order

Cut when the stage opens. Their order is the order of *What it decides*
([`choices.md`](choices.md) · C3): the intent and the claims first, since the clock, the camera,
the look and the sound are decided for them; the build order last, since it follows from all of it.
