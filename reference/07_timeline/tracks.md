# Track separation — how the film is layered

The film is one composition, but every frame is the sum of five fixed tracks. This is the
split to reproduce: build each track once, then only swap the device that sits in L2.

| id | track | content | behaviour |
|----|-------|---------|-----------|
| L0 | `void` | black background + star field | always on; density 1.0, no parallax |
| L1 | `device` | the per-segment procedural object (one slot, swapped 17 times) | owns 3D transform: roll, pitch, dolly |
| L2 | `beam` | red line + glowing tip, plus the dot that becomes the subject at the end | persistent; only re-aims, never leaves frame |
| L3 | `hud` | year odometer, title, subtitle | screen space, fixed anchors, never transforms |
| L4 | `gate` | white flash, black dip, speed streaks | event-only; 4 events in 91 s |

## Per-segment device slot (L1)

```
sc01/16/20 voxel-archipelago   sc02 beam-rewind      sc03 neuron-fan
sc04 chess-board-tilt          sc05 floating-labels  sc06 go-board-roll
sc07 grid-dome                 sc08 slab-stack       sc09 chat-panel
sc10 gpu-ring                  sc11 ribbon-helix     sc12 search-tree
sc13 geometry-2d               sc14 wireframe-iterate
sc15 prompt-typing             sc17 formula-pointcloud-orb
sc18 beam-rest                 sc19 curve-reveal
```

## Rules that keep the tracks from bleeding into each other

1. L3 never receives a transform. If the HUD moves, the one-take reads as a cut.
2. L2 is drawn above L1 but below L3, so the beam passes *through* objects and *under* text.
3. L4 is the only track allowed to exceed the brightness ceiling; L1 and L2 share one ceiling
   (`#e8e2d6`-class warm white at 0.9 opacity max).
4. Device geometry may enter from any edge, but its centroid must stay within the inner 80 %
   box — the film has no object-touching-frame-border shots.
5. Track order in the DOM is L0 → L1 → L2 → L3 → L4; never reorder per segment, because
   z-order changing is visible as a flicker on the beam's glow.

## Audio tracks (separated in `04_audio/`)

Three conceptual tracks, two of them physically recoverable from the 50 kbps AAC mix:

| track | recoverable | file |
|-------|-------------|------|
| bed / BGM | yes (spectral persistence) | `04_audio/stems/bed.wav` |
| SFX / transitions | as residual, partially | `04_audio/stems/transient.wav` |
| (no narration exists) | n/a | — |

See `04_audio/README.md` for the method and its failure modes.
