import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {answerShape,fieldsOf,gradeFields} from '../components/archetypes.mjs';
import {canVerifyExactPageClosure,matchesExactClosureAnswerShape} from '../components/workbook-coverage.mjs';

const read=async n=>JSON.parse(await readFile(new URL('../data/workbook/part-2/peterson-workbook-2-'+n+'.json',import.meta.url),'utf8'));
const row=(positions,...manualChecks)=>({positions,manual:manualChecks.length,manualChecks});
const angle=row(3,'division-angle','original-multiplication');
const equation=row(2,'construct-add-sub-equation');
const endpoints=row(2,'lightest-animal','heaviest-animal');
const validate=(card,shape)=>matchesExactClosureAnswerShape(card,shape);

test('paper division and reverse multiplication are separate; an automatic quotient survives',async()=>{
 for(const id of ['023-4a','023-4b']){
  const card=await read(id);
  assert.equal(validate(card,angle),true);
  assert.equal(gradeFields(answerShape(card.answer,card.input),[String(card.answer)]),true);
  assert.equal(gradeFields(answerShape(card.answer,card.input),['0']),false);
  assert.equal(validate(card,{positions:3,manual:2}),false);
  assert.equal(validate({...card,answer:{type:'open',criteria:['Подходит.']}},angle),false);
  const damagedDigits=structuredClone(card);
  damagedDigits.notebook.digits.pop();
  assert.equal(validate(damagedDigits,angle),false);
  const droppedReverse=structuredClone(card);
  droppedReverse.notebook.lines=droppedReverse.notebook.lines.filter(x=>!x.startsWith('Проверка:'));
  assert.equal(validate(droppedReverse,angle),false);
  const wrongReverse=structuredClone(card);
  wrongReverse.notebook.lines[1]='Проверка: 7 × 7 = 49';
  assert.equal(validate(wrongReverse,angle),false);
  assert.equal(validate({...card,steps:card.steps.slice(0,-1)},angle),false);
  assert.equal(validate(card,{...angle,manualChecks:['division-angle','division-angle']}),false);
  assert.equal(validate(card,{...angle,manualChecks:['division-angle','unapproved']}),false);
  assert.equal(validate(card,{...angle,manualChecks:['division-angle',,]}),false);
 }
});

test('each constructed equation requires a real worked relation in both the working and the notebook',async()=>{
 for(const id of ['023-5a','023-5b']){
  const card=await read(id);
  assert.equal(validate(card,equation),true);
  assert.equal(gradeFields(answerShape(card.answer,card.input),[String(card.answer)]),true);
  assert.equal(validate({...card,notebook:{lines:card.notebook.lines.slice(1)}},equation),false);
  assert.equal(validate({...card,steps:card.steps.slice(1)},equation),false);
  assert.equal(validate({...card,visualization:{kind:'equations',problems:['x + 1 = 2']}},equation),false);
 }
});

test('a single manual field must cover both named endpoints without awarding automatic credit',async()=>{
 const card=await read('023-6-star');
 const reviewedCriteria=card.answer.criteria;
 assert.equal(validate({...card,answer:{...card.answer,criteria:['Названы оба зверя.']}},endpoints),false);
 assert.equal(validate(card,endpoints),true);
 const form=answerShape(card.answer,card.input);
 assert.equal(fieldsOf(form).length,1);
 assert.equal(gradeFields(form,['ручная самопроверка']),null);
 const omitPhrase=phrase=>({...card,answer:{...card.answer,criteria:reviewedCriteria.map(x=>x.replace(phrase,''))}});
 assert.equal(validate(omitPhrase('Самый лёгкий назван первым, '),endpoints),false);
 assert.equal(validate(omitPhrase('самый тяжёлый последним.'),endpoints),false);
 assert.equal(validate({...card,answer:{type:'open'}},endpoints),false);
 for(const omit of ['кролик самый лёгкий, ','лось самый тяжёлый']){
  const edited=structuredClone(card);
  edited.notebook.lines[1]=edited.notebook.lines[1].replace(omit,'');
  assert.equal(validate(edited,endpoints),false);
 }
 assert.equal(validate({...card,notebook:{lines:card.notebook.lines.slice(1)}},endpoints),false);
 assert.equal(validate({...card,input:{kind:'number'}},endpoints),false);
 assert.equal(validate({...card,answer:[card.answer,card.answer]},endpoints),false);
 assert.equal(validate(card,row(1,'heaviest-animal')),false);
});

test('all nine p17 auto fields remain valid; eligibility still excludes p26',async()=>{
 const ids=['017-4a','017-4b','017-4c','017-4d','017-5','017-6-star'];
 let auto=0;
 for(const id of ids){
  const card=await read(id),positions=id.endsWith('star')?4:1;
  assert.equal(validate(card,{positions,manual:0}),true);
  auto+=positions;
 }
 assert.equal(auto,9);
 for(const page of [17,23])assert.equal(canVerifyExactPageClosure({book:'workbook',part:2,page}),true);
 assert.equal(canVerifyExactPageClosure({book:'workbook',part:2,page:26}),false);
});
