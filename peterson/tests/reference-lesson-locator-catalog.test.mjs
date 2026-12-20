
import test from 'node:test';
import assert from 'node:assert/strict';
import {lessonReferenceId,lessonReferenceJournalKey,referenceJournalKey,LESSON_ONLY_LOCATOR} from '../components/reference-mode.mjs';
import {familyKey} from '../components/core.mjs';

test('approved lesson-only records have a page-free catalog and journal while empty prototype stays hidden',async()=>{
 class NodeFixture {
  constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.handlers={};this.dataset={};}
  append(...c){this.children.push(...c)} replaceChildren(...c){this.children=c} setAttribute(k,v){this.attrs[k]=v;if(k==='value')this.value=v}
  addEventListener(k,f){this.handlers[k]=f} removeAttribute(k){delete this.attrs[k]} hasAttribute(k){return Object.hasOwn(this.attrs,k)}
  checkValidity(){return true} focus(){}
  set textContent(x){this.children=[String(x)]}
  get textContent(){return this.children.map(x=>typeof x==='string'?x:x.textContent).join(' ')}
 }
 globalThis.Node=NodeFixture;globalThis.window={addEventListener(){}};
 Object.defineProperty(globalThis,'navigator',{value:{},configurable:true});
 let root,count=0;
 globalThis.document={body:{dataset:{}},getElementById:()=>root,createElement:n=>new NodeFixture(n),addEventListener(){}};
 const mem=new Map();
 globalThis.localStorage={getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v)};
 globalThis.history={replaceState(_a,_b,rel){globalThis.location=new URL(rel,location.href);}};
 const make=lesson=>{
  const id=lessonReferenceId(3,lesson,'1'),path='data/reference-2025/lessons/part-3/'+id+'.json';
  const base={id,path,page:null,lesson,exercise:'1',locator_mode:LESSON_ONLY_LOCATOR,reference_status:'independently_verified',topic:'Синтетическая карточка '+lesson};
  return {entry:base,card:{...base,book:'workbook',part:3,mode:'reference-2025',edition_target:2025,reference_year:2025,edition_verified:false,source_verified:true,source_url:'https://gdz.ru/class-3/matematika/peterson-rabochay-tetrad-uchus-uchitsya/3-1-prt-'+lesson+'/',hints:['а','б','в'],steps:['посчитай'],answer:4}};
 };
 const examples=[make(7),make(8)],requests=[];
 const empty={version:1,kind:'reference-2025-by-lesson',books:{workbook:{}}};
 let ready=false;
 globalThis.fetch=async p=>{
  const u=new URL(p);assert.equal(u.origin,'https://example.test');
  const rel=u.pathname.replace('/math-game/peterson/','');requests.push(rel);
  const met=examples.find(x=>x.entry.path===rel);
  const payload=rel==='registry/REFERENCE_LESSON_INDEX_2025.json'?ready?{...empty,books:{workbook:{3:examples.map(x=>x.entry)}}}:empty:
   met?met.card:rel==='registry/engine-index.json'?{books:{workbook:{}}}:null;
  return {ok:true,json:async()=>payload};
 };
 const find=(match,n=root)=>n.children.flatMap(x=>x instanceof NodeFixture?(match(x)?[x]:[]).concat(find(match,x)):[]);
 const query=(tag,t)=>find(x=>x.tag===tag&&x.textContent===t)[0];
 const tick=()=>new Promise(r=>setTimeout(r,5));
 const wait=async f=>{for(let i=0;i<60;i++){if(f())return;await tick()}assert.fail('Catalog state did not update')};
 async function mount(view,url){
  root=new NodeFixture('main');document.body.dataset.view=view;globalThis.location=new URL(url,'https://example.test/math-game/peterson/');
  await import('../components/app.mjs?lesson-locator-fixture='+ ++count);
  await tick();
 }
 await mount('index','index.html?view=reference-lessons&part=3&lesson=7');
 assert.doesNotMatch(root.textContent,/По номеру урока \(страница не подтверждена\)/);assert.equal(location.searchParams.get('view'),null);
 ready=true;await mount('index','index.html?book=workbook&part=3&page=5');
 assert.equal(query('a','Открыть список по урокам'),undefined);
 query('button','Для сверки').handlers.click();
 assert.equal(location.searchParams.get('year'),'2025');
 const jump=query('a','Открыть список по урокам');
 assert.equal(jump?.attrs.href,'index.html?view=reference-lessons&part=3');
 const tile=find(x=>x.tag==='button'&&x.attrs['aria-label']?.startsWith('Страница 5;'))[0];
 assert.match(tile?.textContent,/—/);assert.doesNotMatch(tile?.textContent,/✓|Р/);
 const n=requests.length;
 await mount('index',jump.attrs.href);
 assert.deepEqual(requests.slice(n),['registry/REFERENCE_LESSON_INDEX_2025.json']);
 assert.equal(location.searchParams.get('lesson'),'7');assert.equal(location.searchParams.get('page'),null);
 assert.match(root.textContent,/Урок 7 · печатная страница не подтверждена/);
 assert.equal(query('a','‹ К выбору по страницам').attrs.href,'index.html?book=workbook&part=3&year=2025');
 assert.equal(find(x=>x.className==='panel coverage-panel').length,0);
 assert.equal(find(x=>x.tag==='input').length,0);
 const lessonSelect=find(x=>x.tag==='select'&&x.attrs.name==='Урок')[0];
 lessonSelect.value='8';lessonSelect.handlers.change();
 assert.equal(location.searchParams.get('lesson'),'8');assert.equal(location.searchParams.get('page'),null);
 const link=find(x=>x.tag==='a'&&x.attrs.href?.includes(examples[1].entry.id))[0];
 assert.equal(link.attrs.href,'lesson.html?mode=reference-2025&locator=lesson-only&id='+examples[1].entry.id);
 await mount('lesson',link.attrs.href);
 await wait(()=>!!find(x=>x.tag==='form')[0]);
 assert.match(root.textContent,/Урок 8 · печатная страница не подтверждена/);
 assert.doesNotMatch(root.textContent,/Ориентир: стр\.|Страница null|Фото страницы/);
 assert.equal(query('a','← К выбору').attrs.href,'index.html?view=reference-lessons&part=3&lesson=8');
 const form=find(x=>x.tag==='form')[0];find(x=>x.tag==='input',form)[0].value='4';
 form.handlers.submit({preventDefault(){}});assert.match(root.textContent,/Верно!/);
 assert.equal(mem.has(lessonReferenceJournalKey(localStorage)),true);
 assert.equal(mem.has(familyKey(localStorage,null)),false);assert.equal(mem.has(referenceJournalKey(localStorage)),false);
 await mount('progress','progress.html?mode=reference-2025&locator=lesson-only');
 assert.match(root.textContent,/урок 8 · печатная страница не подтверждена/);assert.doesNotMatch(root.textContent,/стр\. null/);
 await mount('progress','progress.html?mode=reference-2025');assert.doesNotMatch(root.textContent,/Синтетическая карточка 8/);
 for(const wrong of ['lesson.html?id='+examples[1].entry.id,'lesson.html?mode=reference-2025&id='+examples[1].entry.id,link.attrs.href+'&page=33']){
  await mount('lesson',wrong);assert.match(root.textContent,/Карточка недоступна/);
 }
});
