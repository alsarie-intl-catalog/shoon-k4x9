const V='shoon-v22',LIB='shoon-lib';
const CORE=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png'];
const CDN=['https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js','https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js','https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600;700&display=swap'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(V);for(const u of CORE){try{await c.add(u)}catch(x){}}self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const ok=await (await caches.open(V)).match('./');if(ok){for(const k of await caches.keys())if(k!==V&&k!==LIB)await caches.delete(k)}await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  const lib=/cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com/.test(u.host);
  if(u.origin!==location.origin&&!lib)return;
  if(r.mode==='navigate'){
    e.respondWith((async()=>{
      const c=await caches.open(V);const m=await c.match('./');
      const net=fetch(r).then(x=>{if(x&&x.ok)c.put('./',x.clone());return x});
      if(m){e.waitUntil(net.catch(()=>{}));return m}
      try{return await net}catch(x){return (await caches.match(r))||Response.error()}
    })());
    return;
  }
  const store=lib?LIB:V;
  e.respondWith((async()=>{
    const m=await caches.match(r);
    const net=fetch(r).then(x=>{if(x&&(x.ok||x.type==='opaque')){const cp=x.clone();caches.open(store).then(c=>c.put(r,cp))}return x});
    if(m){e.waitUntil(net.catch(()=>{}));return m}
    return net;
  })());
});
