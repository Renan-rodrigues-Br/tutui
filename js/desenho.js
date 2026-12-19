// Tutui: rumo ao colégio — Desenho de cenários, personagens, inimigos e HUD
// (parte do jogo separada do index.html; a ordem dos arquivos importa)
// ---------- desenho ----------
const OL='rgba(28,16,10,.85)';
const ol=w=>{cx.lineWidth=w||.9;cx.strokeStyle=OL;cx.lineJoin='round'};
const fs=()=>{cx.fill();cx.stroke()};
function rr(x,y,w,h,r,o){cx.beginPath();if(cx.roundRect)cx.roundRect(x,y,w,h,r);else cx.rect(x,y,w,h);o?fs():cx.fill()}
function el(x,y,rx,ry,c,o){if(c)cx.fillStyle=c;cx.beginPath();cx.ellipse(x,y,rx,ry,0,0,7);o?fs():cx.fill()}
function lg(y0,y1,a,b){const g=cx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g}

function layer(c,par,base,amp,f,peak){cx.fillStyle=c;cx.beginPath();cx.moveTo(0,VH);const by=base-(camY-90)*par*.6;for(let x=0;x<=VW;x+=6){const w=x+camX*par;const v=peak?Math.abs(Math.sin(w*f))*amp+Math.sin(w*f*3.1)*amp*.2:Math.sin(w*f)*amp+Math.sin(w*f*2.3+1)*amp*.4;cx.lineTo(x,by-v)}cx.lineTo(VW,VH);cx.closePath();cx.fill()}

function trees(th,now){
 const par=.42,by=206-(camY-90)*.25,sp=58,off=camX*par;
 const i0=Math.floor(off/sp)-1,i1=i0+Math.ceil(VW/sp)+2;
 for(let i=i0;i<=i1;i++){
  const h0=hs(i,7),x=i*sp-off+(h0%23),h=38+(h0>>5)%34;
  if(th.deco==='bush'||th.deco==='coral'){
   cx.fillStyle=th.trunk;cx.fillRect(x-2.5,by-h,5,h+20);
   el(x,by-h,17,11,th.tr);el(x-11,by-h+6,11,8);el(x+12,by-h+5,12,8);el(x-3,by-h-5,8,5,th.tr2);
   if(h0%3===0){cx.strokeStyle=th.tr;cx.lineWidth=1.5;cx.beginPath();cx.moveTo(x+8,by-h+8);cx.quadraticCurveTo(x+10,by-h+20,x+7,by-h+28);cx.stroke()}
  }else if(th.deco==='savana'){
   cx.fillStyle=th.trunk;cx.fillRect(x-2,by-h+6,4,h+14);cx.strokeStyle=th.trunk;cx.lineWidth=2.6;cx.beginPath();cx.moveTo(x,by-h+14);cx.lineTo(x-11,by-h);cx.moveTo(x,by-h+10);cx.lineTo(x+10,by-h-1);cx.stroke();
   el(x,by-h-3,26,6,th.tr);el(x-7,by-h-7,15,4.5,th.tr2);el(x+9,by-h-6,11,3.5,th.tr2);
  }else if(th.deco==='sky'){el(x,by-h*.5,26,10,'rgba(255,255,255,.7)');el(x+18,by-h*.5-6,18,9,'rgba(255,255,255,.7)');el(x-16,by-h*.5+3,15,7,'rgba(255,255,255,.7)');
  }else if(th.deco==='cactus'){
   cx.fillStyle=th.tr;rr(x-15,by-h,30,h+30,3);cx.fillStyle=th.tr2;cx.fillRect(x-15,by-h,30,4);
   cx.fillStyle='rgba(0,0,0,.12)';cx.fillRect(x-15,by-h+14,30,3);cx.fillRect(x-15,by-h+26,30,2);cx.fillRect(x+6,by-h+4,9,h+26);
  }else{
   const sh=by-h*.55;cx.fillStyle=th.tr2;cx.fillRect(x-2,sh,4,h*.55+20);
   el(x,sh,13,6,th.tr2);cx.globalAlpha=.5+.5*Math.sin(now*2+i);el(x-5,sh-1,2,1.4,th.glow);el(x+4,sh-2,1.6,1.2,th.glow);cx.globalAlpha=1;
  }
 }
}

function bg(th,now){
 if(typeof PARALLAX!=='undefined'&&PARALLAX.bg(th,now))return;
 cx.fillStyle=lg(0,VH,th.s1,th.s2);cx.fillRect(0,0,VW,VH);
 if(th.cave){cx.fillStyle='#120d0a';const o=camX*.3;for(let i=-1;i<12;i++){const n=i+Math.floor(o/48),x=n*48-o,hh=30+hs(n,3)%46;cx.beginPath();cx.moveTo(x,0);cx.lineTo(x+16,hh);cx.lineTo(x+32,0);cx.closePath();cx.fill()}
  layer(th.h1,.22,204,18,.012);layer(th.h2,.5,234,10,.02);
  for(let i=0;i<8;i++){const x=((i*131-camX*.4)%(VW+60)+VW+60)%(VW+60)-30,y=150+(i*37)%70,g=cx.createRadialGradient(x,y,1,x,y,16);g.addColorStop(0,'rgba(120,220,255,.5)');g.addColorStop(1,'rgba(120,220,255,0)');cx.fillStyle=g;cx.fillRect(x-16,y-16,32,32);cx.fillStyle='#8fe3ff';cx.beginPath();cx.moveTo(x,y-6);cx.lineTo(x+3,y);cx.lineTo(x,y+5);cx.lineTo(x-3,y);cx.closePath();cx.fill()}
  return}
 const sx=380-camX*.02,sy=62-(camY-90)*.15;
 if(th.night){cx.fillStyle='#fff';for(let i=0;i<50;i++){const x=((i*97-camX*.04)%VW+VW)%VW,y=(i*53)%170+6;cx.globalAlpha=.3+.7*(Math.sin(now*2+i)+1)/2;cx.fillRect(x,y,1.3,1.3)}cx.globalAlpha=1}
 const rg=cx.createRadialGradient(sx,sy,4,sx,sy,th.night?55:95);rg.addColorStop(0,th.night?'rgba(244,241,208,.45)':'rgba(255,250,215,.95)');rg.addColorStop(1,'rgba(255,250,215,0)');cx.fillStyle=rg;cx.fillRect(0,0,VW,VH);
 el(sx,sy,th.night?16:22,th.night?16:22,th.sun);
 if(th.night)el(sx+7,sy-5,14,14,th.s1);
 if(!th.night){cx.fillStyle=th.cl;for(let i=0;i<6;i++){const span=VW+240,c0=((i*170-camX*.12+now*5)%span+span)%span-120,cy=30+(i*37)%60;cx.beginPath();cx.ellipse(c0,cy,26,9,0,0,7);cx.ellipse(c0+17,cy-5,17,9,0,0,7);cx.ellipse(c0-15,cy+2,15,7,0,0,7);cx.fill()}}
 layer(th.m1,.08,150,48,.006,1);
 layer(th.h1,.22,188,22,.012);
 trees(th,now);
 layer(th.h2,.6,226,12,.02);
 cx.fillStyle=lg(150,VH,'rgba(255,255,255,0)',th.night?'rgba(20,20,60,.25)':'rgba(255,255,255,.18)');cx.fillRect(0,150,VW,VH-150);
}

function drawTiles(th,now){
 const a=Math.max(0,Math.floor(camX/T)),b=Math.min(M.W-1,Math.floor((camX+VW)/T)+1);
 const ya=Math.max(0,Math.floor(camY/T)),yb=Math.min(H-1,Math.floor((camY+VH)/T)+1);
 const G=lg(5*T,15*T,th.dirt,th.dk);
 for(let y=ya;y<=yb;y++)for(let x=a;x<=b;x++){
  const c=M.g[y][x],X=x*T,Y=y*T,h=hs(x,y);
  if(c==='#'){
   cx.fillStyle=G;cx.fillRect(X,Y,T,T);
   if(h%3===0)el(X+4+h%14,Y+9+(h>>4)%11,3+(h>>8)%2,2,th.stone);
   if(h%4===1){el(X+6+(h>>3)%12,Y+15+(h>>6)%6,2,1.4,'rgba(0,0,0,.2)')}
   cx.fillStyle='rgba(0,0,0,.18)';if(tile(x-1,y)!=='#')cx.fillRect(X,Y,2,T);if(tile(x+1,y)!=='#')cx.fillRect(X+T-2,Y,2,T);
   if(tile(x,y-1)!=='#'){
    cx.fillStyle='rgba(0,0,0,.18)';cx.fillRect(X,Y+8,T,3);
    cx.fillStyle=lg(Y,Y+8,th.gl,th.grass);cx.fillRect(X,Y,T,8);
    cx.fillStyle=th.grass;for(let k=0;k<4;k++)el(X+3+k*6,Y+8,3.2,2.2);
    cx.fillStyle=th.gl;for(let k=0;k<5;k++){const bx=X+1+k*5+((h>>k)&3),bh=2+((h>>(k*2))%4);cx.beginPath();cx.moveTo(bx,Y+.5);cx.lineTo(bx+1.5,Y-bh);cx.lineTo(bx+3,Y+.5);cx.fill()}
    if(th.deco==='bush'&&h%11===0){cx.fillStyle='#3a8a2a';cx.fillRect(X+12,Y-6,1,6);el(X+12.5,Y-7,2.4,2.4,h%2?'#ff6f9a':'#ffe14a');el(X+12.5,Y-7,1,1,'#fff7c0')}
   }
  }else if(c==='='){
   cx.fillStyle=lg(Y,Y+11,th.plat,th.pk);rr(X,Y,T,11,2);
   cx.fillStyle='rgba(255,255,255,.28)';cx.fillRect(X+1,Y+1.5,T-2,1.5);
   cx.fillStyle='rgba(0,0,0,.3)';cx.fillRect(X+T-1,Y+1,1,9);cx.fillRect(X,Y+10,T,1);
   cx.fillStyle='rgba(0,0,0,.35)';cx.fillRect(X+3,Y+4,1.5,1.5);cx.fillRect(X+T-5,Y+4,1.5,1.5);
   if(th.deco==='bush'&&h%4===0){const vl=10+h%14;cx.strokeStyle='#2f8a3c';cx.lineWidth=1.4;cx.beginPath();cx.moveTo(X+8,Y+10);cx.quadraticCurveTo(X+10+Math.sin(now*2+x)*2,Y+10+vl/2,X+8,Y+10+vl);cx.stroke();el(X+10,Y+12+vl/2,2,1.2,'#4cbf35')}
  }else if(c==='R'){
   cx.fillStyle=lg(Y,Y+T,'#aaa59e','#6e6962');cx.fillRect(X,Y,T,T);
   cx.strokeStyle='rgba(40,35,30,.85)';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(X+4+h%6,Y);cx.lineTo(X+10,Y+9);cx.lineTo(X+6,Y+15);cx.lineTo(X+12+h%5,Y+T);cx.moveTo(X+10,Y+9);cx.lineTo(X+T,Y+7+h%6);cx.stroke();
   cx.strokeStyle='rgba(255,255,255,.22)';cx.strokeRect(X+.5,Y+.5,T-1,T-1);
  }else if(c==='V'){
   cx.fillStyle='#1d4a27';cx.fillRect(X,Y,T,T);
   cx.strokeStyle='#3f8f3a';cx.lineWidth=2.4;cx.lineCap='round';for(let k=0;k<3;k++){cx.beginPath();cx.moveTo(X+4+k*8,Y);cx.quadraticCurveTo(X+4+k*8+Math.sin(now*1.5+x+k)*3,Y+12,X+4+k*8,Y+T);cx.stroke()}
   cx.fillStyle='#efe6c4';for(let k=0;k<4;k++){const tx2=X+3+((h>>k)%17),ty2=Y+3+((h>>(k+3))%17);cx.beginPath();cx.moveTo(tx2,ty2);cx.lineTo(tx2+3.5,ty2+1.6);cx.lineTo(tx2,ty2+3.2);cx.closePath();cx.fill()}
   if(h%5===0)el(X+12,Y+10,2.2,2.2,'#ff6f9a');
  }else if(c==='L'){
   const k0=Math.sin(now*1.6+x*.7)*2.4,sw0=k0*(y/9),sw=k0*((y+1)/9);
   cx.lineCap='round';cx.strokeStyle='#1f4f1f';cx.lineWidth=3.6;cx.beginPath();cx.moveTo(X+12+sw0,Y);cx.lineTo(X+12+sw,Y+T);cx.stroke();
   cx.strokeStyle='#5fb548';cx.lineWidth=1.8;cx.stroke();
   el(X+12+(sw0+sw)/2+(y%2?4:-4),Y+11,3.6,1.8,y%3?'#4cbf35':'#7ad35e');
   if(tile(x,y+1)!=='L'){ol(.6);el(X+12+sw,Y+T,2.8,2.8,'#3f9a3a',1)}
  }else if(c==='G'){
   cx.fillStyle=lg(Y,Y+T,'#a8703f','#6e4520');cx.fillRect(X+1,Y,T-2,T);cx.fillStyle='#3a2414';for(let k=0;k<3;k++)cx.fillRect(X+4+k*7,Y,2.4,T);
   cx.fillStyle='rgba(255,255,255,.18)';cx.fillRect(X+1,Y,2,T);cx.fillStyle='rgba(0,0,0,.25)';cx.fillRect(X+T-3,Y,2,T);
   if(y%4===1){cx.fillStyle='#5e3a1e';cx.fillRect(X+1,Y+9,T-2,4)}
   if(y===9){ol(.8);el(X+12,Y+12,7,7,'#ffd23f',1);el(X+9,Y+12,2.2,2.2,'#3a86ff',1);el(X+15,Y+12,2.2,2.2,'#ff8a3a',1)}
  }else if(c==='^'){
   ol(.7);for(let i=0;i<2;i++){const sx=X+i*12;cx.fillStyle=lg(Y+10,Y+T,'#f5f8fb','#8794a6');cx.beginPath();cx.moveTo(sx+.5,Y+T);cx.lineTo(sx+6,Y+T-14);cx.lineTo(sx+11.5,Y+T);cx.closePath();fs()}
  }
 }
}

function drawTeam(now){for(const tg of M.team||[]){const Y=13*T;
 for(const[px,col,on]of[[tg.a,'#3a86ff',tg.pa],[tg.b,'#ff8a3a',tg.pb]]){const X=px*T,pr=tg.open||on;ol(.8);cx.fillStyle='#6b7684';rr(X+2,Y-4,20,4,1.5,1);cx.fillStyle=col;rr(X+5,Y-(pr?6:11),14,pr?3:7,2.5,1);
  if(!tg.open&&!on){const b=Math.sin(now*5+px)*2;cx.fillStyle=col;cx.beginPath();cx.moveTo(X+8,Y-24+b);cx.lineTo(X+16,Y-24+b);cx.lineTo(X+12,Y-17+b);cx.closePath();fs()}}
 if(!tg.open){cx.font='9px "Lilita One",Nunito,sans-serif';cx.textAlign='center';cx.textBaseline='middle';txt(HL?__("Um em cada botão!"):__("Pise no botão!"),tg.gx*T+12,2.6*T);cx.textAlign='left'}}}
