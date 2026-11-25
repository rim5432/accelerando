"""Global camera motion, frame to frame: what the whole picture does between two capture frames.

Tracks corners below the HUD (the HUD is screen-space and must not pull the estimate toward
zero) from each frame to the next, and fits one similarity - shift, zoom, roll - to where they
went. One row per capture frame:

  f, t
  dx, dy        where the content at the frame's centre moved, capture pixels per frame
  zoom          scale factor of the fit minus one (positive: the picture grows)
  roll          degrees per frame it turned (positive: clockwise)
  n             corners tracked
  inliers       share of them the fit agrees with; below 0.5 the row is noise (streaks, a fade,
                a scene with nothing to hold on to) and is reported as 0

  python -I camera_motion.py <mp4> <out.csv>
"""
import sys
import cv2
import numpy as np

mp4, out = sys.argv[1], sys.argv[2]

HUD = 215                       # the HUD and the watermark live above this row
FPS = 30.0


def mask_of(h, w):
    m = np.zeros((h, w), np.uint8)
    m[HUD:, :] = 255
    return m


cap = cv2.VideoCapture(mp4)
fps = cap.get(cv2.CAP_PROP_FPS)
ok, bgr = cap.read()
h, w = bgr.shape[:2]
MASK = mask_of(h, w)
centre = np.array([w / 2.0, (h + HUD) / 2.0])     # centre of the world region
prev = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
rows = []
f = 1
while True:
    ok, bgr = cap.read()
    if not ok:
        break
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    p0 = cv2.goodFeaturesToTrack(prev, maxCorners=400, qualityLevel=0.02, minDistance=5, mask=MASK,
                                 blockSize=5)
    dx = dy = zoom = roll = 0.0
    n = agree = 0
    if p0 is not None and len(p0) >= 12:
        p1, st, err = cv2.calcOpticalFlowPyrLK(prev, gray, p0, None, winSize=(21, 21), maxLevel=3,
                                               criteria=(cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 30, 0.01))
        good = (st.ravel() == 1) & (err.ravel() < 40)
        a, b = p0[good], p1[good]
        if len(a) >= 12:
            m, inl = cv2.estimateAffinePartial2D(a, b, method=cv2.RANSAC, ransacReprojThreshold=1.5,
                                                 maxIters=2000, confidence=0.99)
            n = int(len(a))
            agree = float(inl.mean()) if inl is not None else 0.0
            if m is not None and agree >= 0.5:
                s = float(np.hypot(m[0, 0], m[0, 1]))
                th = float(np.arctan2(m[0, 1], m[0, 0]))
                zoom, roll = s - 1.0, np.degrees(th)
                c1 = s * np.array([[np.cos(th), -np.sin(th)], [np.sin(th), np.cos(th)]]) @ centre + m[:, 2]
                dx, dy = c1 - centre
            else:
                agree = 0.0
    rows.append([f, round(f / fps, 4), round(float(dx), 2), round(float(dy), 2), round(float(zoom), 5),
                 round(float(roll), 3), n, round(agree, 2)])
    prev = gray
    f += 1
cap.release()

with open(out, "w", encoding="utf-8", newline="") as fh:
    fh.write("f,t,dx,dy,zoom,roll_deg,n,inliers\n")
    for r in rows:
        fh.write(",".join(str(v) for v in r) + "\n")
print(f"{len(rows)} frame pairs -> {out}")
