# Slot 18 · Space

> The set for slot 18. Anchor: [`README.md`](README.md). Camera: [`camera.md`](camera.md).
> The act's shared space: [`../README.md`](../README.md#the-acts-space).

### Slot 18 · Navier–Stokes · reference f1944–2370 · ours f2208–2432
- **Owner.** [`plan.md`](../../../../stages/stage5/design/plan.md) · Per-slot tasks · Slot 18; [`choices.md`](../../../../stages/stage5/design/choices.md) · C74, C17; [`constraints.md`](../../../../stages/stage5/design/constraints.md) · K13, K20, K16; [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C74, C17, K13, K20, K16.

- **Family.** Four sets in one node, handed off without a cut:
  1. **Flat station** — the typed equation, flat ink on `void`.
  2. **Volume** (dust) — the glyphs' grains gathering into a long loaf, tilted to the upper
     right, drifting while it holds.
  3. **Volume** (orb) — the loaf drawing onto the head into an emissive `core`, then the
     white-out and radial burst.
  4. **World** (the island) — the miniature pixel island returns across the lower half:
     full-width, overflowing left and below, the red line running out of the island's core
     past the top edge, suspended dust over the black ground; the world's token set back
     through `one-world.js`; not a second terrain, and no instanced field.
- **What stands.** A typed equation in the one face; its grains become dust and gather into the
  loaf; the loaf draws onto the head into the orb; the orb whites out and bursts; the island
  rises. The head is a thin red line through the scene. No model label beside the beam, no
  proof-complete line, no goal readout ([`choices.md`](../../../../stages/stage5/design/choices.md) · C17).
- **Support · ground · void.** The first three states float over `void`; the island rises from
  below in the last state and is the only ground the node builds, the world's own.
- **Extent at the holds** (`frames.csv`, the reference side):
  - equation, f1955 (65.17 s): bbox (0, 222)–(429, 780), 89.4 % width, 65.5 % height;
    `obj_n` 709, luma 5.2.
  - cloud, f2150 (71.67 s): bbox (3, 245)–(471, 816), 97.5 % width, 67.0 % height;
    `obj_n` 71,584, luma 37.2.
  - orb, f2195 (73.17 s): bbox (71, 298)–(407, 742), 70.0 % width, 52.1 % height;
    `obj_n` 61,575, luma 36.4.
  - terrain, f2300 (76.67 s): bbox (0, 215)–(479, 851), 99.8 % width, 74.6 % height;
    `obj_n` 109,503, luma 50.3.
- **Ours, built (`C74`, `L96`).** The equation is written at the stand; the grains gather into
  the loaf; the loaf draws onto the head; the orb bursts; the island begins to rise at f2372 and
  stands whole at f2412. The island is slot 15's — same token set, same water, same sky — and it
  returns as the world's answer to the proof, not as the reference's grey terrain. The world is
  held static for the return in `one-world.js`: the RETURN drop is removed, `continent.visible`
  is simplified to `frame >= PLACE.from`, and the island rise line is deleted.
- **Current pass (`s18-space-v3`, open).** The island fills the lower half full-width and
  overflows left and below; the red line climbs from the island's core out past the top edge;
  the dust hangs over the black ground. The pass is **not accepted**: the camera dip reads
  too high, toward a top-down map, and the suspended-dust sprinkle does not read right.
- **Light / material.** Type flat; dust additive and clamped; the orb emissive `core`; the
  island's own materials, its water its own pass, the sky quad filling the far band.
- **Entrance · exit.** Arrives on slot 17's black stand; leaves as the beam climbs for the
  credit (slot 19).
- **How one station becomes the next, without a cut.** One beam line and one head run through
  all four states; the continuity is the beam, not an edit. The equation's glyphs become the
  dust (`effects.md` E14); the dust gathers into the loaf, then draws onto the head into the orb;
  the orb's white-out and burst leave a thinning field; the island rises through it. No state is
  a cut: each hands its matter to the next along the same line.
- **What it affords.** A stand for the equation; a sway across the loaf's two ends; the locked
  centre for the orb and its burst; a pull-back for the island's return. The node is the act's
  only one that changes family inside itself, and the last one to carry the world's tokens.
- **Open.** (1) The slot-18 ending camera and particles are the only rejected item:
  `s18-space-v3` holds the dip too steep and the dust sprinkle wrong ([`evidence.md`](evidence.md)
  · Open items). (2) The HUD's `10,000 agents...` line overlaps the HUD band at 81.099 s; the row
  is open, not accepted (`L96`).
