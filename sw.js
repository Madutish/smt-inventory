const C='audit-v2';
const URLS=['audit.html','https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js','https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore-compat.js','https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js','https://cdnjs.cloudflare.com/ajax/libs/html5-qrcode/2.3.8/html5-qrcode.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(URLS.map(u=>fetch(new Request(u,{mode:u.startsWith('http')?'no-cors':'same-origin'})).then(r=>c.put(u,r)).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  const mine=u.pathname.endsWith('/audit.html')||u.pathname.endsWith('/sw.js')===false&&URLS.includes(e.request.url);
  if(e.request.method!=='GET'||!(mine||URLS.includes(e.request.url)))return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request.url.startsWith('http')&&u.origin===location.origin?'audit.html':e.request,cp));return r}).catch(()=>caches.match(u.origin===location.origin?'audit.html':e.request)));
});
