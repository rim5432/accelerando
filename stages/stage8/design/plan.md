# Stage 8 · Polish — the whole film, one thing to a pass

> Open since 2026-12-05, on the person's word, beside stage 7 and with no order between them
> (`C19`; `stage0/C61`). Its design was updated on the person's word of 2026-12-05 — the lens is
> this stage's (`C4`), its order (`C5`), the trunk (`C6`), its brief (`C7`), its reach (`C12`),
> its law (`C13`),
> its shadows (`C14`), the devices' own surfaces (`C15`) and the cost's baseline (`C16`). Its tasks
> are cut to lines below,
> the policy's line holds them ([`policy.md`](policy.md) · P1), and the exits are booked
> ([`scaffold.md`](scaffold.md)). `stage7/K6` is stage 7's close and no longer opens this line.
> One task landed before the line opened, on the person's word of 2026-12-05: `T8.1`, the lit law
> as one chunk and one sun (`C17`), its direction A (`C18`); `T8.2`, `T8.3` and the rest of the
> stage are not started.

> **The one question.** Where is it still weak?

Policy: [`policy.md`](policy.md) — the line and its admission, not a page.
Scaffold: [`scaffold.md`](scaffold.md) — the exits, one `E` row to a task; `E15` books the shelf.
Look and expression: [`aesthetic.md`](aesthetic.md) — the lens's page; it sets no look, and its
`A` clauses are what the code cites.
In force: [`constraints.md`](constraints.md). Decisions and debts: [`choices.md`](choices.md).
Why: [`rationale.md`](rationale.md). Results: [`log.md`](../runtime/log.md). A line is finished
when it has a row in the log; each task carries one **Status** line. Each line is worked as
[`agents/guides/rebuild-stage.md`](../../../agents/guides/rebuild-stage.md) says.

This stage is worked on the trunk: no `stage/8` branch and no worktree
([`constraints.md`](constraints.md) · K7; [`choices.md`](choices.md) · C6; the rule is
[`stage1`](../stage1/design/choices.md) · C90). It carries a function, not a period — its passes
are open, and one may be worked beside another's.

A look page, for the lens only ([`aesthetic.md`](aesthetic.md) · `C9`). Polish works a weakness the
pages of stages 0–6 already name: what is weak is read against their *The imagery*, *The camera
language* and *The expression*, and a change to a look there is a row of
[`choices.md`](choices.md) that names the page it changes. The lens passes read the picture against
[`frame.md`](../../../frame.md) itself — *Light*, *Materials, six families*, *Motion look* — through
the page's clauses, which carry no number; every change they make to the look is a change to
`frame.md`, recorded as one (`stage1/K10`, `K8`).

## Its object

The film, continuous, made good. No content is added and none is taken away
([`choices.md`](choices.md) · C1). Each pass looks at the whole film for one thing, and changes
only that. It is the fine cut: what stands between a film that works and one that is finished.

The lens is part of making it good. The film as designed is a diagram drawn in space; what this
stage also owes it is the camera that looks at it — one response, a light that casts, a surface with
a dark side, a line with weight ([`choices.md`](choices.md) · C4). Weight, not realism: the look
stays the constitution's.

**Takes from** the film as it stands, read beside stage 7's take, with no order between them
(`C19`). **Hands on** a film ready to lock:
`K6` of [`constraints.md`](constraints.md).

## Done means

- Each row of *In force* in [`constraints.md`](constraints.md) holds, and its check has run.
- The curve of light over the whole film matches the design's intent: dark where it is dark, lit
  where it presents a device, white only at the gates.
- Scale only rises, read as generality, from the first node to the last.
- One response over the whole film: the sheet of T5.1 reads as one camera — one transfer, one
  falloff, one grain.
- The dark side stands: every lit solid has a terminator and a ground, and nothing floats.
- Line weight belongs to the line, not to the device that draws it.
- The person's notes have each been answered, in the film or by a row in `choices.md`.
- `npm run check` is clean.
- Every debt is a row of `choices.md`, naming the stage that pays it.

## Debts this stage pays

- `stage0/C54` — the accumulation path's missing MSAA: every shutter frame at N≥1 is accumulated
  into a single-sample target, so its edges are not antialiased. T7 chooses the fix — supersampling
  the accumulation or resolving it with MSAA — and measures it at delivery quality.

## Tasks, in order

The passes, in this order ([`choices.md`](choices.md) · C2, C5, C15): `T16` sits after `T9` and
before `T10`, and the task numbers do not move.

### T1 · Rhythm and easing

- **T1.1** Every arrival, exit and move on a strip: it arrives with a velocity, it eases as the
  design's curve says, and no two tweens write one property against each other. *Comes to:* an
  audit run in the page over the pass's frames, listing every target that has two active tweens on
  one property, and its list is empty.
- **T1.2** Each hold: still where the design says still, and moving where it says moving.

