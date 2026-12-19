// Tutui: rumo ao colégio — Montagem da fase, áudio, física e regras (step)
// (parte do jogo separada do index.html; a ordem dos arquivos importa)
function mkEnemy(k,px,bottom,arena){const d=ED[k];return{k,x:px,y:bottom-d.h,w:d.w,h:d.h,vx:0,vy:0,dir:-1,on:false,dead:0,hp:d.hp,stun:0,cd:0,t:Math.random()*6,x0:px,y0:bottom-d.h,arena:!!arena,angry:0}}

function makeBoss(k,A){
 const ax=A*T,fl=13*T;
 if(k==='snake')return{k,hpMode:1,dazeBy:['stomp','dash','roll','sword','roar'],x:ax+14*T,y:fl-40,w:44,h:30,hp:40,max:40,vx:0,vy:0,dir:-1,t:0,st:'enter',stT:1.6,inv:0,dead:0,daze:0,ax:ax+16*T,sx:0,sy:0};
 if(k==='octo')return{k,hpMode:1,dazeBy:['stomp','dash','roll','sword','roar'],x:ax+12*T,y:3*T,w:64,h:50,hp:36,max:36,vx:0,vy:0,dir:-1,t:0,st:'float',stT:2,inv:0,dead:0,daze:0,sx:0,sy:0};
 if(k==='queen')return{k,x:ax+13*T,y:fl-42,w:58,h:42,hp:3,max:3,vx:0,vy:0,dir:-1,t:0,st:'walk',stT:3,inv:0,dead:0,on:false};
 if(k==='rex')return{k,x:ax+13*T,y:fl-58,w:62,h:58,hp:4,max:4,vx:0,vy:0,dir:-1,t:0,st:'walk',stT:2.2,inv:0,dead:0,on:false};
 return{k,x:ax+10*T-46,y:4.5*T,w:92,h:34,hp:4,max:4,vx:0,vy:0,dir:-1,t:0,st:'fly',stT:5,inv:0,dead:0,shotT:2};
}

const EXT=96;
function extendLevel(L){
 if(L.noExt)return L;
 if(L._ext)return L._ext;
 let seed=L.W*7919+L.th.length*31+1;const rnd=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};
 const E={gaps:[],plats:[],blocks:[],spikes:[],enemies:[],coins:[],items:[]};
 const types=L.th==='noite'?['flat','gap','stairs','spikes','high','ufo','ufo']:L.th==='canion'?['flat','gap','stairs','spikes','high','gap']:['flat','gap','stairs','spikes','high','flat'];
 const foes=L.th==='selva'?['ant','ant','dino']:['ant','dino','dino'];
 const pick=a=>a[Math.floor(rnd()*a.length)];
 for(let k=0;k<EXT/12;k++){const x=L.W+k*12,t=k===0?'flat':pick(types),foe=pick(foes);
  if(t==='flat'){E.enemies.push([x+7,12,foe]);E.coins.push([x+2,11,4])}
  else if(t==='gap'){const n=3+Math.floor(rnd()*2);E.gaps.push([x+4,n]);E.plats.push([x+3,9,n+2]);E.enemies.push([x+10,12,'ant'])}
  else if(t==='stairs'){E.blocks.push([x+3,11,2,2],[x+5,10,2,3],[x+7,9,2,4]);E.coins.push([x+7,8,2]);E.enemies.push([x+10,12,foe])}
  else if(t==='spikes'){const n=2+Math.floor(rnd()*2);E.spikes.push([x+4,n]);E.plats.push([x+3,10,n+2])}
  else if(t==='high'){E.plats.push([x+2,10,3],[x+6,8,3]);E.enemies.push([x+9,12,foe]);E.coins.push([x+10,6,2])}
  else{E.gaps.push([x+5,3]);E.plats.push([x+4,10,5]);E.enemies.push([x+6,5,'ufo'])}
  if(k%3===1)E.items.push([pick(['mag','mola','esc','jet']),x+6,8]);
 }
 const o=Object.assign({},L,{W:L.W+EXT});for(const key in E)o[key]=(L[key]||[]).concat(E[key]);
 return L._ext=o;
}
function build(L0){
 const L=extendLevel(L0);const W=L.W+AW,A=L.W;
 const g=[];for(let y=0;y<H;y++)g.push(new Array(W).fill('.'));
 for(let x=0;x<W;x++){g[13][x]='#';g[14][x]='#'}
 for(const[x,n]of L.gaps)for(let i=0;i<n;i++){g[13][x+i]='.';g[14][x+i]='.'}
 for(const[x,y,w,h]of L.blocks)for(let j=0;j<h;j++)for(let i=0;i<w;i++)g[y+j][x+i]='#';
 for(const[x,y,n]of L.plats)for(let i=0;i<n;i++)g[y][x+i]='=';
 for(const[x,y,w,h]of L.vines||[])for(let j=0;j<h;j++)for(let i=0;i<w;i++)g[y+j][x+i]='V';
 for(const[x,y,n]of L.lianas||[])for(let j=0;j<n;j++)g[y+j][x]='L';
 for(const[x,y,w,h]of L.cracks||[])for(let j=0;j<h;j++)for(let i=0;i<w;i++)g[y+j][x+i]='R';
 for(const[x,n]of L.spikes)for(let i=0;i<n;i++)g[12][x+i]='^';
 const team=(L.team||[]).map(([a,b,gx])=>{for(let y=0;y<13;y++)if(g[y][gx]==='.')g[y][gx]='G';return{a,b,gx,open:0,pa:0,pb:0,hintT:0}});
 if(L.dad){const D=L.dad;for(let i=0;i<D.n;i++)for(let y=9;y<H;y++)g[y][D.gx+i]='.'}
 const coins=[],seen=new Set();
 const add=(x,y)=>{const k=x+','+y;if(g[y]&&g[y][x]==='.'&&!seen.has(k)){seen.add(k);coins.push({x:x*T+T/2,y:y*T+T/2,got:0})}};
 for(const[x,y,n]of L.plats)for(let i=0;i<n;i++)add(x+i,y-1);
 for(const[x,y,n]of L.coins)for(let i=0;i<n;i++)add(x+i,y);
 const en=L.enemies.map(([x,y,k])=>k==='ufo'?mkEnemy(k,x*T,(y+1)*T):mkEnemy(k,x*T+2,(y+1)*T));
 const mounts=L.mounts.map(([k,x])=>k==='cap'||k==='car'?{k,x:x*T,y:13*T-(k==='car'?16:18),w:k==='car'?30:22,h:k==='car'?16:18,vx:0,vy:0,on:false,cool:0,t:0,face:1}:{k,x:x*T,y:10*T,w:22,h:18,hy:10*T,cool:0,t:Math.random()*6,face:1,gone:0});
 const items=L.items.map(([k,x,y])=>({k,x:x*T+T/2,y:y*T+T/2,got:0}));
 const cps=[];for(let x=24;x<L.W-8;x+=28){let c=x;while(c<x+10&&!(g[13][c]==='#'&&g[12][c]==='.'&&g[11][c]==='.'))c++;if(c<x+10)cps.push({x:c,on:0})}
 let mid=Math.floor(L.W/2);
 while(mid<L.W-8&&!(g[13][mid]==='#'&&g[12][mid]==='.'&&g[11][mid]==='.'))mid++;
 return{g,coins,en,mounts,items,W,A,flag:(W-3)*T,mid,cps,boss:L.boss?makeBoss([].concat(L.boss)[0],A):{k:'none',hp:0,max:1,dead:0,t:0,inv:0,stT:0,x:0,y:0,w:0,h:0},bq:L.boss?[].concat(L.boss).slice(1):[],nextBossT:0,sweep:null,water:L.water||null,arena:false,shots:[],bub:[],fea:[],ban:[],roar:[],flagOn:!L.boss,flagH:L.boss?0:1,hintT:0,team,dad:L.dad?{st:'wait',trig:L.dad.trig,end:L.dad.gx+L.dad.n+1,x:0,y:0,t:0,face:1}:null,mom:L.mom?{x:L.mom*T,st:'wait'}:null};
}

const tile=(tx,ty)=>tx<0||tx>=M.W?'#':ty<0||ty>=H?'.':M.g[ty][tx];
const wall=(tx,ty)=>{const c=tile(tx,ty);return c==='#'||c==='R'||c==='V'||c==='G'};
const stand=(tx,ty)=>{const c=tile(tx,ty);return c==='#'||c==='='||c==='R'||c==='V'||c==='G'};

