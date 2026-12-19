// Tutui: rumo ao colégio — Laço principal, dicionário, menus, loja e modo criativo
// (parte do jogo separada do index.html; a ordem dos arquivos importa)
let last=0,acc=0;
function loop(t){
 const now=t/1000,dt=Math.min(.05,(t-last)/1000||0);last=t;
 if(NET.role==='guest'){guestFrame(dt);acc=0}else if(state==='play'&&!PLAT.adOn){acc+=dt;while(acc>=1/120&&state==='play'){step(1/120);acc-=1/120}}else acc=0;
 PLAT.tick();
 netTick(now);
 draw(now);updAtk();requestAnimationFrame(loop);
}

const DEXB=[
 ['octo',__("Polvo Gigante"),__("Fim do Rio. Solta tinta e dá um mergulho para te esmagar. Quando ele bater no fundo, acerte com espada, pisão, onça ou tatu: ele fica tonto e leva o dobro de dano.")],
 ['snake',__("Sucuri Gigante"),__("Chefão final, depois da Nave-mãe e antes do colégio. Dá bote, cospe veneno e varre o chão com o rabo (pule!). Quando o bote bate no chão, pise na cabeça ou use um ataque forte: ela fica tonta e o pisão vale 8 de dano.")],
 ['queen',__("Formiga Rainha"),__("Fim da Selva. Solta formigas filhotes de tempo em tempo. Pise na cabeça dela 3 vezes (ou 3 bolhas valem 1 pisão).")],
 ['rex',__("Rex, o T-Rex"),__("Fim do Cânion. Ruge e dá uma investida. Desvie, deixe ele bater na parede e pise 4 vezes. 3 bolhas valem 1 pisão.")],
 ['mother',__("Nave-mãe"),__("Fim da Noite. Joga bolas de plasma e às vezes desce. Pise na cúpula 4 vezes ou acerte bolhas quando ela descer. Depois dela vem a Sucuri Gigante.")]
];
const DEXE=[
 ['crab',__("Caranguejo"),__("Anda no fundo do rio. Pule na carapaça ou use bolhas.")],
 ['jelly',__("Água-viva"),__("Sobe e desce. Não dá para pisar: use bolhas, penas ou a espada.")],
 ['octoS',__("Polvinho"),__("Solta bolas de tinta na sua direção. Precisa de 2 pisões.")],
 ['sword',__("Peixe-espada"),__("Dá investidas rápidas. Quando você derrota um, ele vira uma espada para o Tutui usar.")],
 ['ant',__("Formiga"),__("Rápida e pequena. Um pulo na cabeça resolve.")],
 ['dino',__("Dinossauro"),__("Corre atrás de você quando te vê. Precisa de 2 pisões.")],
 ['ufo',__("Disco voador"),__("Alien que patrulha o céu da noite. Pise por cima.")]
];
const DEX=[
 ['fonca',__("Floresta da Onça"),__("Cipós de espinho e buracos grandes. Vire onça: a investida corta os cipós e o pulo dela alcança o outro lado.")],
 ['ftatu',__("Caverna do Tatu"),__("Pedras rachadas e túneis baixos com espinhos. Vire tatu e role: quebra as pedras e passa por cima dos espinhos.")],
 ['fmacaco',__("Cipós do Macaco"),__("Buracos enormes com cipós pendurados. Vire macaco e vá de cipó em cipó.")],
 ['fleao',__("Savana do Leão"),__("Paredões altos e bandos de bichos. Vire leão: pule alto e ruja.")],
 ['farara',__("Céu da Arara"),__("Abismos enormes e torres altas. Vire arara e segure o pulo para voar.")],
 ['espada',__("Espada de peixe-espada"),__("Pegue no rio ou derrotando um peixe-espada. Com X, o Tutui dá golpes de espada por 25 segundos. Muito forte contra os chefões.")],
 ['pai',__("Papai Herói"),__("O pai do Tutui é um super-herói de capa vermelha. No Cânion, quando aparece um abismo gigante, ele chega voando, carrega o Tutui até o outro lado e derruba os bichos no caminho.")],
 ['mae',__("Mamãe"),__("Na última fase, ela espera o Tutui com a lancheira: +1 vida e um escudo. No fim, papai e mamãe estão na porta do colégio.")],
 ['amulet',__("Boné mágico"),__("O boné verde do Tutui é mágico. Toque nele (ou aperte Q) e escolha o bicho: ele brilha e o Tutui vira onça, arara, tatu, macaco ou leão. Se levar uma batida transformado, volta a ser Tutui e o boné recarrega por 8 segundos.")],
 ['macaco',__("Macaco"),__("Pule num cipó para se pendurar e pule de novo para ir ao próximo. Com X, joga uma banana que vai e volta.")],
 ['leao',__("Leão"),__("O pulo mais alto de todos: sobe nos paredões. Com X, dá um rugido que derruba os bichos em volta.")],
 ['onca',__("Onça"),__("Corre muito e pula alto. Com X, dá uma investida com as garras que derruba qualquer inimigo.")],
 ['arara',__("Arara"),__("Voa: segure o pulo para subir. Com X, atira penas que derrubam os inimigos de longe.")],
 ['tatu',__("Tatu"),__("Com X, vira uma bola e rola: passa por cima de espinhos e derruba tudo pela frente.")],
 ['gun',__("Arma de bolhas"),__("Aperte X (ou o botão ◯). O inimigo fica preso na bolha, sai voando e cai quando ela estoura.")],
 ['lumi',__("Lumi, o vaga-lume"),__("Seu amiguinho. Se você levar uma batida, ele se sacrifica para te salvar. O pote de vaga-lume traz ele de volta ou dá uma vida extra.")],
 ['cap',__("Cavalinho"),__("Monte nele: corre mais, tem pulo duplo e derruba inimigos. Se levar dano, ele foge e você não perde vida.")],
 ['car',__("Carrinho"),__("Monte e acelere: corre muito e atropela os bichos. Com X dá um turbo. Se levar uma batida, o carrinho escapa e você não perde vida.")],
 ['nave',__("Nave espacial"),__("Voa por 12 segundos (segure pular para subir) e atira laser com X. Aparece no Céu da Arara e na Noite.")],
 ['tuc',__("Tucano"),__("Monte e voe! Segure pular para subir. Voa por 8 segundos.")],
 ['jet',__("Jetpack"),__("Voe por 6 segundos. Segure pular para subir.")],
 ['mag',__("Ímã"),__("Puxa as moedas por perto durante 12 segundos.")],
 ['mola',__("Tênis-mola"),__("Super pulo por 12 segundos.")],
 ['esc',__("Escudo"),__("Aguenta uma batida de inimigo ou espinho.")]
];
const card=([k,n,d])=>`<div><canvas width="112" height="112" data-i="${k}"></canvas><h3>${n}</h3><p>${d}</p></div>`;
$('dexB').innerHTML=DEXB.map(card).join('');$('dexE').innerHTML=DEXE.map(card).join('');$('dex').innerHTML=DEX.map(card).join('');
for(const c of document.querySelectorAll('.grid canvas[data-i]')){const k=c.dataset.i;cx=c.getContext('2d');cx.setTransform(4.2,0,0,4.2,0,0);cx.translate(13.3,13.3);try{icon(k)}catch(e){}}
cx=cx0;
for(const k of ORDER){const b=document.createElement('button');b.dataset.f=k;b.setAttribute('aria-label',FORM[k].n);const c=document.createElement('canvas');c.width=120;c.height=120;b.appendChild(c);
 cx=c.getContext('2d');cx.setTransform(3.9,0,0,3.9,0,0);cx.translate(15.4,16.4);try{icon(k==='tito'?'kid':k)}catch(e){}
 b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();audio();qsel=k;togglePick(false)});pickEl.appendChild(b)}