**Status.** Not started — the line is open since 2026-12-05 (`C19`); no log row.

### T2 · The camera

- **T2.1** One pass with the copy off: each move earns its keep, or goes. A move that is kept has its
  motive in the plan of its node.

**Status.** Not started — the line is open since 2026-12-05 (`C19`); no log row.

### T3 · The devices

- **T3.1** Each device's verb, on a strip with the copy off and on a still blurred.
- **T3.2** Each arrival and each exit an event.
- **T3.3** Each device against the one before it, in time order, on one sheet: its generality not
  below the one before it, read as [`roadmap.md`](../../roadmap.md) says of *Scale rises*.

**Status.** Not started — the line is open since 2026-12-05 (`C19`); no log row.

### T4 · Copy and type

- **T4.1** Each string at its size, on its own ground (`K4`).
- **T4.2** Each decode and each typed beat on a strip: a glyph a frame where the design says so, and
  nothing smeared that is to be read at that moment.

**Status.** Not started — the line is open since 2026-12-05 (`C19`); no log row.

### T5 · Light and material

- **T5.1** One still from the middle of every node, as one sheet: the curve of light over the whole
  film.
- **T5.2** Each material family against its one model, as `frame.md` names it: wireframes, voxels,
  tubes, lit boards, panels. *Comes to:* each family against its model, and the frame's value
  weight at the dark end read against `A21`.

**Status.** Not started — the line is open since 2026-12-05 (`C19`); no log row.

### T6 · The lens

The frame's response, once, over the whole film: what a camera does to what it is given. It is one
module in `film/systems/` that every layer calls at its own output (`C12`): the world's resolve
(`film/systems/post.js`, which a one-instant frame must now reach as well), the gather's own
transfer (`film/systems/depth.js`), the opening's renderer (`film/layers/prologue.html`) and the two
2D layers (`film/layers/beam.html`, `film/layers/void.html`). The gate and the HUD take none of it
and keep their absolutes (`K4`, `K11`).

- **T6.1** The response: a soft shoulder and a toe over the whole picture, and one exposure, in place
  of the transfer each shader takes for itself. *Comes to:* two stills of one node, at its brightest
  and its darkest ground, read as one camera; and the list of the layers that call the module, with
  the gate and the HUD named as exempt.
- **T6.2** The falloff: the frame's corners darken, by a law named in `frame.md` · *Motion look*, in
  every layer that draws the picture — so a corner darkens over the void's sky as much as over a
  device.
- **T6.3** The grain: seeded from the frame index, never from chance, and it dithers the gradients
  the encode would band — the void's sky as much as the world's. *Comes to:* the seek test over a
  blurred window — the frame sought alone equals the frame played in order.
- **T6.4** The fringe: a slight chromatic aberration at the frame's edge, and nowhere else.

**The clock.** `T6.3` and `T6.4` are calibrated last, after `T12`: the grain is set against the
picture's final noise floor and the fringe against its final contrast, so neither is taken before
the light and the surfaces are final (`C10`, `A18`). The response and the falloff go first
(`T6.1`–`T6.2`), because every later pass is judged through them. The task numbers do not move.

**Status.** Not started — the line is open since 2026-12-05 (`C19`); no log row.

### T7 · Sampling

- **T7.1** The shutter's instants each carry a sub-pixel offset, so N instants are N samples of the
  picture and not N copies of one. It is a projection offset, never a longer shutter (`A17`).
  *Comes to:* an edge on a hold, measured, against the same edge at one instant.
- **T7.2** `stage0/C54` paid: the accumulation path's fix chosen and measured at delivery quality.

**Status.** Not started — the line is open since 2026-12-05 (`C19`); no log row.

### T8 · Light

- **T8.1** The key becomes the world's: fixed in the scene, with only the fill following the camera,
  so a highlight slides when the camera moves. The law becomes one chunk in `film/systems/` — key,
  fill, terminator, gloss, rim and spill — and every lit shader reads it (`C13`, `A23`): the
  material's own, the copies in `film/devices/chain.js` and `film/devices/racks.js`, and the
  uniforms of two more (`film/devices/voxel-world.js` and `film/devices/groot-body.js`). The island's and the continent's sun becomes that key. *Comes to:*
  the grep of `KEY`, `keyDir` and `uSun` over `film/` reading one chunk (`K9`).
- **T8.2** The key casts, where a body stands on a floor: one depth pass of the chunk's own for each
  family that has a lit solid standing on something, sampled in the chunk (`C14`, `A25`). Not
  three.js's light system — the film has no light object, every lit shader is hand-written, and the
  shutter re-poses the scene once an instant. *Comes to:* the families that cast, named in the log,
  and the cost of one depth pass at delivery quality.
- **T8.3** Contact occlusion: baked where a surface is built — the continent's openness is the first
  — and a ground darkening under each body that touches a floor.

