# The look — what the film is made of

One world, one camera, one palette. Every value below is a token: it is set here once and read
from here, never sampled from the reference at build time. Where a value is not fixed yet it says
so, and says which task fixes it.

## Palette

| Token | Hex | Where it is |
|---|---|---|
| `void` | `#06070B` | the world's space; every frame's background |
| `dip` | `#000000` | the black gate, and nothing else |
| `panel` | `#1C1F26` | the chat panel's surface, the recess of an interior |
| `paper` | `#F5F2EC` | the HUD's ink, the white gate, type on dark — but for the note row a node lends its own thing, which wears `ember` (stage 2 · C94) |
| `smoke` | `#ACB1BB` | the HUD's subtitle, secondary type |
| `wire` | `#C9CDD4` | every drawn line that is not the beam: links, lattices, equations |
| `core` | `#FFF1EE` | the beam's head and its glow, nothing else |
| `beam-pink` | `#F2A7B8` | the beam's line, and its band while the head moves |
| `ember` | `#E8483F` | the one red: the beam's own colour at rest, one accent per node |
| `amber` | `#E9B44C` | the one warm: a medal, a lit window, a fold's heat |
| `strand` | `#EDEAE2` | a protein's chain, a body's frame |
| `dust` | `#D8D2C4` | the instanced field, the vapour a node condenses from |
| `leaf` | `#7CBF5A` | world only: the island's block vegetation; and the Perceptron's verdict, once, at the frame it sorts |
| `loam` | `#B98A63` | world only: soil, sand, the strata cone |
| `water` | `#4E7FA8` | world only: the island's ponds |
| `sky` | `#B7C5D3` | world only: dawn over the island |

`ember` is the film's only red. No surface, glow, streak or type may come within 12° of its hue
unless it *is* that red — a node's note row is set in it, the dot's own light said as type
(`stage2/C94`) — and where a scene needs warmth it takes `amber`. `core` and `beam-pink` are light, not paint: they
may bleed onto a surface, never fill one. The four world tokens appear in slots 0, 1, 15, 21 and
nowhere else — the history nodes are built things in space, not landscape. One exception, and it
is a verdict rather than a paint: `leaf` is the Perceptron's green at the frame it sorts, the rule
and the face's own answer taking it for twelve frames (`stage2/C79`).

## Light

One model per family, seven, and nothing lit two ways at once.

