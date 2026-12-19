// Tutui: rumo ao colégio — Plataforma CrazyGames, telas, controles e gamepad
// (parte do jogo separada do index.html; a ordem dos arquivos importa)
// ================= kit de plataforma (CrazyGames). Sem o SDK, nada muda. =================
const PLAT={on:false,cg:false,mute:false,adOn:false,lastPlay:null,
 get sdk(){return window.CrazyGames&&window.CrazyGames.SDK},
 async init(){const S=this.sdk;if(!S)return;try{await S.init()}catch(e){return}const env=S.environment;this.on=env==='crazygames'||env==='local';this.cg=this.on;if(!this.on)return;
  try{this.mute=!!S.game.settings.muteAudio;S.game.addSettingsChangeListener(st=>{this.mute=!!(st&&st.muteAudio)})}catch(e){}},
 call(f){if(!this.on)return;try{f(this.sdk)}catch(e){}},
 tick(){const pl=state==='play'&&!this.adOn;if(pl!==this.lastPlay){this.lastPlay=pl;this.call(S=>pl?S.game.gameplayStart():S.game.gameplayStop())}},
 happy(){this.call(S=>S.game.happytime())},
 ad(type){return new Promise(res=>{if(!this.on){res(false);return}const end=ok=>{this.adOn=false;try{if(AC)AC.resume()}catch(e){}res(ok)};
  try{this.sdk.ad.requestAd(type,{adStarted:()=>{this.adOn=true;try{if(AC)AC.suspend()}catch(e){}},adFinished:()=>end(true),adError:e=>{end(false);this.lastErr=e&&(e.code||e)}})}catch(e){end(false)}})},
 mid(fn){if(!this.on){fn();return}this.ad('midgame').then(()=>fn())},
 room(code){this.call(S=>S.game.updateRoom({roomId:code,isJoinable:true,inviteParams:{sala:code}}))},
 left(){this.call(S=>S.game.leftRoom())},
 invite(code){try{return this.on?this.sdk.game.inviteLink({sala:code}):''}catch(e){return''}},
 param(n){try{return this.on?this.sdk.game.getInviteParam(n):null}catch(e){return null}}};
function offerReward(label,onOk){if(!PLAT.on)return;deco(ovR,label);ovR.innerHTML=icSvg('tv')+ovR.querySelector('span').outerHTML;ovR.hidden=false;ovR.disabled=false;
 rewAct=()=>{ovR.disabled=true;PLAT.ad('rewarded').then(ok=>{ovR.disabled=false;if(ok){ovR.hidden=true;onOk()}else{const c=PLAT.lastErr;if(c==='adsDisabled'||c==='adblock'){ovR.hidden=true}ovR.querySelector('span').textContent=c==='adCooldown'?__("Espere um pouquinho e tente de novo"):__("Anúncio indisponível agora")}})}}
// ícones dos botões (para quem ainda não lê)
const IC={
 play:'<path d="M7 4l13 8-13 8z" fill="currentColor"/>',
 next:'<path d="M3 5l9 7-9 7zM12 5l9 7-9 7z" fill="currentColor"/>',
 shop:'<path d="M3 9.5l2.2-5.5h13.6L21 9.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M4.5 9.5h15V20h-15z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><circle cx="12" cy="14.8" r="3.2" fill="#ffd23f" stroke="currentColor" stroke-width="1.6"/>',
 redo:'<path d="M19.5 12.5A7.5 7.5 0 1 1 17 6.6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M19.5 3v5.5H14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
 home:'<path d="M3 11.5L12 3.5l9 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 10v10h4.5v-6h3v6H18V10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>',
 gear:'<circle cx="12" cy="12" r="3.4" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
 one:'<circle cx="12" cy="7" r="4" fill="currentColor"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0z" fill="currentColor"/>',
 two:'<circle cx="8" cy="7.5" r="3.4" fill="currentColor"/><circle cx="16.5" cy="6.5" r="3" fill="currentColor" opacity=".75"/><path d="M1.5 21a6.5 6.5 0 0 1 13 0z" fill="currentColor"/><path d="M12 20a5.5 5.5 0 0 1 11 0z" fill="currentColor" opacity=".75"/>',
 brush:'<path d="M14 4l6 6-9 9H5v-6z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 6l6 6" stroke="currentColor" stroke-width="2.2"/>',
 back:'<path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
 tv:'<rect x="2.5" y="5" width="19" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M10 8.5l5 3-5 3z" fill="currentColor"/><path d="M8 21h8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
 exit:'<path d="M10 4H5v16h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M14 8l4 4-4 4M18 12H9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'};