**Status.** T8.1 landed 2026-12-05, before the line opened, on the person's word ([`choices.md`](choices.md) · C17, C18; [`log.md`](../runtime/log.md) · L6). T8.2, T8.3 not started — P1 is open (`C19`).

### T9 · Surface and the dark side

- **T9.1** The terminator: a lit solid's shadow side falls to a low floor, and the floor is low
  enough that a body has a dark side.
- **T9.2** Gloss is narrow and broken: a tight lobe whose width a seeded noise varies, on edges and
  ridges rather than across a face. The broad lobe is what reads as plastic.
- **T9.3** The rim is one-sided: it belongs to the side the key is on, not to the whole edge.
- **T9.4** A flat fill is a lit solid: a `MeshBasicMaterial` that stands for matter gives way to
  `film/systems/materials.js`, and a sheet that stands in space shows its side (`A20`). The shared
  material first grows a map, alpha and instancing, so a fill that carries a texture can come to it
  (`C15`); a fill that is not matter — an ink, a glow, a type — names why it stays. *Comes to:* the
  count of flat fills in `film/`, before and after, each one left naming why it is not matter, and
  the sheets that still have no side.

**Status.** Not started — the line is open since 2026-12-05 (`C19`); no log row.

### T16 · The devices' own surfaces

Each device names what its matter is made of, and the shader that draws it, inside the six
families' laws (`C15`, `A24`). It runs after `T9` and before `T10`: the key, the terminator, the
gloss and the rim are the same law everywhere first, and a surface is only worth naming once they
are.

- **T16.1** The shared material grows what a surface needs — a map, alpha, instancing, the shadow
  sample of `T8.2` — so that a fill carrying a texture can come to it. *Comes to:* the flat fills of
  `T9.4` that could not come to the material before and can now.
- **T16.2** Each device's surface: what its matter is, which family row of `frame.md` it amends, and
  the still that reads it. The island and the continent already carry a baked sun, an atlas and a
  water of their own and are read as they stand; the pass lands where a device is a box with a
  colour. *Comes to:* one row per device — its surface, its family row, its still — and no device
  with a surface that is not a row of `frame.md` (`K10`).
- **T16.3** three.js to the full, inside the laws: the core's own tools are taken where they serve a
  family — a physical material's clearcoat, sheen or transmission, an environment for the paired
  light, a multisampled target that resolves its depth — and each one is priced before it is kept
  (`K5`). *Comes to:* the tools taken, each with the family it serves and its cost at delivery
  quality, and the ones not taken naming why.

**Status.** Not started — the line opens with P2 ([`policy.md`](policy.md)); no log row.

### T10 · Line weight

- **T10.1** `line()` draws a line with a width in pixels — a strip, round-capped, a core and a halo
  — in place of the one pixel GL gives, and the width is the line's side (`A20`). *Comes to:* no
  `LineBasicMaterial` left in `film/`, and the widest and the thinnest line in the film named in
  `frame.md`.

**Status.** Not started — the line is open since 2026-12-05 (`C19`); no log row.

### T11 · Glow that lights

- **T11.1** A glow that is added over the picture becomes a light on the surface nearest it, as the
  head's spill already is (`film/systems/materials.js`); nothing brightens without darkening what it
  is near (`A19`). The film's own glow is not a material at all — the head, its rings and its burst
  are drawn in `film/layers/beam.html` over the world — so the pass reaches that layer too (`C12`).
  *Comes to:* the count of additive materials in `film/`, before and after, each one left naming why
  it is not a light, and what the beam layer does with the head's glow.

**Status.** Not started — the line is open since 2026-12-05 (`C19`); no log row.

### T12 · Depth blur

- **T12.1** The gather's taps: enough of them to carry the radius without the shutter's help, and
  the near band bleeds over what is in focus. The radius law stays one (`film/layers/world.html` ·
  `dofAt`); only the gather changes.

**Status.** Not started — the line is open since 2026-12-05 (`C19`); no log row.

### T13 · The deltas

- **T13.1** Each delta recorded in the design, one to a line: closed, or re-recorded as deliberate
  (`K3`). The lens passes raise deltas of their own; they are on this list.

**Status.** Not started — the line is open since 2026-12-05 (`C19`); no log row.

### T14 · Cost

- **T14.1** The whole film costed again at delivery quality, after the passes (`K5`). *Comes to:*
  seconds per frame, by scene, in the log, beside stage 7's number where that stage has one and
  beside the measurement taken when this stage opens until it does (`C16`), and the lens's share of
  the difference named.

**Status.** Not started — the line is open since 2026-12-05 (`C19`); no log row.

### T15 · Hand-off

- **T15.1** The *hands on* rows of [`constraints.md`](constraints.md), each with its row in
  [`rationale.md`](rationale.md); the sheet of T5.1 under `runtime/`, named in the log.

**Status.** Not started — the line is open since 2026-12-05 (`C19`); no log row.
