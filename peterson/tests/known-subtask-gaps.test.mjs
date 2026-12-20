
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {projectWorkbookHolds} from '../scripts/project-workbook-holds.mjs';
import {knownWorkbookHolds,workbookPageWorklist,createWorkbookPageWorklist} from '../components/workbook-coverage.mjs';

const q={book:'workbook',part:1,page:5};
const manifest={version:1,parts:{1:{5:[
 ['6б','variant_conflict'],['6б','review_pending'],['7*','review_pending'],['7.1','review_pending'],['8','response_options_partial'],
 ['100','plan_missing'],['2<script>','visual_unverified'],['5.3','raw reason from notes'],['9','constructor'],[10,'plan_missing'],
]},3:{5:[['7','plan_missing']]}},tracks:{'1/5/2':'exact-2026','1/5/3':'reference-2025'}};
test('compact public manifest is reproducibly derived and never publishes ledger text or ambiguous page holds',async()=>{
 const load=async path=>JSON.parse(await readFile(new URL('../registry/'+path+'.json',import.meta.url),'utf8'));
 const actual=await load('WORKBOOK_EXPLICIT_HOLDS'),ledger=await load('WORKBOOK_COVERAGE_LEDGER');
 assert.deepEqual(actual,projectWorkbookHolds(ledger));
 const serialized=JSON.stringify(actual);
 assert.ok(Buffer.byteLength(serialized)<1000);
 assert.doesNotMatch(serialized,/https?:|803|385|358|reason|source|no_exact_cards|peterson-ref|gdz/i);
 assert.deepEqual(actual.parts[1][5],[['6б','variant_conflict']]);
 assert.equal(actual.tracks['2/29/0'],'reference-2025');
 assert.equal(actual.parts[2][4],undefined);
 assert.equal(actual.parts[2][45],undefined);
 assert.equal(actual.tracks['3/6/0'],undefined);
 assert.ok(Object.values(actual.tracks).every(t=>['exact-2026','reference-2025'].includes(t)));
 assert.equal(actual.parts[1][6],undefined);
 assert.equal(actual.parts[3][7],undefined);
 assert.equal(actual.parts[1][1],undefined);
 assert.throws(()=>projectWorkbookHolds({...ledger,version:0}),/Unsupported/);
});
test('projection holds only reviewed known, unchanged reasons for the page',()=>{
 const ledger={version:1,book:'workbook',targetEdition:2026,parts:{1:{pages:{5:{holds:[{display:'6б',reason:'closed by new evidence'}]}}}}};
 assert.deepEqual(projectWorkbookHolds(ledger),{version:1,parts:{}});
});
test('invalid/raw tokens and repeated rows are ignored, part and page do not bleed',()=>{
 assert.deepEqual(knownWorkbookHolds(manifest,q).map(x=>x.label),['6б','7*','7.1','8']);
 assert.deepEqual(knownWorkbookHolds(manifest,{...q,part:3}).map(x=>x.label),['7']);
 assert.deepEqual(knownWorkbookHolds(manifest,{...q,book:'textbook'}),[]);
 assert.deepEqual(knownWorkbookHolds(manifest,{...q,page:6}),[]);
 assert.deepEqual(knownWorkbookHolds(manifest,{...q,page:75}),[]);
 assert.deepEqual(knownWorkbookHolds({...manifest,version:2},q),[]);
 assert.deepEqual(knownWorkbookHolds(null,q),[]);
});
const exact=(exercise,page=5)=>({id:'peterson-workbook-1-005-exact',page,exercise,path:'data/workbook/part-1/peterson-workbook-1-005-exact.json'});
const reference=(exercise,page=5)=>({id:'peterson-ref2025-workbook-1-005-ref',page,exercise,reference_status:'independently_verified',path:'data/reference-2025/workbook/part-1/peterson-ref2025-workbook-1-005-ref.json'});
test('only same-subtask cards from the same track suppress pending; an unknown track never auto-clears',()=>{
 const collect=(m,e,r)=>knownWorkbookHolds(m,q,e,r).map(x=>x.label);
 assert.deepEqual(collect(manifest,[exact('№ 7*')],[]),['6б','7.1','8']);
 assert.deepEqual(collect(manifest,[exact('7.1')],[reference('7*')]),['6б','7*','7.1','8']);
 assert.deepEqual(collect(manifest,[exact('№ 7*')],[reference('7.1')]),['6б','8']);
 assert.deepEqual(collect(manifest,[reference('7*')],[exact('7.1')]),['6б','7*','7.1','8']);
 assert.deepEqual(collect(manifest,[exact('7*',6)],[reference('7.1',6)]),['6б','7*','7.1','8']);
 const old={...manifest,tracks:undefined};
 assert.deepEqual(collect(old,[exact('7*')],[reference('7.1')]),['6б','7*','7.1','8']);
 assert.equal(knownWorkbookHolds(old,q)[1].editionLabel,'издание не уточнено');
});
test('an identical hold for both tracks is kept once with both labels; neither track clears the other',()=>{
 const mixed={version:1,parts:{1:{5:[['7','review_pending'],['7','review_pending']]}},tracks:{'1/5/0':'exact-2026','1/5/1':'reference-2025'}};
 const both=knownWorkbookHolds(mixed,q);
 assert.equal(both.length,1);
 assert.equal(both[0].editionLabel,'издание 2026 · справочно 2025');
 assert.equal(knownWorkbookHolds(mixed,q,[exact('7')])[0].editionLabel,'справочно 2025');
 assert.equal(knownWorkbookHolds(mixed,q,[],[reference('7')])[0].editionLabel,'издание 2026');
 assert.deepEqual(knownWorkbookHolds(mixed,q,[exact('7')],[reference('7')]),[]);
});
test('a card under the same top-level number does not hide a distinct missing subtask',()=>{
 const e={id:'peterson-ref2025-workbook-1-005-6-a',page:5,exercise:'6а',reference_status:'independently_verified',path:'data/reference-2025/workbook/part-1/peterson-ref2025-workbook-1-005-6-a.json'};
 const locator={book:'workbook',parts:[{part:1,page_labels:{5:[['6','1-5-6']]}}]};
 const model=workbookPageWorklist(locator,q,[],[e]),holds=knownWorkbookHolds(manifest,q,[],[e]);
 const make=(tag,attrs,...children)=>({tag,attrs,children:children.flat(Infinity).filter(x=>x!=null)});
 const read=n=>typeof n==='object'?n.children.map(read).join(' '):String(n);
 const panel=createWorkbookPageWorklist(make,model,holds),txt=read(panel);
 assert.match(txt,/Разборы есть\. Полнота страницы не сверена/);
 assert.match(txt,/Есть карточки с этим номером № 6 2025: 1/);
 assert.match(txt,/№ 6б В источниках разные варианты задания/);
 assert.match(txt,/Это не полный список/);
 assert.match(txt,/издание не уточнено/);
 assert.doesNotMatch(read(createWorkbookPageWorklist(make,model)),/Известные пробелы/);
});
