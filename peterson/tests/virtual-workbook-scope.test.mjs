import {test} from 'node:test';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {inWorkbookRollout,parseVirtualWorkbook,referenceVirtualUrl,unpagedVirtualUrl,virtualWorkbookRows} from '../components/virtual-workbook-data.mjs';
import {referenceCards,validReferenceCard,lessonReferenceCards,validLessonReferenceCard} from '../components/reference-mode.mjs';
import {virtualWritingModel,renderVirtualWriting} from '../components/virtual-workbook-writing.mjs';
const read=async s=>JSON.parse(await readFile(new URL('../'+s,import.meta.url),'utf8'));
const P=s=>parseVirtualWorkbook(new URLSearchParams(s));
const E=(tag,attrs,...children)=>({tag,attrs,children:children.flat(Infinity).filter(x=>x!=null)});
test('late Part 2 is 76 vetted reference cards on 14 leaves; all R41 exact gates remain separate',async()=>{
 const [r,d]=await Promise.all([read('registry/REFERENCE_INDEX_2025.json'),read('registry/engine-index.json')]);
 let count=0;
 for(let page=51;page<=64;page++){
  assert.ok(inWorkbookRollout(2,page));assert.equal(virtualWorkbookRows(d,2,page).length,0);
  const rows=referenceCards(r,{book:'workbook',part:2,page});assert.ok(rows.length);
  for(const entry of rows){assert.ok(validReferenceCard(await read(entry.path),entry));count++;}
 }
 assert.equal(count,76);
 assert.equal(inWorkbookRollout(2,65),false);
 assert.equal(referenceVirtualUrl(2,51),'virtual-workbook.html?part=2&page=51&year=2025');
});
test('Part 3 lesson-only cards bind to real independent reference entries, not a physical page',async()=>{
 const [m,r,d]=await Promise.all([read('registry/REFERENCE_LESSON_INDEX_2025.json'),read('registry/REFERENCE_INDEX_2025.json'),read('registry/engine-index.json')]);
 const rows=lessonReferenceCards(m,{part:3});assert.ok(rows.length>=27);
 let worksheets=0;
 for(let page=1;page<=64;page++){
  assert.ok(inWorkbookRollout(3,page));assert.equal(virtualWorkbookRows(d,3,page).length,0);
  const refs=referenceCards(r,{book:'workbook',part:3,page});
  for(const row of refs)assert.ok(validReferenceCard(await read(row.path),row));
  if(refs.length)worksheets++;
 }
 assert.equal(worksheets,54);
 for(const row of rows){
  const c=await read(row.path);
  assert.equal(c.page,null);assert.ok(validLessonReferenceCard(c,row));
  assert.equal(virtualWritingModel(c),null);
  const blank=renderVirtualWriting(c,{E,lessonOnlyEntry:row});
  if(blank) assert.equal(blank.attrs['data-revealed'],'false');
  assert.equal(renderVirtualWriting(c,{E,lessonOnlyEntry:{...row,lesson:row.lesson+1},revealed:true}),null);
 }
});
test('strict sites distinguish exact pages, 2025 numbered references, and unpaged lesson locator',()=>{
 assert.deepEqual(P('shelf=3&lesson=all'),{lessonView:true,part:3,lesson:null});
 assert.deepEqual(P('shelf=3&lesson=27&v=20261220-r45'),{lessonView:true,part:3,lesson:27});
 for(const q of ['shelf=3&lesson=0','shelf=3&lesson=65','shelf=2&lesson=27','shelf=3&lesson=7&lesson=8','shelf=3&lesson=7&page=13','shelf=3&lesson=7&year=2026','shelf=3&lesson=7&mode=2026','shelf=3&lesson=7&shelf=3'])assert.equal(P(q),null,q);
 assert.equal(unpagedVirtualUrl(7),'virtual-workbook.html?shelf=3&lesson=7');
 assert.deepEqual(P('part=3&page=13&year=2025'),{part:3,page:13,reference:true});
});

test('all 384 numbered sheet addresses exist independently from source coverage',async()=>{
 const {numberedWorkbookUrl}=await import('../components/virtual-workbook-data.mjs');
 const urls=new Set();
 for(const part of [1,2,3])for(let page=1;page<=64;page++)for(const year of ['2025','2026']){
  assert.ok(inWorkbookRollout(part,page));
  const address=numberedWorkbookUrl(part,page,year);
  assert.match(address,/^virtual-workbook\.html\?/);
  const selected=P(address.split('?')[1]);
  assert.equal(selected.part,part);assert.equal(selected.page,page);assert.equal(!!selected.reference,year==='2025');
  urls.add(address);
 }
 assert.equal(urls.size,384);
 for(const args of [[0,1,'2025'],[1,0,'2026'],[3,65,'2025'],[2,1,'2024'],[2,1,'']])assert.equal(numberedWorkbookUrl(...args),null);
 assert.deepEqual(P('shelf=1&range=4&year=2025'),{overview:true,shelf:1,range:4,year:'2025'});
 assert.deepEqual(P('shelf=3&range=1&year=2026'),{overview:true,shelf:3,range:1,year:'2026'});
 assert.equal(P('shelf=1&year=2026&year=2025'),null);
});
