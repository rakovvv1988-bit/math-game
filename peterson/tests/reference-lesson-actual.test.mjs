
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {lessonReferenceCards,validLessonReferenceCard,lessonReferenceJournalKey,referenceJournalKey} from '../components/reference-mode.mjs';
import {familyKey} from '../components/core.mjs';
const read=async p=>JSON.parse(await readFile(new URL('../'+p,import.meta.url),'utf8'));

test('actual approved lessons 7 and 8 resolve page-free in the actual app',async()=>{
 const manifest=await read('registry/REFERENCE_LESSON_INDEX_2025.json'),rows=lessonReferenceCards(manifest);
 const counts=lesson=>rows.filter(r=>r.part===3&&r.lesson===lesson).length;
 assert.deepEqual([counts(7),counts(8),rows.length],[7,11,18]);
 const assets=Object.fromEntries(await Promise.all(rows.map(async e=>[e.path,await read(e.path)])));
 for(const row of rows){assert.ok(validLessonReferenceCard(assets[row.path],row),row.id);assert.equal(row.page,null);}
 class N{
  constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.handlers={};this.dataset={};}
  append(...c){this.children.push(...c)} replaceChildren(...c){this.children=c} setAttribute(k,v){this.attrs[k]=v;if(k==='value')this.value=v}
  addEventListener(k,f){this.handlers[k]=f} removeAttribute(k){delete this.attrs[k]} hasAttribute(k){return Object.hasOwn(this.attrs,k)}
  checkValidity(){return true} focus(){}
  set textContent(x){this.children=[String(x)]}
  get textContent(){return this.children.map(x=>typeof x==='string'?x:x.textContent).join(' ')}
 }
 let root,count=0;
 globalThis.Node=N;globalThis.window={addEventListener(){}};
 globalThis.document={body:{dataset:{}},getElementById:()=>root,createElement:n=>new N(n),addEventListener(){}};
 Object.defineProperty(globalThis,'navigator',{value:{},configurable:true});
 const storage=new Map();
 globalThis.localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)};
 globalThis.history={replaceState(_a,_b,rel){globalThis.location=new URL(rel,location.href);}};
 const requests=[];
 globalThis.fetch=async p=>{
  const u=new URL(p);assert.equal(u.origin,'https://example.test');
  const rel=u.pathname.replace('/math-game/peterson/','');requests.push(rel);
  const payload=rel==='registry/REFERENCE_LESSON_INDEX_2025.json'?manifest:assets[rel];
  return {ok:payload!=null,json:async()=>payload};
 };
 const find=(match,n=root)=>n.children.flatMap(x=>x instanceof N?(match(x)?[x]:[]).concat(find(match,x)):[]);
 async function mount(view,url){
  root=new N('main');document.body.dataset.view=view;globalThis.location=new URL(url,'https://example.test/math-game/peterson/');
  await import('../components/app.mjs?actual-lesson-only-fixture='+ ++count);
  await new Promise(r=>setTimeout(r,5));
 }
 await mount('index','index.html?view=reference-lessons&part=3&lesson=7');
 assert.deepEqual(requests,['registry/REFERENCE_LESSON_INDEX_2025.json']);
 assert.equal(location.searchParams.get('page'),null);
 const lessonLinks=()=>find(x=>x.tag==='a'&&x.attrs.href?.includes('locator=lesson-only'));
 assert.equal(lessonLinks().length,7);
 const last7='lesson.html?mode=reference-2025&locator=lesson-only&id=peterson-ref2025-workbook-3-l07-1';
 assert.ok(lessonLinks().some(x=>x.attrs.href===last7));
 const select=find(x=>x.tag==='select'&&x.attrs.name==='Урок')[0];
 select.value='8';select.handlers.change();
 assert.equal(lessonLinks().length,11);assert.equal(location.searchParams.get('page'),null);
 const first8='lesson.html?mode=reference-2025&locator=lesson-only&id=peterson-ref2025-workbook-3-l08-1-a';
 assert.ok(lessonLinks().some(x=>x.attrs.href===first8));
 for(const [lesson,url,answer] of [[7,last7,'таблица'],[8,first8,'290']]){
  await mount('lesson',url);
  assert.match(root.textContent,new RegExp('Урок '+lesson+' · печатная страница не подтверждена'));
  assert.doesNotMatch(root.textContent,/Ориентир: стр\.|Страница null|Фото страницы/);
  const form=find(x=>x.tag==='form')[0];const field=find(x=>x.tag==='input',form)[0];
  field.value=answer;form.handlers.submit({preventDefault(){}});assert.match(root.textContent,/Верно!/);
 }
 assert.equal(storage.has(referenceJournalKey(localStorage)),false);assert.equal(storage.has(familyKey(localStorage,null)),false);
 const journal=JSON.parse(storage.get(lessonReferenceJournalKey(localStorage)));
 assert.equal(journal.length,2);assert.ok(journal.every(x=>x.page===null&&[7,8].includes(x.lesson)));
 await mount('progress','progress.html?mode=reference-2025&locator=lesson-only');
 assert.match(root.textContent,/урок 7 · печатная страница не подтверждена/);
 assert.match(root.textContent,/урок 8 · печатная страница не подтверждена/);
 for(const wrong of [last7.replace('&locator=lesson-only',''),first8+'&page=33']){
  await mount('lesson',wrong);assert.match(root.textContent,/Карточка недоступна/);
 }
});