function stepTeam(dt){for(const tg of M.team||[]){tg.hintT=Math.max(0,tg.hintT-dt);if(tg.open)continue;
 const on=(pl,x)=>!!(pl&&!pl.dead&&pl.on&&Math.floor((pl.x+8)/T)===x&&Math.abs(pl.y+pl.h-13*T)<3);
 tg.pa=on(PT,tg.a)||on(HL,tg.a);tg.pb=on(PT,tg.b)||on(HL,tg.b);
 const coop=!!(HL&&NET.conn),ok=coop?((on(PT,tg.a)&&on(HL,tg.b))||(on(HL,tg.a)&&on(PT,tg.b))):(tg.pa||tg.pb);
 if(ok){tg.open=1;for(let y=0;y<13;y++)if(M.g[y][tg.gx]==='G'){M.g[y][tg.gx]='.';(M.broken=M.broken||[]).push([tg.gx,y]);if(y%2===0)burst(tg.gx*T+12,y*T+12,y%4?'#ffd23f':'#a8703f',5,140)}
  sfx('win');shake=.35;score+=coop?300:50;say(coop?__("Trabalho em equipe! +300"):__("Portão aberto!"),tg.gx*T+12,8*T)}
 else if(coop&&(tg.pa||tg.pb)&&tg.hintT<=0){tg.hintT=3;say(__("Chame o parceiro para o outro botão!"),tg.gx*T,7*T)}}}
function underBand(th){
 const bot=H*T;if(camY+VH<=bot)return;const y2=camY+VH+6;
 const a=Math.max(0,Math.floor(camX/T)),b=Math.min(M.W-1,Math.floor((camX+VW)/T)+1);
 const gD=lg(bot,bot+140,th.dk,'#1a110a'),gH=lg(bot,bot+50,'#140c06','#040201'),gW=lg(bot,bot+120,'#0f4f8f','#041a33');
 for(let x=a;x<=b;x++){const X=x*T,hole=M.g[H-1][x]!=='#',wet=M.water&&x>=M.water.x0;
  cx.fillStyle=wet?gW:hole?gH:gD;cx.fillRect(X,bot,T+.5,y2-bot);
  if(!hole&&!wet){const h=hs(x,77);if(h%3===0)el(X+6+h%12,bot+16+(h>>4)%60,3.2,2,'rgba(0,0,0,.28)');if(h%4===1)el(X+5+(h>>3)%14,bot+34+(h>>6)%70,2.6,1.8,'rgba(255,255,255,.12)')}}
}
function decor(th,now){
 const a=Math.max(0,Math.floor(camX/T)),b=Math.min(M.W-1,Math.floor((camX+VW)/T)+1);
 for(let x=a;x<=b;x++){
  if(!(M.g[13][x]==='#'&&M.g[12][x]==='.'))continue;
  const h=hs(x,99);if(h%5)continue;
  const X=x*T+12,Y=13*T;
  if(th.deco==='bush'){el(X,Y-5,10,7,'#2f8a3c');el(X-8,Y-2,7,5,'#2f8a3c');el(X+8,Y-2,7,5,'#2f8a3c');el(X-2,Y-8,5,3,'#55ad5c');if(h%2){el(X+4,Y-4,1.5,1.5,'#e2483d');el(X-5,Y-6,1.5,1.5,'#e2483d')}}
  else if(th.deco==='cactus'){ol(.8);cx.fillStyle=lg(Y-20,Y,'#7cbf4a','#3f7a2a');rr(X-3,Y-20,6,20,3,1);rr(X-10,Y-14,5,8,2.5,1);rr(X+5,Y-17,5,9,2.5,1);cx.fillStyle='#3f7a2a';cx.fillRect(X-6,Y-9,4,3);cx.fillRect(X+2,Y-11,4,3);el(X,Y-21,2,1.5,'#ff6f9a')}
  else if(th.deco==='sky'){}
  else if(th.deco==='savana'){cx.strokeStyle='#b8902a';cx.lineWidth=1.3;cx.lineCap='round';for(let k=-3;k<=3;k++){cx.beginPath();cx.moveTo(X+k*2,Y);cx.quadraticCurveTo(X+k*3,Y-6,X+k*4+Math.sin(now*2+x+k)*1.5,Y-10-(k%2?3:0));cx.stroke()}}
  else if(th.deco==='coral'){cx.strokeStyle='#2f9a5a';cx.lineWidth=2.4;cx.lineCap='round';for(let k=0;k<3;k++){cx.beginPath();cx.moveTo(X-6+k*6,Y);for(let j=1;j<=4;j++)cx.lineTo(X-6+k*6+Math.sin(now*2+j+k+x)*3,Y-j*6-k*2);cx.stroke()}
   if(h%2){ol(.7);cx.fillStyle='#ff8a7a';rr(X+6,Y-10,3,10,1.5,1);rr(X+3,Y-15,3,8,1.5,1);rr(X+9,Y-14,3,7,1.5,1)}}
  else{const gl=.35+.25*Math.sin(now*2+x);const rg=cx.createRadialGradient(X,Y-8,1,X,Y-8,18);rg.addColorStop(0,`rgba(109,255,176,${gl})`);rg.addColorStop(1,'rgba(109,255,176,0)');cx.fillStyle=rg;cx.fillRect(X-18,Y-26,36,36);
   ol(.7);cx.fillStyle='#d9d2ff';rr(X-1.5,Y-8,3,8,1,1);cx.fillStyle=lg(Y-14,Y-7,'#9b8cff','#5a4bd0');cx.beginPath();cx.ellipse(X,Y-9,7,4.5,0,Math.PI,0);cx.closePath();fs();el(X-3,Y-11,1.2,1,th.glow);el(X+2.5,Y-12,1,.8,th.glow)}
 }
}

function shadow(x,w,yb){let ty=Math.floor((yb+1)/T);const tx=Math.floor(x/T);while(ty<H&&!stand(tx,ty))ty++;if(ty>=H)return;const gy=ty*T,d=gy-yb;if(d>150||d<-2)return;const k=1-d/150;cx.fillStyle=`rgba(0,0,0,${.3*k})`;cx.beginPath();cx.ellipse(x,gy,w*.5*(.6+.4*k),2.6*k+.6,0,0,7);cx.fill()}

function drawFlags(now){
 for(const c of M.cps||[]){const mx=c.x*T+10;if(mx<camX-40||mx>camX+VW+40)continue;ol(.7);cx.fillStyle='#e6ecf3';rr(mx,13*T-46,3,46,1,1);
  cx.fillStyle=c.on?'#ffcf3f':'#8a97a8';cx.beginPath();cx.moveTo(mx+3,13*T-46);cx.lineTo(mx+20,13*T-39+(c.on?Math.sin(now*6)*1.5:0));cx.lineTo(mx+3,13*T-32);cx.closePath();fs()}
 if(M.arena&&M.boss.hp>0){const X=M.A*T-8;for(let y=0;y<13;y++){cx.strokeStyle='#2f8a3c';cx.lineWidth=2;cx.beginPath();cx.moveTo(X+4,y*T);cx.quadraticCurveTo(X+8+Math.sin(now*3+y)*2,y*T+12,X+4,y*T+T);cx.stroke();el(X+7,y*T+8,3,2,'#4cbf35')}}
 if(lvl===NLV-1){drawSchool(now);return}
 if(!M.cre)drawSign();
 if(!M.flagOn)return;
 const fx=M.flag+10,fy=13*T,ph=120*M.flagH;
 ol(.8);cx.fillStyle=lg(fy-ph,fy,'#ffffff','#b9c3cf');rr(fx,fy-ph,4,ph,1.5,1);el(fx+2,fy-ph-2,5,5,'#ffcf3f',1);
 const w=Math.sin(now*6)*3;cx.fillStyle='#ff6f59';cx.beginPath();cx.moveTo(fx+4,fy-ph+4);cx.quadraticCurveTo(fx+20,fy-ph+10+w,fx+36,fy-ph+16);cx.quadraticCurveTo(fx+20,fy-ph+22-w,fx+4,fy-ph+30);cx.closePath();fs();
 cx.fillStyle='#5c3a1e';rr(fx-8,fy-6,20,6,2,1);
}

function drawCoins(now){
 const ban=LV[lvl].banana;
 for(const c of M.coins){if(c.got||c.x<camX-20||c.x>camX+VW+20)continue;
  if(ban){drawBanana(c.x,c.y+Math.sin(now*3+c.x)*1.5,Math.sin(now*3+c.x)*.25);continue}
  const w=Math.abs(Math.cos(now*4+c.x*.05))*7+1.5,by=Math.sin(now*3+c.x)*1.5;
  ol(.7);cx.fillStyle='#c98a00';cx.beginPath();cx.ellipse(c.x,c.y+by,w,8.5,0,0,7);fs();
  cx.fillStyle=lg(c.y-7,c.y+7,'#fff3a0','#ffb800');cx.beginPath();cx.ellipse(c.x,c.y+by,Math.max(1,w-2),6.5,0,0,7);cx.fill();
  if(w>4){cx.fillStyle='rgba(255,255,255,.8)';cx.fillRect(c.x-1,c.y+by-4,2,8)}}
}

function seg(x1,y1,x2,y2,w,c){cx.lineCap='round';cx.strokeStyle=OL;cx.lineWidth=w+1.4;cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke();cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke()}
// cavalinho marrom: origem no centro da base, olhando para a direita
function drawCap(t,walk){
 const ph=t*14,b1='#b06a30',b2='#6f3c17';
 cx.strokeStyle='#3a2210';cx.lineWidth=3.2;cx.lineCap='round';cx.beginPath();cx.moveTo(-12,-18);cx.quadraticCurveTo(-19,-13+Math.sin(t*6)*2,-17,-5);cx.stroke();
 const L=[-9,-6,8,11];
 for(let i=0;i<4;i++){const a=walk?Math.sin(ph+i*1.7)*.45:0,lx=L[i],x2=lx+Math.sin(a)*11,c=i%2?'#7a4520':'#5b3416';seg(lx,-12,x2,-2,2.6,c);ol(.7);cx.fillStyle='#2a1a10';rr(x2-1.7,-2.4,3.4,2.4,.8,1)}
 ol();cx.fillStyle=lg(-24,-9,b1,b2);cx.beginPath();cx.ellipse(0,-15.5,13.5,6.6,0,0,7);fs();
 el(0,-11.6,9,2.4,'rgba(255,220,180,.2)');el(-4,-18.5,6,1.6,'rgba(255,255,255,.12)');
 cx.fillStyle=lg(-32,-12,b1,b2);cx.beginPath();cx.moveTo(7,-19.5);cx.lineTo(11.5,-31);cx.lineTo(17,-29);cx.lineTo(14.5,-15);cx.closePath();fs();
 cx.save();cx.translate(14.5,-30);cx.rotate(.38);cx.fillStyle=lg(-4,4,b1,b2);rr(-2,-3.2,11.5,6,2.8,1);cx.fillStyle='#8a5530';rr(6.3,-2.8,4.4,5.2,2.2,1);cx.restore();
 el(19.6,-25.6,.8,.6,'#1a0d05');el(15.6,-28.4,1.15,1.15,'#111');el(15.9,-28.8,.4,.4,'#fff');
 cx.fillStyle=b2;cx.beginPath();cx.moveTo(12.2,-31.5);cx.lineTo(13.4,-35.6);cx.lineTo(15,-31.4);cx.closePath();fs();
 cx.fillStyle='#3a2210';cx.beginPath();cx.moveTo(7.5,-20);cx.quadraticCurveTo(8.5,-30.5,13,-33);cx.lineTo(11,-28);cx.quadraticCurveTo(10,-23,6.8,-18);cx.closePath();cx.fill();
 cx.fillStyle=lg(-24,-18,'#ff6a5a','#c7372b');rr(-6,-23.5,11,5,2,1);cx.fillStyle='#ffcf3f';cx.fillRect(-6,-20,11,1.4);
 cx.strokeStyle='#2a1a10';cx.lineWidth=.6;cx.beginPath();cx.moveTo(19.2,-25);cx.lineTo(4,-24);cx.stroke();
}

// tucano: origem no centro do corpo, olhando para a direita
function drawTuc(t,flap){
 ol();
 cx.fillStyle='#151515';cx.beginPath();cx.moveTo(-10,0);cx.lineTo(-19,-4);cx.lineTo(-18,4);cx.closePath();fs();
 cx.fillStyle=lg(-8,8,'#3a3a3a','#0d0d0d');cx.beginPath();cx.ellipse(0,0,11,8,0,0,7);fs();
 el(6,0,4.5,5.5,'#fff3b0');cx.fillStyle='#e84a3c';cx.fillRect(2,5.5,6,2);
 cx.fillStyle='#1a1a1a';cx.beginPath();cx.arc(7,-6,5.5,0,7);fs();
 el(8,-7,2.6,2.6,'#4fb3ff');el(8.4,-7,1.2,1.2,'#111');el(8.9,-7.6,.4,.4,'#fff');
 cx.fillStyle=lg(-10,-3,'#ffe066','#ff7a1a');cx.beginPath();cx.moveTo(11,-10);cx.quadraticCurveTo(22,-10.5,26.5,-5);cx.quadraticCurveTo(20,-2.5,11,-3);cx.closePath();fs();
 cx.strokeStyle='rgba(0,0,0,.25)';cx.lineWidth=.6;cx.beginPath();cx.moveTo(12,-6.5);cx.quadraticCurveTo(19,-6.5,25,-5);cx.stroke();
 el(25.3,-5,1.6,1.6,'#1a1a1a');
 const a=Math.sin(t*(flap?22:8))*.7;
 ol();cx.save();cx.translate(-2,-2);cx.rotate(-a);cx.fillStyle=lg(-4,4,'#444','#151515');cx.beginPath();cx.ellipse(-4,0,9,4,0,0,7);fs();cx.restore();
}

function drawAnt(t,dark){
 const s=Math.sin(t*22);
 cx.strokeStyle='#2a0f0a';cx.lineWidth=1.3;
 for(let i=0;i<3;i++){const bx=-3+i*4,ph=(i%2?s:-s)*2.5;cx.beginPath();cx.moveTo(bx,-6);cx.lineTo(bx-2+ph,-3);cx.lineTo(bx-3+ph*1.3,0);cx.stroke()}
 ol(.8);cx.fillStyle=dark?lg(-12,-1,'#5a5a6e','#15151f'):lg(-12,-1,'#e3553f','#6e1a12');
 cx.beginPath();cx.ellipse(-7,-7,6.5,5,-.15,0,7);fs();
 cx.beginPath();cx.ellipse(0,-7,3.2,2.6,0,0,7);fs();
 cx.beginPath();cx.ellipse(6.5,-8,4.3,3.8,0,0,7);fs();
 el(-8,-9.5,2.6,1.1,'rgba(255,255,255,.38)');el(6,-10.3,1.6,.8,'rgba(255,255,255,.4)');
 el(8,-9,1.6,1.7,'#fff');el(8.6,-9,.8,1,'#111');
 cx.strokeStyle='#2a0f0a';cx.lineWidth=.9;cx.beginPath();cx.moveTo(7,-11.5);cx.quadraticCurveTo(9,-16,13,-15+Math.sin(t*6)*.8);cx.moveTo(5.5,-11.5);cx.quadraticCurveTo(6,-15,9,-16);cx.stroke();
 cx.fillStyle='#2a0f0a';cx.beginPath();cx.moveTo(10,-7.5);cx.lineTo(13,-6);cx.lineTo(10,-5);cx.fill();
}

function drawCrown(){ol(.6);cx.fillStyle=lg(-18,-12,'#fff1a0','#e0a800');cx.beginPath();cx.moveTo(3.5,-11);cx.lineTo(3,-16);cx.lineTo(5.2,-13.5);cx.lineTo(6.5,-17);cx.lineTo(7.8,-13.5);cx.lineTo(10,-16);cx.lineTo(9.5,-11);cx.closePath();fs();el(6.5,-12.3,.8,.8,'#e2483d')}

