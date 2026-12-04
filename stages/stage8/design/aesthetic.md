# Stage 8 · Aesthetic brief — the picture, given the camera that looks at it

> **The one question.** Where is it still weak?

This is the look page of stage 8, beside [`plan.md`](plan.md) (what is built),
[`choices.md`](choices.md) (what was decided), [`rationale.md`](rationale.md) (why) and
[`constraints.md`](constraints.md) (how it is checked). It decides nothing by itself: a decision it
names is a row in [`choices.md`](choices.md); `C9` admits the page, `C10` the floor's clock and the
sample, and `C12`–`C15` its reach, its law, its shadows and the devices' own surfaces. The film's
look is [`frame.md`](../../../frame.md) — its palette, its light model, its six material families,
its type, its gates, its motion look. This page adds no second look; what it reads is the one
thing stage 8 is allowed to change, the lens: what a camera does to what it is given.

**Reached from** [`plan.md`](plan.md) · T5.1–T5.2, T6–T12, T13.1, T14.1, T16. **Decided by**
[`choices.md`](choices.md) · C4, C5, C7, C9, C10, C11, C12–C15. **Bound by** [`constraints.md`](constraints.md) ·
K4, K5, K8, K9–K11. **Answers to** [`rationale.md`](rationale.md) · C4, C9, C10, C11, C12–C15, K8–K11.

## The film as it stands

The film's subject is a diagram; its form is a camera. One take, one palette, six families of
matter, a beam that is the pen and the path. That is its constitution, and the acts built it exactly so. What they did
not build is the thing between the diagram and the eye. Every surface is shaded in the camera's own
frame, so a highlight sits still while the camera moves. Nothing casts a shadow, so nothing stands
on anything. Every line is one pixel wide, because that is what GL gives a line. Every glow is added
over the picture, so a source has no influence on what is near it. Depth is a band, not a falloff.

The picture is correct. It does not read as photographed. That is the weakness the person named on
2026-12-05 (`C7`): far from a filmed one, and some materials thin and plastic. The page's job is to
say what "filmed" means here — not as a style, as a set of properties — and to hold every lens task
to one of them.

## Not motion graphics

The person's word of 2026-12-05 is that this is not motion graphics: it is cinema whose subject
happens to be a diagram. The film is one take, in a camera, with a shutter and a depth; what it
shows is a drawing. That difference is not a grade — it is four facts, and each of them is a fault
the film has now.

A sheet with no side is a decal, and a line with no width is a hair. A surface with no dark side is
a fill — and a gloss that spreads across a face, with a rim that wraps the whole edge, is light from
everywhere and so from nowhere. Light that only adds brightens the frame and darkens nothing near
it; in the world, light and occlusion are one thing. And a frame whose weight is all at the bright
end has no mass to fall against.

Cinema's tells are those same four, taken as properties: a side (`A20`), a dark side (`A8`–`A10`),
paired light (`A19`), and weight at the dark end (`A21`). Motion graphics' cheapest tells are
exactly the film's current ones — the one-pixel line, the flat fill, the additive glow, the
full-edge rim. So the medium's word is not a style applied at the end; it is what `T9`–`T11` are
for.

## The reference, read backwards

The reference is evidence, not a model, and this page does not re-measure it. It is read at
[`reference/08_notes/effects.md`](../../../reference/08_notes/effects.md) and
[`reference/08_notes/RE-notes.md`](../../../reference/08_notes/RE-notes.md), with the camera in
[`reference/08_notes/camera.md`](../../../reference/08_notes/camera.md).

Read backwards, it says something that looks like a contradiction and is not one. The reference has
no film-style post stack at all: no grain, no vignette, no chromatic aberration, no whole-frame
bloom (`effects.md` § 1, *measured*). What it has is a camera that behaves like a camera: a shutter
of about four tenths of a frame (`§ 3`), depth of field that is real and used as the scene-change
accent (`§ 6`), and a picture built element by element rather than graded at the end.

So "filmed" is not a grade laid over the picture. It is what the picture is made of: light that
falls from somewhere, a surface with a dark side, weight in a line, a source that lights what it is
near, distance that separates. The reference earns those properties by drawing them, per element,
with no post. Stage 8 does the same: the lens passes change how each element is made, and the
three post-level laws — response, falloff, grain, fringe — are a floor, not a look. They exist so
the picture stops reading as computed, and they are wrong the moment they read as an effect.

## One response

