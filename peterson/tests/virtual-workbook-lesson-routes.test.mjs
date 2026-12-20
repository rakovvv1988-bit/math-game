import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { familyKey } from '../components/core.mjs';
import { virtualWorkbookLeaves } from '../components/virtual-workbook-data.mjs';

const rootUrl=new URL('../',import.meta.url);
const readJson=async rel=>JSON.parse(await readFile(new URL(rel,rootUrl),'utf8'));
const [exactIndex,refs]=await Promise.all([
 readJson('registry/engine-index.json'),readJson('registry/REFERENCE_INDEX_2025.json'),
]);
const p14=exactIndex.books.workbook[2].find(row=>row.id==='peterson-workbook-2-014-1-1');
const p26=exactIndex.books.workbook[2].find(row=>row.id==='peterson-workbook-2-026-1');
const p27=refs.books.workbook[2].find(row=>row.page===27);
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
   const body=Object.hasOwn(data.cards??{},rel)?data.cards[rel]:rel==='registry/engine-index.json'?data.exact:rel==='registry/REFERENCE_INDEX_2025.json'?data.refs:await readJson(rel);
   return {ok:!!body,json:async()=>body};
  }catch{return {ok:false}}
 });
 const find=(match,n=page)=>n.children.flatMap(x=>x instanceof N?(match(x)?[x]:[]).concat(find(match,x)):[]);
 const links=()=>find(x=>x.tag==='a');
 async function mount(view,url,overrides={}){
  data={exact:exactIndex,refs,...overrides};
  page=new N('main');document.body.dataset.view=view;global('location',new URL(url,origin+dir));
  await import('../components/app.mjs?actual-virtual-workbook='+ ++serial);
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


const sheet=(part,page)=>'virtual-workbook.html?'+new URLSearchParams({part,page});
const legacy=id=>'lesson.html?'+new URLSearchParams({id});
const route=(id)=>'lesson.html?'+new URLSearchParams({mode:'2026',id,from:'virtual-workbook'});
const getBack=b=>b.links().find(x=>/^← К |^Вернуться к выбору/.test(x.textContent));

test('all visible full and partial 2026 cards open and return through the actual lesson entry',async()=>{
 const b=browser();
 try{
  const leaves=virtualWorkbookLeaves(exactIndex);
  assert.ok(leaves.some(x=>x.part===1&&x.page===6));
  assert.ok(leaves.some(x=>x.part===2&&x.page===14));
  assert.ok(leaves.some(x=>x.part===2&&x.page===26));
  for (const leaf of leaves)for(const row of leaf.rows){
   const url=route(row.id);
   await b.mount('lesson',url);
   assert.equal(getBack(b).attrs.href,sheet(leaf.part,leaf.page),row.id);
   assert.equal(getBack(b).textContent,'← К виртуальной странице',row.id);
   assert.equal(location.pathname+location.search,dir+url);
  }
  assert.equal(b.storage.size,0);
  assert.equal(b.reads.some(path=>path.includes('EXACT_PAGE_CLOSURE')||path.includes('REFERENCE_INDEX')),false);
 }finally{b.close();}
});

test('bad markers, duplicate rows and metadata mismatches cannot grant a virtual return',async()=>{
 const b=browser();
 try{
  const unavailable=async (url,options)=>{
   await b.mount('lesson',url,options);
   assert.equal(getBack(b).attrs.href,'index.html',url);
   assert.equal(b.links().some(x=>x.attrs.href?.includes('virtual-workbook.html')),false);
  };
  for(const trail of ['&from=virtual-workbook','&mode=2026','&id='+p14.id,'&locator=lesson-only',
     '&part=2','&page=14','&return=https%3A%2F%2Foutside.example','&next=%2F','&book=workbook']){
   await unavailable(route(p14.id)+trail);
  }
  for(const path of [route(p14.id).replace('from=virtual-workbook','from=other'),
     route(p14.id).replace('&from=virtual-workbook',''),
     route(p14.id.replace('-014-','-015-')),
     route('peterson-workbook-2-000-1'),
     route('peterson-workbook-2-065-1'),route(p27.id),route('demo-pencils')]) await unavailable(path);
  const variants=[
    index=>index.books.workbook[2].push({...p14}),
    index=>index.books.workbook[2].push({...p14,page:15}),
    index=>{index.books.workbook[2].find(x=>x.id===p14.id).path='data/workbook/part-1/'+p14.id+'.json';},
    index=>{index.books.workbook[2].find(x=>x.id===p14.id).page=15;},
    index=>{index.books.workbook[2]=index.books.workbook[2].filter(x=>x.id!==p14.id);},
  ];
  for (const mutate of variants){
   const exact=structuredClone(exactIndex);mutate(exact);
   await unavailable(route(p14.id),{exact});
  }
  const card=await readJson(p14.path);
  for(const corrupt of [{edition_verified:false},{source_verified:false},{book:'textbook'},{part:1},{page:26},{exercise:'999'},
   {verification_status:'pending_independent_review'},{mode:'reference-2025'},{reference_year:2025,edition_target:2025},
   {edition:{...card.edition,isbn:'978-5-09-128687-8'}},{edition:{...card.edition,year:2025}},{id:p26.id}]){
   await unavailable(route(p14.id),{cards:{[p14.path]:{...card,...corrupt}}});
  }
  await unavailable(route(p14.id),{exact:null});
  await unavailable(route(p14.id),{cards:{[p14.path]:null}});
  await b.mount('lesson',route(p14.id));
  assert.equal(getBack(b).attrs.href,sheet(2,14));
 }finally{b.close();}
});

test('existing exact, reference, demo and journal routes stay unchanged without the strict caller',async()=>{
 const b=browser();
 try{
  for(const url of [legacy(p26.id),legacy(p26.id)+'&from=virtual-workbook']){
   await b.mount('lesson',url);
   assert.equal(getBack(b).attrs.href,'index.html?book=workbook&part=2&page=26');
  }
  const reference='lesson.html?'+new URLSearchParams({mode:'reference-2025',id:p27.id});
  for(const [suffix,back] of [['','index.html?book=workbook&part=2&page=27&year=2025'],
    ['&from=virtual-p27','page27.html'],['&from=virtual-workbook','index.html?book=workbook&part=2&page=27&year=2025']]){
   await b.mount('lesson',reference+suffix);
   assert.equal(getBack(b).attrs.href,back);
  }
  await b.mount('lesson',legacy('demo-pencils'));
  assert.equal(getBack(b).attrs.href,'index.html?');
  assert.equal(b.storage.size,0);
  for(const url of [route(p26.id),legacy(p26.id)]){
   await b.mount('lesson',url);
   const form=b.find(n=>n.tag==='form')[0],fields=b.find(n=>n.tag==='input',form);
   assert.equal(fields.length,2);
   fields[0].value='62';fields[1].value='4';
   form.handlers.submit({preventDefault(){}});
   assert.match(form.textContent,/Верно!/);
  }
  assert.deepEqual([...b.storage.keys()],[familyKey({getItem:()=>null},p26.id)]);
 }finally{b.close();}
});
