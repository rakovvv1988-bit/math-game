const root=new URL('./',self.location.href).href,version='cube-math-studio5'
const files=[root,root+'voice.js',root+'mentor.css',root+'coach.js',root+'numbers.js',root+'learn.js',root+'tutor.js',root+'books.html']
self.oninstall=e=>e.waitUntil((async()=>{let c=await caches.open(version);await c.addAll(files.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting()})())
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 let req=e.request
 if(!req.url.startsWith(root))return
 let url=req.mode==='navigate'?root:req.url
 if(!files.includes(url))return
 e.respondWith((async()=>{let cache=await caches.open(version)
 try{let res=await fetch(req);if(!res.ok)throw Error();await cache.put(url,res.clone());return res}
 catch{return await cache.match(url)||Response.error()}})())
}
