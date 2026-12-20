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
 assert.deepEqual(all(original,'division-dividend').map(text),['58000','580']);
 assert.deepEqual(all(original,'division-divisor').map(text),['700','7']);
 assert.deepEqual(all(original,'division-remainder').map(text),['600','6']);
 assert.match(text(original),/6 × 100 = 600/);
 assert.match(text(original),/82 × 700 \+ 600 = 58\s000/);
 const ref=renderVirtualWriting(p27,{E,revealed:true});
 assert.deepEqual(all(ref,'division-quotient').map(text),['90050']);
 assert.deepEqual(all(ref,'division-dividend').map(text),['540300']);
 assert.deepEqual(all(ref,'division-divisor').map(text),['6']);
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

test('only explicit bare original labels earn actual calculation stacks, with correct shifted cells',async()=>{
 const one=await readCard('peterson-ref2025-workbook-2-005-1',true);
 const three=await readCard('peterson-ref2025-workbook-2-005-3',true);
 const oneStack=renderVirtualWriting(one,{E,revealed:true});
 const threeStacks=renderVirtualWriting(three,{E,revealed:true});
 assert.equal(all(renderVirtualWriting(one,{E}),'vw-writing-stack').length,0);
 assert.equal(all(oneStack,'vw-writing-stack').length,1);
 assert.equal(all(threeStacks,'vw-writing-stack').length,3);
 const kind=(node,name)=>all(node,'vw-writing-stack-row').filter(row=>row.attrs['data-row-kind']===name);
 assert.deepEqual(kind(oneStack,'result').map(text),['152000']);
 assert.deepEqual(kind(threeStacks,'result').map(text),['2440000','61488000','22436000']);
 const shifted=kind(oneStack,'partial')[1].children;
 assert.equal(text(shifted.at(-1)),''); // Tenth-place partial shifts left.
 assert.equal(text(shifted.at(-2)),'0');
 for(const [label,answer,role] of [['978 + 75',1053,'carry'],['1000 − 7',993,'borrow']]){
  const other={...one,prompt_summary:'Вычисли '+label+' столбиком.',input:{kind:'list',labels:[label]},answer:[answer]};
  const rendered=renderVirtualWriting(other,{E,revealed:true});
  assert.deepEqual(kind(rendered,'result').map(text),[String(answer)]);
  assert.ok(kind(rendered,role).length);
 }
 for(const issue of [{input:{kind:'list',labels:['3 800 × 40 = 152 000']}},
    {input:{kind:'list',labels:['380□ × 40']}},
    {prompt_summary:'Вычисли: 13 800 × 40. Проверь столбиком.'},
    {prompt_summary:'Вычисли: 3 800 × 40 + 1. Проверь столбиком.'},
    {prompt_summary:'Вычисли: 3 800 × 40. Реши не столбиком.'},
    {prompt_summary:'Вычисли: 3 800 × 40.'},{answer:[152001]}]){
  const fallback=renderVirtualWriting({...one,...issue},{E,revealed:true});
  assert.equal(all(fallback,'vw-writing-stack').length,0,JSON.stringify(issue));
  assert.equal(all(fallback,'vw-writing-line').length>0,true);
 }
});

test('older column work preserves indentation only after checking products and shifts',async()=>{
 const original=JSON.parse(await readFile(new URL('../data/reference-2025/workbook/part-3/peterson-ref2025-workbook-3-023-2b.json',import.meta.url),'utf8'));
 const shown=renderVirtualWriting(original,{E,revealed:true});
 const blocks=all(shown,'vw-writing-paper-block');
 assert.equal(blocks.length,1);
 assert.match(text(blocks[0]),/21\n +× 56\n +126\n +1050\n= 1176/);
 assert.equal(all(renderVirtualWriting(original,{E}),'vw-writing-paper-block').length,0);
 const wrong={...original,notebook:{lines:['    21\n  × 56\n   126\n   150\n= 1176','Сверь по разрядам.']}};
 assert.equal(all(renderVirtualWriting(wrong,{E,revealed:true}),'vw-writing-paper-block').length,0);
 assert.equal(text(renderVirtualWriting(wrong,{E,revealed:true})).includes('1176'),false);
});
