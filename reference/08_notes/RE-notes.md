# ACCELERANDO — the argument and the craft

What the reference film does, and the few decisions that make it work. It is the reading behind the
tables: the scenes are in [`../06_script/script.md`](../06_script/script.md), the tracks side by
side in [`../07_timeline/tracks.md`](../07_timeline/tracks.md), and each track has its own file
under [`../07_timeline/`](../07_timeline/) and this folder.

Source: Bilibili, X-vision, `BV1xSa76yE1C`, 480 × 852, 30 fps, 91.301 s. Method: every frame
measured on the capture clock ([`../03_motion/`](../03_motion/), [`../04_audio/`](../04_audio/)),
then read on exact-frame stills. **Every time in this folder is seconds from the first frame.**

## The film in one page

A vertical film, one take, 91 seconds. A fixed three-line HUD (a date, a title, a subtitle) holds
still while a procedural scene moves under it: one small machine per milestone of AI, standing in
a star field. A thin beam with a glowing red head travels from one to the next. At the end the
camera pulls back and turns, and the beam opens from a line into the steep end of an exponential
curve: the path the film has been riding all along. Then it dives back into its first frame.

Six things carry it:

1. **The date is the clock.** It is an odometer. It *holds* on a date for an event and *walks*
   through a range for a process ([the clock](../07_timeline/axis.md)).
2. **The beam is the pen and the path.** It draws each device into being, and it is what travels
   between scenes, so a change of scene is never a cut.
