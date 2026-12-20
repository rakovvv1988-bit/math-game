import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {referenceCards,validReferenceCard} from '../components/reference-mode.mjs';
import {isApproved} from '../components/core.mjs';
import {answerShape,gradeFields,criteriaOf} from '../components/archetypes.mjs';
const read = async path => JSON.parse(await readFile(new URL('../'+path,import.meta.url),'utf8'));
const manifest = await read('registry/REFERENCE_INDEX_2025.json');
assert.ok(referenceCards(manifest,{book:'workbook',part:2}).length >= 30);
const cases={
  1:{'5.1':['>','<','>'],'5.2':['835','126','948'],'5.3':['70'],'5.4а*':null,'5.4б*':null,'6а':['350']},
  3:{'4':['6'],'5':['27255'],'6':['5','48','2','0'],'7':['724'],'8*':['62','26']},
};
let count=0;
for(const part of [1,3]){
  const cards=referenceCards(manifest,{book:'workbook',part,page:5});
  for(const [exercise,response] of Object.entries(cases[part])){
    const local=cards.find(x=>x.exercise===exercise);
    assert.ok(local,part+' / '+exercise);
    const card=await read(local.path);
    assert.equal(validReferenceCard(card,local),true);
    assert.equal(isApproved(card),false);
    assert.equal(card.edition_verified,false);
    assert.equal(card.page_provenance,'retailer_printed_page_match');
    const shape=answerShape(card.answer,card.input);
    assert.equal(gradeFields(shape,response??['sample']),response!==null?true:null);
    if(!response)assert.ok(criteriaOf(card.answer).length>=3);
    else assert.equal(gradeFields(shape,response.map(x=>x==='0'?'1':'0')),false);
    count++;
  }
}
const possible6b=referenceCards(manifest,{book:'workbook',part:1,page:5}).filter(e=>e.exercise==='6б');
assert.deepEqual(possible6b.map(e=>e.id),['peterson-ref2025-workbook-1-005-6-b-variants']);
const paired6b=await read(possible6b[0].path);
assert.equal(paired6b.edition_verified,false);
assert.equal(gradeFields(answerShape(paired6b.answer,paired6b.input),['418']),null);
assert.ok(!referenceCards(manifest,{book:'workbook',part:1,page:6}).some(e=>['9.2','9.3*'].includes(e.exercise)));
console.log(count+' reference examples verified; Part 2 retained; unpublished continuation held');
