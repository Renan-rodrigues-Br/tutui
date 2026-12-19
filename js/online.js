// Tutui: rumo ao colégio — Dupla online (PeerJS) e inicialização (boot)
// (parte do jogo separada do index.html; a ordem dos arquivos importa)
const NET={role:null,peer:null,conn:null,code:'',gen:-1,tS:0,ch:'pai',to:0,sq:[],jn:0,fn:0,qn:0,qsn:0,qs:null,dirty:0};let HL=null;
function mkHelper(ch){const h=JSON.parse(PDEF);Object.assign(h,{ch,x:PT.x-14,y:PT.y,inv:2});return h}
function loadPeer(){return new Promise((ok,no)=>{if(window.Peer)return ok();const sc=document.createElement('script');sc.src='https://cdnjs.cloudflare.com/ajax/libs/peerjs/1.5.4/peerjs.min.js';sc.onload=ok;sc.onerror=()=>no(new Error('net'));document.head.appendChild(sc)})}
function nsend(m){try{if(NET.conn&&NET.conn.open)NET.conn.send(m)}catch(e){}}
function leaveOnline(quiet){clearTimeout(NET.to);if(NET.role==='host')PLAT.left();try{NET.conn&&NET.conn.close()}catch(e){}try{NET.peer&&NET.peer.destroy()}catch(e){}NET.conn=null;NET.peer=null;NET.role=null;HL=null;document.body.classList.remove('guest');if(!quiet)menuMain()}
async function hostRoom(reuse,tries){if(NET.role==='host'&&NET.peer&&!reuse){menuHost();return}
 showMenu(reuse?`<h2>Reabrindo a sala ${esc(reuse)}…</h2>`:__("<h2>Criando a sala…</h2>"),{});
 try{await loadPeer()}catch(e){menuMsg(__("Sem internet: a dupla online precisa de conexão."));return}
 if(NET.peer){try{NET.peer.destroy()}catch(e){}NET.peer=null}
 const code=reuse||String(1000+Math.floor(Math.random()*9000));NET.code=code;NET.role='host';
 let peer;try{peer=new Peer('tutui-sala-'+code,{debug:0})}catch(e){menuMsg(__("Este aparelho não conseguiu abrir a conexão."));return}NET.peer=peer;
 peer.on('open',()=>{try{localStorage.setItem('tutui-room',code)}catch(e){}PLAT.room(code);if(state==='title')menuHost()});
 peer.on('error',e=>{if(e.type==='unavailable-id'){try{peer.destroy()}catch(_){}NET.peer=null;if(reuse&&(tries|0)<4)setTimeout(()=>hostRoom(reuse,(tries|0)+1),2500);else hostRoom()}else if(!NET.conn&&state==='title')menuMsg(__("Não deu para abrir a sala. Confira a internet e tente de novo."))});
 peer.on('disconnected',()=>{setTimeout(()=>{try{if(NET.peer===peer&&!peer.destroyed)peer.reconnect()}catch(e){}},1500)});
 peer.on('connection',c=>{if(NET.conn){const old=NET.conn;NET.conn=null;try{old.close()}catch(e){}}NET.conn=c;
  c.on('data',onHostData);
  c.on('close',()=>{if(NET.conn!==c)return;NET.conn=null;if(HL)say(HN[HL.ch]+__(" saiu do jogo"),PT.x+8,PT.y-24);HL=null;if(state==='title')menuHost()})})}
function onHostData(m){if(!m)return;
 if(m.t==='hello'){HI.last=performance.now();NET.sentGv=-1;HL=mkHelper(m.ch in HN?m.ch:'pai');Object.assign(HI,{jn:0,fn:0,qn:0,qsn:0,jp:false,fp:false,qp:false,qsel:null});if(state==='title')menuHost();else{tpHelper(1);say(HN[HL.ch]+__(" entrou!"),PT.x+8,PT.y-26);sfx('life')}}
 else if(m.t==='in'){HI.last=performance.now();HI.k.l=m.l?1:0;HI.k.r=m.r?1:0;HI.k.j=m.j?1:0;
  if((m.jn|0)>HI.jn){HI.jn=m.jn|0;HI.jp=true}if((m.fn|0)>HI.fn){HI.fn=m.fn|0;HI.fp=true}if((m.qn|0)>HI.qn){HI.qn=m.qn|0;HI.qp=true}
  if((m.qsn|0)>HI.qsn){HI.qsn=m.qsn|0;if(ORDER.includes(m.qs))HI.qsel=m.qs}}}
