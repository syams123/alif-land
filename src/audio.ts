let music:HTMLAudioElement|undefined;let enabled=localStorage.getItem('alif-music')!=='off';let ducked=false;
export function startMusic(){if(!music){music=new Audio(import.meta.env.BASE_URL+'assets/backsound.mp3');music.loop=true;music.volume=.25}if(enabled&&!ducked)void music.play().catch(()=>{});}
export function musicEnabled(){return enabled}
export function setMusicEnabled(v:boolean){enabled=v;localStorage.setItem('alif-music',v?'on':'off');if(v)startMusic();else music?.pause()}
export function duckMusic(v:boolean){ducked=v;if(v)music?.pause();else if(music&&enabled)void music.play().catch(()=>{})}
