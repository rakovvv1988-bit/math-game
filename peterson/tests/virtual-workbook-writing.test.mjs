import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {renderVirtualWriting,virtualWritingModel} from '../components/virtual-workbook-writing.mjs';

const readCard=(id,ref=false)=>readFile(new URL('../data/'+(ref?'reference-2025/':'')+'workbook/part-2/'+id+'.json',import.meta.url),'utf8').then(JSON.parse);
const p26=await readCard('peterson-workbook-2-026-1');
const scaled=await readCard('peterson-workbook-2-026-2a');
const sequence=await readCard('peterson-workbook-2-019-3');
const p27=await readCard('peterson-ref2025-workbook-2-027-1-1a',true);
const E=(tag,attrs,...children)=>({tag,attrs,children:children.flat(Infinity).filter(x=>x!=null)});
const text=(node)=>typeof node!=='object'?String(node):node.children.map(text).join('');
const all=(node,cls)=>typeof node!=='object'?[]:[
 ...(node.attrs.class?.split(' ').includes(cls)?[node]:[]),...node.children.flatMap(n=>all(n,cls))
];

test('blank by default: no notebook prose, figures, results, hidden answers or remote source URL',()=>{
 for(const card of [p26,scaled,sequence,p27]){
  const el=renderVirtualWriting(card,{E});
  assert.equal(el.attrs['data-revealed'],'false');
  assert.equal(text(el),'');
  assert.equal(all(el,'vw-writing-empty').length,1);
  assert.equal(all(el,'division-figure').length,0);
  assert.equal(all(el,'vw-writing-empty')[0].children.length,3);
  assert.equal(JSON.stringify(el).includes('href'),false);
 }
 const truthy=renderVirtualWriting(p26,{E,revealed:'true'});
 assert.equal(text(truthy),'');
});

test('same paper component renders exact 314 : 5 rows and both examples of a division sequence',()=>{
 const single=renderVirtualWriting(p26,{E,revealed:true});
 assert.equal(single.attrs['data-revealed'],'true');
 assert.deepEqual(all(single,'division-product').map(text),['30','10']);
 assert.deepEqual(all(single,'division-bring').map(text),['14']);
 assert.deepEqual(all(single,'division-remainder').map(text),['4']);
 assert.deepEqual(all(single,'division-quotient').map(text),['62']);
 assert.equal(all(single,'vw-writing-line').length>0,true);
 const pair=renderVirtualWriting(sequence,{E,revealed:true});
 assert.equal(all(pair,'division-figure').length,2);
 const original=renderVirtualWriting(scaled,{E,revealed:true});
 assert.deepEqual(all(original,'division-dividend').map(text),['58000']);
 assert.deepEqual(all(original,'division-divisor').map(text),['700']);
 assert.deepEqual(all(original,'division-remainder').map(text),['600']);
 const ref=renderVirtualWriting(p27,{E,revealed:true});
 assert.deepEqual(all(ref,'division-quotient').map(text),['90050']);
});

test('safe notebook fallback respects original order, mathematical signs and text-only widgets',()=>{
 const sample={...p26,visualization:{},notebook:{summary:'Краткая запись',lines:['1 < 2',{text:'Проверка: 7 × 8 = 56'},'1 < 2',
  '<img src=x onerror=alert(1)>','javascript:alert(1)','\u202E451','a'.repeat(900),'https://not-on-the-page.test/'],answer:'Ответ: 56'}};
 const row=renderVirtualWriting(sample,{E,revealed:true});
 assert.deepEqual(all(row,'vw-writing-line').map(text),['Краткая запись','1 < 2','Проверка: 7 × 8 = 56','Ответ: 56']);
 const numeric={...sample,notebook:null,steps:[{operation:'1 − 1 = 0',explanation:'not copied'},'Неподходящий текст.']};
 assert.deepEqual(virtualWritingModel(numeric).lines,['1 − 1 = 0']);
 assert.equal(text(renderVirtualWriting(numeric,{E,revealed:true})).includes('not copied'),false);
});

test('ineligible records and missing or malformed work fall back to ordinary lesson',()=>{
 const bad=[
  {...p26,source_verified:false}, {...p26,page:27}, {...p26,mode:'demo'},
  {...p27,locator_mode:'lesson-only'}, {...p27,edition_verified:true},
  {...p27,reference_status:'pending_independent_review'}, {...p27,page:null},
  {...p26,visualization:{kind:'division',dividend:100,divisor:0},notebook:{lines:['<iframe src=x>']},steps:[{action:'stop'}]},
 ];
 for(const item of bad){
  assert.equal(renderVirtualWriting(item,{E}),null);
  assert.equal(renderVirtualWriting(item,{E,revealed:true}),null);
 }
 const offScope={...p26,book:'textbook'};
 assert.equal(virtualWritingModel(offScope),null);
});