function tpHelper(reset){if(!HL)return;if(reset)withHelper(()=>place(PT.x-14,Math.max(0,PT.y-12)));else{HL.x=PT.x-14;HL.y=Math.max(0,PT.y-40);HL.vx=0;HL.vy=0;HL.hang=0}HL.inv=1.5}
function stepHelperHost(dt){if(!HL||!NET.conn)return;const idle=performance.now()-(HI.last||0);
 if(idle>1500){HI.k.l=HI.k.r=HI.k.j=0}
 if(idle>20000){const c=NET.conn;NET.conn=null;try{c.close()}catch(e){}say(HN[HL.ch]+__(" saiu do jogo"),PT.x+8,PT.y-24);HL=null;return}if(!HL.dead&&!PT.dead&&!(M.dad&&M.dad.st==='carry')&&Math.abs(HL.x-PT.x)>Math.max(VW*1.15,380))tpHelper(0)}
const PF=['x','y','vx','vy','face','form','mount','on','dead','inv','anim','hang','roll','dash','rang','espada','slash','mola','jet','shield','roarT','shotT','fly','mag','wcd','wcdM','jh','ch','h'];
const pst=o=>{const r={};for(const k of PF)r[k]=o[k];return r};
function snapOf(){const ax=HL?HL.x:PT.x,lo=Math.min(PT.x,ax)-560,hi=Math.max(PT.x,ax)+560,sq=NET.sq;NET.sq=[];
 let gr=null,cn=null;if(M.cre){if(NET.sentGv!==M.gv){NET.sentGv=M.gv;gr=M.g.map(r=>r.join(''))}cn=M.coins.filter(c=>!c.got).map(c=>[c.x,c.y])}
 return{t:'s',st:state,lvl,gen:levelGen,score,lives,coinsGot,time,P:pst(PT),H:HL?pst(HL):null,sq,cre:!!M.cre,gr,cn,
  bud:bud.on?[bud.x,bud.y]:null,en:M.en.filter(e=>!(e.dead<0)&&e.x>lo&&e.x<hi),boss:M.boss,cg:M.coins.map(c=>c.got?1:0).join(''),
  cps:M.cps,items:M.items,mounts:M.mounts,shots:M.shots,bub:M.bub,fea:M.fea,ban:M.ban,roar:M.roar,dad:M.dad,mom:M.mom,team:M.team,
  flagOn:M.flagOn,flagH:M.flagH,arena:M.arena,hintT:M.hintT,br:M.broken||[],fl:floats.slice(-8),shake,
  ov:state!=='play'?[$('ovT').textContent,$('ovP').textContent]:null}}