const icSvg=k=>IC[k]?`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`:'';
function icFor(label){const l=(label||'').toLowerCase(),has=(...w)=>w.some(x=>l.includes(x)),st=(...w)=>w.some(x=>l.startsWith(x));
 if(st('próxima','next','siguiente'))return'next';if(has('lojinha','shop','tiendita'))return'shop';if(st('recomeçar','restart','reiniciar','tentar')||has('início','de novo','start over','play again','again','desde el inicio','otra vez'))return'redo';
 if(st('menu','menú'))return'home';if(st('sair','leave','salir'))return'exit';if(st('continuar','continue','seguir','jogar','play','jugar','começar','start','empezar'))return'play';return''}
function deco(el,label){if(!el)return;const k=icFor(label);el.innerHTML=icSvg(k)+'<span>'+String(label||'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')+'</span>';el.classList.toggle('shopb',k==='shop'&&el.classList.contains('alt'))}
deco(ovM,__("Menu"));
const MENU_IC={cont:'play',solo:'play',online:'two',shop:'shop',cfg:'gear',criar:'brush',back:'back',go:'play',host:'two',join:'two',rehost:'redo',rejoin:'redo',again:'redo',out:'exit',see:'two'};
function showOv(t,p,b,act,alt,altFn){ovM.hidden=true;ovR.hidden=true;$('ovT').textContent=t;$('ovP').textContent=p;deco(ovB,b);ovAct=act;ovA.hidden=!alt;if(alt){deco(ovA,alt);altAct=altFn}ov.hidden=false;try{ovB.focus({preventScroll:true})}catch(e){}}
function hideOv(){ov.hidden=true;try{cv.focus({preventScroll:true})}catch(e){}}
ovB.addEventListener('click',()=>{audio();if(COARSE)goFull();ovAct&&ovAct()});
ovA.addEventListener('click',()=>{audio();altAct&&altAct()});

function togglePause(){
 if(NET.role==='guest')return;
 if(state==='play'){state='pause';showOv(__("Pausado"),__("O colégio espera por você.")+(NET.role==='host'&&NET.peer?__(" Sala ")+NET.code+__(": o parceiro entra (ou volta) com este código."):''),__("Continuar"),()=>{state='play';hideOv()},M.cre?__("Limpar o mapa"):__("Recomeçar fase"),M.cre?()=>{if(!ovA.dataset.ok){ovA.dataset.ok=1;deco(ovA,__("Tem certeza? Toque de novo"));return}delete ovA.dataset.ok;try{localStorage.removeItem('tutui-criativo')}catch(e){}startCreative()}:()=>startLevel(lvl));ovM.hidden=false;delete ovA.dataset.ok}
 else if(state==='pause'){state='play';hideOv()}
}
$('bPause').addEventListener('click',togglePause);
$('bMute').addEventListener('click',e=>{muted=!muted;e.currentTarget.classList.toggle('off',muted);e.currentTarget.setAttribute('aria-label',muted?__("Efeitos de som desligados"):__("Efeitos de som ligados"))});
function setMus(off){musicOff=off;$('bMus').classList.toggle('off',off);$('bMus').setAttribute('aria-label',off?__("Música desligada"):__("Música ligada"));try{localStorage.setItem('tutui-music',off?'0':'1')}catch(e){}}
$('bMus').addEventListener('click',()=>setMus(!musicOff));
try{if(localStorage.getItem('tutui-music')==='0')setMus(true)}catch(e){}
function fit(){const r=cv.getBoundingClientRect();if(!r.width||!r.height)return;const dpr=Math.min(2,window.devicePixelRatio||1);
 const portrait=document.body.classList.contains('play')&&r.height>r.width*1.05;let band=0;
 if(portrait){const pd=document.querySelector('.pad');if(pd&&getComputedStyle(pd).display!=='none')band=pd.getBoundingClientRect().height}
 if(portrait){const sc=Math.min((r.height-band)/300,r.width/240);VW=r.width/sc;VH=r.height/sc;PB=band/sc}
 else{VH=270;PB=0;VW=Math.max(300,Math.min(640,Math.round(VH*r.width/r.height)))}const w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}}
