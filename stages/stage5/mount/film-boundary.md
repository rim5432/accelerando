# Stage 5 · mount · film write boundary

**Date.** 2026-11-28. Read-only survey of `film/` plus the rule this batch follows while mounting.

## 1. What another stage holds uncommitted in `film/`

`git diff --stat -- film` at the start of the mount batch:

| File | Diff | What it is |
|---|---:|---|
| `film/devices/alphago.js` | 562 | a device rewrite, not this stage's |
| `film/layers/world.html` | 35 | the six-key device mount (`{object, park, play, sharp, flat, soft}`), `flat → rig.deviceFrame`, the `soft` field |
| `film/systems/camera.js` | 108 | `WORLD_AXES`, `deviceFrame`, and the generic `node.camera.path` mechanism (`onPath`, `pathPose`, `keyed`) |
| `film/systems/beam.js` | 21 | beam-layer work, not this stage's |
| `film/layers/beam.html` | 2 | same |
| `film/systems/materials.js` | 12 | same |
| `film/timing.js` | 2 | same |
| `film/audio/` | untracked | workspace of the audio stage |

The two that matter to the mount are `world.html` and `camera.js`: the mount needs their six-key binding and their `pathPose`, and both are **uncommitted**. `world.html`'s own comment names the mechanism `stage3/C22`; `alphago.js`'s rewrite belongs to the act's device work. So these are another stage's finished-but-uncommitted state, not this stage's.

## 2. The rule this batch follows

1. **One writer.** The shared files (`film/timing.js`, `film/layers/world.html`) are edited only by the mount's single writer — never by the per-slot experts, who deliver request blocks under `mount/requests/`.
2. **No foreign line claimed.** When the mount commits, the film hunks are staged hunk-by-hunk so that a commit carries only the lines this stage wrote; every foreign hunk stays unstaged in the working tree. `git show --name-only` per commit is checked against the `C` row that names the files.
3. **No blind reset.** Nothing is stashed, checked out over, or reverted: the foreign state is the integration state and the renders are made from it.
4. **Preserved copy.** The foreign state as found is copied to a patch outside the repo (`film-foreign-hunks.patch`) so that, if the owning stage rewrites those files, the exact state the mount was built on can be told apart.

## 3. The one thing this batch cannot do alone

The mount's `timing.js` camera blocks and `world.html` device rows **depend on `camera.js`'s `pathPose` and `world.html`'s six-key binding**, both of which live only in the working tree. A commit that carried the mount hunks alone would leave `HEAD` referencing a mechanism `HEAD` does not have. So the mount's film hunks are held in the working tree until the owning stage commits its `camera.js` / `world.html` state; then the mount's hunks ride in a commit of their own on top, and `HEAD` stays coherent at every step.

This is the coordination item to settle with the act's session: **either they commit `film/systems/camera.js` + `film/layers/world.html` (+ `beam`, `materials`, `timing`) as their own commit, or they take the mount's hunks into that same commit.** Until then the mount is real in the working tree and in the renders, but not in history.
