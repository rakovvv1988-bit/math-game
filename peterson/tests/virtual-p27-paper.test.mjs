import {test} from 'node:test';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {PAPER27,paper27Ready,longDivisionPaper,cancelPaper27Zeros} from '../components/virtual-p27-paper.mjs';
import {verifiedVirtualCard,virtualWorkbookRows} from '../components/virtual-workbook-data.mjs';
const read=async p=>JSON.parse(await readFile(new URL('../'+p,import.meta.url),'utf8'));
test('R40 binder verifies six canonical exact 2026 cards, no label drift or duplicate',async()=>{
 const rows=virtualWorkbookRows(await read('registry/engine-index.json'),2,27);
 const cards=await Promise.all(rows.map(r=>read(r.path)));
 assert.deepEqual(cards.map(c=>c.exercise),['1а','1б','2','3а','3б','4*']);
 assert.deepEqual(cards.map(c=>c.answer),[90050,3409,4,970,6095,50]);
 assert.ok(cards.every((c,i)=>verifiedVirtualCard(c,rows[i],2,27)));
 assert.equal(paper27Ready(cards),true);
 assert.equal(paper27Ready(cards.slice(1)),false);
 assert.equal(paper27Ready([{...cards[0],answer:9005},...cards.slice(1)]),false);
 assert.equal(paper27Ready([cards[2],...cards.slice(1)]),false);
 assert.equal(paper27Ready([{...cards[0],exercise:'1.1а'},...cards.slice(1)]),false);
});
test('written long division aligns all digits in seven rows, without collapsing zeros of quotient',()=>{
 for(const [key, quotient, partials,products,ends] of [
  ['1-1a','90050',[540,3,30,300,0],[540,0,0,300,0],[2,3,4,5,6]],
  ['1-1b','3409',[1704,2045,450,4500],[1500,2000,0,4500],[3,4,5,6]]
 ]){
  const [a,b]=PAPER27[key].art, d=longDivisionPaper(a,b);
  assert.equal(d.quotient,quotient);
  assert.equal(d.remainder,0);
  assert.equal(Number(d.quotient)*b,a);
  assert.deepEqual(d.steps.map(x=>x.chunk),partials);
  assert.deepEqual(d.steps.map(x=>x.product),products);
  assert.deepEqual(d.steps.map(x=>x.end),ends);
  assert.ok(d.rows.every(r=>r.row<7&&r.start>=0&&r.end-r.start+1===r.text.length));
  assert.deepEqual(d.rows.filter(r=>r.subtract).map(r=>[r.end,Number(r.text)]),d.steps.filter(s=>s.digit).map(s=>[s.end,s.product]));
 }
});

test('school preview cancels only paired end zeros and keeps original multiplication check',()=>{
 for(const [label, expected, quotient, partials] of [
  ['1-1a',{a:540300,b:6,count:1},90050,[54,0,3,30,0]],
  ['1-1b',{a:17045,b:5,count:2},3409,[17,20,4,45]]
 ]){
  const [a,b]=PAPER27[label].art, d=cancelPaper27Zeros(a,b);
  assert.deepEqual(d,expected);
  const trace=longDivisionPaper(d.a,d.b);
  assert.equal(Number(trace.quotient),quotient);
  assert.deepEqual(trace.steps.map(x=>x.chunk),partials);
  assert.equal(quotient*b,a);
 }
 assert.deepEqual(cancelPaper27Zeros(1020,2),{a:1020,b:2,count:0});
 assert.deepEqual(cancelPaper27Zeros(1020,200),{a:102,b:20,count:1});
});
