import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const read=async p=>JSON.parse(await readFile(new URL('../'+p,import.meta.url),'utf8'));

test('actual reference route shows authored clock hands without revealing the digital solution in Solve',async()=>{
 const manifest=await read('registry/REFERENCE_INDEX_2025.json');
 const ids=['peterson-ref2025-workbook-2-043-1-2a','peterson-ref2025-workbook-2-044-2-2a'];
 class N{
  constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.handlers={};this.dataset={};}
  append(...c){this.children.push(...c)} replaceChildren(...c){this.children=c} setAttribute(k,v){this.attrs[k]=v;if(k==='value')this.value=v}
  addEventListener(k,f){this.handlers[k]=f} removeAttribute(k){delete this.attrs[k]} hasAttribute(k){return Object.hasOwn(this.attrs,k)}
  checkValidity(){return true} focus(){}
  set textContent(x){this.children=[String(x)]}
  get textContent(){return this.children.map(x=>typeof x==='string'?x:x?.textContent??'').join(' ')}
 }
 let root,count=0;
 globalThis.Node=N;globalThis.window={addEventListener(){}};
 globalThis.document={body:{dataset:{view:'lesson'}},getElementById:()=>root,createElement:n=>new N(n),createElementNS:(_ns,n)=>new N(n),addEventListener(){}};
 Object.defineProperty(globalThis,'navigator',{value:{},configurable:true});
 const storage=new Map();
 globalThis.localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)};
 const rows=manifest.books.workbook['2'].filter(c=>ids.includes(c.id));
 assert.equal(rows.length,2);
 const assets=Object.fromEntries(await Promise.all(rows.map(async c=>[c.path,await read(c.path)])));
 globalThis.fetch=async p=>{
  const u=new URL(p);assert.equal(u.origin,'https://example.test');
  const rel=u.pathname.replace('/math-game/peterson/','');
  const payload=rel==='registry/REFERENCE_INDEX_2025.json'?manifest:assets[rel];
  return {ok:payload!=null,json:async()=>payload};
 };
 const find=(match,n=root)=>n.children.flatMap(x=>x instanceof N?(match(x)?[x]:[]).concat(find(match,x)):[]);
 for(const row of rows){
  root=new N('main');
  globalThis.location=new URL('lesson.html?mode=reference-2025&id='+row.id,'https://example.test/math-game/peterson/');
  await import('../components/app.mjs?actual-clock-fixture='+ ++count);
  await new Promise(r=>setTimeout(r,5));
  const card=assets[row.path];
  assert.equal(find(n=>n.tag==='svg').length,3);
  assert.equal(find(n=>n.tag==='line'&&n.attrs['data-hand']).length,6);
  for(const time of card.answer)assert.ok(!root.textContent.includes(time),'Solve must not reveal '+time);
  const fields=find(n=>n.tag==='input'); assert.equal(fields.length,card.answer.length);
  for(const [i,t] of card.answer.entries())fields[i].value=t;
  find(n=>n.tag==='form')[0].handlers.submit({preventDefault(){}});
  assert.match(root.textContent,/Верно!/);
  find(n=>n.tag==='button'&&n.textContent==='Объясни решение')[0].handlers.click();
  assert.ok(root.textContent.includes(card.answer[0]));
  find(n=>n.tag==='button'&&n.textContent==='Показать в тетради')[0].handlers.click();
  for(const time of card.answer)assert.ok(root.textContent.includes(time));
 }
});
