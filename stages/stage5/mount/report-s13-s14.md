# Stage5 mount report · s13 (GR00T N1.7) + s14 (Mythos 5)

Agent scope: two slots only. Other slots mounted by parallel experts; shared-file hunks are
delivered as request blocks, not applied here.

## 0. Boundary and method

- **Files this agent changed (live tree):**
  - `film/devices/groot-body.js` (s13)
  - `film/devices/site-dust.js` (s14)
- **Files this agent authored under `stages/stage5/mount/`:**
  - `poses/s13.json`, `poses/s14.json` — validated pose tables (81 keys each, STEP 2 frames)
  - `requests/s13.md`, `requests/s14.md` — shared-file hunks for the single writer
  - `rehearsal/s13/`, `rehearsal/s13-off/`, `rehearsal/s14/`, `rehearsal/s14-direct/`,
    `rehearsal/s14-ab/` — minimal mirrors + stills
  - `tools/convert.py`, `tools/make_requests.py`, `tools/build_rehearsal.py`, `tools/smoke.mjs`,
    `tools/alias-mirror.mjs`, `tools/check_dof.mjs`, `tools/debug_morph.mjs`, `tools/proxy.py`,
    `tools/root_probe.mjs` — headless harness against the **root** real `world.html` binding logic
    + `film/systems/camera.js` (not the mirror): dumps visibility/scale/position/children, camera
    pose, instanced-aware world bbox + NDC, before/after `play(since, ride)`
- **Not touched:** `film/timing.js`, `film/layers/*`, `film/systems/*`, probe sources; no git
  operations; no staging/restore branches. The other modified entries in `git status -- film/`
  belong to other stages/experts and were left as found.
- **Measurement recipe:** `frame.py measure --threshold 96 --share 0.25` on 1080×1920 stills
  (reference frames are 480×852; extent numbers are percent of frame, so they compare
  directly). Green = G>R+12 ∧ G>B+12 ∧ G>40; white = all channels >200; black = luma <40;
  lit share threshold 96 / 0.25; luma = RGB mean.
- **Reference frame index:** `round(film_frame / 30)`. f1408→047, f1568→052, f1584→053,
  f1626→054, f1686→056, f1710→057.
- **Rehearsal stack:** void + world only (beam/gate/hud omitted on purpose; stills measure the
  device against the starfield). The world layer poses the committed rig off the mounted
  `camera.path`; local composition time translates to film-absolute time before `poseAt`.
- **Rendering:** every capture went through the stage5 lane (`lane.ps1 run`), serial; no parallel
  renders. Rehearsal stills are single frames, not video; no still was substituted for a video
  render.

## 1. Pose conversion error table

Probe closed form re-implemented beside the film `keyed` interpolation; per-frame difference
split into **tangent** (perpendicular to the view ray, conversion residual) and **radial** (along
the view ray, the registered C28 dolly re-base: film DISTANCE 15.5 vs probe 15.4008/15.401,
ratio 1.00643, 0.643%). Pixel scale 179.87 px/u, frame height 10.6742 u.

### s13 · f1408–1568

| metric | worst | worst frame | mean |
|---|---:|---:|---:|
| position, total px | 21.359 | 1408 | 17.772 |
| position, tangent px | **1.842** | 1567 | 0.072 |
| position, radial px (C28) | 21.359 | 1408 | 17.771 |
| target px | **0.803** | 1567 | 0.043 |
| aim direction | **0.023°** | 1567 | 0.001° |
| roll | **0.019°** | 1567 | 0.000° |
| zoom | 0.025 | 1541 | — |

| phase | frames | worst tangent px | mean tangent px | worst radial px | worst target px | worst aim |
|---|---|---:|---:|---:|---:|---:|
| A fling | 1408–1431 | 1.60 | 0.13 | 21.36 | 0.45 | 0.02° |
| B hold | 1432–1539 | 0.91 | 0.05 | 17.84 | 0.18 | 0.02° |
| C leave | 1540–1567 | 1.84 | 0.12 | 17.35 | 0.80 | 0.02° |

Acceptance: tangent ≤2 px — **pass** (1.842). The 21.36 px radial worst is C28 stand-in,
recorded in the debt ledger, not a conversion defect.