cx=cx0;

// ================= menu, configurações e dupla online =================
const CFG={hints:true,big:false};
try{Object.assign(CFG,JSON.parse(localStorage.getItem('tutui-cfg')||'{}'))}catch(e){}
function saveCfg(){try{localStorage.setItem('tutui-cfg',JSON.stringify(CFG))}catch(e){}}
document.body.classList.toggle('bigpad',!!CFG.big);
const menuEl=$('menu');let menuActs={};
menuEl.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled&&menuActs[b.dataset.a]){audio();menuActs[b.dataset.a](b)}});
function showMenu(html,acts){menuEl.innerHTML=html;menuActs=acts||{};for(const b of menuEl.querySelectorAll('.big[data-a],.alt[data-a]')){const k=MENU_IC[b.dataset.a];if(k&&!b.querySelector('svg'))b.insertAdjacentHTML('afterbegin',icSvg(k))}menuEl.hidden=false;ov.hidden=true}
function hideMenu(){menuEl.hidden=true}
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
function menuMain(){if(window.__cbar)__cbar(false);if(window.__swPending&&!NET.peer){location.reload();return}state='title';hideOv();let sv=null;try{sv=JSON.parse(localStorage.getItem('tutui-save')||'null')}catch(e){}
 showMenu(__t(["<h2>Tutui: rumo ao colégio</h2><p>O Tutui está atrasado para a aula! Vire bicho com o boné mágico e chegue ao colégio.</p>\n <div class=\"mcol\">","\n <button class=\"big\" data-a=\"solo\">","</button>\n <button class=\"big b2\" data-a=\"online\">Jogar em dupla online</button>\n <button class=\"big b3\" data-a=\"shop\">Lojinha · "," moedas</button>\n ","\n <button class=\"alt\" data-a=\"cfg\">Configurações</button>\n <button class=\"big b4\" data-a=\"criar\">Modo criativo</button></div>\n <p class=\"mut\" id=\"mmsg\"></p><p class=\"mut\" style=\"font-size:13px\">versão 1.6</p>"],sv&&sv.lvl>0&&sv.lives>0?`<button class="big" data-a="cont">Continuar da fase ${sv.lvl+1}</button>`:'',sv&&sv.lvl>0?__("Começar do início"):__("Jogar sozinho"),WAL,NET.role==='host'&&NET.peer?__t(["<button class=\"alt\" data-a=\"online\">Sala "," aberta · ver</button>"],esc(NET.code)):''),
 {cont:()=>{score=sv.score|0;lives=sv.lives|0||3;conts=sv.conts!=null?sv.conts|0:3;bud.on=true;if(COARSE)goFull();startLevel(Math.min(sv.lvl|0,NLV-1))},
  solo:()=>{if(COARSE)goFull();newGame()},online:menuOnline,cfg:menuCfg,shop:()=>menuShop(),
  criar:()=>{if(COARSE)goFull();startCreative()}})}
