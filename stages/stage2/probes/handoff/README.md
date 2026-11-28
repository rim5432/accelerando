# handoff — sealed

This probe is not a draft, and its `film/` copy is not here: the copy was deleted from Git in
`f7fc6ec` and is recoverable only from history —
`git show f7fc6ec^:stages/stage2/probes/handoff/film/systems/curve.js`, and the same for the other
seven files. No live copy is kept: a second source of `film/` is what the workspace rule forbids.

`index.html` stays as the sealed probe's provenance. The three libraries it loads — `gsap.min.js`,
`three.core.js`, `three.module.js` — are not kept: a page that cannot run does not need them, and
they were 2.0 MB duplicated from the root's `assets/lib`. What the probe read, it read through the
film.
