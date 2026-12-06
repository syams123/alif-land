import {useEffect,useRef,useState} from 'react';
import type {Progress} from './progress';
import './passport.css';

const badges = [
  ['⭐','Lokasi',8,'Penjelajah',8], ['📖','Huruf',29,'Sahabat Hijaiyah',29],
  ['🧩','Level',12,'Juara Belajar',12], ['🎨','Karya',97,'Seniman',10]
] as const;

export function Passport({p,points,name,profile}:{p:Progress;points:number;name:string;profile:string}){
  const storageKey='alif-portrait-'+profile;
  const [photo,setPhoto]=useState(()=>localStorage.getItem(storageKey)||'');
  const [error,setError]=useState('');
  const input=useRef<HTMLInputElement>(null);
  const request=useRef(0);
  useEffect(()=>()=>{request.current++},[]);
  const counts=[p.locations.length,p.letters.length,p.levels.length,p.pictures.length];
  function reset(){
    request.current++;
    localStorage.removeItem(storageKey);
    setPhoto('');
    setError('');
  }
  async function select(file?:File){
    if(!file)return;
    const id=++request.current;
    const url=URL.createObjectURL(file);
    try{
      if(!file.type.startsWith('image/')||file.size>12*1024*1024)throw Error();
      const image=new Image();
      image.src=url;
      await image.decode();
      const canvas=document.createElement('canvas');
      canvas.width=canvas.height=240;
      const side=Math.min(image.width,image.height);
      const ctx=canvas.getContext('2d');
      if(!ctx)throw Error();
      ctx.drawImage(image,(image.width-side)/2,(image.height-side)/2,side,side,0,0,240,240);
      const portrait=canvas.toDataURL('image/jpeg',0.85);
      if(id!==request.current)return;
      localStorage.setItem(storageKey,portrait);
      setPhoto(portrait);
      setError('');
    }catch{if(id===request.current)setError('Foto belum tersimpan. Coba gambar JPG atau PNG di bawah 12 MB.')}
    finally{URL.revokeObjectURL(url)}
  }
  return <>
    <header className="passport-cover">
      <div className="passport-id">
        <button className="portrait" onClick={()=>input.current?.click()} aria-label="Pilih foto profil">
          {photo?<img src={photo} alt="Foto profil pemain"/>:<span aria-hidden="true">🐑</span>}<b aria-hidden="true">📷</b>
        </button>
        <input ref={input} hidden type="file" accept="image/*" onChange={e=>{void select(e.target.files?.[0]);e.target.value=''}}/>
        <div><small>Paspor petualang</small><h1>Prestasi Sahabat</h1><strong>{name}</strong></div>
      </div>
      <div className="passport-meter"><strong>Level {1+Math.floor(points/25)}</strong><span>{points} XP</span><progress aria-label="Kemajuan level" value={points%25} max={25}/><small>{25-points%25} XP menuju level berikutnya</small></div>
    </header>
    <div className="portrait-note">Ketuk kamera untuk memilih foto. Foto tersimpan di perangkat ini. {photo&&<button onClick={reset}>Hapus foto</button>}</div>
    {error&&<p role="alert">{error}</p>}
    <h2>Jejak petualanganku</h2>
    <div className="journey-grid">{badges.map(([icon,label,max],i)=><div className={'journey-tile tile-'+i} key={label}><span aria-hidden="true">{icon}</span><strong>{label}</strong><b>{counts[i]} <small>/ {max}</small></b></div>)}</div>
    <h2>Koleksi lencana</h2>
    <div className="stamp-grid">{badges.map(([icon,label,,title,target],i)=><div key={title} className={counts[i]>=target?'collected':''}><span aria-hidden="true">{icon}</span><strong>{title}</strong><small>{counts[i]>=target?'Terkumpul':Math.min(counts[i],target)+' / '+target+' '+label.toLowerCase()}</small></div>)}</div>
  </>
}
