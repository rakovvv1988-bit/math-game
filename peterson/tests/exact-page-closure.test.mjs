
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {webcrypto} from 'node:crypto';
import {canVerifyExactPageClosure,exactClosureInputs,verifyExactPageClosure,digestExactPageCard,exactClosureBadge} from '../components/workbook-coverage.mjs';
import {lessonDiagram} from '../components/archetypes.mjs';
import {projectExactPageClosure} from '../scripts/project-page-closure.mjs';

const read=async p=>JSON.parse(await readFile(new URL('../'+p,import.meta.url),'utf8'));
const q={book:'workbook',part:2,page:24}, signer={subtle:webcrypto.subtle};
const proof=await read('registry/EXACT_PAGE_CLOSURE_PUBLIC.json');
const evidence=await read('registry/EXACT_PAGE_CLOSURE_EVIDENCE.json');
const registry=await read('registry/engine-index.json');
const entries=registry.books.workbook[2].filter(x=>x.page===24), star=entries.find(x=>x.exercise==='1.4*');
const entries25=registry.books.workbook[2].filter(x=>x.page===25),q25={...q,page:25};
const entriesFor=page=>registry.books.workbook[2].filter(x=>x.page===page);
const cards=new Map(await Promise.all([9,17,18,19,22,23,24,25].flatMap(entriesFor).map(async e=>[e.path,await read(e.path)])));
const load=path=>structuredClone(cards.get(path));

test('all examined exact source proofs reproduce; p24 remains a six-card independent audit',async()=>{
 assert.deepEqual(await projectExactPageClosure(evidence,registry,load),proof);
 assert.ok(await verifyExactPageClosure(proof,q,entries,load,signer));
 assert.equal(proof.items.length,6);assert.equal(proof.items.reduce((n,x)=>n+x.manual,0),2);
 assert.equal(JSON.stringify(proof).includes('sourceBasis'),false);
});
test('wrong page, textbook, unknown/missing proof, pending confirmation and untrusted editions fail closed before fetching cards',async()=>{
 let calls=0;const tryLoad=()=>{calls++;return {}};
 for(const where of [{...q,page:1},{...q,page:20},{...q,page:26},{...q,part:1},{...q,book:'textbook'},{...q,part:'2'},null]){
  assert.equal(canVerifyExactPageClosure(where),false);assert.equal(await verifyExactPageClosure(proof,where,entries,tryLoad,signer),false);
 }
 for(const p of [null,{...proof,isbn:'978-5-09-128687-8'},{...proof,independentReview:'pending'},{...proof,fullLeafVerified:false},{...proof,contentStatus:'partial'},{...proof,continuesOnNextPage:'1'},{...proof,items:proof.items.slice(1)},{...proof,items:[...proof.items.slice(1),proof.items[1]]}]){
  assert.equal(await verifyExactPageClosure(p,q,entries,tryLoad,signer),false);
 }
 assert.equal(calls,0);
});
test('exact manifest membership must have all distinct IDs, names and canonical paths; demo and references cannot replace an exact card',async()=>{
 const [first,...rest]=entries;
 for(const malformed of [rest,[...entries,first],[{...first,path:'../bad.json'},...rest],[{...first,id:'peterson-ref2025-workbook-2-fake'},...rest],[{...first,exercise:'1'},...rest],[{...first,page:25},...rest]]){
  assert.equal(exactClosureInputs(proof,q,malformed),null);
 }
});
test('no valid badge after card drift, wrong edition, changed approval, old diagram or unavailable card',async()=>{
 const [first]=entries;
 for(const edit of [c=>({...c,edition_verified:false}),c=>({...c,verification_status:'published'}),c=>({...c,edition:{...c.edition,isbn:'978-5-09-128687-8'}}),c=>({...c,answer:0}),c=>({...c,mode:'reference-2025'})]){
  assert.equal(await verifyExactPageClosure(proof,q,entries,path=>path===first.path?edit(load(path)):load(path),signer),false);
 }
 const old=load(star.path);old.visualization={kind:'number_line',points:['А','Б','В','Г','Д','Е']};
 const oldHash=await digestExactPageCard(old,webcrypto.subtle);
 const oldProof={...proof,items:proof.items.map(x=>x.cardId===star.id?{...x,digest:oldHash}:x)};
 assert.equal(await verifyExactPageClosure(oldProof,q,entries,path=>path===star.path?old:load(path),signer),false);
 assert.equal(await verifyExactPageClosure(proof,q,entries,path=>{throw Error('offline cache miss')},signer),false);
 assert.equal(await verifyExactPageClosure(proof,q,entries,load,{subtle:null}),false);
});
test('audio and timecode updates do not alter educational closure and no runtime secret is used',async()=>{
 const changed=path=>{const c=load(path);c.audio={max:[]};c.steps[0].audio={max:'changed'};c.steps[0].timecodes=[0,5];return c};
 assert.ok(await verifyExactPageClosure(proof,q,entries,changed,signer));
});
test('star card uses the graded quantity and an actual original six-point segment, with accessible order',()=>{
 const make=(tag,attrs,...kids)=>({tag,attrs,kids:kids.flat(Infinity).filter(x=>x!=null),setAttribute(k,v){this.attrs[k]=v},append(...ch){this.kids.push(...ch)}});
 const doc={createElementNS(ns,n){assert.equal(ns,'http://www.w3.org/2000/svg');return make(n,{})}};
 const card=load(star.path),n=lessonDiagram(card.visualization,0,make,doc);
 assert.equal(card.answer,15);assert.match(card.prompt_summary,/Посчитай отрезки.*Введи количество отрезков/);assert.doesNotMatch(card.prompt_summary,/Назови/);
 const descend=(n,tag)=>typeof n!=='object'?[]:(n.tag===tag?[n]:[]).concat(n.kids.flatMap(k=>descend(k,tag)));
 const [line]=descend(n,'line'),dots=descend(n,'circle');
 assert.equal(dots.length,6);assert.equal(line.attrs.x1,dots[0].attrs.cx);assert.equal(line.attrs.x2,dots[5].attrs.cx);
 assert.ok(dots.every(d=>d.attrs.cy===line.attrs.y1));assert.equal(descend(n,'svg')[0].attrs['aria-hidden'],'true');
 assert.match(descend(n,'p')[0].kids.join(''),/А, Б, В, Г, Д, Е/);
 assert.equal(lessonDiagram({kind:'marked_segment',labels:['А','А']},0,make,doc),null);
 const badge=exactClosureBadge(make);
 assert.match(badge[0].kids[0],/Все задания на этой странице сверены/);
 assert.match(badge[1].kids[0],/№ 2 продолжается на стр\. 25/);assert.match(badge[1].kids[0],/озвучка в эту отметку не входит/);
});

