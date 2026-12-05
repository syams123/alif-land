import json,base64,io,re
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from pathlib import Path
p=Path('src/natural-art.json'); data=json.loads(p.read_text())
for k,e in data.items():
 a=np.array(Image.open(io.BytesIO(base64.b64decode(e['image'].split(',')[1]))).convert('L'))
 old=np.zeros(a.shape,np.int32)-1
 for i,s in enumerate(e['shapes']):
  for x,y,w,h in re.findall(r'M(\d+) (\d+)h(\d+)v(\d+)h-\d+Z',s['attrs']['d']):
   x,y,w,h=map(int,(x,y,w,h));old[y:y+h,x:x+w]=i
 ink=a<175
 barrier=nd.binary_closing(ink,iterations=3)|ink
 # Close short diagonal gaps as well, preserving original art.
 barrier|=nd.binary_closing(ink,structure=np.ones((5,5),bool))
 a[barrier&~ink]=35
 labels,n=nd.label(~barrier); sizes=np.bincount(labels.ravel()); exterior=labels[0,0]
 ids=[exterior]+[i for i in sorted(range(1,n+1),key=lambda i:-sizes[i]) if i!=exterior and sizes[i]>=18]
 shapes=[]; migration=[]
 for i in ids:
  mask=labels==i; vals=old[mask];vals=vals[vals>=0];migration.append(int(np.bincount(vals).argmax()) if len(vals) else -99)
  active={};rects=[]
  for y in range(a.shape[0]+1):
   xs=np.where(mask[y])[0] if y<a.shape[0] else []
   runs=set((int(q[0]),int(q[-1])+1) for q in np.split(xs,np.where(np.diff(xs)>1)[0]+1) if len(q))
   for r in list(active):
    if r not in runs:rects.append((*r,active.pop(r),y))
   for r in runs:active.setdefault(r,y)
  shapes.append({'tag':'path','attrs':{'d':''.join(f'M{x} {y}h{x2-x}v{y2-y}h{x-x2}Z' for x,x2,y,y2 in rects)}})
 b=io.BytesIO();Image.fromarray(a).save(b,format='PNG',optimize=True)
 e.update(image='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode(),shapes=shapes,migration=migration)
p.write_text(json.dumps(data,separators=(',',':')))
print('Repaired',len(data),'images;',sum(len(e['shapes']) for e in data.values()),'regions')