function move(e,dt){
 e.x+=e.vx*dt;e.hx=0;
 const y0=Math.floor(e.y/T),y1=Math.floor((e.y+e.h-.01)/T);
 if(e.vx>0){const tx=Math.floor((e.x+e.w)/T);for(let ty=y0;ty<=y1;ty++)if(wall(tx,ty)){e.x=tx*T-e.w;e.vx=0;e.hx=1;break}}
 else if(e.vx<0){const tx=Math.floor(e.x/T);for(let ty=y0;ty<=y1;ty++)if(wall(tx,ty)){e.x=(tx+1)*T;e.vx=0;e.hx=-1;break}}
 const pb=e.y+e.h;
 e.y+=e.vy*dt;e.on=false;
 const x0=Math.floor(e.x/T),x1=Math.floor((e.x+e.w-.01)/T);
 if(e.vy>=0){const ty=Math.floor((e.y+e.h)/T);for(let tx=x0;tx<=x1;tx++){const c=tile(tx,ty);if(c==='#'||c==='R'||c==='V'||c==='G'||(c==='='&&pb<=ty*T+.5)){e.y=ty*T-e.h;e.vy=0;e.on=true;break}}}
 else{const ty=Math.floor(e.y/T);for(let tx=x0;tx<=x1;tx++)if(wall(tx,ty)){e.y=(ty+1)*T;e.vy=0;break}}
}
const hit=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;

let AC=null,MG=null;
// áudio: liga no primeiro toque (celular exige um gesto) e toca mesmo com o iPhone no silencioso
function audio(){try{
 try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
 if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();MG.gain.value=1;const cp=AC.createDynamicsCompressor();MG.connect(cp);cp.connect(AC.destination);
  const b=AC.createBuffer(1,1,22050),sb=AC.createBufferSource();sb.buffer=b;sb.connect(AC.destination);sb.start(0)}
 if(AC.state!=='running')AC.resume().catch(()=>{});
}catch(e){}}
for(const ev of['pointerup','touchend','click','keydown'])addEventListener(ev,audio,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{try{if(document.hidden&&typeof saveShop==='function')saveShop()}catch(e){}try{if(AC){if(document.hidden)AC.suspend();else AC.resume().catch(()=>{})}}catch(e){}});
// música de fundo: melodia original, calma e alegre (desliga no botão de nota)
const LEAD=[5,null,2,null,-2,0,2,null,3,null,2,0,2,null,null,null,5,null,7,5,3,2,0,null,2,null,null,null,null,null,null,null,
 7,null,5,null,3,5,7,null,10,null,9,7,5,null,null,null,3,null,5,3,2,0,-2,null,-2,null,null,null,null,null,null,null];
const BARS=['G','C','D','G','C','G','D','G'],CHD={G:[-14,-10,-7],C:[-9,-5,-2],D:[-7,-3,0]},ARP=[0,1,2,1,0,1,2,1];
let musT=0,musI=0;
function note(n,t,d,type,v){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=440*Math.pow(2,n/12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g);g.connect(MG);o.start(t);o.stop(t+d+.03)}
setInterval(()=>{try{if(!AC||AC.state!=='running'||musicOff||PLAT.mute||PLAT.adOn||state!=='play')return;const sp=60/104/2;
 if(musT<AC.currentTime)musT=AC.currentTime+.06;
 while(musT<AC.currentTime+.3){const pos=musI%8,ch=CHD[BARS[(musI>>3)%8]],m=LEAD[musI%LEAD.length];
  if(m!=null)note(m,musT,sp*1.8,'triangle',.07);
  note(ch[ARP[pos]],musT,sp*.95,'sine',.035);
  if(pos===0||pos===4)note(ch[0]-12,musT,sp*3.6,'sine',.13);
  musT+=sp;musI++}
}catch(e){}},70);
const SF={swim:[300,520,.09,'sine'],slash:[900,260,.13,'sawtooth'],hiss:[2600,1400,.4,'sawtooth'],dizzy:[900,300,.5,'triangle'],morph:[300,1300,.35,'square'],dash:[180,760,.2,'sawtooth'],feather:[1300,900,.07,'triangle'],roll:[160,440,.32,'square'],shoot:[620,1150,.09,'sine'],pop:[1400,260,.12,'triangle'],trap:[380,950,.22,'sine'],save:[520,1560,.5,'triangle'],life:[660,1320,.35,'square'],jump:[420,760,.12,'square'],coin:[900,1500,.09,'triangle'],stomp:[260,80,.14,'square'],die:[480,70,.55,'sawtooth'],win:[520,1200,.45,'triangle'],cp:[600,900,.2,'triangle'],item:[500,1400,.25,'square'],mount:[300,900,.22,'triangle'],hurt:[300,120,.25,'sawtooth'],flap:[200,320,.06,'triangle'],boss:[160,60,.5,'sawtooth'],roar:[140,50,.8,'sawtooth'],zap:[900,200,.22,'square'],boom:[220,40,.4,'sawtooth']};
function lionRoar(){try{const t=AC.currentTime,d=1.5,sr=AC.sampleRate;
 const ws=AC.createWaveShaper(),cv=new Float32Array(512);for(let i=0;i<512;i++){const x=i/256-1;cv[i]=Math.tanh(x*5)}ws.curve=cv;
 const lp=AC.createBiquadFilter();lp.type='lowpass';lp.Q.value=5;lp.frequency.setValueAtTime(500,t);lp.frequency.linearRampToValueAtTime(1500,t+.28);lp.frequency.exponentialRampToValueAtTime(260,t+d);
 const trem=AC.createGain();trem.gain.value=.65;const lfo=AC.createOscillator(),lfg=AC.createGain();lfo.frequency.setValueAtTime(34,t);lfo.frequency.linearRampToValueAtTime(18,t+d);lfg.gain.value=.35;lfo.connect(lfg);lfg.connect(trem.gain);
 const env=AC.createGain();env.gain.setValueAtTime(.0001,t);env.gain.exponentialRampToValueAtTime(.9,t+.14);env.gain.setValueAtTime(.9,t+.5);env.gain.exponentialRampToValueAtTime(.0001,t+d);
 const os=[];for(const[f0,f1,ty]of[[118,62,'sawtooth'],[121,60,'sawtooth'],[59,31,'square']]){const o=AC.createOscillator();o.type=ty;o.frequency.setValueAtTime(f0*.85,t);o.frequency.linearRampToValueAtTime(f0*1.18,t+.3);o.frequency.exponentialRampToValueAtTime(f1,t+d);o.connect(ws);os.push(o)}
 ws.connect(lp);lp.connect(trem);trem.connect(env);env.connect(MG);
 const nb=AC.createBuffer(1,Math.floor(sr*d),sr),dd=nb.getChannelData(0);for(let i=0;i<dd.length;i++)dd[i]=Math.random()*2-1;
 const ns=AC.createBufferSource();ns.buffer=nb;const bp=AC.createBiquadFilter();bp.type='bandpass';bp.Q.value=1.4;bp.frequency.setValueAtTime(420,t);bp.frequency.linearRampToValueAtTime(700,t+.3);bp.frequency.exponentialRampToValueAtTime(220,t+d);
 const ne=AC.createGain();ne.gain.setValueAtTime(.0001,t);ne.gain.exponentialRampToValueAtTime(.7,t+.12);ne.gain.exponentialRampToValueAtTime(.0001,t+d);ns.connect(bp);bp.connect(ne);ne.connect(trem);
 for(const o of os){o.start(t);o.stop(t+d+.05)}lfo.start(t);lfo.stop(t+d+.05);ns.start(t);ns.stop(t+d+.05)}catch(e){}}
function boing(){try{const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain(),v=AC.createOscillator(),vg=AC.createGain();o.type='sine';o.frequency.setValueAtTime(160,t);o.frequency.exponentialRampToValueAtTime(620,t+.18);o.frequency.exponentialRampToValueAtTime(380,t+.45);v.frequency.value=22;vg.gain.value=35;v.connect(vg);vg.connect(o.frequency);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.3,t+.02);g.gain.exponentialRampToValueAtTime(.0005,t+.5);o.connect(g);g.connect(MG);o.start(t);v.start(t);o.stop(t+.55);v.stop(t+.55)}catch(e){}}
function sfx(k){if(NET.role==='host'&&NET.sq.length<10)NET.sq.push(k);if(muted||PLAT.mute||!AC)return;if(k==='roar'){lionRoar();return}if(k==='boing'){boing();return}try{const s=SF[k],o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=s[3];o.frequency.setValueAtTime(s[0],t);o.frequency.exponentialRampToValueAtTime(s[1],t+s[2]);g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+s[2]);o.connect(g);g.connect(MG);o.start(t);o.stop(t+s[2]+.03)}catch(e){}}

function burst(x,y,c,n,sp){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=sp*(.4+Math.random()*.6);parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.3,life:.5+Math.random()*.4,c})}}
function say(s,x,y){floats.push({s,x,y,life:1.2})}

let keys={l:0,r:0,j:0,f:0,q:0},tch={l:0,r:0,j:0,f:0,q:0};const KEYS0=keys,TCH0=tch,TCHZ={l:0,r:0,j:0,f:0,q:0};
const HI={k:{l:0,r:0,j:0,f:0,q:0},jp:false,fp:false,qp:false,qsel:null,jn:0,fn:0,qn:0,qsn:0};
function withHelper(fn){const sv=[jp,fp,qp,qsel];keys=HI.k;tch=TCHZ;jp=HI.jp;fp=HI.fp;qp=HI.qp;qsel=HI.qsel;P=HL;let r;try{r=fn()}finally{HI.jp=jp;HI.fp=fp;HI.qp=qp;HI.qsel=qsel;P=PT;keys=KEYS0;tch=TCH0;jp=sv[0];fp=sv[1];qp=sv[2];qsel=sv[3]}return r}let jp=false,fp=false,qp=false,qsel=null;
const bud={on:true,x:0,y:0,t:0};

