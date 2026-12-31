/* Réseau d'abord : on reçoit la dernière version ; sans connexion, on rouvre la copie gardée. */
const C='capital';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const key=u.origin+u.pathname;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(key,copy))}return r}).catch(()=>caches.match(key).then(r=>r||Response.error())))});
