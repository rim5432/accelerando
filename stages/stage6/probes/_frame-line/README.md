# Stage 6 · the frame line's readers

Scripts that read the film as it stands and print what a frame holds, for the credit and the
reveal's one camera line (slots 19–20; [`plan.md`](../../design/plan.md) · T3, T4). They are
readers, not compositions: nothing here renders, and the [probe pattern](../PATTERN.md) does not
hold them. Each takes the film's root as a `file:` URL, so it reads the tree it is pointed at —
the stage's worktree while the line is unlanded:

```bash
node stages/stage6/probes/_frame-line/posecheck.mjs file:///D:/myhyperframes/accelerando/stages/stage6/films/wt1 2432 2444 2528
```

| Script | Reads | Prints |
|---|---|---|
| `path.mjs` | the timing table, the camera system, the curve | the designed profile sampled into key poses for the storyboard's camera lines (Frames 19–21); with `--read`, those keys through the rig's interpolator: distance, speed, turn, the head's place, the curve's box |
| `posecheck.mjs` | the rig's own `poseAt` and `moveAt` | the real pose at a frame, and where the head, the first and the last dates and the curve's centre fall on the film |
| `hudcheck.mjs` | `hudAt` | each line's shown glyphs and opacity, the first line's share and the year's |
