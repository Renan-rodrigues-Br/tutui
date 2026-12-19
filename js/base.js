// Tutui: rumo ao colégio — Constantes, paletas, lista de fases (LV) e estado do jogo
// (parte do jogo separada do index.html; a ordem dos arquivos importa)
const T=24,H=15,AW=20;let VW=480,VH=270,PB=0;
const cv=document.getElementById('cv'),cx0=cv.getContext('2d');
let cx=cx0;
const $=i=>document.getElementById(i);
const hs=(x,y)=>(((x*73856093)^(y*19349663))>>>0);

const TH={
 selva:{s1:'#58b8f0',s2:'#d4f1ff',sun:'#fff6c8',m1:'#a7cfe3',h1:'#6fbf5f',h2:'#3f9a4f',tr:'#2f7d3a',tr2:'#55ad5c',trunk:'#6b4a2b',dirt:'#9a6638',dk:'#5c3a1e',stone:'#b58a62',grass:'#4cbf35',gl:'#9ae86a',plat:'#c98a4c',pk:'#8a5427',cl:'rgba(255,255,255,.9)',deco:'bush'},
 canion:{s1:'#ff8a52',s2:'#ffe0ad',sun:'#fff4d0',m1:'#f2b892',h1:'#d9774a',h2:'#b4532e',tr:'#a54a2c',tr2:'#cf6a40',trunk:'#7a3f1c',dirt:'#c8683e',dk:'#7a3517',stone:'#e09468',grass:'#e8a94a',gl:'#ffd789',plat:'#8a5532',pk:'#55301a',cl:'rgba(255,240,220,.75)',deco:'cactus'},
 floresta:{s1:'#2f86c8',s2:'#b8e6c4',sun:'#fff6c8',m1:'#7fb8a0',h1:'#3f8f4f',h2:'#226b37',tr:'#1f5f2f',tr2:'#2f7d3a',trunk:'#4a2e18',dirt:'#7a5030',dk:'#4a2e18',stone:'#9a7a58',grass:'#2fa84f',gl:'#6fd36a',plat:'#a8743f',pk:'#6e4520',cl:'rgba(255,255,255,.85)',deco:'bush'},
 caverna:{s1:'#1c1612',s2:'#3a2c22',sun:'#000',m1:'#2a201a',h1:'#2f241c',h2:'#221a14',tr:'#3a2c22',tr2:'#5a4636',trunk:'#2a1e16',dirt:'#5e4c3c',dk:'#2e241c',stone:'#8a7864',grass:'#7a6a58',gl:'#a89880',plat:'#7a6a58',pk:'#4a3e32',cl:'rgba(0,0,0,0)',deco:'shroom',glow:'#8fe3ff',cave:1},
 ceu:{s1:'#6ab8ff',s2:'#ffd9ec',sun:'#fff6d0',m1:'#c9d8f8',h1:'#f4f7ff',h2:'#e2eaff',tr:'#ffffff',tr2:'#ffffff',trunk:'#ffffff',dirt:'#b8a6e0',dk:'#7f6cb8',stone:'#d6ccf2',grass:'#ffffff',gl:'#ffffff',plat:'#f0c9e0',pk:'#b88aa8',cl:'rgba(255,255,255,.95)',deco:'sky'},
 rio:{s1:'#4fb6ea',s2:'#c9efff',sun:'#fff6c8',m1:'#9fd3e0',h1:'#6fbf8f',h2:'#3f9a6f',tr:'#2f7d5a',tr2:'#55ad7c',trunk:'#6b4a2b',dirt:'#e0c088',dk:'#a8834f',stone:'#c9b28a',grass:'#d8bf86',gl:'#f2e2b8',plat:'#ff8a7a',pk:'#c4584a',cl:'rgba(255,255,255,.9)',deco:'coral'},
 savana:{s1:'#6ec0ef',s2:'#ffe6a8',sun:'#fff3c0',m1:'#e8c98a',h1:'#d9b453',h2:'#b8913a',tr:'#5c8a2a',tr2:'#7aa83a',trunk:'#6b4a2b',dirt:'#c9944a',dk:'#7a5326',stone:'#e0b87a',grass:'#d6b23a',gl:'#f2d56a',plat:'#b8823f',pk:'#7a5326',cl:'rgba(255,255,255,.85)',deco:'savana'},
 noite:{s1:'#0f1438',s2:'#3a3f8a',sun:'#f4f1d0',m1:'#2b3275',h1:'#232a66',h2:'#191e4e',tr:'#141842',tr2:'#3a338a',trunk:'#2a2457',dirt:'#463a72',dk:'#1f1840',stone:'#6a5ca0',grass:'#7b6cff',gl:'#bdb3ff',plat:'#6a5a9e',pk:'#3a2f66',glow:'#6dffb0',night:1,deco:'shroom'}
};

