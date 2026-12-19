const C='tutui-v19';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','js/idioma.js','js/base.js','js/jogo.js','js/interface.js','js/desenho.js','js/parallax.js','js/menus.js','js/online.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 // a página do jogo: busca a versão nova na internet; sem internet, usa a guardada
 if(r.mode==='navigate'||r.url.endsWith('/index.html')){
  e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{const cl=res.clone();caches.open(C).then(c=>c.put('index.html',cl));return res}).catch(()=>caches.match('index.html').then(x=>x||caches.match('./'))));return}
 e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cl=res.clone();caches.open(C).then(c=>c.put(r,cl))}return res}).catch(()=>hit);return hit||net}));
});
