// Bộ nhớ đệm để chơi khi mạng yếu: trang mới nhất khi có mạng, ảnh lấy từ bộ nhớ đệm.
const C='daomay-v14';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.headers.has('range')||/\.(mp3|json)$/.test(new URL(r.url).pathname))return;// âm thanh: để trình duyệt tự tải từng đoạn
 if(r.mode==='navigate'||r.url.endsWith('.html')){e.respondWith(fetch(r.url,{cache:'no-store',credentials:'same-origin'}).then(x=>{if(!x.ok)throw 0;const y=x.clone();caches.open(C).then(c=>c.put(r,y));return x}).catch(()=>caches.match(r).then(x=>x||caches.match('./index.html'))));return}
 e.respondWith(caches.match(r).then(x=>x||fetch(r).then(y=>{if(y.ok){const z=y.clone();caches.open(C).then(c=>c.put(r,z))}return y})))});
