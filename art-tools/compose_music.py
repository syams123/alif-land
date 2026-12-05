"""Original 32-bar Alif Land theme. No external recording or samples."""
import numpy as np, wave, subprocess
from pathlib import Path
sr=44100; beat=60/106; length=32*4*beat; mix=np.zeros((round(sr*length),2)); rng=np.random.default_rng(25)
def note(at,n,dur,amp,kind,pan=0):
 t=np.arange(int(sr*dur))/sr; f=440*2**((n-69)/12)
 if kind=='bell':
  env=np.minimum(t/.012,1)*np.exp(-t*5); y=np.sin(2*np.pi*f*t)+.38*np.sin(2*np.pi*f*2.01*t)+.12*np.sin(2*np.pi*f*3.99*t)
 elif kind=='pluck':
  env=np.minimum(t/.008,1)*np.exp(-t*6);y=sum(np.sin(2*np.pi*f*k*t)/k**1.5 for k in range(1,7))
 elif kind=='flute':
  env=np.minimum(t/.07,1)*np.minimum((dur-t)/.12,1);phase=2*np.pi*f*t+.17*np.sin(2*np.pi*5*t);y=np.sin(phase)+.22*np.sin(2*phase)+.07*np.sin(3*phase)
 elif kind=='bass':
  env=np.minimum(t/.03,1)*np.exp(-t*2.5);y=np.sin(2*np.pi*f*t)+.2*np.sin(4*np.pi*f*t)
 else:
  env=np.exp(-t*26)*np.minimum(t/.004,1);y=rng.normal(0,1,len(t));y=np.r_[0,np.diff(y)]*.3
 y=y*env*np.minimum((dur-t)/.02,1)*amp
 idx=(np.arange(len(t))+round(at*beat*sr))%len(mix);mix[idx,0]+=y*np.sqrt((1-pan)/2);mix[idx,1]+=y*np.sqrt((1+pan)/2)
chords=[(48,[60,64,67]),(45,[60,64,69]),(41,[60,65,69]),(43,[59,62,67]),(48,[60,64,67]),(40,[59,64,67]),(41,[60,65,69]),(43,[59,62,67])]
melodies=[
[ [(0,72,1), (1,76,.5),(1.5,79,.5),(2,81,1),(3,79,1)],[(0,76,1.5),(1.5,74,.5),(2,72,1),(3,69,1)],[(0,72,.5),(0.5,74,.5),(1,77,1),(2,76,1),(3,72,1)],[(0,74,1),(1,79,1),(2,77,.5),(2.5,74,.5),(3,71,1)] ],
[[(0,79,.5),(.5,81,.5),(1,84,1),(2,83,.5),(2.5,81,.5),(3,79,1)],[(0,76,1),(1,72,.5),(1.5,76,.5),(2,81,1.5)],[(0,77,1),(1,81,1),(2,79,.5),(2.5,77,.5),(3,76,1)],[(0,74,.5),(.5,76,.5),(1,79,1),(2,74,1),(3,71,1)]],
[[(0,72,2),(2.5,76,.5),(3,79,1)],[(0,81,1),(1,79,1),(2,76,2)],[(0,77,2),(2,72,1),(3,74,1)],[(0,71,1),(1,74,1),(2,79,2)]],
[[(0,84,1),(1,79,.5),(1.5,76,.5),(2,79,1),(3,84,1)],[(0,81,1),(1,76,1),(2,72,.5),(2.5,74,.5),(3,76,1)],[(0,77,.5),(.5,79,.5),(1,81,1),(2,84,1),(3,81,1)],[(0,79,1),(1,74,1),(2,71,1),(3,72,.75)]]]
for b in range(32):
 root,ch=chords[b%8]; at=4*b; section=b//8
 for pos in [0,2]:note(at+pos,root if pos==0 else root+7,.75,.12,'bass',-.08)
 for pos in [.5,1.5,2.5,3.5]:
  for j,n in enumerate(ch):note(at+pos+j*.025,n,.33,.052,'pluck',-.48)
 for pos,n,d in melodies[section][b%4]:
  note(at+pos,n,d*beat*.93,.20,'flute' if section==2 else 'bell',.2)
  if section in (1,3):note(at+pos,n-12,d*beat*.8,.045,'pluck',-.3)
 for pos in [1,3]:note(at+pos,60,.12,.035,'shaker',.45)
 if section!=2:
  for pos in [.5,1.5,2.5,3.5]:note(at+pos,60,.06,.021,'shaker',-.2)
# circular ambience (seamless at loop boundary)
for delay,g in [(0.11,.11),(.23,.07),(.37,.04)]:mix+=np.roll(mix[:,::-1],int(sr*delay),axis=0)*g
mix=np.tanh(mix*1.8);mix*=.85/max(.85,np.max(np.abs(mix)))
path=Path('public/assets/backsound.mp3')
with wave.open('/tmp/alif-theme.wav','wb') as w:w.setparams((2,2,sr,0,'NONE','not compressed'));w.writeframes((mix*32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/alif-theme.wav','-codec:a','libmp3lame','-q:a','4',str(path)],check=True)
print(f'{length:.1f} seconds, {path.stat().st_size} bytes')