function drawDino(t,walk,angry,col,stun){
 ol();const s=walk?Math.sin(t*(angry?18:10)):0;
 cx.fillStyle=col.b;rr(-6-s*2,-9,5,9,2,1);rr(-7-s*2,-2.5,7,2.5,1,1);
 cx.fillStyle=lg(-20,-8,col.a,col.b);cx.beginPath();cx.moveTo(-5,-17);cx.quadraticCurveTo(-14,-18,-18,-12+Math.sin(t*4));cx.quadraticCurveTo(-12,-10.5,-4,-9.5);cx.closePath();fs();
 cx.fillStyle=col.sp;for(const px of[-6,-2,2]){cx.beginPath();cx.moveTo(px-2,-19.3);cx.lineTo(px,-23.5);cx.lineTo(px+2,-19.8);cx.closePath();fs()}
 cx.fillStyle=lg(-21,-6,col.a,col.b);cx.beginPath();cx.ellipse(0,-13,9.5,7.5,-.2,0,7);fs();
 el(1,-10,6,3.4,col.belly);
 cx.fillStyle=col.a;rr(1+s*2,-9,5,9,2,1);rr(0+s*2,-2.5,7,2.5,1,1);
 cx.fillStyle=lg(-27,-14,col.a,col.b);rr(4,-23,8,10,3,1);
 cx.fillStyle=col.sp;cx.beginPath();cx.moveTo(5,-24);cx.lineTo(6,-28);cx.lineTo(8,-24);cx.closePath();fs();
 const open=angry?2.2+Math.sin(t*20)*.8:.6;
 cx.fillStyle=col.b;rr(8,-20.5+open,10,3,1.5,1);
 cx.fillStyle=lg(-28,-19,col.a,col.b);rr(6,-28,14,8.5,3.5,1);
 cx.fillStyle='#fff';for(let i=0;i<4;i++){cx.beginPath();cx.moveTo(10+i*2.4,-19.6);cx.lineTo(11.2+i*2.4,-18+open*.4);cx.lineTo(12.4+i*2.4,-19.6);cx.fill()}
 el(13.5,-25,2,2,'#fff',1);el(14.2,-25,1,1.3,'#111');el(18.5,-26,.6,.5,'#1a1a1a');
 if(angry||stun){cx.strokeStyle='#1a1a1a';cx.lineWidth=1.1;cx.beginPath();cx.moveTo(11.3,-27.5);cx.lineTo(16,-26.4);cx.stroke()}
 ol();cx.fillStyle=col.a;rr(8,-14,5,2.2,1,1);
 if(stun){for(let i=0;i<3;i++){const a=t*5+i*2.1;el(12+Math.cos(a)*7,-32+Math.sin(a)*2,1.6,1.6,'#ffe14a')}}
}

function drawUfo(t){
 cx.fillStyle='rgba(109,255,176,.12)';cx.beginPath();cx.moveTo(-6,4);cx.lineTo(6,4);cx.lineTo(12,26);cx.lineTo(-12,26);cx.closePath();cx.fill();
 ol(.8);cx.fillStyle='rgba(170,255,215,.5)';cx.beginPath();cx.ellipse(0,-2,6.5,6.5,0,Math.PI,0);cx.closePath();fs();
 el(0,-3.5,3.2,3.6,'#7cfc6a');el(-1.3,-4,1,1.6,'#111');el(1.3,-4,1,1.6,'#111');
 cx.fillStyle=lg(-3,5,'#f4f7fb','#7f8a99');cx.beginPath();cx.ellipse(0,1,13,4.5,0,0,7);fs();
 el(0,1.6,13,1.1,'rgba(0,0,0,.15)');
 const C=['#ff6f59','#ffcf3f','#6dffb0'];for(let i=0;i<5;i++)el(-9+i*4.5,2,1.2,1.2,C[(Math.floor(t*6)+i)%3]);
 el(0,5,5,1.4,'rgba(109,255,176,.7)');
}

function drawMother(t,low){
 if(low){cx.fillStyle='rgba(109,255,176,.13)';cx.beginPath();cx.moveTo(-14,10);cx.lineTo(14,10);cx.lineTo(30,80);cx.lineTo(-30,80);cx.closePath();cx.fill()}
 ol(1.1);cx.fillStyle='rgba(170,255,215,.45)';cx.beginPath();cx.ellipse(0,-4,19,17,0,Math.PI,0);cx.closePath();fs();
 el(0,-8,8,9,'#7cfc6a',1);el(-3.5,-9,2.4,3.6,'#111');el(3.5,-9,2.4,3.6,'#111');el(-3,-10.5,.8,.8,'#fff');el(4,-10.5,.8,.8,'#fff');
 cx.strokeStyle='#1a1a1a';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(-6,-14);cx.lineTo(-1.5,-12.5);cx.moveTo(6,-14);cx.lineTo(1.5,-12.5);cx.stroke();
 cx.strokeStyle='#7cfc6a';cx.lineWidth=1;cx.beginPath();cx.moveTo(-3,-16);cx.lineTo(-5,-21);cx.moveTo(3,-16);cx.lineTo(5,-21);cx.stroke();el(-5,-21.5,1.3,1.3,'#ffcf3f');el(5,-21.5,1.3,1.3,'#ffcf3f');
 ol(1.1);cx.fillStyle=lg(-6,10,'#f4f7fb','#6d7888');cx.beginPath();cx.ellipse(0,2,46,11,0,0,7);fs();
 el(0,3,46,2.2,'rgba(0,0,0,.15)');el(0,-1,40,2,'rgba(255,255,255,.35)');
 const C=['#ff6f59','#ffcf3f','#6dffb0','#4fb3ff'];for(let i=0;i<9;i++)el(-36+i*9,4,2,2,C[(Math.floor(t*6)+i)%4]);
 ol(.9);cx.fillStyle='#4a5260';rr(-7,10,14,5,2,1);el(0,15,5,1.6,'rgba(109,255,176,.9)');
}

function leg(hx,hy,a1,a2,c,shoe){const kx=hx+Math.sin(a1)*4.8,ky=hy+Math.cos(a1)*4.8,ax=kx+Math.sin(a2)*4.6,ay=ky+Math.cos(a2)*4.6;seg(hx,hy,kx,ky,3.4,c);seg(kx,ky,ax,ay,3,c);ol(.7);cx.fillStyle=shoe;cx.beginPath();cx.ellipse(ax+1.2,ay+.5,2.7,1.45,0,0,7);fs();if(P.mola>0){cx.fillStyle='#fff';cx.fillRect(ax-1.4,ay+1.1,5.4,.8);const h=P.on?2.2:4.8;cx.lineCap='round';for(const[c,w]of[[OL,1.9],['#e6eef5',1]]){cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(ax+1.2,ay+1.8);for(let i=1;i<=4;i++)cx.lineTo(ax+1.2+(i%2?1.8:-1.8),ay+1.8+i*h/4);cx.stroke()}cx.fillStyle='#8a96a6';cx.fillRect(ax-.8,ay+1.8+h,4,.9)}}
function arm(sx,sy,a1,a2,sleeve){const ex=sx+Math.sin(a1)*3.9,ey=sy+Math.cos(a1)*3.9,hx=ex+Math.sin(a2)*3.6,hy=ey+Math.cos(a2)*3.6;seg(sx,sy,ex,ey,2.9,'#f2c296');seg(sx,sy,sx+Math.sin(a1)*2,sy+Math.cos(a1)*2,3.3,sleeve);seg(ex,ey,hx,hy,2.5,'#f2c296');el(hx,hy,1.35,1.35,'#f2c296',1)}
const KP0={cap1:'#5fe07f',cap2:'#238a3e',sh1:'#ff6656',sh2:'#c7372b',sl1:'#b8312a',sl2:'#d8443a',hair:'#d9b24c',hair2:'#e8c766',pn1:'#244a91',pn2:'#2f5fb8'};
const KPF={cap1:'#6fb8ff',cap2:'#2a6fd6',sh1:'#ffd84a',sh2:'#e0a800',sl1:'#c99400',sl2:'#e8b000',hair:'#3a2414',hair2:'#5a3a24',pn1:'#3f3f52',pn2:'#55556a'};
let KP=KP0,KPT=KP0;
const ROUPAS=[{n:__("Verde"),c:0,p:KP0},
 {n:__("Azul"),c:40,p:Object.assign({},KP0,{cap1:'#6fb8ff',cap2:'#2a6fd6',sh1:'#f4f8ff',sh2:'#c9d6ea',sl1:'#9fb6d6',sl2:'#dfe8f6'})},
 {n:__("Vermelha"),c:40,p:Object.assign({},KP0,{cap1:'#ff6a5a',cap2:'#c7342a',sh1:'#3a86ff',sh2:'#2a5fc7',sl1:'#2450a8',sl2:'#3a70d8'})},
 {n:__("Roxa"),c:60,p:Object.assign({},KP0,{cap1:'#b88aff',cap2:'#6a3fc7',sh1:'#ff8ac2',sh2:'#c93a8a',sl1:'#b02a78',sl2:'#e05aa0'})},
 {n:__("Dourada"),c:120,p:Object.assign({},KP0,{cap1:'#ffe680',cap2:'#d9a800',sh1:'#2fa84f',sh2:'#1f7a3a',sl1:'#1a6a32',sl2:'#2f9a4f'})}];
function drawRider(now,sit){if(!P.ch){KP=KPT;drawKid(now,sit);KP=KPT;return}if(P.ch==='amigo'){KP=KPF;drawKid(now,sit);KP=KPT;return}
 cx.save();cx.translate(0,-3);drawHelperBody(P.ch,now,!sit&&Math.abs(P.vx)>20&&P.on,P.anim,P.vx,P.on,P.shotT);cx.restore()}