- **The lit solid** (slabs, boards, columns, racks, a body's parts). One key fixed in the world —
  the film's one sun — which reads as above-left at about 45° at the rig's standard stand, so a
  highlight slides where the camera travels or rolls ([`aesthetic.md`](stages/stage8/design/aesthetic.md)
  · A6, A23); one fill at a third of it from the right, no rim. Faces are flat: one tone per plane,
  a plane's edge a single pixel darker. One exception, and it is matter rather than paint: the
  chessboard's pieces and squares catch a lobe of the key and a grazing rim, because the person
  asked the board to have substance (`stage2/C113`); and the 2016 Go board's face and its 35 stones
  take a sheen of their own — gloss 0.10 on the face, 0.03 on the side, 0.18 on the black stones and
  0.14 on the white, a rim of 0.045–0.06 — because the person asked for the grain and the stones'
  polish (`stage3/C47`). Every other lit solid keeps this bullet as written.
- **The terrain** (the island's and the continent's blocks). Its sun is that same key, and its
  ambient and sky weights stay its own ([`aesthetic.md`](stages/stage8/design/aesthetic.md) · A23).
- **The instanced field and the particles** (dust, cloud, the 240,000 grains, the burst). No
  shadow casting, one term: colour scaled by the normal's angle to the key. Additive, with a
  clamp so a thick cloud saturates to `dust` and never to white.
- **The curve's tube.** Emissive along its length, and brighter where the curve is steep: the
  segment's brightness follows `x`, so 2026 is the brightest thing in the frame and 1950 the
  dimmest. No shadow, no reflection.
- **The beam's capsule and head.** Emissive, the head's glow additive and spilling onto the
  nearest surface inside about 40 px. The line is `beam-pink` at rest, thickening to a pink band
  while the head moves, `core` at the head.
- **The DOM panel.** Flat fills, one inner shadow at its top edge, no gradient, no blur.
- **The type.** Flat ink on nothing. No glow, no shadow, no outline.

## Materials, six families

1. **Lit solid** — flat faces, one tone step per plane, no specular, no texture. Cut edges are
   square; a rounded edge exists only on the beam. The exceptions are the chessboard, whose pieces
   and squares hold a highlight (`stage2/C113`), and the 2016 Go board with its 35 stones, which
   hold a sheen under the caps Light writes (`stage3/C47`); no other solid does.
2. **Instanced field** — cubes at one size, untextured, tone by depth, no rotation.
3. **Particles** — square sprites, additive, sized in screen pixels so they read at any zoom.
4. **Tube** — a smooth emissive line, one tube radius across the framing; a 2 px core inside it.
5. **Beam** — a 3 px line with a capsule head; the band while moving.
6. **Type** — one face, flat, set at three sizes only.

## Type

One Latin-subset face, a grotesque with lining figures and tabular digits — the digits matter,
because the year changes in place and must not jitter. No CJK anywhere: no glyph, no fallback,
no `.font-family` that could reach an installed Chinese face. The face itself is fixed by the
first look task at build and recorded in `choices.md` then.

The HUD holds three slots and never moves: the year, the title, the subtitle. The year is
centred at x = 540 (of 1080) in every node where it is legible; the title sits on one baseline
below it; the subtitle occupies a single band under that. All three sit inside the same safe
band the camera's framing keeps clear, so a push-in of ×1.42 or a dive with roll does not move
them.

Contrast, measured against the surfaces they actually sit on:

- `paper` on `void` — passes AA at every size.
- `ember` on `void` — 5.2:1, passes AA at the note row's size; on the white gate 3.46:1, large-text
  AA only, so the row clears a gate at 38 px and never smaller.
- `smoke` on `void` — passes AA at the subtitle's size, and only there.
- `paper` on the white gate — 1.12:1, fails, which is why the HUD is covered by it.
- `smoke` on the white gate — 2.15:1, fails likewise.
- `paper` on the black gate — 18.79:1, passes, which is why the date crosses the black and the
  subtitle does not.

## The gates

Three hard steps, no dissolve anywhere. Two are the gate layer's colour — `paper` at full and
`dip` at full; the third, the HUD's fade, is the HUD's own exit and not a colour the gate layer
paints.

| Gate | Where | Frames | What it is |
|---|---|---|---|
| white | the end of slot 16 | last 9 of the slot, f1959–f1967 | `paper` at full, the film's only white; the HUD is under it |
| black | the end of slot 17 | last 12 of the slot, f2196–f2207 | `dip` at full, the film's only black |
| HUD fade | the start of slot 20 | first 21 of the slot, f2528–f2548 | the year and the two lines leave |

The capture's second white and second black, and its 29.5 s black gap, are dropped: the film has
one of each.

## Motion look

- **Shutter.** A tier per move, never a sixth camera move: one, four or eight instants of 0.43 of a
  frame, by how far the world slides in a frame — under 8 px one, under 120 four, above eight — so a
  hold is crisp, a dash takes four and a whip eight, and the world is averaged from its instants
  ([`stages/stage2/design/choices.md`](stages/stage2/design/choices.md) · C47). The stars
  and the head's glow take the smear at every move, each as long as the camera's own travel at it
  (· C33). The HUD is never smeared.
- **Depth blur.** Banded by depth inside one scene, not per object: the near band softens first,
  the far band never, so a skim across a board reads as a skim.
- **Streaks and rain.** The streak overlay lies along the head's path, not the old device's, and
  it is redrawn every frame. Rain appears only when the content streams vertically, and it leans
  with the motion.
- **Roll.** Rare and damped: 2–10 °/s in a glide, once in the dive at slot 5, once in the fall at
  slot 17. The one roll outside these is a dash's own: between two stations the camera follows a
  quarter of the curve's turn — 2.4° out of 1958, 12.8° out of 1997, 3.1° out of 2012 and under 2°
  after ([`stages/stage2/design/choices.md`](stages/stage2/design/choices.md) · C29, C34).
  Everything else is roll-free.