test('p25 closes separately only with all seven approved exact cards and 42 graded fields',async()=>{
 const [p25]=proof.additionalAudits;
 assert.equal(p25.page,25);assert.equal(p25.continuedFromPreviousPage,'2');assert.equal(p25.continuesOnNextPage,undefined);
 assert.equal(p25.items.length,7);assert.equal(p25.items.reduce((n,x)=>n+x.positions,0),42);assert.ok(p25.items.every(x=>x.manual===0));
 assert.ok(await verifyExactPageClosure(proof,q25,entries25,load,signer));
 assert.equal(await verifyExactPageClosure(proof,q25,entries,load,signer),false);
 assert.equal(await verifyExactPageClosure(proof,q,entries25,load,signer),false);
 assert.equal(await verifyExactPageClosure(proof,q25,entries25.slice(1),load,signer),false);
 assert.equal(await verifyExactPageClosure({...proof,additionalAudits:[p25,p25]},q25,entries25,load,signer),false);
 assert.equal(await verifyExactPageClosure({...proof,additionalAudits:[{...p25,independentReview:'pending'}]},q25,entries25,load,signer),false);
 assert.equal(await verifyExactPageClosure({...proof,additionalAudits:[{...p25,continuesOnNextPage:'2'}]},q25,entries25,load,signer),false);
 const e=entries25.find(x=>x.exercise==='2.4*'),old=load(e.path);
 old.visualization={kind:'equations',problems:['Текстовая схема']};
 const rehash=await digestExactPageCard(old,webcrypto.subtle);
 const oldProof={...p25,items:p25.items.map(m=>m.cardId===e.id?{...m,digest:rehash}:m)};
 assert.equal(await verifyExactPageClosure(oldProof,q25,entries25,path=>path===e.path?old:load(path),signer),false);
});
test('p25 closure notice explains the continuation and no badge is produced for front leaves or p26',()=>{
 const E=(tag,attrs,text)=>({tag,attrs,text});
 const [head,note]=exactClosureBadge(E,25);
 assert.equal(head.text,'Все задания на этой странице сверены');assert.match(note.text,/Здесь заканчивается № 2, начатый на стр\. 24/);
 for(const p of [1,2,20,26,34])assert.deepEqual(exactClosureBadge(E,p),[]);
});

