const C='elo-demo-v10';const F=['./','index.html','instalar.html','manifest.webmanifest','icon-192.png','icon-512.png','elo.jpg','logo.jpg','shadow1.jpg','shadow2.jpg','design.jpg','brow1.jpg','brow2.jpg','brow3.jpg','henna1.jpg','henna2.jpg','brow-card.jpg','henna-card.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request))));
