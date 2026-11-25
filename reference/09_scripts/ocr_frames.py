import glob, json
from rapidocr_onnxruntime import RapidOCR
ocr = RapidOCR()
out=[]
for p in sorted(glob.glob('frames/*.jpg')):
    res, _ = ocr(p)
    t = int(p.split('/')[-1].split('.')[0])
    items=[]
    if res:
        for box, txt, score in res:
            ys=[q[1] for q in box]
            items.append({'t':txt,'y':int(min(ys)),'x':int(min(q[0] for q in box)),'s':round(float(score),2)})
    out.append({'sec':t,'items':items})
json.dump(out, open('ocr.json','w'), ensure_ascii=False, indent=1)
# print text in timeline order
for o in out:
    if o['items']:
        print(o['sec'], '|', ' // '.join(f"{i['t']}({i['s']})" for i in sorted(o['items'], key=lambda z:z['y'])))
