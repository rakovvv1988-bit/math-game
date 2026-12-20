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
const expectedCertified=new Set(['2/9','2/14','2/17','2/18','2/19','2/22','2/23','2/24','2/25']);
const sync=options=>syncWorkbookLedger(l,e,r,options);
let total=0;
for(const part of [1,2,3]){
 const pages=l.parts[part].pages;
 assert.equal(Object.keys(pages).length,64);
 for(let n=1;n<=64;n++){
  const p=pages[n];assert.ok(p);
  const certified=expectedCertified.has(part+'/'+n);
  assert.equal(p.pageClosure,certified?'certified_content_at_snapshot':'not_certified');
  assert.equal(p.subtaskInventoryStatus==='verified_exact_at_snapshot',certified);
  assert.equal(Object.hasOwn(p,'legacySubtaskInventoryStatus'),certified);
  if(certified)assert.ok(['unverified_total','partially_identified_with_holds'].includes(p.legacySubtaskInventoryStatus));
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
for(const options of [{loadExactCard},{closureProof:proof}]){
  const unchecked=await sync(options);
  assert.deepEqual(certification(unchecked),[]);
  for(const key of expectedCertified){
    const [part,page]=key.split('/'),status=unchecked.parts[part].pages[page];
    assert.equal(status.subtaskInventoryStatus,l.parts[part].pages[page].legacySubtaskInventoryStatus);
    assert.ok(!Object.hasOwn(status,'legacySubtaskInventoryStatus'));
  }
}
const drift=e.books.workbook[2].find(x=>x.page===25);
for(const replacement of [
  async ()=>{throw Error('card unavailable')},
  async path=>({...await read(path),edition:{year:2025,isbn:'978-5-09-128688-5'}}),
  async path=>({...await read(path),mode:'reference-2025'}),
  async path=>({...await read(path),answer:999})
]){
  const snapshot=await sync({closureProof:proof,loadExactCard:path=>path===drift.path?replacement(path):read(path)});
  assert.deepEqual(certification(snapshot),['2/9','2/14','2/17','2/18','2/19','2/22','2/23','2/24']);
  const status=snapshot.parts[2].pages[25];
  assert.ok(status.holds.some(x=>x.scope==='completeness'));
  assert.equal(status.subtaskInventoryStatus,l.parts[2].pages[25].legacySubtaskInventoryStatus);
  assert.ok(!Object.hasOwn(status,'legacySubtaskInventoryStatus'));
  assert.equal(snapshot.parts[2].pages[23].subtaskInventoryStatus,'verified_exact_at_snapshot');
}
const indexWithoutCard=structuredClone(e);
indexWithoutCard.books.workbook[2]=indexWithoutCard.books.workbook[2].filter(x=>x.id!==drift.id);
assert.deepEqual(certification(await syncWorkbookLedger(l,indexWithoutCard,r,{closureProof:proof,loadExactCard})),['2/9','2/14','2/17','2/18','2/19','2/22','2/23','2/24']);
const [p25]=proof.additionalAudits;
const extraProof={...proof,additionalAudits:[...proof.additionalAudits,{...p25,page:26}]};
assert.deepEqual(certification(await sync({closureProof:extraProof,loadExactCard})),['2/9','2/14','2/17','2/18','2/19','2/22','2/23','2/24','2/25']);
for(const altered of [{...p25,part:3},{...p25,book:'textbook'},{...p25,year:2025}]){
  const foreign={...proof,additionalAudits:proof.additionalAudits.map(x=>x.page===25?altered:x)};
  assert.deepEqual(certification(await sync({closureProof:foreign,loadExactCard})),['2/9','2/14','2/17','2/18','2/19','2/22','2/23','2/24']);
}
const vennCard=e.books.workbook[2].find(x=>x.page===9&&x.exercise==='6*');
const divisionsCard=e.books.workbook[2].find(x=>x.page===19&&String(x.exercise)==='3');
for(const row of [vennCard,divisionsCard]){
  const loss=async path=>{
    const c=await read(path);
    if(path===row.path)c.notebook.lines.shift();
    return c;
  };
  const reviewed=await sync({closureProof:proof,loadExactCard:loss});
  assert.deepEqual(certification(reviewed),[...expectedCertified].filter(x=>x!=='2/'+row.page));
  assert.equal(reviewed.parts[2].pages[row.page].pageClosure,'not_certified');
  assert.equal(reviewed.parts[2].pages[row.page].subtaskInventoryStatus,l.parts[2].pages[row.page].legacySubtaskInventoryStatus);
}
for(const [page,label] of [[18,'1б'],[22,'2б']]){
  const row=e.books.workbook[2].find(x=>x.page===page&&x.exercise===label);
  const omitCompare=async path=>{
    const c=await read(path);
    if(path===row.path)c.self_check.splice(1,1);
    return c;
  };
  const reviewed=await sync({closureProof:proof,loadExactCard:omitCompare});
  assert.deepEqual(certification(reviewed),[...expectedCertified].filter(x=>x!=='2/'+page));
  assert.equal(reviewed.parts[2].pages[page].subtaskInventoryStatus,l.parts[2].pages[page].legacySubtaskInventoryStatus);
}
const paper=e.books.workbook[2].find(x=>x.page===23&&x.exercise==='6*');
const removeRubric=async path=>{
 const c=await read(path);
 if(path===paper.path)c.answer.criteria=[];
 return c;
};
assert.deepEqual(certification(await sync({closureProof:proof,loadExactCard:removeRubric})),['2/9','2/14','2/17','2/18','2/19','2/22','2/24','2/25']);
await assert.rejects(syncWorkbookLedger({...l,targetEdition:2025},e,r,{closureProof:proof,loadExactCard}),/target edition/);
const injected=structuredClone(l);
Object.assign(injected.parts[2].pages[26],{pageClosure:'certified_content_at_snapshot',subtaskInventoryStatus:'verified_exact_at_snapshot',legacySubtaskInventoryStatus:'partially_identified_with_holds'});
// An earlier hand-authored partial status is preserved even if exact proof is valid once.
const p23=injected.parts[2].pages[23];
p23.subtaskInventoryStatus='partially_identified_with_holds';
delete p23.legacySubtaskInventoryStatus;
const rechecked=await syncWorkbookLedger(injected,e,r,{closureProof:proof,loadExactCard});
assert.deepEqual(rechecked.parts[2].pages[26],l.parts[2].pages[26]);
assert.equal(rechecked.parts[2].pages[23].subtaskInventoryStatus,'verified_exact_at_snapshot');
assert.equal(rechecked.parts[2].pages[23].legacySubtaskInventoryStatus,'partially_identified_with_holds');
const afterDrift=await syncWorkbookLedger(rechecked,e,r,{closureProof:proof,loadExactCard:removeRubric});
assert.deepEqual(certification(afterDrift),['2/9','2/14','2/17','2/18','2/19','2/22','2/24','2/25']);
assert.equal(afterDrift.parts[2].pages[23].subtaskInventoryStatus,'partially_identified_with_holds');
assert.ok(!Object.hasOwn(afterDrift.parts[2].pages[23],'legacySubtaskInventoryStatus'));
console.log('Ledger closure and inventory agree with live gates; stale proof restores the prior legacy status');