function place(x,y){if(P===PT){bud.x=x;bud.y=y-20}Object.assign(P,{hang:0,hangCd:0,swing:0,roarT:0,espada:0,slash:0,form:'tito',fcd:0,wcd:0,dash:0,roll:0,cool:0,shotT:0,x,y,vx:0,vy:0,dead:0,on:false,face:1,buf:0,coy:0,air:0,mount:null,fly:0,mag:0,mola:0,jet:0,shield:0,inv:0})}

function startLevel(i){
 lvl=i;levelGen++;M=build(LV[i]);M.hintT=LV[i].hint&&CFG.hints?7:0;if(window.__cbar)__cbar(!!LV[i].creative);if(NET.role!=='guest'&&!LV[i].creative)try{localStorage.setItem('tutui-save',JSON.stringify({lvl:i,score,lives,conts}))}catch(e){}hideMenu();time=0;cp=null;coinsGot=0;parts.length=0;floats.length=0;shake=0;
 place(2*T+4,(LV[lvl].sy||13)*T-P.h);camX=0;camY=Math.min(H*T-(VH-PB),Math.max(0,H*T-(VH-PB)));if(VH-PB>=H*T)camY=H*T-(VH-PB);state='play';hideOv();if(window.__pickHide)__pickHide();
 if(NET.role==='host'&&HL)tpHelper(1);
}

function resetArena(){M.boss=makeBoss(M.boss.k,M.A);M.sweep=null;M.arena=false;M.shots.length=0;M.en=M.en.filter(e=>!e.arena)}

function die(){
 if(P.dead)return;
 if(M.cre){let x=Math.floor((P.x+8)/T);for(let k=0;k<M.W;k++){const c=Math.max(1,x-k);let top=-1;for(let y=1;y<H;y++)if(stand(c,y)&&!stand(c,y-1)){top=y;break}if(top>0){P.x=c*T+4;P.y=top*T-P.h-2;break}}P.vx=0;P.vy=0;P.inv=1;say(__("Volta!"),P.x+8,P.y-16);return}
 P.dead=1.3;lives--;P.vy=-520;P.vx=0;sfx('die');
 if(P.mount==='tuc'||P.mount==='nave')M.mounts.push({k:P.mount,x:P.x,y:P.y,w:22,h:18,t:0,face:P.face,gone:1});
 P.mount=null;P.jet=0;P.mag=0;P.mola=0;P.shield=0;P.form='tito';P.dash=0;P.roll=0;P.hang=0;
 burst(P.x+8,P.y+11,'#e84a3c',14,180);
}

function dropMount(){
 if(P.mount==='cap')M.mounts.push({k:'cap',x:P.x-3,y:P.y+P.h-18,w:22,h:18,vx:-P.face*170,vy:-200,on:false,cool:1.4,t:0,face:-P.face});
 else if(P.mount==='car')M.mounts.push({k:'car',x:P.x-7,y:P.y+P.h-16,w:30,h:16,vx:-P.face*190,vy:-160,on:false,cool:1.4,t:0,face:P.face});
 else if(P.mount==='tuc'||P.mount==='nave')M.mounts.push({k:P.mount,x:P.x-3,y:P.y,w:22,h:18,t:0,face:P.face,gone:1});
 P.mount=null;P.fly=0;
}

function hurt(){
 if(P.inv>0||P.dead||(M.dad&&M.dad.st==='carry'))return;
 if(M.cre)return;
 if(P.shield){P.shield=0;P.inv=1.4;P.vy=-480;sfx('hurt');burst(P.x+8,P.y+11,'#7fd3ff',12,160);say(__("Escudo!"),P.x+8,P.y-14);return}
 if(P.mount){const n={cap:__("Cavalinho fugiu!"),tuc:__("Tucano voou!"),car:__("O carrinho escapou!"),nave:__("A nave voou embora!")}[P.mount];dropMount();P.inv=1.4;P.vy=-480;sfx('hurt');say(n,P.x+8,P.y-14);return}
 if(P.form!=='tito'){P.form='tito';P.hang=0;P.wcdM=[8,5,3][UPG.bone||0];P.wcd=P.wcdM;P.dash=0;P.roll=0;P.inv=1.4;P.vy=-480;sfx('hurt');burst(P.x+8,P.y+13,'#7dff9a',14,160);say(__("Voltou a ser Tutui!"),P.x+8,P.y-16);return}
 if(bud.on){bud.on=false;P.inv=1.6;P.vy=-480;sfx('save');shake=.35;for(let i=0;i<3;i++)burst(bud.x,bud.y,['#f6ff8a','#ffffff','#9dff7a'][i],12,180);say(__("Lumi te salvou!"),P.x+8,P.y-16);return}
 die();
}

function breakWall(fx,dir,c){
 for(const x of[fx,fx+dir])for(let y=0;y<H;y++)if(tile(x,y)===c){M.g[y][x]='.';(M.broken=M.broken||[]).push([x,y]);burst(x*T+12,y*T+12,c==='R'?'#9a9590':'#2f7d3a',4,150);if(c==='V'&&Math.random()<.5)burst(x*T+12,y*T+12,'#e8e0c0',2,120)}
 score+=50;shake=.35;sfx('boom');say(c==='R'?__("Crash!"):__("Corta!"),fx*T+12,P.y-10);
}
function morph(to){if(P.dead)return;if(P.wcd>0){say(__("Boné recarregando..."),P.x+8,P.y-16);return}if(P.fcd>0)return;
 const nx=to||ORDER[(ORDER.indexOf(P.form)+1)%ORDER.length];if(nx===P.form)return;
 if(nx!=='tito'&&P.mount)dropMount();
 P.form=nx;P.fcd=.45;P.dash=0;P.roll=0;P.cool=0;P.hang=0;sfx('morph');shake=.15;
 burst(P.x+8,P.y+13,'#7dff9a',14,170);burst(P.x+8,P.y+13,'#e8fff2',10,120);say(FORM[nx].n+'!',P.x+8,P.y-18)}
function attack(){if(P.dead)return;
 if(P.mount==='nave'){if(P.cool>0)return;P.cool=.18;P.shotT=.1;M.fea.push({x:P.x+8+P.face*22,y:P.y+P.h-9,vx:P.face*600,t:0,k:'las'});sfx('zap');return}
 if(P.mount==='car'){if(P.cool>0)return;P.cool=.9;P.dash=.35;sfx('dash');burst(P.x+8-P.face*16,P.y+P.h-4,'rgba(220,220,220,.9)',8,90);return}
 if(P.espada>0){if(P.cool>0)return;P.slash=.22;P.slashHit=0;P.cool=.32;sfx('slash');return}
 if(P.form==='tito'){shoot();return}
 if(P.cool>0)return;
 if(P.form==='onca'){P.dash=.3;P.cool=.55;sfx('dash');burst(P.x+8,P.y+22,'rgba(255,255,255,.8)',8,100)}
 else if(P.form==='arara'){P.cool=.22;P.shotT=.12;M.fea.push({x:P.x+8+P.face*12,y:P.y+12,vx:P.face*430,t:0});sfx('feather')}
 else if(P.form==='tatu'){P.roll=1.3;P.cool=1.6;sfx('roll')}
 else if(P.form==='macaco'){if(M.ban.some(b=>b.who===(P===PT?0:1)))return;P.cool=.25;P.shotT=.14;M.ban.push({x:P.x+8+P.face*10,y:P.y+9,vx:P.face*480,dir:P.face,t:0,hb:0,who:P===PT?0:1});sfx('feather')}
 else if(P.form==='leao'){P.cool=1.3;P.roarT=.45;sfx('roar');shake=.45;M.roar.push({x:P.x+8+P.face*10,y:P.y+15,t:0});say(__("ROOOAR!"),P.x+8,P.y-18);
  for(const e of M.en){if(e.dead||e.fall)continue;const dx=e.x+e.w/2-(P.x+8),dy=e.y+e.h/2-(P.y+13);if(dx*dx+dy*dy<130*130){if(e.bub>0)popEnemy(e);else kill(e)}}
  const B=M.boss;if(M.arena&&B.hp>0&&!(B.dead>0)){const dx=B.x+B.w/2-(P.x+8),dy=B.y+B.h/2-(P.y+13);if(dx*dx+dy*dy<180*180)bossStrike('roar')}}
 if(P.form!=='tito'&&!(P.espada>0))P.cool*=1-.2*(UPG.bicho||0);
}
function shoot(){const ub=UPG.bolha||0;if(P.dead||P.cool>0||M.bub.length>=(HL?6:3)+ub*2)return;P.cool=.28;P.shotT=.14;const d=P.face,by=P.y+(P.mount==='cap'?0:P.mount==='tuc'?6:11),sp=ub?1.3:1,lf=ub?1.4:1;M.bub.push({x:P.x+8+d*14,y:by,vx:(d*270+P.vx*.3)*sp,t:0,life:1.05*lf,r:3});if(ub>=2)M.bub.push({x:P.x+8+d*10,y:by-8,vx:(d*230+P.vx*.3)*sp,t:-.05,life:1.05*lf,r:3});sfx('shoot')}
function trap(e){e.bub=1.7;e.vx=0;e.vy=0;score+=10;sfx('trap');burst(e.x+e.w/2,e.y+e.h/2,'rgba(200,240,255,.9)',8,90)}
function dropSword(e){if(e.k==='sword')M.items.push({k:'espada',x:e.x+e.w/2,y:e.y+e.h/2,got:0})}
function popEnemy(e){dropSword(e);e.bub=0;e.fall=1;e.vy=-170;e.fvx=(Math.random()-.5)*90;e.rot=0;const p=ED[e.k].pts;score+=p;sfx('pop');burst(e.x+e.w/2,e.y+e.h/2,'rgba(210,240,255,.95)',16,170);say('+'+p,e.x+e.w/2,e.y-6)}
function kill(e){dropSword(e);const p=ED[e.k].pts;e.dead=.8;e.vy=-120;score+=p;sfx('stomp');say('+'+p,e.x+e.w/2,e.y-8);burst(e.x+e.w/2,e.y+e.h/2,e.k==='ufo'?'#6dffb0':e.k==='dino'?'#7ad35e':'#d94a3a',10,140)}

