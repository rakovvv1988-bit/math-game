import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {answerShape, diagramData, fieldsOf, gradeFields} from '../components/archetypes.mjs';
import {evaluateReply,isApproved} from '../components/core.mjs';
import {sourceUrl} from '../components/reference-mode.mjs';
const expected = [
 [61,32,[1,11,11,5,45]], [61,33,[8,6,12]], [61,34,[20,40]], [61,35,[15,55]], [61,36,[914-38*7]],
 [62,37,['↑','↓','↑','↓','↓','↑','↑','↓']], [62,38,['<','<','>','=','>','<','>','<']], [62,39], [62,40,[12/((36-12)/6)]],
 [63,41,[180/6-9,(160+120)/70]], [63,42,[150800*54,84070*960,39080*629,20060*405,'Урал']],
 [63,43,[324*780,2004*126,324*780-2004*126,(324*780-2004*126)*5060,(324*780-2004*126)*5060+7040]],
 [64,44,Array(3).fill(45*2/(45-15))], [64,45,[2]],
];
const practiceKeys = [[192,55,15],[7,12,29],[30,15,11],[15,50,17],[44,97,97],['↑','↓','↓'],['<','=','>'],[36,60,10],[2,3,5],[12,5,7],[172800,3321000,8140000],[6440,10000,2080],[3,6,4],[6,2,10]];
const dir=new URL('../data/reference-2025/workbook/part-3/',import.meta.url);
const source='https://gdz.ru/class-3/matematika/peterson-rabochay-tetrad-uchus-uchitsya/';
for(const [idx,[p,exercise,key]] of expected.entries()){
 test(`WB3 p${p} review ${exercise}: arithmetic and practice; reference only`,()=>{
  const id=`peterson-ref2025-workbook-3-0${p}-${exercise}${exercise===45?'-star':''}`;
  const card=JSON.parse(readFileSync(new URL(id+'.json',dir),'utf8'));
  assert.equal(card.id,id);assert.equal(card.page,p);assert.equal(card.part,3);assert.equal(card.exercise,exercise===45?'45*':String(exercise));
  assert.equal(card.source_url,source+`3-2-prt-${exercise}/`);assert.equal(sourceUrl(card.source_url),card.source_url);
  assert.equal(card.edition_verified,false);assert.equal(card.source_verified,true);assert.equal(card.mode,'reference-2025');assert.equal(card.reference_year,2025);
  assert.ok(['pending_independent_review','independently_verified'].includes(card.reference_status));assert.equal(isApproved(card),false);
  assert.equal(card.hints.length,3);assert.ok(card.steps.every(s=>s.action&&s.explanation&&s.narration&&s.audio.max===null&&s.audio.alisa===null));
  assert.deepEqual(card.audio,{max:[],alisa:[]});assert.ok(card.coverage_anchors.length);assert.equal(diagramData(card.visualization)!==null,true);
  const shape=answerShape(card.answer,card.input), fields=fieldsOf(shape);
  if(key){
   assert.equal(fields.length,key.length);assert.equal(gradeFields(shape,key.map(String)),true);
   const wrong=key.map(String);wrong[0]='nope';assert.equal(gradeFields(shape,wrong),false);
  }else{
   assert.equal(fields.length,1);assert.equal(fields[0].manual,true);assert.equal(gradeFields(shape,['ответ']),null);assert.equal(card.answer.criteria.length,4);
  }
  if(exercise===37)assert.equal(gradeFields(shape,['+','-','увеличится','уменьшится','−','+','рост','-']),true);
  if(exercise===40){assert.equal(gradeFields(shape,['12']),false);assert.match(card.steps.at(-1).action,/12 ч/);assert.match(card.prompt_summary,/ОСТАЛОСЬ 12 км/);}
  if(exercise===42)assert.equal(card.geography_support_url,'https://nvbvu.ru/info/article/47/');
  assert.equal(card.practice.length,3);
  assert.deepEqual(card.practice.map(x=>x.answer?.type==='text'?x.answer.value:x.answer),practiceKeys[idx]);
  for(const [j,entry] of card.practice.entries())assert.equal(evaluateReply(String(practiceKeys[idx][j]),entry.answer),true);
 });
}
test('45* triangle grid: enumerate squares and right-angle triangles in a 5 by 5 half-grid',()=>{
 const n=5;let squares=0,triangles=0;
 for(let x=0;x<n;x++)for(let y=0;y<n;y++){
  for(let size=1;x+y+2*size<=n;size++)squares++;
  const k=n-x-y;if(k>0)triangles++; // Upper-left and lower-right leg endpoints of this candidate lie on the diagonal.
 }
 assert.deepEqual([triangles,squares,triangles-squares],[15,13,2]);
});