A photograph has one exposure from edge to edge. Our picture has as many transfers as it has
shaders, and a viewer reads the joins as joins even when no single frame looks wrong. `T6.1` makes
the response one module in `film/systems/` that every layer calls at its own output (`C12`): the
world's resolve, the gather's own transfer, the opening's renderer and the two 2D layers. A
one-instant frame — a hold, the majority of the film — never reached the averaging pass this page
first named, and the opening's own renderer never had a pass at all; a response that covered only
the frames that move would change the picture as the camera moves and leave it as it was when it
stops. A shoulder and a toe are the shape of that response: highlights roll off instead
of clipping, and the darkest ground keeps a step above black. Nothing clips but the gates — the
white and the black are the film's only absolutes (`frame.md` · *The gates*) — and the gate and the
HUD take none of it (`K4`, `K11`).

The falloff (`T6.2`) is the same argument at the frame's edge: a lens darkens its corners by a law,
and the law is one. It is written into `frame.md` · *Motion look* when the pass lands, and it is
taken in every layer that draws the picture, so a corner darkens over the void's sky as much as over
a device. The HUD is never darkened by it: the type sits on the film, not in it (`K4`).

Grain (`T6.3`) is the floor's texture. It is seeded from the frame index, never from chance, so a
frame sought alone equals the frame played in order; it dithers the gradients the encode would
band — the void's sky as much as the world's — and it is read as film only where the encode would
otherwise band. A fringe (`T6.4`) is the
edge's own colour error, and it lives at the edge and nowhere else; no type takes it, because type
with a fringe reads as a mistake, not as a lens.

## The floor's clock

The four laws are not taken at one time. The response and the falloff go
first, because every later pass is judged through them; the grain and the fringe go last, after the
light and the surfaces are final, because both are measured against the picture's final noise floor
and its final contrast. A grain set before the key is a grain that has to be set again after it
(`A18`).

## Light that falls

Every lit solid is shaded in the camera's frame today, so the key is wherever the camera is
([`film/systems/materials.js`](../../../film/systems/materials.js)). That is the single deepest
reason the picture reads as a diagram: a light that follows the eye leaves no trace of a world.
`T8.1` fixes the key in the scene and lets only the fill follow, so a highlight slides when the
camera moves — the cheapest, most legible proof that the camera is in a place. The law becomes one
chunk that every lit shader reads, and the island's and the continent's sun — already fixed in the
world — becomes that key, so the film has one sun (`A23`).

A key that casts (`T8.2`) is the second, and only where a body stands on a floor: one depth pass of
the chunk's own for each family that has a lit solid standing on something, sampled in the chunk
(`C14`). The film has no light object and no shadow map, and the shutter re-poses the scene once an
instant, so the dark side is built where the surface is built. Contact occlusion (`T8.3`) is the third and the cheapest at the
frame's scale: a ground darkens under each body that touches a floor, and a built surface carries
its own cavity where it is built — the continent's openness first. A body with no ground is a
sticker; a body with a shadow and a contact is matter.

## A surface with a dark side

The terminator (`T9.1`) is what "thin" means in the person's note. A lit solid whose shadow side
falls to a low floor has a shape, because the eye reads the fall as a turn. A solid whose faces all
sit within a few tones of one another has no turn, and reads as plastic however correct its colour.

Gloss (`T9.2`) is narrow and broken: a tight lobe whose width a seeded noise varies, on edges and
ridges rather than across a face. The broad lobe is exactly what reads as plastic — a face that
catches one soft highlight everywhere is a toy. The rim (`T9.3`) is one-sided: it belongs to the
side the key is on, not to the whole edge, because a rim that wraps is a paint, not a light.

And a flat fill is a lit solid (`T9.4`): a `MeshBasicMaterial` that stands for matter gives way to
[`film/systems/materials.js`](../../../film/systems/materials.js). The count of flat fills is
taken before and after, and each one that remains names why it is not matter.

## What a device is made of

The person's word of 2026-12-05 (2) is that the devices should carry much more material and shader
detail, and that three.js should be used to the full. That is not the same thing as the laws above.
`T9` is what every lit solid owes — a terminator, a narrow gloss, a one-sided rim, a lit flat fill;
`T16` is what each device is made of inside those laws: what its matter is, and the shader that
draws it. A board that is a board, a stone with a body, a painted rack, a panel that is glass — each
is named by its device, kept by a family row of [`frame.md`](../../../frame.md), and priced before
it is kept (`K5`, `K10`).

