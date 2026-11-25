import cv2, glob, numpy as np
fs=sorted(glob.glob('frames/*.jpg'))
prev=None
print("sec red_x red_y red_cnt diff grayMean brightTop mid")
for p in fs:
    im=cv2.imread(p); t=int(p.split('/')[-1].split('.')[0])
    b,g,r=im[:,:,0].astype(int),im[:,:,1].astype(int),im[:,:,2].astype(int)
    mask=(r>90)&(r-g>40)&(r-b>40)
    ys,xs=np.nonzero(mask)
    rx = int(xs.mean()) if len(xs)>20 else -1
    ry = int(ys.mean()) if len(ys)>20 else -1
    g2=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY)
    d = float(np.mean(np.abs(g2.astype(int)-prev)))/255 if prev is not None else 0
    prev=g2.astype(int)
    # brightness of the text band: top third vs middle third
    top=g2[:im.shape[0]//3].mean(); mid=g2[im.shape[0]//3:2*im.shape[0]//3].mean()
    print(f"{t:3d} {rx:4d} {ry:4d} {len(xs):6d} {d:.3f} {g2.mean():5.1f} {top:5.1f} {mid:5.1f}")
