import './sound-panel.css';
import {useState,useEffect,lazy,Suspense} from 'react';
import {Hijaiyah} from './hijaiyah';
import {Playground} from './playground';
import {Studio} from './studio';
import {Ranking,autoSync} from './ranking';
import {musicEnabled,setMusicEnabled,setScene,effect,volume,setVolume} from './audio';
const Coloring=lazy(()=>import('./coloring').then(m=>({default:m.Coloring})));
const locations=[
 ['Istana Hijaiyah','🕌','Kenali huruf hijaiyah','ا','Pilih huruf Alif',['ب','ا','ت'],1],
 ['Rumah Pelangi','🌈','Bermain warna','🎨','Pilih warna merah',['🔵','🟢','🔴'],2],
 ['Akademi Kartu Mubarak','🏫','Cari kartu kembar','📚','Apa yang dipakai untuk membaca?',['📖','⚽','🍎'],0],
 ['Taman Balon','🎈','Tebak balon','🎈🎈🎈','Ada berapa balon?',['2','3','4'],1],
 ['Pulau Puzzle','🧩','Cocokkan bentuk','🔷','Temukan bentuk yang sama',['🔴','🔷','⭐'],1],
 ['Kebun Angka','🌳','Berhitung buah','🍎🍎','Ada berapa apel?',['1','2','3'],1],
 ['Rumah Mubarak','🐑','Kenali hewan','🐑','Siapa sahabat kita?',['🐱','🐑','🐰'],1],
 ['Kampung Saleh','🏡','Belajar kebaikan','🤝','Apa yang baik dilakukan?',['Berbagi','Mengejek','Merebut'],0],
] as const;
const storage='alif-land-progress-v2';
function read(){try{const v=JSON.parse(localStorage.getItem(storage)||'[]');return Array.isArray(v)?v.filter((n:unknown)=>Number.isInteger(n)&&Number(n)>=0&&Number(n)<8):[]}catch{return []}}
export function MapWorld({onHome}:{onHome:()=>void}){
 const [stars,setStars]=useState<number[]>(()=>[...new Set<number>(read())]),[selected,setSelected]=useState<number|null>(null),[feedback,setFeedback]=useState(''),[sound,setSound]=useState(musicEnabled),[panel,setPanel]=useState<null|'studio'|'ranking'>(null),[hint,setHint]=useState(false),[color,setColor]=useState('#ff7194');
 useEffect(()=>{autoSync();const refresh=()=>setStars(read());window.addEventListener("alif-progress-sync",refresh);return()=>window.removeEventListener("alif-progress-sync",refresh)},[selected,panel]);

 useEffect(()=>{setScene(panel?"world":selected===null?"world":"location-"+selected)},[selected,panel]);
 const [,refreshAudio]=useState(0);
 function play(win=false){effect(win?'win':selected===3?'pop':'tap')}
 function open(i:number){play();setFeedback('');setSelected(i)}
 function answer(i:number){if(selected===null)return;if(i!==locations[selected][6]){setFeedback('Coba lagi, kamu pasti bisa!');play();return}setFeedback('Masya Allah! Hebat sekali! ⭐');play(true);if(!stars.includes(selected)){const next=[...stars,selected];setStars(next);try{localStorage.setItem(storage,JSON.stringify(next))}catch{}}}
 function hijWin(){if(!stars.includes(0)){const next=[...stars,0];setStars(next);try{localStorage.setItem(storage,JSON.stringify(next))}catch{}}play(true)}
 if(panel)return <main className="map-shell">{panel==="studio"?<Studio onBack={()=>setPanel(null)}/>:<Ranking onBack={()=>setPanel(null)}/>}</main>;
 if(selected===0)return <main className="map-shell"><Hijaiyah onBack={()=>setSelected(null)} onWin={hijWin} sound={volume("voice")>0}/></main>;
 if(selected===1)return <main className="map-shell"><Suspense fallback={<p>🎨 Membuka Rumah Pelangi…</p>}><Coloring onBack={()=>setSelected(null)} onWin={()=>{if(!stars.includes(1)){const next=[...stars,1];setStars(next);try{localStorage.setItem(storage,JSON.stringify(next))}catch{}}play(true)}}/></Suspense></main>;
 if(selected!==null&&selected>=2&&selected<=5)return <main className="map-shell"><Playground location={selected} onBack={()=>setSelected(null)} play={play} onWin={()=>{if(!stars.includes(selected)){const next=[...stars,selected];setStars(next);try{localStorage.setItem(storage,JSON.stringify(next))}catch{}}play(true)}}/></main>;
 const item=selected===null?null:locations[selected];
 return <main className="map-shell">
 <header className="map-header"><button className="round" onClick={onHome} aria-label="Kembali ke pembuka">⌂</button><div className="map-brand"><strong>Alif Land</strong><small>Dunia petualangan · v0.6.0</small></div><div className="star-count" aria-label={stars.length+' dari 8 bintang'}>⭐ {stars.length}/8</div><details className="sound-dial" onKeyDown={e=>{if(e.key==='Escape'){e.currentTarget.open=false;e.currentTarget.querySelector('summary')?.focus()}}} onBlur={e=>{if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget))e.currentTarget.open=false}}>
