// opens from the saved copy, then refreshes it for next time. Bag data and sign-in are never saved.
const NAME="dersual-v3";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(NAME).then(c=>c.addAll(["./","config.js","manifest.webmanifest","app-192.png"])))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!="GET")return;
// the pinned library and fonts never change, so keep them after the first download
if(["cdn.jsdelivr.net","fonts.googleapis.com","fonts.gstatic.com"].includes(u.hostname))return e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(async r=>{if(r.ok)await(await caches.open(NAME)).put(e.request,r.clone());return r})));
if(u.origin!=location.origin)return;
const key=e.request.mode=="navigate"?"./":e.request;
const fresh=fetch(e.request).then(async r=>{if(r.ok)await(await caches.open(NAME)).put(key,r.clone());return r});
e.respondWith(caches.match(key).then(hit=>hit||fresh));e.waitUntil(fresh.catch(()=>{}))});