function menuCfg(){const row=(a,l,on)=>`<button class="tog ${on?'on':''}" data-a="${a}"><span>${l}</span><b>${on?__("Ligado"):__("Desligado")}</b></button>`;
 showMenu(__t(["<h2>Configurações</h2><div class=\"mcol\">","","","","</div><button class=\"alt\" data-a=\"back\">Voltar</button>"],row('mus',__("Música"),!musicOff),row('sfx',__("Efeitos de som"),!muted),row('big',__("Botões grandes"),CFG.big),row('hints',__("Dicas nas fases"),CFG.hints)+`<button class="tog on" data-a="lang"><span>${__("Idioma")}</span><b>${LANGS[LANG]}</b></button>`),
 {mus:()=>{setMus(!musicOff);menuCfg()},sfx:()=>{$('bMute').click();menuCfg()},big:()=>{CFG.big=!CFG.big;saveCfg();document.body.classList.toggle('bigpad',CFG.big);requestAnimationFrame(fit);menuCfg()},hints:()=>{CFG.hints=!CFG.hints;saveCfg();menuCfg()},lang:()=>{const ks=Object.keys(LANGS);setLang(ks[(ks.indexOf(LANG)+1)%ks.length])},back:menuMain})}
const inFrame=(()=>{try{return window.top!==window}catch(e){return true}})();
function menuOnline(){let rs=null,js=null;try{rs=localStorage.getItem('tutui-room');js=JSON.parse(localStorage.getItem('tutui-join')||'null')}catch(e){}
 const open=NET.role==='host'&&NET.peer;
 showMenu(__t(["<h2>Jogar em dupla</h2><p>Cada um no seu aparelho, com internet. O Tutui cria a sala e o parceiro entra com o código. Os dois viram bicho e pegam poderes, e tem portões que só abrem com um em cada botão. As vidas são divididas.</p>\n ","\n <div class=\"mcol\">","\n ","\n ","<button class=\"","\" data-a=\"join\">Entrar em outra sala (sou o parceiro)</button></div><button class=\"alt\" data-a=\"back\">Voltar</button>"],inFrame?__("<p class=\"mut\">Dentro do Claude a dupla online não funciona. Use o app instalado (o endereço do GitHub).</p>"):'',open?`<button class="big" data-a="see">Ver minha sala ${esc(NET.code)}</button>`:rs?`<button class="big" data-a="rehost">Reabrir minha sala ${esc(rs)}</button>`:'',js&&js.code?`<button class="big b2" data-a="rejoin">Voltar para a sala ${esc(js.code)} (${HN[js.ch]||'parceiro'})</button>`:'',open?'':`<button class="${rs?'alt':'big'}" data-a="host">${rs?__("Criar uma sala nova"):__("Criar sala (sou o Tutui)")}</button>`,js?'alt':'big b2'),
 {host:()=>hostRoom(),rehost:()=>hostRoom(rs),see:menuHost,rejoin:()=>joinRoom(js.code,js.ch in HN?js.ch:'pai'),join:()=>menuJoin(),back:menuMain})}