function bossHit(){
 const B=M.boss;B.hp--;B.inv=1.1;shake=.3;sfx('boss');
 burst(B.x+B.w/2,B.y+8,'#fff',14,180);
 if(B.hp<=0){
  B.dead=2;score+=1000;shake=1;sfx('boom');say(__("Chefão derrotado! +1000"),B.x+B.w/2,B.y-14);
  for(let i=0;i<5;i++)burst(B.x+Math.random()*B.w,B.y+Math.random()*B.h,['#ffcf3f','#ff6f59','#fff'][i%3],12,220);
  for(const e of M.en)if(e.arena&&!e.dead)kill(e);
  M.shots.length=0;M.sweep=null;if(M.bq.length)M.nextBossT=2.4;else M.flagOn=true;
 }else say(B.hp+'×',B.x+B.w/2,B.y-12);
}

function bossKill(){const B=M.boss;B.hp=0;B.dead=2;score+=1500;shake=1;sfx('boom');say(__("Chefão derrotado! +1500"),B.x+B.w/2,B.y-14);
 for(let i=0;i<6;i++)burst(B.x+Math.random()*B.w,B.y+Math.random()*B.h,['#ffcf3f','#ff6f59','#fff'][i%3],12,220);
 for(const e of M.en)if(e.arena&&!e.dead)kill(e);
 M.shots.length=0;M.sweep=null;if(M.bq.length)M.nextBossT=2.4;else M.flagOn=true}
