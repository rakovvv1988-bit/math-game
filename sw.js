const root=new URL('./',self.location.href).href
self.oninstall=e=>e.waitUntil(caches.open('cube-math-1').then(c=>c.add(root)))
self.onfetch=e=>{if(e.request.mode==='navigate'&&e.request.url.startsWith(root))e.respondWith(fetch(e.request).then(async r=>{if(r.ok)await (await caches.open('cube-math-1')).put(root,r.clone());return r}).catch(()=>caches.match(root)))}
