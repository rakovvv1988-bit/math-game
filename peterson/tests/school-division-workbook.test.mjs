import {test} from 'node:test';
import {readFile,readdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {schoolWorkbookModel,schoolOriginalSetup,renderSchoolWorkbook} from '../components/school-division-workbook.mjs';
import {renderVirtualWriting} from '../components/virtual-workbook-writing.mjs';
const read=async folder=>Promise.all((await readdir(new URL('../data/'+folder+'/',import.meta.url))).map(async f=>JSON.parse(await readFile(new URL('../data/'+folder+'/'+f,import.meta.url),'utf8'))));
const [exact,ref,third,lessons]=await Promise.all(['workbook/part-2','reference-2025/workbook/part-2','reference-2025/workbook/part-3','reference-2025/lessons/part-3'].map(read));
const cards=[...exact,...ref,...third,...lessons], card=id=>cards.find(x=>x.id===id);
const E=(tag,attrs,...children)=>({tag,attrs,children:children.flat(Infinity).filter(x=>x!=null)});
const text=x=>typeof x==='object'?x.children.map(text).join(''):String(x);
const all=(x,cls)=>typeof x!=='object'?[]:[...(x.attrs.class?.split(' ').includes(cls)?[x]:[]),...x.children.flatMap(n=>all(n,cls))];
test('all generated written reductions reproduce verified answers and satisfy the original integer identity',()=>{
 let total=0;
 for(const c of cards){
  const m=schoolWorkbookModel(c);if(!m)continue;
  for(const x of m.examples){
   const d=x.reduced;if(!d)continue;total++;
   assert.equal(BigInt(d.a),BigInt(d.b)*BigInt(d.quotient)+BigInt(d.remainder),c.id);
   assert.ok(d.remainder>=0&&d.remainder<d.b,c.id);
   assert.equal(d.remainder,d.reducedRemainder*d.scale,c.id);
   assert.equal(d.reducedDividend*d.scale,d.a,c.id);
   assert.equal(d.reducedDivisor*d.scale,d.b,c.id);
   const html=renderSchoolWorkbook(m,E);
   assert.ok(all(html,'school-division-zeros').length>0);
  }
  assert.equal(text(renderVirtualWriting(c,{E})),'','no reveal before click: '+c.id);
 }
 assert.equal(total,30);
});
test('preserve the two required original experiments, the oral exercise, independent mixed examples, and grams',()=>{
 for(const [id,a,b] of [['peterson-workbook-2-022-2a',371000,700],['peterson-workbook-2-026-2a',58000,700]]){
  const m=schoolWorkbookModel(card(id));
  assert.deepEqual(schoolOriginalSetup(m),{kind:'division',dividend:a,divisor:b});
  assert.equal(all(renderSchoolWorkbook(m,E),'school-division-original').length,1);
 }
 for(const id of ['peterson-workbook-2-026-2b','peterson-workbook-2-024-1-1','peterson-ref2025-workbook-3-058-24','peterson-ref2025-workbook-2-041-4','peterson-ref2025-workbook-2-027-1-2','peterson-ref2025-workbook-2-064-5']){
  assert.equal(schoolWorkbookModel(card(id)),null,id);
 }
 const m=schoolWorkbookModel(card('peterson-ref2025-workbook-3-058-25'));
 assert.equal(m.examples[0].reduced,null);
 assert.equal(m.examples[1].reduced.reducedDivisor,8);
 const r=schoolWorkbookModel(card('peterson-ref2025-workbook-3-059-27'));
 assert.deepEqual(r.examples.map(x=>x.reduced.remainder),[300,2000]);
 const p=schoolWorkbookModel(card('peterson-ref2025-workbook-2-031-3'));
 assert.equal(p.units,'г');
 assert.match(text(renderSchoolWorkbook(p,E)),/100 г/);
});
test('do not offer a shortcut if source binding or a verified answer conflicts',()=>{
 for(const c of [card('peterson-workbook-2-023-4a'),card('peterson-ref2025-workbook-3-059-27')]){
  assert.equal(schoolWorkbookModel({...c,source_verified:false}),null);
  assert.equal(schoolWorkbookModel({...c,answer:98765432}),null);
 }
 const source=card('peterson-workbook-2-023-4a');
 assert.equal(schoolWorkbookModel({...source,visualization:{...source.visualization,scale:7}}),null);
});
