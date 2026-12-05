import {useEffect,useRef,useState} from 'react';
import {cloudReady,enterWithGoogle,hasConsent,loginMessage,watchAccount} from './ranking';

export function WelcomeAccount({onPlay}:{onPlay:()=>void}){
 const [mode,setMode]=useState<'login'|'register'|null>(null);
 const [allowed,setAllowed]=useState(hasConsent),[signedIn,setSignedIn]=useState(false);
 const [busy,setBusy]=useState(false),[status,setStatus]=useState('');
 const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>watchAccount(setSignedIn),[]);
 useEffect(()=>{
  const element=dialog.current;
  if(mode&&!element?.open)element?.showModal();
  if(!mode&&element?.open)element.close();
 },[mode]);
 function open(next:'login'|'register'){setStatus('');setMode(next)}
 async function google(){
  if(busy||!allowed)return;
  setBusy(true);setStatus('');
  try{await enterWithGoogle();setMode(null);onPlay()}
  catch(error){setStatus(loginMessage(error))}
  finally{setBusy(false)}
 }
 return <>
  <div className="welcome-actions">{signedIn?<button onClick={onPlay}>▶ Lanjut bermain</button>:<>
   <button onClick={()=>open('login')}>Masuk</button>
   <button className="welcome-alt" onClick={()=>open('register')}>Daftar</button>
   <button className="welcome-guest" onClick={onPlay}>▶ Mulai petualangan sebagai tamu</button>
  </>}</div>
  <dialog className="welcome-dialog" ref={dialog} aria-labelledby="welcome-auth-title" onClose={()=>setMode(null)}>
   <button className="welcome-close" disabled={busy} aria-label="Tutup" onClick={()=>setMode(null)}>×</button>
   <span className="welcome-tag">AKUN ORANG TUA / WALI</span>
   <h2 id="welcome-auth-title">{mode==='register'?'Daftar di Alif Land':'Masuk ke Alif Land'}</h2>
   <p>{mode==='register'?'Gunakan akun Google orang tua. Profil dibuat saat pertama kali masuk.':'Masuk dengan akun Google yang menyimpan progres bermain.'}</p>
   {cloudReady?<><label className="welcome-consent"><input type="checkbox" checked={allowed} onChange={event=>setAllowed(event.target.checked)}/> Saya orang tua/wali dan mengizinkan penyimpanan progres online.</label>
   <button className="welcome-google" disabled={!allowed||busy} onClick={()=>void google()}>{busy?'Menghubungkan…':mode==='register'?'Daftar dengan Google':'Masuk dengan Google'}</button></>:<p>Login online belum tersedia. Kamu tetap bisa bermain sebagai tamu.</p>}
   <p role="status" aria-live="polite">{status}</p>
  </dialog>
 </>
}