// Tutui: origem no topo-centro (altura 26), olhando para a direita
function drawKid(now,sit){
 const run=Math.abs(P.vx)>20&&P.on&&!sit,air=!P.on&&!P.dead&&!sit,ph=P.anim;
 const sw=run?Math.sin(ph):0,bk1=run?Math.max(0,Math.cos(ph))*1.1:.08,bk2=run?Math.max(0,-Math.cos(ph))*1.1:.08;
 const shoe=P.mola>0?'#ff5a4a':'#f4f4f4',shoe2=P.mola>0?'#d63a2e':'#d6d6d6';
 ol(.8);
 if(P.jet>0){cx.fillStyle=lg(9,20,'#eef2f6','#8d98a6');rr(-8,9,3.6,10.5,1.5,1);rr(-5.4,9,3.4,10.5,1.5,1);cx.fillStyle='#ffcf3f';cx.fillRect(-8,12,6,1.3)}
 else{cx.fillStyle=lg(10,19,'#e7a04f','#9c5a1f');rr(-7.6,10,4.6,8.4,1.8,1);cx.fillStyle='rgba(0,0,0,.18)';cx.fillRect(-7,14,3.4,1)}
 if(sit)leg(-.4,16.5,1.35,.2,KP.pn1,shoe2);else if(air)leg(-.4,16.5,-.45,-1.25,KP.pn1,shoe2);else leg(-.4,16.5,-sw*.7,-sw*.7-bk1,KP.pn1,shoe2);
 arm(-.9,10.8,sit?.6:air?-2.5:sw*.8,sit?1.2:air?-2.9:sw*.8+.5,KP.sl1);
 ol(.8);cx.fillStyle=lg(9,17,KP.sh1,KP.sh2);rr(-3.9,9.5,7.8,7.6,2.6,1);
 cx.fillStyle='rgba(255,255,255,.28)';cx.fillRect(-2.6,10.6,1.3,5.4);cx.fillStyle='rgba(0,0,0,.12)';cx.fillRect(1.8,10.4,1.6,6.2);
 cx.fillStyle='#f4f4f4';cx.beginPath();cx.moveTo(-1.6,9.6);cx.lineTo(.4,11.4);cx.lineTo(2.2,9.6);cx.closePath();cx.fill();
 cx.fillStyle=lg(15,18,'#3d72d6','#2a56a8');rr(-3.7,15.4,7.4,2.6,1,1);cx.fillStyle='#6b4224';cx.fillRect(-3.6,15.4,7.2,.9);
 if(sit)leg(.6,16.5,1.35,.2,KP.pn2,shoe);else if(air)leg(.6,16.5,.75,.05,KP.pn2,shoe);else leg(.6,16.5,sw*.7,sw*.7-bk2,KP.pn2,shoe);
 ol(.8);cx.fillStyle='#f2c296';rr(-1.1,7.8,2.4,2.2,1,1);
 el(-1.2,3.9,3.6,4.3,KP.hair,1);
 cx.fillStyle=lg(0,9,'#f9d2aa','#e6b083');cx.beginPath();cx.ellipse(.7,4.5,4.1,4.6,0,0,7);fs();
 el(-1.7,4.9,1,1.4,'#e6b083',1);
 el(4.7,5.7,.75,.85,'#e0a578');
 const blink=(now%3.4)<.12;
 if(blink){cx.fillStyle='#2a1a10';cx.fillRect(2.1,4.6,1.8,.6)}else{el(3,4.6,1.05,1.3,'#fff');el(3.35,4.8,.62,.82,'#3b2414');el(3.5,4.5,.22,.22,'#fff')}
 cx.strokeStyle='#b08a3a';cx.lineWidth=.6;cx.beginPath();cx.moveTo(2,3);cx.lineTo(4,2.7);cx.stroke();
 cx.strokeStyle='#a8473a';cx.lineWidth=.55;cx.beginPath();cx.arc(3.3,6.8,1.05,.25,Math.PI-.7);cx.stroke();
 el(2.4,6.4,.9,.55,'rgba(255,120,110,.35)');
 ol(.8);cx.fillStyle=lg(-2,3,KP.cap1,KP.cap2);cx.beginPath();cx.arc(.5,2.5,4.5,Math.PI,0);cx.closePath();fs();rr(3.2,1.5,5.8,1.8,.9,1);
 cx.fillStyle='rgba(255,255,255,.3)';cx.fillRect(-1.5,.2,2,1.2);
 cx.fillStyle=KP.hair2;cx.beginPath();cx.moveTo(-4.4,2.2);cx.lineTo(-6,5.2);cx.lineTo(-3.4,4);cx.lineTo(-4.6,7);cx.lineTo(-2.2,5);cx.closePath();cx.fill();cx.beginPath();cx.moveTo(1.6,2.6);cx.lineTo(2.8,4.2);cx.lineTo(3.4,2.6);cx.closePath();cx.fill();
 // braço da frente com a arma de bolhas
 arm(1,10.8,sit?.9:.75,1.75,KP.sl2);
 ol(.8);cx.fillStyle=lg(11.5,16,'#9fe8ff','#2a9fd6');rr(4.4,11.6,7.4,4,1.9,1);
 cx.fillStyle='#ff6f9a';rr(11.2,12.3,2.4,2.6,.9,1);
 el(7.2,10.6,2.1,2.1,'rgba(210,245,255,.95)',1);el(6.6,10.1,.7,.6,'#fff');
 el(5.8,14.4,1.35,1.35,'#f2c296',1);
 if(P.shotT>0)el(15,13.6,2.4+P.shotT*14,2.4+P.shotT*14,'rgba(210,245,255,.7)');
}
function drawOnca(t,run,dash){
 const ph=t*16;ol();
 cx.strokeStyle='#c27a1f';cx.lineWidth=2.6;cx.lineCap='round';cx.beginPath();cx.moveTo(-9,17);cx.quadraticCurveTo(-15,13+Math.sin(t*5)*2,-14,8);cx.stroke();el(-14,8,1.4,1.4,'#2a1a10');
 const lx=[-6,-3,4,7];for(let i=0;i<4;i++){const a=run?Math.sin(ph+(i%2?Math.PI:0)+(i>1?.6:0))*.55:0,x0=lx[i];seg(x0,19,x0+Math.sin(a)*6.5,25,2.6,i%2?'#e8a63a':'#c98a2a');el(x0+Math.sin(a)*6.5+.6,25.4,1.6,.9,'#f4d9a0')}
 ol();cx.fillStyle=lg(12,24,'#f6bb45','#c27a1f');cx.beginPath();cx.ellipse(0,18,10,5,dash?-.08:0,0,7);fs();
 el(1,20.6,7,1.9,'#fbe7bd');
 cx.strokeStyle='#3a2410';cx.lineWidth=.8;for(const[rx,ry]of[[-6,16],[-2,14.8],[2,16.4],[-4,19],[5,15.4],[0,18.6],[-8,18.6]]){cx.beginPath();cx.arc(rx,ry,1.2,0,5);cx.stroke()}
 ol();cx.fillStyle=lg(9,19,'#f6bb45','#d48a26');cx.beginPath();cx.arc(10.5,14.5,4.6,0,7);fs();
 el(13.6,16.2,2.6,2,'#fbe7bd',1);el(15.7,15.3,.9,.7,'#2a1a10');
 cx.fillStyle='#d48a26';cx.beginPath();cx.arc(8,10.4,1.6,0,7);fs();
 el(11.7,13.2,1.1,1.2,'#fff');el(12.1,13.3,.6,.8,'#1a1a1a');
 cx.fillStyle=lg(8,12,'#5fe07f','#238a3e');cx.beginPath();cx.arc(9.8,11.6,3.4,Math.PI,0);cx.closePath();fs();rr(12.2,10.8,3.6,1.3,.6,1);
 if(dash){cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=1;for(let i=0;i<3;i++){cx.beginPath();cx.moveTo(-14-i*3,12+i*4);cx.lineTo(-26-i*3,12+i*4);cx.stroke()}
  for(let i=0;i<3;i++){cx.beginPath();cx.moveTo(16,11+i*2.5);cx.lineTo(21.5,8.5+i*2.5);cx.stroke()}}
}
function drawArara(t,flap){
 const a=Math.sin(t*(flap?26:9));ol(.8);
 cx.fillStyle='#d62b28';cx.beginPath();cx.moveTo(-2,17);cx.lineTo(-9,27);cx.lineTo(-5,27.5);cx.lineTo(1,18);cx.closePath();fs();
 cx.fillStyle='#2a6fd6';cx.beginPath();cx.moveTo(-1,18);cx.lineTo(-6,28);cx.lineTo(-3,28);cx.lineTo(2,18.5);cx.closePath();fs();
 cx.save();cx.translate(-1,11);cx.rotate(-.9*a-.2);cx.fillStyle='#a81c1a';cx.beginPath();cx.ellipse(-6,0,7,3,0,0,7);fs();cx.restore();
 cx.fillStyle=lg(6,20,'#ff4a3d','#c41f1c');cx.beginPath();cx.ellipse(0,13,5,7,.25,0,7);fs();
 cx.save();cx.translate(0,11);cx.rotate(-1.1*a);
 cx.fillStyle='#2a6fd6';cx.beginPath();cx.ellipse(-8,1,9,3.4,0,0,7);fs();
 cx.fillStyle='#ffd23f';cx.beginPath();cx.ellipse(-5,.4,5,2.4,0,0,7);fs();
 cx.fillStyle='#e2302b';cx.beginPath();cx.ellipse(-2,0,3,2,0,0,7);fs();cx.restore();
 cx.fillStyle=lg(1,9,'#ff4a3d','#d62b28');cx.beginPath();cx.arc(2.6,5,4,0,7);fs();
 el(4,5,2.2,2,'#fff',1);el(4.4,4.8,.8,.9,'#111');
 cx.fillStyle='#f0e6d6';cx.beginPath();cx.moveTo(5.8,3.4);cx.quadraticCurveTo(10,3.6,9.4,8);cx.quadraticCurveTo(7.5,6.4,5.8,6.6);cx.closePath();fs();
 cx.fillStyle='#222';cx.beginPath();cx.moveTo(6,6.4);cx.quadraticCurveTo(7.8,6.6,8.6,8.2);cx.quadraticCurveTo(6.8,8.2,6,7.4);cx.closePath();cx.fill();
 cx.fillStyle=lg(-1,3,'#5fe07f','#238a3e');cx.beginPath();cx.arc(2.2,2.6,3.6,Math.PI,0);cx.closePath();fs();rr(4.6,1.8,4,1.3,.6,1);
 cx.strokeStyle='#555';cx.lineWidth=1;cx.beginPath();cx.moveTo(0,19.5);cx.lineTo(0,22);cx.moveTo(2,19.5);cx.lineTo(2.5,22);cx.stroke();
}
function drawTatu(t,run,roll,ang){
 ol();
 if(roll){cx.save();cx.translate(0,17);cx.rotate(ang);cx.fillStyle=lg(-9,9,'#c9a67c','#7a5d3e');cx.beginPath();cx.arc(0,0,9,0,7);fs();
  cx.strokeStyle='rgba(60,40,20,.7)';cx.lineWidth=1.1;for(let i=0;i<4;i++){const a=i*Math.PI/4;cx.beginPath();cx.moveTo(Math.cos(a)*9,Math.sin(a)*9);cx.lineTo(-Math.cos(a)*9,-Math.sin(a)*9);cx.stroke()}
  cx.beginPath();cx.arc(0,0,5,0,7);cx.stroke();ol();cx.fillStyle=lg(-8,-2,'#5fe07f','#238a3e');cx.beginPath();cx.arc(0,-6.5,2.8,0,7);fs();cx.restore();
  cx.strokeStyle='rgba(255,255,255,.7)';cx.lineWidth=1;for(let i=0;i<3;i++){cx.beginPath();cx.moveTo(-11-i*3,13+i*4);cx.lineTo(-19-i*3,13+i*4);cx.stroke()}return}
 const s=run?Math.sin(t*20):0;
 cx.fillStyle='#8a6a48';for(const[lx,k]of[[-6,1],[-2,-1],[4,1],[7,-1]])rr(lx+s*k*1.5,21,2.6,5,1,1);
 cx.fillStyle='#9a7a56';cx.beginPath();cx.moveTo(-10,20);cx.lineTo(-16,23);cx.lineTo(-10,22.4);cx.closePath();fs();
 cx.fillStyle=lg(10,23,'#c9a67c','#86684a');cx.beginPath();cx.ellipse(0,19,10.5,6.5,0,Math.PI,0);cx.lineTo(10.5,22);cx.lineTo(-10.5,22);cx.closePath();fs();
 cx.strokeStyle='rgba(70,50,30,.75)';cx.lineWidth=1;for(let i=-6;i<=6;i+=3){cx.beginPath();cx.moveTo(i,13.2+Math.abs(i)*.25);cx.lineTo(i*1.1,22);cx.stroke()}
 ol();cx.fillStyle=lg(15,23,'#b8936a','#8a6a48');cx.beginPath();cx.moveTo(8,16.5);cx.quadraticCurveTo(14,16,17,21);cx.lineTo(9,22);cx.closePath();fs();
 cx.fillStyle='#8a6a48';cx.beginPath();cx.ellipse(9,14.8,1.2,2.4,-.3,0,7);fs();
 el(12,18.2,.9,.9,'#111');el(17,20.8,.8,.6,'#3a2a1a');
 cx.fillStyle=lg(10,15,'#5fe07f','#238a3e');cx.beginPath();cx.arc(10.6,16,3,Math.PI,0);cx.closePath();fs();rr(12.6,15.3,3.2,1.2,.6,1);
}
function star(x,y,r,c){cx.fillStyle=c;cx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;cx.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}cx.closePath();fs()}
function drawAmulet(){const t=performance.now()/1000;
 const g=cx.createRadialGradient(0,0,1,0,0,12);g.addColorStop(0,'rgba(150,255,175,.6)');g.addColorStop(1,'rgba(150,255,175,0)');cx.fillStyle=g;cx.fillRect(-12,-12,24,24);
 ol(.9);cx.fillStyle=lg(-6,4,'#8af5a8','#238a3e');cx.beginPath();cx.arc(-1.5,3,7,Math.PI,0);cx.closePath();fs();
 cx.fillStyle='#2fa84f';cx.beginPath();cx.moveTo(4.5,1.4);cx.lineTo(10.5,1.4);cx.quadraticCurveTo(11.4,3.6,9,4.2);cx.lineTo(4.5,4.2);cx.closePath();fs();
 el(-1.5,-4.2,1.2,.9,'#2fa84f',1);ol(.6);star(-1.5,-.4,2.6,'#ffd23f');
 el(-5,0,1.6,.8,'rgba(255,255,255,.55)');
 ol(.5);const k=.75+.25*Math.sin(t*5);star(8,-6,1.8*k,'#fff6a0');star(-8.5,-5,1.3*(1.75-k),'#fff6a0')}
function drawMacaco(t,run,hang,air){
 const s=run?Math.sin(t*18):0;
 if(hang){cx.save();cx.translate(0,-2);cx.rotate(Math.sin(t*3)*.12);cx.translate(0,2)}
 cx.lineCap='round';cx.strokeStyle=OL;cx.lineWidth=3.4;cx.beginPath();cx.moveTo(-4,19);cx.quadraticCurveTo(-13,21,-12,12);cx.quadraticCurveTo(-11,7,-7.5,9.5);cx.stroke();cx.strokeStyle='#7a4a24';cx.lineWidth=2;cx.stroke();
 const lk=hang?.45:air?-.6:s;
 seg(-2,19,-3+lk*3,24.5,2.6,'#6b3f1d');seg(2,19,3-lk*3,24.5,2.6,'#8a5428');
 ol(.7);el(-2.2+lk*3,25.3,2.1,1.2,'#e8c49a',1);el(3.8-lk*3,25.3,2.1,1.2,'#e8c49a',1);
 if(hang)seg(-1.5,11,-1,-2,2.4,'#6b3f1d');else seg(-2,11,-5-s*2,17,2.4,'#6b3f1d');
 ol(.8);cx.fillStyle=lg(9,21,'#a8693a','#6b3f1d');cx.beginPath();cx.ellipse(0,15.5,5.2,6.3,0,0,7);fs();
 el(1,16.6,3.1,4.2,'#ecc9a0');
 el(-3.6,5.2,2.5,2.7,'#8a5428',1);el(-3.6,5.2,1.3,1.5,'#ecc9a0');
 ol(.8);cx.fillStyle=lg(0,10,'#b0723f','#7a4a24');cx.beginPath();cx.arc(.8,5.2,4.8,0,7);fs();
 cx.fillStyle='#ecc9a0';cx.beginPath();cx.ellipse(2.7,6.3,3.4,3.5,0,0,7);cx.fill();
 el(2.1,4.5,1.05,1.3,'#fff');el(4.4,4.5,1.05,1.3,'#fff');el(2.5,4.7,.58,.8,'#1a1a1a');el(4.8,4.7,.58,.8,'#1a1a1a');
 el(4,6.8,.9,.5,'#6b3f1d');cx.strokeStyle='#6b3f1d';cx.lineWidth=.6;cx.beginPath();cx.arc(3.7,7.3,1.5,.3,Math.PI-.3);cx.stroke();
 if(hang)seg(1.5,11,1,-2,2.4,'#8a5428');else seg(2,11,5.5+s*2,16,2.4,'#8a5428');
 ol(.7);el(hang?1:5.5+s*2,hang?-2:16,1.6,1.6,'#ecc9a0',1);
 ol(.8);cx.fillStyle=lg(-1,4,'#5fe07f','#238a3e');cx.beginPath();cx.arc(1,1.8,4.2,Math.PI,0);cx.closePath();fs();rr(3.6,.9,4.6,1.4,.7,1);
 if(hang)cx.restore();
}
function drawLeao(t,run,roar){
 const ph=t*15;
 cx.lineCap='round';cx.strokeStyle=OL;cx.lineWidth=3.6;cx.beginPath();cx.moveTo(-9,16);cx.quadraticCurveTo(-16,12+Math.sin(t*4)*2,-14,6);cx.stroke();cx.strokeStyle='#d9a23a';cx.lineWidth=2.2;cx.stroke();ol(.8);el(-14,5.5,2.3,2.3,'#8a3f12',1);
 const lx=[-6,-3,4,7];for(let i=0;i<4;i++){const a=run?Math.sin(ph+(i%2?Math.PI:0)+(i>1?.6:0))*.55:0,x0=lx[i];seg(x0,19,x0+Math.sin(a)*6.5,25,2.8,i%2?'#f2c14e':'#d9a23a');ol(.7);el(x0+Math.sin(a)*6.5+.6,25.4,1.8,1,'#fbe7bd',1)}
 ol();cx.fillStyle=lg(12,24,'#f6cf62','#c98d2a');cx.beginPath();cx.ellipse(0,18,10.5,5.4,0,0,7);fs();
 el(1,20.8,7,1.8,'#fbe7bd');
 ol();cx.fillStyle=lg(5,23,'#e0802e','#8a3f12');cx.beginPath();for(let i=0;i<18;i++){const a=i/18*Math.PI*2,r=i%2?6.4:8.6;cx.lineTo(10.5+Math.cos(a)*r,14+Math.sin(a)*r)}cx.closePath();fs();
 ol();cx.fillStyle=lg(9,19,'#f8d672','#e0a93c');cx.beginPath();cx.arc(11.2,14.5,4.9,0,7);fs();
 el(14.2,16.5,2.9,2.2,'#fbe7bd',1);el(16.4,15.3,1.15,.85,'#3a1a0a');
 if(roar){ol(.6);el(14.6,18.6,2.1,2,'#6a1010',1);cx.fillStyle='#fff';cx.fillRect(13.3,17,.8,1);cx.fillRect(15.4,17,.8,1)}
 el(12.6,13.2,1.15,1.25,'#fff');el(13,13.3,.62,.85,'#1a1a1a');
 cx.strokeStyle='#5a2a0a';cx.lineWidth=.6;cx.beginPath();cx.moveTo(11.6,11.6);cx.lineTo(13.8,11.9);cx.stroke();
 ol(.8);cx.fillStyle=lg(4,10,'#5fe07f','#238a3e');cx.beginPath();cx.arc(10.6,9.9,3.7,Math.PI,0);cx.closePath();fs();rr(13,9.1,3.9,1.3,.6,1);
}
function drawDad(D,now){if(!D||D.st==='wait'||D.st==='done')return;const stand=D.st==='stand';
 cx.save();cx.translate(D.x,D.y);cx.scale(D.face||1,1);const fl=Math.sin(now*14);
 ol(.9);cx.fillStyle=lg(4,34,'#ff4a3d','#a81c1a');cx.beginPath();
 if(stand){cx.moveTo(-4.5,9);cx.quadraticCurveTo(-9,20,-8+fl*.6,33);cx.lineTo(3,33);cx.quadraticCurveTo(1,20,3.5,9)}
 else{cx.moveTo(-4,8);cx.quadraticCurveTo(-18,15+fl*2,-26,28+fl*3);cx.lineTo(-13,30+fl*2);cx.quadraticCurveTo(-6,20,2,10)}
 cx.closePath();fs();
 const sw=D.run?Math.sin(D.ph||0)*3:0;if(stand){seg(-2,24,-2.4-sw,33,4,'#2a56c8');seg(2.2,24,2.6+sw,33,4,'#2f62d8');el(-2-sw,34,3.4,1.8,'#ff4a3d',1);el(3.4+sw,34,3.4,1.8,'#ff4a3d',1)}
 else{seg(-1,24,-8,32,4,'#2a56c8');seg(2,24,-4,33,4,'#2f62d8');el(-9.5,33.5,3.2,2,'#ff4a3d',1);el(-5.5,34.5,3.2,2,'#ff4a3d',1)}
 if(!stand&&D.st!=='carry')seg(-3,11,-9,18,3.2,'#2a56c8');
 ol(.9);cx.fillStyle=lg(9,26,'#5a8ff0','#2a56c8');rr(-5.8,9,11.6,16,4,1);
 cx.fillStyle='#ffd23f';rr(-5.8,21,11.6,3,1,1);
 ol(.6);cx.fillStyle='#ffd23f';cx.beginPath();cx.moveTo(0,10.6);cx.lineTo(4.4,14);cx.lineTo(0,19.4);cx.lineTo(-4.4,14);cx.closePath();fs();
 cx.fillStyle='#c41f1c';cx.font='800 5.6px Nunito,sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('P',0,15);cx.textAlign='left';
 if(D.st==='carry'){seg(-3,11,-1,22,3.2,'#2a56c8');seg(3,11,4.5,22,3.2,'#2f62d8');ol(.7);el(-1,23,1.9,1.9,'#f2c296',1);el(4.5,23,1.9,1.9,'#f2c296',1)}
 else if(stand&&D.run){seg(-4,11,-6+sw,21,3.2,'#2a56c8');seg(4,11,6-sw,21,3.2,'#2f62d8');ol(.7);el(-6+sw,21.5,1.9,1.9,'#f2c296',1);el(6-sw,21.5,1.9,1.9,'#f2c296',1)}
 else if(stand){seg(-4,11,-6,21,3.2,'#2a56c8');const w=Math.sin(now*7)*.6;seg(4,11,9+w,3,3.2,'#2f62d8');ol(.7);el(9.4+w,2.4,2,2,'#f2c296',1)}
 else{seg(3,11,14,6,3.2,'#2f62d8');ol(.7);el(15,5.6,2.5,2.5,'#f2c296',1)}
 ol(.9);cx.fillStyle=lg(0,10,'#f9d2aa','#e6b083');cx.beginPath();cx.ellipse(1,4,4.9,5.3,0,0,7);fs();
 cx.fillStyle='#3a2414';cx.beginPath();cx.ellipse(.4,-.4,5.2,2.9,0,Math.PI,0);cx.fill();cx.fillRect(-4.8,-.6,2.2,4.2);
 el(-3.3,4.6,1,1.4,'#e6b083',1);
 cx.fillStyle='#2a56c8';rr(.2,1.8,6,2.8,1.3);el(3.1,3.2,1.05,1.2,'#fff');el(3.4,3.4,.6,.8,'#2a1a10');
 cx.fillStyle='#3a2414';cx.beginPath();cx.ellipse(3.6,6.3,2.7,.95,0,0,7);cx.fill();
 cx.strokeStyle='#a8473a';cx.lineWidth=.6;cx.beginPath();cx.arc(3.5,7.4,1.1,.3,Math.PI-.3);cx.stroke();
 cx.restore()}
