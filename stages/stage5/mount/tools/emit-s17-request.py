"""Emitter for requests/s17.md (second pass). Run: python stages/stage5/mount/tools/emit-s17-request.py"""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
md = r"""# Mount request · s17 (The fall to black, f2048–2208) — second pass

Owner: mount expert s16/s17 · scope: one promoted film device module
(`film/devices/black-whip.js`) plus the wiring blocks below. Shared files are
proposed for the single shared-file writer; this expert has not edited
`film/timing.js`, `film/layers/*.html`, `film/systems/*.js`, or any probe
source.

## 1. `film/timing.js` — s17 row: replace the camera path with the 14-key whip path

Anchor: `film/timing.js` L93–96. Original block, verbatim:

```js
  { slot: 17, id: "s17", kind: "free", f0: 2048, f1: 2208, u: 0.993358, at: 2026.5,
    name: "The fall to black", date: "2026.06", dateTo: "2026.09", dateAt: null,
    title: "", sub: "", lines: null, change: null,
    camera: null },
```

Requested replacement `camera` literal (matches `poses/s17.json` · `camera.path`;
fourteen keys, three swings L–R–L, two quarter keys + one peak per swing, rest
keys at swing ends and the B hold):

```js
    camera: {
      path: {
        x: 0, z: 0,
        poses: [
          { f: 2048, p: [0, 0, 2788.1], t: [0, 0, 0], r: 0 },
          { f: 2059, p: [-745, 360, 2788.1], t: [-745, 360, 0], r: 88 },
          { f: 2070, p: [-1053, 509, 2788.1], t: [-1053, 509, 0], r: 125 },
          { f: 2080, p: [-745, 360, 2788.1], t: [-745, 360, 0], r: 88 },
          { f: 2091, p: [0, 0, 2788.1], t: [0, 0, 0], r: 0 },
          { f: 2102, p: [386, -195, 2788.1], t: [386, -195, 0], r: -79 },
          { f: 2113, p: [546, -276, 2788.1], t: [546, -276, 0], r: -112 },
          { f: 2124, p: [386, -195, 2788.1], t: [386, -195, 0], r: -79 },
          { f: 2134, p: [0, 0, 2788.1], t: [0, 0, 0], r: 0 },
          { f: 2145, p: [-745, 402, 2788.1], t: [-745, 402, 0], r: 88 },
          { f: 2156, p: [-1053, 569, 2788.1], t: [-1053, 569, 0], r: 125 },
          { f: 2166, p: [-745, 402, 2788.1], t: [-745, 402, 0], r: 88 },
          { f: 2177, p: [0, 0, 2788.1], t: [0, 0, 0], r: 0 },
          { f: 2207, p: [0, 0, 2788.1], t: [0, 0, 0], r: 0 }
        ]
      } },
```

### Derivation (screen-space exception, K15)

- Booked off `camera.md` § 2 · row 13b / evidence row 17: sweep −1,470 / +762 /
  −1,470 px/s (peak 3,844; CSV −1,271 / +659), roll +87 °/s (peak 195; CSV
  +75.5 °/s), zoom +5 %/s, head (225, 532).
- Half-swing 0.7167 s. Peak pan = booked sweep × half-swing: L 1,053 px,
  R 546 px; quarter keys at 0.707 of the peak (sin envelope).
- `p.y` follows the CSV `dy/dx` ratio per swing (camera.csv f1905–1936):
  0.483 / −0.505 / 0.540.
- Roll peak = 87 °/s × 1.433 s = 124.7° (probe `path.js` envelope); the R swing
  scales by the CSV roll ratio 5.09/5.76 → 112°. CSV per-frame roll peaks
  5.76 / −5.09 / 6.49 °/frame ≈ 173 / 153 / 195 °/s; the booked 195 matches the
  swing-3 rate.
- **Not encoded:** the booked zoom +5 %/s has no slot in the path schema
  (`pathPose` returns position / target / roll only). It rides the rig stand zoom
  or a camera beat branch; it is not faked as a `p.z` key. The 3-D station
  bearings remain the C23 debt: CSV fit 32/37 over the whip, probe bearings are
  stand-ins. These keys are a screen-space envelope, not a fitted 3-D trajectory.

## 2. `film/layers/world.html` — import and devices row (already mounted, confirm only)

Import (after the `makeChain` import):

```js
        import { makeBlackWhip } from "/film/devices/black-whip.js";
```

Devices array (after the `["s10", makeChain]` row):

```js
          ["s17", makeBlackWhip],
```

No DOF entry: `sharp` is null and `soft` is null, so s17 is not added to
`DOF_NODES`.

## 3. Null-`change` precondition — dock guard landed; one residual noted

`s17.change` is null. The writer's option (b) guard is in place at the device
loop: `const dock = node.change ? node.change.arrive : node.f0;` feeding the
`stationFrameAt` branch. `black-whip` is `flat: false`, so it takes the
station-frame branch and does not touch `deviceFrame`.

Residual for the camera/writer line: `rig.deviceFrame(node)` (`camera.js` L410)
still reads `node.change.arrive` directly. It throws only if a **flat** device
mounts on a null-change slot; s17's device is not flat, so this row does not
hit it. Any future flat device on s16/s17/s18 needs the same guard there.

## 4. The missing voxel disc — adopted option (b): blocked deviation, not an inherited-world fill

### Evidence (1 fps originals, measure.py rules)

| Frame | Content | median | mean | lit >96 | white | black | green |
|---|---|---|---|---|---|---|---|
| 064 | f1940 whip smear over the disc | 248.0 | 202.3 | 81.81 | 74.88 | 11.64 | 19.89 |
| 065 | f1944 oblique green disc before black | 145.0 | 112.5 | 65.76 | 3.01 | 24.37 | 65.74 |
| 066 | black hold, star field + beam | 1.0 | 5.7 | 2.05 | 0.64 | 97.08 | 0.00 |

Band-region reading (brief, f1940): smear band (0,387)–(479,851), 54.5 % of
height, `obj_n` 205,286, luma 77.4, band green 45.9, median 63.5.
Our rehearsal mirror, hold frame f2156: black 94.94 %, lit 2.22 %, green
0.00 %.

### Why the disc is absent in the mounted film

The disc is `buildIsland` (`film/devices/voxel-world.js`), mounted once on
`["s15", buildIsland]`, parked in the s15 station frame. The s17 camera stands
at its own station (z = 2,788.1 px over its own dock); the s15 island is in
another station frame and is outside the s17 frustum. The mounted world does
**not** inherit the disc into s17, so "the world will carry it over" is not a
valid expectation here.

### Option (a) — second `buildIsland` instance on s17: blocked this batch

Required to make it work, none of which is reachable from the allowed files:

1. **`deviceFrame` null-change throw.** `buildIsland` is `flat: true`; the
   flat branch calls `rig.deviceFrame(node)`, which reads
   `node.change.arrive` directly (`camera.js` L410–411) and throws on
   `change: null`. The dock guard at the world loop covers only the
   station-frame branch.
2. **No per-instance park / scale / recede hook.** `buildIsland(THREE)` returns
   a fixed `park` origin, group scale 1, `play` no-op. Placing the disc on the
   smear path ahead of the dock and sinking it before g02 needs a per-instance
   forward offset, scale and a recede/sink verb in the module.
3. **DOF curve is hard-wired to s15.** `soft(frame)` tiers over
   f1728–1887; a second instance would apply the s15 depth tier to s17 frames.
4. **K10 "one voxel world".** A second instance duplicates the whole terrain
   InstancedMesh (count and draw call per `voxel-world.js` facts); the design
   seam says the opening, island and landing share one system, not two copies.
5. **File contention.** `voxel-world.js` is open by the s15 expert for its
   `sharp`/`soft` retune; this batch does not edit it.

Reverse-engineering the placement from 064/065: the disc (~25 u across, edge
radius 12.625 u per island facts) fills roughly 90 % of frame width in 065;
at the 15.5 u stand that needs a closer dolly and a forward park offset, not a
rest-frame placement. Exact distance/scale remain stand-ins until a config hook
exists.

### Option (b) — adopted: ship s17 without the disc, record the deviation

- The A-whip reads against the void streak field only; the receding voxel body
  and its green/white cliff band are absent through f2048–2177.
- This is an **open deviation outside by-design**, listed against reference
  frames 064 / 065 (smear + oblique disc) and 066 (black hold). It must not be
  written off as "world color inherited at mount": the disc is not in the s17
  frustum and will not appear by inheritance.
- Cost kept local: the g02 black-hold readings still close (probe dip 99.94 %
  black; mirror dip 99.59 % black). The deviation does not damage the closed
  gate readings; it weakens the A-phase substance the whip passes through.
- Follow-up to schedule when the camera/writer line frees: the (a) preconditions
  above — `deviceFrame` null guard, a configurable park/scale/recede on the
  island factory, a slot-scoped DOF tier, and a K10 call on whether the world
  seam permits a second instance at all.

## 5. Beam anchor

The beam head parks on the device `park` (origin, centre over the g02 dip). The
open stage2/C17 question — whether the head's glow shows above the black for the
gate's held frames — rides the beam layer's mount, not this device. Confirm at
mount that the beam layer sits above the gate fill (readiness row 52).

## 6. Notes and audio

- `film/notes.js` keeps keys s02–s04; no s17 note row is owed (readiness
  row 54).
- No our-side stage 9 event map exists for s17 (stage 9 not open; readiness
  row 61). The bed holds through the step; the black does not drop the bed out
  (aesthetic.md §17 · Sound).
"""

out = ROOT / "requests" / "s17.md"
out.write_text(md, encoding="utf-8")
print("written", out, len(md), "chars")
