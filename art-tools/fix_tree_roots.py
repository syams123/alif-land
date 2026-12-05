import json,base64,io,re
from pathlib import Path
from PIL import Image,ImageDraw
import numpy as np
from scipy import ndimage as nd
p=Path(__file__).resolve().parents[1]/'src/natural-art.json'; data=json.loads(p.read_text())
for key,points,seed in [('3-3',[(239,295),(246,302),(253,302),(260,295)],(250,270)),('3-4',[(231,296),(238,304),(245,304),(250,296)],(242,270))]:
 e=data[key]; im=Image.open(io.BytesIO(base64.b64decode(e['image'].split(',')[1]))).convert('L'); ImageDraw.Draw(im).line(points,fill=20,width=4,joint='curve'); a=np.array(im); labels,n=nd.label(a>=175); ext=labels[0,0]; x,y=seed; trunk=labels[y,x]; assert trunk not in (0,ext),(key,trunk,ext)
 # Preserve all previous region indices; split only the exterior and append trunk.
 old=e['shapes'][0]['attrs']['d']; mask=np.zeros(a.shape,bool)
 for x,y,w,h in re.findall(r'M(\d+) (\d+)h(\d+)v(\d+)h-\d+Z',old):
  x,y,w,h=map(int,(x,y,w,h));mask[y:y+h,x:x+w]=True
 def shape(m):
  parts=[]
  for y,row in enumerate(m):
   xs=np.flatnonzero(row)
   for q in np.split(xs,np.where(np.diff(xs)>1)[0]+1):
    if len(q):
     x=int(q[0]);w=int(q[-1])-x+1;parts.append(f'M{x} {y}h{w}v1h-{w}Z')
  return {'tag':'path','attrs':{'d':''.join(parts)}}
 e['shapes'][0]=shape(mask&(labels==ext)); e['shapes'].append(shape(labels==trunk)); e['migration'].append(-99)
 b=io.BytesIO();im.save(b,format='PNG',optimize=True);e['image']='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode(); print(key,'trunk pixels',int((labels==trunk).sum()),'exterior',int((labels==ext).sum()))
p.write_text(json.dumps(data,separators=(',',':')))