const fitRO=new ResizeObserver(fit);fitRO.observe(cv);fit();
function goFull(){try{const el=document.documentElement,f=el.requestFullscreen||el.webkitRequestFullscreen;if(f&&!document.fullscreenElement){const r=f.call(el);r&&r.catch&&r.catch(()=>{})}}catch(e){}}
function setPlay(on){document.body.classList.toggle('play',on);requestAnimationFrame(fit)}
const COARSE=window.matchMedia&&matchMedia('(pointer:coarse)').matches;
if(COARSE)setPlay(true);
$('bFull').addEventListener('click',()=>{const on=!document.body.classList.contains('play');setPlay(on);if(on)goFull();else{try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}}});
addEventListener('orientationchange',()=>setTimeout(fit,250));

const KM={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'j',KeyW:'j',Space:'j',KeyZ:'j',KeyX:'f',KeyJ:'f',KeyK:'f',KeyQ:'q',KeyE:'q',KeyC:'q'};
addEventListener('keydown',e=>{
 const k=KM[e.code];
 if(k&&state==='play'){e.preventDefault();if(k==='j'&&!keys.j)jp=true;if(k==='f'&&!keys.f)fp=true;if(k==='q'&&!keys.q)qp=true;keys[k]=1}
 else if(k)keys[k]=1;
 if(state==='play'&&/^Digit[1-6]$/.test(e.code)){e.preventDefault();qsel=ORDER[+e.code.slice(5)-1]}
 if((e.code==='KeyP'||e.code==='Escape')&&(state==='play'||state==='pause')){e.preventDefault();togglePause()}
});
addEventListener('keyup',e=>{const k=KM[e.code];if(k)keys[k]=0});
// ---------- controle (Xbox / PlayStation): plug and play pela Gamepad API ----------
// Os dois usam o mapeamento padrão do navegador: 0 A/✕, 1 B/○, 2 X/□, 3 Y/△, 4 LB/L1, 5 RB/R1, 8 Back/Share, 9 Start/Options, 12-15 setas.
const GP={prev:[],on:false,name:''};
function gpName(id){id=String(id||'').toLowerCase();return /054c|playstation|dualshock|dualsense|wireless controller/.test(id)?__("PlayStation"):/xbox|045e|xinput/.test(id)?__("Xbox"):__('Controle')}
addEventListener('gamepadconnected',e=>{GP.on=true;GP.name=gpName(e.gamepad.id);const st=$('gpSt');if(st)st.textContent='('+GP.name+__(" conectado)");gpToast(GP.name+__(" conectado"))});
addEventListener('gamepaddisconnected',()=>{GP.on=false;TCH0.l=TCH0.r=TCH0.j=TCH0.f=0;const st=$('gpSt');if(st)st.textContent='';gpToast(__('Controle desconectado'))});
function gpToast(t){let el=$('gpToast');if(!el){el=document.createElement('div');el.id='gpToast';el.style.cssText='position:fixed;left:50%;top:14px;transform:translateX(-50%);background:#0e3b2c;color:#fff;font:800 15px Nunito,sans-serif;padding:8px 16px;border-radius:12px;z-index:99;box-shadow:0 4px 0 #062218;transition:opacity .4s';document.body.appendChild(el)}el.textContent='🎮 '+t;el.style.opacity=1;clearTimeout(el._t);el._t=setTimeout(()=>el.style.opacity=0,2200)}
function gpMenuBtns(){const ovs=[...document.querySelectorAll('.ov')].filter(o=>!o.hidden&&o.offsetParent!==null);const top=ovs[ovs.length-1];if(!top)return[];
 return [...top.querySelectorAll('button,a[href],input,select')].filter(x=>!x.disabled&&!x.hidden&&x.offsetParent!==null&&x.getClientRects().length)}
