/* This worker is intentionally scoped to peterson/; never touch legacy caches/storage. */
const RELEASE='20261221-p1', NAME='kuboschet-peterson-v72';
const base=self.registration.scope,baseURL=new URL(base),missingOK=new Set(['registry/TEXTBOOK_LOCATOR_INDEX.json','registry/WORKBOOK_LOCATOR_INDEX.json','registry/REFERENCE_INDEX_2025.json','registry/REFERENCE_LESSON_INDEX_2025.json','registry/WORKBOOK_EXPLICIT_HOLDS.json','registry/EXACT_PAGE_CLOSURE_PUBLIC.json']);
const pages=['index.html','lesson.html','progress.html','voices.html','columns.html','page27.html','virtual-workbook.html'];
const nextIllustrated=['14-19','20-24','34'].map(id=>'components/illustrated-p'+id+'.mjs');
const illustrated=['25-26','28-30','31-33'].map(id=>'components/illustrated-p'+id+'.mjs');
const independent=[1,2,3].map(id=>'components/independent-plates-p'+id+'.mjs');
const volumeExtra='components/independent-plates-p2-extra.mjs';
const stepsExtra='components/independent-plates-p2-steps.mjs';
const comparisonExtra='components/independent-plates-p1-comparisons.mjs',branchesExtra='components/independent-plates-p3-branches.mjs';
const geometryExtra='components/independent-plates-geometry.mjs';
const versioned=[volumeExtra,stepsExtra,comparisonExtra,branchesExtra,geometryExtra,...independent,...illustrated,...nextIllustrated,'components/written-products.mjs','components/provided-sheet-solutions.mjs','components/school-division.mjs','components/school-division-workbook.mjs','components/virtual-workbook-lesson.mjs','components/virtual-workbook-rollout.css','components/virtual-workbook-writing.mjs','components/virtual-p27-paper.mjs','components/virtual-workbook.css','components/virtual-workbook.mjs','components/virtual-workbook-data.mjs','components/virtual-workbook-art.mjs','components/virtual-page.css','components/workbook-paper.css','assets/virtual/p27-bus.webp','components/column-trainer.mjs','components/column-trainer.css','column-engine.mjs','components/column-practice-adapter.mjs','components/column-practice-widget.mjs','components/column-practice-widget.css','components/app.mjs','components/device-reader.mjs','components/reference-clock-dials.mjs','components/reference-geometry-choices.mjs','components/core.mjs','components/archetypes.mjs','components/page-photo.mjs','components/workbook-coverage.mjs','components/reference-mode.mjs','components/ui.css','components/kubo-shell.css','components/kubo-nav.js','components/kubo-theme.js','components/kubo-themes.css','components/kubo-ambient.js','components/kubo-ambient-ui.js','components/kubo-ambient-ui.css','registry/engine-index.json','registry/PAGE_PREVIEWS.json',...missingOK];
const hot=new Set(['column-engine.mjs','components/column-practice-widget.mjs','components/column-practice-widget.css','components/column-trainer.mjs']);
const mixedHot=new Set(['components/virtual-workbook-writing.mjs','components/virtual-workbook.mjs','components/app.mjs','components/workbook-paper.css']);
const workbookHot=new Set(['components/written-products.mjs','components/virtual-workbook-writing.mjs','components/virtual-workbook.mjs','components/app.mjs']);
const expectedVersion=(path,requested)=>path===geometryExtra?'20261228-geometry1':path===comparisonExtra?'20261228-comparison1':path===branchesExtra?'20261228-branches1':path===stepsExtra?'20261228-steps1':path===volumeExtra?'20261228-volume1':path==='components/independent-plates-p2.mjs'?'20261228-draw3':independent.includes(path)?'20261228-draw5':nextIllustrated.includes(path)?'20261227-paper-leaves2':illustrated.includes(path)?'20261227-paper-leaves1':path==='components/virtual-workbook.mjs'?'20261228-lesson-year2':path==='components/provided-sheet-solutions.mjs'?'20261227-p33answer':path==='components/virtual-workbook-lesson.mjs'?'20261228-lesson-year':path==='components/virtual-p27-paper.mjs'?'20261227-bus27-3':path==='components/written-products.mjs'?'20261228-cells6':path==='components/virtual-workbook-writing.mjs'?'20261228-notebook8':path==='components/app.mjs'?'20261228-year1':workbookHot.has(path)?'20261227-cells1':mixedHot.has(path)?'20261222-notes2':path==='components/app.mjs'&&requested===RELEASE?RELEASE:hot.has(path)||path==='components/app.mjs'?'20261221-p3':RELEASE;
const versionedPath=(path,requested)=>{const u=new URL(path,base);u.searchParams.set('v',expectedVersion(path,requested));return u.href};
const fresh=u=>new Request(u,{cache:'reload'});
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(NAME);
 await cache.addAll([...pages.map(path=>fresh(new URL(path,base))),fresh(versionedPath('components/app.mjs',RELEASE)),fresh(new URL('components/virtual-workbook.mjs?v=20261222-notes2',base)),...versioned.filter(path=>!missingOK.has(path)&&!illustrated.includes(path)&&!nextIllustrated.includes(path)&&!independent.includes(path)&&path!==volumeExtra&&path!==stepsExtra&&path!==comparisonExtra&&path!==branchesExtra&&path!==geometryExtra).map(path=>fresh(versionedPath(path)))]);
 await Promise.allSettled([...missingOK,...illustrated,...nextIllustrated,...independent,volumeExtra,stepsExtra,comparisonExtra,branchesExtra,geometryExtra].map(path=>cache.add(fresh(versionedPath(path)))));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==baseURL.origin||!u.pathname.startsWith(baseURL.pathname))return;
 let path=u.pathname.slice(baseURL.pathname.length);if(req.mode==='navigate'&&path==='')path='index.html';
 const isPage=req.mode==='navigate'&&pages.includes(path);
 const isModule=versioned.includes(path),isCard=/^data\/(?:reference-2025\/(?:workbook|lessons)|textbook|workbook)\/part-[123]\/[a-z0-9._-]+\.json$/.test(path),isPreview=/^assets\/page-previews\/[a-z0-9_/-]+\.(?:jpe?g|png|webp)$/.test(path);
 if(!isPage&&!isModule&&!isCard&&!isPreview)return;
 const requestedVersion=u.searchParams.get('v');
 const staleRequest=requestedVersion!==null&&requestedVersion!==expectedVersion(path,requestedVersion);
 // An already open older template must never overwrite the new shell's cache.
 const key=isPage?new URL(path,base).href:(isModule||isCard)&&!staleRequest?versionedPath(path,requestedVersion):req.url;
 event.respondWith((async()=>{
  const cache=await caches.open(NAME);
  try{
   const response=await fetch(req,{cache:'no-cache'});
   if(response.ok){try{await cache.put(key,response.clone())}catch{/* Online content still renders if the cache cannot be written. */}}
   return response;
  }catch{
   const saved=await cache.match(key);
   if(saved)return saved;
   // Prior own-section caches only; never serve an unrelated cached home document.
   const ownNames=(await caches.keys()).filter(n=>/^kuboschet-peterson-v\d+$/i.test(n)&&n!==NAME).reverse();
   for(const name of ownNames){
    const old=await caches.open(name),hit=await old.match(key)??(staleRequest?await old.match(req.url):isCard?await old.match(u.origin+u.pathname):null);
    if(hit)return hit;
   }
   return Response.error();
  }
 })());
});
