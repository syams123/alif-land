export type Channel='music'|'effects'|'voice';
const defaults={music:.24,effects:.35,voice:1};
let levels={...defaults};try{const saved=JSON.parse(localStorage.getItem('alif-audio-levels')||'{}');for(const k of Object.keys(defaults) as Channel[])if(typeof saved[k]==='number'&&Number.isFinite(saved[k]))levels[k]=Math.max(0,Math.min(1,saved[k]));}catch{}
let enabled=localStorage.getItem('alif-music')!=='off',ducked=false,recording=false,unlocked=false,scene='world';
let ctx:AudioContext|undefined;let current:{audio:HTMLAudioElement,gain:GainNode}|undefined;const retiring=new Set<{audio:HTMLAudioElement,gain:GainNode}>();
function context(){return ctx??=new AudioContext()}
function ramp(g:GainNode,v:number,seconds=.25){const t=context().currentTime;g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(v,t,seconds/4)}
function target(){return enabled&&!recording&&!document.hidden?levels.music*(ducked?.15:1):0}
function refresh(){if(current)ramp(current.gain,target());if(!enabled||recording||ducked)for(const x of retiring)ramp(x.gain,0);}
export function startMusic(){try{unlocked=true;void context().resume().catch(()=>{});if(!current)setScene(scene);else{void current.audio.play().catch(()=>{});refresh()}}catch{}}
export function setScene(next:string){scene=next;if(!unlocked)return;try{const c=context();const url=import.meta.env.BASE_URL+'audio/music/'+next+'.mp3';if(current?.audio.getAttribute('src')===url)return;const a=new Audio();a.src=url;a.loop=true;a.preload='auto';const gain=c.createGain();gain.gain.value=0;c.createMediaElementSource(a).connect(gain).connect(c.destination);const old=current;const fresh={audio:a,gain};current=fresh;if(old){retiring.add(old);ramp(old.gain,0,.8);setTimeout(()=>{old.audio.pause();old.gain.disconnect();retiring.delete(old)},1000)}void a.play().then(()=>{if(current!==fresh){a.pause();return;}ramp(gain,target(),.8)}).catch(()=>{if(current===fresh){current=undefined;gain.disconnect()}})}catch{}}
export function musicEnabled(){return enabled}
export function setMusicEnabled(v:boolean){enabled=v;localStorage.setItem('alif-music',v?'on':'off');if(v)startMusic();refresh()}
export function duckMusic(v:boolean){ducked=v;refresh()}
export function muteForRecording(v:boolean){recording=v;refresh()}
export function volume(k:Channel){return levels[k]}
export function setVolume(k:Channel,v:number){levels[k]=Math.max(0,Math.min(1,v));localStorage.setItem('alif-audio-levels',JSON.stringify(levels));refresh();window.dispatchEvent(new Event('alif-audio-settings'))}
export function connectVoice(a:HTMLAudioElement){try{const c=context();void c.resume().catch(()=>{});const g=c.createGain();g.gain.value=levels.voice;c.createMediaElementSource(a).connect(g).connect(c.destination);return()=>g.disconnect()}catch{a.volume=levels.voice;return()=>{}}}
export function effect(kind:'tap'|'win'|'pop'|'paint'='tap'){if(!levels.effects||document.hidden||recording)return;try{const c=context();void c.resume().catch(()=>{});const notes=kind==='win'?[523,659,784,1047]:kind==='pop'?[720,280]:kind==='paint'?[330,440]:[660];notes.forEach((f,i)=>{const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+i*.085;o.type='sine';o.frequency.setValueAtTime(f,t);if(kind==='pop')o.frequency.exponentialRampToValueAtTime(f/2,t+.09);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.13*levels.effects+.0001,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+.13);o.connect(g).connect(c.destination);o.start(t);o.stop(t+.15)})}catch{}}
document.addEventListener('visibilitychange',()=>{refresh();if(document.hidden)for(const x of retiring)ramp(x.gain,0)});
