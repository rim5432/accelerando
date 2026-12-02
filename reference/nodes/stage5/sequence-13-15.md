# Stage 5 · Sequence lock · slots 13–15

> **Superseded.** On 2026-11-30 the owner's rulings took the middle run past this page's
> contract (no snowman, the seed on the original's mechanics, the head not forced into the
> frame), and on 2026-12-02 the rows that carry the built state closed it: `C65`–`C72`,
> with `L85`–`L88` and the design pages for slots 13–15. No page cites this one as
> authority; it is kept as a dated proposal of one pass, and it decides nothing.

> This page is the single visual contract for the act's middle run: Frame 13 (self-build),
> Frame 14 (world-seed), Frame 15 (one sentence, one world). It replaces the old
> `GR00T N1.7` body, the `Mythos 5` candidate cloud and the `site-dust` ring as design
> objects. Where this page and an older paragraph disagree, this page wins. It decides
> nothing new: it states the object, timing and hand-off that `C59`, `C53` and `C14`
> already own, and records the film gaps that still have to be paid.
>
> Read with [`space.md`](../../../stages/stage5/design/space.md) · Slots 13–15, [`camera.md`](../../../stages/stage5/design/camera.md) · Slots 13–15,
> [`aesthetic.md`](../../../stages/stage5/design/aesthetic.md) · Slots 13–15, [`plan.md`](../../../stages/stage5/design/plan.md) · T4–T6 and
> [`STORYBOARD.md`](../../../stages/stage5/films/wt1/STORYBOARD.md) · Frames 13–15.

## Clock

| Slot | Ours | Reference | Source frames | Date |
|---|---|---|---|---|
| s13 | 46.933–52.267 · 160 f · 5.333 s | 46.7–54.2 | f1401–1626 | 2026.02 → 03 → 04 |
| s14 | 52.267–57.600 · 160 f · 5.333 s | 54.2–57.5 | f1626–1725 | 2026.05 → 06 |
| s15 | 57.600–62.933 · 160 f · 5.333 s | 57.5–63.3 | f1725–1899 | 2026.06 |

The reference and ours do not share a cut point at 13→14: ours gives s14 the extra
1.933 s that s13 does not use. That extra time is **seed formation**, not new content;
the reference events from 54.2 onward keep their absolute times.

## Frame 13 · self-build · 2026.02 → 04

### What the reference does

Measured on `reference/00_source/original.mp4` (480 × 852, 30 fps):

| Reference time | State |
|---|---|
| 48.0 | one small geodesic shell, two model-label rows at its right, guide line with the red head at its top |
| 49.0 | the upper shell opens into a tilted bowl; a solid lower shell; loose fragments between; labels |
| 50.0 | one sphere at frame right-centre; fragments; the guide line has cut to its second stroke |
| 51.0 | upper bowl and lower solid shell, vertically separated; fragments; guide line and head top-right |
| 52.0 | upper bowl mostly open; lower shell large and solid; fragments falling |
| 53.0 | two blurred shells, upper larger than lower; no fragments; 2026.04 |

The cut inside the window is the date change 2026.03 → 2026.04 at about 49.7 s. The
guide line is **two strokes**, not one continuous upright:

| Stroke | Time | x at start → end (film px) | head y at start → end (film px) |
|---|---|---|---|
| A | 47.37–49.67 | 662 → 748 | 1513 → 232 |
| B | 49.80–51.37 | 977 → 1059 | 620 → 390 |

### What we build

- **Object.** A self-building geodesic shell, not a humanoid and not a body on a
  `strand` frame. Two shells of one family: lower `n = 1` (30 edges), upper `n = 2`
  (120 edges), each drawn as a ribbon whose target width at the hold is 2.3–4.5 film
  px. The upper shell opens by cutting its lower cap into a bowl; the lower shell stays
  closed. 48 fixed-seed fragments stream between and around them. No fill, no lit faces,
  no surface gloss.
- **Labels.** Two stacked rows beside the lower shell: `Gemini 3.1 Pro` and
  `Claude Opus 4.6 · GPT-5.3-Codex`; they enter at 1426 and leave at 1544. Labels are
  screen-band text, not geometry on the shell.
