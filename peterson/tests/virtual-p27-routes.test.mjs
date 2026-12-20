import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const rootUrl=new URL('../',import.meta.url);
const readJson=async rel=>JSON.parse(await readFile(new URL(rel,rootUrl),'utf8'));
const [exactIndex,refs,lessonRefs]=await Promise.all([
 readJson('registry/engine-index.json'),readJson('registry/REFERENCE_INDEX_2025.json'),readJson('registry/REFERENCE_LESSON_INDEX_2025.json'),
]);
const six=refs.books.workbook[2].filter(row=>row.page===27);
const byLesson=lessonRefs.books.workbook[3][0];
const p26=exactIndex.books.workbook[2].find(row=>row.id==='peterson-workbook-2-026-1');
const p28=refs.books.workbook[2].find(row=>row.page===28);
const origin='https://virtual-workbook.test';
const dir='/math-game/peterson/';
let serial=0;

function browser(){
 class N{
  constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.handlers={};this.dataset={};}
  append(...v){this.children.push(...v)}
  replaceChildren(...v){this.children=v}
  setAttribute(k,v){this.attrs[k]=v;if(k==='value')this.value=v}
  addEventListener(k,f){this.handlers[k]=f}
  removeAttribute(k){delete this.attrs[k]}
  hasAttribute(k){return Object.hasOwn(this.attrs,k)}
  setCustomValidity(){}
  set textContent(x){this.children=[String(x)]}
  get textContent(){return this.children.map(x=>typeof x==='string'?x:x.textContent).join(' ')}
 }
 const original={};
 const global=(k,v)=>{
  if(!Object.hasOwn(original,k))original[k]=Object.getOwnPropertyDescriptor(globalThis,k);
  Object.defineProperty(globalThis,k,{value:v,configurable:true,writable:true});
 };
 const storage=new Map(),reads=[];
 let page, data={ exact:exactIndex, refs };
 global('Node',N);
 global('window',{addEventListener(){}});
 global('document',{body:{dataset:{}},getElementById:()=>page,createElement:n=>new N(n),addEventListener(){}});
 global('navigator',{});
 global('localStorage',{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)});
 global('history',{replaceState(_a,_b,rel){global('location',new URL(rel,location.href));}});
 global('fetch',async target=>{
  const u=new URL(target);
  assert.equal(u.origin,origin);assert.ok(u.pathname.startsWith(dir));
  const rel=u.pathname.slice(dir.length);reads.push(rel);
  try{
   const body=rel==='registry/engine-index.json'?data.exact:rel==='registry/REFERENCE_INDEX_2025.json'?data.refs:await readJson(rel);
   return {ok:!!body,json:async()=>body};
  }catch{return {ok:false}}
 });
 const find=(match,n=page)=>n.children.flatMap(x=>x instanceof N?(match(x)?[x]:[]).concat(find(match,x)):[]);
 const links=()=>find(x=>x.tag==='a');
 async function mount(view,url,overrides={}){
  data={exact:exactIndex,refs,...overrides};
  page=new N('main');document.body.dataset.view=view;global('location',new URL(url,origin+dir));
  await import('../components/app.mjs?actual-p27-virtual='+ ++serial);
  for(let i=0;i<80;i++){
   if(view==='index'?find(x=>x.attrs.id==='peterson-selected-exercises'&&x.textContent.includes('страница')).length:
    links().some(x=>/^← К |^Вернуться к выбору/.test(x.textContent)))return page;
   await new Promise(resolve=>setTimeout(resolve,5));
  }
  assert.fail('User entry did not settle: '+url);
 }
 function close(){
  for(const [k,d] of Object.entries(original))if(d)Object.defineProperty(globalThis,k,d);else delete globalThis[k];
 }
 return { mount,links,find,storage,reads,close };
}

const day=(year,book='workbook',part=2,page=27)=>'index.html?'+new URLSearchParams({book,part,page,year});
const lesson=(id)=>'lesson.html?'+new URLSearchParams({mode:'reference-2025',id});
const marker='&from=virtual-p27';

