"""Re-emit mount/report-s16-s17.md for the second pass.
Run: python stages/stage5/mount/tools/emit-report.py"""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
report = ROOT / "report-s16-s17.md"

md = r"""# Mount report · s16 (The white gate) & s17 (The fall to black) — second pass

Owner: mount expert s16/s17. Scope per delegation: these two slots only. Allowed
writes this batch were `film/devices/black-whip.js` and the `stages/stage5/mount/`
tree. Shared files (`film/timing.js`, `film/layers/*.html`, `film/systems/*.js`)
were proposed as verbatim blocks for the single shared-file writer; no probe
source was edited; no git command was run.

This pass follows the shared writer's first mount (the `makeBlackWhip` import and
`["s17", makeBlackWhip]` row were landed; the null-`change` dock guard option (b)
was landed in the world device loop). Three post-mount findings are addressed
here: the s17 dead stretch, the missing voxel disc, and the corrected reading of
the reference green.

## 0. Deliverables

| Artifact | Path | State |
|---|---|---|
| Device module | `film/devices/black-whip.js` | unchanged this pass; contract check `pass=true` |
| s16 pose block | `stages/stage5/mount/poses/s16.json` | camera null; inherited hold; g01 declared |
| s17 pose block | `stages/stage5/mount/poses/s17.json` | 14-key whip path; C23/zoom/disc debts recorded |
| s16 request block | `stages/stage5/mount/requests/s16.md` | verbatim timing row; no world row; no gate edit |
| s17 request block | `stages/stage5/mount/requests/s17.md` | 14-key timing literal; world rows; null-change residual; disc deviation |
| s16 rehearsal | `rehearsal/s16/` + 3 stills | arrive / hold / white window |
| s17 rehearsal | `rehearsal/s17/` + 7 stills | swing mids, acceptance frames, black dip |
| Measure / contract tools | `rehearsal/tools/measure.py`, `rehearsal/tools/contract-check.mjs` | thresholds per brief |

Rehearsal stills are snapshot stills only; the continuous f1120–2432 segment
renders are the shared writer's serial lane job. No still stands in for a video.

## 1. Slot facts

| | s16 | s17 |
|---|---|---|
| Window | f1888–2048 (160 f, 5.333 s) | f2048–2208 (160 f, 5.333 s) |
| Timing row | L89–92, `kind:"free"`, `camera:null`, `change:null` | L93–96, `kind:"free"`, `change:null`, `dateTo:"2026.09"` |
| Device | none (void slot, C15) | `makeBlackWhip` (`black-whip.js`), `flat:false` |
| Gate in window | `g01` white f2039–2047 (9 f) | `g02` black f2196–2207 (12 f) |
| Reference node | 16, f1899–1908 | 17, hold f1940, dip f1944 |

Reference frame index: `round(film frame / 30)`. Under the row-17
re-segmentation the reference clock and the film clock do not align, so phase
labels below ride the frame content, not the 1 fps number alone.

## 2. Reference readings (1 fps originals, 480×852, measure.py rules)

| Frame | Content | median | mean | lit >96 % | white % | black % | green % |
|---|---|---|---|---|---|---|---|
| 063 | top-down green island (s15 reveal tail) | 151.0 | 130.9 | 73.11 | 0.59 | 0.27 | 80.14 |
| 064 | f1940 whip smear over the disc | 248.0 | 202.3 | 81.81 | 74.88 | 11.64 | 19.89 |
| 065 | f1944 oblique green disc before black | 145.0 | 112.5 | 65.76 | 3.01 | 24.37 | 65.74 |
| 066 | black hold, star field + beam | 1.0 | 5.7 | 2.05 | 0.64 | 97.08 | 0.00 |
| 068 | dark traverse, particle cloud | 1.0 | 20.8 | 9.91 | 1.41 | 85.45 | 0.00 |
| 070 | dark traverse | 1.0 | 25.3 | 13.17 | 1.36 | 82.83 | 0.00 |
| 074 | post-dip recovery | 25.0 | 65.6 | 33.77 | 3.04 | 54.05 | 0.12 |

Band-region reading (brief, f1940): smear band (0,387)–(479,851), 54.5 % of
height, `obj_n` 205,286, luma 77.4, band green 45.9, median 63.5.

Mapping correction this pass: the nearest measured black frame is **066**
(black 97.08 %, green 0), not 065; 065 still carries the oblique green disc.
066/067 are the black hold; 068 onward is the s18 cloud burst and is out of
this slot's scope.

## 3. Rehearsal stills and measured readings (mirror, 1080×1920)

Lane: both snapshot runs printed `lane: acquired by mount-s16-s17`; renderer
Edge / ANGLE / AMD Radeon 780M, WebGL hardware.

### 3.1 s16

| Still | local t (film f) | bytes | median | mean | lit >96 | white % | black % | green % |
|---|---|---|---|---|---|---|---|---|
| arrive | 0.133 s (f1892) | 204,720 | 8.0 | 12.6 | 2.54 | 0.66 | 96.53 | 0.00 |
| hold | 2.667 s (f1968) | 349,088 | 8.0 | 15.3 | 3.70 | 0.76 | 93.47 | 0.00 |
| white window | 5.133 s (f2042, g01) | 10,225 | 241.0 | 241.0 | 100.00 | 100.00 | 0.00 | 0.00 |

White-window proof: full paper — white 100.0 %, black 0, green 0, median/mean
241.0, all channels >200. The committed `hud.html` hides the HUD under the
white gate, so no HUD ink survives the paper. Probe gate measure
(`probes/s16/stills/gate-measure.json`): 10/10 frames 100.0 % paper, 0
non-pixel px, mean luma 241.0 — agrees.

### 3.2 s17

| Still | local t (film f) | bytes | median | mean | lit >96 | white % | black % | green % |
|---|---|---|---|---|---|---|---|---|
| swing 1 peak | 0.733 s (f2070) | 301,641 | 8.0 | 13.5 | 2.58 | 0.66 | 95.26 | 0.00 |
| acceptance 1 | 1.233 s (f2085) | 280,847 | 8.0 | 13.5 | 2.58 | 0.66 | 95.25 | 0.00 |
| swing 2 peak | 2.167 s (f2113) | 152,084 | 8.0 | 10.7 | 1.21 | 0.39 | 97.70 | 0.00 |
| acceptance 2 | 2.867 s (f2134) | 350,951 | 8.0 | 13.2 | 2.30 | 0.42 | 94.93 | 0.00 |
| swing 3 peak | 3.600 s (f2156) | 384,883 | 8.0 | 13.2 | 2.21 | 0.45 | 94.72 | 0.00 |
| acceptance 3 | 4.300 s (f2177) | 480,995 | 8.0 | 14.6 | 2.85 | 0.40 | 93.26 | 0.00 |
| g02 dip | 5.133 s (f2202) | 22,866 | 0.0 | 0.9 | 0.39 | 0.34 | 99.59 | 0.00 |

Probe-side figures: hold band 72.1 % / green 35.1 / median 128.3; g02 dip
black 99.94 %, anomaly 1,169 px, ember 38×38. Mirror dip black 99.59 %, lit
0.39 %, mean 0.9; the 0.34 % white share is the mirror HUD date above the gate,
by design.

### 3.3 Device contract check (`contract-check.mjs`)

```
pass: true · missingKeys: [] · object present · park Vector3, clone survives
play function, no throw · sharp null · flat false · soft null
count 240 · byToken { wire 111, strand 74, smoke 55 } · seed 2048
extent x [-11.287, 11.271] · y [0.827, 6.914] · z [-7, -1.5] · terrainBand 80
```

## 4. Motion validation — the s17 dead stretch

### 4.1 Root diagnosis (post-mount report)

On the mounted root, f2085 (69.5 s) and f2187 (72.9 s) read lit 2.71 / 2.73,
median 8.0, mean 13.6, with nearly identical star-field and streak positions;
`check` reported `dead_stretch: Nothing on screen changes for 3.51 s
(69.50–73.01 s)`. Cause: the device `play` is a seek-pure no-op and the
first-pass two-key hold path pinned the pose, so nothing moved for the whole
5.333 s window. The whip booked in camera.md / evidence row 17 was never encoded
as motion.

### 4.2 Fix: 14-key screen-space whip path

The booked screen-space readings were translated into `camera.path` `p.x / p.y /
r` keys (K15 screen-space exception; only measured-supported quantities, no
fitted 3-D station path). Three swings L–R–L, two quarter keys + one peak per
swing, rest keys at swing ends and the B hold:

| f | p | t | r ° |
|---|---|---|---|
| 2048 | [0, 0, 2788.1] | [0, 0, 0] | 0 |
| 2059 | [-745, 360, 2788.1] | [-745, 360, 0] | 88 |
| 2070 | [-1053, 509, 2788.1] | [-1053, 509, 0] | 125 |
| 2080 | [-745, 360, 2788.1] | [-745, 360, 0] | 88 |
| 2091 | [0, 0, 2788.1] | [0, 0, 0] | 0 |
| 2102 | [386, -195, 2788.1] | [386, -195, 0] | -79 |
| 2113 | [546, -276, 2788.1] | [546, -276, 0] | -112 |
| 2124 | [386, -195, 2788.1] | [386, -195, 0] | -79 |
| 2134 | [0, 0, 2788.1] | [0, 0, 0] | 0 |
| 2145 | [-745, 402, 2788.1] | [-745, 402, 0] | 88 |
| 2156 | [-1053, 569, 2788.1] | [-1053, 569, 0] | 125 |
| 2166 | [-745, 402, 2788.1] | [-745, 402, 0] | 88 |
| 2177 | [0, 0, 2788.1] | [0, 0, 0] | 0 |
| 2207 | [0, 0, 2788.1] | [0, 0, 0] | 0 |

Derivation:

- Booked sweep −1,470 / +762 / −1,470 px/s (peak 3,844; CSV −1,271 / +659),
  roll +87 °/s (peak 195; CSV +75.5 °/s), zoom +5 %/s, head (225, 532).
- Half-swing 0.7167 s. Peak pan = booked sweep × half-swing: L 1,053 px,
  R 546 px; quarter keys at 0.707 of peak (sin envelope).
- `p.y` follows the CSV `dy/dx` ratio per swing (camera.csv f1905–1936):
  0.483 / −0.505 / 0.540.
- Roll peak = 87 °/s × 1.433 s = 124.7° (probe `path.js` envelope); R swing
  scaled by the CSV roll ratio 5.09/5.76 → 112°. CSV per-frame roll peaks
  5.76 / −5.09 / 6.49 °/frame ≈ 173 / 153 / 195 °/s; the booked 195 matches
  the swing-3 rate.

### 4.3 Mirror motion diffs (`frame.py diff`, 1080×1920)

Thresholds: `max_channel_difference`, `pixels_differing`, `pixels_over_2`;
acceptance requires all three > 0.

| Pair (film f) | max channel diff | pixels differing | pixels over 2 |
|---|---|---|---|
| f2085 → f2134 | 249 | 271,309 | 263,483 |
| f2134 → f2177 | 249 | 334,180 | 321,915 |
| f2085 → f2177 | 249 | 296,795 | 291,101 |
| f2070 → f2113 | 249 | 170,288 | 169,617 |
| f2113 → f2156 | 239 | 186,829 | 185,181 |
| f2070 → f2156 | 249 | 248,260 | 247,078 |
| f2156 → f2202 (dip) | 255 | 2,067,003 | 2,066,321 |

All pairs clear > 0. The mirror's keyed cubic mirrors `camera.js` `keyed` /
`pathPose`; the mirror has no station frame, so its origin is world origin and
its basis is identity. The mounted composition will read the path off the
timing row through the real rig.

Caveat: the mirror diff mixes the world streak field with the global void star
canvas and the beam trail, whose mirror copies still read the local clock (see
§9). The root `check` `dead_stretch` verdict must be re-run on the mounted
composition after the 14-key row lands; the mirror proves the path keys move the
frame, not that the root check is already clear.

## 5. Six-dimension difference tables

### 5.1 s16 · The white gate

| Dimension | Ours (mirror / booked) | Reference (1 fps) | Verdict |
|---|---|---|---|
| Geometry | No device, no set. World canvas cleared; only global gate, void, beam, HUD spend the frames. | 063 top-down green island with pond, dark corners; 064 blown-out white disc with green rim and black corners. | Mirror cannot inherit the s15 island endpoint (§9). On the mounted composition the hold must be checked against 063's island framing; the slot owns no geometry. |
| Composition | Held still on the inherited s15 reveal endpoint (top-down, ×0.67, roll +1°); g01 spends the last 9 frames full paper. | 063 island fills most of frame; 064 overexposed wash with corner vignette and flying debris. | Stop-and-gate structure matches; the island surface itself is an inherited-world check. |
| Camera | `camera: null`; no path literal. Hold inherits s15 endpoint: zoom 0.67, d 22.986 u probe / 23.134 u film law, roll +1°, v=a=0 (probe sweep log 160/160 zero). | No tracked camera row (camera.csv f1899–1908 empty; note §2 row G). No micro-push recorded. | No motion owed; none invented. A 2–3 key micro-pose would be fabricated motion and is withheld. |
| HUD | Date `2026.06`; title/sub empty; HUD steps out under g01 by the committed gate rule. | Reference HUD residue at frame edges in 063/064. | Aligned; no new copy written. |
| Material | Paper fill `#F5F2EC` from the generic gate layer; no world material mounted here. | 064 is an overexposed photographic wash: white blown out, but corner black and green rim remain. | Deviation, re-checked in §7.1. |
| Motion | None in the slot: the change is the gate's white step, not a rig move. Probe sweep log v=0, a=0 all 160 frames. | No tracked camera motion; the whip into s17 begins after the white. | Aligned: static hold + gate step. |

### 5.2 s17 · The fall to black

| Dimension | Ours (mirror / booked) | Reference (1 fps) | Verdict |
|---|---|---|---|
| Geometry | One `LineSegments` field: 240 additive wire/strand/smoke streaks, 80 in the lower terrain band; suspended in the station frame (`flat:false`). No own ember. | 065 side-view green/white voxel disc, dark void above with vertical streaks, orange embers; 068/070 dark traverse through particle cloud. | The disc/cliff body in 065 is inherited world geometry, absent in s17 (§7.2). Mirror green 0 because the mirror world is empty (§9). |
| Composition | A-whip f2048–2177 three swings L–R–L through the receding disc, blurred terrain pass; B-hold f2178–2207 locked on black, head at centre; g02 dip f2196–2207. | 065 disc side-lit, embers above; 070 dark traverse; 074 post-dip recovery. | Phase structure matches; swing geometry is now encoded in the path (§4), the inherited disc is the open deviation (§7.2). |
| Camera | 14-key path (§4.2); hold stand z = 2,788.1 px, target origin, roll 0 at rest. | Booked sweep/roll/zoom per §4.2; hold sweep −1/0 px/s, zoom 0, roll 0; head (225, 532). | Hold pose ≤2 px. Whip keys are a screen-space envelope; the 3-D bearings remain C23 debt. |
| HUD | Date `2026.06 → 2026.09`; title/sub empty; no subtitle in slot. | 065 carries the reference date over the dark. | Aligned; copy read from the timing row (`dateTo 2026.09`), not rewritten. |
| Material | Additive muted wire/strand/smoke tokens, line alpha 0.28, depthWrite off; no dust/paper tokens; `soft:null`, `sharp:null`. | 065 green 65.74 % is the surviving voxel disc color; 068/070 green 0 in the dark traverse. | Deviation, re-checked in §7.2: the green is geometry color, not a gate color, and the body is missing from the slot. |
| Motion | Device `play` seek-pure no-op; the smear is the shutter's sweep through instants (K2/K8). Whip pan/roll now ride the camera path; zoom +5 %/s is not encodable in the path schema (§8). | Roll ±87 °/s is the act's named screen-space exception (K15); probe records the same exception. | Device motion aligned; zoom and 3-D bearings remain beat-branch debt. |

## 6. Pose derivation and error

### 6.1 Hold stand

Zoom 1.0, roll 0°, target [0,0,0], d 15.5 u film law; camera z = 15.5 / PIXEL
= 2,788.1 px. PIXEL = FRAME_HEIGHT / 1920; FRAME_HEIGHT = 2·15.5·tan(19°) =
10.6742 u.

### 6.2 Pose error table

| Slot | Lateral pos (px) | Target (px) | Forward (deg) | Roll (deg) | Acceptance |
|---|---|---|---|---|---|
| s16 | 0.0 | 0.0 | 0.0 | 0.0 | ≤2 px met: inherited hold, no travel to fit |
| s17 | 0.0 | 0.0 | 0.0 | 0.0 | ≤2 px met on the hold stand; whip keys are a screen-space envelope, not a fitted 3-D pose (C23) |

### 6.3 Dolly-law gap (radial depth only; not a pose error)

Probe law `d = 15.4008/zoom`; film rig `DISTANCE = 15.5/zoom`. FRAME_H 10.6742
u, PIXEL 0.0055595 u/px, 179.87 px/u.

| Zoom | d probe (u) | d film (u) | Gap (u) | Gap depth (px) |
|---|---|---|---|---|
| 1.0 | 15.4008 | 15.5000 | 0.0992 | 17.84 |
| 0.67 | 22.986 | 23.1343 | 0.1481 | 26.63 |

Radial dolly re-based to 15.5/zoom at mount (C28); the hold stand has no lateral
offset. The whip pan/roll live in the path above, not in this table.

## 7. By-design / deviation re-check against the 1 fps originals

### 7.1 s16 · paper hard cut — kept (deliberate deviation)

Reference evidence: 063 (arrive) green 80.14 %, lit 73.11 %, median 151.0;
064 (white instant) white 74.88 % but black 11.64 % corners and green 19.89 %
rim survive, median 248.0, mean 202.3. The reference white is a blown-out wash,
not a full paper frame.

Ours: outside g01 the mirror holds the inherited dark; inside g01 full paper
(white 100.0 %, black 0, green 0, median 241.0; probe 10/10 frames 0 non-paper
px).

Cost of keeping: the corner black vignette and green rim that give 064 its
"washed-out world" texture are absent; ours reads flatter and cleaner than the
reference white.

Reverting would break the closed readings: letting world rim survive the white
needs a translucent gate or the world rendering under g01, which breaks the
booked paper-on-paper contrast (frame.md 1.12:1) and invalidates the probe
100 % paper / 0 non-paper px closure. The rim in 064 is exposure bleed from a
live world; this slot's decision is that the change is a gate step, not a world
exposure. **Verdict: keep**, recorded as deliberate. The island framing in 063
remains an inherited-world check on the mounted composition.

### 7.2 s17 · missing voxel disc — adopted open deviation (option b); green reading corrected

Corrected reading: the green in 064/065 is **world geometry color** (the voxel
disc and its cliff band), not a gate color. The prior "device must not add a
green gate" framing was the wrong object: the real defect is that **the disc
should be on screen and is not**.

Evidence: 064 smear over the disc (green 19.89 % full-frame; band-region green
45.9, band 54.5 % height); 065 oblique green disc (green 65.74 %, black 24.37 %);
066 black hold (green 0, black 97.08). Our mirror hold f2156: green 0.00 %,
black 94.94 %, lit 2.22 %.

Why the disc is absent in the mounted film: the disc is `buildIsland`
(`film/devices/voxel-world.js`), mounted once on `["s15", buildIsland]`, parked
in the s15 station frame. The s17 camera stands at its own station (z 2,788.1 px
over its own dock); the s15 island sits in another station frame and is outside
the s17 frustum. The mounted world does **not** inherit the disc into s17;
"the world will carry it over" is not valid here.

**Option (a) — second `buildIsland` instance on s17: blocked this batch.**
None of its preconditions is reachable from the allowed files:

1. `deviceFrame` null-change throw. `buildIsland` is `flat:true`; the flat
   branch calls `rig.deviceFrame(node)`, which reads `node.change.arrive`
   directly (`camera.js` L410–411) and throws on `change: null`. The dock
   guard in the world loop covers only the station-frame branch.
2. No per-instance park / scale / recede hook. `buildIsland(THREE)` returns a
   fixed `park` origin, group scale 1, `play` no-op. Placing the disc on the
   smear path ahead of the dock and sinking it before g02 needs a per-instance
   forward offset, scale and a recede/sink verb in the module.
3. DOF curve hard-wired to s15. `soft(frame)` tiers over f1728–1887; a second
   instance would apply the s15 depth tier to s17 frames.
4. K10 "one voxel world". A second instance duplicates the whole terrain
   InstancedMesh (count and draw call per `voxel-world.js` facts); the seam
   says opening, island and landing share one system, not two copies.
5. File contention. `voxel-world.js` is open by the s15 expert for its
   `sharp`/`soft` retune; this batch did not edit it.

Placement reverse-check from 064/065: the disc (~25 u across, edge radius
12.625 u per island facts) fills roughly 90 % of frame width in 065; at the
15.5 u stand that needs a closer dolly and a forward park offset, not a
rest-frame placement. Exact distance/scale stay stand-ins until a config hook
exists.

**Option (b) — adopted: ship s17 without the disc, record the deviation.**

- The A-whip reads against the void streak field only; the receding voxel body
  and its green/white cliff band are absent through f2048–2177.
- This is an **open deviation outside by-design**, listed against reference
  frames 064 / 065 (smear + oblique disc) and 066 (black hold). It must not be
  written off as inherited-world color: the disc is not in the s17 frustum and
  will not appear by inheritance.
- Cost kept local: the g02 black-hold readings still close (probe dip 99.94 %
  black; mirror dip 99.59 % black). The deviation does not damage the closed
  gate readings; it weakens the A-phase substance the whip passes through.
- Follow-up when the camera/writer line frees: the (a) preconditions above —
  `deviceFrame` null guard, configurable park/scale/recede on the island
  factory, a slot-scoped DOF tier, and a K10 call on whether the world seam
  permits a second instance at all.

## 8. Blocked / open debts

1. **Zoom +5 %/s not encoded.** The path schema returns position / target /
   roll only; there is no zoom key. The booked zoom rides the rig stand zoom or
   a camera beat branch; it was not faked as a `p.z` key.
2. **3-D station bearings (C23).** The reference 3-D path is not recoverable:
   CSV fit 32/37 over the whip; probe bearings are stand-ins. `p.x/p.y` here are
   screen-space pan in device px, not a fitted station trajectory.
3. **Missing disc (§7.2).** Open deviation, option (b) adopted; (a) preconditions
   listed for the follow-up schedule.
4. **Null-`change` residual on flat devices.** The writer's dock guard covers
   the station-frame branch. `rig.deviceFrame` still reads `node.change.arrive`
   directly; it throws only if a flat device mounts on a null-change slot.
   s17's device is `flat:false`, so this row does not hit it; any future flat
   device on s16/s17/s18 needs the same guard there.
5. **Beam glow above black (stage2/C17).** Whether the head ember shows above
   the held g02 black rides the beam layer's mount; the device draws no ember
   of its own. Confirm the beam layer sits above the gate fill (readiness
   row 52).
6. **HUD/date cross-check.** Stage 1 strings are `designed`, not `placed`
   (readiness row 37); the date reel CT17–CT19 stays a mount + stage 1 check.
7. **Audio.** Stage 9 not open; no our-side event map for either slot. The bed
   holds through the step; the black does not drop the bed out (aesthetic §17).
8. **Notes.** `film/notes.js` keeps keys s02–s04; no s17 note row owed
   (readiness row 54).

## 9. Mirror artifacts — not mounted-frame readings

1. **Empty mirror world.** The rehearsal mirrors mount no inherited geometry:
   the s15 green island endpoint (063) and the s17 voxel disc (065) are absent
   from our stills, hence green 0 across our mirror frames. These surfaces must
   be verified on the mounted composition where prior-slot world state is
   inherited.
2. **Clock translation.** Only the HUD layer was translated to the film clock
   in the mirror; the beam and void layers still read local t. Their head
   position, trail angle, impact ring and star pattern are mirror artifacts,
   not mounted readings. The concentric ring around the beam head in the
   f2177 still is the mirror beam impact ring on local clock, not a device
   element.
3. **Stills, not video.** Snapshot stills only; no continuous segment video was
   rendered in this batch. No still substitutes for a video.
4. **HUD copy.** All HUD strings come from the committed timing row; this
   expert wrote no copy. The mirror date shown in the dip still (white share
   0.34 %) is HUD text above the gate, by design.

## 10. Pointers for the shared writer

- s17 timing row: replace the camera literal with the 14-key path in
  `requests/s17.md` §1 (matches `poses/s17.json` · `camera.path` verbatim).
- World import and `["s17", makeBlackWhip]` row are already mounted; confirm
  only. No DOF entry: `sharp`/`soft` are null.
- After the path row lands, re-run the root `check` to confirm `dead_stretch`
  no longer fires over f2048–2177.
- s16: keep `camera: null` and `change: null`; no world devices row; no
  gate-layer edit.
"""

report.write_text(md, encoding="utf-8")
print("written", report, len(md), "chars")