The core's own tools are available to it: a physical material's clearcoat, sheen or transmission, an
environment for the paired light, a multisampled target that resolves its depth. None of them is a
second look — each one serves a family row, or it is not taken. The two acts that already carry a
world of their own, the island and the continent, with a baked sun, an atlas and a water, are read as
they stand; the pass lands where a device is a box with a colour.

## A line with weight

`line()` draws one pixel because that is GL's line, not because the film wants a hair. `T10.1`
draws a strip with a core and a halo, round-capped, in pixels; weight then belongs to the line and
not to the device that draws it. The widest and the thinnest line in the film are named in
`frame.md` when the pass lands. Nothing else in the picture changes: a line is weight, not a new
family.

## A glow is a light, and distance is a falloff

A glow added over the picture (`T11.1`) is a sticker: it brightens the frame, not the thing near
it. Writing no depth, it is also exempt from the gather — it floats above the depth of field and
occludes nothing. A glow that lights the surface nearest it is a source — the head's spill already works this
way (`materials.js`), and every additive material left after the pass names why it is not a light.
The same argument in depth (`T12.1`): the near band softens first and the far band never, and the
radius law stays one — only the gather changes, so a skim across a board reads as a skim and not
as a stack of blurs.

## A sample is a projection

The shutter already renders N instants; `T7.1` gives each instant a
sub-pixel offset of the projection, so the N instants become N samples and not N copies. It is not a
longer shutter: the instant does not move, only the pixel grid does, so a hold is not softened to
buy resolution — and a hold earns little from it anyway, because MSAA already covers its edges. The
samples are free only where the picture moves; where it is still, they are paid for and mostly
wasted (`A17`).

## What is withheld

No lens dirt, no bloom, no bokeh balls, no anamorphic streak, no film emulation LUT, no second
palette. The lens is a response, not a grade. The film stays a diagram in space, drawn with a
camera — weight, not realism (`C4`). A device's own surface is not a second look either: it is a
family row of `frame.md`, and a tool taken from three.js serves that row or is not taken. Every law
this page names lands as a change to `frame.md`
(`K8`), and a law that cannot hold at delivery quality is not taken (`K5`, `T14.1`): the cost is
part of the look.

## Where it fails

The failures are known and each has a guard. A response that clips the white gate breaks the film's
only absolute; a falloff strong enough to read darkens the type (`K4`); grain that is not seeded
breaks the seek test (`stage0/K2`); a fringe on type reads as a mistake; gloss that spreads becomes
plastic; shadow maps cost frames at delivery quality (`K5`). The lens is judged on the stills of
`T5.1` and `T6.1`, not on a moving impression, and the deltas it raises are closed at `T13.1`.

## The clauses

An `A` row is one setting in one sentence, each naming the row that decides it. A clause decides
nothing by itself; it is the page's citable form of a decision already recorded, and it carries no
binding number — a dimension, a magnitude, a count or a frame count lives in the `C`/`K` that
decides it or in `frame.md` (`stage1/C89`). This page is the code-facing layer for the lens: a
comment cites `stage8/A<n>`, never the page directly.