test('p17 and p23 each require independently verified exact cards; neither claims exercise continuation',async()=>{
 for(const [page,count,positions,manual] of [[17,6,9,0],[23,5,12,8]]){
  const selection={...q,page},cardsForPage=entriesFor(page),leaf=proof.additionalAudits.find(a=>a.page===page);
  assert.equal(leaf.items.length,count);
  assert.equal(leaf.items.reduce((n,x)=>n+x.positions,0),positions);
  assert.equal(leaf.items.reduce((n,x)=>n+x.manual,0),manual);
  assert.equal(leaf.continuedFromPreviousPage,undefined);
  assert.equal(leaf.continuesOnNextPage,undefined);
  assert.ok(await verifyExactPageClosure(proof,selection,cardsForPage,load,signer));
  assert.equal(await verifyExactPageClosure(proof,selection,cardsForPage.slice(1),load,signer),false);
  for(const key of ['continuedFromPreviousPage','continuesOnNextPage']){
   const falseContinuation={...proof,additionalAudits:proof.additionalAudits.map(x=>x===leaf?{...leaf,[key]:'2'}:x)};
   assert.equal(await verifyExactPageClosure(falseContinuation,selection,cardsForPage,load,signer),false);
   const falseEvidence={...evidence,audits:evidence.audits.map(x=>x.page===page?{...x,[key]:'2'}:x)};
   await assert.rejects(projectExactPageClosure(falseEvidence,registry,load),/annotation mismatch/);
  }
  const E=(tag,attrs,text)=>({tag,attrs,text}),[head,note]=exactClosureBadge(E,page);
  assert.equal(head.text,'Все задания на этой странице сверены');
  assert.match(note.text,new RegExp('стр\. '+page));
  assert.doesNotMatch(note.text,/продолжается|заканчивается|стр\. 2[45]/);
  assert.match(note.text,/Озвучка в эту отметку не входит/);
 }
});

test('p23 proof fails closed after every manual position is lost, including with a recomputed stamp',async()=>{
 const selection={...q,page:23},leaf=proof.additionalAudits.find(a=>a.page===23),exact=entriesFor(23);
 const model=[
  ['4а',x=>{x.notebook.digits.pop()}],['4а',x=>{x.notebook.lines.pop()}],
  ['4б',x=>{x.notebook.digits.pop()}],['4б',x=>{x.notebook.lines.pop()}],
  ['5а',x=>{x.notebook.lines.shift()}],['5б',x=>{x.notebook.lines.shift()}],
  ['6*',x=>{x.answer.criteria=x.answer.criteria.map(v=>v.replace('Самый лёгкий назван первым, ',''))}],
  ['6*',x=>{x.answer.criteria=x.answer.criteria.map(v=>v.replace('самый тяжёлый последним.',''))}],
 ];
 for(const [display,erase] of model){
  const row=exact.find(x=>x.exercise===display),card=load(row.path);
  erase(card);
  const loadWithGap=path=>path===row.path?card:load(path);
  const digest=await digestExactPageCard(card,webcrypto.subtle);
  assert.equal(await verifyExactPageClosure(proof,selection,exact,loadWithGap,signer),false,display);
  const rewritten={...leaf,items:leaf.items.map(x=>x.cardId===row.id?{...x,digest}:x)};
  const republished={...proof,additionalAudits:proof.additionalAudits.map(x=>x===leaf?rewritten:x)};
  assert.equal(await verifyExactPageClosure(republished,selection,exact,loadWithGap,signer),false,display);
 }
 const row=exact.find(x=>x.exercise==='6*'),card=load(row.path);
 card.answer.criteria[2]+=' Даже если изменился только вспомогательный критерий, нужен повторный аудит.';
 assert.equal(await verifyExactPageClosure(proof,selection,exact,path=>path===row.path?card:load(path),signer),false);
});