async function joinRoom(code,ch){showMenu(__("<h2>Entrando na sala…</h2><p class=\"mut\">Conectando com o Tutui.</p><button class=\"alt\" data-a=\"back\">Cancelar</button>"),{back:()=>{leaveOnline(true);menuJoin(code)}});
 try{await loadPeer()}catch(e){menuMsg(__("Sem internet: a dupla online precisa de conexão."));return}
 NET.role='guest';NET.ch=ch;NET.gen=-1;let peer;try{peer=new Peer({debug:0})}catch(e){menuMsg(__("Este aparelho não conseguiu abrir a conexão."));return}NET.peer=peer;
 NET.to=setTimeout(()=>{if(!(NET.conn&&NET.conn.open))menuMsg(__("Não achei a sala ")+code+__(". Confira o código e se o outro aparelho está com a sala aberta."))},12000);
 peer.on('error',e=>{if(e.type==='peer-unavailable')menuMsg(__("Não achei a sala ")+code+__(". Confira o código."));else if(!(NET.conn&&NET.conn.open))menuMsg(__("Não deu para conectar. Confira a internet e tente de novo."))});
 peer.on('open',()=>{const c=peer.connect('tutui-sala-'+code,{serialization:'json'});NET.conn=c;
  c.on('open',()=>{clearTimeout(NET.to);NET.code=code;try{localStorage.setItem('tutui-join',JSON.stringify({code,ch}))}catch(e){}HL=null;Object.assign(NET,{jn:0,fn:0,qn:0,qsn:0,qs:null});document.body.classList.add('guest');c.send({t:'hello',ch});
   state='title';showMenu(__t(["<h2>Conectado!</h2><p>Você é ",", o parceiro do Tutui. Você também vira bicho, pega poderes e monta no cavalinho.</p><p class=\"mut\">Esperando o Tutui começar…</p><button class=\"alt\" data-a=\"out\">Sair</button>"],HN[ch]),{out:()=>leaveOnline()})});
  c.on('data',m=>{if(m&&m.t==='s')applySnap(m)});
  c.on('close',()=>{if(NET.role==='guest'&&NET.conn===c){leaveOnline(true);state='title';hideOv();
   showMenu(__t(["<h2>A conexão caiu</h2><p>Você saiu da sala ",". Se o Tutui ainda está com a sala aberta, é só entrar de novo.</p><div class=\"mcol\"><button class=\"big\" data-a=\"again\">Entrar de novo na sala ","</button></div><button class=\"alt\" data-a=\"back\">Voltar</button>"],esc(code),esc(code)),{again:()=>joinRoom(code,ch),back:menuOnline})}})})}
function setPl(o,src){const far=o.x==null||Math.abs(o.x-src.x)>90||Math.abs(o.y-src.y)>90;for(const k of PF)if(k!=='x'&&k!=='y')o[k]=src[k];o.tx=src.x;o.ty=src.y;if(far||o.tx==null){o.x=src.x;o.y=src.y}}
function applySnap(sn){
 if(sn.st==='title'){if(state!=='title'){state='title';showMenu(__t(["<h2>Conectado!</h2><p class=\"mut\">Esperando o Tutui começar…</p><button class=\"alt\" data-a=\"out\">Sair</button>"]),{out:()=>leaveOnline()})}return}
 if(sn.lvl!==lvl||sn.gen!==NET.gen){lvl=sn.lvl;NET.gen=sn.gen;M=build(LV[lvl]);P.x=null;if(HL)HL.x=null;camX=Math.max(0,((sn.H||sn.P).x)-VW*.4)}
 score=sn.score;lives=sn.lives;coinsGot=sn.coinsGot;time=sn.time;setPl(P,sn.P);
 if(sn.H){if(!HL)HL=JSON.parse(PDEF);setPl(HL,sn.H)}
 bud.on=!!sn.bud;if(sn.bud){bud.x=sn.bud[0];bud.y=sn.bud[1]}
 M.en=sn.en||[];M.boss=sn.boss;for(let i=0;i<M.coins.length;i++)M.coins[i].got=sn.cg[i]==='1';
 if(sn.cps)M.cps=sn.cps;M.items=sn.items||[];M.mounts=sn.mounts||[];M.shots=sn.shots||[];M.bub=sn.bub||[];M.fea=sn.fea||[];M.ban=sn.ban||[];M.roar=sn.roar||[];
 if(sn.cre){M.cre=true;M.flagOn=false;M.cps=[];if(sn.gr)M.g=sn.gr.map(r=>r.split(''));if(sn.cn)M.coins=sn.cn.map(([x,y])=>({x,y,got:0}))}
 M.dad=sn.dad;M.mom=sn.mom;M.team=sn.team||[];M.flagOn=sn.cre?false:sn.flagOn;M.flagH=sn.flagH;M.arena=sn.arena;M.hintT=sn.hintT;
 for(const[x,y]of sn.br||[])if(M.g[y]&&M.g[y][x]!=='.')M.g[y][x]='.';
 floats.length=0;for(const f of sn.fl||[])floats.push(f);if(sn.shake>shake)shake=sn.shake;
 for(const k of sn.sq||[])sfx(k);
 if(sn.st!==state){state=sn.st;if(state==='play'){hideMenu();hideOv()}else{hideMenu();const o=sn.ov||[__("Esperando o Tutui"),''];showOv(o[0],(o[1]?o[1]+' ':'')+__("O Tutui escolhe o que fazer."),__("Sair da dupla"),()=>leaveOnline())}}}
