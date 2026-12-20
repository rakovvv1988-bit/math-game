import {readFile, writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {webcrypto} from 'node:crypto';
import {canVerifyExactPageClosure, verifyExactPageClosure} from '../components/workbook-coverage.mjs';

const EX = 'verified_2026';
const REF = 'approved_reference_2025';
const CAN = 'candidate_2025';
const PROVEN_INVENTORY = 'verified_exact_at_snapshot';
const LEGACY_INVENTORIES = new Set(['unverified_total','partially_identified_with_holds']);
const parts = [1,2,3];
const root = new URL('../registry/', import.meta.url);

function byPage(index, part, kind) {
  const map = new Map(Array.from({length:64}, (_,i)=>[i+1,[]]));
  const rows = index?.books?.workbook?.[part];
  if (rows != null && !Array.isArray(rows)) throw Error('Invalid workbook part '+part+' in '+kind);
  const seen = new Set();
  for (const row of rows ?? []) {
    const prefix = kind===EX ? 'peterson-workbook-' : 'peterson-ref2025-workbook-';
    if (!map.has(row?.page) || typeof row.id !== 'string' || !row.id.startsWith(prefix+part+'-') ||
        typeof row.exercise !== 'string' && typeof row.exercise !== 'number' ||
        kind===REF && row.reference_status!=='independently_verified' || seen.has(row.id)) {
      throw Error('Malformed or duplicate '+kind+' row for part '+part+': '+String(row?.id));
    }
    seen.add(row.id);
    map.get(row.page).push({display:String(row.exercise),status:kind,cardId:row.id});
  }
  return map;
}

export async function syncWorkbookLedger(audit, exact, reference, {snapshotLabel, closureProof, loadExactCard}={}) {
  if(audit?.version!==1||audit.book!=='workbook'||audit.targetEdition!==2026||exact?.version!==1||reference?.version!==1)throw Error('Unexpected registry versions or target edition');
  const next=structuredClone(audit);
  let pageSlots=0, exactCards=0, referenceCards=0, candidateCards=0;
  for(const part of parts) {
    const pages = next.parts?.[part]?.pages;
    if(!pages||Object.keys(pages).length!==64)throw Error('Expected 64 slots for part '+part);
    const ex = byPage(exact,part,EX), ref = byPage(reference,part,REF);
    for(let page=1; page<=64; page++){
      const slot = pages[page];
      if(!slot)throw Error('Missing part '+part+' page '+page);
      // Only a live-equivalent 2026 proof may supply this offline snapshot field.
      const selection = {book:'workbook',part,page};
      const contentCertified = canVerifyExactPageClosure(selection) && await verifyExactPageClosure(
        closureProof, selection, exact.books?.workbook?.[part]?.filter(e=>e.page===page), loadExactCard, {subtle:webcrypto.subtle}
      );
      slot.pageClosure = contentCertified ? 'certified_content_at_snapshot' : 'not_certified';
      // Restore the authored locator status if a previously verified proof no longer passes.
      const priorInventory = slot.subtaskInventoryStatus===PROVEN_INVENTORY?slot.legacySubtaskInventoryStatus:slot.subtaskInventoryStatus;
      const authoredInventory = LEGACY_INVENTORIES.has(priorInventory)?priorInventory:'unverified_total';
      slot.subtaskInventoryStatus = contentCertified?PROVEN_INVENTORY:authoredInventory;
      if(contentCertified)slot.legacySubtaskInventoryStatus = authoredInventory;
      else delete slot.legacySubtaskInventoryStatus;
      const old = slot.knownSubtasks ?? [];
      const supported = [...ex.get(page),...ref.get(page)];
      const currentIds = new Set(supported.map(x=>x.cardId));
      slot.exactCardIds = ex.get(page).map(x=>x.cardId);
      slot.referenceCardIds = ref.get(page).map(x=>x.cardId);
      slot.candidateCardIds = [...new Set(slot.candidateCardIds??[])].filter(id=>!currentIds.has(id));
      const candidates = new Set(slot.candidateCardIds);
      const oldById = new Map(old.filter(x=>x.cardId).map(x=>[x.cardId,x]));
      const retired = old.filter(x=>x.cardId&&!currentIds.has(x.cardId)&&!candidates.has(x.cardId));
      if(retired.length){
        const previous = slot.withdrawnSubtasks??[];
        const retained = new Map([...previous,...retired].map(x=>[x.cardId,x]));
        slot.withdrawnSubtasks = [...retained.values()];
      }
      slot.knownSubtasks = [
        ...supported.map(x=>({...oldById.get(x.cardId),...x})),
        ...old.filter(x=>!x.cardId||candidates.has(x.cardId)).map(x=>x.cardId?{...x,status:CAN}:x),
      ];
      slot.exactStatus = slot.exactCardIds.length?'has_verified_cards':page<=2?'front_matter_or_unverified':'no_exact_cards';
      slot.referenceStatus = slot.referenceCardIds.length?'has_approved_references':slot.candidateCardIds.length?'pending_promotion':'no_reference_cards';
      // Authored holds are never deleted or rewritten. Only the two generated gate notices are replaced.
      const scopes = new Set(['exact-2026','completeness']);
      const held = (slot.holds??[]).filter(h=>!(scopes.has(h.scope)&&h.display==null&&(
        h.reason==='No verified exact-2026 card/source match for this page; legacy or 2025 is not sufficient.'||
        h.reason==='Exact cards exist, but total printed exercise and subpart inventory not yet certified.'
      )));
      if(page>=3&&!slot.exactCardIds.length){
        held.push({scope:'exact-2026',reason:'No verified exact-2026 card/source match for this page; legacy or 2025 is not sufficient.'});
      }else if(page>=3&&authoredInventory==='unverified_total'&&!contentCertified){
        held.push({scope:'completeness',reason:'Exact cards exist, but total printed exercise and subpart inventory not yet certified.'});
      }
      slot.holds = held;
      pageSlots++;
      exactCards+=slot.exactCardIds.length;
      referenceCards+=slot.referenceCardIds.length;
      candidateCards+=slot.candidateCardIds.length;
    }
  }
  next.derivedIndexCounts={pageSlots,exactCards,referenceCards,candidateCards};
  if(snapshotLabel != null)next.snapshotLabel=snapshotLabel;
  return next;
}

async function main(){
  const args=process.argv.slice(2);
  const unexpected=args.find(a=>a!=='--check'&&!a.startsWith('--snapshot-label='));
  if(unexpected)throw Error('Unknown argument '+unexpected);
  const label=args.find(a=>a.startsWith('--snapshot-label='))?.slice(17);
  if(label!=null&&!/^[a-zA-Z0-9._ -]{1,60}$/.test(label))throw Error('Use a short public release label.');
  const url = new URL('WORKBOOK_COVERAGE_LEDGER.json',root);
  const raw = await readFile(url,'utf8');
  const exact = JSON.parse(await readFile(new URL('engine-index.json',root),'utf8'));
  const reference = JSON.parse(await readFile(new URL('REFERENCE_INDEX_2025.json',root),'utf8'));
  const closureProof = JSON.parse(await readFile(new URL('EXACT_PAGE_CLOSURE_PUBLIC.json',root),'utf8'));
  const loadExactCard = async path=>JSON.parse(await readFile(new URL('../'+path,root),'utf8'));
  const doc = await syncWorkbookLedger(JSON.parse(raw),exact,reference,{snapshotLabel:label,closureProof,loadExactCard});
  const data = JSON.stringify(doc,null,2)+'\n';
  if(args.includes('--check')){if(raw!==data)throw Error('Workbook page ledger is stale; run sync without --check');}
  else if(raw!==data)await writeFile(url,data);
  console.log(JSON.stringify(doc.derivedIndexCounts));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await main();