let gpRep=0;
function gpMenu(g,b,pr){
 const list=gpMenuBtns();if(!list.length)return;
 const ay=g.axes[1]||0,ax=g.axes[0]||0,now=performance.now();
 let d=0;if(pr(13)||pr(15))d=1;else if(pr(12)||pr(14))d=-1;else if((Math.abs(ay)>.6||Math.abs(ax)>.6)&&now>gpRep){d=(Math.abs(ay)>Math.abs(ax)?ay:ax)>0?1:-1;gpRep=now+220}
 if(Math.abs(ay)<.3&&Math.abs(ax)<.3)gpRep=0;
 let i=list.indexOf(document.activeElement);
 if(d){i=i<0?0:(i+d+list.length)%list.length;list[i].focus({preventScroll:true});return}
 if(pr(0)){(i>=0?list[i]:list[0]).click();return}
 if(pr(1)){const back=list.find(x=>/voltar|fechar|cancelar|sair|menu/i.test(x.textContent||x.getAttribute('aria-label')||''));if(back)back.click()}
}
function gpPoll(){
 const pads=navigator.getGamepads?navigator.getGamepads():[];let g=null;for(const p of pads)if(p&&p.connected){g=p;break}
 if(g){
  if(!GP.on){GP.on=true;GP.name=gpName(g.id)}
  const b=i=>!!(g.buttons[i]&&(g.buttons[i].pressed||g.buttons[i].value>.5)),pr=i=>b(i)&&!GP.prev[i];
  const ax=g.axes[0]||0;
  TCH0.l=(ax<-.35||b(14))?1:0;TCH0.r=(ax>.35||b(15))?1:0;
  const jump=b(0)||b(12),atk=b(2)||b(1)||b(7)||b(6);
  if(state==='play'){
   if(jump&&!TCH0.j)jp=true;TCH0.j=jump?1:0;
   if(atk&&!TCH0.f)fp=true;TCH0.f=atk?1:0;
   if(pr(3)||pr(4)||pr(5))qp=true;
   if(pr(9)||pr(8))togglePause();
  }else{
   TCH0.j=TCH0.f=0;
   // menus: setas/analógico escolhem o botão, A/✕ confirma, B/○ volta, Start retoma a pausa
   if(state==='pause'&&pr(9)){togglePause()}
   else gpMenu(g,b,pr);
  }
  GP.prev=g.buttons.map((x,i)=>b(i));
 }
 requestAnimationFrame(gpPoll);
}
requestAnimationFrame(gpPoll);
addEventListener('blur',()=>{keys.l=keys.r=keys.j=keys.f=keys.q=0;tch.l=tch.r=tch.j=tch.f=tch.q=0;if(state==='play')togglePause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='play')togglePause()});

for(const b of document.querySelectorAll('.pad button')){
 const k=b.dataset.k;
 const on=e=>{e.preventDefault();audio();if(k==='q'){togglePick();b.classList.add('on');return}tch[k]=1;if(k==='j')jp=true;if(k==='f')fp=true;b.classList.add('on');try{b.setPointerCapture(e.pointerId)}catch(_){}};
 const off=()=>{tch[k]=0;b.classList.remove('on')};
 b.addEventListener('pointerdown',on);
 for(const ev of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,off);
 b.addEventListener('contextmenu',e=>e.preventDefault());
}

