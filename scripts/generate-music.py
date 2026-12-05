"""Original procedural fallback music; no external samples. Requires numpy and ffmpeg."""
import numpy as np, subprocess, pathlib
SR=22050
out=pathlib.Path('public/audio/music');out.mkdir(parents=True,exist_ok=True)
chords=[(60,64,67),(57,60,64),(53,57,60),(55,59,62),(60,64,67),(64,67,71),(53,57,60),(55,59,62)]
for idx,name in enumerate(['welcome','world']+['location-'+str(i) for i in range(8)]):
 rng=np.random.default_rng(53+idx);beat=60/[92,106,88,82,108,116,94,104,90,80][idx];n=int(64*beat*SR);mix=np.zeros((n,2),np.float32)
 def note(pos,midi,dur,amp,kind,pan):
  count=int(dur*SR);t=np.arange(count)/SR;f=440*2**((midi-69)/12);ph=2*np.pi*f*t
  if kind==0: y=(np.sin(ph)+.23*np.sin(2*ph)+.08*np.sin(3*ph))*np.exp(-t*5)
  elif kind==1: y=(np.sin(ph)+.35*np.sin(2*ph)+.13*np.sin(3*ph)+.07*np.sin(4*ph))*np.exp(-t*3.2)
  else: y=(np.sin(ph+.12*np.sin(2*np.pi*5*t))+.09*np.sin(2*ph))*np.minimum(1,t/.07)*np.exp(-t*1.4)
  y*=np.minimum(1,t/.012)*np.minimum(1,(dur-t)/.045)*amp
  ix=(int(pos*beat*SR)+np.arange(count))%n
  mix[ix,0]+=y*np.sqrt((1-pan)/2);mix[ix,1]+=y*np.sqrt((1+pan)/2)
 for bar in range(16):
  c=chords[(bar+idx%3)%8];root=c[0]-12
  for b in (0,2):note(bar*4+b,root if b==0 else c[2]-12,beat*1.5,.12,1,-.1)
  for j in range(4):note(bar*4+j+.5,c[(j+idx)%3],beat*.8,.065,1,-.35)
  for j in range(4):
   if rng.random()<.18:continue
   pitch=c[(j+bar+idx)%3]+12
   note(bar*4+j,pitch,beat*(.85 if idx%3!=2 else 1.1),.15,idx%3,.25)
   if idx in (4,5,7) and j%2==0:note(bar*4+j+.5,pitch-5,beat*.4,.065,0,.3)
 mix*=.72/max(.72,float(np.max(np.abs(mix))))
 subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-codec:a','libmp3lame','-b:a','80k',str(out/(name+'.mp3'))],input=mix.astype('<f4').tobytes(),check=True)
