# Build a labelled contact sheet from timestamps: python contact_sheet.py in.mp4 0.2 4 7 ...
import subprocess, sys, os
from PIL import Image, ImageDraw
mp4, ts = sys.argv[1], [float(x) for x in sys.argv[2:]]
tiles=[]
for t in ts:
    p=f'/tmp/_cs_{t}.png'
    subprocess.run(['ffmpeg','-v','error','-ss',str(t),'-i',mp4,'-frames:v','1',p,'-y'],check=True)
    im=Image.open(p).convert('RGB'); d=ImageDraw.Draw(im)
    d.rectangle([0,0,64,22],fill=(255,255,0)); d.text((4,6),f"{t}s",fill=(0,0,0)); tiles.append(im)
w,h=tiles[0].size; cols=3; rows=(len(tiles)+cols-1)//cols
sheet=Image.new('RGB',(w*cols,h*rows),(20,20,20))
for i,im in enumerate(tiles): sheet.paste(im,((i%cols)*w,(i//cols)*h))
sheet.save('contact_sheet.jpg',quality=88); print(sheet.size)
