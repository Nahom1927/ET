// opens from the saved copy, then refreshes it for next time. Bag data and sign-in are never saved.
const NAME="dersual-v1";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(NAME).then(c=>c.addAll(["./","config.js","manifest.webmanifest","icon-192.png"])))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!="GET"||u.origin!=location.origin)return;
const key=e.request.mode=="navigate"?"./":e.request;
const fresh=fetch(e.request).then(async r=>{if(r.ok)await(await caches.open(NAME)).put(key,r.clone());return r});
e.respondWith(caches.match(key).then(hit=>hit||fresh));e.waitUntil(fresh.catch(()=>{}))});
