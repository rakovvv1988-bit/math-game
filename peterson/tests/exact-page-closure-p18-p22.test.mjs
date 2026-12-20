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

test('both exact leaves validate independently with complete canonical p018/p022 paths and workbook-only scope',async()=>{
 for(const [page,count,auto,manual] of [[18,3,4,16],[22,5,9,15]]){
  assert.ok(await valid(page));
  assert.equal(leaf(page).items.length,count);
  assert.equal(leaf(page).items.reduce((a,x)=>a+x.positions-x.manual,0),auto);
  assert.equal(leaf(page).items.reduce((a,x)=>a+x.manual,0),manual);
  assert.ok(leaf(page).items.every(x=>x.cardId.startsWith('peterson-workbook-2-'+String(page).padStart(3,'0')+'-')));
  assert.equal(await valid(page,project(page,{continuesOnNextPage:'2'})),false);
  assert.equal(await valid(page,project(page,{continuedFromPreviousPage:'2'})),false);
  assert.equal(await valid(page,project(page,{book:'textbook'})),false);
  assert.equal(await verifyExactPageClosure(proof,selection(page),entries(page).slice(1),read,signer),false);
  const [,note]=exactClosureBadge((tag,attrs,text)=>({tag,attrs,text}),page);
  assert.match(note.text,/страницу учебника и озвучку эта отметка не подтверждает/i);
 }
 for(const page of [14,21,26]){
  assert.equal(canVerifyExactPageClosure(selection(page)),false);
  assert.equal(await valid(page),false);
 }
});

const erase=(list,i,text)=>{
 assert.ok(list[i].includes(text),text);
 list[i]=list[i].replace(text,'');
};
const paper=(i,text)=>c=>erase(c.notebook.lines,i,text);
const rubric=(i,text)=>c=>erase(c.self_check,i,text);
const step=(i,text)=>c=>{assert.ok(c.steps[i].action.includes(text),text);c.steps[i].action=c.steps[i].action.replace(text,'');};
const badVisual=c=>{c.visualization.kind='equations'};
const badLayout=c=>{c.notebook.digits.pop()};

test('each of 31 named paper positions independently fails closed even when a card digest is recomputed',async()=>{
 const p18=[
  ['1а',paper(0,'4 сотни и 6 десятков')],
  ['1а',step(1,'400 : 2 + 60 : 2 = 200 + 30')],
  ['1а',step(1,'46 дес. : 2 = 23 дес.')],
  ['1а',badVisual],
  ['1а',rubric(0,'пока неясен')],
  ['1а',rubric(0,'цель')],
  ['1а',rubric(0,'план')],
  ['1б',paper(0,'4 сот. : 2 = 2 сот.')],
  ['1б',paper(0,'6 дес. : 2 = 3 дес.')],
  ['1б',paper(1,'0 ед. : 2 = 0 ед.')],
  ['1б',rubric(1,'Сформулируй вывод до сверки.')],
  ['1б',rubric(1,'№1 на с. 21')],
  ['2',step(0,'4 − 3 = 1')],
  ['2',paper(0,'160 × 3 = 480')],
  ['2',step(4,'24 − 21 = 3')],
  ['2',paper(1,'3 500 × 7 = 24 500')],
 ];
 const p22=[
  ['2а',badLayout],
  ['2а',rubric(1,'предварительный ответ')],
  ['2а',rubric(2,'вопрос')],
  ['2а',rubric(2,'цель')],
  ['2а',rubric(2,'план')],
  ['2б',step(1,'700 ед. = 7 сот.')],
  ['2б',badVisual],
  ['2б',rubric(0,'почему частное не меняется')],
  ['2б',rubric(1,'с. 25 учебника')],
  ['3а',paper(0,'1 875 : 5 = 375')],
  ['3а',badLayout],
  ['3а',rubric(1,'исходный делитель')],
  ['3б',paper(0,'5 280 : 3 = 1 760')],
  ['3б',badLayout],
  ['3б',rubric(1,'исходный делитель')],
 ];
 assert.equal(p18.length+p22.length,31);
 for(const [page,checks] of [[18,p18],[22,p22]])for(const [exercise,mutate] of checks){
  const row=entries(page).find(x=>String(x.exercise)===exercise),c=await read(row.path);mutate(c);
  const loader=path=>path===row.path?c:read(path);
  const digest=await digestExactPageCard(c,webcrypto.subtle);
  assert.equal(await valid(page,proof,loader),false,page+'/'+exercise);
  const items=leaf(page).items.map(x=>x.cardId===row.id?{...x,digest}:x);
  assert.equal(await valid(page,project(page,{items}),loader),false,page+'/'+exercise);
 }
});

test('removing the non-reproduction notice cannot promote the printed references into verified textbook content',async()=>{
 for(const [page,label] of [[18,'1б'],[22,'2б']]){
  const row=entries(page).find(x=>x.exercise===label),c=await read(row.path);
  erase(c.self_check,2,'Карточка не воспроизводит страницу учебника.');
  const digest=await digestExactPageCard(c,webcrypto.subtle),items=leaf(page).items.map(x=>x.cardId===row.id?{...x,digest}:x);
  const loader=path=>path===row.path?c:read(path);
  assert.equal(await valid(page,project(page,{items}),loader),false);
 }
});

test('only the exact numeric fields grade automatically after the paper requirements were exposed',async()=>{
 for(const [page,label,replies] of [
  [18,'1а',['230']],[18,'1б',['230']],[18,'2',['160','3500']],
  [22,'1',['32800','3280','328','32','80']],[22,'2а',['530']],[22,'2б',['530']],[22,'3а',['375']],[22,'3б',['1760']],
 ]){
  const card=await read(entries(page).find(x=>String(x.exercise)===label).path);
  assert.equal(gradeFields(answerShape(card.answer,card.input),replies),true);
 }
});
