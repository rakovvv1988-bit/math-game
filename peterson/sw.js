/* This worker is intentionally scoped to peterson/; never touch legacy caches. */
const NAME='kuboschet-peterson-v1';
const base=self.registration.scope;
const modules=['index.html','lesson.html','progress.html','components/app.mjs','components/core.mjs','components/ui.css','registry/engine-index.json'].map(p=>new URL(p,base).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(NAME).then(c=>c.addAll(modules)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||!req.url.startsWith(base)||u.origin!==self.location.origin)return;
 const path=u.pathname.slice(new URL(base).pathname.length);
 if(!modules.includes(u.origin+u.pathname)&&!/^data\/(?:textbook|workbook)\/part-[123]\/[a-z0-9._-]+\.json$/.test(path))return;
 const key=req.mode==='navigate'?u.origin+u.pathname:req;
 event.respondWith((async()=>{
  const cache=await caches.open(NAME);
  try{const response=await fetch(req);if(response.ok)await cache.put(key,response.clone());return response}
  catch(e){return (await cache.match(key))??Response.error()}
 })());
});
