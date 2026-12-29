const C='samin-v10';const F=['.','index.html','manifest.json','assets/header.png','assets/footer.png','assets/watermark.png','assets/signature.png','assets/icon-192.png','assets/icon-512.png','vendor/html2canvas.min.js','vendor/jspdf.umd.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
