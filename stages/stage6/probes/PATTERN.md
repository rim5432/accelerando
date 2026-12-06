# Stage 6 · the probe pattern

> The rule every probe of this stage follows, frozen before the five slots were split across agents.
> The seed is `stages/stage6/probes/s00`, built first because the opening is the landing
> ([`plan.md`](../design/plan.md) · C2). This page is not a record: the decisions are
> [`choices.md`](../design/choices.md) · C21, C22, C24; the results are [`log.md`](../runtime/log.md).

The person's instruction, quoted as the stage opened: "run as many experts as it takes concurrently on stage 6; focus only on rendering and
tuning the shots stage 6 designed".

## One folder per probe

A probe folder is its own project root: the CLI reads it as a project, and nothing above it resolves
(`stages/stage0/design/choices.md` · C28). So each probe carries what it needs:

```
stages/stage6/probes/<slot>/
  index.html                 the composition — the only entry
  assets/lib/{gsap.min.js,three.module.js,three.core.js}
  film/timing.js             the film's clock and node table
  film/systems/*.js          only the systems this slot reads
  modules/*.js               the probe's own code, and its copies of the shared modules
  stills/*.png               the stills a log row names
  renders/                   (gitignored) where a draft span lands, if it lands here
```

Copies are bytes, never edited:

- **The film's modules** come from the committed blob, not the worktree —
  `cmd /c "git show HEAD:film/systems/void.js > stages\stage6\probes\<slot>\film\systems\void.js"`.
  Piping `git show` through `Set-Content` rewrites the bytes (it lost 148 bytes from `timing.js` on
  the first attempt); the `cmd /c` form is byte-exact.
- **The shared modules** are canonical once and copied byte for byte:
  `stages/stage6/probes/s00/modules/seam.js` (the seam's one pose function, C24) and
  `stages/stage6/probes/s00/modules/rig.js` (the pose-to-camera adapter the film's sky reads).
- `stages/stage6/probes/s00/modules/island.js` is a byte copy of
  `stages/stage5/probes/head/modules/island.js` — the world stage 5 built (`stage5/K10`).

`stages/stage6/snapshots/guard.py` holds every pair to its original by hash; run it before a commit.

## The composition

`index.html` is a plain composition: `data-composition-id="probe-s6-<slot>"`, `data-start="0"`,
`data-width="1080"`, `data-height="1920"`, `data-fps="30"`, `data-duration="<frames>/30"`.

- **Every frame is drawn from its time alone** (`stage0/K2`): one `renderAt(t)` called from the
  `hf-seek` event, and the gsap timeline only declares the duration (one empty tween, `paused`).
  A frame sought alone must equal the same frame after its neighbours.
- **One writer of the camera transform**: `rig.applyPose(camera, poseAt(t))`, and `modules/pose.js`
  is the probe's only pose. No tween touches the camera, the HUD or the sky.
- **Composition time t = 0 is the slot's first film frame**; the film frame is `f0 + round(30 t)`,
  and the readout prints it. The slot's window is read from `film/timing.js`, never retyped.
- **No ink but the slot's own**: the readout is hidden unless the page is opened with `?debug=1`,
  and `window.__probe` carries the measured numbers for a run instead of printing them into the frame.

## The five windows

| Probe | Slot | Film frames | Frames | Duration | Design page |
|---|---|---|---|---|---|
| `s00` | 0 · the opening | f0–63 (`s00` f0–64) | 64 | 2.1333 s | `camera.md` · Slot 0 |
| `s01` | 1 · the rewind | f64–111 (`s01` f64–112) | 48 | 1.6000 s | `camera.md` · Slot 1 |
| `s19` | 19 · the credit | f2432–2527 (`s19` f2432–2528) | 96 | 3.2000 s | `camera.md` · Slot 19 |
| `s20` | 20 · the reveal | f2528–2687 (`s20` f2528–2688) | 160 | 5.3333 s | `camera.md` · Slot 20 |
| `s21` | 21 · the loop | f2688–2738 (`s21` f2688–2739) | 51 | 1.7000 s | `camera.md` · Slot 21 |

## The two shared modules

`modules/seam.js` carries the seam's pose and its velocity — the pose and speed slot 21 lands in and
slot 0 starts from (C24, K2, K3). A side's designed move is an offset on it, and `blendAt` gates that
offset by `bandGate` (zero at the seam, one beyond `BAND` seconds), so the frames inside the band are
poses of the seam function alone:

```js
import { blendAt, rollUp } from "./seam.js";
export function poseAt(t) {
  return blendAt(THREE, u, designedAt(u));
}
```

Slot 0 reads it with `u = t` (its first frame is the seam); slot 21 reads it with
`u = t − 50/30` (its last frame is the seam, f2738). Every other slot poses its own move and does
not copy the module.

`modules/rig.js` builds the probe's one camera from the film's lens and applies a pose to it, and
hands the pose to the film's sky as the projector `drawSky` expects. It also reports `moveAt(t)`,
which `drawSky` reads for how much of its field a frame draws (`share`) — without it the sky throws
and the frame loses its HUD as well.

## The look, per slot

The look is read from [`aesthetic.md`](../design/aesthetic.md) · *Slot N* and from
`frame.md`; the tokens come from `film/systems/tokens.js` and no layer carries a colour of its own.
The set stands from the slot's first frame (`K13`); no move outside the grammar's band, roll only
where [`camera.md`](../../../reference/nodes/stage6/README.md) names it (`K14`, `K15`); no cut at a leave (`K16`).
What is read against the design per slot is [`plan.md`](../design/plan.md) and
[`space.md`](../../../reference/nodes/stage6/README.md) · *Slot N*; the measured row is [`evidence.md`](../../../reference/nodes/stage6/README.md).

## Runs

Set the environment first, in every shell: `. .\tools\env.ps1` (`$env:PY` is the 3.12 interpreter the
snapshot sheet needs). Every CLI run goes through the stage's lane, one render at a time:

```powershell
.\stages\stage6\snapshots\lane.ps1 run -Agent s20 -Purpose "stills, hold" -Command `
  "& `$env:PY stages/stage6/snapshots/snapshot.py --line T4.5 --at 86.3,87.0 --project stages/stage6/probes/s20"
npx --yes hyperframes@0.9.94 render stages/stage6/probes/s20 --start 0 --end 5.3333 --quality draft --output renders/s6-s20-draft.mp4
```

`snapshot.py` tiles the frames into `stages/stage6/runtime/snapshots/<line>.jpg` and prints the row
the log owes; it is reached with `--project`, the probe's own folder. A span lands in `renders/`
(gitignored), named `s6-<slot>-draft.mp4`; a hold still is copied into the probe's `stills/`.

## What a probe does not do

It writes nothing under `film/`, mounts nothing, spends no gate, emits no beam from the film's
system, and builds no terrain. It commits nothing: the stage's records and commits are written once,
after the five windows are in. The debts those things leave are rows of
[`choices.md`](../design/choices.md) · C25–C28.
