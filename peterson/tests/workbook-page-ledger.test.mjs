import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {referenceCards,validReferenceCard} from '../components/reference-mode.mjs';
import {isApproved} from '../components/core.mjs';
const read=async n=>JSON.parse(await readFile(new URL('../'+n,import.meta.url),'utf8'));
const l=await read('registry/WORKBOOK_COVERAGE_LEDGER.json');
const r=await read('registry/REFERENCE_INDEX_2025.json');
const e=await read('registry/engine-index.json');
const match=(xs,p)=>xs.filter(x=>x.page===p).map(x=>x.id).sort();
let total=0;
for(const part of [1,2,3]){
 const pages=l.parts[part].pages;
 assert.equal(Object.keys(pages).length,64);
 for(let n=1;n<=64;n++){
  const p=pages[n];assert.ok(p);
  assert.notEqual(p.pageClosure,'complete');
  assert.deepEqual([...p.exactCardIds].sort(),match(e.books.workbook[part],n));
  assert.deepEqual([...p.referenceCardIds].sort(),match(r.books.workbook[part],n));
  assert.ok(p.knownSubtasks.every(v=>v.cardId&&p.exactCardIds.concat(p.referenceCardIds,p.candidateCardIds).includes(v.cardId)));
  assert.ok(p.candidateCardIds.length===0);
  total++;
 }
}
assert.equal(total,192);
const added=["peterson-ref2025-workbook-1-004-2","peterson-ref2025-workbook-1-004-3-cols-1-2","peterson-ref2025-workbook-1-004-3-cols-3-4","peterson-ref2025-workbook-1-004-4-1","peterson-ref2025-workbook-1-004-4-2","peterson-ref2025-workbook-1-004-4-3","peterson-ref2025-workbook-1-004-4-4-star","peterson-ref2025-workbook-1-007-10","peterson-ref2025-workbook-3-003-1-a-v-g","peterson-ref2025-workbook-3-003-2","peterson-ref2025-workbook-3-003-3","peterson-ref2025-workbook-3-003-4-a","peterson-ref2025-workbook-3-003-4-b","peterson-ref2025-workbook-3-003-5-star","peterson-ref2025-workbook-3-004-1","peterson-ref2025-workbook-3-004-2","peterson-ref2025-workbook-3-004-3","peterson-ref2025-workbook-3-006-1-1","peterson-ref2025-workbook-3-007-3","peterson-ref2025-workbook-3-007-4-star"];
const refs=referenceCards(r);
for(const id of added){const row=refs.find(v=>v.id===id);assert.ok(row,id);const c=await read(row.path);assert.ok(validReferenceCard(c,row),id);assert.equal(isApproved(c),false);assert.equal(c.page_provenance,'secondary_exercise_page_locator');}
for(const x of ['peterson-ref2025-workbook-1-005-6-b','peterson-ref2025-workbook-1-006-9-2','peterson-ref2025-workbook-1-006-9-3-star','peterson-ref2025-workbook-1-007-11','peterson-ref2025-workbook-3-003-1-b'])assert.ok(!refs.some(y=>y.id===x),x);
console.log(added.length+' reference-only cards and '+total+' ledger pages verified');