- **Copy.** 2026.02 at 1423, 2026.03 at 1447, 2026.04 at 1502. Title
  `AI begins building itself`; subtitle
  `A new model helps debug its own training and deployment.` No model name on the
  solid.
- **Head and line.** Both guide strokes are **film-space 2D marks**: the head is a
  red core (r 7 px) with a 34 px halo at 1080 × 1920; the stroke starts at the head
  and runs to the bottom of the frame. The head is never obtained by inverse-mapping
  film pixels through the station affine: that inverse breaks at the stroke's height
  and was the source of the v17 jump. The world capsule is hidden while a guide
  stroke is live.
- **Camera.** One continuous path, no cut: arrive f1408–1424 ×1.000 aim 0; hold
  f1424–1470 ×0.995 aim 40; glide f1470–1530 ×1.020 aim 20; rise f1530–1568 ×1.045
  aim 10. Elevation 9°, `path z 2788`, `aim 134 px`. The camera reads the shells, it
  does not drive the head.
- **Exit.** At 51.37 the line and head fade over 0.15 s; the two shells blur and
  settle into the pair that s14 receives. No red dot parks on a shell.

## Frame 14 · world-seed · 2026.05 → 06

### What the reference does

Measured on the same source:

| Reference time | State |
|---|---|
| 55.0 | full dense mesh sphere, bright emissive core, guide line diagonal to the lower frame, red head upper right; companion spheres lower right; 2026.05 |
| 55.2 | 2026.05 → 06 decodes; the sphere still full |
| 56.0 | shell opens to a tilted ring/bowl around the core; voxel island already inside; two companion spheres lower right; guide line and red head; prompt begins `做…` |
| 56.6 | camera dives into the island; blocks rise; the prompt continues |
| 57.0 | island fills the lower frame; `做一个我的世界` reads; 2026.06 |
| 57.5 | island fills the frame; hand-off to Frame 15 |

The date change is measured at **f1654–1655**, not f1626: 2026.06 starts at about
55.13 s, not 54.2 s. The object is a world-seed sphere whose **shell opens**; it is
not a cloud, not a landing ring, not a shatter, and the ring is the shell's rim.

### What we build

- **Object.** One dense geodesic sphere with an emissive core. Density target: line
  spacing 3–5 film px at the hold (the `n = 15` family, 6,750 edges, is the smallest
  that holds it). The shell opens by removing/lifting its lower cap into a tilted
  bowl; the rim is the ring. Three companion spheres sit lower right, radius
  0.22–0.34 of the main shell, same wire material, softened by depth of field.
- **Guide line and head.** A single film-space diagonal stroke from the head at
  upper right down through the sphere to the lower frame. Red core r 7 px, halo
  34 px. As in s13 it is a 2D mark; the world head is hidden while it is live.
- **Island.** The voxel world is the same asset as s15's; it is not rebuilt here
  (`K3`, `K10`). It rises inside the opening from 55.7, first as sparse cubes, then
  fills the bowl by 57.0. No dust, no particle field.
- **Prompt.** In-world billboard at the head, typed 56.0–57.0:
  `Make me a Minecraft clone.` (English equivalent of `做一个我的世界`). The prompt
  belongs to **Frame 14**, not Frame 15; it is gone by the s15 card.
- **Copy.** No HUD title and no HUD subtitle. Dates: 2026.05 from 1568, 2026.06 from
  1654. The date decode is the only HUD event.
- **Camera.** Seed formation and hold 52.267–55.13; glide left with +10 °/s roll
  55.13–55.7; shell opens 55.7–56.6; dive onto the opening 56.6–56.9; settle
  56.9–57.6. The dive is onto the island, not a fade.
- **Exit.** The island fills the frame and is handed to s15; the shell rim leaves
  with the opening.

## Frame 15 · one sentence, one world · 2026.06

### What the reference does

- 57.5–58.6: the camera is low in the island; the world fills the frame; no prompt
  and no card yet.
