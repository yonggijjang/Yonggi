/* 인터넷이 되면 늘 새 버전, 안 되면 저장해 둔 것을 연다 */
const K='yonggi-1',F=['./','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(K).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.location.origin))return;
 e.respondWith(fetch(q).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(K).then(k=>k.put(q,c)))}return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