function menuMsg(t,back){showMenu(__t(["<h2>Dupla online</h2><p>","</p><button class=\"alt\" data-a=\"back\">Voltar</button>"],esc(t)),{back:()=>{leaveOnline(true);menuOnline()}})}
function menuHost(){if(NET.role!=='host')return;
 if(HL)showMenu(__t(["<h2>"," entrou!</h2><p>Sala ",". Quando os dois estiverem prontos:</p><div class=\"mcol\"><button class=\"big\" data-a=\"go\">Começar</button></div><button class=\"alt\" data-a=\"out\">Fechar a sala</button>"],HN[HL.ch],esc(NET.code)),{go:()=>{if(COARSE)goFull();newGame()},out:()=>{leaveOnline(true);try{localStorage.removeItem('tutui-room')}catch(e){}menuMain()}});
 else showMenu(__t(["<h2>Sala criada</h2><div class=\"code\">","</div><p>No outro aparelho, abra o jogo, toque em <b>Jogar em dupla</b> e depois em <b>Entrar na sala</b>, e digite este código.</p><p class=\"mut\">Esperando o parceiro entrar…</p>","<p class=\"mut\">Pode começar sem esperar: a sala continua aberta e o parceiro entra no meio do jogo com o mesmo código.</p><div class=\"mcol\"><button class=\"big\" data-a=\"go\">Começar sem esperar</button></div><button class=\"alt\" data-a=\"out\">Fechar a sala</button>"],esc(NET.code),PLAT.on?__t(["<div class=\"mcol\"><button class=\"alt\" data-a=\"inv\">Copiar link de convite</button></div>"]):''),{go:()=>{if(COARSE)goFull();newGame()},inv:b=>{const l=PLAT.invite(NET.code);try{navigator.clipboard.writeText(l).then(()=>{b.textContent=__("Link copiado!")},()=>{b.textContent=l})}catch(e){b.textContent=l}},out:()=>{leaveOnline(true);try{localStorage.removeItem('tutui-room')}catch(e){}menuOnline()}})}
function menuJoin(code){
 showMenu(__t(["<h2>Quem vai ajudar o Tutui?</h2><div class=\"chars\">","</div>\n <input id=\"code\" inputmode=\"numeric\" maxlength=\"4\" placeholder=\"Código\" autocomplete=\"off\" aria-label=\"Código da sala\" value=\"","\">\n <div class=\"mcol\"><button class=\"big\" data-a=\"go\">Entrar na sala</button></div><p class=\"mut\" id=\"jmsg\"></p><button class=\"alt\" data-a=\"back\">Voltar</button>"],['pai','mae','amigo'].map(c=>`<button data-a="ch" data-c="${c}" class="${c===NET.ch?'sel':''}"><canvas width="168" height="168"></canvas><span>${HN[c]}</span></button>`).join(''),esc(code||'')),
 {ch:b=>{NET.ch=b.dataset.c;menuJoin($('code').value)},back:menuOnline,
  go:()=>{const c=$('code').value.replace(/\D/g,'');if(c.length!==4){$('jmsg').textContent=__('Digite os 4 números do código da sala.');return}joinRoom(c,NET.ch)}});
 for(const b of menuEl.querySelectorAll('.chars button')){const c=b.querySelector('canvas');cx=c.getContext('2d');cx.setTransform(4.4,0,0,4.4,0,0);cx.translate(19,2.5);try{drawHelperBody(b.dataset.c,0,false,0,0,true,0)}catch(e){}cx=cx0}}