const pickEl=$('pick');let pickTO=0;
function togglePick(show){const sh=show!=null?show:pickEl.hidden;pickEl.hidden=!sh;clearTimeout(pickTO);
 if(sh){const me=NET.role==='guest'&&HL?HL:P;for(const b of pickEl.children)b.classList.toggle('cur',b.dataset.f===me.form);pickTO=setTimeout(()=>{pickEl.hidden=true},4500)}}
window.__pickHide=()=>togglePick(false);
const ATKO='stroke="#1c100a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const ATK={
 tito:`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="13" fill="#d6f3ff" ${ATKO}/><circle cx="20" cy="20" r="9.5" fill="none" stroke="#8fd6ff" stroke-width="2"/><ellipse cx="15" cy="14.5" rx="4" ry="2.6" fill="#fff"/></svg>`,
 onca:__t(["<svg viewBox=\"0 0 40 40\"><ellipse cx=\"20\" cy=\"26\" rx=\"9.5\" ry=\"8\" fill=\"#fff\" ","/><circle cx=\"8.5\" cy=\"16\" r=\"4.2\" fill=\"#fff\" ","/><circle cx=\"15\" cy=\"9\" r=\"4.2\" fill=\"#fff\" ","/><circle cx=\"25\" cy=\"9\" r=\"4.2\" fill=\"#fff\" ","/><circle cx=\"31.5\" cy=\"16\" r=\"4.2\" fill=\"#fff\" ","/></svg>"],ATKO,ATKO,ATKO,ATKO,ATKO),
 arara:`<svg viewBox="0 0 40 40"><path d="M7 33 Q12 11 33 6 Q29 27 7 33Z" fill="#3a86ff" ${ATKO}/><path d="M8 32 L27 12" stroke="#ffd23f" stroke-width="3" stroke-linecap="round"/></svg>`,
 tatu:`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="14" fill="#d9b48a" ${ATKO}/><path d="M10 10 Q20 20 10 30 M20 6 Q26 20 20 34 M30 10 Q34 20 30 30" fill="none" stroke="#6e5236" stroke-width="2.2"/></svg>`,
 macaco:`<svg viewBox="0 0 40 40"><path d="M8 11 Q9 33 33 31 Q35 28 31 26.5 Q15 27 13.5 9 Z" fill="#ffe04a" ${ATKO}/><path d="M9 10 L7 5" stroke="#6b4a2b" stroke-width="4" stroke-linecap="round"/></svg>`,
 leao:`<svg viewBox="0 0 40 40"><g fill="none" stroke-linecap="round"><path d="M9 13 Q14 20 9 27 M18 8 Q26 20 18 32 M27 4 Q38 20 27 36" stroke="#1c100a" stroke-width="7"/><path d="M9 13 Q14 20 9 27 M18 8 Q26 20 18 32 M27 4 Q38 20 27 36" stroke="#fff" stroke-width="3.6"/></g></svg>`,
 espada:`<svg viewBox="0 0 40 40"><path d="M9 31 L32 8" stroke="#1c100a" stroke-width="8" stroke-linecap="round"/><path d="M9 31 L32 8" stroke="#e6eef5" stroke-width="4.5" stroke-linecap="round"/><path d="M7 23 L17 33" stroke="#1c100a" stroke-width="7" stroke-linecap="round"/><path d="M7 23 L17 33" stroke="#c98a4a" stroke-width="3.5" stroke-linecap="round"/></svg>`};
let lastAtk='';function updAtk(){const me=NET.role==='guest'&&HL?HL:P,k=me.espada>0?'espada':me.form;if(k!==lastAtk){lastAtk=k;const b=$('bAtk');if(b)b.innerHTML=ATK[k]||ATK.tito}}
