# film/masters/ — the film as rendered

One file per span the film has actually been rendered over. A patch splices a new span into one of
these; nothing else in the tree holds a film you can watch. `tmp/` holds drafts and tests, not
masters.

The mp4s are gitignored — 60 MB each, and they come back from the tree. This page is what Git
keeps: which file, over which frames, off which tree.

| Master | Frames | Time | Rendered | Tree | State |
|---|---|---|---|---|---|
| `acc_s00-s10_looks_1120f_2026-12-01T1303.mp4` | 0–1119 | 37.333 s | 2026-12-01 13:03–13:35 · looks · 1080 × 1920 · 59,395,491 B | `4499c76`, plus the favicon line in the working copy | **current** — the stage4 dash carry and date handoff, the whole span in one encode |
| `acc_s02-s09_looks_1120f_2026-12-01T0446.mp4` | 0–1119 | 37.333 s | 2026-12-01 04:46 · looks · 59,654,221 B | `cb871e5` | superseded by the row above — it predates `71448c1`, so frames 848+ carry the old dash and date |

A frame diff of the two masters: exact at 100, 108, 500 and 1100; mean ≤ 1 at 200, 220, 300, 700,
740, 900 and 1000; 9.79 at 848 — the s09 seam stage4 was about. The change is the seam and the date
handoff, not a different film.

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