| # | Clause | Decided |
|---|---|---|
| A1 | The picture is one photograph, not a stack: one transfer over the whole frame, every layer meeting at it, and no shader keeps a tone curve of its own. | C4, K8 |
| A2 | The response has a shoulder and a toe; nothing clips but the gates. | C4 |
| A3 | The frame's corners fall away by one law, and the HUD is never darkened by it. | C4, K4 |
| A4 | Grain is seeded from the frame index, not from chance; it dithers the gradients the encode would band, and a frame sought alone equals the frame played in order. | C4, stage0/K2 |
| A5 | The fringe lives at the edge and nowhere else; no type takes it. | C4 |
| A6 | The key is the world's and the fill follows the camera, so a highlight slides when the camera moves. | C4 |
| A7 | Every lit solid stands on something: a shadow map to each family that has a solid, and a ground that darkens under each body touching a floor. | C4 |
| A8 | A lit solid has a dark side: its shadow falls to a floor low enough that the body has a terminator. | C4, C7 |
| A9 | Gloss is narrow and broken, on edges and ridges rather than across a face; the broad lobe is what reads as plastic. | C7 |
| A10 | The rim belongs to the side the key is on, not to the whole edge. | C7 |
| A11 | A flat fill is a lit solid: matter is shaded by `materials.js`, never by a basic material. | C7 |
| A12 | Line weight belongs to the line: a strip with a core and a halo, round-capped; no one-pixel GL line survives. | C7 |
| A13 | A glow that lights the surface nearest it is a source; a glow added over the picture is a sticker. | C7 |
| A14 | The near band softens first and the far band never; the radius law stays one and only the gather changes. | C4 |
| A15 | Weight, not realism: no lens dirt, no bloom, no bokeh balls, no film emulation, no second palette; the six families and the one red stand. | C4, K8 |
| A16 | A law that cannot hold at delivery quality is not taken: the cost is part of the look. | K5 |
| A17 | A sample is a projection, never a longer shutter: jitter moves the pixel grid and not the instant, and a hold is not softened to buy resolution. | C10 |
| A18 | The floor is calibrated last and is invisible: the response and the falloff first, the grain and the fringe only after the light and the surfaces are final, and a floor that reads as an effect is a fault. | C10, K8 |
| A19 | Light is paired: what brightens also darkens what it is near, and an additive with no occluder is a screen, not a light. | C11 |
| A20 | A sheet that stands in space shows a side: a plate or a line carries a darker side wall, and a sheet with no side is a decal. | C11 |
| A21 | Weight is carried at the dark end: the frame keeps its large dark grounds and the bright end stays thin, so mass and not brightness carries the picture. | C11 |
| A22 | The lens's laws reach every layer that draws the picture: one response, one falloff and one grain, taken at each layer's own output, and the gate and the HUD stand above them. | C12, K11 |
| A23 | The lit law is one chunk: key, fill, terminator, gloss, rim and spill are read by every lit shader, the key is fixed in the world, and the film has one sun. | C13, K9 |
| A24 | A device may name its own surface inside the six families' laws, and every surface is a row of `frame.md`'s family; nothing a device draws is a second look. | C15, K10 |
| A25 | The dark side is built where the surface is built: occlusion baked where a surface is built, and a cast shadow only where a body stands on a floor, as the chunk's own depth pass. | C14 |

## The plan's tasks, one to a clause

The lens passes and the clauses they answer. `T1`–`T4` (rhythm, the camera, the devices, the copy)
are read against the pages of stages 2–6 and against `frame.md`, and this page governs them not at
all; `T15` is the hand-off.

| Task | What it changes in the picture | Clauses |
|---|---|---|
| T5.1–T5.2 | The film's light curve and six families read as one sheet; the audit names where the look breaks before the lens moves | A6–A11, A15, A21 |
| T6.1–T6.2 | One response and its falloff, at the head of the lens | A1–A3 |
| T6.3–T6.4 | Grain and fringe, calibrated after `T12` | A4–A5, A18 |
| T7.1–T7.2 | The shutter's instants become samples, and the accumulation's fix is chosen and measured | A1, A16, A17 |
| T8.1–T8.3 | The key, its shadows, its occlusion | A6–A7 |
| T9.1–T9.4 | The dark side, the gloss, the rim, the flat fills, the sheet's side | A8–A11, A20, A21 |
| T10.1 | Line weight | A12, A20 |
| T11.1 | A glow that lights | A13, A19 |
| T12.1 | The gather and the near band | A14 |
| T16.1–T16.3 | The shared material grows a map, alpha, instancing and the shadow sample; each device names its own surface inside the laws | A23–A24 |
| T13.1 | The look's deltas, closed or re-recorded | A15 |
| T14.1 | The cost at delivery quality | A16 |

## The look's carriers

| Carrier | What the lens changes in it |
|---|---|
| [`frame.md`](../../../frame.md) · *Light* | The key gains a scene, a shadow and a contact; the fill alone follows the camera |
| [`frame.md`](../../../frame.md) · *Materials, six families* | The dark side, the narrow gloss, the one-sided rim, the line's weight and the lit flat fill |
| [`frame.md`](../../../frame.md) · *Motion look* | The falloff's law and the depth's gather; the shutter's instants become samples |
| `film/systems/post.js` | The one transfer, the grain and the fringe |
| `film/systems/materials.js` | The key, the terminator, the gloss, the rim and the glow that lights |
| The law's one chunk, in `film/systems/` | Key, fill, terminator, gloss, rim and spill, read by every lit shader; the island's and the continent's sun becomes its key |
| `film/systems/depth.js` | The gather's own transfer, and the depth it resolves |
| `film/layers/world.html` | `dofAt` keeps its law; the gather's taps change |
| `film/layers/prologue.html` | The opening's own renderer takes the response, the falloff and the grain at its output |
| `film/layers/beam.html` | The head's glow, its rings and its burst are drawn here over the world: a glow that lights has to reach this layer |
| `film/layers/void.html` | The sky takes the falloff and the grain, so a corner darkens over it too |

The palette, the type, the gates and the film's spine are read here and changed nowhere.
