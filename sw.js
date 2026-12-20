const CACHE='carexpense-v3.4.0-rc1';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./ui/dashboard.css?v=3.4.0','./ui/dashboard.js?v=3.4.0','./ui/analytics.js?v=3.4.0','./ui/analytics.css?v=3.4.0','./ui/quality.css?v=3.4.0','./ui/quality.js?v=3.4.0','./ui/mark.svg','./ui/waves.svg','./ui/estate.svg','./ui/Inter400.woff','./ui/Inter700.woff','./ui/Manrope400.woff','./ui/Manrope700.woff'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('carexpense-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 if(e.request.mode==='navigate'){
  e.respondWith(fetch(new Request(e.request,{cache:'no-store'})).then(r=>{if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put('./index.html',copy)))}return r}).catch(()=>caches.match('./index.html')));
  return;
 }
 e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request)));
});
self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')self.skipWaiting()});
