# s11 · attempt record

**Status: open.** This is a record of what was tried and why each attempt failed, not a baseline.
The current code is `film/devices/search-tree.js`. Reference: `reference/01_frames/1fps/038.jpg`
(arrive) and `039.jpg` (hold). Reference frame index = film frame / 30.

| attempt | change | nodes | extent (x × y, u) | result |
|---|---|---:|---|---|
| v6c | ribbon + world-sized dots; explicit fork angles | 152 | 5.65 × 8.28 | still a hairline fan; only the top splits; crown short on the right |
| v7 | more depth, wider forks | 715 | 4.57 × 5.94 | mushroom: too short, dot cloud too dense |
| v8 | taller, narrower forks | 300 | 6.2 × 11.13 | umbrella: canopy sits below frame; head at the top leaves no branches above it |
| v12 | sparse three-trunk canopy | 124 | 4.46 × 10.53 | grass: forks and dots present, but no lateral mass |
| v15 | shorter segments, kinked limbs, seed 1133 | 187 | 5.17 × 10.88 | first readable tree: visible fork levels and joints; still sparse, crown top at ~38 % vs 038's 27 %, lower-left quadrant bare |

Intermediate parameter sweeps (v9–v11, v13–v14) are not kept as files; their readings are in the
geometry dumps in this directory. All checks are a single-frame draft render at t≈40.0, not the full
4.8 s window.

## What v15 still fails

1. **Silhouette.** The crown is a set of near-vertical strokes with few lateral branches. 038 has
   distinct limbs that peel off the trunk at 30–50°, with joint dots at each fork.
2. **Composition.** Crown top at ~38 % of frame against 038's ~27 %; the lower-left quadrant has no
   branch mass. The HUD band is no longer crossed, which is the one composition item v15 fixed.
3. **Hold brightness is layer-blocked.** With the tree hidden, void + HUD reads mean luma 13.5
   against 039's 8.5 (1.59×). The device cannot go below that floor. v15 with the tree reads 15.4;
   against 038's 12.9 that is 1.19×, against 039 it is 1.81×. The hold comparator and a per-slot
   void gain have to be decided before this line can close.

## Evidence

- `ref-vs-v15.jpg` — 038 beside v15 at hold (1080 × 900 comparison).
- `s11-v15-hold-f1200.jpg` — v15 full frame at hold.
- `stages/stage5/runtime/snapshots/T2.1-s11-c39c.jpg` — v6c two-frame contact sheet (t38 / t40).
- `stages/stage5/runtime/snapshots/T2.1-s11-voidonly.jpg` — void + HUD with the tree hidden, the
  13.5 hold floor.
- Geometry dump: `node stages/stage5/mount/tools/s11-geom-check.mjs`.

## Next pass

Rebuild the branch generator rather than tune the current one: a central trunk with lateral limbs
peeling off at several heights, each limb forking two or three times, joint dots at every node.
Keep the v15 gains: world-sized ribbons, world-sized dots, lit path ending inside the canopy, and
the x re-home on the head. Do not touch s12 until s11's three lines read clean.