function drawMom(x,yb,now,dir,wave,run,ph){cx.save();cx.translate(x,yb-34);cx.scale(dir||1,1);const sw=run?Math.sin(ph||0)*2.6:0;
 ol(.9);el(-1.6,6.4,5.8,7.2,'#5a3018',1);
 seg(-2,26,-2+sw,32.5,2.6,'#f2c296');seg(2,26,2.2-sw,32.5,2.6,'#f2c296');ol(.7);el(-1.4+sw,33,2.5,1.2,'#7a2a6a',1);el(2.8-sw,33,2.5,1.2,'#7a2a6a',1);
 seg(-3.6,12,-6.2,20,2.4,'#f2c296');
 ol(.9);cx.fillStyle=lg(10,28,'#ff8ac2','#c93a8a');cx.beginPath();cx.moveTo(-4.2,10);cx.lineTo(4.2,10);cx.lineTo(8,27.5);cx.lineTo(-8,27.5);cx.closePath();fs();
 cx.fillStyle='rgba(255,255,255,.55)';for(const[a,b]of[[-3,16],[2,14],[0,20],[-4.5,24],[4.5,23],[1.5,25.5]])el(a,b,.9,.9);
 cx.fillStyle='#ffd23f';cx.fillRect(-4.6,17.6,9.2,1.4);
 const w=wave?Math.sin(now*8)*1.6:0;seg(3.6,12,8.5+w,4,2.4,'#f2c296');ol(.7);el(8.8+w,3.4,1.7,1.7,'#f2c296',1);
 ol(.9);cx.fillStyle=lg(0,10,'#f9d2aa','#e6b083');cx.beginPath();cx.ellipse(.8,5,4.4,4.9,0,0,7);fs();
 cx.fillStyle='#5a3018';cx.beginPath();cx.ellipse(.2,1.4,4.8,2.7,0,Math.PI,0);cx.fill();el(-3.4,3,1.6,2.6,'#5a3018');
 ol(.8);el(-6,6.5,2.2,4.4,'#5a3018',1);el(-4.6,3.6,1.2,1,'#ff6f9a',1);
 el(3,4.6,1,1.25,'#fff');el(3.3,4.8,.58,.8,'#2a1a10');cx.strokeStyle='#2a1a10';cx.lineWidth=.45;cx.beginPath();cx.moveTo(2.2,3.6);cx.lineTo(4.1,3.4);cx.stroke();
 el(2.4,6.6,.9,.5,'rgba(255,110,120,.45)');cx.strokeStyle='#c43a4a';cx.lineWidth=.65;cx.beginPath();cx.arc(3.6,7,1.1,.3,Math.PI-.3);cx.stroke();
 el(-.8,7.2,.55,.55,'#ffd23f');
 cx.restore()}
function drawFamily(now){
 if(M.dad)drawDad(M.dad,now);
 if(M.mom){const Mo=M.mom;drawMom(Mo.x,13*T,now,P.x+8<Mo.x?-1:1,1);
  if(Mo.st==='wait'){cx.save();cx.translate(Mo.x+(P.x+8<Mo.x?-14:14),13*T-14+Math.sin(now*3)*1.5);ol(.8);cx.fillStyle=lg(-5,5,'#ffb43a','#d9781a');rr(-6,-4,12,9,2,1);cx.fillStyle='#fff';rr(-2.5,-6,5,2.2,1);cx.restore()}}
 if(lvl===NLV-1&&M.flagOn){const fx=M.flag+10,fy=13*T;drawDad({x:fx-62,y:fy-35,face:-1,st:'stand'},now);drawMom(fx-40,fy,now,-1,1)}
}
const HN={pai:__("Papai"),mae:__("Mamãe"),amigo:__("Amigo")};
function drawHelperBody(ch,now,run,ph,vx,on,shotT){
 if(ch==='pai'){cx.save();cx.scale(.84,.84);drawDad({x:0,y:0,face:1,st:'stand',run,ph},now);cx.restore()}
 else if(ch==='mae'){cx.save();cx.scale(.86,.86);drawMom(0,34,now,1,!run,run,ph);cx.restore()}
 else{const sv={vx:P.vx,on:P.on,dead:P.dead,anim:P.anim,mola:P.mola,jet:P.jet,shotT:P.shotT};Object.assign(P,{vx:vx||0,on:on!==false,dead:0,anim:ph||0,mola:0,jet:0,shotT:shotT||0});KP=KPF;cx.save();cx.translate(0,3);cx.scale(1.04,1.04);drawKid(now,0);cx.restore();KP=KP0;Object.assign(P,sv)}
}
function drawHelper(h,now){if(!h||!M||state==='title')return;const sv=P;P=h;try{drawPlayer(now)}finally{P=sv}
 cx.font='8px "Lilita One",Nunito,sans-serif';cx.textAlign='center';cx.textBaseline='middle';txt(HN[h.ch]||'',Math.round(h.x)+8,Math.round(h.y)-(h.mount?20:10));cx.textAlign='left'}
// carrinho: origem no chão, no meio, olhando para a direita
function drawCar(t,move){const sp=move?t*22:0,b=move?Math.sin(t*34)*.4:0;cx.save();cx.translate(0,b);ol(.9);
 cx.fillStyle=lg(-15,-3,'#ff6a5a','#c7342a');cx.beginPath();cx.moveTo(-16,-4);cx.lineTo(-16,-11.5);cx.quadraticCurveTo(-15.5,-13.5,-12.5,-13.5);cx.lineTo(4,-13.5);cx.quadraticCurveTo(8,-12.6,12,-12);cx.quadraticCurveTo(17,-11.2,17,-7.5);cx.lineTo(17,-4);cx.closePath();fs();
 cx.strokeStyle=OL;cx.lineWidth=2.8;cx.beginPath();cx.moveTo(4.5,-13.4);cx.lineTo(8.2,-19.4);cx.stroke();cx.strokeStyle='#bfe9ff';cx.lineWidth=1.6;cx.stroke();
 cx.fillStyle='#fff';cx.fillRect(-15,-9.6,31,1.5);ol(.6);el(-9,-7.2,2.6,2.6,'#fff',1);cx.fillStyle='#c7342a';cx.font='800 3.6px Nunito,sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('1',-9,-7);cx.textAlign='left';
 el(16.2,-8.6,1.3,1.5,'#ffe680',1);el(-15.6,-8.6,.9,1.4,'#ffb0a0',1);
 for(const wx of[-9.5,10]){ol(.9);el(wx,-4,4.8,4.8,'#2a2a30',1);el(wx,-4,2.2,2.2,'#c9d1da',1);cx.strokeStyle='#2a2a30';cx.lineWidth=.9;cx.beginPath();cx.moveTo(wx+Math.cos(sp)*2,-4+Math.sin(sp)*2);cx.lineTo(wx-Math.cos(sp)*2,-4-Math.sin(sp)*2);cx.stroke()}
 cx.restore()}
// nave espacial: origem embaixo, no meio, olhando para a direita
function drawNave(t,on){const fl=5+Math.sin(t*40)*2,f=on?1.2:.7;
 cx.fillStyle='#ffcf3f';cx.beginPath();cx.moveTo(-15,-10);cx.lineTo(-15-fl*2*f,-7);cx.lineTo(-15,-4);cx.closePath();cx.fill();
 cx.fillStyle='#ff6f59';cx.beginPath();cx.moveTo(-15,-9);cx.lineTo(-15-fl*1.1*f,-7);cx.lineTo(-15,-5);cx.closePath();cx.fill();
 ol(.9);cx.fillStyle='#e2483d';cx.beginPath();cx.moveTo(-12,-11);cx.lineTo(-18,-17);cx.lineTo(-7,-11);cx.closePath();fs();cx.beginPath();cx.moveTo(-12,-3);cx.lineTo(-18,3);cx.lineTo(-7,-3);cx.closePath();fs();
 cx.fillStyle=lg(-12,-2,'#ffffff','#b9c6d6');cx.beginPath();cx.moveTo(-15,-11.5);cx.lineTo(7,-11.5);cx.quadraticCurveTo(18,-10,21,-7);cx.quadraticCurveTo(18,-4,7,-2.5);cx.lineTo(-15,-2.5);cx.closePath();fs();
 cx.fillStyle='#e2483d';cx.beginPath();cx.moveTo(13,-10.3);cx.quadraticCurveTo(18.4,-9.4,21,-7);cx.quadraticCurveTo(18.4,-4.6,13,-3.7);cx.closePath();fs();
 cx.fillStyle='#3a86ff';cx.fillRect(-11,-8,13,2);el(8,-7,2.2,2.2,'#7fd3ff',1);el(7.4,-7.6,.7,.6,'#fff');
 el(-13,-12.2,1,1,Math.sin(t*8)>0?'#7dff9a':'#ff6f59',1)}
