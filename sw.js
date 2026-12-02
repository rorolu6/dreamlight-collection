const CACHE='collection-web-v1-7-stable';
const FILES=['./','./index.html','./migration.js?v=1700','./app.js?v=1700','./critters.js?v=1700','./shell.js?v=1700','./style.css?v=1700','./villagers.css?v=1700','./villagers-data.js?v=1700','./villagers.js?v=1700','./world-filter.js?v=1700','./gourmand.html?v=1700','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.delete('collection-web-v1-4-2').then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(e.request,{cache:'no-cache'});if(response.ok)try{await cache.put(e.request,response.clone())}catch{}return response;}catch{const saved=await cache.match(e.request);if(saved)return saved;if(e.request.mode==='navigate'&&!new URL(e.request.url).pathname.endsWith('gourmand.html'))return (await cache.match('./index.html'))||Response.error();return Response.error();}})());
});
