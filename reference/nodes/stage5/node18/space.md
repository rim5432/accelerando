# Slot 18 · Space

> The set for slot 18. Anchor: [`README.md`](README.md). Camera: [`camera.md`](camera.md).
> The act's shared space: [`../README.md`](../README.md#the-acts-space).

### Slot 18 · Navier–Stokes · reference f1944–2370 · ours f2208–2432
- **Owner.** [`plan.md`](../../../../stages/stage5/design/plan.md) · Per-slot tasks · Slot 18; [`choices.md`](../../../../stages/stage5/design/choices.md) · C17; [`constraints.md`](../../../../stages/stage5/design/constraints.md) · K13, K20, K16; [`rationale.md`](../../../../stages/stage5/design/rationale.md) · C17, K13, K20, K16.

- **Family.** Four sets in one node, handed off without a cut:
  1. **Flat station** — the typed equation, flat ink on `void`.
  2. **Volume** (instanced field) — the particle cloud, two lobes drifting.
  3. **Volume** (orb) — the condensed glowing core, then the radial burst.
  4. **Volume** (instanced field, terrain) — the rising terrain, instanced cubes in `dust` and
     `wire` tones; it carries the world's look without the World family's ground plane or
     horizon, and no world token.
- **What stands.** A typed equation in the one face; glyphs that scatter into particles; a
  cloud that contracts to an orb; an orb that whites out and bursts radially; terrain that
  rises below. The head is a thin red line through the scene. No model label beside the beam,
  no proof-complete line, no goal readout ([`choices.md`](../../../../stages/stage5/design/choices.md) · C17).
- **Support · ground · void.** The first three states float over `void`; the terrain rises from
  below in the last state and is the only ground the node builds.
- **Extent at the holds** (`frames.csv`):
  - equation, f1955 (65.17 s): bbox (0, 222)–(429, 780), 89.4 % width, 65.5 % height;
    `obj_n` 709, luma 5.2.
  - cloud, f2150 (71.67 s): bbox (3, 245)–(471, 816), 97.5 % width, 67.0 % height;
    `obj_n` 71,584, luma 37.2.
  - orb, f2195 (73.17 s): bbox (71, 298)–(407, 742), 70.0 % width, 52.1 % height;
    `obj_n` 61,575, luma 36.4.
  - terrain, f2300 (76.67 s): bbox (0, 215)–(479, 851), 99.8 % width, 74.6 % height;
    `obj_n` 109,503, luma 50.3.
  - pull-back, f2360 (78.67 s): same full frame, 99.8 % × 74.6 %, `obj_n` 112,578.
- **Light / material.** Type flat; particles additive and clamped; the orb emissive `core`;
  the terrain instanced, tone by depth. The cloud is the act's second particle family, after
  slot 14's field.
- **Entrance · exit.** Arrives on slot 17's black hold; leaves as the beam climbs for the
  credit (slot 19).
- **How one station becomes the next, without a cut.** One beam line and one head run through
  all four states; the continuity is the beam, not an edit. The equation's glyphs scatter into
  the particles (`effects.md` E14); the particles keep their place while the cloud drifts,
  then contract into the orb; the orb's white-out and radial burst leave a thinning particle
  field; the field thins as the terrain precipitates up from below. No state is a cut: each
  hands its matter to the next along the same line.
- **What it affords.** A frontal hold for the equation; a sideways track across the two cloud
  lobes; the locked centre for the orb and its burst; a pull-back down the beam for the
  terrain. The node is the act's only one that changes family inside itself.
