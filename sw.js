// Permite abrir Lumbrera sin internet. Con conexión siempre trae la versión más nueva.
const C='lumbrera-2',BASE=['./','index.html','contenido.js','libros.json','titulos.json','manifest.webmanifest','icono-180.png','icono-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('lumbrera-')&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||!(u.origin==location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
 const guarda=x=>{if(x.ok||x.type=='opaque'){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x};
 const fijo=/\/rvg\/\d+\.json$/.test(u.pathname)||u.hostname=='fonts.gstatic.com';
 e.respondWith((async()=>{const m=await caches.match(r);if(fijo&&m)return m;
  try{return guarda(await (m?Promise.race([fetch(r),new Promise((_,n)=>setTimeout(n,3000))]):fetch(r)))}catch{return m||(r.mode=='navigate'?caches.match('./'):Response.error())}})())});