const LV=[
 {name:__("Selva"),th:'selva',W:120,boss:'queen',team:[[5,9,12]],
  gaps:[[24,3],[50,4],[84,3]],
  plats:[[14,9,4],[23,8,5],[33,6,3],[48,9,6],[60,9,4],[66,7,4],[78,9,4],[88,7,4]],
  blocks:[[40,11,2,2],[96,10,2,3],[98,8,2,5]],
  spikes:[[30,2],[74,2]],
  enemies:[[18,12,'ant'],[44,12,'ant'],[58,12,'dino'],[70,12,'ant'],[92,12,'ant'],[106,12,'dino']],
  coins:[[6,11,3],[104,11,5]],
  mounts:[['cap',9],['tuc',80],['car',34]],
  items:[['lumi',70,10],['mag',28,10],['esc',46,10],['mola',63,11],['jet',91,10],['esc',121,10]]},
 {name:__("Cânion"),th:'canion',W:140,boss:'rex',dad:{trig:136,gx:142,n:13},
  gaps:[[20,4],[38,3],[56,5],[75,4],[95,6],[118,3]],
  plats:[[19,9,6],[36,8,3],[44,9,4],[55,8,3],[59,8,3],[66,7,4],[74,9,6],[85,8,4],[94,9,2],[98,7,2],[102,9,2],[110,8,5],[124,9,4]],
  blocks:[[30,11,3,2],[50,10,2,3],[130,9,2,4]],
  spikes:[[27,2],[46,3],[70,2],[88,3],[114,2]],
  enemies:[[16,12,'ant'],[34,12,'dino'],[45,8,'ant'],[64,12,'dino'],[67,6,'ant'],[82,12,'dino'],[111,7,'ant'],[122,12,'dino'],[127,8,'ant'],[90,5,'ufo']],
  coins:[[8,11,4],[132,7,2]],
  mounts:[['tuc',11],['cap',63],['car',104]],
  items:[['lumi',99,5],['jet',41,10],['mag',80,10],['esc',105,11],['mola',116,11],['mola',141,10]]},
 {name:__("Noite"),th:'noite',W:150,boss:['mother','snake'],mom:9,team:[[6,11,14]],
  gaps:[[18,5],[34,4],[52,6],[70,3],[82,7],[104,5],[122,4],[134,3]],
  plats:[[17,8,2],[21,9,2],[33,8,6],[50,9,2],[54,7,2],[58,9,2],[68,8,7],[81,9,2],[85,7,2],[89,9,2],[100,9,3],[106,7,3],[112,9,4],[121,8,6],[133,9,2]],
  blocks:[],
  spikes:[[28,3],[46,2],[64,3],[78,2],[96,3],[116,2],[140,2]],
  enemies:[[12,12,'ant'],[26,12,'ant'],[36,7,'ant'],[44,12,'dino'],[62,12,'ant'],[71,7,'ant'],[76,12,'ant'],[94,12,'dino'],[110,12,'ant'],[113,8,'ant'],[124,7,'ant'],[130,12,'ant'],[138,12,'ant'],[30,6,'ufo'],[60,5,'ufo'],[92,5,'ufo'],[118,5,'ufo'],[145,7,'ufo']],
  coins:[[6,11,4],[142,10,3]],
  mounts:[['cap',8],['tuc',66],['nave',40]],
  items:[['lumi',107,5],['esc',24,11],['mag',45,10],['jet',80,10],['mola',111,11],['esc',128,10],['jet',151,9]]}
];
const ITEM={espada:{n:__("Espada de peixe-espada"),d:25},lumi:{n:__("Lumi"),d:0},mag:{n:__("Ímã"),d:12},mola:{n:__("Tênis-mola"),d:12},esc:{n:__("Escudo"),d:0},jet:{n:__("Jetpack"),d:6}};
const ED={crab:{w:22,h:14,sp:45,hp:1,pts:150},jelly:{w:20,h:22,sp:0,hp:1,pts:200},octo:{w:24,h:22,sp:0,hp:2,pts:250},sword:{w:32,h:12,sp:0,hp:1,pts:300},ant:{w:20,h:12,sp:70,hp:1,pts:100},dino:{w:30,h:26,sp:40,hp:2,pts:300},ufo:{w:26,h:16,sp:0,hp:1,pts:250}};
const BN={queen:__("Formiga Rainha"),rex:__("Rex, o T-Rex"),mother:__("Nave-mãe"),octo:__("Polvo Gigante"),snake:__("Sucuri Gigante")};
const FLOAT={ufo:1,jelly:1,octo:1,sword:1};
function rioLevel(){
 const W=200,E={name:__("Rio"),th:'rio',W,boss:'octo',noExt:1,sy:4,water:{x0:14,top:4*T},gaps:[],plats:[],blocks:[[0,4,14,9]],spikes:[],enemies:[],coins:[[3,3,4]],mounts:[],items:[['espada',19,9],['lumi',102,5]]};
 let seed=4242;const rnd=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};const pick=a=>a[Math.floor(rnd()*a.length)];
 const kinds=['rocks','jelly','crab','sword','octo','tunnel'];
 for(let x=22,k=0;x<W-14;x+=12,k++){const t=k<4?kinds[[2,1,3,0][k]]:pick(kinds);
  if(t==='rocks'){E.blocks.push([x+2,10,2,3],[x+7,7,2,6]);E.coins.push([x+3,8,3]);E.enemies.push([x+10,12,'crab'])}
  else if(t==='jelly'){E.enemies.push([x+4,8,'jelly'],[x+9,6,'jelly']);E.coins.push([x+2,11,8])}
  else if(t==='crab'){E.plats.push([x+3,9,4]);E.enemies.push([x+6,12,'crab']);E.coins.push([x+3,8,4])}
  else if(t==='sword'){E.enemies.push([x+8,7,'sword']);E.coins.push([x+2,7,5])}
  else if(t==='octo'){E.enemies.push([x+6,8,'octo']);E.plats.push([x+1,11,3],[x+9,11,3])}
  else{E.plats.push([x+1,7,9]);E.enemies.push([x+5,10,'jelly']);E.coins.push([x+2,6,6])}
  if(rnd()<.25)E.items.push([pick(['mag','esc','espada']),x+6,5]);
 }
 return E;
}
LV.splice(1,0,rioLevel());
function seeded(n){let seed=n;return()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646}}
function forestLevel(){
 const W=172,E={team:[[5,9,12]],name:__("Floresta da Onça"),th:'floresta',W,boss:null,noExt:1,need:'onca',hint:__("Esta fase pede a ONÇA! Aperte Q até virar onça. Com X ela corta os cipós de espinho, e o pulo dela passa os buracos grandes."),
  gaps:[],plats:[],blocks:[],spikes:[],enemies:[],coins:[[4,11,4]],mounts:[],items:[['lumi',86,9],['esc',40,9]],vines:[],cracks:[]};
 for(let x=14,k=0;x<W-14;x+=14,k++){const t=k%3;
  if(t===0){E.vines.push([x+6,0,2,13]);E.enemies.push([x+2,12,'ant']);E.coins.push([x+9,11,3])}
  else if(t===1){E.gaps.push([x+3,7]);E.coins.push([x+4,8,5]);E.enemies.push([x+11,12,'dino'])}
  else{E.blocks.push([x+2,11,2,2]);E.vines.push([x+7,0,2,13]);E.coins.push([x+10,11,2]);E.enemies.push([x+11,12,'ant'])}}
 return E}