// ================= lojinha: moedas e melhorias =================
let WAL=0,UPG={vida:0,pulo:0,bolha:0,bone:0,poder:0,bicho:0,roupa:0,tem:[0]};
try{WAL=+localStorage.getItem('tutui-wallet')||0;Object.assign(UPG,JSON.parse(localStorage.getItem('tutui-upg')||'{}'))}catch(e){}
KPT=(ROUPAS[UPG.roupa]||ROUPAS[0]).p;KP=KPT;
function saveShop(){try{localStorage.setItem('tutui-wallet',String(WAL));localStorage.setItem('tutui-upg',JSON.stringify(UPG))}catch(e){}}
function addCoin(){if(NET.role==='guest')return;WAL++;if(WAL%5===0)saveShop()}
const UPGS=[
 {k:'vida',n:__("Coração extra"),d:__("Começa cada jogo com mais vidas."),max:2,c:[60,150],ic:'heart'},
 {k:'pulo',n:__("Super pulo"),d:__("Tutui e o ajudante pulam mais alto."),max:2,c:[80,170],ic:'mola'},
 {k:'bolha',n:__("Bolhas turbo"),d:__("Nível 1: bolhas mais rápidas e que vão mais longe. Nível 2: duas bolhas de uma vez."),max:2,c:[70,160],ic:'gun'},
 {k:'bone',n:__("Boné rápido"),d:__("O boné mágico recarrega mais rápido depois de uma batida."),max:2,c:[60,140],ic:'amulet'},
 {k:'poder',n:__("Poderes duram mais"),d:__("Ímã, tênis-mola, jetpack e espada duram mais tempo."),max:2,c:[70,150],ic:'mag'},
 {k:'bicho',n:__("Bichos fortes"),d:__("Onça, arara, tatu, macaco e leão atacam mais rápido."),max:2,c:[90,180],ic:'onca'}];
function menuShop(after){saveShop();const lbl=after?__("Próxima fase"):__("Voltar");
 const coin='<span class="cn"></span>';
 const rows=UPGS.map(u=>{const l=UPG[u.k]||0,full=l>=u.max,cost=full?0:u.c[l];return__t(["<div class=\"shop\"><canvas data-ic=\"","\" width=\"96\" height=\"96\"></canvas><div><h3>"," <span class=\"lv\">","","</span></h3><p>","</p></div><button class=\"buy\" data-a=\"buy\" data-k=\"","\" ",">","</button></div>"],u.ic,u.n,'●'.repeat(l),'○'.repeat(u.max-l),u.d,u.k,full||WAL<cost?'disabled':'',full?__("Completo"):coin+cost)}).join('');
 const sw=ROUPAS.map((r,i)=>{const has=(UPG.tem||[0]).includes(i),cur=UPG.roupa===i;return__t(["<button class=\"sw ","\" data-a=\"roupa\" data-i=\"","\" ","><canvas data-kid=\"","\" width=\"112\" height=\"112\"></canvas><span>","</span><b>","</b></button>"],cur?'cur':'',i,!has&&WAL<r.c?'disabled':'',i,r.n,cur?__("Usando"):has?__("Usar"):coin+r.c)}).join('');
 showMenu(__t(["<h2>Lojinha do Tutui</h2><p class=\"wal\">"," Você tem <b>","</b> moedas</p><div class=\"shopl\">","</div><h3 class=\"sh3\">Roupas do Tutui</h3><div class=\"sws\">","</div><p class=\"mut\" id=\"smsg\">Junte moedas nas fases para comprar melhorias. Elas valem para sempre.</p><div class=\"mcol\"><button class=\"big\" data-a=\"back\">","</button></div>"],coin,WAL,rows,sw,lbl),
 {buy:b=>{const u=UPGS.find(x=>x.k===b.dataset.k),l=UPG[u.k]||0;if(l>=u.max)return;const c=u.c[l];if(WAL<c)return;WAL-=c;UPG[u.k]=l+1;sfx('life');saveShop();menuShop(after)},
  roupa:b=>{const i=+b.dataset.i,r=ROUPAS[i];UPG.tem=UPG.tem||[0];if(!UPG.tem.includes(i)){if(WAL<r.c)return;WAL-=r.c;UPG.tem.push(i);sfx('life')}UPG.roupa=i;KPT=r.p;KP=KPT;saveShop();menuShop(after)},
  back:()=>{if(after)after();else menuMain()}});
 for(const c of menuEl.querySelectorAll('canvas[data-ic]')){cx=c.getContext('2d');cx.setTransform(3.8,0,0,3.8,0,0);cx.translate(12.6,12.6);try{if(c.dataset.ic==='heart'){cx.fillStyle='#ff6f59';cx.save();cx.scale(1.5,1.5);heart(0,-3.5);cx.restore()}else icon(c.dataset.ic)}catch(e){}cx=cx0}
 for(const c of menuEl.querySelectorAll('canvas[data-kid]')){cx=c.getContext('2d');cx.setTransform(3.6,0,0,3.6,0,0);cx.translate(15,2.5);KP=ROUPAS[+c.dataset.kid].p;try{drawKid(0,0)}catch(e){}KP=KPT;cx=cx0}}