3. **One device, one verb.** Each scene's object performs one action; the copy only names it.
4. **One frame for every change.** The odometer starts as the old device leaves, the old copy
   clears, the new title decodes half a beat before the arrival, and device, date and subtitle
   land on one pulse of the music ([the node change](../06_script/script.md#the-node-change)).
5. **Two white moments, no others.** One flash, when the generated world is seen whole (63.3 s);
   one white-out, when a cloud of attempts collapses into one answer (73.3 s).
6. **The loop.** The last frame continues into the first.

## Six acts

| Act | Time | Unit of the date | Scenes | What it does |
|---|---|---|---|---|
| Cold open | 0–3.5 | 2026 → 1950 | the world, the rewind | Shows the destination first, then runs back to the origin |
| Years | 3.5–16.4 | a year | Perceptron, Deep Blue, AlexNet, AlphaGo | One small object per milestone, 2–4 s each |
| Months | 16.4–46.7 | a year, then a month | Transformer, GPT-3, ChatGPT, Compute Race, AlphaFold, Reasoning, IMO Gold | Objects become structures; the date starts to walk; scenes stretch to 6 s |
| Days | 46.7–79.0 | a month, then a day | Self-Building, one sentence one world, Navier–Stokes | Wireframes become a world; the flash; the longest scene |
| Credit | 79.0–82.8 | a day | the credit | The film names the tool that wrote it |
| Reveal | 82.8–91.3 | none | the curve, the loop | The beam is the curve; back to the first frame |

Across the acts three things rise together: the length of a scene (2–4 s, then 4–6, then 6–14),
the size of what it shows (a few discs on a slab, then a board, a dome, a column, a ring of racks,
a tree, spheres, a world), and the precision of the date (a year, a month, a day). The calendar
span of a scene shrinks as its screen time grows. That is the *accelerando* of the title.

## How each scene makes its point

The copy never argues. The device performs the verb and the subtitle labels it. The verbs are those
of [`nodes.csv`](../07_timeline/nodes.csv); this table says how each scene reads.

| Scene | Device | Verb | How it reads |
|---|---|---|---|
| Perceptron | a burst of rings, then a grid slab with two clusters of ring nodes | fire | a neural net as something you can see being wired |
| Deep Blue | a chessboard that swings in; a white ring blooms from a piece and spreads | move | the machine takes the board: a win, shown as one move |
| AlexNet | a cat photo, a stack of feature-map cubes above it, then three class labels with bars | classify | seeing is the picture breaking into features, then into names |
| AlphaGo | a Go board; stones appear one by one; a white ring blooms from move 37; the camera dives to the board's surface | play | a game being played, then examined too closely to be comfortable |
| Transformer | the beam traces a dome's outline and the shell weaves itself in | weave | an architecture as something that holds the rest up |
| GPT-3 | a hollow column of fine lines with an open ring at its top; the camera looks into the ring | scale | size as height, while the date walks through the years |
| ChatGPT | a chat panel that tilts into place; a question is typed, a reply is typed | answer | the interface is the event |
| Compute Race | the inside of a ring of racks around a cloud of dust | wire | one machine becomes a field |
| AlphaFold | a zigzag chain is drawn, then folds into a compact knot | fold | sequence becomes structure |
| Reasoning | a tree grows from one bright root; one path stays lit | search | reasoning as a search, with the chosen route shown |
| IMO Gold | the beam draws circles and chords, with letters at the points | prove | the one scene of pure line on black: the maths itself |
| Self-Building | wireframe solids appear, each with a model's name, then geodesic spheres | build | models as characters making models |
| One sentence, one world | a sphere opens and an island precipitates; a sentence is typed; terrain builds in daylight | generate | cause shrunk to one line; the only bright passage |
| Navier–Stokes | an equation is typed, breaks into particles, gathers, collapses into a bright orb; dates count the days | prove | doubt, performed as a countdown: the proof waits for review |
| Credit | the world falls away; the beam and one name | sign | the film's last subject is the tool that made it |

## The craft, in eleven decisions

1. **Device before copy.** Each scene reads with the sound off: the object does the verb. The two
   lines of copy are a name and a claim.
2. **A clock you can read.** Time passing is a number rolling. A date that holds is a moment; a
   date that walks is a trend. No fade or camera move has to carry it.
3. **Continuity by one object.** The beam's line never leaves. Between scenes its head leads and
   the camera rides the line after it; in a scene it points, or draws, or parks. The reveal at the
   end pays for the whole device.
4. **The same frame for every change, on the beat.** The odometer starts as the old device leaves,
   the title decodes half a beat before the arrival, and the new scene lands on an accented pulse
   of the music. The hit at a scene change is the music's own accent: there is no separate effect
   to hear, and no lead or lag a frame can show. The viewer learns the frame once and reads it
   faster each time ([rhythm](../07_timeline/rhythm.md)).
5. **Light as meaning.** History is dark: thin white lines and small lit objects on black. The
   generated world is the only daylight. White marks the two moments where something is completed.
6. **Material as meaning.** Lit solids exist (boards, stones, the folded chain). Wireframes are
   structures (the dome, the self-building solids). Particles are uncertainty or search (the dust
   at the centre of the racks, the cloud the equation breaks into). Flat line on black is
   mathematics. Text inside the world is an artefact: the paper's title, the prompt, the chat, the
   equation.
7. **Time inside a scene.** The verbs take time on screen: stones are played (12.5–13.3), a chain
   folds (30.7–31.2), a question is typed (21.1–23.1), an equation is written (65.0–66.5), a tree
   grows (34.3–40.1). Nothing arrives finished, except what the copy calls a result.
8. **Doubt in three places.** "Can machines think?" is answered with "It depends on how we define
   'think'". The proof is "pending peer review". And the last scene's date runs out day by day
   while models' names climb the beam.
9. **The future given characters.** Invented model names stand in for the future, and the credit
   closes the loop: the film was rendered by code written by the model it just described.
10. **A camera that mostly holds.** The long scenes do not move at all, and inside the others the
    picture scales by at most ×1.4. Real travel is rare: about a dozen moves, mostly vertical
    lifts and drops at 230–900 px/s — and between scenes the camera rides the line, keeping its
    offset to the station. The star dots stay where they are because the sky is at infinity, not
    because the camera stands still; the change is that ride, drawn over with a layer of streaks
    ([camera](camera.md)).
11. **Two anchors.** The HUD never moves, and the beam's head parks on a point of each device. Every
    move in the film is seen against those two fixed things.

Camera, effects and sync each have their own file: [`camera.md`](camera.md),
[`effects.md`](effects.md), [`../07_timeline/rhythm.md`](../07_timeline/rhythm.md). How it was
most plausibly made: [`tech-stack.md`](tech-stack.md).

## Where the original is thin

Read off the capture, not decisions for ours:

- The subtitle is small and dim; on the bright sky of the generated world (58–63 s) and over the
  racks (25–29 s) white text loses most of its contrast.
- From 54.2 to 57.5 s there is no title and no subtitle: only the date walking, the spheres and a
  prompt typed inside the world.
- The 2026 half is the author's own present, dated to within two days of publication, and its model
  names are the period's: the page's neighbours compete by them. What it says of them has not been
  verified from here — a check on the rebuild track found its last scenes unverifiable
  ([`../11_aesthetics/author/context.md`](../11_aesthetics/author/context.md)).

## Rebuild deltas

Ours, not the original's. They are kept here only until our own files exist
([`../agents/README.md`](../../agents/README.md#while-nothing-is-built)).

1. Durations come from the curve slope, never typed. *Checked against the re-cut:* no formula that
   generates the original's durations has been found; what is measured is the odometer's holds and
   walks ([the clock](../07_timeline/axis.md)). Whether ours derives durations stays a decision.
2. Small copy on dark needs more contrast: raise the subtitle to 60 % grey with a 0.02 em outline.
3. The axis-recall segment (6 s) is too thin — add 4–6 device micro-flashes along the curve
   so recall reads as a survey, not an empty shot.
4. Self-Building's two halves (2026.02 and 2026.04) are nearly identical wireframe objects; merge
   them or give the second one a different form.
