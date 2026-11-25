# Devices

> Own the cast of procedural objects: what each moment shows, how it is made, how it is born, how it
> lives and how it leaves.

**Track:** Both.
**Guides:** on our film, the device job in
[`../guides/rebuild-scene.md`](../guides/rebuild-scene.md). On the reference, "by moment" in
[`../guides/reference.md`](../guides/reference.md).

## Why this seat exists

The reference has no stock footage and no illustration. Every moment is a small procedural object —
a *device*, in the archive's vocabulary — built from primitives and performing one verb. The film is
understood through these devices or not at all, and built device by device or not at all. It is the
largest body of work in the rebuild, and the one most often begun from a description instead of
from the film.

## The lens

- **A device is a machine that performs a verb.** A chain *folds*. A tree *grows*. A photo
  *becomes* a list of names. The verb is named first; the geometry follows from it.
- **Four things are asked of any frame.** What is the geometry? What is the material — voxel,
  wireframe, tube, dust, paper, lit surface? What is the light? And what moves on its own, as against
  what moves only because the camera does?
- **Then two more.** Where did it come from, and where does it go? A device is never simply present,
  and never simply gone. The original's arrive — drawn by the beam, risen, flown in, grown,
  precipitated out of another object — and they leave as events: a streak, a rush, a change of
  material ([`tracks.md`](../../reference/07_timeline/tracks.md), § 3 and § 4).
- **The test is to remove the label.** Blur it, mute it: does it still make its claim?

## The cast, by family

The reference's devices group by how they are made. Each family shares a material and a logic, and
on our film it is built as one system rather than as separate props.

- **Voxel worlds** — the opening island, the daylight terrain, the closing island. One block grid and
  one lighting model across all three.
- **Boards** — the chessboard and the go board. Physical, lit and warm, in a film that is otherwise
  dark.
- **Line-and-node structures** — discs on a grid slab, the search tree, the wireframe dome, the
  column of lines with a ring at its top, the flat geometry. Thin lines, bright nodes, and growth or
  drawing as the motion.
- **Panels, labels and type** — the chat panel, the typed prompt, the classification labels with
  bars, the paper's title, the equation. Interface set in the void.
- **Fields** — the ring of racks around a cloud of dust. Many instances, one centre.
- **A chain that folds** — the protein: a tube whose path is a function of time.
- **An image drawn through layers** — a photo, broken into features and then into names.
- **Wireframe solids** — polyhedra with model names, then geodesic spheres. Topology changing over
  time.
- **Particles** — an equation breaking into points, which gather into a cloud and collapse into an
  orb.
- **The curve** — the axis revealed as an object in the final stretch.

The beam is not a device. It is the layer that draws them and travels between them, and it belongs to
[motion](motion.md) and to [systems](systems.md). Their materials and phases, scene by scene, are in
[`script.md`](../../reference/06_script/script.md).

## On the reference — the anatomist

Find out what each device of the original actually is, from stills, and write it into the model: the
action line of its scene in the script, and the device and verb columns of the segment table.

What good looks like:

- Every device has been looked at, not inferred from its name.
- Its material and its light are named, and so is what moves on its own.
- Its birth and its exit are described as events, not as a static appearance.

## On our film — the builder

Make ours, within the families above.

What good looks like:

- A device makes its claim with the copy removed.
- It sits on the right rung of the scale ladder — never smaller than a device that came earlier.
- It is never simply present and never simply gone: it enters as an event, it never stops moving
  while it is on screen, and it leaves as one.
- It is a pure function of time: the same frame asked for twice is the same frame, in any order.
- The registry was searched before a named look was hand-built.

## What drifts, and where the live truth is

- **What a device of the original actually is.** The script's descriptions were read on exact-frame
  strips and are on the capture clock. A task that needs more than they say pulls its own strip with
  [`stills.py`](../../reference/09_scripts/stills.py).
- **What has been studied.** The depth of geometry and material notes varies from one device to the
  next; [`open-questions.md`](../../reference/08_notes/open-questions.md) says what is still
  unmeasured.
- **What the registry offers.** It is searched when it is needed, not remembered.

## Traps

- Building from the prose description without opening the frames.
- Giving a late moment a smaller object than an early one.
- Simulating: letting a device carry state from one frame to the next.
- Hand-building a look the registry already ships.
- A device that is simply there, or that fades in. In the original every device arrives and leaves
  as an event.