window.__canReload=()=>state==='title'&&!NET.peer;
// ================= modo criativo: sem dano, tudo liberado, colocar coisas no mapa =================
const CRE={tool:'jogar',defs:[],lx:-1,ly:-1,to:0};
const CTOOLS=[['jogar',__("Só jogar")],['terra',__("Terra")],['plat',__("Plataforma")],['cipo',__("Cipó")],['espinho',__("Espinho")],['moeda',__("Moeda")],['cap',__("Cavalinho")],['car',__("Carrinho")],['tuc',__("Tucano")],['nave',__("Nave")],['mola',__("Tênis-mola")],['jet',__("Jetpack")],['mag',__("Ímã")],['esc',__("Escudo")],['espada',__("Espada")],['lumi',__("Lumi")],['ant',__("Formiga")],['dino',__("Dinossauro")],['crab',__("Caranguejo")],['ufo',__("Disco voador")],['apagar',__("Apagar")]];
const PAINT={terra:1,plat:1,cipo:1,espinho:1,apagar:1};
function creIcon(k){
 if(k==='jogar'){ol(.9);cx.fillStyle='#f2c296';cx.beginPath();cx.moveTo(-3,9);cx.lineTo(-7,2);cx.quadraticCurveTo(-8,-1,-5,0);cx.lineTo(-3,3);cx.lineTo(-3,-7);cx.quadraticCurveTo(-1.5,-9,0,-7);cx.lineTo(0,-1);cx.lineTo(0,-5);cx.quadraticCurveTo(1.5,-7,3,-5);cx.lineTo(3,-1);cx.lineTo(3,-3.5);cx.quadraticCurveTo(4.5,-5.5,6,-3.5);cx.lineTo(6,4);cx.quadraticCurveTo(6,9,1,9);cx.closePath();fs();return}
 if(k==='terra'){ol(.8);cx.fillStyle=lg(-8,8,'#9a6638','#5c3a1e');rr(-8,-8,16,16,2,1);cx.fillStyle=lg(-8,-3,'#9ae86a','#4cbf35');rr(-8,-8,16,5,2,1);el(-3,3,2,1.4,'#b58a62');el(3,5,1.6,1.1,'#b58a62');return}
 if(k==='plat'){ol(.8);cx.fillStyle=lg(-4,4,'#c98a4c','#8a5427');rr(-9,-3.5,18,7,2,1);cx.fillStyle='rgba(0,0,0,.35)';cx.fillRect(-6,-.6,1.4,1.4);cx.fillRect(4.6,-.6,1.4,1.4);return}
 if(k==='cipo'){cx.lineCap='round';cx.strokeStyle='#1f4f1f';cx.lineWidth=3.4;cx.beginPath();cx.moveTo(0,-10);cx.quadraticCurveTo(3,0,0,9);cx.stroke();cx.strokeStyle='#5fb548';cx.lineWidth=1.8;cx.stroke();el(-3.5,-3,3,1.6,'#4cbf35');el(3.5,3,3,1.6,'#7ad35e');return}
 if(k==='espinho'){ol(.7);for(let i=0;i<2;i++){const x=-9+i*9;cx.fillStyle=lg(-6,8,'#f5f8fb','#8794a6');cx.beginPath();cx.moveTo(x,8);cx.lineTo(x+4.5,-6);cx.lineTo(x+9,8);cx.closePath();fs()}return}
 if(k==='moeda'){ol(.8);cx.fillStyle='#c98a00';cx.beginPath();cx.ellipse(0,0,7,8.5,0,0,7);fs();cx.fillStyle=lg(-7,7,'#fff3a0','#ffb800');cx.beginPath();cx.ellipse(0,0,5,6.5,0,0,7);cx.fill();cx.fillStyle='#fff';cx.fillRect(-1,-4,2,8);return}
 if(k==='apagar'){ol(.9);cx.save();cx.rotate(-.6);cx.fillStyle='#ff8ac2';rr(-9,-5,10,10,2,1);cx.fillStyle='#3a86ff';rr(1,-5,8,10,2,1);cx.restore();cx.strokeStyle='#fff';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(-9,10);cx.lineTo(9,10);cx.stroke();return}
 icon(k)}
