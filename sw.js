const CACHE_NAME='srp-parts-v13';
const APP_FILES=['./','./index.html','./manifest.json','https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(APP_FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('srp-parts-')&&k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==self.location.origin&&u.href!==APP_FILES[3])return;e.respondWith(fetch(e.request).then(async r=>{if(r.ok){const c=await caches.open(CACHE_NAME);await c.put(e.request,r.clone());}return r;}).catch(async()=>await caches.match(e.request)||(e.request.mode==='navigate'?await caches.match('./index.html'):Response.error())));});
