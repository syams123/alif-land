import natural from './natural-art.json';
export type Shape={tag:'path'|'rect'|'circle'|'ellipse'|'polygon'|'text';attrs:Record<string,string|number>;label?:string};
export type Picture={name:string;shapes:Shape[];image?:string;migration?:number[]};
const r=(x:number,y:number,w:number,h:number,rx=8):Shape=>({tag:'rect',attrs:{x,y,width:w,height:h,rx}});
const c=(cx:number,cy:number,r:number):Shape=>({tag:'circle',attrs:{cx,cy,r}});
const e=(cx:number,cy:number,rx:number,ry:number):Shape=>({tag:'ellipse',attrs:{cx,cy,rx,ry}});
const p=(d:string):Shape=>({tag:'path',attrs:{d}});
const poly=(points:string):Shape=>({tag:'polygon',attrs:{points}});
const pic=(name:string,...shapes:Shape[]):Picture=>({name,shapes});
const wheel=(x:number,y=235)=>[c(x,y,32),c(x,y,13)];
const cloud=(x:number,y:number)=>p(`M${x} ${y+20} q-20 -20 10 -30 q8 -28 35 -12 q25 -22 40 8 q35 1 20 32 Z`);
const sun=c(410,55,30);
const ground=p('M0 270 Q120 240 250 270 T500 270 L500 350 H0 Z');
const hill=p('M0 245 Q100 80 240 245 Q365 85 500 245 V350 H0 Z');
const tree=(x:number,y:number)=>[r(x-9,y,18,85),e(x,y-10,48,55),c(x-36,y+4,28),c(x+36,y+4,28)];
const house=(x=145,y=145)=>[r(x,y,200,140,2),poly(`${x-20},${y} ${x+100},${y-85} ${x+220},${y}`),r(x+80,y+65,40,75),r(x+20,y+30,45,42),r(x+135,y+30,45,42),c(x+110,y+105,4)];
const face=(x:number,y:number,hair:number)=>[e(x,y,52,62),p(`M${x-52} ${y-5} Q${x-65} ${y-80} ${x} ${y-76} Q${x+62} ${y-80} ${x+52} ${y-5} Q${x} ${y-hair} ${x-52} ${y-5} Z`),c(x-18,y,5),c(x+18,y,5),p(`M${x-17} ${y+ twenty()} Q${x} ${y+40} ${x+17} ${y+20} Z`)];
function twenty(){return 20}
const person=(hair=40,detail=0):Shape[]=>[p('M190 195 Q250 165 310 195 L340 265 L300 280 L285 240 L285 330 H215 V240 L200 280 L160 265 Z'),...face(250,120,hair),...(detail===1?[r(213,103,30,22),r(257,103,30,22),r(243,112,14,5)]:detail===2?[p('M195 77 Q250 28 305 77 L310 170 L280 191 L220 191 L190 170 Z'),e(250,120,46,57),c(232,120,5),c(268,120,5),p('M235 143 Q250 160 265 143 Z')]:detail===3?[p('M220 150 Q250 165 280 150 Q265 198 250 199 Q235 195 220 150 Z')]:[c(250,222,7),c(250,248,7)])];
const car=(roof:string)=>[p('M65 215 L75 177 L160 160 '+roof+' L390 170 Q435 175 440 215 L430 240 H70 Z'),r(82,185,34,20),r(395,185,30,20),...wheel(145),...wheel(355)];
const animal=(ears:Shape[],tail:Shape,extra:Shape[]=[])=>[tail,e(250,212,110,77),e(205,270,35,32),e(295,270,35,32),...ears,e(250,125,85,75),c(220,120,7),c(280,120,7),e(250,145,17,11),p('M225 161 Q250 185 275 161 Z'),...extra];
const flower=(x:number,y:number,n=6)=>[r(x-6,y,12,135),p(`M${x} ${y+75} q-80 -60 -67 -5 q22 32 67 10 Z`),p(`M${x} ${y+95} q80 -60 67 -5 q-22 32 -67 10 Z`),...Array.from({length:n},(_,i)=>{let a=i*2*Math.PI/n;return e(x+Math.cos(a)*44,y+Math.sin(a)*44,26,26)}),c(x,y,28)];
const scene=(...s:Shape[])=>[sun,cloud(55,48),hill,ground,...s];
const pyramid=(x:number,y:number,w:number,h:number)=>[poly(`${x},${y} ${x+w/2},${y-h} ${x+w},${y}`),poly(`${x+w/2},${y-h} ${x+w},${y} ${x+w*.68},${y}`)];
export const categories:{name:string;icon:string;pictures:Picture[]}[]=[
{name:'Kendaraan',icon:'🚗',pictures:[
pic('Sepeda',...wheel(125),...wheel(365),poly('125,235 205,140 300,235 165,235 225,110 365,235'),r(195,120,65,14),p('M300 235 L338 95 H380 V110 H350 L365 235 Z')),
pic('Sepeda motor',...wheel(125),...wheel(365),p('M125 215 L160 160 H300 L345 215 H285 L260 245 H180 Z'),r(180,145,110,22),p('M305 190 L330 110 H375 V125 H342 L365 215 Z'),c(343,145,20)),
pic('Sedan',...car('L205 105 H300 L350 160'),poly('175,160 215,115 250,115 250,160'),poly('260,115 295,115 335,160 260,160')),
pic('Mobil SUV',...car('L190 85 H340 L390 160'),r(180,100,80,60),r(270,100,65,60)),
pic('Truk',r(45,90,250,145),p('M295 125 H365 L440 185 V235 H295 Z'),poly('310,140 355,140 400,180 310,180'),...wheel(125),...wheel(365)),
pic('Bus',r(45,85,410,150,25),...Array.from({length:5},(_,i)=>r(65+i*76,105,55,65)),r(360,180,65,55),...wheel(125),...wheel(365)),
pic('Ambulans',r(55,110,380,125,30),r(300,125,100,55),r(220,75,65,35),poly('165,145 185,145 185,165 205,165 205,185 185,185 185,205 165,205 165,185 145,185 145,165 165,165'),...wheel(125),...wheel(365)),
pic('Mobil pemadam',r(45,125,265,110),r(310,150,125,85),r(325,160,75,35),r(65,80,270,24),...Array.from({length:7},(_,i)=>r(70+i*38,80,12,24)),...wheel(125),...wheel(365)),
pic('Kereta api',r(55,140,260,95),r(310,85,110,150),r(325,105,78,55),r(100,85,45,55),r(55,65,105,25),...wheel(100),...wheel(240),...wheel(365)),
pic('Pesawat',p('M45 180 Q120 150 220 150 L320 60 H360 L310 150 H420 Q480 175 420 205 H310 L360 290 H320 L220 205 H90 Z'),...Array.from({length:5},(_,i)=>c(120+i*53,178,10)),poly('90,150 50,90 95,90 145,150')),
pic('Kapal layar',p('M65 245 H440 L390 305 H120 Z'),r(245,55,12,190),poly('245,65 245,225 80,225'),poly('260,100 260,225 400,225'),p('M0 320 Q50 300 100 320 T200 320 T300 320 T400 320 T500 320 V350 H0 Z')),
pic('Helikopter',e(235,190,135,75),e(275,182,62,45),poly('110,190 30,135 30,165 125,220'),r(230,75,12,45),r(100,65,270,14),r(150,280,190,15),r(175,245,12,35),r(300,245,12,35)),
pic('Traktor',r(150,140,225,90),r(155,75,125,80),r(170,90,95,45),r(335,90,15,50),c(155,235,65),c(155,235,28),c(365,245,40),c(365,245,16)),
]},
{name:'Hewan',icon:'🐑',pictures:[
pic('Kucing',...animal([poly('175,95 155,25 225,65'),poly('325,95 345,25 275,65')],p('M340 235 Q450 220 415 110 Q395 100 390 135 Q425 195 340 205 Z'))),
pic('Kelinci',...animal([e(215,50,25,66),e(285,50,25,66)],c(365,220,30))),
pic('Anjing',...animal([e(165,125,36,74),e(335,125,36,74)],p('M340 220 Q430 150 440 180 Q400 240 340 245 Z'))),
pic('Domba Mubarak',...animal([e(155,115,40,22),e(345,115,40,22)],c(355,205,25),[c(215,67,29),c(250,58,31),c(285,67,29)])),
pic('Sapi',...animal([poly('175,85 150,35 205,60'),poly('325,85 350,35 295,60'),e(155,100,35,20),e(345,100,35,20)],p('M350 220 Q430 180 420 260 L400 275 L395 250 Q390 220 350 240 Z'),[e(250,148,55,30),c(230,148,8),c(270,148,8),e(185,220,27,35),e(300,250,27,22)])),
pic('Gajah',e(235,205,120,80),r(150,245,42,70),r(270,245,42,70),e(300,130,85,75),e(235,130,55,65),p('M340 140 Q405 170 390 240 Q375 270 350 245 L360 220 Q375 190 330 180 Z'),c(325,120,7)),
pic('Jerapah',e(210,230,100,55),r(140,250,24,80),r(230,250,24,80),p('M260 220 L285 65 L330 65 L310 235 Z'),e(325,65,58,35),r(288,15,12,30),r(323,15,12,30),c(343,58,6),c(190,220,20),c(250,245,18),c(295,135,13)),
pic('Ikan',e(225,175,130,80),poly('345,175 445,90 445,260'),poly('175,100 250,35 280,100'),poly('180,250 250,310 280,245'),c(150,155,12),p('M200 105 Q260 175 200 245 Q300 175 200 105 Z')),
pic('Kupu-kupu',e(155,110,100,85),e(345,110,100,85),e(165,245,90,75),e(335,245,90,75),e(250,180,23,110),c(250,65,25),c(125,100,30),c(375,100,30),c(155,245,25),c(345,245,25)),
pic('Burung',e(250,210,110,80),c(170,115,65),poly('110,115 50,145 115,155'),poly('340,205 445,125 410,255'),e(270,205,70,45),c(155,105,8),r(215,275,12,45),r(265,275,12,45)),
pic('Kura-kura',e(250,220,130,90),c(390,210,40),e(160,285,40,25),e(335,285,40,25),poly('120,220 65,195 80,245'),poly('250,145 305,190 285,250 215,250 195,190'),c(400,200,5)),
]},
{name:'Bangunan',icon:'🏡',pictures:[
pic('Rumah',...house()),pic('Masjid',r(120,150,260,165),p('M125 150 Q135 110 195 80 Q250 45 250 25 Q250 45 305 80 Q365 110 375 150 Z'),r(50,100,45,215),poly('42,100 72,45 103,100'),r(405,100,45,215),poly('397,100 427,45 458,100'),p('M215 315 V245 Q250 190 285 245 V315 Z'),r(140,185,45,55),r(315,185,45,55)),
pic('Sekolah',r(70,125,360,190),poly('55,125 250,45 445,125'),r(215,220,70,95),...Array.from({length:4},(_,i)=>r(90+i*85,150,55,48)),c(250,105,18)),
pic('Rumah sakit',r(95,80,310,235),r(215,245,70,70),...Array.from({length:6},(_,i)=>r(115+(i%3)*100,140+Math.floor(i/3)*55,60,40)),poly('235,95 265,95 265,110 280,110 280,125 265,125 265,140 235,140 235,125 220,125 220,110 235,110')),
pic('Toko',r(95,125,310,185),r(205,205,65,105),r(115,205,70,65),r(290,205,95,65),...Array.from({length:6},(_,i)=>p(`M${80+i*57} 110 h57 l8 55 q-33 30 -65 0 Z`))),
pic('Perpustakaan',r(70,125,360,185),poly('50,125 250,45 450,125'),...Array.from({length:5},(_,i)=>r(90+i*77,145,22,165)),r(220,230,60,80),r(45,310,410,20)),
pic('Istana',r(100,145,300,175),r(65,85,85,235),r(350,85,85,235),poly('55,85 108,25 160,85'),poly('340,85 393,25 445,85'),p('M205 320 V245 Q250 180 295 245 V320 Z'),r(170,170,40,50),r(290,170,40,50)),
pic('Mercusuar',poly('185,315 215,105 285,105 315,315'),r(200,65,100,45),poly('185,65 250,15 315,65'),r(225,250,50,65),r(210,150,80,35),r(200,210,100,30)),
]},
{name:'Tanaman',icon:'🌻',pictures:[
pic('Bunga matahari',...flower(250,125,10)),pic('Bunga daisy',...flower(250,125,6)),pic('Tulip',r(243,145,14,170),p('M250 250 Q150 150 135 210 Q170 275 250 265 Z'),p('M250 275 Q350 175 365 235 Q330 295 250 290 Z'),p('M155 85 L205 115 L250 55 L295 115 L345 85 Q350 200 250 200 Q150 200 155 85 Z')),
pic('Pohon apel',...tree(250,165),...[[210,120],[290,150],[245,90],[250,180]].map(([x,y])=>c(x,y,19))),
pic('Pohon mangga',...tree(250,165),...[[200,140],[285,120],[250,185]].map(([x,y])=>e(x,y,17,28))),
pic('Kelapa',p('M225 320 Q270 190 240 115 H265 Q310 190 270 320 Z'),...Array.from({length:6},(_,i)=>p(`M250 115 Q${250+Math.cos(i*Math.PI/3)*130} ${115+Math.sin(i*Math.PI/3)*100-45} ${250+Math.cos(i*Math.PI/3)*175} ${115+Math.sin(i*Math.PI/3)*100} Q250 160 250 115 Z`)),c(235,135,18),c(270,135,18)),
pic('Wortel',p('M180 125 Q250 95 320 125 L250 315 Z'),p('M235 125 Q150 45 210 55 L250 110 Q250 10 280 35 L270 110 Q350 35 340 85 L270 125 Z'),r(205,160,45,9),r(240,210,45,9)),
pic('Pisang',p('M105 70 Q120 245 330 220 L390 165 Q380 285 240 295 Q105 280 75 115 Z'),p('M130 90 Q160 220 335 193 L385 145 Q345 255 230 255 Q120 230 105 110 Z'),r(75,55,45,40)),
pic('Kaktus',poly('170,250 330,250 305,325 195,325'),r(225,55,50,205,25),p('M225 205 Q150 205 150 135 V100 Q180 80 190 105 V150 Q190 175 225 175 Z'),p('M275 175 Q350 175 350 100 V75 Q320 55 310 80 V125 Q310 145 275 145 Z')),
pic('Nanas',e(250,200,85,120),poly('250,95 160,25 220,45 250,5 280,45 340,25'),...Array.from({length:6},(_,i)=>poly(`${205+i%2*55},${135+Math.floor(i/2)*60} ${230+i%2*55},${160+Math.floor(i/2)*60} ${205+i%2*55},${185+Math.floor(i/2)*60} ${180+i%2*55},${160+Math.floor(i/2)*60}`))),
]},
{name:'Keluarga',icon:'👪',pictures:[pic('Ayah',...person(48,3)),pic('Ibu',...person(58,2)),pic('Kakek',...person(20,1)),pic('Nenek',...person(70,2),r(210,103,33,22),r(257,103,33,22)),pic('Paman',...person(34,1)),pic('Bibi',...person(67,0)),pic('Kakak',...person(52,0)),pic('Adik',...person(28,0)),pic('Keluarga ceria',...person(45,3).map(s=>({...s,attrs:{...s.attrs,transform:'translate(-100 20) scale(.75)'}})),...person(65,2).map(s=>({...s,attrs:{...s.attrs,transform:'translate(190 20) scale(.75)'}})),...person(25,0).map(s=>({...s,attrs:{...s.attrs,transform:'translate(150 130) scale(.40)'}})))]},
{name:'7 Keajaiban Dunia',icon:'🌍',pictures:[
pic('Tembok Besar Tiongkok',hill,p('M0 300 L120 240 L220 255 L350 140 L500 160 V205 L350 185 L220 300 L120 285 L0 345 Z'),r(90,175,70,95),r(320,70,70,115),...Array.from({length:4},(_,i)=>r(90+i*18,150,14,25)),...Array.from({length:4},(_,i)=>r(320+i*18,45,14,25))),
pic('Petra – Yordania',poly('30,330 50,45 115,25 140,330'),poly('360,330 390,25 455,45 475,330'),r(140,140,220,190),poly('115,140 250,70 385,140'),...Array.from({length:4},(_,i)=>r(155+i*58,150,20,170)),p('M220 330 V240 Q250 200 280 240 V330 Z'),c(250,115,18)),
pic('Koloseum – Italia',e(250,200,205,120),r(45,125,410,145,12),...Array.from({length:10},(_,i)=>{let x=65+i%5*78,y=140+Math.floor(i/5)*63;return p(`M${x} ${y+48} v-28 q22 -30 44 0 v28 Z`)}),e(250,115,205,30)),
pic('Chichen Itza – Meksiko',...Array.from({length:5},(_,i)=>r(60+i*32,280-i*42,380-i*64,42,0)),r(218,62,64,50),r(235,78,30,34),poly('220,112 280,112 315,322 185,322'),...Array.from({length:7},(_,i)=>r(215-i*4,135+i*25,70+i*8,4))),
pic('Machu Picchu – Peru',hill,ground,...Array.from({length:5},(_,i)=>r(70+i*22,280-i*25,360-i*44,23,0)),...house(150,135).map(s=>({...s,attrs:{...s.attrs,transform:'translate(15 30) scale(.65)'}}))),
pic('Taj Mahal – India',r(130,155,240,160),p('M165 155 Q170 110 250 55 Q330 110 335 155 Z'),r(65,100,35,215),r(400,100,35,215),poly('55,100 82,60 110,100'),poly('390,100 417,60 445,100'),p('M215 315 V230 Q250 175 285 230 V315 Z'),r(150,190,40,65),r(310,190,40,65)),
pic('Kristus Penebus – Brasil',hill,r(168,295,164,40),p('M220 295 L225 145 L65 125 L65 88 L220 100 H280 L435 88 V125 L275 145 L280 295 Z'),e(250,70,32,42),r(45,88,20,37),r(435,88,20,37)),
]},
{name:'Pemandangan',icon:'🏞️',pictures:[
pic('Gunung dan sawah',sun,poly('0,245 135,65 270,245'),poly('190,245 345,75 500,245'),ground,p('M210 270 L290 270 L400 350 H100 Z'),...Array.from({length:3},(_,i)=>p(`M0 ${280+i*23} H${190-i*30} L${175-i*30} ${295+i*23} H0 Z`))),
pic('Pantai',sun,cloud(50,45),p('M0 190 H500 V350 H0 Z'),p('M0 260 Q120 210 250 270 T500 270 V350 H0 Z'),p('M80 265 Q150 100 350 265 Z'),r(213,265,12,70),poly('90,320 145,280 200,320')),
pic('Desa',...scene(...house(130,130),...tree(70,170),...tree(420,175))),
pic('Sungai',...scene(p('M230 230 Q80 270 220 290 Q400 310 300 350 H120 Q220 310 120 285 Q70 255 230 230 Z'),...tree(75,180),...tree(420,185))),
pic('Air terjun',...scene(r(175,120,150,145),p('M220 120 H280 V250 Q310 280 350 290 Q250 330 150 290 Q210 280 220 250 Z'),e(250,300,110,30),...tree(60,170),...tree(440,170))),
pic('Taman bunga',...scene(...flower(110,188,5),...flower(250,165,6),...flower(390,188,5))),
pic('Kebun buah',...scene(...tree(90,170),...tree(250,155),...tree(410,170),c(90,150,15),c(250,135,15),c(410,150,15))),
pic('Malam berbintang',c(400,65,40),...Array.from({length:7},(_,i)=>poly(`${45+i*55},${40+i%2*50} ${50+i*55},${55+i%2*50} ${65+i*55},${55+i%2*50} ${53+i*55},${65+i%2*50} ${58+i*55},${80+i%2*50} ${45+i*55},${70+i%2*50} ${32+i*55},${80+i%2*50} ${37+i*55},${65+i%2*50} ${25+i*55},${55+i%2*50} ${40+i*55},${55+i%2*50}`)),hill,ground,...house()),
pic('Jembatan',...scene(p('M0 280 Q250 240 500 280 V350 H0 Z'),p('M65 275 Q250 70 435 275 L435 290 Q250 110 65 290 Z'),...Array.from({length:5},(_,i)=>r(100+i*65,205-Math.sin(i*Math.PI/4)*60,13,75)))),
pic('Pedesaan pegunungan',...scene(...house(150,140),...tree(75,170),...tree(420,145),p('M230 285 H270 L335 350 H165 Z'))),
]},
{name:'Huruf Hijaiyah',icon:'🔤',pictures:Array.from('ابتثجحخدذرزسشصضطظعغفقكلمنهوءي',(l,i)=>pic(['Alif','Ba','Ta','Tsa','Jim','Ha','Kha','Dal','Dzal','Ra','Zai','Sin','Syin','Shad','Dhad','Tha','Zha','Ain','Ghain','Fa','Qaf','Kaf','Lam','Mim','Nun','Ha','Waw','Hamzah','Ya'][i],{tag:'text',attrs:{x:250,y:260,fontSize:250,fontFamily:'Arial, sans-serif',textAnchor:'middle'},label:l}))}
];

export const legacyCategories=structuredClone(categories);
const art = natural as Record<string,{image:string;shapes:Shape[];migration?:number[]}>;
for (const [key,entry] of Object.entries(art)){const [c,i]=key.split('-').map(Number);Object.assign(categories[c].pictures[i],entry)}