function buildCbar(){const el=$('cbar');el.innerHTML=CTOOLS.map(([k,n])=>`<button data-t="${k}" aria-label="${n}" title="${n}" class="${k===CRE.tool?'sel':''}"><canvas width="100" height="100"></canvas></button>`).join('');
 for(const b of el.children){const c=b.querySelector('canvas');cx=c.getContext('2d');cx.setTransform(4,0,0,4,0,0);cx.translate(12.5,12.5);try{creIcon(b.dataset.t)}catch(e){}cx=cx0;
  b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();audio();CRE.tool=b.dataset.t;for(const o of el.children)o.classList.toggle('sel',o===b);sfx('coin');
   const n=CTOOLS.find(x=>x[0]===CRE.tool)[1];if(M&&M.cre)say(CRE.tool==='jogar'?__("Só jogar"):n+__(": toque no mapa"),P.x+8,P.y-20)})}}
window.__cbar=on=>{const el=$('cbar');if(on&&!el.children.length)buildCbar();el.hidden=!on};
function mountObj(k,tx,ty){if(k==='cap'||k==='car'){const h=k==='car'?16:18;return{k,x:tx*T+(k==='car'?-3:1),y:(ty+1)*T-h,w:k==='car'?30:22,h,vx:0,vy:0,on:false,cool:0,t:0,face:1}}return{k,x:tx*T+1,y:ty*T+3,w:22,h:18,hy:ty*T+3,cool:0,t:Math.random()*6,face:1,gone:0}}
function spawnDef(d){
 if(d.t==='c')M.coins.push({x:d.x*T+T/2,y:d.y*T+T/2,got:0});
 else if(d.t==='i')M.items.push({k:d.k,x:d.x*T+T/2,y:d.y*T+T/2,got:0});
 else if(d.t==='m')M.mounts.push(mountObj(d.k,d.x,d.y));
 else if(d.t==='e')M.en.push(d.k==='ufo'?mkEnemy(d.k,d.x*T,(d.y+1)*T):mkEnemy(d.k,d.x*T+2,(d.y+1)*T))}
function defsFromM(){const t=v=>Math.floor(v/T),out=[];
 for(const c of M.coins)out.push({t:'c',k:'moeda',x:t(c.x),y:t(c.y)});
 for(const i of M.items)out.push({t:'i',k:i.k,x:t(i.x),y:t(i.y)});
 for(const m of M.mounts)out.push({t:'m',k:m.k,x:t(m.x+m.w/2),y:m.k==='cap'||m.k==='car'?t(m.y+m.h)-1:t(m.y)});
 for(const e of M.en)out.push({t:'e',k:e.k,x:t(e.x+e.w/2),y:t(e.y+e.h)-1});return out}
