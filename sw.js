const C='opening-cards-v1';
const LIB='https://cdnjs.cloudflare.com/ajax/libs/chess.js/0.10.3/chess.min.js';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{
  await c.addAll(['./','manifest.webmanifest','icon-192.png']);
  await c.put(LIB,await fetch(LIB,{mode:'no-cors'}));
}))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// network first, cache when offline; Lichess requests are not touched
self.addEventListener('fetch',e=>{
  const r=e.request,own=r.url.startsWith(self.registration.scope);
  if(r.method!=='GET'||!(own||r.url===LIB))return;
  e.respondWith((own?fetch(r,{cache:'no-cache'}):fetch(r)).then(res=>{
    if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}
    return res;
  }).catch(()=>caches.match(r,{ignoreSearch:true})));
});
