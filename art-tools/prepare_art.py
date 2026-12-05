from PIL import Image, ImageOps, ImageDraw, ImageFont
import numpy as np
from scipy import ndimage
import json,base64,io,sys
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/'src'/'natural-art.json'
W,H=500,350
def render(img,close_bottom=False,upscale=False):
    img=ImageOps.grayscale(img)
    # normalize and center art on standard canvas
    a=np.asarray(img); mask=a<145
    ys,xs=np.where(mask)
    if len(xs):
      crop=img.crop((max(0,xs.min()-3),max(0,ys.min()-3),min(img.width,xs.max()+4),min(img.height,ys.max()+4)))
    else: crop=img
    if close_bottom:
      arr=np.asarray(crop); yy,xx=np.where(arr<145)
      if len(xx):
        low=yy.max(); sel=yy>=low-max(4,crop.height//25); lo,hi=int(xx[sel].min()),int(xx[sel].max()); draw=ImageDraw.Draw(crop); draw.line((lo,low,hi,low),fill=0,width=3)
        for x in (lo,hi):
          near=yy[abs(xx-x)<=2];
          if len(near):draw.line((x,int(near.max()),x,low),fill=0,width=3)
    if upscale:
      factor=min(440/crop.width,290/crop.height);crop=crop.resize((round(crop.width*factor),round(crop.height*factor)),Image.Resampling.LANCZOS)
    else:crop.thumbnail((470,320),Image.Resampling.LANCZOS)
    paper=Image.new('L',(W,H),255);paper.paste(crop,((W-crop.width)//2,(H-crop.height)//2))
    a=np.asarray(paper)
    ink=a<170
    # close tiny gaps; don't grow outlines much
    barrier=ndimage.binary_closing(ink,iterations=1) | ink
    labels,n=ndimage.label(~barrier)
    sizes=np.bincount(labels.ravel())
    regions=[]
    for idx in sorted(range(1,n+1),key=lambda k:-sizes[k]):
      if sizes[idx]<18:continue
      ys,xs=np.where(labels==idx)
      # compact horizontal run rectangles, merged vertically
      rows={}; active={}; rects=[]
      for y in range(int(ys.min()),int(ys.max())+1):
        x=np.where(labels[y]==idx)[0]
        runs=[]
        if len(x):
          gaps=np.where(np.diff(x)>1)[0]
          for q in np.split(x,gaps+1):runs.append((int(q[0]),int(q[-1])+1))
        for k in list(active):
          if k not in runs:rects.append((*k,active.pop(k),y))
        for k in runs:
          if k not in active:active[k]=y
      for k,y in active.items():rects.append((*k,y,int(ys.max())+1))
      d=''.join(f'M{x} {y}h{x2-x}v{y2-y}h{x-x2}Z' for x,x2,y,y2 in rects)
      regions.append({'tag':'path','attrs':{'d':d}})
    # clean white/black, preserve antialias
    paper=paper.point(lambda v:255 if v>222 else max(0,int((v-25)*255/197)))
    bio=io.BytesIO();paper.save(bio,format='PNG',optimize=True)
    return {'image':'data:image/png;base64,'+base64.b64encode(bio.getvalue()).decode(),'shapes':regions}
def font_image(l):
    img=Image.new('L',(500,350),255);d=ImageDraw.Draw(img)
    f=ImageFont.truetype('/usr/share/fonts/truetype/noto/NotoSansArabic-Bold.ttf',260)
    x0,y0,x1,y1=d.textbbox((0,0),l,font=f,stroke_width=4)
    d.text(((500-(x1-x0))/2-x0,(350-(y1-y0))/2-y0),l,font=f,fill=255,stroke_width=4,stroke_fill=0)
    return img
def main():
    groups=json.loads(Path(sys.argv[1]).read_text()); result={}
    for i,group in enumerate(groups):
      if group is None:continue
      path,cols,rows,count,*rest=group
      img=Image.open(path)
      for j in range(count):
        cell=rest[0][j] if rest else j
        x=cell%cols;y=cell//cols
        xs=[round(a*img.width/cols) for a in range(cols+1)];ys=[round(a*img.height/rows) for a in range(rows+1)]
        if i==0:ys=[0,300,565,850,img.height]
        if i==4:xs=[0,500,990,img.width]
        if i==5:ys=[0,335,676,img.height]
        crop=img.crop((xs[x],ys[y],xs[x+1],ys[y+1]))
        result[f'{i}-{j}']=render(crop,i==4)
    for j,l in enumerate('ابتثجحخدذرزسشصضطظعغفقكلمنهوءي'):result[f'7-{j}']=render(font_image(l),upscale=True)
    OUT.write_text(json.dumps(result,separators=(',',':')))
    print(len(result),'pictures',OUT.stat().st_size,'bytes')
if __name__=='__main__':main()
