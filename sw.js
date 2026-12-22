self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('app').then(c=>c.addAll(['./','index.html'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||(u.origin!==location.origin&&u.hostname!=='cdn.jsdelivr.net'))return;
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{
    if(r.ok){const copy=r.clone();caches.open('app').then(c=>c.put(e.request,copy))}
    return r;
  })));
});