function guestFrame(dt){if(!M)return;shake=Math.max(0,shake-dt);
 if(jp){NET.jn++;jp=false;NET.dirty=1}if(fp){NET.fn++;fp=false;NET.dirty=1}if(qp){NET.qn++;qp=false;NET.dirty=1}if(qsel){NET.qsn++;NET.qs=qsel;qsel=null;NET.dirty=1}
 if(state!=='play')return;time+=dt;
 for(const f of floats){f.y-=30*dt;f.life-=dt}
 const k=Math.min(1,dt*16);for(const o of[P,HL])if(o&&o.tx!=null){o.x+=(o.tx-o.x)*k;o.y+=(o.ty-o.y)*k}
 const me=HL||P,GH=VH-PB,tx=Math.max(0,Math.min(M.W*T-VW,me.x-VW*.4)),ty=GH>=H*T?H*T-GH:Math.max(0,Math.min(H*T-GH,me.y-GH*.55));
 camX+=(tx-camX)*Math.min(1,dt*8);camY+=(ty-camY)*Math.min(1,dt*5)}
let roomTxt='';function updRoom(){const el=$('room');let t='';
 if(NET.role==='host'&&NET.peer)t=__t(["Sala <b>","</b> · ",""],esc(NET.code),NET.conn&&NET.conn.open&&HL?HN[HL.ch]+__(" junto"):__("esperando parceiro"));
 else if(NET.role==='guest'&&NET.conn)t=__t(["Sala <b>","</b> · você é ",""],esc(NET.code),HN[NET.ch]||'');
 if(t!==roomTxt){roomTxt=t;el.innerHTML=t;el.hidden=!t}}
function netTick(now){updRoom();if(!NET.conn||!NET.conn.open)return;
 if(NET.role==='host'&&now-NET.tS>1/20){NET.tS=now;nsend(state==='title'?{t:'s',st:'title'}:snapOf())}
 else if(NET.role==='guest'&&(NET.dirty||now-NET.tS>1/30)){NET.tS=now;NET.dirty=0;const K=keys,Tc=tch;nsend({t:'in',l:K.l||Tc.l,r:K.r||Tc.r,j:K.j||Tc.j,jn:NET.jn,fn:NET.fn,qn:NET.qn,qsn:NET.qsn,qs:NET.qs})}}
function boot(d){
 d=d||{};
 M=build(LV[0]);place(2*T+4,(LV[lvl].sy||13)*T-P.h);
 if(d.lvl!=null&&d.lvl>0&&d.lives>0)try{if(!localStorage.getItem('tutui-save'))localStorage.setItem('tutui-save',JSON.stringify(d))}catch(e){}

 if(window.TUTUI_CG){setPlay(true);$('bFull').hidden=true;document.body.classList.add('cg')}
 menuMain();
 requestAnimationFrame(loop);
 if(window.TUTUI_CG){(async()=>{try{PLAT.call(S=>S.game.loadingStart())}catch(e){}await PLAT.init();PLAT.call(S=>S.game.loadingStart());PLAT.call(S=>S.game.loadingStop());
  const sala=PLAT.param('sala');if(sala&&/^\d{4}$/.test(sala)){menuJoin(sala);return}
  if(state==='title'){let sv=null;try{sv=JSON.parse(localStorage.getItem('tutui-save')||'null')}catch(e){}
   if(sv&&sv.lvl>0&&sv.lives>0){score=sv.score|0;lives=sv.lives|0||3;conts=sv.conts!=null?sv.conts|0:3;bud.on=true;startLevel(Math.min(sv.lvl|0,NLV-1))}else newGame()}})()}
}
const hot=window.claude&&window.claude.hot;
try{hot&&hot.snapshot&&hot.snapshot(()=>({lvl,score,lives}))}catch(e){}
if(hot&&hot.ready)hot.ready(boot);else boot(hot&&hot.data||{});