### s14 · f1568–1728

| metric | worst | worst frame | mean |
|---|---:|---:|---:|
| position, total px | 17.827 | 1611 | 15.200 |
| position, tangent px | **0.213** | 1611 | 0.032 |
| position, radial px (C28) | 17.826 | 1611 | 15.200 |
| target px | **0.057** | 1711 | 0.021 |
| aim direction | **0.011°** | 1727 | 0.000° |
| roll | **0.006°** | 1669 | 0.000° |
| zoom | 0.003 | 1727 | — |

| phase | frames | worst tangent px | mean tangent px | worst radial px | worst target px | worst aim |
|---|---|---:|---:|---:|---:|---:|
| A fill | 1568–1610 | 0.02 | 0.02 | 17.76 | 0.02 | 0.00° |
| B glide | 1611–1667 | 0.21 | 0.04 | 17.83 | 0.02 | 0.00° |
| C dive | 1668–1727 | 0.19 | 0.04 | 16.43 | 0.06 | 0.01° |

Acceptance: tangent ≤2 px — **pass** (0.213). Radial worst 17.83 px is the same C28 re-base.

## 2. s13 · six-item delta

Reference evidence: 053 (hold, f1584), 054 (leave, f1626). No 1fps frame lands on the arrive
pulse f1424; arrive is compared against the 047 boundary only.

| item | ours (rehearsal) | reference | judgment |
|---|---|---|---|
| **几何** | Hold device: blocky voxel humanoid, head glow above; extent 34.1%×53.5%. Leave: 7-blob cluster after morph; 42.6%×53.9%. | 053: two faceted wire spheres stacked (top + middle); 42.7%×72.3%. 054: upper sphere exploded into line fragments, middle sphere intact, third sphere entering bottom; 60.6%×78.4%. | **归 C12** (subject topology) + **C23/C24** (station scale/pose). Subject is a stand-in; bbox height also short of the reference. |
| **构图** | Figure centered mid-frame, glow head at ~19% from top; hold/leave both inside frame. | 053 spheres sit center-upper, HUD band across the top; lower frame open. | **可修 at mount** — path conversion holds within 1.84 px; vertical placement follows the station anchor. Hold framing can be nudged with the device park, no camera-law change. |
| **相机** | Path pose validated: tangent 1.842 px worst, target 0.803 px, aim 0.023°, roll 0.019°. Three phases framed in rehearsal. | Reference camera tracks the stacked spheres through hold → break-up. | **pass** on the conversion; radial 21.36 px worst = C28 dolly re-base (see §1). |
| **HUD** | Rehearsal omits the HUD layer by design; no local HUD text was authored. Film HUD will read the timing row: title `GR00T N1.7`, date `2026.04`, sub `A 3B model turns video and words into motion.` (verbatim from `film/timing.js` L78–81). | 053: `2026.04` / `开始参与创造自己` / `新模型帮忙调试了自己的训练和部署`. 054: same date line over the break-up. | **归 stage6 HUD** — copy must come from the timing row; this agent did not rewrite it. Verify the slot's `lines` carry the reference subtitle at mount. |
| **材质** | Matte beige voxels, white head glow sprite; additive starfield. | Wireframe mesh: thin light lines on black, no filled body volume. | **归 C12** — material language follows the probe stand-in, not the reference line mesh. |
| **运动** | Parts assemble on join (0.9 s), exit morph over 0.5333 s to the blob cluster; C27 retime (`T_EXIT 4.7515`, `MORPH 0.5333`) ported into the root device. | 054: upper sphere sheds line fragments outward while the lower sphere stays whole; the break-up is a scatter, not a shape morph. | **归 C23** (exit pose) — our exit reads as a coalescing cluster; the fragment-burst motion is not reproduced. |

### s13 by-design re-review: voxel body vs reference spheres

- **Reference frames:** 053 (hold), 054 (leave).
- **What the reference actually shows:** 053 two closed faceted wire spheres stacked vertically;
  054 the upper sphere's mesh breaks into shards and hanging line fragments, the middle sphere
  stays closed, a third sphere rises at the bottom edge.
