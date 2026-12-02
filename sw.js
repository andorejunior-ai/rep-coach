const C='repcoach-v4';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=e.request.url,mine=u.startsWith(self.location.origin),font=/fonts\.(googleapis|gstatic)\.com|www\.gstatic\.com\/firebasejs\//.test(u);
  if(!mine&&!font)return;
  e.respondWith(caches.match(e.request,{ignoreSearch:mine}).then(hit=>{
    const net=fetch(e.request,mine?{cache:'no-cache'}:{}).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cl=res.clone();caches.open(C).then(c=>c.put(e.request,cl))}return res});
    if(hit){net.catch(()=>{});return hit}
    return net.catch(()=>e.request.mode==='navigate'?caches.match('./index.html'):Response.error())}))});
