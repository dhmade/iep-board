/* 프로그램 파일만 이 기기에 담아 두어 인터넷이 끊겨도 열리게 한다. 아이들 기록은 다루지 않는다 */
const V='iep-board-d21f9b50ad38',FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
const fill=()=>caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))));
self.addEventListener('install',e=>e.waitUntil(fill().then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('iep-board-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(V).then(c=>c.match(q.mode==='navigate'?'./':q,{ignoreSearch:true})).then(r=>{if(r)return r;/* 보관함이 비었으면(아이폰은 빌 수 있음) 이번에 다시 채운다 */if(q.mode==='navigate')e.waitUntil(fill().catch(()=>{}));return fetch(q)}))});