function bossStrike(kind){const B=M.boss;if(!B||B.hp<=0||B.dead>0||B.inv>0)return;
 if(!B.hpMode){if(kind==='bubble'||kind==='feather'||kind==='banana'){B.chip=(B.chip||0)+1;if(B.chip>=3){B.chip=0;bossHit()}else say((kind==='bubble'?__("Bolha "):__("Pena "))+B.chip+'/3',B.x+B.w/2,B.y-8)}else bossHit();return}
 const base={bubble:1,feather:1,banana:2,stomp:3,dash:4,roll:4,roar:3,sword:5}[kind]||1,dz=B.st==='daze';
 const dmg=dz?(kind==='stomp'?8:base*2):base;
 B.hp=Math.max(0,B.hp-dmg);B.inv=dz?.3:(kind==='bubble'||kind==='feather'?.1:.6);
 sfx(dz?'boss':'stomp');burst(B.x+B.w/2,B.y+B.h/3,dz?'#ffe14a':'#ffffff',dz?16:8,dz?200:120);say('-'+dmg,B.x+B.w/2,B.y-8);
 if(B.hp<=0){bossKill();return}
 if(!dz&&B.dazeBy.includes(kind)){B.st='daze';B.daze=3.2;shake=.3;sfx('dizzy');say(B.k==='snake'?__("A sucuri ficou tonta!"):__("O polvo ficou tonto!"),B.x+B.w/2,B.y-24)}
}
function stepFamily(dt){
 const D=M.dad;
 if(D&&D.st!=='done'){D.t+=dt;
  if(D.st==='wait'){if(!P.dead&&P.x>D.trig*T){D.st='in';D.x=camX-30;D.y=camY-20;sfx('save');shake=.3;say(__("Papai Herói chegou!"),P.x+8,P.y-26)}}
  else if(D.st==='in'){if(P.dead){D.st='out'}else{const dx=P.x+8-D.x,dy=P.y-22-D.y,ds=Math.hypot(dx,dy),sp=650*dt;D.face=dx>=0?1:-1;
    if(ds<=sp+3){D.st='carry';if(P.mount)dropMount();P.hang=0;P.dash=0;P.roll=0;say(__("Segura, filho!"),D.x,D.y-14);sfx('mount')}else{D.x+=dx/ds*sp;D.y+=dy/ds*sp}}}
  else if(D.st==='carry'){D.face=1;D.y+=(6.5*T-D.y)*Math.min(1,dt*3);D.x+=240*dt;
   for(const e of M.en){if(e.dead||e.fall)continue;if(Math.abs(e.x+e.w/2-D.x)<44&&Math.abs(e.y+e.h/2-(D.y+24))<60){kill(e);burst(e.x+e.w/2,e.y,'#ffcf3f',8,140)}}
   if(D.x>D.end*T){D.st='out';D.ok=1;P.vy=-220;P.shield=1;P.inv=1;say(__("Vai, campeão! Te vejo no colégio!"),D.x,D.y-16);sfx('item');burst(P.x+8,P.y+10,'#ffcf3f',14,160)}}
  else if(D.st==='out'){D.face=1;D.x+=170*dt;D.y-=240*dt;if(D.y<camY-90)D.st='done'}}
 const Mo=M.mom;
 if(Mo&&Mo.st==='wait'&&!P.dead&&Math.abs(P.x+8-Mo.x)<34){Mo.st='given';lives=Math.min(5,lives+1);P.shield=1;sfx('life');burst(Mo.x,12*T,'#ff7ab8',16,170);say(__("Toma a lancheira, filho!"),Mo.x,13*T-48);say(__("+1 vida e escudo"),P.x+8,P.y-30)}
}
function stepBoss(dt){
 const B=M.boss,bx0=M.A*T,bx1=M.W*T,fl=13*T;
 B.t+=dt;B.inv=Math.max(0,B.inv-dt);
 if(B.dead>0){B.dead-=dt;if(B.k==='mother'){B.y+=60*dt;if(Math.random()<.4)burst(B.x+Math.random()*B.w,B.y+B.h/2,'#888',1,60)}return}
 if(!M.arena||B.hp<=0)return;
 B.stT-=dt;
 const toP=(P.x+8)>(B.x+B.w/2)?1:-1;
 if(B.k==='queen'){
  if(B.st==='walk'){B.vx=B.dir*62;if(B.stT<=0){B.st='spawn';B.stT=1;B.vx=0}}
  else{B.vx=0;if(B.stT<=0){const n=M.en.filter(e=>e.arena&&!e.dead).length;if(n<4){for(const d of[-1,1]){const e=mkEnemy('ant',B.x+B.w/2-10,fl,1);e.dir=d;e.vy=-300;M.en.push(e)}sfx('zap');say(__("Formigas!"),B.x+B.w/2,B.y-10)}B.st='walk';B.stT=2.6+Math.random()*1.5;B.dir=toP}}
  B.vy=Math.min(B.vy+1900*dt,900);move(B,dt);
  if(B.x<bx0){B.x=bx0;B.dir=1}if(B.x+B.w>bx1){B.x=bx1-B.w;B.dir=-1}if(B.hx)B.dir*=-1;
 }else if(B.k==='rex'){
  if(B.st==='walk'){B.dir=toP;B.vx=B.dir*55;if(B.stT<=0){B.st='roar';B.stT=.8;shake=.6;sfx('roar');say(__("RAAAWR!"),B.x+B.w/2,B.y-12)}}
  else if(B.st==='roar'){B.vx=0;if(B.stT<=0){B.st='charge';B.dir=toP}}
  else if(B.st==='charge'){B.vx=B.dir*330;if(Math.random()<.5)parts.push({x:B.x+B.w/2-B.dir*24,y:fl-2,vx:-B.dir*60,vy:-60,life:.4,c:'rgba(255,230,200,.8)'})}
  else{B.vx=0;if(B.stT<=0){B.st='walk';B.stT=1.8+Math.random()}}
  B.vy=Math.min(B.vy+1900*dt,900);move(B,dt);
  let wallHit=B.hx;
  if(B.x<bx0){B.x=bx0;wallHit=1}if(B.x+B.w>bx1){B.x=bx1-B.w;wallHit=1}
  if(B.st==='charge'&&wallHit){B.st='stun';B.stT=1.5;shake=.5;sfx('boom');burst(B.x+(B.dir>0?B.w:0),B.y+20,'#c98a4c',14,200)}
 }else if(B.k==='snake'){
  B.daze=Math.max(0,B.daze-dt);
  B.ax+=(Math.max(bx0+9*T,Math.min(bx1-3*T,P.x+170))-B.ax)*Math.min(1,dt*.5);
  let tx=B.x,ty=B.y,sp=4;const hx=B.x+B.w/2,hy=B.y+B.h/2;
  if(B.st==='enter'){tx=B.ax-60;ty=fl-130;if(B.stT<=0){B.st='sway';B.stT=1.6}}
  else if(B.st==='sway'){B.dir=(P.x+8)>hx?1:-1;tx=B.ax-70+Math.sin(B.t*1.5)*30;ty=fl-135+Math.sin(B.t*2.2)*10;
   if(B.stT<=0){const r=Math.random();
    if(r<.45){B.st='warn';B.stT=.6;sfx('hiss')}
    else if(r<.75){B.st='spit';B.stT=.9;sfx('hiss');for(let i=0;i<3;i++)M.shots.push({x:hx,y:hy,vx:(P.x+8-hx)*(.7+i*.25)/1.2,vy:-250-i*40,c:'venom'})}
    else{B.st='tail';B.stT=1.2;const left=(P.x+8)<(bx0+bx1)/2;M.sweep={x:left?bx1+30:bx0-30,dir:left?-1:1};say(__("Cuidado com o rabo! Pule!"),P.x+8,P.y-24)}}}
  else if(B.st==='warn'){tx=B.ax-40;ty=fl-158;if(B.stT<=0){B.st='strike';B.sx=Math.max(bx0,Math.min(bx1-B.w,P.x+8-B.w/2));B.sy=fl-B.h}}
  else if(B.st==='strike'){tx=B.sx;ty=B.sy;sp=11;if(Math.abs(B.x-tx)<6&&Math.abs(B.y-ty)<6){B.st='recover';B.stT=1.4;shake=.45;sfx('boom');burst(hx,fl-2,'#d9c08a',16,200)}}
  else if(B.st==='recover'){tx=B.sx;ty=B.sy;if(B.stT<=0){B.st='sway';B.stT=1.8}}
  else if(B.st==='daze'){ty=fl-B.h;if(B.daze<=0){B.st='sway';B.stT=1.2}}
  else{tx=B.ax-60;ty=fl-130;if(B.stT<=0){B.st='sway';B.stT=1.6+Math.random()}}
  B.x+=(tx-B.x)*Math.min(1,dt*sp);B.y+=(ty-B.y)*Math.min(1,dt*sp);
  if(M.sweep){const w=M.sweep;w.x+=w.dir*300*dt;if(w.x<bx0-60||w.x>bx1+60)M.sweep=null;else if(!P.dead&&P.y+P.h>fl-16&&Math.abs(P.x+8-w.x)<16)hurt()}
 }else if(B.k==='octo'){
  B.daze=Math.max(0,B.daze-dt);
  let tx=B.x,ty=B.y,sp=2;const hx=B.x+B.w/2,hy=B.y+B.h/2;
  if(B.st==='float'){tx=Math.max(bx0,Math.min(bx1-B.w,P.x+8-B.w/2+Math.sin(B.t*.8)*80));ty=5*T+Math.sin(B.t*1.7)*14;
   if(B.stT<=0){if(Math.random()<.5){B.st='ink';B.stT=.9;sfx('zap');const a0=Math.atan2(P.y+13-hy,P.x+8-hx);for(let i=-2;i<=2;i++)M.shots.push({x:hx,y:hy+10,vx:Math.cos(a0+i*.28)*115,vy:Math.sin(a0+i*.28)*115,ng:1,c:'ink'})}
    else{B.st='warn';B.stT=.7;sfx('hiss')}}}
  else if(B.st==='ink'){if(B.stT<=0){B.st='float';B.stT=2.2}}
  else if(B.st==='warn'){ty=B.y-12*dt*10;if(B.stT<=0){B.st='slam';B.sx=Math.max(bx0,Math.min(bx1-B.w,P.x+8-B.w/2))}}
  else if(B.st==='slam'){tx=B.sx;ty=fl-B.h;sp=8;if(Math.abs(B.y-ty)<5){B.st='recover';B.stT=1.5;shake=.4;sfx('boom');burst(hx,fl-2,'#e0c088',16,200)}}
  else if(B.st==='recover'){ty=fl-B.h;if(B.stT<=0){B.st='float';B.stT=2}}
  else if(B.st==='daze'){ty=fl-B.h-8;sp=1.5;if(B.daze<=0){B.st='float';B.stT=1.5}}
  B.x+=(tx-B.x)*Math.min(1,dt*sp);B.y+=(ty-B.y)*Math.min(1,dt*sp);
 }else{
  const cxm=bx0+AW*T/2;
  if(B.st==='fly'){B.x+=((cxm+Math.sin(B.t*.7)*150-B.w/2)-B.x)*Math.min(1,dt*2);B.y+=((4.5*T)-B.y)*Math.min(1,dt*2);
   B.shotT-=dt;if(B.shotT<=0){M.shots.push({x:B.x+B.w/2,y:B.y+B.h,vy:40});B.shotT=.7+.25*B.hp;sfx('zap')}
   if(B.stT<=0){B.st='low';B.stT=3.6}}
  else{B.x+=((P.x+8-B.w/2)-B.x)*Math.min(1,dt*.6);B.y+=((fl-78)-B.y)*Math.min(1,dt*2.5);
   if(B.x<bx0)B.x=bx0;if(B.x+B.w>bx1)B.x=bx1-B.w;
   if(B.stT<=0){B.st='fly';B.stT=5.5}}
 }
 // contato com o jogador (e com o ajudante)
 bossTouch(B);if(HL)withHelper(()=>bossTouch(B));
}
function bossTouch(B){
 if(!P.dead&&hit(P,B)&&(P.dash>0||P.roll>0)){bossStrike(P.dash>0?'dash':'roll');P.vx=-P.face*260;P.vy=-300;P.dash=0;P.roll=0}
 else if(!P.dead&&hit(P,B)){
  const top=P.vy>0&&P.y+P.h-B.y<18;
  if(top&&B.inv<=0){P.vy=-600;P.air=0;bossStrike('stomp')}
  else if(B.k==='mother'){if(!top&&P.vy<0)P.vy=150}
  else if(B.inv<=0&&B.st!=='stun'&&B.st!=='daze'&&B.st!=='recover')hurt();
 }
}

