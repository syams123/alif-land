import {useEffect,useState} from 'react';
import {snapshot,score,merge,keys,Progress} from './progress';
import {initializeApp} from 'firebase/app';
import {getAuth,GoogleAuthProvider,signInWithPopup,getRedirectResult,signOut,onAuthStateChanged} from 'firebase/auth';
import {getFirestore,doc,runTransaction,collection,query,orderBy,limit,getDocs,deleteDoc} from 'firebase/firestore';
const config={apiKey:import.meta.env.VITE_FIREBASE_API_KEY,authDomain:import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,projectId:import.meta.env.VITE_FIREBASE_PROJECT_ID,appId:import.meta.env.VITE_FIREBASE_APP_ID};
const ready=Object.values(config).every(Boolean),cloud=ready?initializeApp(config):null;
const auth=cloud?getAuth(cloud):null,db=cloud?getFirestore(cloud):null;
const consent='alif-google-consent-v6',pub='alif-ranking-public-v6',owner='alif-progress-owner-v6';
const alias=(uid:string)=>'Sahabat '+uid.slice(0,6).toUpperCase();
let pending:Promise<Progress|null>|null=null;
function apply(p:Progress){[p.locations,p.letters,p.levels].forEach((v,i)=>localStorage.setItem(keys[i],JSON.stringify(v)));localStorage.setItem('alif-cloud-pictures',JSON.stringify(p.pictures));window.dispatchEvent(new Event('alif-progress-sync'));}
async function syncNow(){if(!auth||!db||localStorage.getItem(consent)!=='yes')return null;await auth.authStateReady();const u=auth.currentUser;if(!u||u.isAnonymous)return null;const previous=localStorage.getItem(owner);if(previous&&previous!==u.uid)throw Error('Perangkat ini terhubung dengan profil lain. Gunakan profil browser terpisah.');const ref=doc(db,'players',u.uid),rank=doc(db,'leaderboard',u.uid),local=snapshot();const visible=localStorage.getItem(pub)==='yes';const p=await runTransaction(db,async tx=>{const old=await tx.get(ref);const combined=old.exists()?merge(local,old.data().progress as Progress):local;tx.set(ref,{progress:combined,score:score(combined),alias:alias(u.uid),public:false});if(visible)tx.set(rank,{alias:alias(u.uid),score:score(combined)});else tx.delete(rank);return combined;});if(auth.currentUser?.uid===u.uid){localStorage.setItem(owner,u.uid);apply(merge(snapshot(),p));}return p;}
function sync(){if(!pending)pending=syncNow().finally(()=>{pending=null});return pending;}
export function autoSync(){void sync().catch(()=>{});}
if(auth){void getRedirectResult(auth).catch(()=>{});onAuthStateChanged(auth,()=>autoSync());window.addEventListener('online',autoSync);window.setInterval(()=>{if(document.visibilityState==='visible')autoSync()},30000);}
export const cloudReady = ready;
export function watchAccount(change:(signedIn:boolean)=>void){
 return auth ? onAuthStateChanged(auth,user=>change(!!user&&!user.isAnonymous)) : undefined;
}
export function hasConsent(){return localStorage.getItem(consent)==='yes'}
export async function enterWithGoogle(){
 if(!auth)throw new Error('Firebase belum dikonfigurasi.');
 const credential=await signInWithPopup(auth,new GoogleAuthProvider());
 const previous=localStorage.getItem(owner);
 if(previous&&previous!==credential.user.uid){
  await signOut(auth);
  throw new Error('Progres perangkat ini terhubung ke akun lain. Gunakan profil browser terpisah.');
 }
 localStorage.setItem(consent,'yes');
 autoSync();
}
export function loginMessage(error:unknown){
 const code=typeof error==='object'&&error!==null&&'code' in error ? String(error.code) : '';
 const messages:Record<string,string>={
  'auth/unauthorized-domain':'Tambahkan syams123.github.io di Firebase Authentication → Settings → Authorized domains.',
  'auth/operation-not-allowed':'Aktifkan Google di Firebase Authentication → Sign-in method.',
  'auth/popup-blocked':'Popup diblokir. Izinkan popup untuk situs ini, lalu coba lagi.',
  'auth/popup-closed-by-user':'Jendela Google ditutup. Klik tombol Google untuk mencoba lagi.',
  'auth/network-request-failed':'Koneksi ke Google terputus. Periksa internet, lalu coba lagi.',
 };
 return messages[code]??(code ? 'Masuk belum berhasil ('+code+').' : error instanceof Error ? error.message : 'Masuk belum berhasil.');
}
export function Ranking({onBack}:{onBack:()=>void}){const [p,setP]=useState(snapshot),[status,setStatus]=useState(''),[rows,setRows]=useState<{alias:string;score:number;mine:boolean}[]>([]),[allowed,setAllowed]=useState(localStorage.getItem(consent)==='yes'),[visible,setVisible]=useState(localStorage.getItem(pub)==='yes'),[uid,setUid]=useState(auth?.currentUser?.isAnonymous?'':auth?.currentUser?.uid||''),[busy,setBusy]=useState(false);
async function refresh(){setP(snapshot());if(!auth||!db||!auth.currentUser||auth.currentUser.isAnonymous)return;setBusy(true);try{const result=await sync();if(!result){setStatus('Izin penyimpanan belum aktif.');return;}setP(snapshot());const list=await getDocs(query(collection(db,'leaderboard'),orderBy('score','desc'),limit(20)));setRows(list.docs.map(d=>({alias:String(d.data().alias),score:Number(d.data().score),mine:d.id===auth.currentUser?.uid})));setStatus('Progres tersinkron. Peringkat 20 teratas.');}catch(e){setStatus(e instanceof Error?e.message:'Sinkronisasi gagal. Progres lokal tetap tersimpan.')}finally{setBusy(false)}}
useEffect(()=>{if(!auth)return;return onAuthStateChanged(auth,u=>{setUid(u&&!u.isAnonymous?u.uid:'');if(u&&!u.isAnonymous)void refresh();else setRows([])})},[]);
async function login(){if(!allowed)return;setBusy(true);try{await enterWithGoogle();await refresh()}catch(error){setStatus(loginMessage(error))}finally{setBusy(false)}}
async function logout(){if(!auth)return;setBusy(true);try{await sync();await signOut(auth);setRows([]);setStatus('Keluar. Progres lokal tetap tersedia untuk profil ini.')}catch{setStatus('Gagal menyimpan. Coba lagi saat online.')}finally{setBusy(false)}}
const points=score(p),level=1+Math.floor(points/25);
return <section className="hij-card cloud-card"><button onClick={onBack}>↩ Peta</button><div className="prestige-heading"><span>ALIF LAND · PERJALANAN BELAJAR</span><h1>🏆 Prestasi Sahabat</h1></div><div className="cloud-profile"><span className="cloud-avatar">🐑</span><div><strong>{uid?alias(uid):'Sahabat Mubarak'}</strong><p>Level {level} · {points} XP</p><progress max={25} value={points%25}/><small>{25-points%25} XP menuju level berikutnya</small></div></div><p>⭐ Lokasi {p.locations.length}/8 · 🔤 Huruf {p.letters.length}/29 · 🎮 Level {p.levels.length}/12 · 🎨 Karya {p.pictures.length}/97</p><div className="cloud-medals">{[[8,p.locations.length,'🌟 Penjelajah'],[29,p.letters.length,'📖 Sahabat Hijaiyah'],[12,p.levels.length,'🧩 Juara Belajar'],[10,p.pictures.length,'🎨 Seniman']].map(([target,n,label])=><span key={String(label)} className={Number(n)>=Number(target)?'earned':''}>{label}</span>)}</div><h2>☁️ Simpan progres</h2>{!ready?<p>Mode lokal. Pengelola belum mengaktifkan Firebase.</p>:<><label><input type="checkbox" checked={allowed} disabled={!!uid||busy} onChange={e=>{setAllowed(e.target.checked);localStorage.setItem(consent,e.target.checked?'yes':'no')}}/> Saya orang tua/wali dan mengizinkan penyimpanan progres online.</label>{uid?<><button disabled={busy} onClick={()=>void logout()}>Keluar akun</button><label><input type="checkbox" checked={visible} disabled={busy} onChange={async e=>{const v=e.target.checked;setVisible(v);localStorage.setItem(pub,v?'yes':'no');await refresh()}}/> Ikut ranking dengan nama samaran</label><button disabled={busy} onClick={()=>void refresh()}>↻ Sinkronkan</button><button disabled={busy} onClick={async()=>{if(!db)return;try{localStorage.setItem(pub,'no');await pending;await deleteDoc(doc(db,'leaderboard',uid));setVisible(false);setRows([]);setStatus('Profil disembunyikan dari ranking.')}catch{setStatus('Gagal menyembunyikan profil. Coba lagi.')}}}>Sembunyikan ranking</button></>:<><button disabled={!allowed||busy} onClick={()=>void login()}>Masuk dengan Google</button></>}</>}<h2>🏅 Ranking keseluruhan</h2>{!rows.length&&<p className="rank-empty">{uid?"Belum ada peringkat untuk ditampilkan.":"Masuk untuk melihat papan peringkat."}</p>}<ol>{rows.map((r,i)=><li key={i}>{r.alias}{r.mine?' (kamu)':''} — {r.score} XP</li>)}</ol><p role="status">{status}</p><small>Nama samaran saja. Karya gambar dan rekaman tetap mengikuti penyimpanan sebelumnya. Gunakan profil browser berbeda untuk pemain berbeda. Skor adalah pencapaian belajar, bukan kompetisi waktu.</small></section>}