function drawBanana(x,y,a){cx.save();cx.translate(x,y);cx.rotate(a);ol(.7);cx.fillStyle=lg(-6,6,'#fff07a','#f2c21a');cx.beginPath();cx.moveTo(-6,-4);cx.quadraticCurveTo(-5,6,7,5);cx.quadraticCurveTo(8.2,3.6,6.4,3);cx.quadraticCurveTo(-2,3,-3.8,-5);cx.closePath();fs();cx.fillStyle='#6b4a2b';cx.fillRect(-6.6,-6.4,1.8,2.4);cx.restore()}
function drawWatch(){ol(.8);cx.fillStyle='#2a2f3a';rr(-2.5,-8,5,16,1.5,1);el(0,0,6,6,'#3a3f4a',1);el(0,0,4.4,4.4,'#7dff9a');cx.fillStyle='#1a5a2a';cx.beginPath();cx.moveTo(-2.4,-2.4);cx.lineTo(2.4,2.4);cx.lineTo(2.4,-2.4);cx.lineTo(-2.4,2.4);cx.closePath();cx.fill()}
function drawBubble(x,y,r,a){
 cx.save();cx.globalAlpha*=a==null?1:a;
 const g=cx.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(.65,'rgba(170,225,255,.12)');g.addColorStop(1,'rgba(150,215,255,.45)');
 cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();
 cx.lineWidth=Math.max(.7,r*.08);cx.strokeStyle='rgba(255,255,255,.85)';cx.stroke();
 cx.strokeStyle='rgba(255,140,220,.45)';cx.beginPath();cx.arc(x,y,r*.92,.4,1.6);cx.stroke();
 cx.strokeStyle='rgba(120,255,200,.45)';cx.beginPath();cx.arc(x,y,r*.92,2.4,3.4);cx.stroke();
 el(x-r*.4,y-r*.45,r*.22,r*.13,'rgba(255,255,255,.9)');
 cx.restore();
}
function drawLumi(x,y,t){
 const g=cx.createRadialGradient(x,y+2,1,x,y+2,16);g.addColorStop(0,'rgba(230,255,120,.55)');g.addColorStop(1,'rgba(230,255,120,0)');cx.fillStyle=g;cx.fillRect(x-16,y-14,32,32);
 const w=Math.sin(t*30)*.6;
 cx.save();cx.translate(x,y);
 cx.fillStyle='rgba(230,245,255,.75)';cx.save();cx.rotate(-.5+w);cx.beginPath();cx.ellipse(-4,-4,4.5,2.4,-.6,0,7);cx.fill();cx.restore();cx.save();cx.rotate(.5-w);cx.beginPath();cx.ellipse(4,-4,4.5,2.4,.6,0,7);cx.fill();cx.restore();
 ol(.7);el(0,3.5,3.6,3.2,'#f4ff6a',1);el(0,4.2,2.2,1.8,'#ffffff');
 el(0,-1,4.2,3.8,'#3b4a2a',1);
 el(-1.6,-1.4,1.5,1.7,'#fff');el(1.6,-1.4,1.5,1.7,'#fff');el(-1.3,-1.1,.8,1,'#111');el(1.9,-1.1,.8,1,'#111');
 cx.strokeStyle='#3b4a2a';cx.lineWidth=.6;cx.beginPath();cx.moveTo(-1.2,-4.4);cx.quadraticCurveTo(-3,-8,-4.5,-7.5);cx.moveTo(1.2,-4.4);cx.quadraticCurveTo(3,-8,4.5,-7.5);cx.stroke();
 el(-4.5,-7.5,.9,.9,'#f4ff6a');el(4.5,-7.5,.9,.9,'#f4ff6a');
 cx.strokeStyle='#f4ff6a';cx.lineWidth=.5;cx.beginPath();cx.arc(0,.4,1.2,.3,Math.PI-.3);cx.stroke();
 cx.restore();
}
function drawSchool(now){
 const fx=M.flag+10,fy=13*T,bx=fx-118,bw=150;
 ol(1);
 cx.fillStyle=lg(fy-120,fy,'#fff2d6','#e8cfa0');rr(bx,fy-112,bw,112,2,1);
 cx.fillStyle=lg(fy-160,fy-110,'#e2563f','#b23a26');cx.beginPath();cx.moveTo(bx-10,fy-110);cx.lineTo(bx+bw/2,fy-158);cx.lineTo(bx+bw+10,fy-110);cx.closePath();fs();
 el(bx+bw/2,fy-128,9,9,'#fff',1);cx.strokeStyle='#333';cx.lineWidth=1;cx.beginPath();cx.moveTo(bx+bw/2,fy-128);cx.lineTo(bx+bw/2,fy-134);cx.moveTo(bx+bw/2,fy-128);cx.lineTo(bx+bw/2+4,fy-127);cx.stroke();
 ol(.8);cx.fillStyle='#2f5fb8';rr(bx+bw/2-38,fy-104,76,15,3,1);
 cx.font='11px "Lilita One",sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillStyle='#fff';cx.fillText(__("COLÉGIO"),bx+bw/2,fy-96.5);cx.textAlign='left';
 for(let r=0;r<2;r++)for(let c=0;c<3;c++){if(r===1&&c===2)continue;const wx=bx+12+c*30,wy=fy-82+r*34;cx.fillStyle=lg(wy,wy+22,'#bfe9ff','#6fb7e8');rr(wx,wy,22,22,2,1);cx.strokeStyle='rgba(255,255,255,.8)';cx.lineWidth=1;cx.beginPath();cx.moveTo(wx+11,wy);cx.lineTo(wx+11,wy+22);cx.moveTo(wx,wy+11);cx.lineTo(wx+22,wy+11);cx.stroke();ol(.8)}
 const open=M.flagOn?Math.min(1,M.flagH):0;
 cx.fillStyle='#3a2a1a';rr(fx-4,fy-44,26,44,2,1);
 if(open>0){const gl=cx.createRadialGradient(fx+9,fy-20,2,fx+9,fy-20,40);gl.addColorStop(0,`rgba(255,230,140,${.7*open})`);gl.addColorStop(1,'rgba(255,230,140,0)');cx.fillStyle=gl;cx.fillRect(fx-30,fy-60,80,60)}
 cx.fillStyle=lg(fy-44,fy,'#a8683a','#7a4a26');rr(fx-4,fy-44,26*(1-open*.85),44,2,1);
 cx.fillStyle='#ffcf3f';if(open<.5)el(fx+17,fy-22,1.6,1.6);
 for(let i=0;i<3;i++){cx.fillStyle='#c9b48a';rr(fx-10-i*4,fy-3-i*0,38+i*8,3,1)}
 cx.fillStyle='#777';rr(bx-24,fy-90,3,90,1,1);const w=Math.sin(now*5)*2;cx.fillStyle='#009c3b';cx.beginPath();cx.moveTo(bx-21,fy-90);cx.lineTo(bx-1,fy-86+w);cx.lineTo(bx-21,fy-78);cx.closePath();fs();el(bx-15,fy-85,2.2,2.2,'#ffdf00');
}
function drawSign(){
 const sx=M.flag-50,fy=13*T;ol(.8);cx.fillStyle='#8a5a32';rr(sx,fy-40,4,40,1,1);
 cx.fillStyle=lg(fy-44,fy-28,'#2f5fb8','#24489a');cx.beginPath();cx.moveTo(sx-20,fy-44);cx.lineTo(sx+30,fy-44);cx.lineTo(sx+38,fy-36);cx.lineTo(sx+30,fy-28);cx.lineTo(sx-20,fy-28);cx.closePath();fs();
 cx.font='9px "Lilita One",sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillStyle='#fff';cx.fillText(__("COLÉGIO ")+(NLV-1-lvl)+' km',sx+7,fy-36);cx.textAlign='left';
}
function drawPlayer(now){
 if(state==='title')return;
 const x=Math.round(P.x),y=Math.round(P.y),f=P.face;
 if(!P.dead)shadow(x+8,P.mount?28:16,y+P.h);
 if(P.inv>0&&Math.floor(now*16)%2)return;
 cx.save();cx.translate(x+8,y);if(P.dead)cx.rotate((1.3-P.dead)*8);cx.scale(f,1);
 if(P.mount==='cap'){cx.save();cx.translate(-1,P.h);drawCap(now,Math.abs(P.vx)>20&&P.on);cx.restore();cx.save();cx.translate(-3,-12);drawRider(now,1);cx.restore()}
 else if(P.mount==='tuc'){cx.save();cx.translate(-1,18);drawTuc(now,P.jh);cx.restore();cx.save();cx.translate(-3,-8);drawRider(now,1);cx.restore()}
 else if(P.mount==='car'){cx.save();cx.translate(-3,0);drawRider(now,1);cx.restore();cx.save();cx.translate(0,P.h);drawCar(now,Math.abs(P.vx)>20&&P.on);cx.restore();
  if(P.dash>0){cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=1.2;for(let i=0;i<3;i++){cx.beginPath();cx.moveTo(-20-i*3,P.h-12+i*4);cx.lineTo(-32-i*3,P.h-12+i*4);cx.stroke()}}}
 else if(P.mount==='nave'){cx.save();cx.translate(-4,-3);drawRider(now,1);cx.restore();cx.save();cx.translate(0,P.h-2);drawNave(now,P.jh);cx.restore();
  cx.fillStyle='rgba(190,235,255,.22)';cx.strokeStyle='rgba(255,255,255,.75)';cx.lineWidth=1;cx.beginPath();cx.arc(-3,P.h-13,11.5,Math.PI,0);cx.fill();cx.stroke()}
 else if(P.form==='onca'){if(P.dash>0){cx.save();cx.globalAlpha=.25;cx.translate(-10,0);drawOnca(now,1,1);cx.translate(-9,0);cx.globalAlpha=.12;drawOnca(now,1,1);cx.restore()}drawOnca(now,Math.abs(P.vx)>20&&P.on,P.dash>0)}
 else if(P.form==='arara')drawArara(now,P.jh||!P.on);
 else if(P.form==='tatu')drawTatu(now,Math.abs(P.vx)>20&&P.on,P.roll>0,P.rang);
 else if(P.form==='macaco')drawMacaco(now,Math.abs(P.vx)>20&&P.on,P.hang,!P.on&&!P.hang);
 else if(P.form==='leao')drawLeao(now,Math.abs(P.vx)>20&&P.on,P.roarT>0);
 else drawRider(now,0);
 if(P.espada>0&&!P.mount){const pr=P.slash>0?1-P.slash/.22:0;cx.save();cx.translate(P.form==='tito'?6:12,P.form==='tito'?14:15);cx.rotate(P.slash>0?-1.4+pr*2.5:-.45);drawSwordHeld();cx.restore();
  if(P.slash>0){cx.strokeStyle='rgba(255,255,255,.75)';cx.lineWidth=2.2;cx.beginPath();cx.arc(6,13,28,-1.3+pr*.4,-.2+pr*1.4);cx.stroke()}}
 cx.restore();
 if(P.shield){cx.strokeStyle='rgba(127,211,255,.9)';cx.fillStyle='rgba(127,211,255,.18)';cx.lineWidth=1.5;cx.beginPath();cx.arc(x+8,y+(P.mount?8:13),P.mount?24:18,0,7);cx.fill();cx.stroke()}
}

function icon(k){
 ol(.8);
 if(k==='mag'){cx.lineWidth=4;cx.strokeStyle='#e2483d';cx.beginPath();cx.moveTo(-5,-6);cx.lineTo(-5,0);cx.arc(0,0,5,Math.PI,0,true);cx.lineTo(5,-6);cx.stroke();cx.fillStyle='#dfe6ee';cx.fillRect(-7,-8,4,3);cx.fillRect(3,-8,4,3)}
 else if(k==='mola'){cx.lineCap='round';
  for(const[c,w]of[[OL,3.2],['#e6eef5',1.8]]){cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(-3.5,2.4);for(let i=1;i<=5;i++)cx.lineTo(i%2?4.5:-4.5,2.4+i*1.35);cx.lineTo(0,9.6);cx.stroke()}
  ol(.8);cx.fillStyle='#8a96a6';rr(-6,9,12,2.2,1,1);
  cx.fillStyle=lg(-7,1,'#ff7a6a','#c7342a');cx.beginPath();cx.moveTo(-8,1);cx.lineTo(-8,-4);cx.quadraticCurveTo(-7,-7.4,-3,-7.4);cx.lineTo(.2,-7.4);cx.quadraticCurveTo(1.2,-3.2,5,-2.6);cx.quadraticCurveTo(9.4,-2,9.4,1);cx.closePath();fs();
  cx.fillStyle='#fff';rr(-8.6,.2,18.6,2.8,1.4,1);
  cx.strokeStyle='#fff';cx.lineWidth=.9;cx.beginPath();cx.moveTo(-1.2,-5.8);cx.lineTo(1.6,-4.2);cx.moveTo(.4,-6.6);cx.lineTo(3.2,-3.8);cx.stroke();
  cx.fillStyle='#ffd23f';cx.beginPath();cx.moveTo(-6.4,-4.6);cx.lineTo(-3.2,-5);cx.lineTo(-4.6,-2.8);cx.lineTo(-1.8,-3.2);cx.lineTo(-6,.2);cx.lineTo(-4.8,-2.1);cx.lineTo(-6.8,-1.8);cx.closePath();cx.fill();
  cx.strokeStyle='rgba(255,255,255,.95)';cx.lineWidth=1.1;cx.beginPath();cx.moveTo(-10,3.5);cx.lineTo(-13,3.5);cx.moveTo(-9,6.5);cx.lineTo(-12.5,7);cx.moveTo(7,5);cx.lineTo(10.5,5.5);cx.stroke()}
 else if(k==='esc'){cx.fillStyle=lg(-8,8,'#8fd6ff','#2a8fd6');cx.beginPath();cx.moveTo(0,-8);cx.lineTo(7,-5);cx.quadraticCurveTo(7,4,0,8);cx.quadraticCurveTo(-7,4,-7,-5);cx.closePath();fs();cx.fillStyle='#fff';cx.fillRect(-1,-5,2,9);cx.fillRect(-4,-2,8,2)}
 else if(k==='jet'){cx.fillStyle='#ff6f59';cx.beginPath();cx.moveTo(-5,4);cx.lineTo(-3,9);cx.lineTo(-1,4);cx.moveTo(1,4);cx.lineTo(3,9);cx.lineTo(5,4);cx.fill();cx.fillStyle=lg(-7,4,'#eef2f6','#8d98a6');rr(-6,-7,5,11,2,1);rr(1,-7,5,11,2,1);cx.fillStyle='#ffcf3f';cx.fillRect(-6,-3,12,2)}
 else if(k==='cap'){cx.save();cx.scale(.46,.46);cx.translate(-1,20);drawCap(0,0);cx.restore()}
 else if(k==='onca'){cx.save();cx.scale(.68,.68);cx.translate(-2,-17);drawOnca(0,0,0);cx.restore()}
 else if(k==='arara'){cx.save();cx.scale(.62,.62);cx.translate(0,-14);drawArara(.3,0);cx.restore()}
 else if(k==='tatu'){cx.save();cx.scale(.7,.7);cx.translate(-1,-19);drawTatu(0,0,0,0);cx.restore()}
 else if(k==='watch'||k==='amulet'){drawAmulet()}
 else if(k==='macaco'){cx.save();cx.scale(.66,.66);cx.translate(-1,-14);drawMacaco(0,0,0,0);cx.restore()}
 else if(k==='leao'){cx.save();cx.scale(.62,.62);cx.translate(-3,-17);drawLeao(0,0,0);cx.restore()}
 else if(k==='pai'){cx.save();cx.scale(.55,.55);cx.translate(2,-18);drawDad({x:0,y:0,face:1,st:'fly'},0);cx.restore()}
 else if(k==='mae'){cx.save();cx.scale(.62,.62);drawMom(0,17,0,1,0);cx.restore()}
 else if(k==='kid'){cx.save();cx.scale(.72,.72);cx.translate(-1,-13);drawKid(0,0);cx.restore()}
 else if(k==='fmacaco'){cx.strokeStyle='#3f8a2a';cx.lineWidth=2;cx.beginPath();cx.moveTo(0,-13);cx.lineTo(0,-4);cx.stroke();cx.save();cx.scale(.55,.55);cx.translate(0,-5);drawMacaco(0,0,1,0);cx.restore()}
 else if(k==='fleao'){cx.fillStyle='#c9944a';cx.fillRect(5,-12,8,24);cx.fillStyle='#d6b23a';cx.fillRect(5,-12,8,3);cx.save();cx.scale(.55,.55);cx.translate(-9,-14);drawLeao(0,0,1);cx.restore()}
 else if(k==='fonca'){cx.fillStyle='#1d4a27';cx.fillRect(-11,-11,8,22);cx.fillStyle='#efe6c4';for(let i=0;i<4;i++){cx.beginPath();cx.moveTo(-10,-9+i*5);cx.lineTo(-7,-8+i*5);cx.lineTo(-10,-7+i*5);cx.fill()}cx.save();cx.scale(.55,.55);cx.translate(6,-17);drawOnca(0,0,1);cx.restore()}
 else if(k==='ftatu'){cx.fillStyle='#8a8580';cx.fillRect(4,-11,8,22);cx.strokeStyle='#3a332c';cx.lineWidth=1;cx.beginPath();cx.moveTo(7,-11);cx.lineTo(9,-3);cx.lineTo(6,3);cx.lineTo(9,11);cx.stroke();cx.save();cx.scale(.6,.6);cx.translate(-6,-19);drawTatu(0,0,1,.6);cx.restore()}
 else if(k==='farara'){el(-6,8,9,4,'#ffffff');el(6,9,8,3.5,'#ffffff');cx.save();cx.scale(.6,.6);cx.translate(0,-18);drawArara(.4,1);cx.restore()}
 else if(k==='espada'){cx.save();cx.rotate(-.5);cx.scale(.45,.45);cx.translate(-4,0);drawSwordfishFoe(0);cx.restore()}
 else if(k==='crab'){cx.save();cx.translate(0,8);drawCrab(0,0);cx.restore()}
 else if(k==='jelly'){cx.save();cx.translate(0,-2);drawJelly(0);cx.restore()}
 else if(k==='octoS'){cx.save();cx.translate(0,-1);drawOctoS(0);cx.restore()}
 else if(k==='sword'){cx.save();cx.scale(.55,.55);cx.translate(-4,0);drawSwordfishFoe(0);cx.restore()}
 else if(k==='snake'){ol(.8);cx.fillStyle=lg(-2,11,'#4f9e3a','#1f5a24');cx.beginPath();cx.ellipse(0,8,11,3.6,0,0,7);fs();cx.beginPath();cx.ellipse(-1,3,8,3.2,0,0,7);fs();cx.strokeStyle=OL;cx.lineWidth=5;cx.lineCap='round';cx.beginPath();cx.moveTo(-3,1);cx.quadraticCurveTo(-5,-7,2,-7);cx.stroke();cx.strokeStyle='#4f9e3a';cx.lineWidth=3.6;cx.stroke();cx.fillStyle='#5fb548';cx.beginPath();cx.ellipse(5,-7,6.5,4,0,0,7);fs();el(6.5,-8.4,1.4,1.2,'#ffe14a');cx.fillStyle='#111';cx.fillRect(6.2,-9.5,.6,2.2);cx.strokeStyle='#e2303a';cx.lineWidth=.8;cx.beginPath();cx.moveTo(11,-6);cx.lineTo(14,-6);cx.stroke()}
 else if(k==='octo'){cx.lineCap='round';for(let i=0;i<5;i++){cx.strokeStyle='#b83a7a';cx.lineWidth=2.4;cx.beginPath();cx.moveTo(-6+i*3,2);cx.quadraticCurveTo(-8+i*4,7,-9+i*4.5,11);cx.stroke()}ol(.8);cx.fillStyle=lg(-10,4,'#e0559a','#8a2a6a');cx.beginPath();cx.ellipse(0,-3,10,8,0,0,7);fs();el(-3.5,-2,2.4,2.8,'#fff',1);el(3.5,-2,2.4,2.8,'#fff',1);el(-3,-1.6,1.1,1.5,'#111');el(4,-1.6,1.1,1.5,'#111')}
 else if(k==='car'){cx.save();cx.scale(.6,.6);cx.translate(0,9);drawCar(0,0);cx.restore()}
 else if(k==='nave'){cx.save();cx.scale(.6,.6);cx.translate(-2,7);drawNave(0,1);cx.restore()}
 else if(k==='tuc'){cx.save();cx.scale(.58,.58);cx.translate(-4,3);drawTuc(0,0);cx.restore()}
 else if(k==='ant'){cx.save();cx.scale(.85,.85);cx.translate(-1,7);drawAnt(0);cx.restore()}
 else if(k==='dino'){cx.save();cx.scale(.72,.72);cx.translate(-1,15);drawDino(0,0,0,DINO);cx.restore()}
 else if(k==='ufo'){cx.save();cx.scale(.85,.85);cx.translate(0,0);drawUfo(0);cx.restore()}
 else if(k==='queen'){cx.save();cx.scale(.85,.85);cx.translate(-1,8);drawAnt(0);drawCrown();cx.restore()}
 else if(k==='rex'){cx.save();cx.scale(.72,.72);cx.translate(-1,15);drawDino(0,0,1,REX);cx.restore()}
 else if(k==='gun'){cx.fillStyle=lg(-4,4,'#9fe8ff','#2a9fd6');rr(-7,-2,12,6,2.5,1);cx.fillStyle='#ff6f9a';rr(5,-1,3,4,1,1);cx.fillStyle='#e09444';rr(-6,3,4,6,1.5,1);el(-1,-4,3,3,'rgba(210,245,255,.95)',1);drawBubble(9,-6,3.2)}
 else if(k==='lumi'){ol(.8);cx.fillStyle='rgba(220,240,255,.55)';rr(-6,-6,12,14,3,1);cx.fillStyle='#b98a52';rr(-6.5,-8,13,3,1,1);drawLumi(0,1,1.3)}
 else if(k==='mother'){cx.save();cx.scale(.23,.23);cx.translate(0,8);drawMother(0);cx.restore()}
}