test('workbook catalog preserves the additional p27 fallback without replacing the combined canonical sheet',async()=>{
 const b=browser();const virtual=()=>b.links().find(x=>x.attrs.href==='page27.html');
 try{
  assert.equal(six.length,6);
  await b.mount('index',day(2025));
  assert.equal(virtual().textContent,'Дополнительный лист занятия');
  for(const row of six)assert.ok(b.links().some(x=>x.attrs.href===lesson(row.id)),row.id);
  assert.equal(b.links().some(x=>x.attrs.href?.includes(marker)),false);
  await b.mount('index',day(2026));
  assert.equal(virtual(),undefined);
  assert.ok(b.links().some(x=>x.attrs.href==='virtual-workbook.html?part=2&page=27'&&x.textContent.includes('2025/26')));
  const noExact=structuredClone(exactIndex);
  noExact.books.workbook[2]=noExact.books.workbook[2].filter(x=>x.page!==27);
  await b.mount('index',day(2026),{exact:noExact});
  assert.match(virtual().textContent,/Дополнительный лист занятия/);
  assert.equal(b.links().some(x=>x.attrs.href?.includes('lesson.html?mode=reference-2025')),false);
  for(const path of [day(2025,'textbook'),day(2025,'workbook',1),day(2025,'workbook',3),day(2025,'workbook',2,26),day(2025,'workbook',2,28)]){
   await b.mount('index',path);
   assert.equal(virtual(),undefined,path);
  }
  const stale=structuredClone(refs);
  stale.books.workbook[2]=stale.books.workbook[2].filter(x=>x.id!==six[0].id);
  await b.mount('index',day(2025),{refs:stale});
  assert.equal(virtual(),undefined);
  await b.mount('index',day(2026),{refs:null});
  assert.equal(virtual(),undefined);
  const updated=structuredClone(exactIndex);
  updated.books.workbook[2].push({id:'peterson-workbook-2-027-synthetic',page:27,path:'data/workbook/part-2/peterson-workbook-2-027-synthetic.json',exercise:'Тест'});
  await b.mount('index',day(2026),{exact:updated});
  assert.equal(virtual(),undefined);
  assert.ok(b.links().some(x=>x.attrs.href==='lesson.html?id=peterson-workbook-2-027-synthetic'));
 }finally{b.close();}
});

test('each approved p27 ref preserves its default URL, checks the marker exactly, and never rewrites journals',async()=>{
 const b=browser(), exit=()=>b.links().find(x=>/^← К |^Вернуться к выбору/.test(x.textContent));
 const left='index.html?book=workbook&part=2&page=27&year=2025';
 try{
  for(const row of six){
   const url=lesson(row.id)+marker;
   await b.mount('lesson',url);
   assert.equal(exit().attrs.href,'page27.html',row.id);
   assert.equal(exit().textContent,'← К виртуальной странице');
   assert.equal(location.pathname+location.search,dir+url);
   await b.mount('lesson',lesson(row.id));
   assert.equal(exit().attrs.href,left,row.id);
  }
  for(const extra of ['&from=other',marker+marker,marker+'&from=other',marker+'&id='+six[0].id,marker+'&mode=reference-2025',marker+'&page=27',marker+'&book=workbook',marker+'&part=2',marker+'&lesson=14']){
   await b.mount('lesson',lesson(six[0].id)+extra);
   assert.equal(exit().attrs.href,left,extra);
  }
  await b.mount('lesson',lesson(six[0].id)+marker+'&locator=');
  assert.equal(exit().attrs.href,'index.html');
  await b.mount('lesson','lesson.html?id='+six[0].id+marker);
  assert.equal(exit().attrs.href,'index.html');
  await b.mount('lesson','lesson.html?mode=wrong&id='+six[0].id+marker);
  assert.equal(exit().attrs.href,'index.html');
  await b.mount('lesson',lesson(p28.id)+marker);
  assert.equal(exit().attrs.href,'index.html?book=workbook&part=2&page=28&year=2025');
  await b.mount('lesson','lesson.html?id='+p26.id+marker);
  assert.equal(exit().attrs.href,'index.html?book=workbook&part=2&page=26');
  await b.mount('lesson',lesson(byLesson.id)+'&locator=lesson-only'+marker);
  assert.match(exit().attrs.href,/view=reference-lessons/);
  await b.mount('lesson',lesson(six[0].id)+marker+'&return=https%3A%2F%2Fexternal.test');
  assert.equal(exit().attrs.href,'page27.html');
  assert.equal(b.storage.size,0);
  const card=await readJson(six[0].path);
  const task=b.find(x=>x.tag==='form')[0];
  const digit=b.find(x=>x.tag==='input',task)[0];
  digit.value=String(card.answer);
  task.handlers.submit({preventDefault(){}});
  assert.match(task.textContent,/Верно!/);
  const saved=[...b.storage.keys()];
  assert.equal(saved.length,1);
  assert.match(saved[0],/:reference-2025$/);
  await b.mount('lesson',lesson(six[0].id));
  const normal=b.find(x=>x.tag==='form')[0];
  b.find(x=>x.tag==='input',normal)[0].value=String(card.answer);
  normal.handlers.submit({preventDefault(){}});
  assert.deepEqual([...b.storage.keys()],saved);
  assert.ok(b.reads.includes(six[0].path));
 }finally{b.close();}
});