- **What ours shows:** a voxel humanoid assembling from parts; at leave it morphs to a
  multi-blob cluster (still closed volumes, no fragment scatter).
- **Cost of keeping the deviation:** the slot's identifying motif (two stacked wire spheres,
  then one shedding) does not appear on screen; audit will read subject mismatch. Hold/leave
  luma also runs hot (hold mean 25.8 vs ref 11.1; leave 35.1 vs 17.4) — that part is exposure/
  material debt C24, separable from the topology call.
- **Cost of changing back:** swapping the device to two wireframe sphere meshes is a geometry
  rewrite; the join verb and exit morph were tuned to the current part list, and the C27
  retime only closes against it. Re-working would re-open the probe hold frame that was
  already accepted. Risk to closed frames: medium-high.
- **Decision:** retain C12 for this mount; log the two-sphere wireframe subject to the
  post-mount visual backlog rather than blocking the slot. This is a recorded stand-in, not a
  claim that the current frame matches the reference.

## 3. s14 · six-item delta

Reference evidence: 052 (arrive, f1568), 056 (hold, f1686), 057 (tail, f1710).

| item | ours (rehearsal) | reference | judgment |
|---|---|---|---|
| **几何** | Hold: additive dust cloud over an elliptical bright ring, pink glow core; extent 99.4%×58.4%. Tail: dust + ring still suspended; 100.0%×67.3%. Arrive: cloud gathered upper third, thin ring line low. | 056: bright grid-lit sphere occupying upper 2/3 with a white core, red beam; an island cluster and an input bar sit below. 42.5%×74.9%. 057: voxel cube island (grass top, pale stone sides) precipitating into frame. | **归 C13/C18** (subject stand-in). No sphere-core silhouette and no island in our device; the island/sky/prompt tokens are reserved for s15 by design. |
| **构图** | Ring sits mid-low, cloud fills the upper half; core slightly right of center. | 056 sphere dominates upper frame, island cluster lower third, input bar at left; 057 island centered lower-middle, beam vertical through it. | **归 C13** — once the island subject lands in s15, composition has to be re-checked across the cut; the s14 device cannot carry that lower-third subject alone. |
| **相机** | Path pose validated: tangent 0.213 px worst, target 0.057 px, aim 0.011°, roll 0.006°. Dive beat: camera z 14.72 → 5.35 u across A→C, matching the dolly-in. | Reference holds the sphere core through glide, pushes in over the island on dive. | **pass** on the conversion; radial 17.83 px worst = C28. |
| **HUD** | Rehearsal omits HUD. Timing row: title `Mythos 5`, date `2026.06`, sub `Unaided, candidates for 9 of 14 drug targets.` (verbatim from `film/timing.js` L82–85). | 057: prompt overlay `做一个我的世界` over the island, date `2026.06`; the prompt token belongs to the s15 island beat. | **归 stage6 HUD / s15** — do not attach the prompt to s14. |
| **材质** | Additive Points dust, white LineLoop ring, pink glow; no grid surface, no voxel blocks. | 056 lit wire grid on the sphere; 057 grass-green + pale stone voxel island, dark brown-purple sky. | **归 C13/C18**. |
| **运动** | Three phases: fill (1568–1610), glide (1611–1667), dive (1668–1727); particles settle on the LAYOUT settle/schedule. | 052 arrive: defocused wire ball with rain streaks; 056 hold: coalesced sphere; 057: island precipitating downward, beam holding vertical. | **归 C13** — our tail keeps dust over void; the island precipitation and its prompt are s15's beat. Arrive has no defocused ball silhouette (see §4 DOF note). |

### s14 by-design re-review: dust cloud vs reference island

- **Reference frames:** 056 (hold), 057 (tail).
- **What the reference actually shows:** 056 a lit grid sphere with a white core and a red beam,
  island cluster and input bar beneath; 057 a voxel cube island dropping into frame with the
  prompt `做一个我的世界`, dark brown-purple sky, white beam with a red tip, tiny figure at
  the bottom.
- **What ours shows:** a candidate dust cloud settling on a ring; no island, no prompt, no sky
  token, no precipitation object.