function drawItems(now){
 for(const it of M.items){if(it.got||it.x<camX-30||it.x>camX+VW+30)continue;
  const by=Math.sin(now*3+it.x)*3;
  cx.save();cx.translate(it.x,it.y+by);
  const rg=cx.createRadialGradient(-4,-5,1,0,0,14);rg.addColorStop(0,'rgba(255,255,255,.65)');rg.addColorStop(1,'rgba(255,255,255,.15)');
  cx.fillStyle=rg;cx.beginPath();cx.arc(0,0,13,0,7);cx.fill();cx.strokeStyle='rgba(255,255,255,.95)';cx.lineWidth=1.3;cx.stroke();
  icon(it.k);cx.restore();
 }
}

function drawMounts(now){
 for(const m of M.mounts){if(m.x<camX-40||m.x>camX+VW+40)continue;
  if(m.k==='cap')shadow(m.x+11,24,m.y+m.h);else if(m.k==='car')shadow(m.x+15,30,m.y+m.h);else if(!m.gone)shadow(m.x+11,18,m.y+18);
  cx.save();
  if(m.k==='cap'){cx.translate(m.x+11,m.y+m.h);cx.scale(m.face||1,1);if(m.cool>0)cx.globalAlpha=.6+Math.sin(now*20)*.3;drawCap(now,Math.abs(m.vx||0)>20)}
  else if(m.k==='car'){cx.translate(m.x+15,m.y+m.h);cx.scale(m.face||1,1);if(m.cool>0)cx.globalAlpha=.6+Math.sin(now*20)*.3;drawCar(now,Math.abs(m.vx||0)>20)}
  else if(m.k==='nave'){cx.translate(m.x+11,m.y+14);cx.scale(m.face||1,1);drawNave(now,!!m.gone)}
  else{cx.translate(m.x+11,m.y+9);cx.scale(m.face||1,1);drawTuc(now,!!m.gone)}
  cx.restore();
  if(!m.gone&&m.cool<=0){cx.font='11px "Lilita One",sans-serif';cx.textAlign='center';cx.textBaseline='alphabetic';txt(__("Monte!"),m.x+11,m.y-12+Math.sin(now*4)*2);cx.textAlign='left'}
 }
}

function drawCrab(t,walk){
 const s=walk?Math.sin(t*14):0;
 cx.strokeStyle='#a8321e';cx.lineWidth=1.4;cx.lineCap='round';
 for(const d of[-1,1])for(let i=0;i<3;i++){const bx=d*(4+i*2.5);cx.beginPath();cx.moveTo(bx,-6);cx.lineTo(bx+d*5,-4+(i%2?s:-s)*1.5);cx.lineTo(bx+d*7,0);cx.stroke()}
 ol(.8);cx.fillStyle=lg(-13,-1,'#ff7a4a','#c8401f');cx.beginPath();cx.ellipse(0,-7,10.5,6,0,0,7);fs();
 el(-3,-9,3,1.4,'rgba(255,255,255,.35)');
 for(const d of[-1,1]){cx.strokeStyle='#c8401f';cx.lineWidth=2;cx.beginPath();cx.moveTo(d*7,-9);cx.lineTo(d*11,-13);cx.stroke();
  ol(.8);cx.fillStyle='#ff6a3a';cx.beginPath();cx.ellipse(d*13,-14.5,4.2,3.4,d*.3,0,7);fs();cx.fillStyle='#7a1f10';cx.beginPath();cx.moveTo(d*15,-16);cx.lineTo(d*18,-14);cx.lineTo(d*15,-13.5);cx.closePath();cx.fill();
  cx.strokeStyle='#a8321e';cx.lineWidth=1;cx.beginPath();cx.moveTo(d*2.5,-12);cx.lineTo(d*3.5,-16.5);cx.stroke();el(d*3.6,-17,1.6,1.7,'#fff',1);el(d*3.9,-17,.8,1,'#111')}
 cx.strokeStyle='#7a1f10';cx.lineWidth=.7;cx.beginPath();cx.arc(0,-6,2,.3,Math.PI-.3);cx.stroke();
}
function drawJelly(t){
 const g=cx.createRadialGradient(0,-2,1,0,-2,16);g.addColorStop(0,'rgba(255,170,230,.45)');g.addColorStop(1,'rgba(255,170,230,0)');cx.fillStyle=g;cx.fillRect(-16,-18,32,32);
 cx.strokeStyle='rgba(255,140,210,.9)';cx.lineWidth=1.3;cx.lineCap='round';
 for(let i=0;i<5;i++){const x0=-6+i*3;cx.beginPath();cx.moveTo(x0,0);for(let j=1;j<=5;j++)cx.lineTo(x0+Math.sin(t*4+i+j)*2,j*2.6);cx.stroke()}
 cx.lineWidth=.9;cx.strokeStyle='rgba(120,30,90,.8)';cx.fillStyle='rgba(255,150,220,.78)';cx.beginPath();cx.arc(0,0,9,Math.PI,0);cx.quadraticCurveTo(0,3,-9,0);cx.closePath();cx.fill();cx.stroke();
 el(-3,-5,3,1.6,'rgba(255,255,255,.6)');el(2,-3,1,1,'rgba(255,255,255,.7)');el(5,-2,.8,.8,'rgba(255,255,255,.7)');
}
function drawOctoS(t){
 cx.lineCap='round';
 for(let i=0;i<4;i++){const x0=-6+i*4;cx.strokeStyle=OL;cx.lineWidth=4;cx.beginPath();cx.moveTo(x0,3);cx.quadraticCurveTo(x0+Math.sin(t*5+i)*4,9,x0+Math.sin(t*5+i+1)*5,13);cx.stroke();cx.strokeStyle='#b05ad0';cx.lineWidth=2.6;cx.stroke()}
 ol(.8);cx.fillStyle=lg(-12,5,'#d48af0','#7a2fa8');cx.beginPath();cx.ellipse(0,-3,9,8,0,0,7);fs();
 el(-3,-7,2.4,1.4,'rgba(255,255,255,.35)');
 el(-3,-2,2.4,2.8,'#fff',1);el(3,-2,2.4,2.8,'#fff',1);el(-2.4,-1.6,1.2,1.6,'#1a0a20');el(3.6,-1.6,1.2,1.6,'#1a0a20');
}
function drawSwordfishFoe(t){
 ol(.8);
 cx.fillStyle='#2f5f9a';cx.beginPath();cx.moveTo(-11,0);cx.lineTo(-18,-6);cx.lineTo(-16,0);cx.lineTo(-18,6);cx.closePath();fs();
 cx.beginPath();cx.moveTo(-2,-4);cx.lineTo(3,-11);cx.lineTo(6,-4);cx.closePath();fs();
 cx.fillStyle=lg(-5,5,'#9fc8f0','#3a6aa8');cx.beginPath();cx.ellipse(0,0,12,5,0,0,7);fs();
 el(1,2,8,1.8,'rgba(255,255,255,.45)');
 cx.fillStyle='#cfd8e2';cx.beginPath();cx.moveTo(10,-1.6);cx.lineTo(27,0);cx.lineTo(10,1.6);cx.closePath();fs();
 el(7,-1.4,1.5,1.5,'#fff');el(7.4,-1.4,.8,.8,'#111');
 cx.strokeStyle='rgba(20,40,80,.5)';cx.lineWidth=.6;cx.beginPath();cx.moveTo(4,-3);cx.quadraticCurveTo(5,0,4,3);cx.stroke();
}
function drawFoe(e,now,dark,still){
 const t=still?e.t*.3:e.t;
 if(e.k==='ant')drawAnt(t,dark);
 else if(e.k==='dino')drawDino(t,!still&&!e.stun,e.angry,DINO,still||e.stun>0);
 else if(e.k==='ufo')drawUfo(now);
 else if(e.k==='crab')drawCrab(t,!still);
 else if(e.k==='jelly')drawJelly(t);
 else if(e.k==='octo')drawOctoS(t);
 else if(e.k==='sword')drawSwordfishFoe(t);
}
function drawEnemies(now){
 const dark=!!TH[LV[lvl].th].night;
 for(const e of M.en){
  if(e.dead<0||e.x<camX-40||e.x>camX+VW+40)continue;
  const fl=FLOAT[e.k];
  cx.save();
  if(e.fall){cx.translate(e.x+e.w/2,e.y+e.h/2);cx.rotate(e.rot);cx.scale(1,-1);if(!fl)cx.translate(0,e.h/2);drawFoe(e,now,dark,1);cx.restore();continue}
  if(e.bub>0){cx.translate(e.x+e.w/2,e.y+e.h/2);cx.rotate(Math.sin(e.t*4)*.25);if(!fl)cx.translate(0,e.h/2);cx.scale(e.dir||1,1);drawFoe(e,now,dark,1);cx.restore();
   const Rr=Math.max(e.w,e.h)*.72+4,blink=e.bub<.45&&Math.floor(now*16)%2;drawBubble(e.x+e.w/2,e.y+e.h/2,Rr*(blink?1.08:1),.95);continue}
  cx.restore();
  if(!e.dead)shadow(e.x+e.w/2,fl?e.w*.8:e.w,e.y+e.h);
  cx.save();
  if(e.dead)cx.globalAlpha=Math.max(0,e.dead/.8);
  if(fl){cx.translate(e.x+e.w/2,e.y+e.h/2);if(e.dead)cx.rotate((.8-e.dead)*6);if(e.k!=='ufo')cx.scale(e.dir||1,1);drawFoe(e,now,dark,0)}
  else{cx.translate(e.x+e.w/2,e.y+e.h);if(e.dead)cx.scale(1,.3);cx.scale(e.dir,1);if(e.stun>0&&Math.floor(now*14)%2)cx.globalAlpha*=.6;drawFoe(e,now,dark,0)}
  cx.restore();
 }
}
function drawSnake(B,now){
 const fl=13*T,hx=B.x+B.w/2,hy=B.y+B.h/2,ax=B.ax,dz=B.st==='daze',G1='#4f9e3a',G2='#1f5a24';
 if(M.sweep){const w=M.sweep;for(let i=11;i>=0;i--){const x=w.x-w.dir*i*9,rr2=3+i*1.1;cx.fillStyle=lg(fl-2*rr2,fl,G1,G2);cx.beginPath();cx.arc(x,fl-rr2,rr2,0,7);cx.fill();if(i%2===0)el(x,fl-rr2*1.3,2,1.3,'rgba(20,50,20,.5)')}}
 ol(1.2);
 for(let i=0;i<3;i++){const cy=fl-12-i*15,rx=48-i*10;cx.fillStyle=lg(cy-13,cy+13,G1,G2);cx.beginPath();cx.ellipse(ax+8-i*4,cy,rx,13,0,0,7);fs();
  for(let k=-3;k<=3;k++)el(ax+8-i*4+k*rx/4,cy-3,3.2,2.1,'rgba(20,50,20,.55)')}
 const sx=ax-16,sy=fl-52,c1x=(sx+hx)/2-B.dir*30,c1y=Math.min(sy,hy)-34;
 const N=24;for(let i=N;i>=0;i--){const u=i/N,x=(1-u)*(1-u)*sx+2*(1-u)*u*c1x+u*u*hx,y=(1-u)*(1-u)*sy+2*(1-u)*u*c1y+u*u*hy,rad=15-u*3.5;
  cx.fillStyle=OL;cx.beginPath();cx.arc(x,y,rad+.8,0,7);cx.fill();cx.fillStyle=lg(y-rad,y+rad,G1,G2);cx.beginPath();cx.arc(x,y,rad,0,7);cx.fill();if(i%3===0)el(x,y-rad*.35,3.2,2,'rgba(20,50,20,.5)')}
 cx.save();cx.translate(hx,hy);cx.scale(B.dir,1);if(B.st==='warn')cx.rotate(-.3);
 if(B.inv>0&&Math.floor(now*20)%2)cx.globalAlpha=.6;
 ol(1.1);cx.fillStyle=lg(-16,16,'#62b84a',G2);cx.beginPath();cx.ellipse(2,0,26,14,0,0,7);fs();
 cx.fillStyle='#e6dc98';cx.beginPath();cx.ellipse(6,6,18,6,0,0,Math.PI);cx.fill();
 for(const[sx2,sy2]of[[-12,-6],[-4,-9],[-16,2]])el(sx2,sy2,3.4,2.2,'rgba(20,50,20,.5)');
 const open=B.st==='strike'||B.st==='warn';
 if(open){cx.fillStyle='#8a1f2a';cx.beginPath();cx.moveTo(10,2);cx.lineTo(29,-3);cx.lineTo(29,11);cx.closePath();fs();cx.fillStyle='#fff';for(const fx of[14,22]){cx.beginPath();cx.moveTo(fx,.6);cx.lineTo(fx+1.5,5);cx.lineTo(fx+3,.2);cx.closePath();cx.fill()}}
 if(dz){cx.strokeStyle='#1a1a1a';cx.lineWidth=1.5;for(const ex of[8,16]){cx.beginPath();for(let a=0;a<11;a+=.5){const rr3=a*.32;cx.lineTo(ex+Math.cos(a)*rr3,-6+Math.sin(a)*rr3)}cx.stroke()}}
 else for(const ex of[8,16]){el(ex,-6,3.6,3.2,'#ffe14a',1);cx.fillStyle='#111';cx.fillRect(ex-.6,-8.6,1.2,5.2)}
 el(25,-2,1.2,.8,'#1a3a1a');
 if(!dz&&!open&&Math.sin(now*9)>0){cx.strokeStyle='#e2303a';cx.lineWidth=1.4;cx.lineCap='round';cx.beginPath();cx.moveTo(27,3);cx.lineTo(35,3);cx.lineTo(38,1);cx.moveTo(35,3);cx.lineTo(38,5);cx.stroke()}
 cx.restore();
 if(dz)for(let i=0;i<5;i++){const a=now*5+i*1.25;el(hx+Math.cos(a)*24,hy-22+Math.sin(a)*5,2.4,2.4,'#ffe14a')}
}
function drawOcto(B,now){
 const cxp=B.x+B.w/2,cy=B.y+B.h*.42,dz=B.st==='daze',low=B.st==='slam'||B.st==='recover';
 cx.lineCap='round';
 for(let i=0;i<8;i++){const bx=cxp-30+i*8.5,ph=now*3+i,len=low?26:40,ex=bx+Math.sin(ph+1)*16+(i-3.5)*(low?9:5),ey=cy+14+len;
  cx.strokeStyle=OL;cx.lineWidth=9;cx.beginPath();cx.moveTo(bx,cy+12);cx.quadraticCurveTo(bx+Math.sin(ph)*14,cy+14+len*.6,ex,ey);cx.stroke();
  cx.strokeStyle='#b83a7a';cx.lineWidth=7;cx.stroke();
  for(let k=1;k<4;k++){const u=k/4;el((1-u)*(1-u)*bx+2*(1-u)*u*(bx+Math.sin(ph)*14)+u*u*ex,(1-u)*(1-u)*(cy+12)+2*(1-u)*u*(cy+14+len*.6)+u*u*ey,1.3,1.3,'#f6b6d6')}}
 if(B.inv>0&&Math.floor(now*20)%2)cx.globalAlpha=.6;
 ol(1.2);cx.fillStyle=lg(B.y-10,B.y+B.h,'#e0559a','#8a2a6a');cx.beginPath();cx.ellipse(cxp,cy,34,26,0,0,7);fs();
 for(const[sx,sy,rad]of[[-14,-12,4],[10,-16,3],[18,-4,3.5],[-20,2,3]])el(cxp+sx,cy+sy,rad,rad*.8,'rgba(255,190,230,.5)');
 el(cxp-10,cy-16,8,3,'rgba(255,255,255,.25)');
 if(dz){cx.strokeStyle='#2a0a1a';cx.lineWidth=1.6;for(const ex of[-11,11]){cx.beginPath();for(let a=0;a<12;a+=.5){const rad=a*.45;cx.lineTo(cxp+ex+Math.cos(a)*rad,cy+2+Math.sin(a)*rad)}cx.stroke()}
  for(let i=0;i<5;i++){const a=now*5+i*1.25;el(cxp+Math.cos(a)*30,B.y-6+Math.sin(a)*5,2.6,2.6,'#ffe14a')}}
 else{const lx=Math.max(-2,Math.min(2,(P.x-cxp)*.02));for(const ex of[-11,11]){el(cxp+ex,cy+2,6.5,7.5,'#fff',1);el(cxp+ex+lx,cy+3,3,3.6,'#1a0a14')}
  cx.strokeStyle='#4a0f2e';cx.lineWidth=1.6;cx.beginPath();cx.moveTo(cxp-17,cy-8);cx.lineTo(cxp-6,cy-5);cx.moveTo(cxp+17,cy-8);cx.lineTo(cxp+6,cy-5);cx.stroke()}
 cx.globalAlpha=1;
}
function drawWater(now){
 if(!M.water)return;const x0=M.water.x0*T,top=M.water.top,L=Math.max(x0,camX-10),Rx=camX+VW+10;if(Rx<=L)return;
 const g=cx.createLinearGradient(0,top,0,H*T);g.addColorStop(0,'rgba(60,170,230,.26)');g.addColorStop(1,'rgba(10,60,130,.45)');cx.fillStyle=g;cx.fillRect(L,top,Rx-L,H*T-top);
 cx.fillStyle='rgba(255,255,255,.05)';for(let i=-1;i<7;i++){const rx=(Math.floor(camX/90)+i)*90+(now*8)%90;cx.beginPath();cx.moveTo(rx,top);cx.lineTo(rx+22,top);cx.lineTo(rx-34,H*T);cx.lineTo(rx-64,H*T);cx.closePath();cx.fill()}
 cx.strokeStyle='rgba(255,255,255,.75)';cx.lineWidth=1.5;cx.beginPath();for(let x=L;x<=Rx;x+=6){const y=top+Math.sin(x*.05+now*2)*2;x===L?cx.moveTo(x,y):cx.lineTo(x,y)}cx.stroke();
 cx.fillStyle='rgba(225,245,255,.45)';for(let i=0;i<14;i++){const bx=Math.floor(camX/40)*40+((i*73)%520),by=H*T-((now*30+i*57)%(H*T-top));if(bx>=x0)el(bx+Math.sin(now*2+i)*3,by,1.3,1.3)}
}
function drawSwordHeld(){cx.save();cx.translate(12,0);cx.scale(.7,.7);drawSwordfishFoe(0);cx.restore()}
function drawBoss(now){
 const B=M.boss;if(B.dead<=0&&B.hp<=0)return;
 if(B.k!=='mother')shadow(B.x+B.w/2,B.w,B.y+B.h);else shadow(B.x+B.w/2,B.w*.7,B.y+B.h);
 cx.save();
 if(B.dead>0)cx.globalAlpha=Math.max(0,B.dead/2);
 else if(B.inv>0&&Math.floor(now*14)%2)cx.globalAlpha=.55;
 if(B.k==='snake')drawSnake(B,now);else if(B.k==='octo')drawOcto(B,now);else if(B.k==='mother'){cx.translate(B.x+B.w/2,B.y+B.h/2);if(B.dead>0)cx.rotate((2-B.dead)*.3);drawMother(now,B.st==='low')}
 else{cx.translate(B.x+B.w/2,B.y+B.h);if(B.dead>0){cx.scale(1,-1);cx.translate(0,B.h)}
  const f=B.k==='rex'?(B.dir||-1):(B.vx>0?1:B.vx<0?-1:(P.x>B.x?1:-1));
  if(B.k==='queen'){cx.scale(2.5*f,2.5);drawAnt(B.t*.6,LV[lvl].th==='noite');drawCrown()}
  else{cx.scale(2.15*f,2.15);drawDino(B.t,B.st!=='roar'&&B.st!=='stun',B.st==='charge'||B.st==='roar',REX,B.st==='stun')}}
 cx.restore();
}

