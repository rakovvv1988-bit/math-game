import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';

const read=name=>readFileSync(new URL('../../'+name,import.meta.url),'utf8');
const root='https://example.test/math-game/';
const section=new URL('peterson/',root).href;
const names=['trainer.html','peterson/index.html','peterson/lesson.html','peterson/progress.html','peterson/columns.html'];
const courseStyle=read('peterson/components/kubo-shell.css');
function mockWorkers(){
 const stores=new Map();let online=true,positions=[];
 const response=url=>{
  const path=new URL(url).pathname;
  const body=path==='/math-game/'||path==='/math-game/index.html'?'PORTAL':path==='/math-game/trainer.html'?'TRAINER':
   path==='/math-game/books.html'?'BOOKS':
   path.includes('kubo-shell.css')?'SHELL CSS':path.includes('kubo-nav.js')?'SHELL NAV':
   path.startsWith('/math-game/peterson/')?'PETERSON '+path.split('/').at(-1):'OTHER';
  return new Response(body);
 };
 const caches={
  async open(name){
   if(!stores.has(name))stores.set(name,new Map());
   const store=stores.get(name),key=u=>typeof u==='string'?new URL(u,root).href:u.url;
   return {
    addAll:async requests=>{for(const r of requests)store.set(key(r),response(key(r)));},
    add:async r=>{store.set(key(r),response(key(r)));},
    put:async(k,v)=>{store.set(key(k),v.clone());},
    match:async k=>store.get(key(k))?.clone(),
   };
  },
  async keys(){return [...stores.keys()];}
 };
 function worker(file,scope){
  const events={},self={location:{href:new URL('sw.js',scope).href},registration:{scope},clients:{claim:async()=>{}},skipWaiting:async()=>{},addEventListener:(k,fn)=>{events[k]=fn}};
  vm.runInNewContext(read(file),{URL,Request,Response,caches,self,fetch:async r=>{if(!online)throw Error('offline');positions.push(r.url);return response(r.url);}});
  const handlers={install:self.oninstall??events.install,fetch:self.onfetch??events.fetch};
  return {
   install:async()=>{let p;handlers.install({waitUntil:value=>{p=value;}});await p;},
   get:async(path,mode='navigate')=>{
    let p;handlers.fetch({request:{url:new URL(path,root).href,method:'GET',mode},respondWith:promise=>{p=promise;}});
    if(!p)return null;
    return (await p).text();
   }
  };
 }
 return {root:worker('sw.js',root),child:worker('peterson/sw.js',section),setOnline:state=>{online=state;},seen:()=>positions};
}
const token=/kubo-shell\.css\?v=([\w-]+)/.exec(read('trainer.html'))[1];
test('original trainer and all current academic templates share five portal links',()=>{
 for(const page of names){
  const html=read(page);
  assert.match(html,/class="kb-primary portal-global-bar" aria-label="Разделы учебного портала"/);
  assert.match(html,/data-portal-section="trainer" href="(?:\.\.\/)?trainer\.html"/);
  assert.match(html,/data-portal-section="textbook" href="(?:\.\.\/)?materials\.html\?book=textbook"/);
  assert.match(html,/data-portal-section="workbook" href="(?:\.\.\/)?materials\.html\?book=workbook"/);
  assert.match(html,/class="kb-skip" href="#app"/);
  assert.match(html,/id="app" tabindex="-1"/);
  assert.ok(html.includes('kubo-shell.css?v='+token));
 }
 assert.match(read('trainer.html'),/id="journal" onclick="historyView\(\)"/);
 assert.match(read('trainer.html'),/id="sound" onclick="sound\(\)"/);
 assert.match(read('trainer.html'),/<canvas width=/);
 assert.match(courseStyle,/min-height:44px/);
});
test('cold cache serves different trainer and books documents and both assets',async()=>{
 const w=mockWorkers();
 await w.root.install();await w.child.install();w.setOnline(false);
 assert.equal(await w.root.get('books.html?author=peterson&page=25'),'BOOKS');
 assert.equal(await w.root.get(root),'PORTAL');
 assert.equal(await w.root.get('trainer.html'),'TRAINER');
 assert.equal(await w.root.get('index.html?x=1'),'PORTAL');
 assert.equal(await w.root.get('peterson/index.html?book=workbook'),null);
 assert.equal(await w.child.get('peterson/voices.html'),'PETERSON voices.html');
 assert.equal(await w.child.get(root),null);
 for(const worker of [w.root,w.child]){
  assert.equal(await worker.get('peterson/components/kubo-shell.css?v='+token,'cors'),'SHELL CSS');
  assert.equal(await worker.get('peterson/components/kubo-nav.js?v='+token,'cors'),'SHELL NAV');
 }
});
test('online books visit cannot replace the offline arithmetic game, or get replaced by it',async()=>{
 const w=mockWorkers();await w.root.install();
 assert.equal(await w.root.get('books.html?type=workbook'),'BOOKS');
 assert.equal(await w.root.get('index.html'),'PORTAL');
 assert.equal(await w.root.get('unrelated.html'),null);
 w.setOnline(false);
 assert.equal(await w.root.get(root),'PORTAL');
 assert.equal(await w.root.get('trainer.html'),'TRAINER');
 assert.equal(await w.root.get('index.html?from=study'),'PORTAL');
 assert.equal(await w.root.get('books.html?part=3'),'BOOKS');
});

test('a late close callback cannot clear the destination of a re-opened dialog',()=>{
 const js=read('trainer.html').split('let nextStudyPage=null')[1].split('function numberParts')[0];
 let closeCallback;
 const dialog={open:true,showModal(){this.open=true;},addEventListener(name,fn){assert.equal(name,'close');closeCallback=fn;}};
 const context=vm.createContext({document:{getElementById:()=>dialog},$:()=>dialog,silence(){},run:{},introducing:false});
 vm.runInContext('let nextStudyPage=null'+js,context);
 vm.runInContext("leave('/math-game/peterson/index.html?book=workbook')",context);
 closeCallback();
 assert.equal(vm.runInContext('nextStudyPage',context),'/math-game/peterson/index.html?book=workbook');
 dialog.open=false;closeCallback();
 assert.equal(vm.runInContext('nextStudyPage',context),null);
});
test('unlisted voice and legacy pages are not linked by any public screen or runtime fallback',()=>{
 const htmlPages=[...names,'school.html','peterson/columns.html','peterson/studies/legacy-rectangle-count.html'];
 for(const page of htmlPages){
  assert.doesNotMatch(read(page),/<a\b[^>]*\bhref\s*=\s*["']?[^"'<>\s]*\b(?:books|voices)\.html\b/i,page);
 }
 const app=read('peterson/components/app.mjs');
 assert.doesNotMatch(app,/\b(?:books|voices)\.html\b/i);
 assert.match(app,/A\('index\.html','К выбору заданий','button'\)/);
 assert.doesNotMatch(app,/ГДЗ/i);
 assert.match(read('books.html'),/name="robots" content="noindex"/);
 assert.match(read('peterson/voices.html'),/name="robots" content="noindex(?:,|")/);
 assert.match(read('trainer.html'),/btn\('Карта 10 × 10','progressMap\(\)'\)/);
});