- **Cost of keeping the deviation:** s14 hold/tail read as an empty dust field against a
  subject-heavy reference; tail luma 32.4 vs ref 45.8, and the reference island's lower-third
  mass is absent.
- **Cost of changing back:** building the island now would duplicate what s15 mounts, collide
  on the shared sky/beam layer, and break the s14→s15 hand-off beat the design plan reserved.
  Risk to the closed s15 design: high.
- **Decision:** retain C13/C18 for this mount; the island, prompt and sky must be verified
  against s15 when that slot mounts. Do not pull those tokens forward into s14.

## 4. Device port decisions

### 4.1 s13 C27 window re-anchor (ported)

Probe mirror retimed two constants for the 5.5 s → 5.3333 s window; both are in the root device:

| constant | pre-port | ported | reason |
|---|---:|---:|---|
| `T_EXIT` | 4.9 | 4.7515 | exit morph starts on the re-anchored clock |
| `MORPH` | 0.55 | 0.5333 | morph span scales 160/165 = 0.969697 with the window |

Leaving these out phases the exit morph late. No exposure or brightness lift was applied in the
port.

### 4.2 s14 LAYOUT tightening (ported; A/B measured)

Eight lines moved to the probe-tightened values:

| LAYOUT line | pre-port root | ported |
|---|---|---|
| `groundRadius` | 3.4 | 3.8 |
| `shell` | 8 / 15 / 8 | 6.4 / 13 / 6.4 |
| `ringShare` | 0.40 | 0.36 |
| `groundShare` | 0.30 | 0.34 |
| `settle` delayMax / spanMin / spanMax | 0.5 / 1.2 / 4.0 | 0.5 / 1.0 / 3.4 |
| `suspended` delayMin / delayMax / spanMin / spanMax / yMin / yMax | 0.3 / 1.4 / 4.0 / 8.0 / 3 / 10 | 0.5 / 1.7 / 4.6 / 8.6 / 2.2 / 7.5 |
| suspended origin spread | 0.7 | 0.55 |
| suspended target radius | 1.0 | 0.8 |

A/B at hold f1686, same direct-render rehearsal path (no resolve pass):

| build | extent W×H | mean luma | lit share |
|---|---:|---:|---:|
| pre-port root snapshot | 100.0%×13.8% | 23.1 | 7.33% |
| ported root (shipped) | 99.4%×58.4% | 32.3 | 13.25% |
| reference 056 | 42.5%×74.9% | 22.1 | 10.74% |

- **Geometry call:** the ported layout matches the reference's vertical coverage far better
  (58.4% vs 13.8% height; ref 74.9%). The pre-port dust sits in a thin low band and would read
  as an empty frame against 056.
- **Brightness caveat:** the 32.3 row above is the unclamped direct-render rehearsal. On root the
  additive field is capped by the material-side `PARTICLE_GAIN` (§4.5), not by an offscreen resolve
  pass; the probe's own clamped mirror render recorded hold mean 20.9 vs ref 22.1. The 32.3 vs 22.1
  gap was mostly the missing clamp, not a LAYOUT regression.
- **Decision:** keep the ported LAYOUT. No mount-loop render wiring is requested (§4.5 /
  `requests/s14.md` §6).

### 4.3 DOF: sharp points, soft curves, generic pull-focus

Mechanism note (verified against `world.html` `dofAt` L196): `if (!node || !DOF_NODES.has(node.id) ||
!sharp) return { focus: 0, radius: 0, softDepth: 1 };` — a `sharp: null` device kills the radius
before its `soft` curve is ever called; there is no focus fallback in `dofAt`. Both devices now
return a real object-local `sharp` Vector3; `world.html` does `object.localToWorld(sharp.clone())`
(L147) before measuring the camera distance.

**s13 (`sharp` = torso centroid).**
`sharp = (0.010, 2.671, -0.020)`, the `plan.parts[1].centroid` torso — the largest stable mass that
stays seated through the hold. Reference read: 053 (hold) keeps the body mass sharp; 054 (leave) the
intact lower sphere reads clear while the breaking upper fragments trail off, so the focus plane
sits on the torso, not the head glow (`park`) or the exit spheres.

**s13 `soft` curve (12 px gather, three 8-frame smoothstep ramps).** `u²(3−2u)`, same easing as the
s15 lane; film absolute frames:

