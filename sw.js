const F=['./','index.html','manifest.json','body.ttf','head.ttf','coach.ttf','i192.png','i512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('v3').then(c=>c.addAll(F)))});
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open('v3').then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request)))});
