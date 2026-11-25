# Match each 1 fps frame to its exact frame in the capture: python frame_timebase.py in.mp4 frames/1fps
# NNN.jpg carries a sequence number, not a second. Prints N -> capture frame -> t, so the `sec`
# columns of the OCR and motion tables can be put on the film's own clock.
import glob, os, sys
import cv2
import numpy as np
mp4, fdir = sys.argv[1], sys.argv[2]
cap = cv2.VideoCapture(mp4); fps = cap.get(cv2.CAP_PROP_FPS)
thumbs=[]
while True:
    ok, f = cap.read()
    if not ok: break
    thumbs.append(cv2.cvtColor(cv2.resize(f,(120,213)), cv2.COLOR_BGR2GRAY).astype(np.int16))
T = np.stack(thumbs); cap.release()
print(f"{len(T)} frames at {fps:g} fps")
print(" N  frame       t   diff")
for p in sorted(glob.glob(os.path.join(fdir,'*.jpg'))):
    N = int(os.path.basename(p).split('.')[0])
    g = cv2.cvtColor(cv2.resize(cv2.imread(p),(120,213)), cv2.COLOR_BGR2GRAY).astype(np.int16)
    d = np.abs(T-g).mean(axis=(1,2)); i = int(d.argmin())
    print(f"{N:3d} {i:6d} {i/fps:7.3f} {d[i]:6.2f}")
