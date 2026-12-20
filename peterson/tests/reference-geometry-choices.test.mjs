import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {renderReferenceGeometry} from '../components/reference-geometry-choices.mjs';
import {answerShape,gradeFields} from '../components/archetypes.mjs';
import {validReferenceCard,referenceCards} from '../components/reference-mode.mjs';
const cards=['004-9','031-1','045-4-star'].map(s=>JSON.parse(readFileSync(new URL('../data/reference-2025/workbook/part-2/peterson-ref2025-workbook-2-'+s+'.json',import.meta.url))));
const engine=JSON.parse(readFileSync(new URL('../registry/engine-index.json',import.meta.url)));
const index=JSON.parse(readFileSync(new URL('../registry/REFERENCE_INDEX_2025.json',import.meta.url)));
const app=readFileSync(new URL('../components/app.mjs',import.meta.url),'utf8');
const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
class Element {
 constructor(tag){this.tagName=tag;this.children=[];this.attrs={};this.textContent='';}
 setAttribute(k,v){this.attrs[k]=v;}
 append(...children){this.children.push(...children);}
}
const doc={createElement:t=>new Element(t),createElementNS:(_,t)=>new Element(t)};
const flatten=(x)=>[x,...x.children.flatMap(flatten)];
test('new cards belong exclusively to explicit reference routes',()=>{
 for(const c of cards){
  const row=referenceCards(index).find(x=>x.id===c.id);
  assert.ok(row);
  assert.ok(validReferenceCard(c,row));
  assert.equal(c.edition_verified,false);
  assert.ok(!engine.books.workbook[2].some(x=>x.id===c.id));
 }
 assert.match(app,/reference-geometry-choices\.mjs\?v=/);
 assert.match(sw,/'components\/reference-geometry-choices\.mjs'/);
});
test('all numeric and letter answers verify with correct order and deliberate negatives',()=>{
 const yes=[['Илья','Добрыня','Алёша'],['в'],['C']],no=[['Алёша','Добрыня','Илья'],['б'],['D']];
 for(const [i,c] of cards.entries()){
  const sh=answerShape(c.answer,c.input);
  assert.equal(gradeFields(sh,yes[i]),true);
  assert.equal(gradeFields(sh,no[i]),false);
  for(const p of c.practice)assert.equal(gradeFields(answerShape(p.answer,p.input),[String(p.answer)]),true);
 }
});
test('original diagrams show geometry and not solution flags',()=>{
 for(const [i,c] of cards.slice(1).entries()){
  const model=flatten(renderReferenceGeometry(c.visualization,doc));
  assert.equal(model.filter(n=>n.tagName==='svg').length,i===0?3:4);
  assert.ok(!model.some(n=>/верн|симметрич|нечёт|невозмож|ответ/i.test((n.attrs['aria-label']??'')+' '+n.textContent)));
 }
 const p=cards[1].visualization.pairs;
 assert.deepEqual(p.filter(q=>q.left.every(([x,y],i)=>q.right[i][0]===-x&&q.right[i][1]===y)).map(q=>q.label),['в']);
 const graph=cards[2].visualization.graphs;
 assert.deepEqual(graph.map(q=>q.points.filter((_,i)=>q.edges.filter(e=>e.includes(i)).length%2).length),[2,2,4,0]);
 const d=graph.at(-1),canonical=(a,b)=>a<b?a+','+b:b+','+a;
 const route=[1,2,3,4,1,5,3,7,2,5,4,6,1].map(n=>n-1);
 assert.deepEqual(route.slice(1).map((b,i)=>canonical(route[i],b)).sort(),d.edges.map(([a,b])=>canonical(a,b)).sort());
});
test('actual lesson app mounts three explicit reference Solve routes without spoilers', async()=>{
 class NodeShim extends Element {
  constructor(tag){super(tag);this.dataset={};this.handlers={};this.value='';}
  addEventListener(k,v){this.handlers[k]=v;}
  replaceChildren(...children){this.children=children;}
  set textContent(t){this.text=String(t);this.children=[];}
  get textContent(){return [this.text,...(this.children??[]).map(c=>typeof c==='string'?c:c?.textContent)].filter(Boolean).join(' ');}
 }
 const expand=n=>[n,...n.children.filter(c=>c instanceof NodeShim).flatMap(expand)];
 const saved=new Map();
 for(const k of ['document','location','localStorage','fetch','Node','navigator','window'])saved.set(k,Object.getOwnPropertyDescriptor(globalThis,k));
 const scoped=(k,v)=>Object.defineProperty(globalThis,k,{value:v,configurable:true,writable:true});
 const answers=[['Илья','Добрыня','Алёша'],['в'],['C']],wrong=[['Алёша','Добрыня','Илья'],['б'],['D']];
 async function open(card,mode,seed){
  const main=new NodeShim('main');const requests=[];
  const loc=new URL('https://example.test/peterson/lesson.html');loc.searchParams.set('id',card.id);if(mode)loc.searchParams.set('mode',mode);
  scoped('location',loc);scoped('Node',NodeShim);scoped('navigator',{});scoped('window',{addEventListener(){}});scoped('localStorage',{getItem:()=>null,setItem(){}});
  scoped('document',{body:{dataset:{view:'lesson'}},hidden:false,addEventListener(){},getElementById:()=>main,createElement:t=>new NodeShim(t),createElementNS:(_,t)=>new NodeShim(t)});
  scoped('fetch',async raw=>{const key=new URL(raw).pathname;requests.push(key);const data=key.endsWith('/REFERENCE_INDEX_2025.json')?index:key.endsWith('/'+card.id+'.json')?card:null;return {ok:data!=null,json:async()=>data};});
  const moduleUrl=new URL('../components/app.mjs',import.meta.url);moduleUrl.searchParams.set('fixture',seed);
  await import(moduleUrl);
  await new Promise(resolve=>setImmediate(resolve));
  return {main,requests};
 }
 try {
  for(const [i,card] of cards.entries()){
   const {main}=await open(card,'reference-2025','shown'+i);const children=expand(main);
   assert.match(main.textContent,/Реши задачу/);
   assert.match(main.textContent,/не подтверждено/);
   const fields=children.filter(x=>x.tagName==='input');
   assert.equal(fields.length,[3,1,1][i]);
   const visuals=children.filter(x=>x.tagName==='table'||x.tagName==='svg');
   assert.equal(visuals.length,[1,3,4][i]);
   assert.ok(!children.some(x=>x.tagName==='img'||x.attrs['data-answer']||x.attrs['data-correct']));
   assert.doesNotMatch(main.textContent,/В C четыре нечётных|треугольники зеркальны|Победители: Илья/);
   const form=children.find(x=>x.tagName==='form');
   fields.forEach((f,j)=>{f.value=wrong[i][j];});form.handlers.submit({preventDefault(){}});
   assert.match(main.textContent,/Пока не совпало/);
   fields.forEach((f,j)=>{f.value=answers[i][j];});form.handlers.submit({preventDefault(){}});
   assert.match(main.textContent,/Верно!/);
   const rejected=await open(card,null,'exact'+i);
   assert.match(rejected.main.textContent,/Карточка недоступна/);
   assert.ok(!rejected.requests.some(p=>p.endsWith(card.id+'.json')));
  }
 }finally{
  for(const [k,d] of saved)if(d)Object.defineProperty(globalThis,k,d);else delete globalThis[k];
 }
});