function caveLevel(){
 const W=170,E={name:__("Caverna do Tatu"),th:'caverna',W,boss:null,noExt:1,need:'tatu',hint:__("Esta fase pede o TATU! Aperte Q até virar tatu. Com X ele vira bola: quebra as pedras rachadas e passa pelos túneis de espinhos."),
  gaps:[],plats:[],blocks:[[0,0,W,2]],spikes:[],enemies:[],coins:[[4,11,4]],mounts:[],items:[['lumi',95,9],['esc',50,9]],vines:[],cracks:[]};
 for(let x=14,k=0;x<W-16;x+=15,k++){const t=k%3;
  if(t===0){E.cracks.push([x+6,2,2,11]);E.enemies.push([x+2,12,'ant']);E.coins.push([x+9,11,3])}
  else if(t===1){E.blocks.push([x+2,2,10,9]);E.spikes.push([x+3,8]);E.coins.push([x+13,11,2])}
  else{E.cracks.push([x+8,2,2,11]);E.enemies.push([x+3,12,'dino']);E.coins.push([x+11,11,3])}}
 return E}
function skyLevel(){
 const W=184,E={name:__("Céu da Arara"),th:'ceu',W,boss:null,noExt:1,need:'arara',hint:__("Esta fase pede a ARARA! Aperte Q até virar arara e segure o pulo para voar por cima dos abismos e das torres."),
  gaps:[],plats:[],blocks:[],spikes:[],enemies:[],coins:[[4,11,4]],mounts:[['nave',48]],items:[['lumi',100,6],['esc',58,6]],vines:[],cracks:[]};
 for(let x=12,k=0;x<W-22;x+=18,k++){
  E.gaps.push([x+4,12]);E.coins.push([x+6,7,8]);
  if(k%2===0)E.enemies.push([x+9,5,'ufo']);
  if(k%2===1)E.blocks.push([x+19,4,2,9]);
  E.enemies.push([x+17,12,'ant'])}
 return E}
