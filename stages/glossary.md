# Glossary

The system's words, in the one sense each is used. Read once; no document redefines them.

| Term | Means |
|---|---|
| stage | One phase of the build, `stages/stage0` … `stage10`, with its own folder and five documents. |
| the stages that are open | Every stage whose `design/plan.md` does not say *Not open*. Nothing outside them is built. |
| task `T<n>` | A group of lines with one object, one probe or one deliverable. |
| line `T<n>.<m>` | One verifiable step of a task; finished when its result is a row in the log. |
| plan | A stage's object, what *done* means, its tasks, and one **Status** line to each. |
| constraint `K<n>` | What holds, with the check that proves it: a command and a path. |
| in force | The constraints a stage builds under: those handed on, cited as `stage0/K3`, and its own. |
| hands on | The constraints a stage leaves for the stages after it. |
| choice `C<n>` | What was decided. Kinds: choice, change, debt, system. |
| change | A decision that moves a constraint, and names the `K` it moves. A row that revises an earlier choice's clause without moving a constraint stays a `choice` and names the row it revises (`revises C<n>`) in its Changes column; the same operation is not a `change` there. |
| debt | Work left undone, with the stage that pays it. A debt row is kept after it is paid: the row then names the paying row, so the record shows when the work closed. |
| payer | The stage that pays a debt. Where no stage is open yet, the payer is named as precisely as the obligation: a person, the next open of a stage's task, or the module's pose function, with its file. |
| system | A change to the record system itself, not to the film. |
| space page | A stage's `design/space.md`: the set, node by node — geometry, extent on screen, depth band, support · ground · void, light, occlusion, entrance and exit, and what the geometry affords. The film-wide set grammar is stage 1's. It decides no move and reads no meaning. |
| camera page | A stage's `design/camera.md`: the camera, node by node — shot size, angle, height, lens, path and states, speed, zoom, roll, focus, blur, anchors, the transition out, and the move the set entails. The film-wide move grammar is stage 1's. It holds no set dimension, and it is written only after the node's evidence row is complete. |
| evidence page | A stage's `design/evidence.md`: the proof of correspondence, one ledger row per node — the original's frames and times, the still, the set observed, the measured camera row, the RE source, our side, the difference, the status. It is the only page that may claim a node corresponds to the original, and it decides nothing. |
| aesthetic page | A stage's `design/aesthetic.md`: the expression reading of what it builds — what space, camera and animation make visible, what they withhold, what the viewer must bring, where they fail, and the borrow/change/refuse line to the reference. It reads no set dimension and no camera magnitude — those belong to the pages above — and it decides nothing. |
| content register | A stage's `content.md`, in its `design/` folder: the register of content state — IDs, owner file, status, source dossier, asset, licence, hash, and the change flow. It points to the owners; the strings stay in the storyboard, the checks in constraints. It decides nothing. |
| authority | What one page owns and what it must not own, as set out in `roadmap.md` · *Who owns what*. A page that starts to carry another's authority is a change to that map, recorded as a `system` row. |
| lane | One measurement run: fixed flags, one render at a time, hardware GPU. |
| mark | The readout a layer prints inside its own frames (t, flags); never a count of draws. |
| receipt | The stills, sheet, hash or render that proves a claim; its path is in the row. |
| package | What the gate's record carries: rendered stretches, a sheet, open debts, questions. |
| gate | The checkpoint at a stage's close: *done means* and its package. The record is the gate; no separate sign-off. |
| probe | A standalone composition under `probes/`, reached by its folder, that prices one capability. |
| seat | A handbook for one area of work, under `agents/seats/`. |
| trace | What a run leaves: artifacts under `runtime/` and the row that names them. |
| the rig | Stage 1's `camera.md` · *The rig, and the camera's own path*: the frame, the station frame and the roll, the pose (fov, distance, angles, frame height, pixels per unit), the dolly law position = target + view/zoom, the aim's held screen offset, the derivatives, the curve's own curvature, the easing and where it breaks, and the parallax. Written once, film-wide; no stage owns it, and every path block is computed under it. |
| path block | A `Camera path curve` section on a reproduction stage's `camera.md`, one per node: the station and its `s`, the four poses, `d(t)` and its derivatives split between the track and the dolly, the curve's curvature, the length, where a derivative breaks and what the screen reads — each figure labelled `measured`, `computed` or `designed`. It is the camera's trajectory in the world; it is not the film's clock (`reference/07_timeline/axis.md`) and not the narrative arc. A designed move the module cannot yet pose is a debt with a payer, and no block may claim a 3-D path for the reference. |
