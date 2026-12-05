# Stage 8 · Constraints

*In force* is what this stage builds under. *Hands on* is what the stages after it build on,
written as the stage closes. A row is a command and a path, with the way it is checked. Why
each row holds is in [`rationale.md`](rationale.md), under the same ID.

A row is changed as [`roadmap.md`](../../roadmap.md) says: corrected here, and recorded in
[`choices.md`](choices.md) as a *change* that names it.

The film's definition — the spine, the target format, and that nothing captured from the
reference ships — is in [`AGENTS.md`](../../../AGENTS.md) and is not repeated here.

## In force while the stage is built

The rows the stages before handed on are cited as `stage0/K2`; the rest are this stage's own.

| ID | Constraint | Check |
|---|---|---|
| stage0/K2 | Every frame is computed from its time alone | The seek test, over the whole film, at the close |
| stage0/K5 | Nothing captured from the reference is used | The grep of the row, run over the whole film |
| stage1/K7 | Every node built is a row of the node table | The table at the close is the table at the open |
| stage1/K8 | Every time a layer reads is the output of the clock | The table at the close is the table at the open |
| stage2/K8 | Until stage 9 the temp track is the only sound | The audio elements of `index.html` are the temp track's, and no others |
| stage1/K10 | The look is `frame.md` | A look changed here is a change to `frame.md`, recorded as one |
| stage2/K6 | The HUD's fields never receive a transform, and the HUD is never smeared, but for the odometer's reels | The search of the tweens, at the close |
| stage6/K11 | The curve is an object of the 3D scene, and no pass moves a point of it | A change that touches its path is a change to that row |
| stage7/K6 | The film reads as one take | The list under `stage7/runtime/` is still empty when the two stages close (`C20`) |
| K1 | No content is added and none is taken away | The node table and the timing table are unchanged by the stage's commits |
| K2 | One thing to a pass: each change belongs to one pass, and changes only what that pass looks at | Each commit's subject names its pass, and its diff is of that pass's subject |
| K3 | Each change answers one of the person's notes or closes one recorded delta | Each commit's body names the note or the delta |
| K4 | Small type reads at its size on its darkest and its brightest ground | `npm run check`'s contrast pass is clean, and a still of the daylight scene is looked at |
| K5 | The whole film is costed at delivery quality before the stage closes | A row in the log: seconds per frame, by scene |
| K7 | This stage is worked on the trunk: no `stage/8` branch and no worktree | `git worktree list` carries no `stage/8`, and no branch `stage/8` exists |
| K8 | The lens passes read the picture against `frame.md`, and no pass adds a look of its own | Each lens commit names the `frame.md` clause it changes, and that change is recorded in `frame.md` |
| K9 | The lit law is one chunk: no device keeps a key, a fill or a tone law of its own, and the film has one sun | The grep of `KEY`, `keyDir` and `uSun` over `film/` reads one chunk of the law, and the island's and the continent's sun is the key that chunk carries |
| K10 | A device's own surface names its family row in `frame.md`; no device adds a family, and a fill that is not matter names why it stays | Each surface `T16` records is a row of `frame.md` · *Materials, six families*, and the count of flat fills left in `film/` is the log's |
| K11 | The lens's laws reach every layer that draws the picture, and no layer keeps a transfer, a falloff or a grain of its own | Each layer in `film/layers/` names the module it calls at its output, and the gate and the HUD name none |

## Hands on

_Drafted with the design; confirmed, corrected or added to as the stage closes._

| ID | Constraint | Check |
|---|---|---|
| K6 | The film is ready to lock: the person's notes answered, each delta closed or recorded as deliberate, and the cost known | Each note and each delta names its commit or its row in `choices.md` |
