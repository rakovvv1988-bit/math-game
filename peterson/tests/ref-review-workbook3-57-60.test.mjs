import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {answerShape, diagramData, fieldsOf, gradeFields} from '../components/archetypes.mjs';
import {evaluateReply,isApproved} from '../components/core.mjs';
import {sourceUrl} from '../components/reference-mode.mjs';
const expected = [
 [57,18,[18*100+25-(5*100+9*10),3e3+936+4e3+64,2*100-45,10**3-52]],
 [57,19,[420/20-20]], [57,20,[42-18-2*(18/2)]],
 [58,21,[6*8*3]],[58,22,['a','a',0,0,'a','a',0,1]],
 [58,23,[36/(7/7)-(18*1+6*0)/3+0/8,(0/3+1)*80+4*0-(35/7-5)*1]],
 [58,24,[3*1000,78000*100,45000/1000,380000/100,12000*3,4500*200,64000/80,9200000/400]],
 [58,25,[36810/9,5442400/800]],
 [59,26,[[49,6],[38,7],[56,9],[73,8]].flatMap(([a,b])=>[Math.floor(a/b),a%b])],
 [59,27,[[204800,500],[49562000,7000]].flatMap(([a,b])=>[Math.floor(a/b),a%b])],
 [59,28,[(145-27)/2,(145+27)/2]], [60,29,[28/4*3,63/(28/4)]],
 [60,30,[27200/400,304000/500,2030*9000]], [60,31,[5*60+25,Math.floor(160/60),160%60,28*60+20,3*24+8]],
];
const practiceKeys = [[140,340,680],[4,9,80],[7,12,24],[40,36,18],[0,187,1],[51,24,20],[2340000,1800,24],[2010,12200,90100],[3,8,51],[600,6,3000],[28,44,19],[24,6,7],[60,105,720000],[248,55,55]];
const dir=new URL('../data/reference-2025/workbook/part-3/',import.meta.url);
const source='https://gdz.ru/class-3/matematika/peterson-rabochay-tetrad-uchus-uchitsya/';
for(const [idx,[p,exercise,key]] of expected.entries()){
 test(`WB3 p${p} review ${exercise}: arithmetic and practice; reference only`,()=>{
  const id=`peterson-ref2025-workbook-3-0${p}-${exercise}`;
  const card=JSON.parse(readFileSync(new URL(id+'.json',dir),'utf8'));
  assert.equal(card.id,id);assert.equal(card.page,p);assert.equal(card.part,3);assert.equal(card.exercise,String(exercise));
  assert.equal(card.source_url,source+`3-2-prt-${exercise}/`);assert.equal(sourceUrl(card.source_url),card.source_url);
  assert.equal(card.edition_verified,false);assert.equal(card.source_verified,true);assert.equal(card.mode,'reference-2025');assert.equal(card.reference_year,2025);
  assert.ok(['pending_independent_review','independently_verified'].includes(card.reference_status));assert.equal(isApproved(card),false);
  assert.equal(card.hints.length,3);assert.ok(card.steps.every(s=>s.action&&s.explanation&&s.narration&&s.audio.max===null&&s.audio.alisa===null));
  assert.deepEqual(card.audio,{max:[],alisa:[]});assert.ok(card.coverage_anchors.length);assert.equal(diagramData(card.visualization)!==null,true);
  const shape=answerShape(card.answer,card.input), fields=fieldsOf(shape);
  assert.equal(fields.length,key.length);assert.equal(gradeFields(shape,key.map(String)),true);
  const wrong=key.map(String);wrong[0]='nope';assert.equal(gradeFields(shape,wrong),false);
  if(exercise===22)assert.equal(gradeFields(shape,['а','а','0','0','а','а','0','1']),true);
  if(exercise===25)assert.equal(card.steps[1].visual_state.problem_index,1);
  if(exercise===18)assert.match(card.self_check[0],/155 см²/);
  assert.equal(card.practice.length,3);assert.deepEqual(card.practice.map(x=>x.answer),practiceKeys[idx]);
  for(const [j,entry] of card.practice.entries())assert.equal(evaluateReply(String(practiceKeys[idx][j]),entry.answer),true);
 });
}