LV.splice(1,0,forestLevel());LV.splice(3,0,caveLevel());LV.splice(5,0,skyLevel());
TH.mata=Object.assign({},TH.floresta,{s1:'#3f9ad8',s2:'#c8f0c0',h1:'#4a9a52',tr:'#2a6f34'});
function monkeyLevel(){
 const W=180,E={name:__("Cipós do Macaco"),th:'mata',W,boss:null,noExt:1,need:'macaco',banana:1,hint:__("Esta fase pede o MACACO! Toque no boné mágico e escolha o macaco. Pule no cipó para se pendurar e pule de novo para ir ao próximo. Com X ele joga banana."),
  gaps:[],plats:[],blocks:[],spikes:[],enemies:[],coins:[[4,11,4]],mounts:[],items:[['lumi',92,9],['esc',48,9]],vines:[],cracks:[],lianas:[]};
 for(let x=14,k=0;x<W-18;x+=17,k++){const t=k%3;
  if(t<2){const c=x+3,n=t===0?11:14;E.gaps.push([c,n]);for(let v=c+2;v<c+n-1;v+=3)E.lianas.push([v,0,11]);E.coins.push([c+1,6,n-2]);E.enemies.push([x+1,12,'ant'])}
  else{E.plats.push([x+3,9,4],[x+9,7,4]);E.enemies.push([x+6,12,'dino'],[x+13,12,'ant']);E.coins.push([x+9,6,4])}}
 return E}
