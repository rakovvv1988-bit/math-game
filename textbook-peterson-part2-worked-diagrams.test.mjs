import assert from 'node:assert/strict';
import test from 'node:test';
import {workedPart2Diagram as render} from './textbook-peterson-part2-worked-diagrams.mjs';
import {pagePart2_62 as p62} from './textbook-peterson-part2-62.mjs';
import {part2Page87 as p87} from './textbook-peterson-part2-87.mjs';
import {pagePart2_88 as p88} from './textbook-peterson-part2-88.mjs';
const e=(tag,attrs)=>({tag,attrs});
function xml(image){return decodeURIComponent(image.attrs.src.split(',')[1])}
const cases=[
 [62,p62,6,['07:35','17:55','10 ч 20 мин']],
 [62,p62,7,['09:18','21:56','12 ч 38 мин']],
 [87,p87,1,['P = 4 · 7 = 28 дм']],
 [87,p87,2,['S = 54 м²','P = 30 м','S = 4 060 дм²','P = 256 дм','S = 2 400 см²','P = 220 см']],
 [87,p87,3,['4 800 : 60 = 80 см']],
 [88,p88,5,['S = 56 м²','S = 81 м²','P = 36 м']],
 [88,p88,6,['P = 120 см','S = 900 см²','P = 36 дм','S = 81 дм²']]
];
test('Independent solution-only diagrams are bound to exact current task facts',()=>{
 for(const [page,leaf,number,labels] of cases){
  const t=leaf.tasks[number-leaf.first],options={year:2022,part:2,page,number,e};
  const image=render(t,options);assert.equal(image.tag,'img');assert.ok(image.attrs.alt);
  const markup=xml(image);
  assert.match(markup,/^<svg /);assert.doesNotMatch(markup,/<(?:script|foreignObject|a)(?:\s|>)/i);
  for(const label of labels)assert.ok(markup.includes(label),label);
  assert.equal(render(t,{...options,year:2024}),null);
  assert.equal(render(t,{...options,part:1}),null);
  assert.equal(render(t,{...options,number:0}),null);
  assert.equal(render({...t,work:['wrong']},options),null);
  assert.equal(render({...t,solutionArt:{}},options),null);
  assert.equal(render({...t,workedIllustration:()=>{}},options),null);
 }
});
