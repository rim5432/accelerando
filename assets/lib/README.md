# Vendored libraries

The film and the Stage 0 probes load their two libraries from this folder. No CDN, no bare
specifier: every import and every script tag resolves to a file shipped in this repository, so a
render does not need the network.

## three.js — the 3D layer and the device probe

| File | Version | SHA-256 | Size (bytes) | Fetched |
|---|---|---|---|---|
| `three.module.js` | 0.187.0 (REVISION `187`) | `104f56145899722094556490d787aae0617cc2fc3382f31df02d724ea1aee341` | 658,900 | 2026-11-26 |
| `three.core.js` | 0.187.0 (REVISION `187`) | `613e370f76638fdef83926642bf256dc9615684922de1ce1f63a8583e5d78578` | 1,474,799 | 2026-11-26 |

## GSAP — the frame clock every timeline is built on

| File | Version | SHA-256 | Size (bytes) | Fetched |
|---|---|---|---|---|
| `gsap.min.js` | 3.15.0 | `92bb9a96476f983d212a2bc4f54c889039c1696dd4461d40a736860938570fbb` | 72,927 | 2026-11-26 |

`gsap.min.js` is the UMD build: it defines the `gsap` global and needs no import map. It was taken
from `https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js`, the same build and version the
scaffold loaded over the network; the copy is byte-identical (`sha256` above), and
`stages/stage0/snapshots/copies.py` holds the probes' copies to it.

## Provenance — three

- Package: [`three@0.187.0`](https://www.npmjs.com/package/three/v/0.187.0), npm registry.
- Tarball: `https://registry.npmjs.org/three/-/three-0.187.0.tgz`
- Files copied verbatim from `package/build/three.module.js` and
  `package/build/three.core.js` in that tarball; no edits applied.

## Why two files

Since r17x the module build is split: `three.module.js` re-exports the engine from
`./three.core.js` (its only local import; `three.core.js` has none). Both must be vendored
together, and both are copied byte-identical into every probe folder that loads three, because a
probe's folder is served as its own project root and nothing above it resolves.

## License

- three: MIT, Copyright 2010–2026 Three.js Authors (SPDX-License-Identifier: MIT), as stated in the
  header of each file.
- GSAP: the GreenSock standard "no charge" licence, which is not an OSI licence; it permits use in
  a project like this one, and the file ships unmodified with its header intact. Nothing here
  redistributes GSAP as a library of its own.

