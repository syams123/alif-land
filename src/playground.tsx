import {useState,useEffect,useRef} from 'react';
import './playground.css';
const shuffle=<T,>(a:T[])=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const animals=['🐱','🐶','🐑','🦋','🐢','🐘','🐰','🐠'];
const colors=['#f25b72','#3fa5ee','#f5bf31','#63c76e','#a77aef','#f59049'];
const names=['Sekolah Alif','Taman Balon','Pulau Puzzle','Kebun Angka'];
const icons=['🏫','🎈','🧩','🌳'];
const rand=(n:number)=>Math.floor(Math.random()*n);
type Props={location:number;onBack:()=>void;onWin:()=>void;play:(win?:boolean)=>void};
function Memory({level,finish,play}:{level:number;finish:()=>void;play:Props['play']}){
 const n=[3,4,6][level], [cards]=useState(()=>shuffle([...animals.slice(0,n),...animals.slice(0,n)])),[opened,setOpened]=useState<number[]>([]),[matched,setMatched]=useState<number[]>([]),[moves,setMoves]=useState(0);
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);
 function flip(i:number){if(opened.length===2||opened.includes(i)||matched.includes(i))return;play();if(!opened.length){setOpened([i]);return}const a=opened[0];setOpened([a,i]);setMoves(m=>m+1);if(cards[a]===cards[i]){const next=[...matched,a,i];setMatched(next);setOpened([]);if(next.length===cards.length)finish();else play(true)}else timer.current=setTimeout(()=>setOpened([]),750)}
 return <><p>Temukan pasangan gambar yang sama! Tidak perlu terburu-buru.</p><div className="pg-progress">Pasangan {matched.length/2}/{n} · Percobaan {moves}</div><div className="memory-grid">{cards.map((a,i)=><button key={i} className={matched.includes(i)?'matched':opened.includes(i)?'flipped':''} disabled={matched.includes(i)||opened.length===2} aria-label={opened.includes(i)||matched.includes(i)?a:'Kartu '+(i+1)} onClick={()=>flip(i)}>{opened.includes(i)||matched.includes(i)?a:'❔'}</button>)}</div></>
}
function Balloons({level,finish,play}:{level:number;finish:()=>void;play:Props['play']}){
 const goal=[5,8,10][level], [hit,setHit]=useState(0),[target,setTarget]=useState(()=>rand(colors.length)),[board,setBoard]=useState(()=>shuffle([0,1,2,3,4,5,rand(6),rand(6),rand(6)])),[msg,setMsg]=useState('');
 const labels=['Merah','Biru','Kuning','Hijau','Ungu','Jingga'];
 function pop(i:number){if(board[i]!==target){setMsg('Coba warna yang sama!');play();return}const count=hit+1;setHit(count);setMsg('Pop! Bagus!');if(count===goal){finish();return}play(true);setTarget(rand(6));setBoard(shuffle([0,1,2,3,4,5,rand(6),rand(6),rand(6)]))}
 return <><p>Sentuh balon dengan warna yang diminta.</p><div className="pg-progress">🎈 {hit}/{goal} · Cari <strong style={{color:'#24344a'}}>{labels[target]}</strong> <span className="color-dot" style={{background:colors[target]}}/></div><div className="balloon-grid">{board.map((c,i)=><button key={i} aria-label={'Balon '+labels[c]} onClick={()=>pop(i)} className="balloon" style={{'--balloon':colors[c]} as React.CSSProperties}><span>✦</span></button>)}</div><p role="status">{msg}</p></>
}
const puzzlePics=['world.webp','location-0.webp','location-6.webp'];
function Puzzle({level,finish,play}:{level:number;finish:()=>void;play:Props['play']}){
 const columns=level+2, total=columns*columns, [pic]=useState(()=>puzzlePics[rand(puzzlePics.length)]), [tiles,setTiles]=useState(()=>{const a=shuffle(Array.from({length:total},(_,i)=>i));if(a.every((v,i)=>v===i))[a[0],a[1]]=[a[1],a[0]];return a}),[selected,setSelected]=useState<number|null>(null),[moves,setMoves]=useState(0),[hint,setHint]=useState(false);
 const url=import.meta.env.BASE_URL+'assets/'+pic;
 function swap(i:number){if(selected===null){setSelected(i);play();return}if(selected===i){setSelected(null);return}const a=[...tiles];[a[i],a[selected]]=[a[selected],a[i]];setTiles(a);setSelected(null);setMoves(m=>m+1);play();if(a.every((v,j)=>v===j))finish()}
 return <><p>Sentuh dua keping untuk menukar tempatnya. Susun gambar utuh!</p><div className="pg-progress">Langkah {moves} · {tiles.filter((v,i)=>v===i).length}/{total} tepat</div><button onClick={()=>setHint(!hint)} aria-expanded={hint}>{hint?'Sembunyikan':'Lihat'} contoh</button>{hint&&<img className="puzzle-preview" src={url} alt="Contoh puzzle utuh"/>}<div className="puzzle-grid" style={{gridTemplateColumns:'repeat('+columns+',1fr)'}}>{tiles.map((tile,i)=><button key={i} className={selected===i?'chosen':''} aria-label={'Keping '+(tile+1)+' di posisi '+(i+1)} onClick={()=>swap(i)} style={{backgroundImage:'url('+url+')',backgroundSize:(columns*100)+'% '+(columns*100)+'%',backgroundPosition:(tile%columns)*100/(columns-1)+'% '+Math.floor(tile/columns)*100/(columns-1)+'%'}}><span>{tile+1}</span></button>)}</div></>
}
function Numbers({level,finish,play}:{level:number;finish:()=>void;play:Props['play']}){
 const [round,setRound]=useState(0),[a,setA]=useState(()=>rand(level===0?5:7)+1),[b,setB]=useState(()=>rand(4)+1),[feedback,setFeedback]=useState(''),[correct,setCorrect]=useState(false);
 const value=level===0?a:level===1?a+b:Math.max(a,b)-Math.min(a,b);
 const choices=useRef<number[]>([]);const make=()=>shuffle([value,...shuffle(Array.from({length:12},(_,i)=>i).filter(i=>i!==value)).slice(0,2)]);
 if(!choices.current.length)choices.current=make();
 function next(){if(round===4){finish();return}setRound(round+1);setA(rand(level===0?5:7)+1);setB(rand(4)+1);choices.current=[];setCorrect(false);setFeedback('')}
 return <><div className="pg-progress">Soal {round+1}/5</div><p>{level===0?'Berapa jumlah apel?':level===1?'Berapa jumlah semuanya?':'Berapa sisanya?'}</p><div className="number-art">{level===0?'🍎'.repeat(a):level===1?<><span>{'🍎'.repeat(a)}</span><strong>+</strong><span>{'🍏'.repeat(b)}</span></>:<><span>{Math.max(a,b)}</span><strong>−</strong><span>{Math.min(a,b)}</span></>}</div><div className="pg-options">{choices.current.map(v=><button key={v} disabled={correct} onClick={()=>{if(v===value){setCorrect(true);setFeedback('Masya Allah! Benar!');play(true)}else{setFeedback('Coba lagi, Sahabat!');play()}}}>{v}</button>)}</div><p role="status">{feedback}</p>{correct&&<button onClick={next}>Lanjut →</button>}</>
}
export function Playground({location,onBack,onWin,play}:Props){
 const [level,setLevel]=useState<number|null>(null),[run,setRun]=useState(0),[done,setDone]=useState(false);
 const key='alif-playground-v1';const [medals,setMedals]=useState<string[]>(()=>{try{const a=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(a)?a:[]}catch{return []}});
 function finish(){setDone(true);const id=location+'-'+level;const next=[...new Set([...medals,id])];setMedals(next);try{localStorage.setItem(key,JSON.stringify(next))}catch{}onWin()}
 function start(i:number){setLevel(i);setRun(v=>v+1);setDone(false)}
 const Game=[Memory,Balloons,Puzzle,Numbers][location-2];
 return <section className="pg-shell"><header className="pg-head"><button onClick={()=>level===null?onBack():(setLevel(null),setDone(false))}>↩ {level===null?'Peta':'Level'}</button><div><h1>{icons[location-2]} {names[location-2]}</h1><small>Magic Playground · Mubarak</small></div><strong>🏅 {medals.filter(s=>s.startsWith(location+'-')).length}/3</strong></header>
 {level===null?<div className="pg-menu"><img src={import.meta.env.BASE_URL+'assets/location-'+location+'.webp'} alt="" /><h2>Pilih tantanganmu!</h2><p>{['Cari kartu kembar','Letuskan balon warna','Susun keping gambar','Hitung buah dan angka'][location-2]}</p><div className="pg-levels">{['Mudah','Sedang','Menantang'].map((v,i)=><button key={i} onClick={()=>start(i)}>{['🌱','🌟','🏆'][i]} {v} {medals.includes(location+'-'+i)?'✓':''}</button>)}</div></div>:done?<div className="pg-card pg-win"><div>🏆</div><h2>Masya Allah, hebat!</h2><p>Medali level berhasil dikumpulkan. Yuk, bermain lagi!</p><button onClick={()=>start(level)}>Main lagi</button><button onClick={()=>setLevel(null)}>Pilih level</button><button onClick={onBack}>Kembali ke peta</button></div>:<div className="pg-card"><Game key={run} level={level} finish={finish} play={play}/></div>}
 </section>
}