<summary aria-label="Pengaturan suara" title="Pengaturan suara"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/>{sound?<path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>:<path d="m16 9 6 6m0-6-6 6"/>}</svg></summary>
<div className="sound-sheet"><div className="sound-title"><h2>Pengaturan suara</h2><button aria-label="Tutup pengaturan suara" onClick={e=>{const panel=e.currentTarget.closest('details');if(panel){panel.open=false;panel.querySelector('summary')?.focus()}}}>×</button></div>
<div className="sound-power"><span>Musik latar</span><button role="switch" aria-label="Musik latar" aria-checked={sound} onClick={()=>{setSound(!sound);setMusicEnabled(!sound)}}><i/></button></div>
{(["music","effects","voice"] as const).map((k,i)=><label key={k}><span>{["Volume musik","Efek permainan","Suara narasi"][i]}</span><output>{Math.round(volume(k)*100)}%</output><input aria-label={["Volume musik","Efek permainan","Suara narasi"][i]} type="range" min="0" max="100" value={Math.round(volume(k)*100)} onChange={e=>{setVolume(k,Number(e.target.value)/100);refreshAudio(n=>n+1)}}/></label>)}</div></details></header>
 <div className="map-tools"><button onClick={()=>setPanel("ranking")}>🏆 Prestasi & Ranking</button><button onClick={()=>setPanel("studio")}>🎙️ Studio Suara</button></div><div className="map-intro"><h1>Jelajahi Alif Land!</h1><p>Pilih tempat ajaib dan kumpulkan bintang.</p></div>
 <section className="map-board" style={{backgroundImage:`url(${import.meta.env.BASE_URL}assets/world.webp)`}} aria-label="Peta dunia interaktif">
 <div className="cloud cloud-one">☁</div><div className="cloud cloud-two">☁</div><div className="map-glint">✦</div>
 {locations.map((l,i)=><button className={'location loc-'+i} key={l[0]} onClick={()=>open(i)}><img className="location-art" src={import.meta.env.BASE_URL+"assets/location-"+i+".webp"} alt="" /><span className="location-icon" aria-hidden="true">{l[1]}</span><span className="location-name">{l[0]}</span><small>{stars.includes(i)?'⭐ Selesai':l[2]}</small></button>)}
 </section>
 <footer className="map-footer"><button className="mascot" onClick={()=>{play();setHint(!hint)}} aria-expanded={hint}><span>🐑</span><div><strong>Mubarak</strong><small>{hint?'Pilih lokasi, jawab dengan tenang, raih bintang!':'Ayo berpetualang, Sahabat!'}</small></div></button><span>Syams Digital · Tanpa iklan</span></footer>
 {item&&<div className="game-overlay" onClick={()=>setSelected(null)}><section className="game-card" role="dialog" aria-modal="true" aria-label={item[0]} onClick={e=>e.stopPropagation()}><button className="close-game" onClick={()=>setSelected(null)} aria-label="Tutup permainan">×</button><div className="game-icon">{item[1]}</div><h2>{item[0]}</h2><p>{item[2]}</p>{selected===1&&<div className="coloring"><svg viewBox="0 0 120 100" aria-label="Bintang untuk diwarnai"><path d="M60 5 74 35 108 40 84 64 90 96 60 80 30 96 36 64 12 40 46 35Z" fill={color} stroke="#684b83" strokeWidth="4"/></svg><div>{['#ff7194','#ffcf45','#63c3ff','#6bdc93','#ba8cff'].map(c=><button key={c} style={{background:c}} aria-label={'Warna '+c} aria-pressed={color===c} onClick={()=>{setColor(c);play()}}/>)}</div></div>}<div className="question-art">{item[3]}</div><h3>{item[4]}</h3><div className="answers">{item[5].map((a,i)=><button key={a} onClick={()=>answer(i)}>{a}</button>)}</div><p className="feedback" aria-live="polite">{feedback}</p><button onClick={()=>setSelected(null)}>↩ Kembali ke peta</button></section></div>}
 </main>
}
