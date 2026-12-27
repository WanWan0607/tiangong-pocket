const key='tiangong-pocket-v2';
const files=['./','index.html','tiangong-180.png','tiangong-512.png','campus.svg'].map(s=>new URL(s,self.registration.scope).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(key).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(Promise.all([caches.delete('tiangong-pocket-v1'),self.clients.claim()])));
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||!files.includes(request.url))return;
 const update=caches.open(key).then(async cache=>{
   const result=await fetch(request);
   if(result.ok)await cache.put(request,result.clone());
   return result;
 });
 event.waitUntil(update.then(()=>{},()=>{}));
 event.respondWith(caches.open(key).then(async c=>(await c.match(request))||update));
});
