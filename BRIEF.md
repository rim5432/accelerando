---
workflow: general-video
flow: companion
storyboard: yes
message: "Our film is AI's acceleration told as a ledger of dated claims, ending on a proof the world has not yet checked"
aspect: 1080x1920
language: en
length: 91.3s
audience: people who argue about how fast AI is moving
---

## Intent

A vertical film, 91.3 seconds, one take, no cuts. A red beam and one camera ride a single 3D
world from 1958 to a proof filed eight days before the film was made. Twenty-two nodes, each
with a date, each carrying one claim in one line, each resting on a page that was opened and
read.

The film argues about speed without raising its voice. The only thing that accelerates is the
distance between dates, and the picture says so by sizing each node's window from the date's
curve — an early node gets two and a half seconds, a late one five and a third — never by cutting
faster. No narration. No music that tells you how to feel. One red, one white, one black.

It is built for people who already argue about this, and who will check a number if it looks
wrong. So the film checks itself first. Six of the reference's twenty claims did not survive
being opened, and the film says so in the frame rather than quietly dropping them.

## Assets

- `reference/` — the film we rebuild: its timeline (`07_timeline/nodes.csv`), its camera,
  effects and HUD notes (`08_notes/`), its axis reading (`07_timeline/axis.md`). A reference,
  never a source. No date, number or claim from it is used unless its own page was opened (K12).
- `reference/08_notes/camera.md` — the measured behaviour of the one take: eight moves, per-scene
  speeds, what the beam's head does, the closing arc. The rebuild's camera is built from it.

## Customizations

- One take, one world, one camera riding a tube between stations. No cut, no dissolve anywhere.
- The clock. Dates mapped by an exponential curve (`K=0.021541 yr⁻¹`, span 76.75 yr), window
  length by density `1 + 3.5·x²` on a 112.5 bpm grid — 16-frame pulse, 64-frame bar — quantised
  to whole pulses with a floor of five.
- One red, `#E8483F`. No second red anywhere in the film.
- English copy only, one Latin subset face, no CJK scaffolding.
- One white and one black, both hard steps on the gate layer. The capture's second of each is
  dropped.
- A credit at slot 19, two lines, the film's own rule said out loud.
- Sound on the grid: a bed accent under every arrival, transients on the events, no whoosh, no
  riser; −14 LUFS integrated, true peak ≤ −1.0 dBTP.

## Notes

- The one sentence above is **proposed** (`stage1/C38`) and the person has not approved it. It
  appears in this file, in `STORYBOARD.md` and in the design's plan as written until they do.
- The length is 2739 frames at 30 fps: 91.3000 s, residual zero. Node windows are computed from
  the clock and are never typed by hand; the count in `STORYBOARD.md` is the clock's output.
- The HUD never moves. The beam's head parks on a point of the device and re-aims between nodes.
  Both are the reference's measured behaviour and ours.
- No claim without a source, and a source is a page that was opened — not the reference, not a
  summary of the reference, not a search result. Where a date is not on the page, the HUD claims
  the month; where a number is an estimate, the frame says whose.
- Nothing in the film is a prediction. The last node is a proof that was announced and is
  disputed, and the film frames it that way.
