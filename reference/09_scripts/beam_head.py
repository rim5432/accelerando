"""The beam head's path: where it parks, and the moves between.

Reads the per-frame tables in ../03_motion. Each stretch in which the head is visible (tip_x, tip_y
of frames.csv; below 0 it is absent) is split into parked runs, under PARK pixels a frame, and the
moves between them. A run shorter than MIN_RUN frames whose neighbours share a state is merged into
them.

  python -I beam_head.py <out.csv>

One row per run:
  stretch     the visible stretch it belongs to, counted from 1
  state       P (parked) or M (moving)
  f0, f1, t0, t1, dur   the run, in capture frames and seconds
  x0, y0, x1, y1   the smoothed head at the run's first and last frame, capture pixels
  x, y       its average place (parked runs)
  dist, v, v_peak   distance covered, and the mean and peak speed in px/s (moves)
  offscreen   frames the head is absent after the run's stretch, before the next one
  cam_dx, cam_dy, cam_zoom   the content's mean motion over the run from camera.csv's passing rows
                             (inliers >= 0.5): px/s, and %/s
  cam_n       how many passing rows there are; 0 makes the three columns empty
"""
import csv
import sys
from pathlib import Path

import numpy as np
import pandas as pd

out = sys.argv[1]
MOTION = Path(__file__).resolve().parent.parent / '03_motion'
FPS = 30.0
PARK = 0.8     # px per frame below which the head counts as parked
MIN_RUN = 3    # a shorter run is merged into its neighbours when they agree


def merge(runs):
    """Drop a short run between two of the same state."""
    k = 1
    while k < len(runs) - 1:
        if runs[k][2] - runs[k][1] + 1 < MIN_RUN and runs[k - 1][0] == runs[k + 1][0]:
            runs[k - 1:k + 2] = [(runs[k - 1][0], runs[k - 1][1], runs[k + 1][2])]
            k = max(k - 1, 1)
        else:
            k += 1
    return runs


f = pd.read_csv(MOTION / 'frames.csv')
cam = pd.read_csv(MOTION / 'camera.csv')
m = f.merge(cam[['f', 'dx', 'dy', 'zoom', 'inliers']], on='f', how='left')
m['vis'] = m.tip_x >= 0
stretches, cur = [], None
for fr, vis in zip(m.f.astype(int), m.vis):
    if vis:
        cur = [fr, fr] if cur is None else [cur[0], fr]
    elif cur is not None:
        stretches.append(cur)
        cur = None
if cur is not None:
    stretches.append(cur)

rows = []
for si, (s0, s1) in enumerate(stretches, 1):
    s = m[(m.f >= s0) & (m.f <= s1)].reset_index(drop=True)
    if len(s) < 4:
        continue
    s['sx'] = s.tip_x.rolling(5, center=True, min_periods=1).median()
    s['sy'] = s.tip_y.rolling(5, center=True, min_periods=1).median()
    s['vx'] = (s.sx.shift(-2) - s.sx.shift(2)) / 4.0   # centred over two frames each side
    s['vy'] = (s.sy.shift(-2) - s.sy.shift(2)) / 4.0
    s['vx'] = s.vx.fillna(s.sx.diff().fillna(0))
    s['vy'] = s.vy.fillna(s.sy.diff().fillna(0))
    s['sp'] = np.hypot(s.vx, s.vy)
    state, a, runs = None, 0, []
    for i, st in enumerate(np.where(s.sp < PARK, 'P', 'M')):
        if st != state:
            if state is not None:
                runs.append((state, a, i - 1))
            state, a = st, i
    runs.append((state, a, len(s) - 1))
    later = [g for g in stretches if g[0] > s1]
    off = later[0][0] - s1 - 1 if later else 0
    for st, a, b in merge(runs):
        ss = s.iloc[a:b + 1]
        ok = ss[ss.inliers >= 0.5]
        r = dict(stretch=si, state=st, f0=int(ss.f.iloc[0]), f1=int(ss.f.iloc[-1]),
                 t0=round(ss.f.iloc[0] / FPS, 3), t1=round(ss.f.iloc[-1] / FPS, 3),
                 dur=round((b - a + 1) / FPS, 3),
                 x0=round(float(ss.sx.iloc[0])), y0=round(float(ss.sy.iloc[0])),
                 x1=round(float(ss.sx.iloc[-1])), y1=round(float(ss.sy.iloc[-1])),
                 x='', y='', dist='', v='', v_peak='', offscreen=off,
                 cam_dx='', cam_dy='', cam_zoom='', cam_n=int(len(ok)))
        if st == 'P':
            r['x'], r['y'] = round(float(ss.sx.mean())), round(float(ss.sy.mean()))
        else:
            r['dist'] = round(float(np.hypot(r['x1'] - r['x0'], r['y1'] - r['y0'])))
            r['v'] = round(r['dist'] / max(r['dur'], 1 / FPS))
            r['v_peak'] = round(FPS * float(ss.sp.max()))
        if len(ok) >= 3:
            r['cam_dx'], r['cam_dy'] = round(FPS * float(ok.dx.mean())), round(FPS * float(ok.dy.mean()))
            r['cam_zoom'] = round(100 * FPS * float(ok.zoom.mean()))
        rows.append(r)

with open(out, 'w', newline='') as fh:
    w = csv.DictWriter(fh, fieldnames=list(rows[0]))
    w.writeheader()
    w.writerows(rows)
print(f'head in {int(m.vis.sum())} of {len(m)} frames; {len(stretches)} stretches; '
      f'{sum(r["state"] == "P" for r in rows)} parked runs, {sum(r["state"] == "M" for r in rows)} moves -> {out}')