- 59.0: the HUD card reads `一句话，一个世界` / `一句提示词，生成一个能玩的方块世界`.
- 59.0–61.5: the world from above; the card holds.
- 61.5–63.3: pull-back to bare sky, the disc reveals, then blows out to white.

### What we build

- **Object.** The voxel world only: block hills, block trees, sandy cliffs, pond;
  the four tokens `leaf`, `loam`, `water`, `sky`. The world is already present from
  s14's hand-off; s15 discovers it, it does not build it again.
- **No in-world prompt.** The prompt `Make me a Minecraft clone.` is s14's. s15
  carries the HUD card only.
- **Copy.** 2026.06 · `One sentence, one world.` /
  `A single prompt builds a playable block world.` The card decodes at 59.0 and holds
  through the climb. It is the reference's line in the film's English, not a new
  claim.
- **Camera.** Low fly-through 57.6–58.6; crane up and pull-back 58.6–61.5; disc
  reveal 61.5–62.5; blow-out 62.5–62.933. World at player height first, then the
  island from above.
- **Exit.** The disc blows out into s16's white gate; no content survives the white.

## Hand-offs

| Seam | What crosses | What must not cross |
|---|---|---|
| s12 → s13 | the fling; the head leaves s12's page | no guide line or shell before s13's arrival |
| s13 → s14 | the two blurred shells; the upper shell becomes the seed's core | no red head parked on a shell; no cut to a different object |
| s14 → s15 | the filled voxel island; the camera's dive | no second prompt; the card is s15's |
| s15 → s16 | the disc's last lit frame | no white before the gate |

## Current film gap (2026-11-30)

This is the honest delta between the lock and `films/wt1`; it is why v17 is a
growth draft, not a delivery. **Docs are now synced to this lock** (space, aesthetic, camera,
choices C59, rationale R82, plan T4–T6, evidence rows 13–15, content CT15, STORYBOARD,
`timing.js` f1654). What remains below is the film work, not the paper.

| Area | Now | Must become |
|---|---|---|
| s13 guide line | one film-space upright, fixed top 300, x 648 → 1048 | two strokes A/B at the measured x/y; line starts at the head |
| s13 head | world capsule + device marker, projected through the empirical affine; leaves the line at 50.4, snaps to the station at 51.37 | film-space head at the stroke top; world head hidden while live; fades with the stroke |
| s13 object | two anchored shells and 48 fragments exist in `self-build.js`; growth reads | keep the growth; replace the head/line law; do not re-open the shell topology |
| s14 device | `world.html` s14 still mounts `makeSiteDust`; a static bright ring | `makeWorldSeed` mesh sphere, core, companions, shell opening, island hand-off |
| s14 date | `timing.js` now reads 2026.06 at f1654 (55.13); any older draft still reads f1626 | 2026.06 at f1654 (55.13); confirm the rendered film reads the regenerated table |
| s14 prompt | absent in film | in-world prompt typed 56.0–57.0 |
| s15 card | `STORYBOARD` copy is right; film HUD not yet converted to the new copy | `One sentence, one world.` / `A single prompt builds a playable block world.` at 59.0 |
| s15 prompt | still described as s15's in old pages | remove; s14 owns the prompt |

## Acceptance

A slot passes only when all of these read on a still or a strip:

1. **s13 object:** small shell → bowl + solid → two blurred shells; fragments and
   labels present; no humanoid, no lit body, no second solid.
2. **s13 line:** the red head sits on the stroke at every frame; the line starts at
   the head; no frame where the head is off the line or parked on a shell.
3. **s14 sphere:** full mesh sphere with bright core; shell opens to a rim; island
   grows inside; no dust and no landing ring.
4. **s14 prompt:** `Make me a Minecraft clone.` types at the head during the opening;
   it is gone by s15.
5. **s15 card:** `One sentence, one world.` / `A single prompt builds a playable block
   world.` at 59.0; no second prompt in the world.
6. **Dates:** s13 02→03→04; s14 05→06 at 55.13; s15 06 holds.
