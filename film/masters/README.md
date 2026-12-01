# film/masters/ — the film as rendered

One file per span the film has actually been rendered over. A patch splices a new span into one of
these; nothing else in the tree holds a film you can watch. `tmp/` holds drafts and tests, not
masters.

The mp4s are gitignored — 60 MB each, and they come back from the tree. This page is what Git
keeps: which file, over which frames, off which tree.

| Master | Frames | Time | Rendered | Tree | State |
|---|---|---|---|---|---|
| `acc_s02-s09_looks_1120f_2026-12-01T0446.mp4` | 0–1119 | 37.333 s | 2026-12-01 04:46 · looks · 1080 × 1920 · 59,654,221 B | `cb871e5` | **stale** — `71448c1` (10:30) changed the s09 seams; frames 848+ no longer match the tree |

`CURRENT` names the file a patch starts from, so a call never has to type a path:

```
python tools/patch.py check --master latest --from-frame 848 --to-frame 976
```

## A new master

1. Render the span end to end at `looks`; name it `acc_<spans>_looks_<frames>f_<YYYY-MM-DDTHHMM>.mp4`
   — spans first, time second, so a listing reads in film order.
2. Mark the previous row `superseded by <file>`. Rows stay: they are the record of what was
   delivered and when.
3. Point `CURRENT` at the new file. The previous file stays on disk until the new one is accepted.
4. Commit this page and `CURRENT` under `stage0/…`; the mp4 itself is never committed.

A master covers a span, not the whole film. Frames outside its span are not invented by a splice:
a patch is spliced into the master it was cut from, so the two must agree on frame 0.
