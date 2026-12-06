const C='refboard-v1',F=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
