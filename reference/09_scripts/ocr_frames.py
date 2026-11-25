# OCR of the 1 fps frame set: the original strings, kept for the copy only (the `sec` is a
# sequence number, not a second; see the README's clock notes). Run from reference/:
#   python 09_scripts/ocr_frames.py        (needs rapidocr_onnxruntime, which is not installed here)
# Writes 02_ocr/ocr.json; 02_ocr/ocr_text.csv is the same reading flattened to one row per box.
import glob, json, os
from rapidocr_onnxruntime import RapidOCR
ocr = RapidOCR()
out=[]
for p in sorted(glob.glob('01_frames/1fps/*.jpg')):
    res, _ = ocr(p)
    t = int(os.path.basename(p).split('.')[0])
    items=[]
    if res:
        for box, txt, score in res:
            ys=[q[1] for q in box]
            items.append({'t':txt,'y':int(min(ys)),'x':int(min(q[0] for q in box)),'s':round(float(score),2)})
    out.append({'sec':t,'items':items})
json.dump(out, open(os.path.join('02_ocr','ocr.json'),'w',encoding='utf-8'), ensure_ascii=False, indent=1)
# print text in timeline order
for o in out:
    if o['items']:
        print(o['sec'], '|', ' // '.join(f"{i['t']}({i['s']})" for i in sorted(o['items'], key=lambda z:z['y'])))