function heart(x,y){cx.beginPath();cx.moveTo(x,y+3);cx.arc(x-3,y,3.2,Math.PI*.75,0);cx.arc(x+3,y,3.2,Math.PI,Math.PI*.25);cx.lineTo(x,y+8);cx.closePath();cx.fill()}
function txt(s,x,y){cx.fillStyle='rgba(0,0,0,.5)';cx.fillText(s,x+1.2,y+1.2);cx.fillStyle='#fff';cx.fillText(s,x,y)}

function hudPowers(){
 const list=[];
 if(bud.on)list.push(['lumi',-1]);
 if(P.mount==='tuc')list.push(['tuc',P.fly/TUC_TIME]);
 if(P.mount==='nave')list.push(['nave',P.fly/NAVE_TIME]);
 if(P.mount==='car')list.push(['car',-1]);
 if(P.mount==='cap')list.push(['cap',-1]);
 if(P.shield)list.push(['esc',-1]);
 for(const k of['espada','mag','mola','jet'])if(P[k]>0)list.push([k,Math.min(1,P[k]/ITEM[k].d)]);
 {const wy=66,cd=P.wcd>0;cx.fillStyle='rgba(4,25,15,.55)';rr(10,wy,92,22,6);
  cx.save();cx.translate(22,wy+11);cx.scale(.72,.72);if(P.form==='tito')drawAmulet();else icon(P.form);cx.restore();
  cx.font='11px "Lilita One",Nunito,sans-serif';cx.textBaseline='middle';txt(P.form==='tito'&&P.ch?HN[P.ch]:FORM[P.form].n,36,wy+7);
  cx.font='9px "Lilita One",Nunito,sans-serif';
  if(cd){cx.fillStyle='rgba(255,255,255,.25)';rr(36,wy+14,58,4,2);cx.fillStyle='#7dff9a';rr(36,wy+14,58*(1-P.wcd/(P.wcdM||8)),4,2)}else txt(COARSE?__("Boné: vira bicho"):__('Q troca · X ataca'),36,wy+16);
  cx.textBaseline='top'}
 let x=10;
 for(const[k,v]of list){
  const w=v<0?24:52;cx.fillStyle='rgba(4,25,15,.5)';rr(x,40,w,22,6);
  cx.save();cx.translate(x+12,51);cx.scale(.8,.8);icon(k);cx.restore();
  if(v>=0){cx.fillStyle='rgba(255,255,255,.25)';rr(x+25,48,23,5,2.5);cx.fillStyle=v<.25?'#ff6f59':'#ffcf3f';rr(x+25,48,Math.max(2,23*v),5,2.5)}
  x+=w+5;
 }
}

function draw(now){
 cx.setTransform(cv.width/VW,0,0,cv.height/VH,0,0);
 const th=TH[LV[lvl].th];
 bg(th,now);
 const sx=shake>0?(Math.random()-.5)*8*Math.min(1,shake*2):0,sy=shake>0?(Math.random()-.5)*6*Math.min(1,shake*2):0;
 cx.save();cx.translate(-Math.round(camX)+sx,-Math.round(camY)+sy);
 drawTiles(th,now);if(typeof PARALLAX!=='undefined')PARALLAX.world(th,now);underBand(th);drawTeam(now);decor(th,now);drawFlags(now);drawCoins(now);drawItems(now);drawMounts(now);drawEnemies(now);drawBoss(now);
 for(const s of M.shots){const cc=s.c==='ink'?['rgba(120,60,140,1)','rgba(50,10,60,.9)','rgba(50,10,60,0)']:s.c==='venom'?['rgba(250,255,200,1)','rgba(170,220,40,.9)','rgba(170,220,40,0)']:['rgba(220,255,230,1)','rgba(109,255,176,.9)','rgba(109,255,176,0)'];const rg=cx.createRadialGradient(s.x,s.y,1,s.x,s.y,9);rg.addColorStop(0,cc[0]);rg.addColorStop(.4,cc[1]);rg.addColorStop(1,cc[2]);cx.fillStyle=rg;cx.beginPath();cx.arc(s.x,s.y,9,0,7);cx.fill()}
 for(const b of M.bub)drawBubble(b.x,b.y,b.r);
 for(const f of M.fea){if(f.k==='las'){const d=f.vx<0?-1:1;cx.strokeStyle='rgba(120,255,170,.45)';cx.lineWidth=5;cx.lineCap='round';cx.beginPath();cx.moveTo(f.x-d*12,f.y);cx.lineTo(f.x,f.y);cx.stroke();cx.strokeStyle='#eafff0';cx.lineWidth=2;cx.stroke();continue}cx.save();cx.translate(f.x,f.y);cx.scale(f.vx<0?-1:1,1);ol(.6);cx.fillStyle='#2a6fd6';cx.beginPath();cx.ellipse(0,0,6,1.8,0,0,7);fs();cx.fillStyle='#ffd23f';cx.beginPath();cx.ellipse(-2,0,3,1.1,0,0,7);cx.fill();cx.fillStyle='#e2302b';cx.beginPath();cx.ellipse(3,0,2,1,0,0,7);cx.fill();cx.restore()}
 for(const b of M.ban)drawBanana(b.x,b.y,b.t*18);
 for(const r of M.roar){const k=r.t/.5;for(let j=0;j<3;j++){const rad=12+k*120-j*16;if(rad<=4)continue;cx.globalAlpha=Math.max(0,(1-k))*(.9-j*.25);cx.strokeStyle=j%2?'#ffe08a':'#ffffff';cx.lineWidth=3-j*.6;cx.beginPath();cx.arc(r.x,r.y,rad,0,7);cx.stroke()}}cx.globalAlpha=1;
 drawPlayer(now);drawFamily(now);if(HL)drawHelper(HL,now);
 if(bud.on&&state!=='title')drawLumi(bud.x,bud.y,bud.t);
 drawWater(now);
 for(const p of parts){cx.globalAlpha=Math.min(1,p.life*2);cx.fillStyle=p.c;cx.fillRect(p.x-1.5,p.y-1.5,3,3)}cx.globalAlpha=1;
 cx.font='12px "Lilita One",Nunito,sans-serif';cx.textAlign='center';cx.textBaseline='middle';
 for(const f of floats){cx.globalAlpha=Math.min(1,f.life*2);txt(f.s,f.x,f.y)}cx.globalAlpha=1;cx.textAlign='left';
 cx.restore();
 if(typeof PARALLAX!=='undefined')PARALLAX.fg(th,now);
 const vg=cx.createRadialGradient(VW/2,VH/2,VH*.45,VW/2,VH/2,VW*.7);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.3)');cx.fillStyle=vg;cx.fillRect(0,0,VW,VH);
 if(state!=='title'){
  cx.font='15px "Lilita One",Nunito,sans-serif';cx.textBaseline='top';
  const nh=Math.max(3,lives),hb=16+nh*15;
  cx.fillStyle='#ff6f59';for(let i=0;i<nh;i++){cx.globalAlpha=i<lives?1:.25;heart(16+i*15,11)}cx.globalAlpha=1;
  el(hb+7,16,4.5,6,'#ffd84a');
  txt('× '+coinsGot,hb+15,9);
  txt(String(score).padStart(6,'0'),hb+55,9);
  const s=Math.floor(time);
  cx.font='11px "Lilita One",Nunito,sans-serif';
  txt(M.cre?__("Modo criativo · nada te machuca"):__t(["Fase ","/"," · "," · ",":",""],lvl+1,NLV,LV[lvl].name,Math.floor(s/60),String(s%60).padStart(2,'0')),10,26);
  if(NET.role==='guest'&&HL){const sv=P;P=HL;hudPowers();P=sv}else hudPowers();
  if(M.hintT>0&&LV[lvl].hint){cx.globalAlpha=Math.min(1,M.hintT);cx.fillStyle='rgba(4,25,15,.82)';rr((VW-Math.min(360,VW-16))/2,VH-PB-62,Math.min(360,VW-16),46,8);
   cx.save();cx.translate((VW-Math.min(360,VW-16))/2+24,VH-PB-39);cx.scale(1.1,1.1);icon(LV[lvl].need);cx.restore();
   cx.font='10.5px "Lilita One",Nunito,sans-serif';cx.textBaseline='top';const ws=LV[lvl].hint.split(' ');let line='',ly=VH-PB-57;
   for(const w of ws){if(cx.measureText(line+w).width>Math.min(360,VW-16)-60&&line){txt(line.trim(),(VW-Math.min(360,VW-16))/2+46,ly);line='';ly+=12}line+=w+' '}txt(line.trim(),(VW-Math.min(360,VW-16))/2+46,ly);cx.globalAlpha=1}
  const B=M.boss;
  if(M.arena&&B.hp>0){cx.textAlign='center';cx.font='12px "Lilita One",Nunito,sans-serif';txt(BN[B.k]+(B.st==='daze'?(B.k==='octo'?__(" · TONTO!"):__(" · TONTA!")):''),VW/2,8);cx.textAlign='left';
   cx.fillStyle='rgba(0,0,0,.45)';rr(VW/2-70,24,140,8,4);cx.fillStyle=lg(24,32,'#ff8a72','#d63a26');rr(VW/2-70,24,140*B.hp/B.max,8,4);cx.strokeStyle='rgba(255,255,255,.8)';cx.lineWidth=1;cx.strokeRect(VW/2-70,24,140,8)}
 }
}