function lionLevel(){
 const W=186,E={team:[[5,9,12]],name:__("Savana do Leão"),th:'savana',W,boss:null,noExt:1,need:'leao',hint:__("Esta fase pede o LEÃO! Toque no boné mágico e escolha o leão. Segure o pulo para subir nos paredões altos. O rugido (X) derruba os bichos em volta."),
  gaps:[],plats:[],blocks:[],spikes:[],enemies:[],coins:[[4,11,4]],mounts:[],items:[['lumi',98,10],['esc',52,10]],vines:[],cracks:[]};
 for(let x=14,k=0;x<W-18;x+=17,k++){const t=k%3;
  if(t===0){E.blocks.push([x+7,7,3,6]);E.coins.push([x+7,6,3]);E.enemies.push([x+2,12,'ant'],[x+12,12,'dino'])}
  else if(t===1){E.enemies.push([x+3,12,'dino'],[x+6,12,'ant'],[x+9,12,'dino'],[x+12,12,'ant']);E.coins.push([x+3,10,10])}
  else{E.blocks.push([x+4,7,9,6]);E.enemies.push([x+7,6,'ant'],[x+10,6,'dino']);E.coins.push([x+5,6,2])}}
 return E}
LV.splice(3,0,monkeyLevel());LV.splice(6,0,lionLevel());
const NLV=LV.length;
LV.push({name:__("Modo criativo"),th:'selva',W:150,boss:null,noExt:1,creative:1,need:'car',hint:__("Modo criativo: nada te machuca! Escolha algo na barra de cima e toque no mapa para colocar. A borracha apaga."),
 gaps:[],plats:[[13,9,4]],blocks:[],spikes:[],enemies:[[46,12,'ant']],coins:[[5,11,4]],mounts:[['cap',8],['car',11],['tuc',19],['nave',23]],
 items:[['mola',27,11],['jet',29,11],['mag',31,11],['esc',33,11],['espada',35,11],['lumi',37,11]],vines:[],cracks:[],lianas:[[41,0,9]]});
const CRE_I=LV.length-1;
const REX={a:'#d4884a',b:'#7a3f1c',belly:'#f3d7a6',sp:'#2f6f9a'},DINO={a:'#7ad35e',b:'#2f8a3c',belly:'#e3f5b5',sp:'#ff9a3c'};
const TUC_TIME=8,NAVE_TIME=12;
const FORM={tito:{n:__("Tutui"),sp:210,jp:640},onca:{n:__("Onça"),sp:290,jp:700},arara:{n:__("Arara"),sp:200,jp:600},tatu:{n:__("Tatu"),sp:230,jp:600},macaco:{n:__("Macaco"),sp:230,jp:680},leao:{n:__("Leão"),sp:260,jp:780}};
const ORDER=['tito','onca','arara','tatu','macaco','leao'];

let conts=3,levelGen=0,M,lvl=0,score=0,lives=3,coinsGot=0,time=0,state='title',camX=0,camY=90,muted=false,musicOff=false,best=0,cp=null,shake=0;
let P={form:'tito',fcd:0,wcd:0,dash:0,roll:0,rang:0,cool:0,shotT:0,x:0,y:0,w:16,h:26,vx:0,vy:0,on:false,face:1,coy:0,buf:0,anim:0,dead:0,air:0,mount:null,fly:0,mag:0,mola:0,jet:0,shield:0,inv:0};
const PT=P,PDEF=JSON.stringify(P);
const parts=[],floats=[];
try{best=+localStorage.getItem('tito-best')||0}catch(e){}
$('best').textContent=best;
