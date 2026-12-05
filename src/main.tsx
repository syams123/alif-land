import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';
import {startMusic,setScene} from './audio';
import {MapWorld} from './map';
import './map.css';
import {WelcomeAccount} from './welcome-account';
const asset=(name:string)=>import.meta.env.BASE_URL+'assets/'+name;
const art=asset('splash-clean-v056.webp');
function App(){
 const [progress,setProgress]=useState(0),[screen,setScreen]=useState<'splash'|'home'|'map'>('splash'),[attempt,setAttempt]=useState(0),[error,setError]=useState(false);
 useEffect(()=>{
  let active=true, frame=0, loaded=false, failed=false;
  const started=performance.now();
  const img=new Image();img.src=matchMedia("(orientation: portrait)").matches?asset("splash-portrait.webp"):art;
  img.decode().then(()=>{loaded=true}).catch(()=>{failed=true;if(active)setError(true)});
  const tick=(now:number)=>{
   if(!active||failed)return;
   const elapsed=now-started;
   const value=Math.min(loaded?100:85,Math.floor(elapsed/2400*100));
   setProgress(value);
   if(value===100){setScreen('home');return;}
   frame=requestAnimationFrame(tick);
  };
  frame=requestAnimationFrame(tick);
  return()=>{active=false;cancelAnimationFrame(frame)};
 },[attempt]);
 const replay=()=>{setScene("welcome");setProgress(0);setError(false);setScreen('splash');setAttempt(a=>a+1)};
 if(screen==='map')return <MapWorld onHome={replay}/>;
 return <main className="world" aria-label="Alif Land">
  <div className="stage">
   <picture><source media="(orientation: portrait)" srcSet={asset("splash-portrait.webp")}/><img className="art" src={art} alt="Logo Alif Land bersama Mubarak dan dua sahabat di taman dengan masjid dan pelangi" /></picture>
   <div className="sparkles" aria-hidden="true">{Array.from({length:8},(_,i)=><span key={i} style={{left:[36,43,57,65,29,73,48,61][i]+'%',top:[14,8,16,28,35,20,4,10][i]+'%',animationDelay:i*.34+'s'}}>✦</span>)}</div>
   {screen==='splash'? <section className="loading" aria-label="Memuat petualangan">
    <div className="loading-label">{error?'Aset belum dapat dimuat':'Memuat Petualangan…'}</div>
    {error?<button onClick={replay}>Coba lagi</button>:<div className="track" role="progressbar" aria-label="Pemuatan aset" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><div className="fill" style={{width:progress+'%'}}/><strong>{progress}%</strong></div>}
   </section>:<section className="welcome" aria-label="Halaman utama"><span className="hello">Assalamu’alaikum, Sahabat!</span><h1>Selamat datang di Alif Land!</h1><p>Petualangan bersama Mubarak segera dimulai.</p><WelcomeAccount onPlay={()=>{setScene("world");startMusic();setScreen('map')}}/><small>Sprint 06 · Syams Digital</small></section>}
  </div>
 </main>
}
createRoot(document.getElementById('root')!).render(<App/>);
if(import.meta.env.PROD && 'serviceWorker' in navigator) window.addEventListener('load',()=>navigator.serviceWorker.register(new URL('sw.js',document.baseURI)).catch(console.warn));
