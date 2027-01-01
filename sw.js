// Jaringan dulu, cache sebagai cadangan. Permintaan data (POST ke Apps Script) tidak pernah di-cache.
const C='gridlog-1';
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(x=>{if(x.ok){const s=x.clone();caches.open(C).then(c=>c.put(r,s))}return x}).catch(()=>caches.match(r)))});
