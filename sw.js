const root=new URL('./',self.location.href).href,version='cube-math-studio14-nav1-grid1-p6-col1-p111-col2-p95-col3-p79',shellVersion='20261222-tb6';
const scope=new URL(root),section=new URL('peterson/',root),bookPage=new URL('books.html',root).href,schoolPage=new URL('school.html',root).href,trainerPage=new URL('trainer.html',root).href,materialsPage=new URL('materials.html',root).href,textbookPage=new URL('textbook-peterson.html',root).href,settingsPage=new URL('settings.html',root).href;
const shellPaths=new Set(['peterson/components/kubo-shell.css','peterson/components/kubo-nav.js','peterson/components/kubo-theme.js','peterson/components/kubo-themes.css','peterson/components/kubo-ambient.js','peterson/components/kubo-ambient-ui.js','peterson/components/kubo-ambient-ui.css','peterson/components/school.css','peterson/components/school.mjs']);
const rootAssets=['voice.js','mentor.css','coach.js','numbers.js','learn.js','tutor.js'];
const portalAssets=['portal.css','portal-entry.mjs','portal-materials.mjs','peterson/components/portal-session.mjs'].map(p=>new URL(p+'?v=20261221-p1',root).href);
portalAssets.push(new URL('textbook-peterson-readiness.mjs?v=20261221-ready1',root).href,new URL('assets/portal-study-hero.webp',root).href,new URL('portal.css?v=20261221-design1',root).href,new URL('portal.css?v=20261221-skin1',root).href,new URL('portal.css?v=20261221-paper1',root).href,new URL('portal-paper.js?v=20261221-paper1',root).href,new URL('portal-skin.js?v=20261221-skin1',root).href,new URL('school-dashboard.css?v=20261221-skin1',root).href,new URL('portal-materials.mjs?v=20261221-ed1',root).href,new URL('textbook-peterson.mjs?v=20261222-part3-p79',root).href,new URL('textbook-peterson-8.mjs?v=20261222-p8a',root).href,new URL('textbook-peterson-7.mjs?v=20261222-p7',root).href,new URL('textbook-peterson-6.mjs?v=20261222-p6',root).href,new URL('textbook-peterson-82.mjs?v=20261222-p82a',root).href,new URL('textbook-column-notes.mjs?v=20261222-notes1',root).href,new URL('textbook-peterson-22.mjs?v=20261221-22j',root).href,new URL('textbook-peterson-22-extra.mjs?v=20261221-22k',root).href,new URL('textbook-peterson-lessons.mjs?v=20261221-lesson1',root).href);
portalAssets.push(new URL('textbook-peterson-10.mjs?v=20261222-p10',root).href);
for(const page of [11,12,13,14,15,16,17,18,19,20,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111])portalAssets.push(new URL('textbook-peterson-'+page+'.mjs?v=20261222-p'+page,root).href);
for(const page of ['03','04','05','06','07','08','09','10','11','12','13','14','15','16','17','18','19','20','21','22','23','24','25','26','27','28','29','30','31','32','33','34','35','36','37','38','39','40','41','42','43','44','45','46','47','48','49','50','51','52','53','54','55','56','57','58','59','60','61','62','63','64','65','66','67','68','69','70','71','72','73','74','75','76','77','78','79','80','81','82','83','84','85','86','87','88','89','90','91','92','93','94','95'])portalAssets.push(new URL('textbook-peterson-part2-'+page+'.mjs?v=20261222-part2-p'+page+(page==='03'?'a':''),root).href);
for(const page of ['03','04','05','06','07','08','09','10','11','12','13','14','15','16','17','18','19','20','21','22','23','24','25','26','27','28','29','30','31','32','33','34','35','36','37','38','39','40','41','42','43','44','45','46','47','48','49','50','51','52','53','54','55','56','57','58','59','60','61','62','63','64','65','66','67','68','69','70','71','72','73','74','75','76','77','78','79'])portalAssets.push(new URL('textbook-peterson-part3-'+page+'.mjs?v=20261222-part3-p'+page,root).href);
portalAssets.push(new URL('textbook-peterson-21.mjs?v=20261222-p21b',root).href,new URL('textbook-peterson-22-page.mjs?v=20261222-p22',root).href);
portalAssets.push(new URL('textbook-peterson-9.mjs?v=20261222-p9a',root).href);
portalAssets.push(new URL('portal-home-nav.css?v=1',root).href,new URL('portal-materials.mjs?v=20261222-nav1',root).href);
for(const s of ['morning','paper','town','fox'])portalAssets.push(new URL('assets/skins/'+s+'.webp',root).href);
const files=[root,bookPage,schoolPage,trainerPage,materialsPage,textbookPage,settingsPage,...portalAssets,...rootAssets.map(p=>new URL(p,root).href),...[...shellPaths].map(p=>new URL(p+'?v='+shellVersion,root).href)];
const rootAssetURLs=new Set(rootAssets.map(p=>new URL(p,root).href));
self.oninstall=e=>e.waitUntil((async()=>{const cache=await caches.open(version);await cache.addAll(files.map(u=>new Request(u,{cache:'reload'})));await self.skipWaiting()})());
self.onactivate=e=>e.waitUntil(self.clients.claim());
self.onfetch=e=>{
 const req=e.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 const relative=u.pathname.slice(scope.pathname.length);
 const shell=shellPaths.has(relative)||portalAssets.includes(req.url);
 // The inner service worker owns every other academic asset and route.
 if((u.pathname===section.pathname.slice(0,-1)||u.pathname.startsWith(section.pathname))&&!shell)return;
 let key;
 if(shell&&req.mode!=='navigate')key=req.url;
 else if(req.mode==='navigate'&&(relative===''||relative==='index.html'))key=root;
 else if(req.mode==='navigate'&&relative==='books.html')key=bookPage;
 else if(req.mode==='navigate'&&relative==='school.html')key=schoolPage;
 else if(req.mode==='navigate'&&relative==='trainer.html')key=trainerPage;
 else if(req.mode==='navigate'&&relative==='materials.html')key=materialsPage;
 else if(req.mode==='navigate'&&relative==='textbook-peterson.html')key=textbookPage;
 else if(req.mode==='navigate'&&relative==='settings.html')key=settingsPage;
 else if(rootAssetURLs.has(req.url))key=req.url;
 if(!key)return;
 e.respondWith((async()=>{
  const cache=await caches.open(version);
  try{const response=await fetch(req);if(!response.ok)throw Error();try{await cache.put(key,response.clone())}catch{}return response}
  catch{return await cache.match(key)||Response.error()}
 })());
};
