// Önce internetten al, internet yoksa kayıtlı kopyayı göster
const C='elifba-v1';
const F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{
    if(res.ok){const k=res.clone();caches.open(C).then(c=>c.put(r,k))}
    return res;
  }).catch(()=>caches.match(r,{ignoreSearch:true})));
});
