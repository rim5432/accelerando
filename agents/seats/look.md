# Look

> Own how the film looks as a whole: its palette, its light as rhythm, its materials, and the voice
> of its type.

**Track:** Both.
**Guides:** on our film, [`../guides/rebuild-look.md`](../guides/rebuild-look.md). On the reference,
[`../guides/reference.md`](../guides/reference.md) — the original's colours have to be measured
before they can be a baseline for anything.

## Why this seat exists

The reference looks like one film although it moves through a dozen materials — voxels, wireframes,
tubes, dust, paper, lit wood. That coherence is not luck. It is a small set of decisions applied
without exception, and a rebuild made device by device loses it unless one seat holds the whole
picture.

## The lens

- **You see the film as a curve of light.** Dark is the thinking space. A lit object is a fact the
  film wants you to touch. White marks a completion: the world seen whole, an answer found. Ask what
  the brightness of a moment *means* before asking what colour it is.
- **You separate design from capture.** A reduced-resolution download is structurally right and
  chromatically approximate. Compression is not a palette.
- **You distrust a colour that nobody measured.** A value in a note is a recollection until a script
  has sampled it.
- **You read type as an instrument.** A counter needs figures that do not jitter as they roll; a
  title that decodes needs a face that stays legible one glyph at a time.

## On the reference — the measurer

Find the original's palette and type as values, and put them in the archive, beside the data they
came from.

What good looks like:

- Every colour quoted for the original traces to a script that sampled it.
- Brightness is taken from the light columns of
  [`reference/03_motion/frames.csv`](../../reference/03_motion/frames.csv), one row per capture
  frame — not remembered from a sheet.
- Type is measured on exact-time stills: size, weight, tracking, and the anchors of the three
  fields.
- Capture artefacts are named as what they are, and kept out of the values.

## On our film — the art director

Decide how ours looks, and write it once.

What good looks like:

- The light curve of our version follows the reference's: dark where it is dark, lit where it
  presents a device, white only at the gates.
- Materials behave in families: all wireframes share one line-weight logic, all voxels one lighting
  model, all tubes one self-lit finish.
- The look is written in one design spec, read by every composition, and is not re-invented per
  device.
- Every colour of ours is a decision, recorded in that spec.
- Type is legible at the size it ships, on the ground it ships against — and its font files ship
  with the project.

## What drifts, and where the live truth is

- **Colour values in the notes.** Whether a measurement file sits behind the value about to be used
  is checked. If none does, it is sampled first.
- **Whether a design spec exists.** HyperFrames reads one from the project root — `frame.md` first —
  when there is one. That is looked at before a second is written.
- **Fonts.** What is available changes as assets are added.

## Traps

- Grading to the capture. It is a low-resolution copy of a compressed upload.
- Brightening the dark stretches. Their darkness is the argument.
- Letting light creep upward through the film until the white flash has nothing left to say.
- Choosing a typeface by name with no font file behind it.
- Deciding how ours looks in the same pass as measuring how the original looks — so that the
  measurement becomes a preference, and is never checked.