function touchE(e){
  if(!P.dead&&e.cd<=0&&hit(P,e)&&(P.dash>0||P.roll>0)){e.cd=.3;kill(e);return true}
  if(!P.dead&&e.cd<=0&&hit(P,e)){
   const top=e.k!=='jelly'&&P.vy>0&&P.y+P.h-e.y<(e.k==='dino'?16:14);
   if(top){e.hp--;e.cd=.3;P.vy=e.k==='dino'?-520:-440;P.air=0;if(e.hp<=0)kill(e);else{e.stun=1;sfx('stomp');say(__("Mais uma!"),e.x+e.w/2,e.y-8)}}
   else if((P.mount==='cap'||P.mount==='car')&&e.k!=='ufo'){e.cd=.4;if(e.hp>1&&P.mount==='cap'){e.hp--;e.stun=1;e.x+=P.face*20;sfx('stomp')}else{kill(e);say('+'+ED[e.k].pts,e.x+e.w/2,e.y-8)}}
   else if(e.k==='dino'&&e.stun>0){}
   else hurt();
  }
  return false
}
function touchAll(e){if(touchE(e))return true;if(HL&&!HL.dead&&!e.dead&&!e.fall)return withHelper(()=>touchE(e));return false}
function stepPlayer(dt){
 P.hintT=Math.max(0,(P.hintT||0)-dt);
 if(P.dead){
  P.vy+=1900*dt;P.y+=P.vy*dt;P.dead-=dt;
  if(P.dead<=0){
   if(lives<=0){gameOver();return true}
   if(P!==PT){place(PT.x-14,Math.max(0,PT.y-12));P.inv=2;return false}
   if(M.arena&&M.boss.hp>0)resetArena();
   if(M.dad&&!M.dad.ok)M.dad.st='wait';
   if(cp)place(cp.x,cp.y);else place(2*T+4,(LV[lvl].sy||13)*T-P.h);
  }
 }else if(P===PT&&M.dad&&M.dad.st==='carry'){const D=M.dad;P.x=D.x-8;P.y=D.y+21;P.vx=0;P.vy=0;P.face=1;P.on=false;P.anim+=dt*4
 }else{
  if(qp){qp=false;morph()}
  if(qsel){const q=qsel;qsel=null;morph(q)}
  if(fp){fp=false;attack()}
  P.cool=Math.max(0,P.cool-dt);P.shotT=Math.max(0,P.shotT-dt);P.fcd=Math.max(0,P.fcd-dt);P.wcd=Math.max(0,P.wcd-dt);P.dash=Math.max(0,P.dash-dt);P.roll=Math.max(0,P.roll-dt);
  if(P.espada>0){P.espada=Math.max(0,P.espada-dt);if(P.espada<=0)say(__("A espada voltou para o rio"),P.x+8,P.y-16)}
  if(P.slash>0){P.slash-=dt;const x1=P.face>0?P.x+8:P.x+8-38,x2=x1+38,y1=P.y-6,y2=P.y+32;
   for(const e of M.en){if(e.dead||e.fall||e.bub>0)continue;if(e.x<x2&&e.x+e.w>x1&&e.y<y2&&e.y+e.h>y1)kill(e)}
   const B=M.boss;if(!P.slashHit&&M.arena&&B.hp>0&&!(B.dead>0)&&B.x<x2&&B.x+B.w>x1&&B.y<y2&&B.y+B.h>y1){P.slashHit=1;bossStrike('sword')}}
  const L=keys.l||tch.l,R=keys.r||tch.r,J=keys.j||tch.j;P.jh=J;
  const d=(R?1:0)-(L?1:0);if(d)P.face=d;
  const wet=!!(M.water&&P.x+8>=M.water.x0*T&&P.y+13>M.water.top);
  const spd=(P.mount==='car'?340:P.mount==='cap'?270:P.roll>0?330:FORM[P.form].sp)*(wet&&!(P.dash>0)&&!(P.roll>0)?.72:1);
  P.hangCd=Math.max(0,P.hangCd-dt);P.swing=Math.max(0,P.swing-dt);P.roarT=Math.max(0,P.roarT-dt);
  {let tgt=d?d*spd:(P.roll>0?P.face*330:0);if(P.swing>0&&d!==-P.face)tgt=P.face*Math.max(spd,340);P.vx+=(tgt-P.vx)*Math.min(1,dt*(P.on?14:7))}
  if(P.dash>0){P.vx=P.face*520;P.vy=Math.min(P.vy,60);if(Math.random()<.5)parts.push({x:P.x+8-P.face*10,y:P.y+18+Math.random()*6,vx:-P.face*80,vy:-20,life:.25,c:'rgba(255,255,255,.7)'})}
  P.rang+=Math.abs(P.vx)*dt/9;
  if(P.mount==='car'&&P.on&&Math.abs(P.vx)>60&&Math.random()<.25)parts.push({x:P.x+8-P.face*17,y:P.y+P.h-5,vx:-P.face*40,vy:-30,g:-20,life:.5,c:'rgba(230,230,230,.8)'});
  if(P.on){P.coy=.1;P.air=0}else P.coy-=dt;
  if(jp){P.buf=.13;jp=false}else P.buf-=dt;
  const flying=!wet&&(P.mount==='tuc'||P.mount==='nave'||P.jet>0||(P.form==='arara'&&!P.mount));
  if(P.hang&&(P.form!=='macaco'||P.mount))P.hang=0;
  if(P.form==='macaco'&&!P.mount&&!wet&&!P.hang&&!P.on&&P.hangCd<=0){const tx=Math.floor((P.x+8)/T);for(let yy=Math.floor(P.y/T);yy<=Math.floor((P.y+12)/T);yy++)if(tile(tx,yy)==='L'){P.hang=1;P.hgx=tx*T+12;P.vy=0;P.vx=0;P.swing=0;sfx('mount');burst(P.hgx,P.y,'#7ad35e',5,60);break}}
  if(P.hang){
   P.vx=0;P.vy=0;P.x+=(P.hgx-8-P.x)*Math.min(1,dt*20);
   if(P.buf>0){P.hang=0;P.hangCd=.2;P.swing=.55;P.vy=-600;P.vx=P.face*340;P.buf=0;sfx('jump');burst(P.x+8,P.y,'#7ad35e',6,80)}
  }else if(wet){
   if(P.buf>0){P.vy=-240;P.buf=0;sfx('swim');for(let i=0;i<4;i++)parts.push({x:P.x+8+(Math.random()-.5)*10,y:P.y+18,vx:(Math.random()-.5)*30,vy:-40,g:-50,life:.8,c:'rgba(220,245,255,.85)'})}
   if(J)P.vy=Math.max(P.vy-500*dt,-170);
   P.vy=Math.min(P.vy+520*dt,150);
   if(Math.random()<.03)parts.push({x:P.x+8+P.face*5,y:P.y+5,vx:0,vy:-30,g:-40,life:1,c:'rgba(220,245,255,.8)'});
  }else if(flying){
   if(P.buf>0){P.buf=0;if(P.mount==='tuc')sfx('flap')}
   if(J)P.vy=Math.max(P.vy-2800*dt,-280);
   P.vy=Math.min(P.vy+700*dt,260);
   if(J&&P.jet>0&&Math.random()<.6)parts.push({x:P.x+(P.face>0?0:16),y:P.y+18,vx:(Math.random()-.5)*40,vy:160,life:.25,c:Math.random()<.5?'#ffcf3f':'#ff6f59'});
   if(P.mount==='tuc'||P.mount==='nave'){P.fly-=M.cre?0:dt;if(P.fly<=0){const k=P.mount;dropMount();say(k==='nave'?__("A nave voltou para o espaço!"):__("Tchau, tucano!"),P.x+8,P.y-14)}}
   if(P.mount==='nave'&&Math.random()<.5)parts.push({x:P.x+8-P.face*18,y:P.y+P.h-9,vx:-P.face*90,vy:(Math.random()-.5)*30,life:.25,c:Math.random()<.5?'#ffcf3f':'#ff6f59'});
  }else{
   if(P.buf>0&&P.coy>0){P.vy=-(P.mola>0?820:P.mount==='car'?700:FORM[P.form].jp)*(1+.05*(UPG.pulo||0));P.buf=0;P.coy=0;sfx(P.mola>0?'boing':'jump');if(P.mola>0)for(let i=0;i<5;i++)parts.push({x:P.x+8+(Math.random()-.5)*14,y:P.y+P.h,vx:(Math.random()-.5)*120,vy:-40-Math.random()*60,life:.5,c:i%2?'#ffd23f':'#fff'});burst(P.x+8,P.y+P.h,P.mola>0?'#8ee35f':'rgba(255,255,255,.8)',6,70)}
   else if(P.buf>0&&P.mount==='cap'&&P.air<1){P.air++;P.vy=-(P.mola>0?720:600);P.buf=0;sfx('jump');burst(P.x+8,P.y+P.h,'#c08a55',8,90)}
   let g=1900;if(P.vy<0&&!J&&!(P.swing>0)&&P.form!=='leao')g*=2.4;
   P.vy=Math.min(P.vy+g*dt,950);
  }
  const was=P.on;move(P,dt);
  {const o=P===PT?HL:PT;if(o&&!o.dead&&!P.dead&&!P.hang&&P.vy>=0&&P.x+P.w>o.x+3&&P.x<o.x+o.w-3){const pb=P.y+P.h;if(pb>=o.y&&pb-P.vy*dt-1<=o.y+3){P.y=o.y-P.h;P.vy=0;P.on=true;P.air=0;if(o.vx)P.x+=o.vx*dt}}}
  if(P.hx){const fx=P.hx>0?Math.floor((P.x+P.w+1)/T):Math.floor((P.x-1)/T),y0=Math.floor(P.y/T),y1=Math.floor((P.y+P.h-1)/T);let wc=null;
   for(let ty=y0;ty<=y1;ty++){const k=tile(fx,ty);if(k==='R'||k==='V'){wc=k;break}}
   if(!wc&&LV[lvl].need==='leao'&&P.form!=='leao'&&P.on&&!(P.hintT>0)){P.hintT=3;say(__("Paredão alto! No boné mágico, vire LEÃO"),P.x+8,P.y-20)}
   if(wc){if((wc==='R'&&P.roll>0)||(wc==='V'&&P.dash>0))breakWall(fx,P.hx,wc);
    else if(!(P.hintT>0)){P.hintT=2.5;say(wc==='R'?__("Pedra rachada! No boné mágico, vire TATU e role"):__("Cipó de espinhos! No boné mágico, vire ONÇA e ataque"),P.x+8,P.y-20)}}}
  if(P.y<0){P.y=0;if(P.vy<0)P.vy=0}
  if(M.arena&&M.boss.hp>0&&P.x<M.A*T){P.x=M.A*T;P.vx=Math.max(0,P.vx)}
  if(P.on&&!was)burst(P.x+8,P.y+P.h,'rgba(255,255,255,.6)',3,40);
  P.anim+=Math.abs(P.vx)*dt*.06;
  P.mag=Math.max(0,P.mag-dt);P.mola=Math.max(0,P.mola-dt);P.jet=Math.max(0,P.jet-dt);P.inv=Math.max(0,P.inv-dt);
  const x0=Math.floor((P.x+3)/T),x1=Math.floor((P.x+P.w-3)/T),ty=Math.floor((P.y+P.h-1)/T);
  for(let tx=x0;tx<=x1;tx++)if(tile(tx,ty)==='^'&&P.y+P.h>ty*T+T*.45&&!(P.roll>0)){hurt();if(!P.dead&&P.inv>0)P.vy=Math.min(P.vy,-480);break}
  if(P.y>H*T+30)die();
  const pcx=P.x+8,pcy=P.y+11;
  for(const c of M.coins){if(c.got)continue;
   if(P.mag>0){const dx=pcx-c.x,dy=pcy-c.y,ds=Math.hypot(dx,dy);if(ds<130&&ds>0){const s=Math.min(ds,420*dt);c.x+=dx/ds*s;c.y+=dy/ds*s}}
   if(Math.abs(c.x-pcx)<14&&Math.abs(c.y-pcy)<18){c.got=1;coinsGot++;score+=10;addCoin();sfx('coin');burst(c.x,c.y,'#ffd84a',6,90)}}
  for(const it of M.items){if(it.got)continue;
   if(Math.abs(it.x-pcx)<18&&Math.abs(it.y-pcy)<20){it.got=1;score+=50;sfx('item');burst(it.x,it.y,'#fff',12,140);say(ITEM[it.k].n+'!',it.x,it.y-18);
    if(it.k==='lumi'){if(bud.on){lives=Math.min(5,lives+1);sfx('life');say(__("+1 vida!"),it.x,it.y-30)}else{bud.on=true;bud.x=it.x;bud.y=it.y}}
    else if(it.k==='esc')P.shield=1;else P[it.k]=ITEM[it.k].d*(1+.4*(UPG.poder||0))*(M.cre?5:1);}}
  if(!P.mount&&P.form==='tito'){for(let i=0;i<M.mounts.length;i++){const m=M.mounts[i];
   if(m.gone||m.cool>0)continue;
   if(P.x<m.x+m.w&&P.x+P.w>m.x&&P.y<m.y+m.h+4&&P.y+P.h>m.y){
    P.mount=m.k;M.mounts.splice(i,1);sfx('mount');burst(pcx,pcy,'#ffcf3f',12,140);
    if(m.k==='tuc'){P.fly=TUC_TIME;P.vy=-200;say(__("Voa, tucano!"),pcx,P.y-16)}else if(m.k==='nave'){P.fly=NAVE_TIME;P.vy=-200;sfx('zap');say(__("Nave espacial! X atira laser"),pcx,P.y-16)}else if(m.k==='car'){P.vy=-200;say(__("Vrum vrum! X dá turbo"),pcx,P.y-16)}else{P.vy=-250;say(__("Cavalinho!"),pcx,P.y-16)}
    break}}}
  for(const c of M.cps)if(!c.on&&P.x>c.x*T){c.on=1;cp={x:c.x*T+4,y:13*T-PT.h};sfx('cp');burst(c.x*T+12,12*T,'#ffcf3f',10,120);say(__("Bandeira! Se cair, volta daqui"),c.x*T+12,12*T-30)}
  if(!M.arena&&M.boss.hp>0&&P.x>(M.A+2)*T){M.arena=true;cp={x:(M.A+1)*T,y:13*T-P.h};sfx('boss');shake=.5;say(BN[M.boss.k]+'!',P.x+8,P.y-20)}
  if(M.flagOn&&M.flagH>=1&&P.x+P.w>M.flag+8){levelClear();return true}
 }
 return false
}
function step(dt){
 time+=dt;shake=Math.max(0,shake-dt);if(M.hintT>0)M.hintT-=dt;
 if(stepPlayer(dt))return;
 if(HL&&state==='play'&&withHelper(()=>stepPlayer(dt)))return;
 stepTeam(dt);
 if(M.flagOn)M.flagH=Math.min(1,M.flagH+dt*.8);
 if(M.nextBossT>0){M.nextBossT-=dt;if(M.nextBossT<=0&&M.bq.length){M.boss=makeBoss(M.bq.shift(),M.A);sfx('roar');shake=.8;say(BN[M.boss.k]+'!',M.A*T+VW/2,13*T-160)}}
 for(let i=M.mounts.length-1;i>=0;i--){const m=M.mounts[i];m.t+=dt;
  if(m.k==='cap'||m.k==='car'){m.cool=Math.max(0,m.cool-dt);if(m.cool<=0)m.vx*=Math.max(0,1-dt*6);m.vy=Math.min(m.vy+1900*dt,900);move(m,dt);if(m.hx)m.vx=-m.vx;if(m.y>H*T+40)M.mounts.splice(i,1)}
  else if(m.gone){m.y-=90*dt;m.x+=m.face*110*dt;if(m.y<-40)M.mounts.splice(i,1)}
  else m.y=m.hy+Math.sin(m.t*3)*5;
 }
 for(const e of M.en){
  if(e.dead>0){e.dead-=dt;if(e.k==='ufo'){e.y+=140*dt}continue}
  if(e.dead<0)continue;
  if(e.fall){e.vy+=1400*dt;e.y+=e.vy*dt;e.x+=e.fvx*dt;e.rot+=dt*9;if(e.y>H*T+60)e.dead=-1;continue}
  if(e.bub>0){e.t+=dt;e.bub-=dt;e.y-=38*dt;e.x+=Math.sin(e.t*3)*14*dt;if((!P.dead&&hit(P,e))||(HL&&!HL.dead&&hit(HL,e)))e.bub=0;if(e.bub<=0)popEnemy(e);continue}
  if(e.x<camX-220||e.x>camX+VW+220)continue;
  e.t+=dt;e.cd=Math.max(0,e.cd-dt);e.stun=Math.max(0,e.stun-dt);
  if(e.k==='ufo'){e.x=e.x0+Math.sin(e.t*.8)*70;e.y=e.y0+Math.sin(e.t*2.2)*10;e.dir=Math.cos(e.t*.8)>0?1:-1}
  else if(e.k==='jelly'){e.y=e.y0+Math.sin(e.t*1.4)*34;e.x=e.x0+Math.sin(e.t*.45)*22}
  else if(e.k==='octo'){e.y=e.y0+Math.sin(e.t*2)*18;e.x=e.x0+Math.sin(e.t*.7)*46;e.dir=P.x>e.x?1:-1;
   e.cdS=(e.cdS==null?2:e.cdS)-dt;if(e.cdS<=0&&!P.dead&&Math.abs(P.x-e.x)<240){e.cdS=2.6;const dx=P.x+8-(e.x+e.w/2),dy=P.y+13-(e.y+e.h/2),dd=Math.hypot(dx,dy)||1;M.shots.push({x:e.x+e.w/2,y:e.y+e.h/2,vx:dx/dd*100,vy:dy/dd*100,ng:1,c:'ink'})}}
  else if(e.k==='sword'){const near=!P.dead&&Math.abs(P.y+13-(e.y+e.h/2))<26&&Math.abs(P.x-e.x)<190;
   if(near&&!e.charge){e.charge=1;e.dir=P.x>e.x?1:-1}
   e.x+=e.dir*(e.charge?240:80)*dt;
   if(e.x<e.x0-120){e.dir=1;e.charge=0}if(e.x>e.x0+120){e.dir=-1;e.charge=0}
   if(wall(Math.floor((e.x+(e.dir>0?e.w:0))/T),Math.floor((e.y+e.h/2)/T))){e.dir*=-1;e.charge=0}
   e.y=e.y0+Math.sin(e.t*2)*4}
  else{
   let sp=ED[e.k].sp;e.angry=0;
   if(e.k==='dino'&&!P.dead){const dx=P.x-e.x;if(Math.abs(dx)<170&&Math.abs(P.y-e.y)<50){e.dir=dx>0?1:-1;sp=115;e.angry=1}}
   e.vx=e.stun>0?0:e.dir*sp;
   if(e.on&&e.vx){const fx=e.dir>0?Math.floor((e.x+e.w+1)/T):Math.floor((e.x-1)/T);
    if(!stand(fx,Math.floor((e.y+e.h+1)/T))||tile(fx,Math.floor((e.y+e.h-1)/T))==='^'){if(e.angry)e.vx=0;else{e.dir*=-1;e.vx=e.dir*sp}}}
   e.vy=Math.min(e.vy+1900*dt,900);
   move(e,dt);
   if(e.hx)e.dir*=-1;
   if(e.arena){if(e.x<M.A*T){e.x=M.A*T;e.dir=1}}
  }
  if(e.y>H*T+40){e.dead=-1;continue}
  if(touchAll(e))continue;
 }
 stepBoss(dt);stepFamily(dt);stepHelperHost(dt);
 // bolhas
 for(let i=M.bub.length-1;i>=0;i--){const b=M.bub[i];b.t+=dt;b.x+=b.vx*dt;b.vx*=Math.max(0,1-dt*.7);b.y+=(Math.sin(b.t*9)*22-14)*dt;b.r=Math.min(8,3+b.t*34);
  let pop=b.t>b.life||wall(Math.floor(b.x/T),Math.floor(b.y/T))?1:0;
  if(!pop)for(const e of M.en){if(e.dead||e.bub>0||e.fall)continue;if(b.x>e.x-b.r&&b.x<e.x+e.w+b.r&&b.y>e.y-b.r&&b.y<e.y+e.h+b.r){trap(e);pop=2;break}}
  const B=M.boss;
  if(!pop&&M.arena&&B.hp>0&&!(B.dead>0)&&b.x>B.x-b.r&&b.x<B.x+B.w+b.r&&b.y>B.y-b.r&&b.y<B.y+B.h+b.r){pop=1;bossStrike('bubble')}
  if(pop){M.bub.splice(i,1);if(pop===1){burst(b.x,b.y,'rgba(200,240,255,.9)',6,80);sfx('pop')}}}
 // penas da arara
 for(let i=M.fea.length-1;i>=0;i--){const f=M.fea[i];f.t+=dt;f.x+=f.vx*dt;
  let gone=f.t>.75||wall(Math.floor(f.x/T),Math.floor(f.y/T));
  if(!gone)for(const e of M.en){if(e.dead||e.fall)continue;if(f.x>e.x-3&&f.x<e.x+e.w+3&&f.y>e.y-4&&f.y<e.y+e.h+4){if(e.bub>0)popEnemy(e);else kill(e);gone=true;break}}
  const B=M.boss;
  if(!gone&&M.arena&&B.hp>0&&!(B.dead>0)&&f.x>B.x&&f.x<B.x+B.w&&f.y>B.y&&f.y<B.y+B.h){gone=true;bossStrike('feather')}
  if(gone)M.fea.splice(i,1)}
 // banana do macaco (vai e volta)
 for(let i=M.ban.length-1;i>=0;i--){const b=M.ban[i],own=b.who&&HL?HL:PT;b.t+=dt;
  if(b.t<.5&&!b.back){b.x+=b.vx*dt;b.vx-=b.dir*800*dt;if(wall(Math.floor(b.x/T),Math.floor(b.y/T)))b.back=1}
  else{const k=Math.min(1,dt*6.5);b.x+=(own.x+8-b.x)*k;b.y+=(own.y+10-b.y)*k}
  for(const e of M.en){if(e.dead||e.fall)continue;if(b.x>e.x-5&&b.x<e.x+e.w+5&&b.y>e.y-7&&b.y<e.y+e.h+7){if(e.bub>0)popEnemy(e);else kill(e)}}
  const B=M.boss;if(!b.hb&&M.arena&&B.hp>0&&!(B.dead>0)&&b.x>B.x&&b.x<B.x+B.w&&b.y>B.y&&b.y<B.y+B.h){b.hb=1;bossStrike('banana')}
  if((b.t>.5&&Math.hypot(b.x-own.x-8,b.y-own.y-10)<14)||b.t>2.4||own.dead)M.ban.splice(i,1)}
 for(let i=M.roar.length-1;i>=0;i--){M.roar[i].t+=dt;if(M.roar[i].t>.5)M.roar.splice(i,1)}
 // Lumi segue o Tutui
 bud.t+=dt;{const tx=P.x+8-P.face*18,ty=P.y-10+Math.sin(bud.t*3)*5;bud.x+=(tx-bud.x)*Math.min(1,dt*5);bud.y+=(ty-bud.y)*Math.min(1,dt*5)}
 for(let i=M.shots.length-1;i>=0;i--){const s=M.shots[i];s.t=(s.t||0)+dt;if(!s.ng)s.vy=Math.min(s.vy+420*dt,420);s.y+=s.vy*dt;s.x+=(s.vx||0)*dt;if(s.ng&&(s.t>3.2||wall(Math.floor(s.x/T),Math.floor(s.y/T)))){M.shots.splice(i,1);continue}
  if(!P.dead&&Math.abs(s.x-(P.x+8))<12&&Math.abs(s.y-(P.y+11))<14){M.shots.splice(i,1);hurt();continue}
  if(HL&&!HL.dead&&Math.abs(s.x-(HL.x+8))<12&&Math.abs(s.y-(HL.y+11))<14){M.shots.splice(i,1);withHelper(hurt);continue}
  if(s.y>=13*T-5){M.shots.splice(i,1);burst(s.x,13*T-4,'#6dffb0',8,120);sfx('boom')}}
 for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.vy+=(p.g!=null?p.g:900)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;if(p.life<=0)parts.splice(i,1)}
 for(let i=floats.length-1;i>=0;i--){const f=floats[i];f.y-=30*dt;f.life-=dt;if(f.life<=0)floats.splice(i,1)}
 const lo=M.arena?Math.min(M.A*T,M.W*T-VW):0,tx=Math.max(lo,Math.min(M.W*T-VW,P.x-VW*.4));
 const GH=VH-PB,ty=GH>=H*T?H*T-GH:M.arena?H*T-GH:Math.max(0,Math.min(H*T-GH,P.y-GH*.55));
 camX+=(tx-camX)*Math.min(1,dt*(M.arena?3:8));camY+=(ty-camY)*Math.min(1,dt*5);
}