function saveCre(){clearTimeout(CRE.to);CRE.to=setTimeout(()=>{try{if(M&&M.cre)localStorage.setItem('tutui-criativo',JSON.stringify({v:1,g:M.g.map(r=>r.join('')),d:CRE.defs}))}catch(e){}},300)}
function eraseEnt(tx,ty){const t=v=>Math.floor(v/T);CRE.defs=CRE.defs.filter(d=>!(d.x===tx&&d.y===ty));
 M.coins=M.coins.filter(c=>!(t(c.x)===tx&&t(c.y)===ty));M.items=M.items.filter(i=>!(t(i.x)===tx&&t(i.y)===ty));
 M.mounts=M.mounts.filter(m=>!(t(m.x+m.w/2)===tx&&(t(m.y)===ty||t(m.y+m.h-1)===ty)));
 M.en=M.en.filter(e=>!(t(e.x+e.w/2)===tx&&(t(e.y)===ty||t(e.y+e.h-1)===ty)))}
function overP(tx,ty){for(const o of[PT,HL])if(o&&o.x+o.w>tx*T&&o.x<tx*T+T&&o.y+o.h>ty*T&&o.y<ty*T+T)return true;return false}
function placeTool(t,tx,ty){if(!M||!M.cre)return;const g=M.g;
 if(t==='apagar'){const had=g[ty][tx]!=='.';g[ty][tx]='.';eraseEnt(tx,ty);M.gv=(M.gv||0)+1;if(had)burst(tx*T+12,ty*T+12,'#ffffff',5,80);saveCre();return}
 const tl={terra:'#',plat:'=',cipo:'L',espinho:'^'}[t];
 if(tl){if(tl==='#'&&overP(tx,ty))return;if(g[ty][tx]===tl)return;g[ty][tx]=tl;M.gv=(M.gv||0)+1;burst(tx*T+12,ty*T+12,tl==='#'?'#9a6638':tl==='^'?'#c9d1da':'#4cbf35',4,60);sfx('stomp');saveCre();return}
 if(g[ty][tx]==='#')return;eraseEnt(tx,ty);
 const d={t:t==='moeda'?'c':['cap','car','tuc','nave'].includes(t)?'m':['ant','dino','crab','ufo'].includes(t)?'e':'i',k:t,x:tx,y:ty};
 CRE.defs.push(d);spawnDef(d);sfx('item');burst(tx*T+12,ty*T+12,'#ffd23f',6,90);saveCre()}
let cPaint=false;
function creAt(e,first){if(!M||!M.cre||state!=='play'||CRE.tool==='jogar'||NET.role==='guest')return false;const r=cv.getBoundingClientRect();
 const lx=(e.clientX-r.left)/r.width*VW+camX,ly=(e.clientY-r.top)/r.height*VH+camY,tx=Math.floor(lx/T),ty=Math.floor(ly/T);
 if(tx<0||tx>=M.W||ty<0||ty>=H)return true;if(!first&&tx===CRE.lx&&ty===CRE.ly)return true;CRE.lx=tx;CRE.ly=ty;placeTool(CRE.tool,tx,ty);return true}
cv.addEventListener('pointerdown',e=>{if(creAt(e,true)){e.preventDefault();cPaint=!!PAINT[CRE.tool];try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
cv.addEventListener('pointermove',e=>{if(cPaint)creAt(e,false)});
for(const ev of['pointerup','pointercancel'])cv.addEventListener(ev,()=>{cPaint=false;CRE.lx=CRE.ly=-1});
function startCreative(){hideMenu();score=0;lives=3;conts=3;bud.on=true;CRE.tool='jogar';
 startLevel(CRE_I);M.cre=true;M.flagOn=false;M.flagH=0;M.cps=[];M.team=[];M.gv=1;
 let sv=null;try{sv=JSON.parse(localStorage.getItem('tutui-criativo')||'null')}catch(e){}
 if(sv&&sv.g&&sv.g.length===H){M.g=sv.g.map(r=>{const a=r.split('');while(a.length<M.W)a.push('.');return a.slice(0,M.W)});CRE.defs=Array.isArray(sv.d)?sv.d:[]}else CRE.defs=defsFromM();
 M.coins=[];M.items=[];M.mounts=[];M.en=[];for(const d of CRE.defs)try{spawnDef(d)}catch(e){}
 $('cbar').innerHTML='';__cbar(true)}
