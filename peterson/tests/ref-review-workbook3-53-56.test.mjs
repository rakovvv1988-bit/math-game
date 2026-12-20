import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {answerShape, diagramData, fieldsOf, gradeFields} from '../components/archetypes.mjs';
import {evaluateReply,isApproved} from '../components/core.mjs';
import {sourceUrl} from '../components/reference-mode.mjs';
const expected = [
 [53, '1', '1', [6**2, 7**2, 7*8, 8*9]], [53, '2', '2'], [53, '3', '3', ['да', 'нет']],
 [53, '4', '4', ['∈','∉','∈','∈','∉','∉']], [53, '5', '5'], [53, '6', '6'],
 [54, '7', '7', [37+18+3+42,5*9*2*5*2,7*(84+16),632-532-68,857+96-357]],
 [54, '8a', '8а'],[54, '8c', '8в'],[54, '8d', '8г'],
 [54, '9', '9', [12*1000+56,375*1000+8,9e6+45e3+207,59e9+70e6+32]],
 [55, '10', '10', [345789,870770,789231,70002,7890675,7712307].filter(n=>Math.floor(n/100000)%10===7)],
 [55, '11', '11', [7500-1,7500+1,340569-1,340569+1]], [55, '12', '12', ['>','<','>','>']],
 [55, '13', '13', [423895+3626712,2040600-515246]],
 [55, '14', '14', [10100-2918,5005005-77777,2020202+999999]], [56, '15', '15'],
 [56, '16', '16', [300-(42+42*3+42*3-34),2*(42+42*3+42*3-34)-300]],
 [56, '17', '17', [4*100+8*10+3,7*100+2,15*100+6,3,3049%1000,9*10**2+5,2*10**3+12,1*1e3+58,43*1e3,3*100+25,8*1e3+72,57,57325%1000,6,2,6250%100]],
];
const practiceKeys = [[25,35,28],[6,30,18],['да','нет','да'],['∈','∉','∈'],['да','нет',1],[2,4,2],[50,400,73],[2,3,3],[5,6,8],[31,44,26],[32005,4006009,8015000041],[6,1,'миллионы'],[8999,20000,53199],['>','<','='],[31600,40955,371058],[598,12750,12000],[4000,70000,9000],[85,60,90],[608,304,2417]];
const dir=new URL('../data/reference-2025/workbook/part-3/',import.meta.url);
const anchors=[6,3,5,3];
const source='https://gdz.ru/class-3/matematika/peterson-rabochay-tetrad-uchus-uchitsya/';
for(const [idx,[p,slug,exercise,key]] of expected.entries()){
 test(`WB3 p${p} review ${exercise}: reference provenance, described visualization, lesson + three practice`,()=>{
  const id=`peterson-ref2025-workbook-3-0${p}-${slug}`;
  const card=JSON.parse(readFileSync(new URL(id+'.json',dir),'utf8'));
  assert.equal(card.id,id);assert.equal(card.page,p);assert.equal(card.part,3);assert.equal(card.exercise,exercise);
  assert.equal(card.source_url,source+`3-2-prt-${parseInt(slug,10)}/`);assert.equal(sourceUrl(card.source_url),card.source_url);
  assert.equal(card.edition_verified,false);assert.equal(card.source_verified,true);assert.equal(card.mode,'reference-2025');assert.equal(card.reference_year,2025);
  assert.ok(['pending_independent_review','independently_verified'].includes(card.reference_status));assert.equal(isApproved(card),false);
  assert.equal(card.hints.length,3);assert.ok(card.steps.every(s=>s.action&&s.explanation&&s.narration&&s.audio.max===null&&s.audio.alisa===null));
  assert.deepEqual(card.audio,{max:[],alisa:[]});assert.ok(card.coverage_anchors.length);assert.equal(diagramData(card.visualization)!==null,true);
  const shape=answerShape(card.answer,card.input), fields=fieldsOf(shape);
  if(key){
   assert.equal(fields.length,key.length);assert.equal(gradeFields(shape,key.map(String)),true);
   const wrong=key.map(String);wrong[0]='nope';assert.equal(gradeFields(shape,wrong),false);
   if(p===53&&exercise==='4')assert.equal(gradeFields(shape,['да','нет','+','принадлежит','-','не принадлежит']),true);
  }else{
   assert.equal(fields.length,1);assert.equal(fields[0].manual,true);assert.equal(gradeFields(shape,['ответ']),null);assert.ok(card.answer.criteria.length);
  }
  assert.equal(card.practice.length,3);assert.deepEqual(card.practice.map(x=>x.answer?.type==='text'?x.answer.value:x.answer),practiceKeys[idx]);
  for(const [j,entry] of card.practice.entries())assert.equal(evaluateReply(String(practiceKeys[idx][j]),entry.answer),true);
 });
}
test('hold p54 exercise 8б remains outside the authored card set; all 17 legacy groups represented',()=>{
 const paths=[...new Set(expected.map(([p,,e])=>p+'-'+parseInt(e,10)))];
 assert.equal(paths.length,17);
 assert.deepEqual([53,54,55,56].map(p=>paths.filter(x=>x.startsWith(p+'-')).length),anchors);
 assert.equal(existsSync(new URL('peterson-ref2025-workbook-3-054-8b.json',dir)),false);
});