function saveBest(){try{saveShop()}catch(e){}if(score>best){best=score;try{localStorage.setItem('tito-best',best)}catch(e){}$('best').textContent=best}}

function levelClear(){
 const bonus=Math.max(0,Math.round((300-time)*10));score+=bonus;sfx('win');saveBest();
 const s=Math.floor(time);
 if(lvl<NLV-1){if(NET.role!=='guest')try{localStorage.setItem('tutui-save',JSON.stringify({lvl:lvl+1,score,lives,conts}))}catch(e){}state='clear';showOv(__("Fase concluída!"),__t([""," "," "," moedas · ",":"," · bônus +",". Pontuação: ","."],LV[lvl].boss?__("Você venceu ")+BN[[].concat(LV[lvl].boss).slice(-1)[0]]+'!':__("Você atravessou a ")+LV[lvl].name+'!',(LV.length-1-lvl>1?__("Faltam N fases até o colégio."):__("Falta 1 fase até o colégio.")).replace('N',LV.length-1-lvl),coinsGot,Math.floor(s/60),String(s%60).padStart(2,'0'),bonus,score),__("Próxima fase"),()=>PLAT.mid(()=>startLevel(lvl+1)),__("Lojinha"),()=>menuShop(()=>PLAT.mid(()=>startLevel(lvl+1))));PLAT.happy();if(coinsGot>0&&NET.role!=='guest'){const n=coinsGot;offerReward(__("Assistir e ganhar +")+n+__(" moedas"),()=>{WAL+=n;saveShop();sfx('life');$('ovP').textContent+=__(" Você ganhou +")+n+__(" moedas!")})}}
 else{state='win';showOv(__("Chegou ao colégio!"),__t(["Tutui passou pelos cipós e pela savana, venceu a Formiga Rainha, o Polvo Gigante, o T-Rex, a Nave-mãe e a Sucuri Gigante e chegou bem na hora do sinal. O papai e a mamãe estavam na porta esperando por ele. Pontuação final: ",". Recorde: ","."],score,best),__("Jogar de novo"),newGame);ovM.hidden=false}
}
function gameOver(){state='over';saveBest();const full=Math.min(5,3+(UPG.vida||0));
 if(conts>0){try{localStorage.setItem('tutui-save',JSON.stringify({lvl,score,lives:full,conts:conts-1}))}catch(e){}
  showOv(__("Acabaram as vidas!"),__t(["Vocês chegaram à fase "," (","). ",": dá para tentar de novo nesta mesma fase."],lvl+1,LV[lvl].name,conts>1?__("Ainda restam ")+conts+__(" continuações"):__("Resta a última continuação")),__t(["Continuar na fase ",""],lvl+1),()=>{conts--;lives=full;bud.on=true;startLevel(lvl)},__("Começar do início"),newGame);offerReward(__("Assistir e continuar sem gastar"),()=>{lives=full;bud.on=true;startLevel(lvl)})}
 else{try{localStorage.removeItem('tutui-save')}catch(e){}
  showOv(__("Fim de jogo"),__t(["Acabaram as vidas e as continuações. Vocês chegaram à fase "," com "," pontos. Recorde: ",". As moedas e as melhorias da lojinha continuam guardadas."],lvl+1,score,best),__("Começar do início"),newGame);offerReward(__("Assistir e continuar na fase ")+(lvl+1),()=>{conts=1;lives=full;bud.on=true;startLevel(lvl)})}
 ovM.hidden=false}
function newGame(){conts=3;score=0;lives=Math.min(5,3+(UPG.vida||0));bud.on=true;startLevel(0)}

const ov=$('ov'),ovB=$('ovB'),ovA=$('ovA'),ovM=$('ovM'),ovR=$('ovR');let rewAct=null;
ovR.addEventListener('click',()=>{audio();rewAct&&rewAct()});
ovM.addEventListener('click',()=>{audio();if(NET.role==='guest')leaveOnline();else{hideOv();menuMain()}});let ovAct=null,altAct=null;
