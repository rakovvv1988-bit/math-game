import assert from 'node:assert/strict';
import {renderWorkbookIllustration as draw,renderWorkbookAnswerField as field} from '../components/illustrated-p25-26.mjs';
const E=(tag,attrs,...children)=>({tag,attrs,children});
const make=(suffix,answer,labels=[])=>({id:'peterson-workbook-2-'+suffix,part:2,page:Number(suffix.slice(0,3)),input:{labels},answer});
const div=make('026-2a',{quotient:82,remainder:600});
const walk=node=>!node||typeof node!=='object'?[]:[node,...node.children.flatMap(walk)];
const labels=node=>walk(node).map(n=>n.attrs['aria-label']).filter(Boolean);
assert.deepEqual(labels(draw(div,{E})),['Остаток, поле для ответа','Частное, поле для ответа']);
assert.deepEqual(labels(draw(div,{E,revealed:true})),['Остаток: 600','Частное: 82']);
assert.equal(draw({...div,answer:{quotient:82,remainder:6}},{E}),null);
assert.equal(draw({...div,id:div.id.replace('workbook','ref2025-workbook')},{E}),null);
for(const suffix of ['025-5a','025-5b','025-2-3','025-2-4-star','025-6-star'])assert.equal(draw(make(suffix,1),{E}),null);
assert.equal(labels(draw(make('026-3',[{quotient:72,remainder:40},{quotient:79,remainder:100}],['4 360 : 60','15 900 : 200']),{E})).length,4);
assert.equal(labels(draw(make('026-4-star',[50,81,131]),{E})).length,3);
for(const [card,cap] of [[make('025-2-3',[34,22]),'19 × 5'],[make('025-6-star',[12,9,8]),'22 × 6'],[div,'18 × 5']]){
 const open=field(card,{E,revealed:true}),closed=field(card,{E});assert.ok(labels(open)[0].includes(cap));assert.deepEqual(labels(open),labels(closed));
 assert.ok(walk(open).length>walk(closed).length);
}
const oral=make('026-2b',[{quotient:2,remainder:4},{quotient:2,remainder:40},{quotient:2,remainder:400}],['14 : 5','140 : 50','1400 : 500']);
assert.equal(labels(field(oral,{E})).filter(x=>x.includes('26 × 1')).length,3);