| segment | frames | radius | frames |
|---|---|---|---:|
| entrance open (A fling) | f1408 → f1416 | 0 → 12 px | 8 |
| settle to hold | f1424 → f1432 | 12 → 0 px | 8 |
| leave open (C) | f1539 → f1547 | 0 → 12 px | 8 |

f1417–1423 holds 12; f1433–1538 (B hold) holds 0; f1548–1567 holds 12. Headless
(`tools/check_dof.mjs`) largest one-frame radius jump = **2.203 px** on the ramp's steepest step;
the old 0→12 one-frame hard cut is gone. The curve overrides the generic arrive→focusEnd law
(`dofAt` L225); no `DOF_HOLD` entry. Open batch call: reference 054 reads comparatively clear; the
leave 12 px gather is the probe's stand-in law. To make it stiller, set the C segment to 0 in
`soft` (cost: less hold/leave separation).

**s14 (`sharp` = site core; no own soft curve).**
`sharp = (0, 0.3, 0)` — ring/ground centre at the cohort target height, the converged core 056 reads
sharp, not the overhead suspended cohort. `soft: undefined` on purpose: once in `DOF_NODES`, `dofAt`
falls through to the generic `frame ∈ [arrive 1584, focusEnd 1592)` window (L216–218), radius
`DOF_RADIUS_MAX · (1 − smooth(u))`; hold and dive stay 0. **This generic entrance pull-focus is the
intended behavior** for the slot, matching 052's defocused arrival ball. The probe verb itself has
no gather; this entrance blur is a mount-side addition. Roll-back: remove s14 from `DOF_NODES`.

### 4.4 s13 DOF mirror evidence (on vs off, same frame)

Mirror `rehearsal/s13` runs the device `soft` curve through a depth gather; `rehearsal/s13-off`
forces radius 0. `frame.py diff` on same-size 1080×1920 stills:

| phase | frame | max channel diff | pixels differing | pixels over 2 |
|---|---:|---:|---:|---:|
| A arrive | f1424 | 249 | 41 606 | 40 369 |
| B hold | f1486 | **0** | **0** | **0** |
| C leave | f1560 | 201 | 401 536 | 361 552 — **镜像缺陷、不作数**（见下方 caveat；这一行不是 DOF 读数） |

- **B hold is the negative control:** `soft` returns 0 there, so on and off must match; the diff is
  exact 0/0/0, and the two stills measure identical (extent 34.1%×53.7%, mean 22.3, lit 10.02%).
- **A arrive** differs only in the glow/near-band spread (41.6 k px, 2.0% of frame); state matches
  between on and off.
- **C leave is contaminated and cannot be read as a clean DOF reading** (see caveat below).

Sharpness proxy over the central body band (`tools/proxy.py`: Laplacian variance, mean |gradient|):

| phase | on lap var | off lap var | ratio | on grad | off grad | ratio |
|---|---:|---:|---:|---:|---:|---:|
| A arrive | 52.64 | 55.91 | 0.942 | 0.164 | 0.185 | 0.886 |
| B hold | 95.41 | 95.41 | 1.000 | 0.388 | 0.388 | 1.000 |

**Proxy conclusion, honestly stated:** the 12 px gather is not separated by these two proxies in this
sparse starfield band. The arrive ratios sit inside the frame-to-frame noise (hold negative control
is exactly 1.0); this matches the s15 experience that HF/Lap proxies do not resolve 12/26 px radii.
No separation percentage is claimed.

**Mirror-side caveat (not a device defect).** In the standalone two-layer mirror, the leave frame
through the gather pass did not advance to the exit morph: the on-path leave still holds the B-hold
state (measurements match hold exactly), while the off direct-render mirror shows the morphed
cluster. Headless (`tools/debug_morph.mjs`) confirms the device verb is correct at leave: body
instance scale 0.068, sphere scale 0.859. The stale-frame symptom is confined to the mirror's
standalone gather present path; the film mounts through the root world loop's proven shutter/gather
order (world.html L303–309). The leave on/off diff above therefore mixes a state mismatch and must
not be quoted as a DOF magnitude.

