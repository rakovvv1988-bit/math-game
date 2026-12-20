/* This worker is intentionally scoped to peterson/; never touch legacy caches. */
const NAME='kuboschet-peterson-v4';
const base=self.registration.scope;
const modules=['index.html','lesson.html','progress.html','components/app.mjs','components/core.mjs','components/archetypes.mjs','components/page-photo.mjs','components/ui.css','registry/engine-index.json','registry/PAGE_PREVIEWS.json','registry/TEXTBOOK_LOCATOR_INDEX.json','registry/WORKBOOK_LOCATOR_INDEX.json'].map(p=>new URL(p,base).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(NAME).then(async c=>{await c.addAll(modules.filter(url=>!url.includes('_LOCATOR_INDEX.json')));await Promise.allSettled(modules.filter(url=>url.includes('_LOCATOR_INDEX.json')).map(url=>c.add(url)))}).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||!req.url.startsWith(base)||u.origin!==self.location.origin)return;
 const path=u.pathname.slice(new URL(base).pathname.length);
 const normalized=req.mode==='navigate'&&path===''?new URL('index.html',base).href:u.origin+u.pathname;
 if(!modules.includes(normalized)&&!/^assets\/page-previews\/[a-z0-9_/-]+\.(?:jpe?g|png|webp)$/.test(path)&&!/^data\/(?:textbook|workbook)\/part-[123]\/[a-z0-9._-]+\.json$/.test(path))return;
 const key=req.mode==='navigate'?normalized:req;
 event.respondWith((async()=>{
  const cache=await caches.open(NAME);
  try{const response=await fetch(req);if(response.ok)await cache.put(key,response.clone());return response}
  catch(e){return (await cache.match(key))??Response.error()}
 })());
});
