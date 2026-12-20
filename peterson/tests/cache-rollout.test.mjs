import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
const base='https://example.test/math-game/peterson/',root=new URL('../',base).href;
const src=await readFile(new URL('../sw.js',import.meta.url),'utf8'),legacy=await readFile(new URL('../../sw.js',import.meta.url),'utf8');
const read=path=>readFile(new URL('../'+path,import.meta.url),'utf8');
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};
const byName=new Map(),sw=()=>{let handlers={},self={registration:{scope:base},location:new URL(base+'sw.js?v=20261221-p1'),addEventListener:(type,f)=>handlers[type]=f,clients:{claim(){}},skipWaiting(){}},calls=[],opts={offline:false,status:200},failedWrites=false;
const cache=n=>{if(!byName.has(n))byName.set(n,new Map());const m=byName.get(n);return {
 addAll:async all=>{for(let r of all){eq(r.cache,'reload');m.set(r.url,new Response('prefetched '+r.url))}},
 add:async r=>{eq(r.cache,'reload');m.set(r.url,new Response('prefetched '+r.url))},
 match:async k=>m.get(typeof k==='string'?k:k.url)?.clone(),
 put:async(k,v)=>{if(failedWrites)throw Error('quota');m.set(typeof k==='string'?k:k.url,v.clone())},
 };};
const globals={self,URL,Request,Response,caches:{open:async n=>cache(n),keys:async()=>[...byName.keys()]},fetch:async(req,o)=>{calls.push([req.url,o?.cache]);if(opts.offline)throw Error('offline');return new Response('fresh '+req.url,{status:opts.status});}};
runInNewContext(src,globals);
return {handlers,self,calls,opts,cache,globals,failWrites(){failedWrites=true}};
};
async function event(handler,url,mode='navigate',method='GET'){let answer;handler({request:{url,mode,method},respondWith:p=>answer=p});return answer?await answer:null}
for(const name of ['index','lesson','progress']){const body=await read(name+'.html');eq(body.includes('app.mjs?v=20261221-'+(name==='lesson'?'p3':'p1')),true);eq(body.includes('ui.css?v=20261221-p1'),true)}
const app=await read('components/app.mjs');for(const name of ['core','archetypes','page-photo','workbook-coverage','reference-mode','reference-clock-dials'])eq(app.includes(name+'.mjs?v=20261221-p1'),true);
eq(app.includes('sw.js?v=20261221-p1'),true);eq(app.includes('WORKBOOK_COVERAGE_LEDGER.json'),false);eq(app.includes("cache:'no-cache'"),true);
for(const name of ['archetypes','page-photo'])eq((await read('components/'+name+'.mjs')).includes("core.mjs?v=20261221-p1"),true);
const w=sw();let installation;w.handlers.install({waitUntil:x=>installation=x});await installation;eq(byName.has('kuboschet-peterson-v48'),true);
const page=await event(w.handlers.fetch,base+'?part=1&page=6');eq(await page.text(),'fresh '+base+'?part=1&page=6');eq(w.calls.at(-1)[1],'no-cache');
const manifest=base+'registry/engine-index.json?v=20261221-p1';eq(await (await event(w.handlers.fetch,manifest,'cors')).text(),'fresh '+manifest);eq(w.calls.at(-1)[1],'no-cache');
const blob=base+'data/workbook/part-1/sample.json?v=20261221-p1';eq(await (await event(w.handlers.fetch,blob,'cors')).text(),'fresh '+blob);
const lessonOnlyCard=base+'data/reference-2025/lessons/part-3/peterson-ref2025-workbook-3-l07-1.json?v=20261221-p1';eq(await (await event(w.handlers.fetch,lessonOnlyCard,'cors')).text(),'fresh '+lessonOnlyCard);
w.opts.offline=true;
const exactSheetPage=base+'virtual-workbook.html';
eq(await (await event(w.handlers.fetch,exactSheetPage+'?part=2&page=25')).text(),'prefetched '+exactSheetPage);
for(const file of ['components/school-division.mjs','components/school-division-workbook.mjs','components/virtual-workbook-lesson.mjs','components/virtual-workbook-rollout.css','components/virtual-workbook-writing.mjs','components/virtual-p27-paper.mjs','components/virtual-workbook.css','components/virtual-workbook.mjs','components/virtual-workbook-art.mjs','components/virtual-workbook-data.mjs']){
 const asset=base+file+'?v=20261221-p1';
 eq(await (await event(w.handlers.fetch,asset,'cors')).text(),'prefetched '+asset);
}
const worksheetPage=base+'page27.html';
eq(await (await event(w.handlers.fetch,worksheetPage)).text(),'prefetched '+worksheetPage);
for(const file of ['components/virtual-page.css','assets/virtual/p27-bus.webp']){
 const asset=base+file+'?v=20261221-p1';
 eq(await (await event(w.handlers.fetch,asset,'cors')).text(),'prefetched '+asset);
}
for(const file of ['components/kubo-theme.js','components/kubo-themes.css','components/kubo-ambient.js','components/kubo-ambient-ui.js','components/kubo-ambient-ui.css']){
 const asset=base+file+'?v=20261221-p1';
 eq(await (await event(w.handlers.fetch,asset,'cors')).text(),'prefetched '+asset);
}
const columnPage=base+'columns.html';
eq(await (await event(w.handlers.fetch,columnPage+'?op=divide')).text(),'prefetched '+columnPage);
for(const file of ['column-engine.mjs','components/column-practice-widget.mjs','components/column-practice-widget.css','components/column-practice-adapter.mjs','components/column-trainer.mjs','components/column-trainer.css']){
 const asset=base+file+'?v=20261221-'+(/(?:column-engine|column-practice-widget|column-trainer\.mjs)/.test(file)?'p3':'p1');
 eq(await (await event(w.handlers.fetch,asset,'cors')).text(),'prefetched '+asset);
}
const lessonOnlyRegistry=base+'registry/REFERENCE_LESSON_INDEX_2025.json?v=20261221-p1';eq(await (await event(w.handlers.fetch,lessonOnlyRegistry,'cors')).text(),'prefetched '+lessonOnlyRegistry);
eq(await (await event(w.handlers.fetch,lessonOnlyCard,'cors')).text(),'fresh '+lessonOnlyCard);
const closure=base+'registry/EXACT_PAGE_CLOSURE_PUBLIC.json?v=20261221-p1';eq(await (await event(w.handlers.fetch,closure,'cors')).text(),'prefetched '+closure);
eq(await event(w.handlers.fetch,base+'registry/EXACT_PAGE_CLOSURE_EVIDENCE.json?v=20261221-p1','cors'),null);
const holds=base+'registry/WORKBOOK_EXPLICIT_HOLDS.json?v=20261221-p1';eq(await (await event(w.handlers.fetch,holds,'cors')).text(),'prefetched '+holds);
eq(await event(w.handlers.fetch,base+'registry/WORKBOOK_COVERAGE_LEDGER.json?v=20261221-p1','cors'),null);
eq(await (await event(w.handlers.fetch,base+'?part=3&page=30')).text(),'fresh '+base+'?part=1&page=6');
eq(await (await event(w.handlers.fetch,manifest,'cors')).text(),'fresh '+manifest);
eq(await (await event(w.handlers.fetch,blob,'cors')).text(),'fresh '+blob);
const previous=w.cache('kuboschet-peterson-v5');await previous.put(base+'data/workbook/part-2/old.json',new Response('old own'));
eq(await (await event(w.handlers.fetch,base+'data/workbook/part-2/old.json?v=20261221-p1','cors')).text(),'old own');
const modern=base+'components/app.mjs?v=20261221-p1',older=base+'components/app.mjs?v=older';
w.opts.offline=false;eq(await (await event(w.handlers.fetch,older,'cors')).text(),'fresh '+older);w.opts.offline=true;
eq(await (await event(w.handlers.fetch,modern,'cors')).text(),'prefetched '+modern);
eq(await event(w.handlers.fetch,root+'index.html'),null);
eq(await event(w.handlers.fetch,'https://unrelated.test/math-game/peterson/index.html'),null);
eq(await event(w.handlers.fetch,base+'index.html','navigate','POST'),null);
w.opts.offline=false;w.failWrites();const r=await event(w.handlers.fetch,base+'lesson.html');eq(r.ok,true);
w.opts.status=404;eq((await event(w.handlers.fetch,blob,'cors')).status,404);
const oldSelf={location:{href:root+'sw.js'},skipWaiting(){},clients:{claim(){}}};
let cacheRead=0,net=0;
runInNewContext(legacy,{self:oldSelf,URL,Request,Response,caches:{open:async name=>{eq(name,'cube-math-studio7');return {put(){},match(){cacheRead++;return new Response('home offline')}}}},fetch:async()=>{net++;throw Error('offline')}});
eq(await event(oldSelf.onfetch,base+'?book=workbook'),null);eq(await event(oldSelf.onfetch,base.slice(0,-1)),null);eq(cacheRead,0);eq(net,0);
eq(await (await event(oldSelf.onfetch,root+'index.html')).text(),'home offline');
eq(await (await event(oldSelf.onfetch,root+'books.html')).text(),'home offline');
eq(await (await event(oldSelf.onfetch,root+'school.html?src=index')).text(),'home offline');
for(const asset of ['peterson/components/school.css','peterson/components/school.mjs']){
 eq(await (await event(oldSelf.onfetch,root+asset+'?v=20261221-p1','cors')).text(),'home offline');
}
eq(cacheRead,5);eq(net,5);
console.log(n+' проверок доставки и кеширования прошли');
