# The picture AlexNet reads

`alexnet-cat.jpg` is the photograph slot 4's device prints as a grid of dots. It is a real
photograph with a free licence, not a drawing and not a frame of the reference film.

## What it is

- A grey tabby kitten facing the camera, blue-grey eyes, pink nose, on a plain warm ground.
- 680 × 760 px, JPEG, the head and the chest: a crop of the original's centre, resized.

## Where it comes from

- *A seemingly innocent kitten (Pixabay).jpg* — by **ksphotofive** (Pixabay), via Wikimedia
  Commons: <https://commons.wikimedia.org/wiki/File:A_seemingly_innocent_kitten_(Pixabay).jpg>;
  the photographer's page: <https://pixabay.com/photos/kitten-cat-baby-cute-animal-kitty-2482743/>.
- Licence: **CC0 1.0** (public domain dedication), <https://creativecommons.org/publicdomain/zero/1.0/>;
  attribution is not required. It is recorded here so the film can say where its one photograph is from.
- Taken 2017-07-07; fetched 2026-11-27 as the Commons copy at 1920 px wide; the crop is
  x 470–1430, y 0–1070 of that copy.

## How the film reads it

The film does not load the JPEG. `tools/picture.py` prints it once onto the palette:
each cell of a 54 × 60 grid takes the photo's mean colour as the nearest mix of the tokens in
`film/systems/tokens.js`, and a tone from its light, and writes `film/devices/alexnet-picture.js`.
Regenerate it from the repository root after a change to the picture or the palette:

```
python tools/picture.py assets/img/alexnet-cat.jpg film/devices/alexnet-picture.js
```

The echoes above the picture — the copies of the print the device raises through — are the same
grid pooled to fewer cells, in `film/devices/alexnet.js`.
