"""Normalize approved public voice files to browser-friendly MP3 on CI."""
import json, pathlib, re, subprocess
folder=pathlib.Path('public/audio/hijaiyah')
manifest=folder/'index.json'
data=json.loads(manifest.read_text())
for k,name in data.items():
    if not k.isdigit() or not 0<=int(k)<29 or not re.fullmatch(r'[\w.-]+',name) or name in ('.','..'):
        raise ValueError('Invalid recording manifest')
    src=folder/name
    if not src.is_file(): raise FileNotFoundError(src)
    if src.suffix.lower()=='.mp3':continue
    dest=src.with_suffix('.mp3')
    subprocess.run(['ffmpeg','-y','-v','error','-i',str(src),'-ac','1','-ar','44100','-b:a','96k',str(dest)],check=True)
    data[k]=dest.name
manifest.write_text(json.dumps(data,indent=2))
