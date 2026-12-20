import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {referenceCards,validReferenceCard} from '../components/reference-mode.mjs';
import {isApproved} from '../components/core.mjs';
import {syncWorkbookLedger} from '../scripts/sync-workbook-coverage-ledger.mjs';
const read=async n=>JSON.parse(await readFile(new URL('../'+n,import.meta.url),'utf8'));
const l=await read('registry/WORKBOOK_COVERAGE_LEDGER.json');
const r=await read('registry/REFERENCE_INDEX_2025.json');
const e=await read('registry/engine-index.json');
const match=(xs,p)=>xs.filter(x=>x.page===p).map(x=>x.id).sort();
const proof=await read('registry/EXACT_PAGE_CLOSURE_PUBLIC.json');
const expectedCertified=new Set(['2/17','2/23','2/24','2/25']);
const sync=options=>syncWorkbookLedger(l,e,r,options);
let total=0;
for(const part of [1,2,3]){
 const pages=l.parts[part].pages;
 assert.equal(Object.keys(pages).length,64);
 for(let n=1;n<=64;n++){
  const p=pages[n];assert.ok(p);
  assert.equal(p.pageClosure,expectedCertified.has(part+'/'+n)?'certified_content_at_snapshot':'not_certified');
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

const loadExactCard=read;
const certification=doc=>Object.entries(doc.parts).flatMap(([part,x])=>Object.entries(x.pages)
  .filter(([,p])=>p.pageClosure!=='not_certified').map(([page])=>part+'/'+page));
assert.deepEqual(await sync({closureProof:proof,loadExactCard}),l);
assert.deepEqual(certification(await sync({loadExactCard})),[]);
assert.deepEqual(certification(await sync({closureProof:proof})),[]);
const drift=e.books.workbook[2].find(x=>x.page===25);
for(const replacement of [
  async ()=>{throw Error('card unavailable')},
  async path=>({...await read(path),edition:{year:2025,isbn:'978-5-09-128688-5'}}),
  async path=>({...await read(path),mode:'reference-2025'}),
  async path=>({...await read(path),answer:999})
]){
  const snapshot=await sync({closureProof:proof,loadExactCard:path=>path===drift.path?replacement(path):read(path)});
  assert.deepEqual(certification(snapshot),['2/17','2/23','2/24']);
  assert.ok(snapshot.parts[2].pages[25].holds.some(x=>x.scope==='completeness'));
}
const indexWithoutCard=structuredClone(e);
indexWithoutCard.books.workbook[2]=indexWithoutCard.books.workbook[2].filter(x=>x.id!==drift.id);
assert.deepEqual(certification(await syncWorkbookLedger(l,indexWithoutCard,r,{closureProof:proof,loadExactCard})),['2/17','2/23','2/24']);
const [p25]=proof.additionalAudits;
const extraProof={...proof,additionalAudits:[...proof.additionalAudits,{...p25,page:26}]};
assert.deepEqual(certification(await sync({closureProof:extraProof,loadExactCard})),['2/17','2/23','2/24','2/25']);
for(const altered of [{...p25,part:3},{...p25,book:'textbook'},{...p25,year:2025}]){
  const foreign={...proof,additionalAudits:proof.additionalAudits.map(x=>x.page===25?altered:x)};
  assert.deepEqual(certification(await sync({closureProof:foreign,loadExactCard})),['2/17','2/23','2/24']);
}
const paper=e.books.workbook[2].find(x=>x.page===23&&x.exercise==='6*');
const removeRubric=async path=>{
 const c=await read(path);
 if(path===paper.path)c.answer.criteria=[];
 return c;
};
assert.deepEqual(certification(await sync({closureProof:proof,loadExactCard:removeRubric})),['2/17','2/24','2/25']);
await assert.rejects(syncWorkbookLedger({...l,targetEdition:2025},e,r,{closureProof:proof,loadExactCard}),/target edition/);
console.log('Ledger closure snapshot agrees with live gates, and invalid or missing proof is not retained');
