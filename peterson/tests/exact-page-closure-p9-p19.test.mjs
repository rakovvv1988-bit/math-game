import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {webcrypto} from 'node:crypto';
import {answerShape,gradeFields} from '../components/archetypes.mjs';
import {canVerifyExactPageClosure,digestExactPageCard,exactClosureBadge,verifyExactPageClosure} from '../components/workbook-coverage.mjs';

const read=async n=>JSON.parse(await readFile(new URL('../'+n,import.meta.url),'utf8'));
const proof=await read('registry/EXACT_PAGE_CLOSURE_PUBLIC.json');
const index=await read('registry/engine-index.json');
const entries=page=>index.books.workbook[2].filter(x=>x.page===page);
const selection=page=>({book:'workbook',part:2,page});
const signer={subtle:webcrypto.subtle};
const leaf=page=>proof.additionalAudits.find(x=>x.page===page);
const project=(page,edits)=>({...proof,additionalAudits:proof.additionalAudits.map(x=>x.page===page?{...x,...edits}:x)});
const valid=(page,manifest=proof,load=read)=>verifyExactPageClosure(manifest,selection(page),entries(page),load,signer);

test('both exact leaves validate independently with complete canonical p009/p019 paths',async()=>{
 for(const [page,count,auto,manual] of [[9,3,4,7],[19,6,7,4]]){
  assert.ok(await valid(page));
  assert.equal(leaf(page).items.length,count);
  assert.equal(leaf(page).items.reduce((a,x)=>a+x.positions-x.manual,0),auto);
  assert.equal(leaf(page).items.reduce((a,x)=>a+x.manual,0),manual);
  assert.ok(leaf(page).items.every(x=>x.cardId.startsWith('peterson-workbook-2-'+String(page).padStart(3,'0')+'-')));
  assert.equal(await valid(page,project(page,{continuesOnNextPage:'2'})),false);
  assert.equal(await valid(page,project(page,{continuedFromPreviousPage:'2'})),false);
  assert.equal(await valid(page,project(page,{isbn:'978-5-09-112448-4'})),false);
  assert.equal(await valid(page,project(page,{year:2025})),false);
  assert.equal(await verifyExactPageClosure(proof,selection(page),entries(page).slice(1),read,signer),false);
 }
 const E=(tag,attrs,text)=>({tag,attrs,text});
 assert.match(exactClosureBadge(E,9)[1].text,/Исходные рисунки № 6\* смотри в своей тетради/);
 assert.match(exactClosureBadge(E,19)[1].text,/не оцениваются автоматически/);
 for(const page of [14,18,22,26]){
  assert.equal(canVerifyExactPageClosure(selection(page)),false);
  assert.equal(await valid(page),false);
  assert.deepEqual(exactClosureBadge(E,page),[]);
 }
});

test('loss of any one of the eleven paper outcomes fails even with a recomputed card stamp',async()=>{
 const removeStep=(i)=>c=>{c.steps.splice(i,1)};
 const noCriterion=(i)=>c=>{c.answer.criteria.splice(i,1)};
 const removeAction=s=>c=>{c.steps=c.steps.filter(x=>x.action!==s)};
 const damage=[
  ...[0,1,2,3].map(i=>[9,'5',removeStep(i)]),
  ...[0,1,2].map(i=>[9,'6*',noCriterion(i)]),
  [19,'3',removeAction('71 − 63 = 8')],
  [19,'3',c=>{c.notebook.lines.shift()}],
  [19,'3',removeAction('19 − 15 = 4')],
  [19,'3',c=>{c.notebook.lines.splice(1,1)}],
 ];
 for(const [page,exercise,mutate] of damage){
  const row=entries(page).find(x=>String(x.exercise)===exercise),c=await read(row.path);mutate(c);
  const load=path=>path===row.path?c:read(path);
  const digest=await digestExactPageCard(c,webcrypto.subtle);
  assert.equal(await valid(page,proof,load),false,page+'/'+exercise);
  const replaced=leaf(page).items.map(x=>x.cardId===row.id?{...x,digest}:x);
  assert.equal(await valid(page,project(page,{items:replaced}),load),false,page+'/'+exercise);
 }
 const row=entries(19).find(x=>String(x.exercise)==='3'),c=await read(row.path);
 for(const s of c.steps)if(s.visual_state.problem_index===1)s.visual_state.problem_index=0;
 const newStamp=await digestExactPageCard(c,webcrypto.subtle);
 const adjusted=leaf(19).items.map(x=>x.cardId===row.id?{...x,digest:newStamp}:x);
 assert.equal(await valid(19,project(19,{items:adjusted}),path=>path===row.path?c:read(path)),false);
});

test('manual paper outcomes never become extra automatic fields',async()=>{
 for(const [page,label,replies,result] of [
  [9,'4',['66','34'],true],[9,'5',['<','<'],true],[9,'6*',['B ∩ C; A ∩ B ∩ C; B ∪ (A ∩ C)'],null],
  [19,'3',['79020','390400'],true],
 ]){
  const card=await read(entries(page).find(x=>String(x.exercise)===label).path);
  assert.equal(gradeFields(answerShape(card.answer,card.input),replies),result);
 }
});