**Root verification gate (f1560 leave, root loop, not mirror).** Root snapshot at t=52.0 s
(f1560): mean 39.0, lit 16.65%, extent 42.6%×80.7% (§4.6 table). The verb has advanced to the
exit morph on root — the still shows the part spheres (head sphere, torso/arm blobs), not the stale
B-hold body; the mirror's stale-frame mismatch does not carry into the root loop. This root frame is
the reading that counts for the leave phase; the mirror C-leave row above is excluded from any DOF
comparison.

### 4.5 s14 exposure — material clamp on the root path (no render hook)

**Decision (revised after the mount-side review):** the device's offscreen `render(renderer,
camera, since)` accum/resolve pass is **not** wired into `world.html`. The root loop calls only
`play(since, ride)`; hooking the device resolve pass would bypass the shutter's multi-frame average
(the resolve writes a null canvas, not the shutter target), so it was rejected. The clamp moved to
the material side instead:

- `PARTICLE_GAIN = 0.4` scales every direct particle contribution in the three on-screen
  materials — the dust `Points` shader, the ring-dots `Points` shader, and the ring `LineLoop`
  colour. The `Points`/`LineLoop`/`ringDots` are direct scene children, so they render through the
  normal `scene` render and enter the shutter average like every other device.
- The retained `render`/accum/resolve code path stays in the file for probe compatibility only;
  root never calls it.
- **Trade-off, stated honestly:** on root the shutter's multi-frame average acts on the carrier's
  position/pose, not on an internal particle smear — there is no offscreen accum, so the per-particle
  motion trail is weaker than the probe's two-pass path. This is not claimed to match the probe
  drag.

**Root measurements** (`frame.py measure --threshold 96 --share 0.25`, 1080×1920, lane serial).
Starfield-only baseline (s16 empty window, t=65.0 s): mean 12.8, lit 2.68%.

| phase | frame | root mean | root lit % | root extent W×H | reference | ref mean | ref lit % | ref extent |
|---|---:|---:|---:|---|---|---:|---:|---|
| arrive | f1590 (53.0 s) | 24.4 | 3.76 | 87.4%×55.8% | 052 | 11.5 | 3.8 | 46.7%×61.7% |
| hold | f1686 (56.2 s) | **23.5** | 5.87 | 94.1%×47.6% | 056 | 22.1 | 10.74 | 42.5%×74.9% |
| tail | f1710 (57.0 s) | 24.3 | 6.93 | 81.7%×47.6% | 057 | 45.8 | 15.67 | 92.5%×28.5% |

- **Hold gate:** mean 23.5 vs ref 22.1, +1.4 luma — inside the ±2 luma gate. The hold lit share
  (5.87% vs 10.74%) and extent (94.1%×47.6% vs 42.5%×74.9%) are still off: our field is a wide,
  thinner cloud over a bright ring band; the reference holds a concentrated grid sphere. That is the
  retained C13/C18 subject/geometry stand-in (§3), not a gain residual.
- Arrive mean runs +12.9 over 052; the early shell rain is still broad and bright before the settle
  schedule thins it. Tail mean runs −21.5 under 057; the reference tail is a hot voxel island that
  belongs to the s15 beat, and s14 does not carry that mass (§3 by-design review).
- Mirror A/B kept for the record (probe two-pass path, not root): clamped resolve hold 20.9 / 13.70%
  vs play-only direct 30.4 / 12.34%; pre-rework unclamped baseline 32.3 / 13.25%. These mirror rows
  are the probe's own accum/resolve numbers; the root path does not run that pass.

### 4.6 Root mount probe — why the devices draw (headless, real root systems)

When the root first reported both slots blank, a headless harness (`tools/root_probe.mjs`) was
wired to the **root** `film/systems/camera.js` + the same bind sequence as `world.html` L125–136
(station frame, park subtraction, `scene.add`), not to the self-made mirror. At f1486 (s13 hold) and
f1686 (s14 hold) it dumps `object.visible / scale / position / children`, camera position/direction,
the instanced-aware world bbox projected to NDC, and the same quantities before and after
`play(since, ride)`.

**s13 · f1486, t=49.533 s** (`since=62`, ride 0):

| quantity | before `play` | after `play` |
|---|---|---|
| `object.visible` / `scale` | true / 1,1,1 | true / 1,1,1 |
| `object` world position | (159.13, 219.58, 0.56) | unchanged |
| children | 5 (body InstancedMesh, bone InstancedMesh, sphere InstancedMesh, core Mesh, glow Sprite) | unchanged |
| body instance sample scale | 0.000,0.000,0.000 | 1.000,1.000,1.000 |
| bone instance sample scale | 0.120,0.500,0.120 | unchanged |
| exit-sphere instance scale | 0.000 | 0.000 (leave not started) |
| world bbox min / max | — | (157.88, 219.51, −0.61) / (160.40, 225.43, 1.27) |
| NDC (two bbox corners) | — | x −0.483→0.561, y −1.073→−0.063, clip z ≈ 0.994 |

Camera: position (154.84, 227.16, 14.72), target (159.11, 225.61, 0.00), direction
(0.28, −0.10, −0.96). The object is in front of the camera (view depth positive); the lower bbox
corner sits just below the frame bottom, the rest in view.

**s14 · f1686, t=56.200 s** (`since=102`, ride 0):

| quantity | before `play` | after `play` |
|---|---|---|
| `object.visible` / `scale` | true / 1,1,1 | true / 1,1,1 |
| `object` world position | (159.48, 229.90, 0.09) | unchanged |
| children | 4 (dust Points, ring LineLoop, ring-dots Points, head Group ×2) | unchanged |
| world bbox min / max | (157.25, 229.82, −2.14) / (161.71, 231.31, 2.29) | (154.74, 229.06, −5.25) / (164.23, 236.48, 4.87) |
| NDC (two bbox corners) | x −0.837→1.039, y −0.255→−0.099 | x −1.612→2.707, y −0.288→1.105 |

Camera: position (155.19, 233.10, 14.72), target (159.46, 231.55, 0.00), direction
(0.28, −0.10, −0.96). The core sits in view; the shell cohort spills past the side/top frustum
edges, which matches the wide cloud in the root still.

**Ruling on the three candidate causes:**

- **(a) `since` frame-vs-second mismatch — ruled out.** `play` maps frames to local seconds
  (`t = clamp((since + 16)/30, 0, 160/30)`); after `play(62)` the body instances are seated at
  scale 1.0, after `play(102)` the dust bbox expands to the settled field. The verb advances on the
  root clock; no phase reads "not started".
- **(b) empty Group / geometry on another branch — ruled out.** Both `object`s carry non-empty
  children, and the instanced meshes hold real matrices; the head Group's ember sprite is visible in
  the root still, which only happens if the mounted `object` is the branch the scene renders.
- **(c) camera path unit/origin mismatch — ruled out.** Both rows carry `camera: null`, so the rig
  uses its own hold law; the object sits in front of the camera and projects into/near the frame.
  No pose offset puts the body or the cloud off-camera.

**Root still confirmation.** Fresh lane snapshots at f1410 / f1486 / f1560 / f1686 both draw:
s13 hold shows the seated voxel body, s13 leave the morphed part spheres, s14 hold the dust field
over the ring band with the ember core. The original blank capture does not reproduce on the
current tree; the §4.5 root table is the operative reading.

## 5. Rehearsal artifacts

All stills 1080×1920 PNG, captured through the lane. On/off mirrors: `s13` = soft curve through the
gather, `s13-off` = radius 0; `s14` = device clamp resolve, `s14-direct` = play-only direct render.

### s13 · `rehearsal/s13/stills/` vs `rehearsal/s13-off/stills/`

| phase | frame | local s | file | on extent W×H / mean / lit % | off extent W×H / mean / lit % |
|---|---:|---:|---|---|---|
| arrive | 1424 | 0.5333 | `at-0.533s.png` | 28.8%×32.3% · 8.9 · 0.37 | 33.2%×37.3% · 9.1 · 0.48 |
| hold | 1486 | 1.9333 | `at-1.933s.png` | 34.1%×53.7% · 22.3 · 10.02 | identical (diff 0/0/0) |
| leave | 1560 | 5.0667 | `at-5.067s.png` | hold-state stale mirror frame · 22.3 · 10.02 (§4.4 caveat) | 42.4%×51.4% · 32.8 · 17.97 |

### s14 · `rehearsal/s14/stills/` (clamp) vs `rehearsal/s14-direct/stills/` (no clamp)

| phase | frame | local s | file | clamped mean / lit % | direct mean / lit % |
|---|---:|---:|---|---:|---:|
| arrive | 1584 | 0.5333 | `at-0.533s.png` | 10.6 · 1.79 | 17.4 · 2.51 |
| hold | 1686 | 3.9333 | `at-3.933s.png` | 20.9 · 13.70 | 30.4 · 12.34 |
| tail | 1710 | 4.7333 | `at-4.733s.png` | 22.7 · 12.75 | 29.4 · 11.77 |

### s14 A/B · `rehearsal/s14-ab/stills/`

| build | frame | file | extent W×H | median | mean | lit % |
|---|---:|---|---:|---:|---:|---:|
| pre-port device snapshot | 1686 | `at-3.933s.png` | 100.0%×13.8% | 8.0 | 23.1 | 7.33 |

### Root snapshots (real mount, lane serial)

`frame.py measure --threshold 96 --share 0.25`; baseline starfield-only mean 12.8 / lit 2.68%
(empty s16 window, t=65.0 s).

| slot | phase | frame / instant | extent W×H | mean luma | lit % | mirror comparison |
|---|---|---|---:|---:|---:|---|
| s13 | arrive/clear | f1410 · 47.0 s | 98.6%×98.0% | 12.5 | 2.36 | body unscaled at local t 0.067; frame still carries the s12 head/beam |
| s13 | hold | f1486 · 49.53 s | 40.9%×80.7% | 30.9 | 15.44 | mirror hold 34.1%×53.7% · 22.3 · 10.02 |
| s13 | leave | f1560 · 52.0 s | 42.6%×80.7% | 39.0 | 16.65 | mirror leave row is the stale-frame defect (§4.4), not a comparison reading |
| s14 | arrive | f1590 · 53.0 s | 87.4%×55.8% | 24.4 | 3.76 | mirror clamped 10.6 / 1.79 (probe two-pass, not root) |
| s14 | hold | f1686 · 56.2 s | 94.1%×47.6% | 23.5 | 5.87 | mirror clamped 20.9 / 13.70; direct 30.4 / 12.34 |
| s14 | tail | f1710 · 57.0 s | 81.7%×47.6% | 24.3 | 6.93 | mirror clamped 22.7 / 12.75; direct 29.4 / 11.77 |

## 6. Blocked / open items

1. **s14 exposure: closed on the material-clamp path; no render hook wired.** The offscreen
   accum/resolve `render()` is retained for probe compatibility only; the root loop drives
   `play` + the normal shutter average, and the clamp is the `PARTICLE_GAIN` material scale (§4.5).
   Hold mean 23.5 vs ref 22.1, inside the ±2 luma gate. No `world.html` hunk was requested for
   exposure, and none was applied; this agent did not change `world.html`.
2. **Audio:** no mounted audio track. `film/audio/` holds `soundtrack.csd` and an `orchestra/`
   dir from stage9, but no rendered wav and no audio element in any layer/system. Per stage9
   current state, these two slots ship silent pending the stage9 render; nothing was faked.
3. **No blocked node.** Both devices export the mount keys and bind in the headless smoke test;
   both pose tables validate against the probe closed form; the device-contract harness passes all
   four devices.
4. **Open batch calls:** s13 leave 12 px gather and s14 entrance pull-focus (§4.3); the request
   blocks state the source and the roll-back each way. Remaining s14 gaps are the retained
   C13/C18 subject stand-in (wide thin cloud vs concentrated grid sphere) and the tail's missing
   s15 island mass — geometry/ownership calls, not exposure defects.

## 7. Request blocks for the single writer

- `stages/stage5/mount/requests/s13.md` — timing.js camera path literal (anchor L81),
  world.html import + devices row, DOF_NODES entry.
- `stages/stage5/mount/requests/s14.md` — same, anchor L85.

Each block quotes the current original line, the replacement literal (copied byte-for-byte from
the validated pose JSON), and the DOF rationale.
